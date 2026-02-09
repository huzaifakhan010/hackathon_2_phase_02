# Data Model: Phase II Backend

**Feature**: Phase II Backend - Secure FastAPI REST API
**Date**: 2026-02-09
**Status**: Complete

## Overview

This document defines the database schema for the Phase II Full-Stack Todo Web Application backend using SQLModel. The schema supports multi-user task management with proper isolation, authentication, and referential integrity.

---

## Database Technology

- **Database**: Neon Serverless PostgreSQL
- **ORM**: SQLModel (combines SQLAlchemy + Pydantic)
- **Driver**: asyncpg (async PostgreSQL driver)
- **Migration Tool**: Alembic (for schema versioning)

---

## Entity Relationship Diagram

```
┌─────────────────────┐
│       User          │
├─────────────────────┤
│ id (PK)             │
│ email (UNIQUE)      │
│ password_hash       │
│ name                │
│ created_at          │
│ updated_at          │
└─────────────────────┘
          │
          │ 1:N
          │
          ▼
┌─────────────────────┐
│       Task          │
├─────────────────────┤
│ id (PK)             │
│ title               │
│ description         │
│ status              │
│ priority            │
│ tags                │
│ due_date            │
│ is_completed        │
│ created_at          │
│ updated_at          │
│ user_id (FK)        │
└─────────────────────┘
```

**Relationship**: User has many Tasks (one-to-many). Task belongs to User (foreign key with cascade delete).

---

## User Model

### SQLModel Definition

```python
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
    tasks: List["Task"] = Relationship(back_populates="user", cascade_delete=True)
```

### Field Specifications

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| `id` | Integer | PRIMARY KEY, AUTO INCREMENT | Unique user identifier |
| `email` | String(255) | UNIQUE, NOT NULL, INDEXED | User email for authentication |
| `password_hash` | String(255) | NOT NULL | Bcrypt hashed password |
| `name` | String(100) | NOT NULL | User display name |
| `created_at` | DateTime | NOT NULL, DEFAULT NOW() | Registration timestamp (UTC) |
| `updated_at` | DateTime | NOT NULL, DEFAULT NOW() | Last update timestamp (UTC) |

### Indexes

- **Primary Index**: `id` (automatic)
- **Unique Index**: `email` (for fast lookup and uniqueness enforcement)

### Validation Rules

- Email must be valid format (validated by Pydantic)
- Email must be unique across all users
- Password must be hashed with bcrypt before storage
- Name must be 1-100 characters
- Timestamps automatically managed by application

### Security Considerations

- Password field stores only bcrypt hash, never plain text
- Email index enables fast authentication lookups
- No sensitive data exposed in relationships
- Cascade delete ensures orphaned tasks are removed when user deleted

---

## Task Model

### SQLModel Definition

```python
from sqlmodel import SQLModel, Field, Relationship
from datetime import datetime
from typing import Optional, List
from enum import Enum

class TaskStatus(str, Enum):
    """Task status enumeration"""
    TODO = "todo"
    IN_PROGRESS = "in-progress"
    DONE = "done"

class TaskPriority(str, Enum):
    """Task priority enumeration"""
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    URGENT = "urgent"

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
    user: Optional[User] = Relationship(back_populates="tasks")
```

### Field Specifications

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| `id` | Integer | PRIMARY KEY, AUTO INCREMENT | Unique task identifier |
| `title` | String(200) | NOT NULL, 1-200 chars | Task title |
| `description` | String(5000) | NULLABLE, max 5000 chars | Detailed description |
| `status` | Enum | NOT NULL, DEFAULT 'todo' | Task status (todo/in-progress/done) |
| `priority` | Enum | NOT NULL, DEFAULT 'medium' | Priority level (low/medium/high/urgent) |
| `tags` | JSON Array | NOT NULL, DEFAULT [] | Array of tag strings (max 5) |
| `due_date` | DateTime | NULLABLE | Optional due date (UTC) |
| `is_completed` | Boolean | NOT NULL, DEFAULT false | Completion flag |
| `created_at` | DateTime | NOT NULL, DEFAULT NOW() | Creation timestamp (UTC) |
| `updated_at` | DateTime | NOT NULL, DEFAULT NOW() | Last update timestamp (UTC) |
| `user_id` | Integer | FOREIGN KEY, NOT NULL, INDEXED | Reference to owning user |

### Indexes

- **Primary Index**: `id` (automatic)
- **Foreign Key Index**: `user_id` (for fast user-based queries)
- **Composite Index**: `(user_id, status)` (for filtered queries)
- **Composite Index**: `(user_id, created_at)` (for sorted queries)

### Validation Rules

- Title required, 1-200 characters
- Description optional, max 5000 characters
- Status must be one of: todo, in-progress, done
- Priority must be one of: low, medium, high, urgent
- Tags array max 5 items, each tag max 50 characters
- Due date must be in future (application-level validation)
- user_id must reference existing user

### Foreign Key Constraints

```sql
FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
```

- **ON DELETE CASCADE**: When user is deleted, all their tasks are automatically deleted
- **Referential Integrity**: Cannot create task with non-existent user_id

### Security Considerations

- All queries MUST filter by user_id to enforce isolation
- user_id indexed for fast filtering performance
- No direct access to tasks without user authentication
- Ownership validation required for update/delete operations

---

## Pydantic Schemas (Request/Response Models)

### User Schemas

```python
from pydantic import BaseModel, EmailStr
from datetime import datetime

class UserCreate(BaseModel):
    """Schema for user registration"""
    email: EmailStr
    password: str  # Plain text, will be hashed
    name: str

class UserLogin(BaseModel):
    """Schema for user login"""
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    """Schema for user data in responses (no password)"""
    id: int
    email: str
    name: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class TokenResponse(BaseModel):
    """Schema for authentication token response"""
    access_token: str
    token_type: str = "bearer"
    user: UserResponse
```

