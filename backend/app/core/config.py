from pydantic_settings import BaseSettings
from pydantic import Field


class Settings(BaseSettings):
    APP_NAME: str = "TrustShield AI"
    SECRET_KEY: str = "trustshield-secret-key-change-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60
    DATABASE_URL: str = "sqlite:///./trustshield.db"

    class Config:
        env_file = ".env"
        extra = "allow"


settings = Settings()
