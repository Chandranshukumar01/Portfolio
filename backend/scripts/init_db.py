"""
Database initialization script.
Run this script to set up indexes and initial data.
Usage: python scripts/init_db.py
"""
import asyncio
import logging
import sys
from pathlib import Path
sys.path.append(str(Path(__file__).parent.parent))

from config import db

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

async def init_database():
    """Initialize database with required indexes."""
    try:
        await db.connect()
        logger.info("Connected to MongoDB")
        
        # Create indexes for status_checks collection
        await db.db.status_checks.create_index("timestamp", background=True)
        logger.info("Created index on status_checks.timestamp")
        
        # Create compound index for efficient pagination
        await db.db.status_checks.create_index(
            [("timestamp", -1)], 
            background=True,
            name="timestamp_desc"
        )
        logger.info("Created descending index on status_checks.timestamp")
        
        logger.info("Database initialization complete!")
        
    except Exception as e:
        logger.error(f"Database initialization failed: {e}")
        raise
    finally:
        await db.close()

if __name__ == "__main__":
    asyncio.run(init_database())
