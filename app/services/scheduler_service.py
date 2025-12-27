from apscheduler.schedulers.asyncio import AsyncIOScheduler
from app.repositories.crawler_source_repo import CrawlerSourceRepository
from app.db import get_database
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class SchedulerService:
    def __init__(self):
        self.scheduler = AsyncIOScheduler()

    async def mock_crawl_task(self, source_id: str, endpoint: str):
        """
        Proof-of-execution: Logs and STORES mock data in MongoDB.
        """
        logger.info(f"--- [CRAWL START] Source: {endpoint} ---")
        
        db = get_database()
        collection = db["crawled_data"]
        
        # Simulating data extraction
        mock_data = {
            "source_id": source_id,
            "content": f"Automated extract from {endpoint} at {datetime.utcnow().isoformat()}",
            "metadata": {
                "length": 1024,
                "status_code": 200,
                "engine": "Minimal-Crawler-v1"
            },
            "crawled_at": datetime.utcnow()
        }
        
        await collection.insert_one(mock_data)
        logger.info(f"Successfully stored data for {endpoint}")

    async def sync_jobs(self):
        """
        Loads active sources from DB and schedules them.
        Minimal implementation: runs every minute for demonstration.
        """
        db = get_database()
        repo = CrawlerSourceRepository(db)
        sources = await repo.get_all()
        
        # Clear existing jobs to avoid duplicates (minimalist approach)
        self.scheduler.remove_all_jobs()
        
        active_sources = [s for s in sources if s.status == "ACTIVE"]
        
        for source in active_sources:
            # For demonstration, we use a fixed 1-minute interval instead of complex CRON
            self.scheduler.add_job(
                self.mock_crawl_task,
                'interval',
                minutes=1,
                args=[str(source.id), source.endpoint],
                id=str(source.id)
            )
            logger.info(f"Scheduled mock task for: {source.endpoint}")

    def start(self):
        self.scheduler.start()
        logger.info("Scheduler started.")

    def shutdown(self):
        self.scheduler.shutdown()
        logger.info("Scheduler shut down.")

# Singleton instance
scheduler_service = SchedulerService()
