"""
Environment configuration management using Pydantic Settings.

This module loads and validates environment variables required for the application.
All configuration is centralized here for easy management and type safety.
"""

from pydantic_settings import BaseSettings
from typing import Optional


class Settings(BaseSettings):
    """
    Application settings loaded from environment variables.

    All settings are validated on startup. Missing required settings will cause
    the application to fail fast with clear error messages.
    """

    # Database Configuration
    DATABASE_URL: str

    # Authentication Configuration
    BETTER_AUTH_SECRET: str

    # CORS Configuration
    CORS_ORIGINS: str = "http://localhost:3000"

    # Application Settings
    DEBUG: bool = False
    LOG_LEVEL: str = "INFO"

    # Server Configuration
    HOST: str = "0.0.0.0"
    PORT: int = 8000

    class Config:
        # Look for .env in parent directory (monorepo root)
        env_file = "../.env"
        env_file_encoding = "utf-8"
        case_sensitive = True
        extra = "ignore"  # Ignore frontend-specific env vars in shared .env

    def get_cors_origins(self) -> list[str]:
        """Parse CORS_ORIGINS string into list of origins."""
        return [origin.strip() for origin in self.CORS_ORIGINS.split(",")]

    def get_database_url_async(self) -> str:
        """
        Convert DATABASE_URL to async format for asyncpg.

        Removes incompatible parameters and converts SSL settings:
        - channel_binding=require (not supported by asyncpg)
        - sslmode=require -> ssl=require (asyncpg uses 'ssl' not 'sslmode')
        """
        url = self.DATABASE_URL

        # Remove channel_binding parameter (not supported by asyncpg)
        if "channel_binding=require" in url:
            url = url.replace("&channel_binding=require", "")
            url = url.replace("channel_binding=require&", "")
            url = url.replace("?channel_binding=require", "?")
            url = url.replace("channel_binding=require", "")

        # Convert sslmode to ssl for asyncpg
        if "sslmode=" in url:
            url = url.replace("sslmode=", "ssl=")

        # Convert to asyncpg format
        if url.startswith("postgresql://"):
            return url.replace("postgresql://", "postgresql+asyncpg://")
        return url


# Global settings instance
settings = Settings()
