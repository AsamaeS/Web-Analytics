from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import Optional

class Settings(BaseSettings):
    APP_NAME: str = "Crawler Management Service"
    MONGO_URL: str = "mongodb://localhost:27017"
    DATABASE_NAME: str = "crawler_db"
    
    model_config = SettingsConfigDict(env_file=".env")

settings = Settings()
