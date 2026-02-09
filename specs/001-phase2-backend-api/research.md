# Research Findings: Phase II Backend Implementation

**Feature**: Phase II Backend - Secure FastAPI REST API
**Date**: 2026-02-09
**Status**: Complete

## Overview

This document consolidates research findings for implementing a secure FastAPI backend with JWT authentication, Neon PostgreSQL persistence, and multi-user isolation. All technical decisions are documented with rationale and alternatives considered.

---

## 1. JWT Verification with Shared Secret

### Decision
Use **python-jose[cryptography]** library for JWT token verification with HS256 algorithm and shared secret from BETTER_AUTH_SECRET environment variable.

### Rationale
- python-jose is the de facto standard for JWT in Python FastAPI applications
- HS256 (HMAC with SHA-256) provides symmetric encryption suitable for shared secret scenarios
- Cryptography backend provides better performance and security than pure Python implementation
- Well-documented integration patterns with FastAPI dependency injection

### Implementation Pattern
```python
from jose import jwt, JWTError

def verify_token(token: str, secret: str) -> dict:
    try:
        payload = jwt.decode(token, secret, algorithms=["HS256"])
        return payload
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")
```

### Alternatives Considered
- **PyJWT**: Similar functionality but python-jose has better FastAPI ecosystem integration
- **Authlib**: More comprehensive but adds unnecessary complexity for simple JWT verification
- **RS256 (asymmetric)**: Rejected because frontend uses shared secret model, not public/private key pairs

### Token Structure
Frontend issues tokens with claims:
- `user_id`: Integer user identifier
- `email`: User email address
- `iat`: Issued at timestamp
- `exp`: Expiration timestamp (24 hours default)

---

## 2. FastAPI Authentication Middleware

### Decision
Use **FastAPI dependency injection** with `Depends()` rather than middleware for JWT authentication.

### Rationale
- Dependencies provide better granularity - can apply to specific endpoints
- Easier to test and mock in unit tests
- Better error handling with automatic 401 responses
- Cleaner separation of concerns - authentication logic isolated in dependencies
- Allows optional authentication for public endpoints

### Implementation Pattern
```python
from fastapi import Depends, HTTPException, Header
from typing import Optional

async def get_current_user(authorization: Optional[str] = Header(None)) -> dict:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing or invalid authorization header")

    token = authorization.split(" ")[1]
    payload = verify_token(token, settings.BETTER_AUTH_SECRET)

    if "user_id" not in payload:
        raise HTTPException(status_code=401, detail="Invalid token structure")

    return payload

# Usage in endpoint
@app.get("/api/{user_id}/tasks")
async def get_tasks(user_id: int, current_user: dict = Depends(get_current_user)):
    if current_user["user_id"] != user_id:
        raise HTTPException(status_code=403, detail="Access forbidden")
    # ... rest of logic
```

### Alternatives Considered
- **Middleware approach**: Rejected because it applies globally and makes testing harder
- **Manual header parsing in each endpoint**: Rejected due to code duplication and maintenance burden
- **FastAPI Security utilities**: Considered but dependency injection provides more flexibility

---

## 3. SQLModel with Neon PostgreSQL

### Decision
Use **SQLModel with async engine** and **asyncpg** driver for Neon Serverless PostgreSQL connection with connection pooling.

### Rationale
- SQLModel combines SQLAlchemy ORM with Pydantic validation - perfect for FastAPI
- Async engine enables non-blocking database operations for better performance
- asyncpg is the fastest PostgreSQL driver for Python
- Neon Serverless PostgreSQL is fully compatible with standard PostgreSQL drivers
- Connection pooling essential for serverless environments with connection limits

### Implementation Pattern
```python
from sqlmodel import create_engine, Session
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession

# Async engine with connection pooling
engine = create_async_engine(
    settings.DATABASE_URL.replace("postgresql://", "postgresql+asyncpg://"),
    echo=True,  # Development only
    pool_size=5,
    max_overflow=10,
    pool_pre_ping=True  # Verify connections before use
)

async def get_session() -> AsyncSession:
    async with AsyncSession(engine) as session:
        yield session
```

