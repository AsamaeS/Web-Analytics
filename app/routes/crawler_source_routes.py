from fastapi import APIRouter, Depends, Body, status
from typing import List
from app.db import get_database
from app.repositories.crawler_source_repo import CrawlerSourceRepository
from app.services.crawler_source_service import CrawlerSourceService
from app.models.crawler_source import CrawlerSourceCreate, CrawlerSourceUpdate, CrawlerSourceDB

router = APIRouter(prefix="/sources", tags=["crawler-sources"])

async def get_crawler_service():
    db = get_database()
    repository = CrawlerSourceRepository(db)
    return CrawlerSourceService(repository)

@router.post("/", response_description="Add new crawler source", response_model=CrawlerSourceDB, status_code=status.HTTP_201_CREATED)
async def create_source(source: CrawlerSourceCreate = Body(...), service: CrawlerSourceService = Depends(get_crawler_service)):
    return await service.create_source(source)

@router.get("/", response_description="List all crawler sources", response_model=List[CrawlerSourceDB])
async def list_sources(service: CrawlerSourceService = Depends(get_crawler_service)):
    return await service.get_all_sources()

@router.get("/{id}", response_description="Get a single crawler source", response_model=CrawlerSourceDB)
async def show_source(id: str, service: CrawlerSourceService = Depends(get_crawler_service)):
    return await service.get_source_by_id(id)

@router.patch("/{id}", response_description="Update a crawler source", response_model=CrawlerSourceDB)
async def update_source(id: str, source: CrawlerSourceUpdate = Body(...), service: CrawlerSourceService = Depends(get_crawler_service)):
    return await service.update_source(id, source)

@router.delete("/{id}", response_description="Delete a crawler source")
async def delete_source(id: str, service: CrawlerSourceService = Depends(get_crawler_service)):
    return await service.delete_source(id)
