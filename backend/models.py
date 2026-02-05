from pydantic import BaseModel, Field, ConfigDict, field_validator
from datetime import datetime, timezone
import uuid
import re

class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str = Field(..., min_length=1, max_length=100)
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str = Field(..., min_length=1, max_length=100, description="Client name for status check")
    
    @field_validator('client_name')
    @classmethod
    def sanitize_client_name(cls, v: str) -> str:
        """Remove potential injection characters and trim whitespace."""
        sanitized = re.sub(r'[<>\"\';&]', '', v.strip())
        if not sanitized:
            raise ValueError('client_name cannot be empty after sanitization')
        return sanitized
