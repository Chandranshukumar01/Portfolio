import asyncio
import sys
import os
import pytest
from httpx import AsyncClient, ASGITransport

# Add parent directory to path so we can import server
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from server import app
from config import db

# Mock the database connection to avoid hitting real DB during tests
@pytest.fixture(autouse=True)
async def mock_db():
    # Store original methods
    original_connect = db.connect
    original_close = db.close
    
    # Mock methods
    async def mock_connect():
        pass
        
    async def mock_close():
        pass
        
    db.connect = mock_connect
    db.close = mock_close
    
    yield
    
    # Restore
    db.connect = original_connect
    db.close = original_close

@pytest.fixture
async def async_client():
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as client:
        yield client
