# Backend Dependencies Installation Guide

## Overview

This guide explains how to install and manage dependencies for the Phase II Backend API using the requirements.txt files.

## Files Structure

```
backend/
├── requirements.txt           # Production dependencies (pinned versions)
├── requirements-dev.txt       # Development dependencies (testing, linting)
├── pyproject.toml            # Modern Python packaging (alternative)
└── .venv/                    # Virtual environment (gitignored)
```

## Quick Start

### 1. Create Virtual Environment

**Windows:**
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
```

**Mac/Linux:**
```bash
cd backend
python -m venv .venv
source .venv/bin/activate
```

### 2. Upgrade pip

```bash
python -m pip install --upgrade pip
```

### 3. Install Production Dependencies

```bash
pip install -r requirements.txt
```

### 4. Install Development Dependencies (Optional)

```bash
pip install -r requirements-dev.txt
```

## Installation Methods

### Method 1: requirements.txt (Recommended for Deployment)

**Production Only:**
```bash
pip install -r requirements.txt
```

**Production + Development:**
```bash
pip install -r requirements.txt -r requirements-dev.txt
```

### Method 2: pyproject.toml (Recommended for Development)

**Production Only:**
```bash
pip install -e .
```

**Production + Development:**
```bash
pip install -e ".[dev]"
```

## Dependency Groups

### Production Dependencies (requirements.txt)

| Package | Version | Purpose |
|---------|---------|---------|
| fastapi | 0.109.2 | Web framework with async support |
| uvicorn[standard] | 0.27.1 | ASGI server with performance extras |
| python-multipart | 0.0.9 | Form data and file upload support |
| sqlmodel | 0.0.14 | Type-safe ORM for PostgreSQL |
| asyncpg | 0.29.0 | Async PostgreSQL driver for Neon |
| pydantic | 2.5.3 | Data validation with type hints |
| pydantic-settings | 2.1.0 | Environment variable management |
| python-dotenv | 1.0.1 | Load .env files (REQUIRED for monorepo) |
| python-jose[cryptography] | 3.3.0 | JWT token verification |
| passlib[bcrypt] | 1.7.4 | Password hashing with bcrypt |

### Development Dependencies (requirements-dev.txt)

| Package | Version | Purpose |
|---------|---------|---------|
| pytest | 7.4.4 | Testing framework |
| pytest-asyncio | 0.21.1 | Async test support |
| httpx | 0.26.0 | HTTP client for API testing |
| ruff | 0.1.15 | Fast Python linter |
| black | 23.12.1 | Code formatter |
| mypy | 1.7.1 | Static type checker |

## Verification Steps

### 1. Check Installation

```bash
pip list
```

Expected output should include all packages from requirements.txt.

### 2. Verify No Conflicts

```bash
pip check
```

Expected: "No broken requirements found."

### 3. Test FastAPI Import

```bash
python -c "from src.config import settings; print('Config loaded:', bool(settings.DATABASE_URL))"
```

Expected: "Config loaded: True"

### 4. Test Server Startup

```bash
uvicorn src.main:app --host 0.0.0.0 --port 8000
```

Expected: Server starts on http://0.0.0.0:8000

### 5. Run Tests

```bash
pytest tests/ -v
```

Expected: All tests pass (or skip if no tests yet)

## Dependency Management

### Update Dependencies

**Check for outdated packages:**
```bash
pip list --outdated
```

**Update specific package:**
```bash
pip install --upgrade fastapi
pip freeze | grep fastapi  # Get new version
# Update requirements.txt manually with new version
```

### Freeze Exact Versions (Deployment)

```bash
pip freeze > requirements.lock
```

Use `requirements.lock` for production deployments to ensure exact reproducibility.

### Audit Security Vulnerabilities

```bash
pip install pip-audit
pip-audit
```

Fix any reported vulnerabilities by updating affected packages.

## Troubleshooting

### Issue: "No module named 'src'"

**Solution:** Ensure you're in the backend directory and virtual environment is activated.

```bash
cd backend
.venv\Scripts\activate  # Windows
source .venv/bin/activate  # Mac/Linux
```

### Issue: "Cannot find .env file"

**Solution:** Ensure .env exists in the monorepo root (parent directory).

```bash
# From backend directory
ls ../.env  # Should exist
```

The backend config.py is configured to load from `../env` (monorepo root).

### Issue: "asyncpg connection failed"

**Solution:** Verify DATABASE_URL in .env is correct and Neon database is active.

```bash
python -c "from src.config import settings; print(settings.DATABASE_URL[:50])"
```

### Issue: "ImportError: cannot import name 'BaseSettings'"

**Solution:** Ensure pydantic-settings is installed (not just pydantic).

```bash
pip install pydantic-settings==2.1.0
```

### Issue: "ModuleNotFoundError: No module named 'jose'"

**Solution:** Install python-jose with cryptography extra.

```bash
pip install python-jose[cryptography]==3.3.0
```

## Platform-Specific Notes

### Windows

- Use `\` for paths: `.venv\Scripts\activate`
- Use `python` command (not `python3`)
- May need to enable script execution: `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`

### Mac/Linux

- Use `/` for paths: `.venv/bin/activate`
- May need `python3` command instead of `python`
- Ensure build tools installed: `sudo apt-get install build-essential python3-dev` (Ubuntu)

### Docker

**Dockerfile example:**
```dockerfile
FROM python:3.11-slim

WORKDIR /app

# Install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application
COPY src/ ./src/

# Run server
CMD ["uvicorn", "src.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

## Deployment

### Railway

Railway auto-detects requirements.txt and installs dependencies.

**Required environment variables:**
- `DATABASE_URL`
- `BETTER_AUTH_SECRET`
- `CORS_ORIGINS`

### Render

Create `render.yaml`:
```yaml
services:
  - type: web
    name: hackathon-todo-api
    env: python
    buildCommand: pip install -r requirements.txt
    startCommand: uvicorn src.main:app --host 0.0.0.0 --port $PORT
```

### Fly.io

Create `fly.toml` and deploy:
```bash
fly launch
fly deploy
```

## Best Practices

1. **Always use virtual environments** - Isolate project dependencies
2. **Pin exact versions** - Use `==` for reproducible builds
3. **Separate dev dependencies** - Keep production builds lean
4. **Audit regularly** - Run `pip-audit` monthly
5. **Update cautiously** - Test updates in development first
6. **Document changes** - Update requirements.txt comments when adding packages
7. **Use requirements.lock** - For production deployments

## Additional Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [SQLModel Documentation](https://sqlmodel.tiangolo.com/)
- [Pydantic Settings](https://docs.pydantic.dev/latest/concepts/pydantic_settings/)
- [Python Packaging Guide](https://packaging.python.org/en/latest/)

---

**Last Updated:** 2026-02-09
**Status:** ✅ Production-Ready
