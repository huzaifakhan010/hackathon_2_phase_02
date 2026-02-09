"""
Database connection and session management.

This module configures the async SQLAlchemy engine with asyncpg driver
and provides session management for FastAPI dependency injection.
"""

from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
from sqlalchemy.orm import sessionmaker
from sqlmodel import SQLModel
from typing import AsyncGenerator

from .config import settings


# Create async engine with connection pooling
engine = create_async_engine(
    settings.get_database_url_async(),
    echo=settings.DEBUG,
    pool_size=5,
    max_overflow=10,
    pool_pre_ping=True,  # Verify connections before use
)

# Create async session factory
async_session_maker = sessionmaker(
    engine,
    class_=AsyncSession,
    expire_on_commit=False,
)


async def get_session() -> AsyncGenerator[AsyncSession, None]:
    """
    FastAPI dependency for database sessions.

    Yields an async session that automatically commits on success
    and rolls back on exceptions.

    Usage:
        @app.get("/items")
        async def get_items(session: AsyncSession = Depends(get_session)):
            ...
    """
    async with async_session_maker() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise


async def create_db_and_tables():
    """
    Create all database tables.

    This should be called on application startup to ensure
    all tables exist before handling requests.
    """
    async with engine.begin() as conn:
        await conn.run_sync(SQLModel.metadata.create_all)


async def close_db_connection():
    """
    Close database connection pool.

    This should be called on application shutdown to cleanly
    close all database connections.
    """
    await engine.dispose()
