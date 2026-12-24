from __future__ import annotations

from functools import lru_cache
from typing import List
from pydantic import field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    DATABASE_URL: str = "postgresql+psycopg2://postgres:postgres@localhost:5432/rescuesphere_xr"
    JWT_SECRET_KEY: str = "rescuesphere-xr-dev-secret-change-me-in-production-2026"
    JWT_ALGORITHM: str = "HS256"
    JWT_EXPIRE_MINUTES: int = 720
    CORS_ORIGINS: str = "http://localhost:5173,http://127.0.0.1:5173"
    APP_ENV: str = "development"
    DEMO_MODE: bool = True

    @field_validator("DATABASE_URL")
    @classmethod
    def validate_postgres_only(cls, value: str) -> str:
        trimmed = value.strip()
        lower = trimmed.lower()
        if lower.startswith("postgres://"):
            return "postgresql://" + trimmed[len("postgres://"):]
        if not (lower.startswith("postgresql://") or lower.startswith("postgresql+psycopg2://") or lower.startswith("postgresql+psycopg://")):
            raise ValueError(
                "RescueSphere XR requires PostgreSQL only. "
                "Set DATABASE_URL to a postgresql:// or postgresql+psycopg2:// URI. SQLite is not permitted."
            )
        return trimmed

    @property
    def cors_origin_list(self) -> List[str]:
        return [origin.strip() for origin in self.CORS_ORIGINS.split(",") if origin.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
