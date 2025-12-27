from typing import Optional, Annotated, Dict, Any
from pydantic import BaseModel, Field, BeforeValidator, ConfigDict
from datetime import datetime

PyObjectId = Annotated[str, BeforeValidator(str)]

class CrawledDataDB(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    source_id: str
    content: str
    metadata: Dict[str, Any] = Field(default_factory=dict)
    crawled_at: datetime = Field(default_factory=datetime.utcnow)
    
    model_config = ConfigDict(
        populate_by_name=True,
        arbitrary_types_allowed=True
    )
