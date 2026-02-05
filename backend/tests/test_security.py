import pytest
import sys
import os

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from httpx import AsyncClient

@pytest.mark.asyncio
async def test_cors_allowed_origin(async_client: AsyncClient):
    """Verify CORS headers allow trusted origins."""
    response = await async_client.options(
        "/api/status",
        headers={"Origin": "http://localhost:3000", "Access-Control-Request-Method": "POST"}
    )
    assert response.status_code == 200
    assert "access-control-allow-origin" in response.headers

@pytest.mark.asyncio
async def test_input_validation_empty_name(async_client: AsyncClient):
    """Verify that empty client_name is rejected."""
    response = await async_client.post("/api/status", json={"client_name": ""})
    assert response.status_code == 422

@pytest.mark.asyncio
async def test_input_validation_too_long(async_client: AsyncClient):
    """Verify that client_name > 100 chars is rejected."""
    long_name = "a" * 101
    response = await async_client.post("/api/status", json={"client_name": long_name})
    assert response.status_code == 422

@pytest.mark.asyncio
async def test_health_endpoint(async_client: AsyncClient):
    """Verify health endpoint exists."""
    response = await async_client.get("/health")
    # May return 503 if DB not connected in test, but endpoint should exist
    assert response.status_code in [200, 503]
