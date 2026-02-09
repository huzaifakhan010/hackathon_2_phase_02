"""
Task model.

This module defines the Task SQLModel for task management with user isolation.

Future Extensions:
- recurrence_pattern: String field for recurring task patterns (e.g., "daily", "weekly")
- recurrence_end_date: DateTime field for when recurring tasks should stop
- reminder_time: DateTime field for task reminders
- shared_with_users: JSON array of user IDs for task collaboration
"""

from sqlmodel import SQLModel, Field, Relationship, Column
from sqlalchemy import JSON
from datetime import datetime
from typing import Optional, List

from .task import TaskStatus, TaskPriority


class Task(SQLModel, table=True):
    """
    Task model representing a todo item belonging to a user.

    Attributes:
        id: Primary key, auto-incrementing integer
        title: Task title (required)
        description: Detailed task description (optional)
        status: Current task status (todo, in-progress, done)
        priority: Task priority level (low, medium, high, urgent)
        tags: Array of tags for organization (max 5)
        due_date: Optional due date for task completion
        is_completed: Boolean completion flag
        created_at: Timestamp of task creation
        updated_at: Timestamp of last task modification
        user_id: Foreign key to owning user
        user: Relationship to owning user (not stored in DB)
    """

    __tablename__ = "tasks"

    id: Optional[int] = Field(default=None, primary_key=True)
    title: str = Field(max_length=200, min_length=1)
    description: Optional[str] = Field(default=None, max_length=5000)
    status: TaskStatus = Field(default=TaskStatus.TODO)
    priority: TaskPriority = Field(default=TaskPriority.MEDIUM)
    tags: List[str] = Field(default_factory=list, sa_column=Column(JSON))
    due_date: Optional[datetime] = Field(default=None)
    is_completed: bool = Field(default=False)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    user_id: int = Field(foreign_key="users.id", index=True)

    # Relationship (not a column)
    # user: Optional["User"] = Relationship(back_populates="tasks")
