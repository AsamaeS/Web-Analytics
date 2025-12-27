from typing import List, Optional
from motor.motor_asyncio import AsyncIOMotorDatabase
from bson import ObjectId
from app.models.crawler_source import CrawlerSourceCreate, CrawlerSourceUpdate, CrawlerSourceDB
from datetime import datetime

class CrawlerSourceRepository:
    def __init__(self, db: AsyncIOMotorDatabase):
        self.collection = db["crawler_sources"]

    async def create(self, source: CrawlerSourceCreate) -> CrawlerSourceDB:
        source_dict = source.model_dump()
        source_dict["created_at"] = datetime.utcnow()
        source_dict["updated_at"] = datetime.utcnow()
        result = await self.collection.insert_one(source_dict)
        source_dict["_id"] = result.inserted_id
        return CrawlerSourceDB(**source_dict)

    async def get_all(self) -> List[CrawlerSourceDB]:
        sources = await self.collection.find().to_list(1000)
        return [CrawlerSourceDB(**s) for s in sources]

    async def get_by_id(self, id: str) -> Optional[CrawlerSourceDB]:
        if not ObjectId.is_valid(id):
            return None
        source = await self.collection.find_one({"_id": ObjectId(id)})
        return CrawlerSourceDB(**source) if source else None

    async def update(self, id: str, source: CrawlerSourceUpdate) -> Optional[CrawlerSourceDB]:
        if not ObjectId.is_valid(id):
            return None
        
        update_data = {k: v for k, v in source.model_dump().items() if v is not None}
        if not update_data:
            return await self.get_by_id(id)
        
        update_data["updated_at"] = datetime.utcnow()
        
        result = await self.collection.find_one_and_update(
            {"_id": ObjectId(id)},
            {"$set": update_data},
            return_document=True
        )
        return CrawlerSourceDB(**result) if result else None

    async def delete(self, id: str) -> bool:
        if not ObjectId.is_valid(id):
            return False
        result = await self.collection.delete_one({"_id": ObjectId(id)})
        return result.deleted_count > 0