### Migration Strategy
Use **Alembic** for database migrations:
- Auto-generate migrations from SQLModel definitions
- Version control for schema changes
- Rollback capability for production safety

### Alternatives Considered
- **Sync SQLModel**: Rejected because async provides better performance under load
- **Raw SQL with asyncpg**: Rejected due to lack of ORM benefits and increased boilerplate
- **Prisma**: Rejected because SQLModel integrates better with FastAPI/Pydantic ecosystem

---

## 4. User Isolation Patterns

### Decision
Implement **automatic user_id filtering** in all queries using dependency injection and query builder patterns.

### Rationale
- Prevents accidental cross-user data leakage
- Centralizes isolation logic for consistency
- Easier to audit and test security
- Reduces developer error by making isolation automatic

### Implementation Pattern
```python
from sqlmodel import select

async def get_user_tasks(user_id: int, session: AsyncSession):
    # All queries automatically filter by user_id
    statement = select(Task).where(Task.user_id == user_id)
    results = await session.execute(statement)
    return results.scalars().all()

async def validate_task_ownership(task_id: int, user_id: int, session: AsyncSession):
    statement = select(Task).where(Task.id == task_id, Task.user_id == user_id)
    result = await session.execute(statement)
    task = result.scalar_one_or_none()

    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    return task
```

### Security Checklist
- ✅ All SELECT queries filter by user_id
- ✅ All UPDATE/DELETE operations validate ownership first
- ✅ Foreign key constraints enforce referential integrity
- ✅ No raw SQL queries that bypass user_id filtering
- ✅ Path parameter user_id must match JWT token user_id

### Alternatives Considered
- **Row-level security in PostgreSQL**: Rejected because application-level control is more explicit and testable
- **Separate databases per user**: Rejected due to complexity and cost
- **Manual filtering in each query**: Rejected due to error-prone nature

---

## 5. CORS Configuration for Frontend Integration

### Decision
Use **FastAPI CORSMiddleware** with explicit origin configuration from environment variable.

### Rationale
- FastAPI provides built-in CORS middleware with comprehensive options
- Environment-based configuration allows different settings for dev/staging/prod
- Explicit origin list more secure than wildcard
- Credentials support required for Authorization header

### Implementation Pattern
```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS.split(","),  # ["http://localhost:3000", "https://app.example.com"]
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "PATCH"],
    allow_headers=["Authorization", "Content-Type"],
    max_age=3600  # Cache preflight requests for 1 hour
)
```

### Configuration
- **Development**: `CORS_ORIGINS=http://localhost:3000`
- **Production**: `CORS_ORIGINS=https://yourdomain.vercel.app`
- **Multiple origins**: Comma-separated list

### Alternatives Considered
- **Wildcard origins (*)**: Rejected due to security concerns with credentials
- **No CORS (same-origin only)**: Rejected because frontend and backend on different domains
- **Proxy approach**: Rejected because adds deployment complexity

---

## 6. Password Hashing Security

### Decision
Use **passlib with bcrypt** algorithm for password hashing with 12 rounds.

### Rationale
- bcrypt is industry-standard for password hashing
- Adaptive algorithm - can increase rounds as hardware improves
- Built-in salt generation prevents rainbow table attacks
- passlib provides clean API and multiple algorithm support

### Implementation Pattern
```python
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def hash_password(password: str) -> str:
    return pwd_context.hash(password)

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)
```

### Security Parameters
- **Algorithm**: bcrypt
- **Rounds**: 12 (default, provides good balance of security and performance)
- **Salt**: Automatically generated per password
- **Storage**: Only hashed password stored, never plain text

### Alternatives Considered
- **argon2**: More modern but bcrypt is more widely supported and battle-tested
- **scrypt**: Good alternative but bcrypt has better library support in Python
- **PBKDF2**: Older standard, bcrypt provides better security

---

## 7. RESTful API Design Patterns

### Decision
Use **FastAPI APIRouter** with path parameter validation and consistent response models.

### Rationale
- APIRouter provides clean organization of related endpoints
- Path parameters automatically validated and type-converted
- Response models ensure consistent API contract
- Automatic OpenAPI documentation generation

