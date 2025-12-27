from motor.motor_asyncio import AsyncIOMotorClient
from app.config import settings

class Database:
    client: AsyncIOMotorClient = None
    db = None

db = Database()

async def connect_to_mongo():
    db.client = AsyncIOMotorClient(settings.MONGO_URL)
    db.db = db.client[settings.DATABASE_NAME]

async def close_mongo_connection():
    db.client.close()

def get_database():
    return db.db
