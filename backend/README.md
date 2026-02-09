# Phase II Backend - Secure FastAPI REST API

Secure, multi-user task management backend API with JWT authentication and Neon PostgreSQL persistence.

## Features

- 🔐 JWT-based authentication with Better Auth integration
- 👥 Multi-user support with complete data isolation
- 📝 Full CRUD operations for task management
- 🔍 Advanced filtering, search, and sorting
- 🗄️ Neon Serverless PostgreSQL with SQLModel ORM
- ⚡ Async/await for high performance
- 🛡️ Comprehensive input validation and error handling

## Prerequisites

- Python 3.11 or higher
- uv (Python package manager)
- Neon PostgreSQL account
- Git

## Quick Start

### 1. Environment Setup

```bash
cd backend
cp .env.example .env
```

Edit `.env` with your configuration:
- Set `DATABASE_URL` to your Neon PostgreSQL connection string
- Set `BETTER_AUTH_SECRET` to a secure 32+ character secret (must match frontend)
- Configure `CORS_ORIGINS` with your frontend URL

### 2. Install Dependencies

```bash
uv pip install -e ".[dev]"
```

### 3. Run Development Server

```bash
uvicorn src.main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at:
- API: http://localhost:8000
- Interactive docs: http://localhost:8000/docs
- Alternative docs: http://localhost:8000/redoc

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Authenticate user

### Tasks (Protected)
- `GET /api/{user_id}/tasks` - List all tasks (with filtering, search, sorting)
- `POST /api/{user_id}/tasks` - Create new task
- `GET /api/{user_id}/tasks/{task_id}` - Get single task
- `PUT /api/{user_id}/tasks/{task_id}` - Update task
- `DELETE /api/{user_id}/tasks/{task_id}` - Delete task
- `PATCH /api/{user_id}/tasks/{task_id}/complete` - Toggle completion

## Testing

```bash
# Run all tests
pytest

# Run with coverage
pytest --cov=src --cov-report=html

# Run specific test file
pytest tests/unit/test_auth.py
```

## Development

### Project Structure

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
├── .env.example             # Environment template
└── pyproject.toml           # Dependencies
```

### Code Quality

```bash
# Format code
black src/

# Lint code
ruff check src/

# Type checking
mypy src/
```

## Environment Variables

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `DATABASE_URL` | Yes | Neon PostgreSQL connection string | `postgresql://...` |
| `BETTER_AUTH_SECRET` | Yes | JWT signing secret (32+ chars) | `your-secret-key` |
| `CORS_ORIGINS` | Yes | Allowed frontend origins | `http://localhost:3000` |
| `DEBUG` | No | Enable debug mode | `true` or `false` |
| `LOG_LEVEL` | No | Logging level | `INFO`, `WARNING`, `ERROR` |
| `HOST` | No | Server host | `0.0.0.0` |
| `PORT` | No | Server port | `8000` |

## Documentation

- [Feature Specification](../specs/001-phase2-backend-api/spec.md)
- [Implementation Plan](../specs/001-phase2-backend-api/plan.md)
- [API Contracts](../specs/001-phase2-backend-api/contracts/)
- [Data Model](../specs/001-phase2-backend-api/data-model.md)
- [Quickstart Guide](../specs/001-phase2-backend-api/quickstart.md)

## Troubleshooting

### Database Connection Failed
- Verify `DATABASE_URL` is correct in `.env`
- Ensure `?sslmode=require` is appended to connection string
- Check Neon dashboard for connection string

### JWT Token Verification Failed
- Verify `BETTER_AUTH_SECRET` matches between frontend and backend
- Check token is included in `Authorization: Bearer <token>` header
- Verify token hasn't expired

### CORS Errors
- Verify `CORS_ORIGINS` includes frontend URL in `.env`
- Check frontend is running on expected port
- Ensure `allow_credentials=True` in CORS middleware

## License

MIT
