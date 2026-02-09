"""
Task schemas for request/response validation.

This module defines Pydantic models for task-related API operations.
"""

from pydantic import BaseModel, Field, field_validator
from datetime import datetime
from typing import Optional, List

from ..models.task import TaskStatus, TaskPriority


class TaskCreate(BaseModel):
    """Schema for creating new task."""

    title: str = Field(min_length=1, max_length=200, description="Task title")
    description: Optional[str] = Field(None, max_length=5000, description="Task description")
    status: TaskStatus = TaskStatus.TODO
    priority: TaskPriority = TaskPriority.MEDIUM
    tags: List[str] = Field(default_factory=list, max_length=5, description="Task tags (max 5)")
    due_date: Optional[datetime] = None

    @field_validator("tags")
    @classmethod
    def validate_tags(cls, v):
        """Validate tags array."""
        if len(v) > 5:
            raise ValueError("Maximum 5 tags allowed")
        for tag in v:
            if len(tag) > 50:
                raise ValueError("Each tag must be 50 characters or less")
        return v


class TaskUpdate(BaseModel):
    """Schema for updating existing task (all fields optional)."""

    title: Optional[str] = Field(None, min_length=1, max_length=200)
    description: Optional[str] = Field(None, max_length=5000)
    status: Optional[TaskStatus] = None
    priority: Optional[TaskPriority] = None
    tags: Optional[List[str]] = Field(None, max_length=5)
    due_date: Optional[datetime] = None
    is_completed: Optional[bool] = None

    @field_validator("tags")
    @classmethod
    def validate_tags(cls, v):
        """Validate tags array."""
        if v is not None:
            if len(v) > 5:
                raise ValueError("Maximum 5 tags allowed")
            for tag in v:
                if len(tag) > 50:
                    raise ValueError("Each tag must be 50 characters or less")
        return v


class TaskResponse(BaseModel):
    """Schema for task data in responses."""

    id: int
    title: str
    description: Optional[str]
    status: TaskStatus
    priority: TaskPriority
    tags: List[str]
    due_date: Optional[datetime]
    is_completed: bool
    created_at: datetime
    updated_at: datetime
    user_id: int

    class Config:
        from_attributes = True


class TaskListResponse(BaseModel):
    """Schema for paginated task list."""

    data: List[TaskResponse]
    pagination: dict
