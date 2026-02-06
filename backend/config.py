from motor.motor_asyncio import AsyncIOMotorClient
import os
from pathlib import Path
from dotenv import load_dotenv
import logging

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

logger = logging.getLogger(__name__)

# Validate required environment variables
def get_required_env(key: str) -> str:
    value = os.environ.get(key)
    if not value:
        raise RuntimeError(f"Missing required environment variable: {key}. Please set it in your .env file.")
    return value

# MongoDB connection
MONGO_URL = get_required_env('MONGO_URL')
DB_NAME = get_required_env('DB_NAME')
CORS_ORIGINS = os.environ.get('CORS_ORIGINS', 'http://localhost:3000').split(',')

# Redis URL for rate limiting (optional, falls back to in-memory)
# Set REDIS_URL in .env for production multi-worker deployments
REDIS_URL = os.environ.get('REDIS_URL', None)

from typing import Optional

class Database:
    client: Optional[AsyncIOMotorClient] = None
    db = None

    async def connect(self):
        """Connect to MongoDB with connection pooling."""
        self.client = AsyncIOMotorClient(
            MONGO_URL,
            maxPoolSize=50,
            minPoolSize=10,
            maxIdleTimeMS=30000,
            serverSelectionTimeoutMS=5000
        )
        self.db = self.client[DB_NAME]
        # Verify connection
        try:
            await self.client.admin.command('ping')
            logger.info("Successfully connected to MongoDB")
        except Exception as e:
            logger.error(f"Failed to connect to MongoDB: {e}")
            raise

    async def close(self):
        """Close MongoDB connection."""
        if self.client:
            self.client.close()
            logger.info("MongoDB connection closed")

db = Database()
