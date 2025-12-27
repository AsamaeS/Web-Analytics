from app.routes.crawler_source_routes import router as crawler_router
from app.routes.crawled_data_routes import router as data_router
from app.db import connect_to_mongo, close_mongo_connection
from app.config import settings
from app.services.scheduler_service import scheduler_service
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title=settings.APP_NAME)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup_db_client():
    await connect_to_mongo()
    # Start scheduler and initial sync
    scheduler_service.start()
    await scheduler_service.sync_jobs()

@app.on_event("shutdown")
async def shutdown_db_client():
    scheduler_service.shutdown()
    await close_mongo_connection()

app.include_router(crawler_router)
app.include_router(data_router)

@app.get("/")
async def root():
    return {"message": f"Welcome to {settings.APP_NAME}"}
