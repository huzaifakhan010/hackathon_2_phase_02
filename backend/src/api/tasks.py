"""
Task management API endpoints.

This module provides CRUD operations for tasks with user isolation
and ownership validation.

Future Endpoints:
- POST /api/{user_id}/tasks/{task_id}/share - Share task with other users
- GET /api/{user_id}/tasks/recurring - List recurring tasks
- POST /api/{user_id}/tasks/reminders - Set task reminders
"""

from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlmodel import select
from datetime import datetime
from typing import Optional

from ..database import get_session
from ..models.task_model import Task
from ..schemas.task import TaskCreate, TaskUpdate, TaskResponse, TaskListResponse
from ..auth.dependencies import validate_user_access
from ..models.task import TaskStatus, TaskPriority

router = APIRouter(prefix="/api/{user_id}/tasks", tags=["Tasks"])


@router.post("", response_model=TaskResponse, status_code=status.HTTP_201_CREATED)
async def create_task(
    user_id: int,
    task_data: TaskCreate,
    session: AsyncSession = Depends(get_session),
    current_user: dict = Depends(validate_user_access),
):
    """
    Create a new task.

    Creates a new task for the authenticated user with automatic user_id assignment.

    Args:
        user_id: User ID from URL path
        task_data: Task creation data
        session: Database session
        current_user: Authenticated user from JWT token

    Returns:
        TaskResponse with created task details

    Raises:
        HTTPException 403: If user_id doesn't match authenticated user
    """
    # Create new task with user_id from token
    new_task = Task(
        **task_data.model_dump(),
        user_id=current_user["user_id"],
    )

    session.add(new_task)
    await session.commit()
    await session.refresh(new_task)

    return TaskResponse.model_validate(new_task)


@router.get("", response_model=TaskListResponse)
async def list_tasks(
    user_id: int,
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
    status: Optional[TaskStatus] = Query(None),
    priority: Optional[TaskPriority] = Query(None),
    search: Optional[str] = Query(None),
    sort_by: str = Query("created_at"),
    order: str = Query("desc"),
    session: AsyncSession = Depends(get_session),
    current_user: dict = Depends(validate_user_access),
):
    """
    List all tasks for the authenticated user.

    Returns paginated list of tasks filtered by user_id with support for
    filtering, searching, and sorting.

    Args:
        user_id: User ID from URL path
        page: Page number (default: 1)
        limit: Items per page (default: 10, max: 100)
        status: Filter by task status (optional)
        priority: Filter by task priority (optional)
        search: Search in title and description (optional)
        sort_by: Field to sort by (default: created_at)
        order: Sort order - asc or desc (default: desc)
        session: Database session
        current_user: Authenticated user from JWT token

    Returns:
        TaskListResponse with tasks and pagination metadata

    Raises:
        HTTPException 403: If user_id doesn't match authenticated user
    """
    from sqlalchemy import func, or_

    # Base query filtered by user_id
    statement = select(Task).where(Task.user_id == current_user["user_id"])

    # Apply status filter
    if status:
        statement = statement.where(Task.status == status)

    # Apply priority filter
    if priority:
        statement = statement.where(Task.priority == priority)

    # Apply text search
    if search:
        search_pattern = f"%{search}%"
        statement = statement.where(
            or_(
                Task.title.ilike(search_pattern),
                Task.description.ilike(search_pattern),
            )
        )

    # Count total tasks (before pagination)
    count_statement = select(func.count()).select_from(statement.subquery())
    total_result = await session.execute(count_statement)
    total = total_result.scalar()

    # Apply sorting
    sort_column = getattr(Task, sort_by, Task.created_at)
    if order == "desc":
        statement = statement.order_by(sort_column.desc())
    else:
        statement = statement.order_by(sort_column.asc())

    # Apply pagination
    statement = statement.offset((page - 1) * limit).limit(limit)

    # Execute query
    result = await session.execute(statement)
    tasks = result.scalars().all()

    # Calculate pagination metadata
    total_pages = (total + limit - 1) // limit if total > 0 else 0

    return TaskListResponse(
        data=[TaskResponse.model_validate(task) for task in tasks],
        pagination={
            "page": page,
            "limit": limit,
            "total": total,
            "total_pages": total_pages,
        },
    )


