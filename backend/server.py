from contextlib import asynccontextmanager
from fastapi import FastAPI, APIRouter, Request
from fastapi.responses import JSONResponse
from starlette.middleware.cors import CORSMiddleware
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
import logging
import logging.config
import os
import json
from config import db, CORS_ORIGINS
from routes import status

# Configure logging with structured JSON format for production
log_level = os.environ.get('LOG_LEVEL', 'INFO').upper()
log_format = os.environ.get('LOG_FORMAT', 'text')  # 'json' for production

class JSONFormatter(logging.Formatter):
    """JSON formatter for structured logging in production."""
    def format(self, record):
        log_obj = {
            "timestamp": self.formatTime(record, self.datefmt),
            "level": record.levelname,
            "logger": record.name,
            "message": record.getMessage(),
        }
        if record.exc_info:
            log_obj["exception"] = self.formatException(record.exc_info)
        return json.dumps(log_obj)

# Configure logging based on environment
handler = logging.StreamHandler()
if log_format == 'json':
    handler.setFormatter(JSONFormatter())
else:
    handler.setFormatter(logging.Formatter('%(asctime)s - %(name)s - %(levelname)s - %(message)s'))

logging.basicConfig(
    level=getattr(logging, log_level, logging.INFO),
    handlers=[handler]
)
logger = logging.getLogger(__name__)

# Rate limiter for DoS protection
# Uses Redis storage in production for multi-worker deployments
from config import REDIS_URL

if REDIS_URL:
    limiter = Limiter(key_func=get_remote_address, storage_uri=REDIS_URL)
    logger.info(f"Rate limiter configured with Redis storage")
else:
    limiter = Limiter(key_func=get_remote_address)
    logger.info("Rate limiter configured with in-memory storage (use REDIS_URL for production)")

# Lifespan context manager (modern pattern replacing on_event)
@asynccontextmanager
async def lifespan(app: FastAPI):
    """Handle startup and shutdown events."""
    # Startup
    logger.info("Starting up...")
    await db.connect()
    yield
    # Shutdown
    logger.info("Shutting down...")
    await db.close()

# Create the main app with lifespan manager
app = FastAPI(lifespan=lifespan)

# Attach limiter to app state
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")
api_router.include_router(status.router)

# Include the router in the main app
app.include_router(api_router)

# Secure CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=CORS_ORIGINS,
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    allow_headers=["Content-Type", "Authorization", "X-Requested-With"],
)

# Security headers middleware (OWASP recommendations)
from starlette.middleware.base import BaseHTTPMiddleware

class SecurityHeadersMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request, call_next):
        response = await call_next(request)
        response.headers["X-Content-Type-Options"] = "nosniff"
        response.headers["X-Frame-Options"] = "DENY"
        response.headers["X-XSS-Protection"] = "1; mode=block"
        response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
        return response

app.add_middleware(SecurityHeadersMiddleware)

# Health check endpoint with rate limiting
@app.get("/health")
@limiter.limit("100/minute")
async def health_check(request: Request):
    """Check API and database health."""
    if not db.client:
        return JSONResponse(
            status_code=503,
            content={"status": "starting", "database": "not_initialized"}
        )
    try:
        await db.client.admin.command('ping')
        return {"status": "healthy", "database": "connected"}
    except Exception as e:
        logger.error(f"Health check failed: {e}")
        return JSONResponse(
            status_code=503,
            content={"status": "unhealthy", "database": "disconnected"}
        )