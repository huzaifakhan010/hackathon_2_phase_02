# Quickstart Guide: Phase II Backend

**Feature**: Phase II Backend - Secure FastAPI REST API
**Date**: 2026-02-09
**Status**: Complete

## Overview

This guide provides step-by-step instructions for setting up and running the Phase II backend API service locally. The backend provides secure, multi-user task management through RESTful endpoints with JWT authentication and Neon PostgreSQL persistence.

---

## Prerequisites

### Required Software

- **Python**: 3.11 or higher
- **uv**: Python package manager (install via `pip install uv`)
- **PostgreSQL Client**: For database verification (optional)
- **Git**: For version control
- **WSL 2**: If on Windows (recommended for development)

### Required Accounts

- **Neon Account**: Sign up at https://neon.tech for serverless PostgreSQL
- **GitHub Account**: For repository access and version control

---

## Step 1: Environment Setup

### 1.1 Clone Repository

```bash
cd /path/to/your/workspace
git clone <repository-url>
cd hackathon-II/phase
git checkout 001-phase2-backend-api
```

### 1.2 Create Environment File

Create `.env` file in the `backend/` directory:

```bash
cd backend
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Database Configuration
DATABASE_URL=postgresql://username:password@ep-xxx.neon.tech/dbname?sslmode=require

# Authentication Secret (MUST match frontend)
BETTER_AUTH_SECRET=your-super-secret-key-min-32-chars-long

# CORS Configuration
CORS_ORIGINS=http://localhost:3000,http://localhost:3001

# Application Settings
DEBUG=true
LOG_LEVEL=INFO

# Server Configuration
HOST=0.0.0.0
PORT=8000
```

**CRITICAL**: The `BETTER_AUTH_SECRET` must be:
- At least 32 characters long
- Identical between frontend and backend
- Kept secret and never committed to version control

### 1.3 Generate Shared Secret

Generate a secure secret for JWT signing:

```bash
# Using Python
python -c "import secrets; print(secrets.token_urlsafe(32))"

# Using OpenSSL
openssl rand -base64 32
```

Copy the generated secret to both frontend and backend `.env` files.

---

## Step 2: Database Setup

### 2.1 Create Neon Database

1. Visit https://neon.tech and sign in
2. Create a new project: "hackathon-todo-app"
3. Create a database: "todo_db"
4. Copy the connection string from the dashboard
5. Update `DATABASE_URL` in `.env` file

**Connection String Format**:
```
postgresql://username:password@ep-xxx-xxx.neon.tech/todo_db?sslmode=require
```

### 2.2 Verify Database Connection

Test the connection:

```bash
# Using psql (if installed)
psql "postgresql://username:password@ep-xxx.neon.tech/todo_db?sslmode=require"

# Or using Python
python -c "
import asyncpg
import asyncio

async def test():
    conn = await asyncpg.connect('your-connection-string')
    version = await conn.fetchval('SELECT version()')
    print(f'Connected: {version}')
    await conn.close()

asyncio.run(test())
"
```

### 2.3 Initialize Database Schema

The application will automatically create tables on first run, but you can also use Alembic for migrations:

```bash
# Install dependencies first (see Step 3)
cd backend

# Initialize Alembic (first time only)
alembic init alembic

# Generate initial migration
alembic revision --autogenerate -m "Initial schema"

# Apply migration
alembic upgrade head
```

---

## Step 3: Install Dependencies

### 3.1 Install Python Dependencies

```bash
cd backend

# Install dependencies with uv
uv pip install -r requirements.txt

# Or install in development mode
uv pip install -e ".[dev]"
```

### 3.2 Verify Installation

```bash
# Check FastAPI installation
python -c "import fastapi; print(f'FastAPI {fastapi.__version__}')"

# Check SQLModel installation
python -c "import sqlmodel; print(f'SQLModel {sqlmodel.__version__}')"

# Check python-jose installation
python -c "import jose; print('python-jose installed')"
```

---

## Step 4: Run Development Server

### 4.1 Start Backend Server

```bash
cd backend

# Run with uvicorn (development mode with auto-reload)
uvicorn src.main:app --reload --host 0.0.0.0 --port 8000

# Or run with uv
uv run uvicorn src.main:app --reload --host 0.0.0.0 --port 8000
```