@router.get("/{task_id}", response_model=TaskResponse)
async def get_task(
    user_id: int,
    task_id: int,
    session: AsyncSession = Depends(get_session),
    current_user: dict = Depends(validate_user_access),
):
    """
    Get a single task by ID.

    Retrieves a specific task with ownership validation.

    Args:
        user_id: User ID from URL path
        task_id: Task ID to retrieve
        session: Database session
        current_user: Authenticated user from JWT token

    Returns:
        TaskResponse with task details

    Raises:
        HTTPException 403: If user_id doesn't match authenticated user
        HTTPException 404: If task not found or doesn't belong to user
    """
    # Query task with user_id filter
    statement = select(Task).where(
        Task.id == task_id,
        Task.user_id == current_user["user_id"],
    )
    result = await session.execute(statement)
    task = result.scalar_one_or_none()

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found",
        )

    return TaskResponse.model_validate(task)


@router.put("/{task_id}", response_model=TaskResponse)
async def update_task(
    user_id: int,
    task_id: int,
    task_data: TaskUpdate,
    session: AsyncSession = Depends(get_session),
    current_user: dict = Depends(validate_user_access),
):
    """
    Update an existing task.

    Updates task fields with ownership validation. Supports partial updates.

    Args:
        user_id: User ID from URL path
        task_id: Task ID to update
        task_data: Task update data (all fields optional)
        session: Database session
        current_user: Authenticated user from JWT token

    Returns:
        TaskResponse with updated task details

    Raises:
        HTTPException 403: If user_id doesn't match authenticated user
        HTTPException 404: If task not found or doesn't belong to user
    """
    # Query task with user_id filter
    statement = select(Task).where(
        Task.id == task_id,
        Task.user_id == current_user["user_id"],
    )
    result = await session.execute(statement)
    task = result.scalar_one_or_none()

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found",
        )

    # Update task fields
    update_data = task_data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(task, field, value)

    # Update timestamp
    task.updated_at = datetime.utcnow()

    session.add(task)
    await session.commit()
    await session.refresh(task)

    return TaskResponse.model_validate(task)


@router.delete("/{task_id}")
async def delete_task(
    user_id: int,
    task_id: int,
    session: AsyncSession = Depends(get_session),
    current_user: dict = Depends(validate_user_access),
):
    """
    Delete a task.

    Permanently removes a task with ownership validation.

    Args:
        user_id: User ID from URL path
        task_id: Task ID to delete
        session: Database session
        current_user: Authenticated user from JWT token

    Returns:
        Success message

    Raises:
        HTTPException 403: If user_id doesn't match authenticated user
        HTTPException 404: If task not found or doesn't belong to user
    """
    # Query task with user_id filter
    statement = select(Task).where(
        Task.id == task_id,
        Task.user_id == current_user["user_id"],
    )
    result = await session.execute(statement)
    task = result.scalar_one_or_none()

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found",
        )

    # Delete task
    await session.delete(task)
    await session.commit()

    return {"success": True, "message": "Task deleted successfully"}


@router.patch("/{task_id}/complete", response_model=TaskResponse)
async def toggle_task_completion(
    user_id: int,
    task_id: int,
    is_completed: bool,
    session: AsyncSession = Depends(get_session),
    current_user: dict = Depends(validate_user_access),
):
    """
    Toggle task completion status.

    Updates the is_completed flag for a task.

    Args:
        user_id: User ID from URL path
        task_id: Task ID to update
        is_completed: New completion status
        session: Database session
        current_user: Authenticated user from JWT token

    Returns:
        TaskResponse with updated task details

    Raises:
        HTTPException 403: If user_id doesn't match authenticated user
        HTTPException 404: If task not found or doesn't belong to user
    """
    # Query task with user_id filter
    statement = select(Task).where(
        Task.id == task_id,
        Task.user_id == current_user["user_id"],
    )
    result = await session.execute(statement)
    task = result.scalar_one_or_none()

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found",
        )

    # Update completion status
    task.is_completed = is_completed
    task.updated_at = datetime.utcnow()

    session.add(task)
    await session.commit()
    await session.refresh(task)

    return TaskResponse.model_validate(task)
