"""
User model.

This module defines the User SQLModel for authentication and user management.
"""

from sqlmodel import SQLModel, Field, Relationship
from datetime import datetime
from typing import Optional, List


class User(SQLModel, table=True):
    """
    User model representing an authenticated user of the system.

    Attributes:
        id: Primary key, auto-incrementing integer
        email: Unique email address for authentication
        password_hash: Bcrypt hashed password (never store plain text)
        name: User's display name
        created_at: Timestamp of user registration
        updated_at: Timestamp of last profile update
        tasks: Relationship to user's tasks (not stored in DB)
    """

    __tablename__ = "users"

    id: Optional[int] = Field(default=None, primary_key=True)
    email: str = Field(unique=True, index=True, max_length=255)
    password_hash: str = Field(max_length=255)
    name: str = Field(max_length=100)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    # Relationship (not a column)
    # tasks: List["Task"] = Relationship(back_populates="user", cascade_delete=True)