### Task Schemas

```python
from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional, List

class TaskCreate(BaseModel):
    """Schema for creating new task"""
    title: str = Field(min_length=1, max_length=200)
    description: Optional[str] = Field(None, max_length=5000)
    status: TaskStatus = TaskStatus.TODO
    priority: TaskPriority = TaskPriority.MEDIUM
    tags: List[str] = Field(default_factory=list, max_items=5)
    due_date: Optional[datetime] = None

class TaskUpdate(BaseModel):
    """Schema for updating existing task (all fields optional)"""
    title: Optional[str] = Field(None, min_length=1, max_length=200)
    description: Optional[str] = Field(None, max_length=5000)
    status: Optional[TaskStatus] = None
    priority: Optional[TaskPriority] = None
    tags: Optional[List[str]] = Field(None, max_items=5)
    due_date: Optional[datetime] = None
    is_completed: Optional[bool] = None

class TaskResponse(BaseModel):
    """Schema for task data in responses"""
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
    """Schema for paginated task list"""
    data: List[TaskResponse]
    pagination: dict
```

---

## Database Initialization

### Connection Setup

```python
from sqlmodel import create_engine
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
from sqlalchemy.orm import sessionmaker

# Async engine for production
engine = create_async_engine(
    settings.DATABASE_URL.replace("postgresql://", "postgresql+asyncpg://"),
    echo=settings.DEBUG,
    pool_size=5,
    max_overflow=10,
    pool_pre_ping=True
)

# Session factory
async_session = sessionmaker(
    engine, class_=AsyncSession, expire_on_commit=False
)

async def get_session() -> AsyncSession:
    async with async_session() as session:
        yield session
```

### Table Creation

```python
from sqlmodel import SQLModel

async def create_db_and_tables():
    """Create all tables in database"""
    async with engine.begin() as conn:
        await conn.run_sync(SQLModel.metadata.create_all)
```

---

## Migration Strategy

### Alembic Configuration

1. **Initialize Alembic**:
   ```bash
   alembic init alembic
   ```

2. **Configure alembic.ini**:
   - Set `sqlalchemy.url` to use DATABASE_URL from environment

3. **Generate Migration**:
   ```bash
   alembic revision --autogenerate -m "Initial schema"
   ```

4. **Apply Migration**:
   ```bash
   alembic upgrade head
   ```

### Migration Best Practices

- Always review auto-generated migrations before applying
- Test migrations on staging before production
- Keep migrations small and focused
- Document breaking changes in migration messages
- Maintain rollback capability for all migrations

---

## Query Patterns

### User Isolation Pattern

```python
from sqlmodel import select

async def get_user_tasks(user_id: int, session: AsyncSession) -> List[Task]:
    """Get all tasks for a specific user"""
    statement = select(Task).where(Task.user_id == user_id)
    results = await session.execute(statement)
    return results.scalars().all()

async def validate_task_ownership(
    task_id: int,
    user_id: int,
    session: AsyncSession
) -> Task:
    """Validate task belongs to user and return it"""
    statement = select(Task).where(
        Task.id == task_id,
        Task.user_id == user_id
    )
    result = await session.execute(statement)
    task = result.scalar_one_or_none()

    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    return task
```

### Filtering and Sorting

```python
async def get_filtered_tasks(
    user_id: int,
    status: Optional[TaskStatus],
    priority: Optional[TaskPriority],
    search: Optional[str],
    sort_by: str,
    order: str,
    page: int,
    limit: int,
    session: AsyncSession
) -> tuple[List[Task], int]:
    """Get filtered and sorted tasks with pagination"""
    # Base query with user isolation
    statement = select(Task).where(Task.user_id == user_id)

    # Apply filters
    if status:
        statement = statement.where(Task.status == status)
    if priority:
        statement = statement.where(Task.priority == priority)
    if search:
        statement = statement.where(
            or_(
                Task.title.ilike(f"%{search}%"),
                Task.description.ilike(f"%{search}%")
            )
        )

    # Count total before pagination
    count_statement = select(func.count()).select_from(statement.subquery())
    total = await session.execute(count_statement)
    total_count = total.scalar()

    # Apply sorting
    sort_column = getattr(Task, sort_by, Task.created_at)
    if order == "desc":
        statement = statement.order_by(sort_column.desc())
    else:
        statement = statement.order_by(sort_column.asc())

    # Apply pagination
    statement = statement.offset((page - 1) * limit).limit(limit)

    # Execute query
    results = await session.execute(statement)
    tasks = results.scalars().all()

    return tasks, total_count
```

---

## Summary

### Key Design Decisions

1. **SQLModel**: Combines SQLAlchemy ORM with Pydantic validation for type-safe models
2. **Async Engine**: Non-blocking database operations for better performance
3. **User Isolation**: All queries filter by user_id to enforce multi-tenancy
4. **Cascade Delete**: User deletion automatically removes all their tasks
5. **Enums**: Status and priority use Python enums for type safety
6. **JSON Tags**: Tags stored as JSON array for flexibility
7. **Indexes**: Strategic indexes on user_id, status, and created_at for query performance
8. **Pydantic Schemas**: Separate request/response models for API contract

### Implementation Checklist

- ✅ User model with authentication fields defined
- ✅ Task model with all required fields defined
- ✅ Foreign key relationship established
- ✅ Indexes planned for performance
- ✅ Pydantic schemas for request/response defined
- ✅ Query patterns for user isolation documented
- ✅ Migration strategy with Alembic planned
- ✅ Connection pooling configured

**Next Step**: Generate API contracts in OpenAPI format based on these models.
