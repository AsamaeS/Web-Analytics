from fastapi import APIRouter, Depends
from typing import List
from app.db import get_database
from app.models.crawled_data import CrawledDataDB

router = APIRouter(prefix="/data", tags=["crawled-data"])

@router.get("/", response_description="List all crawled data", response_model=List[CrawledDataDB])
async def list_crawled_data(source_id: str = None):
    db = get_database()
    query = {}
    if source_id:
        query = {"source_id": source_id}
    
    data = await db["crawled_data"].find(query).sort("crawled_at", -1).to_list(100)
    return [CrawledDataDB(**d) for d in data]

@router.get("/{id}", response_description="Get single data item", response_model=CrawledDataDB)
async def get_data_item(id: str):
    from bson import ObjectId
    db = get_database()
    item = await db["crawled_data"].find_one({"_id": ObjectId(id)})
    return CrawledDataDB(**item) if item else None