**Expected Output**:
```
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
INFO:     Started reloader process [xxxxx] using StatReload
INFO:     Started server process [xxxxx]
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```

### 4.2 Verify Server is Running

Open browser and navigate to:
- **API Docs**: http://localhost:8000/docs (Swagger UI)
- **Alternative Docs**: http://localhost:8000/redoc (ReDoc)
- **Health Check**: http://localhost:8000/health (if implemented)

---

## Step 5: Test API Endpoints

### 5.1 Test User Registration

```bash
curl -X POST http://localhost:8000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "SecurePass123!",
    "name": "Test User"
  }'
```

**Expected Response**:
```json
{
  "success": true,
  "data": {
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "token_type": "bearer",
    "user": {
      "id": 1,
      "email": "test@example.com",
      "name": "Test User",
      "created_at": "2026-02-09T10:30:00Z",
      "updated_at": "2026-02-09T10:30:00Z"
    }
  },
  "message": "User registered successfully"
}
```

### 5.2 Test User Login

```bash
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "SecurePass123!"
  }'
```

Save the `access_token` from the response for subsequent requests.

### 5.3 Test Task Creation

```bash
# Replace <TOKEN> with actual token from login
curl -X POST http://localhost:8000/api/1/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{
    "title": "Complete project documentation",
    "description": "Write comprehensive docs for Phase II",
    "status": "todo",
    "priority": "high",
    "tags": ["documentation", "phase2"],
    "due_date": "2026-02-15T23:59:59Z"
  }'
```

### 5.4 Test Task Retrieval

```bash
# List all tasks
curl -X GET http://localhost:8000/api/1/tasks \
  -H "Authorization: Bearer <TOKEN>"

# Get specific task
curl -X GET http://localhost:8000/api/1/tasks/1 \
  -H "Authorization: Bearer <TOKEN>"

# Filter tasks by status
curl -X GET "http://localhost:8000/api/1/tasks?status=todo&priority=high" \
  -H "Authorization: Bearer <TOKEN>"
```

### 5.5 Test Task Update

```bash
curl -X PUT http://localhost:8000/api/1/tasks/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{
    "status": "in-progress",
    "priority": "urgent"
  }'
```

### 5.6 Test Task Deletion

```bash
curl -X DELETE http://localhost:8000/api/1/tasks/1 \
  -H "Authorization: Bearer <TOKEN>"
```

---

## Step 6: Run Tests

### 6.1 Run Unit Tests

```bash
cd backend

# Run all tests
pytest

# Run with coverage
pytest --cov=src --cov-report=html

# Run specific test file
pytest tests/unit/test_auth.py

# Run with verbose output
pytest -v
```

### 6.2 Run Integration Tests

```bash
# Run integration tests only
pytest tests/integration/

# Run with test database
pytest --db-url="postgresql://test:test@localhost/test_db"
```

### 6.3 Run Contract Tests

```bash
# Verify API matches OpenAPI spec
pytest tests/contract/test_api_contract.py
```

---

## Step 7: Development Workflow

### 7.1 Code Structure

```
backend/
├── src/
│   ├── main.py              # FastAPI app entry point
│   ├── config.py            # Environment configuration
│   ├── database.py          # Database connection
│   ├── models/              # SQLModel definitions
│   ├── schemas/             # Pydantic request/response models
│   ├── api/                 # API route handlers
│   └── auth/                # Authentication logic
├── tests/                   # Test suite
├── alembic/                 # Database migrations
├── .env                     # Environment variables (not committed)
└── pyproject.toml           # Python dependencies
```

### 7.2 Making Changes

1. **Create Feature Branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make Code Changes**: Edit files in `src/` directory

3. **Run Tests**: Ensure all tests pass
   ```bash
   pytest
   ```

4. **Run Linter**: Check code quality
   ```bash
   ruff check src/
   black src/
   mypy src/
   ```

5. **Commit Changes**:
   ```bash
   git add .
   git commit -m "feat: add your feature description"
   ```

### 7.3 Database Migrations

When modifying models:

```bash
# Generate migration
alembic revision --autogenerate -m "Description of changes"

# Review generated migration in alembic/versions/

# Apply migration
alembic upgrade head

# Rollback if needed
alembic downgrade -1
```

---

## Step 8: Troubleshooting

### Common Issues

#### Issue: Database Connection Failed

