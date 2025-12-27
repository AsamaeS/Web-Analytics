from typing import List, Optional
from app.repositories.crawler_source_repo import CrawlerSourceRepository
from app.models.crawler_source import CrawlerSourceCreate, CrawlerSourceUpdate, CrawlerSourceDB
from fastapi import HTTPException

class CrawlerSourceService:
    def __init__(self, repository: CrawlerSourceRepository):
        self.repository = repository

    async def create_source(self, source: CrawlerSourceCreate) -> CrawlerSourceDB:
        # Business logic: validate endpoint uniqueness or accessibility if needed
        return await self.repository.create(source)

    async def get_all_sources(self) -> List[CrawlerSourceDB]:
        return await self.repository.get_all()

    async def get_source_by_id(self, id: str) -> CrawlerSourceDB:
        source = await self.repository.get_by_id(id)
        if not source:
            raise HTTPException(status_code=404, detail="Crawler source not found")
        return source

    async def update_source(self, id: str, source: CrawlerSourceUpdate) -> CrawlerSourceDB:
        updated_source = await self.repository.update(id, source)
        if not updated_source:
            raise HTTPException(status_code=404, detail="Crawler source not found or update failed")
        return updated_source

    async def delete_source(self, id: str):
        success = await self.repository.delete(id)
        if not success:
            raise HTTPException(status_code=404, detail="Crawler source not found")
        return {"message": "Source deleted successfully"}
