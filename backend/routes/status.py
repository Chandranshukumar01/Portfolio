from fastapi import APIRouter, Request, Depends
from typing import List, Dict, Any
from models import StatusCheck, StatusCheckCreate
from config import db
from slowapi import Limiter
from rate_limiter import limiter

router = APIRouter()

# Dependency to get the shared limiter from app.state
def get_limiter(request: Request) -> Limiter:
    return request.app.state.limiter


@router.get("/")
async def root() -> Dict[str, str]:
    return {"message": "Hello World"}


@router.post("/status", response_model=StatusCheck)
@limiter.limit("10/minute")
async def create_status_check(
    request: Request,
    input: StatusCheckCreate
) -> StatusCheck:
    """Create a new status check entry with rate limiting (10/min)."""
    
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Motor handles datetime serialization automatically
    doc = status_obj.model_dump()
    
    _ = await db.db.status_checks.insert_one(doc)
    return status_obj


@router.get("/status", response_model=List[StatusCheck])
@limiter.limit("50/minute")
async def get_status_checks(
    request: Request,
    limit: int = 50,
    skip: int = 0
) -> List[StatusCheck]:
    """
    Get status checks with pagination.
    - limit: max 100, default 50
    - skip: max 10000, default 0
    """
    
    # Cap limit and skip to prevent abuse
    capped_limit = min(limit, 100)
    capped_skip = min(skip, 10000)
    
    # Exclude MongoDB's _id field, sort by timestamp descending, apply pagination
    status_checks = await db.db.status_checks.find(
        {}, {"_id": 0}
    ).sort("timestamp", -1).skip(capped_skip).limit(capped_limit).to_list(capped_limit)
    
    return status_checks