**Symptoms**: `asyncpg.exceptions.InvalidPasswordError` or connection timeout

**Solutions**:
- Verify `DATABASE_URL` is correct in `.env`
- Check Neon dashboard for connection string
- Ensure `?sslmode=require` is appended to connection string
- Verify network connectivity to Neon

#### Issue: JWT Token Verification Failed

**Symptoms**: `401 Unauthorized` on all protected endpoints

**Solutions**:
- Verify `BETTER_AUTH_SECRET` matches between frontend and backend
- Check token is included in `Authorization: Bearer <token>` header
- Verify token hasn't expired (default 24 hours)
- Check token format is valid JWT

#### Issue: CORS Errors

**Symptoms**: Browser console shows CORS policy errors

**Solutions**:
- Verify `CORS_ORIGINS` includes frontend URL in `.env`
- Check frontend is running on expected port (3000)
- Ensure `allow_credentials=True` in CORS middleware
- Verify preflight requests are handled correctly

#### Issue: User Isolation Not Working

**Symptoms**: Users can see other users' tasks

**Solutions**:
- Verify all queries filter by `user_id`
- Check JWT token contains correct `user_id` claim
- Ensure path parameter `user_id` matches token `user_id`
- Review ownership validation in update/delete operations

#### Issue: Import Errors

**Symptoms**: `ModuleNotFoundError` when running server

**Solutions**:
- Verify all `__init__.py` files exist in package directories
- Check dependencies are installed: `uv pip list`
- Ensure running from correct directory (backend/)
- Verify Python version is 3.11+

---

## Step 9: Production Deployment

### 9.1 Environment Variables

Update `.env` for production:

```env
DEBUG=false
LOG_LEVEL=WARNING
CORS_ORIGINS=https://yourdomain.vercel.app
DATABASE_URL=<production-neon-url>
BETTER_AUTH_SECRET=<production-secret>
```

### 9.2 Run Production Server

```bash
# Install production dependencies
uv pip install -r requirements.txt --no-dev

# Run with gunicorn
gunicorn src.main:app -w 4 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000

# Or with uvicorn (single worker)
uvicorn src.main:app --host 0.0.0.0 --port 8000 --workers 4
```

### 9.3 Health Checks

Implement health check endpoint for monitoring:

```python
@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.utcnow()}
```

---

## Step 10: Next Steps

After successful setup:

1. **Frontend Integration**: Connect Next.js frontend to backend API
2. **Testing**: Run full integration test suite
3. **Documentation**: Review API docs at `/docs` endpoint
4. **Monitoring**: Set up logging and error tracking
5. **Security**: Review security checklist in spec.md
6. **Performance**: Run load tests and optimize queries

---

## Quick Reference

### Essential Commands

```bash
# Start development server
uvicorn src.main:app --reload

# Run tests
pytest

# Generate migration
alembic revision --autogenerate -m "message"

# Apply migrations
alembic upgrade head

# Check code quality
ruff check src/
black src/
mypy src/
```

### Environment Variables

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `DATABASE_URL` | Yes | Neon PostgreSQL connection string | `postgresql://...` |
| `BETTER_AUTH_SECRET` | Yes | JWT signing secret (32+ chars) | `your-secret-key` |
| `CORS_ORIGINS` | Yes | Allowed frontend origins | `http://localhost:3000` |
| `DEBUG` | No | Enable debug mode | `true` or `false` |
| `LOG_LEVEL` | No | Logging level | `INFO`, `WARNING`, `ERROR` |

### API Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/signup` | Register new user | No |
| POST | `/api/auth/login` | Authenticate user | No |
| GET | `/api/{user_id}/tasks` | List tasks | Yes |
| POST | `/api/{user_id}/tasks` | Create task | Yes |
| GET | `/api/{user_id}/tasks/{task_id}` | Get task | Yes |
| PUT | `/api/{user_id}/tasks/{task_id}` | Update task | Yes |
| DELETE | `/api/{user_id}/tasks/{task_id}` | Delete task | Yes |
| PATCH | `/api/{user_id}/tasks/{task_id}/complete` | Toggle completion | Yes |

---

## Support

For issues or questions:
- Review spec.md for detailed requirements
- Check API documentation at `/docs`
- Review error logs in console output
- Consult constitution.md for project principles

**Ready to implement!** All setup complete. Proceed to `/sp.tasks` for task breakdown.