### URL Pattern
```
/api/auth/signup          # POST - User registration
/api/auth/login           # POST - User authentication
/api/{user_id}/tasks      # GET - List tasks, POST - Create task
/api/{user_id}/tasks/{task_id}  # GET - Get task, PUT - Update, DELETE - Delete
/api/{user_id}/tasks/{task_id}/complete  # PATCH - Toggle completion
```

### Response Format
```python
# Success response
{
    "success": true,
    "data": { ... },
    "message": "Operation successful"
}

# Error response
{
    "success": false,
    "error": {
        "code": "VALIDATION_ERROR",
        "message": "Invalid input data",
        "details": [ ... ]
    }
}
```

### Pagination Pattern
```python
# Query parameters
?page=1&limit=10&sort_by=created_at&order=desc&status=todo&priority=high

# Response metadata
{
    "data": [ ... ],
    "pagination": {
        "page": 1,
        "limit": 10,
        "total": 100,
        "total_pages": 10
    }
}
```

### Alternatives Considered
- **GraphQL**: Rejected because REST is simpler for this use case and better supported by judges
- **Flat URL structure**: Rejected because /api/{user_id}/tasks pattern makes ownership explicit
- **Versioned URLs (/api/v1/)**: Deferred to future phases, not needed for Phase II MVP

---

## 8. Error Handling and Validation

### Decision
Use **Pydantic models for validation** with **custom exception handlers** for consistent error responses.

### Rationale
- Pydantic provides automatic validation with FastAPI
- Custom exception handlers ensure consistent error format
- Detailed validation errors help frontend display meaningful messages
- Logging integration for debugging without exposing sensitive data

### Implementation Pattern
```python
from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    return JSONResponse(
        status_code=400,
        content={
            "success": False,
            "error": {
                "code": "VALIDATION_ERROR",
                "message": "Invalid input data",
                "details": exc.errors()
            }
        }
    )

@app.exception_handler(Exception)
async def general_exception_handler(request: Request, exc: Exception):
    # Log full error for debugging
    logger.error(f"Unhandled exception: {exc}", exc_info=True)

    # Return generic error to user
    return JSONResponse(
        status_code=500,
        content={
            "success": False,
            "error": {
                "code": "INTERNAL_ERROR",
                "message": "An unexpected error occurred"
            }
        }
    )
```

### Validation Rules
- **Email**: Valid format, unique in database
- **Password**: Minimum 8 characters (enforced by frontend, validated by backend)
- **Task title**: Required, 1-200 characters
- **Task description**: Optional, max 5000 characters
- **Status**: Enum validation (todo, in-progress, done)
- **Priority**: Enum validation (low, medium, high, urgent)
- **Tags**: Array, max 5 items, each max 50 characters

### Alternatives Considered
- **Manual validation**: Rejected due to code duplication and maintenance burden
- **Marshmallow**: Rejected because Pydantic is native to FastAPI
- **Cerberus**: Rejected because Pydantic provides better type safety

---

## Summary of Key Decisions

| Area | Technology/Pattern | Rationale |
|------|-------------------|-----------|
| JWT Verification | python-jose with HS256 | Standard library, shared secret support |
| Authentication | FastAPI dependency injection | Granular control, better testing |
| Database | SQLModel + asyncpg + Neon | Async performance, Pydantic integration |
| User Isolation | Automatic user_id filtering | Security by default, prevents leakage |
| CORS | FastAPI CORSMiddleware | Built-in, environment-configurable |
| Password Hashing | passlib with bcrypt | Industry standard, adaptive security |
| API Design | APIRouter with path params | Clean organization, automatic validation |
| Error Handling | Pydantic + custom handlers | Consistent responses, detailed errors |

---

## Implementation Readiness

All research tasks completed. No NEEDS CLARIFICATION items remaining. Ready to proceed to Phase 1 design with:
- ✅ JWT verification approach defined
- ✅ Authentication middleware pattern selected
- ✅ Database connection strategy determined
- ✅ User isolation patterns established
- ✅ CORS configuration decided
- ✅ Password hashing approach chosen
- ✅ API design patterns documented
- ✅ Error handling strategy defined

**Next Step**: Generate data-model.md with SQLModel definitions based on research findings.
