# Backend Development Guidelines - FastAPI

This document provides development patterns and guidelines for the Phase II Backend API implementation.

## FastAPI Development Patterns

### Project Structure

```
backend/src/
├── main.py              # FastAPI app initialization
├── config.py            # Environment configuration
├── database.py          # Database connection & session management
├── models/              # SQLModel database models
├── schemas/             # Pydantic request/response models
├── api/                 # API route handlers
└── auth/                # Authentication logic
```

### Configuration Management

Use Pydantic Settings for environment configuration:

```python
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    DATABASE_URL: str
    BETTER_AUTH_SECRET: str

    class Config:
        env_file = ".env"
```

### Database Models (SQLModel)

Define models with proper type hints and validation:

```python
from sqlmodel import SQLModel, Field
from datetime import datetime
from typing import Optional

class User(SQLModel, table=True):
    __tablename__ = "users"

    id: Optional[int] = Field(default=None, primary_key=True)
    email: str = Field(unique=True, index=True, max_length=255)
    created_at: datetime = Field(default_factory=datetime.utcnow)
```

### Request/Response Schemas (Pydantic)

Separate schemas for create, update, and response:

```python
from pydantic import BaseModel, Field

class TaskCreate(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    description: Optional[str] = Field(None, max_length=5000)

class TaskResponse(BaseModel):
    id: int
    title: str

    class Config:
        from_attributes = True
```

### API Routers

Organize endpoints by resource:

```python
from fastapi import APIRouter, Depends

router = APIRouter(prefix="/api/tasks", tags=["Tasks"])

@router.get("", response_model=TaskListResponse)
async def list_tasks(
    session: AsyncSession = Depends(get_session),
    current_user: dict = Depends(get_current_user),
):
    # Implementation
    pass
```

### Authentication & Authorization

#### JWT Token Verification

```python
from fastapi import Depends, HTTPException, Header
from jose import jwt, JWTError

async def get_current_user(authorization: Optional[str] = Header(None)) -> dict:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing authorization")

    token = authorization.split(" ")[1]
    payload = jwt.decode(token, settings.BETTER_AUTH_SECRET, algorithms=["HS256"])
    return payload
```

#### User Isolation

Always filter queries by user_id:

```python
statement = select(Task).where(Task.user_id == current_user["user_id"])
```

### Error Handling

#### Custom Exception Handlers

```python
from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    return JSONResponse(
        status_code=422,
        content={
            "success": False,
            "error": {
                "code": "VALIDATION_ERROR",
                "message": "Invalid input data",
                "details": exc.errors()
            }
        }
    )
```

#### Consistent Error Format

All errors should follow this format:

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable message",
    "details": []
  }
}
```

### Database Operations

#### Async Session Management

```python
from sqlalchemy.ext.asyncio import AsyncSession

async def get_session() -> AsyncGenerator[AsyncSession, None]:
    async with async_session_maker() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise
```

#### Query Patterns

```python
# Select with filters
statement = select(Task).where(
    Task.user_id == user_id,
    Task.status == status
)
result = await session.execute(statement)
tasks = result.scalars().all()

# Count
count_statement = select(func.count()).select_from(Task).where(Task.user_id == user_id)
total = await session.execute(count_statement)

# Pagination
statement = statement.offset((page - 1) * limit).limit(limit)
```

### Input Validation

Use Pydantic validators for complex validation:

```python
from pydantic import field_validator

class TaskCreate(BaseModel):
    tags: List[str] = Field(default_factory=list)

    @field_validator("tags")
    @classmethod
    def validate_tags(cls, v):
        if len(v) > 5:
            raise ValueError("Maximum 5 tags allowed")
        return v
```

### CORS Configuration

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.get_cors_origins(),
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "PATCH"],
    allow_headers=["Authorization", "Content-Type"],
)
```

## Security Best Practices

### Password Hashing

Always use bcrypt for password hashing:

```python
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def hash_password(password: str) -> str:
    return pwd_context.hash(password)
```

### JWT Token Security

- Use HS256 algorithm with shared secret
- Include user_id and email in token claims
- Set reasonable expiration (24 hours)
- Verify token on every protected request

### User Isolation

- Filter all queries by user_id from JWT token
- Validate ownership before update/delete operations
- Return 403 Forbidden for cross-user access attempts

### Input Sanitization

- Use Pydantic validation for all inputs
- Enforce length limits on strings
- Use parameterized queries (SQLModel handles this)
- Validate enum values

## Testing

### Unit Tests

```python
import pytest
from httpx import AsyncClient

@pytest.mark.asyncio
async def test_create_task(client: AsyncClient, auth_token: str):
    response = await client.post(
        "/api/1/tasks",
        json={"title": "Test task"},
        headers={"Authorization": f"Bearer {auth_token}"}
    )
    assert response.status_code == 201
```

### Integration Tests

Test complete user flows:
1. Register user
2. Login
3. Create task
4. List tasks
5. Update task
6. Delete task

## Performance Optimization

### Database Indexes

Add indexes on frequently queried fields:

```python
user_id: int = Field(foreign_key="users.id", index=True)
```

### Connection Pooling

Configure appropriate pool size:

```python
engine = create_async_engine(
    url,
    pool_size=5,
    max_overflow=10,
    pool_pre_ping=True
)
```

### Pagination

Always paginate list endpoints:

```python
page: int = Query(1, ge=1)
limit: int = Query(10, ge=1, le=100)
```

## Deployment

### Environment Variables

Required:
- `DATABASE_URL`: Neon PostgreSQL connection string
- `BETTER_AUTH_SECRET`: JWT signing secret (32+ chars)
- `CORS_ORIGINS`: Allowed frontend origins

Optional:
- `DEBUG`: Enable debug mode (default: false)
- `LOG_LEVEL`: Logging level (default: INFO)

### Running in Production

```bash
uvicorn src.main:app --host 0.0.0.0 --port 8000 --workers 4
```

Or with gunicorn:

```bash
gunicorn src.main:app -w 4 -k uvicorn.workers.UvicornWorker
```

## Common Patterns

### Dependency Injection

```python
async def get_current_user(authorization: str = Header(None)) -> dict:
    # Verify token and return user
    pass

@router.get("/tasks")
async def list_tasks(current_user: dict = Depends(get_current_user)):
    # Use current_user
    pass
```

### Response Models

Always specify response models:

```python
@router.get("/tasks", response_model=TaskListResponse)
async def list_tasks():
    pass
```

### Error Handling

Catch specific exceptions and return appropriate status codes:

```python
try:
    # Database operation
    pass
except IntegrityError:
    raise HTTPException(status_code=400, detail="Duplicate entry")
except Exception:
    raise HTTPException(status_code=500, detail="Internal error")
```

## Code Quality

### Type Hints

Always use type hints:

```python
async def create_task(task_data: TaskCreate) -> TaskResponse:
    pass
```

### Docstrings

Document all public functions:

```python
async def create_task(task_data: TaskCreate) -> TaskResponse:
    """
    Create a new task.

    Args:
        task_data: Task creation data

    Returns:
        Created task with ID

    Raises:
        HTTPException: If validation fails
    """
    pass
```

### Linting

Use ruff and black:

```bash
ruff check src/
black src/
mypy src/
```

## Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [SQLModel Documentation](https://sqlmodel.tiangolo.com/)
- [Pydantic Documentation](https://docs.pydantic.dev/)
- [Python-JOSE Documentation](https://python-jose.readthedocs.io/)
