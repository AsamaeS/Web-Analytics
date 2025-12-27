from enum import Enum
from typing import Optional, Annotated
from pydantic import BaseModel, Field, BeforeValidator, ConfigDict
from datetime import datetime

# Represents a MongoDB ObjecID as a string
PyObjectId = Annotated[str, BeforeValidator(str)]

class SourceType(str, Enum):
    URL = "URL"
    RSS = "RSS"
    FTP = "FTP"

class SourceStatus(str, Enum):
    ACTIVE = "ACTIVE"
    INACTIVE = "INACTIVE"
    ERROR = "ERROR"

class CrawlerSourceBase(BaseModel):
    type: SourceType
    endpoint: str
    frequency: str = Field(..., description="Cron expression or interval")
    rate_limit: int = Field(..., gt=0)
    status: SourceStatus = SourceStatus.INACTIVE

class CrawlerSourceCreate(CrawlerSourceBase):
    pass

class CrawlerSourceUpdate(BaseModel):
    type: Optional[SourceType] = None
    endpoint: Optional[str] = None
    frequency: Optional[str] = None
    rate_limit: Optional[int] = None
    status: Optional[SourceStatus] = None

class CrawlerSourceDB(CrawlerSourceBase):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    
    model_config = ConfigDict(
        populate_by_name=True,
        arbitrary_types_allowed=True,
        json_schema_extra={
            "example": {
                "type": "URL",
                "endpoint": "https://example.com",
                "frequency": "0 * * * *",
                "rate_limit": 10,
                "status": "ACTIVE"
            }
        }
    )
