from slowapi import Limiter
from slowapi.util import get_remote_address
from config import REDIS_URL
import logging

logger = logging.getLogger("backend.rate_limiter")

# Rate limiter for DoS protection
# Uses Redis storage in production for multi-worker deployments

if REDIS_URL:
    limiter = Limiter(key_func=get_remote_address, storage_uri=REDIS_URL)
    # Logging here might be too early if logging isn't config'd, but we'll try
else:
    limiter = Limiter(key_func=get_remote_address)
