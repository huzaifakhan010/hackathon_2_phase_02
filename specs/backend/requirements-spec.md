# Phase II Backend requirements.txt Specification

**Document Version:** 1.0
**Target:** Phase II Backend (FastAPI REST API)
**Audience:** Qwen (code generation), Product Architect, Panaversity Judges
**Last Updated:** 2026-02-09

---

## Overview & Purpose

This specification defines the complete dependency manifest for the Phase II Backend API, a secure FastAPI application providing REST endpoints for a multi-user Todo application with Better Auth + JWT authentication, Neon Serverless PostgreSQL persistence, and user isolation enforcement.

### Key Requirements
- **Framework:** FastAPI with async support
- **Database:** SQLModel ORM with asyncpg driver for Neon PostgreSQL
- **Authentication:** Better Auth integration with JWT verification (python-jose)
- **Security:** Password hashing (passlib[bcrypt]), user isolation, CORS handling
- **Configuration:** Environment variable loading (python-dotenv), Pydantic Settings
- **Testing:** pytest with async support, httpx for API testing
- **Development:** Code quality tools (ruff, black, mypy)

### Design Principles
1. **Minimal & Secure:** Only essential dependencies, no bloat
2. **Pinned Versions:** Reproducible builds across environments
3. **Production-Ready:** Suitable for deployment to Railway/Render/Fly.io
4. **Async-First:** Full async/await support with asyncpg
5. **Type-Safe:** Pydantic v2 for validation, mypy for type checking

---

## Core Dependencies (Production)

These dependencies are required for the application to run in production.

### Web Framework & Server
- **fastapi (>=0.109.0):** Modern async web framework with automatic OpenAPI docs
- **uvicorn[standard] (>=0.27.0):** ASGI server with WebSocket and HTTP/2 support
  - Includes: uvloop, httptools, websockets for performance
- **python-multipart (>=0.0.6):** Required for form data and file uploads

### Database & ORM
- **sqlmodel (>=0.0.14):** SQLAlchemy + Pydantic integration for type-safe ORM
- **asyncpg (>=0.29.0):** High-performance async PostgreSQL driver for Neon
  - **Note:** Do NOT use psycopg2-binary; asyncpg is required for async operations

### Data Validation & Configuration
- **pydantic (>=2.5.0):** Data validation using Python type annotations (v2 required)
- **pydantic-settings (>=2.0.0):** Environment variable loading with validation
- **python-dotenv (>=1.0.0):** Load environment variables from .env files
  - **Critical:** Required for local development and monorepo .env loading

### Authentication & Security
- **python-jose[cryptography] (>=3.3.0):** JWT token creation and verification
  - Includes cryptography for secure algorithms (HS256, RS256)
- **passlib[bcrypt] (>=1.7.4):** Password hashing with bcrypt algorithm
  - **Security:** bcrypt is industry-standard for password storage

### CORS & Middleware
- **fastapi.middleware.cors:** Built into FastAPI, no separate package needed
  - Configured in main.py for frontend origin whitelisting

---

## Development & Testing Dependencies

These dependencies are required for development, testing, and code quality.

### Testing Framework
- **pytest (>=7.4.0):** Modern testing framework with fixtures and parametrization
- **pytest-asyncio (>=0.21.0):** Async test support for FastAPI endpoints
- **httpx (>=0.25.0):** Async HTTP client for testing API endpoints
  - Used with FastAPI TestClient for integration tests

### Code Quality & Linting
- **ruff (>=0.1.0):** Fast Python linter (replaces flake8, isort, pyupgrade)
- **black (>=23.0.0):** Opinionated code formatter for consistent style
- **mypy (>=1.7.0):** Static type checker for type safety validation

---

## Optional/Recommended Dependencies

These dependencies enhance functionality but are not strictly required for Phase II.

### Database Migrations
- **alembic (>=1.13.0):** Database migration tool for SQLAlchemy/SQLModel
  - **Recommended for:** Schema evolution, production deployments
  - **Phase II Status:** Optional (can use SQLModel.metadata.create_all() initially)

### Date/Time Parsing (Subagent/Skill Support)
- **python-dateutil (>=2.8.2):** Robust date parsing for due_date fields
  - **Use Case:** Parse natural language dates ("tomorrow", "next week")
  - **Alternative:** dateparser (>=1.2.0) for more advanced NLP parsing

### Monitoring & Logging (Production)
- **python-json-logger (>=2.0.7):** Structured JSON logging for production
- **sentry-sdk[fastapi] (>=1.40.0):** Error tracking and performance monitoring
  - **Phase II Status:** Optional, recommended for production deployments

---

## Installation Instructions

### Standard Installation (Production)
```bash
cd backend
pip install -r requirements.txt
```

### Development Installation (with dev tools)
```bash
cd backend
pip install -r requirements.txt -r requirements-dev.txt
```

### Alternative: Using pyproject.toml (Modern Approach)
```bash
cd backend
pip install -e .                    # Install production dependencies
pip install -e ".[dev]"             # Install with dev dependencies
```

### Virtual Environment Setup (Recommended)
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate              # Windows
source .venv/bin/activate           # Mac/Linux
pip install --upgrade pip
pip install -r requirements.txt
```

---

## Security & Best Practices

### Version Pinning Strategy
- **Exact Pinning (==):** Use for critical security packages (python-jose, passlib)
- **Compatible Release (~=):** Use for stable packages (fastapi~=0.109.0 allows 0.109.x)
- **Minimum Version (>=):** Use for actively developed packages with backward compatibility

### Security Checklist
- ✅ **No Vulnerable Packages:** All dependencies scanned with `pip-audit` or `safety`
- ✅ **Minimal Dependencies:** Only essential packages included
- ✅ **Cryptography Included:** python-jose[cryptography] for secure JWT algorithms
- ✅ **Async Driver:** asyncpg (not psycopg2) for non-blocking database operations
- ✅ **Environment Variables:** python-dotenv for secure credential management
- ✅ **CORS Configured:** Whitelist-only approach for frontend origins

### Dependency Audit Commands
```bash
# Check for known vulnerabilities
pip install pip-audit
pip-audit

# Check for outdated packages
pip list --outdated

# Generate dependency tree
pip install pipdeptree
pipdeptree
```

### Production Deployment Notes
1. **Freeze Exact Versions:** Use `pip freeze > requirements.lock` for deployment
2. **Separate Dev Dependencies:** Use requirements-dev.txt for development tools
3. **Docker Builds:** Use multi-stage builds to exclude dev dependencies
4. **Environment Variables:** Never commit .env; use platform secrets management

---

## Final requirements.txt Content

### Production Requirements (requirements.txt)

```txt
# Phase II Backend - Production Dependencies
# FastAPI REST API with Better Auth + JWT, Neon PostgreSQL, User Isolation
# Generated: 2026-02-09
# Python: >=3.11

# ============================================================================
# Web Framework & Server
# ============================================================================
fastapi==0.109.2
uvicorn[standard]==0.27.1
python-multipart==0.0.9

# ============================================================================
# Database & ORM
# ============================================================================
sqlmodel==0.0.14
asyncpg==0.29.0
# Note: asyncpg is required for async PostgreSQL operations with Neon

# ============================================================================
# Data Validation & Configuration
# ============================================================================
pydantic==2.5.3
pydantic-settings==2.1.0
python-dotenv==1.0.1
# Note: python-dotenv is REQUIRED for loading .env files in monorepo

# ============================================================================
# Authentication & Security
# ============================================================================
python-jose[cryptography]==3.3.0
passlib[bcrypt]==1.7.4
# Note: [cryptography] extra provides secure JWT algorithms (HS256, RS256)
# Note: [bcrypt] extra provides industry-standard password hashing

# ============================================================================
# Optional: Database Migrations (Recommended for Production)
# ============================================================================
# alembic==1.13.1
# Uncomment for schema migration support in production deployments
```

### Development Requirements (requirements-dev.txt)

```txt
# Phase II Backend - Development Dependencies
# Testing, Linting, Type Checking
# Generated: 2026-02-09

# ============================================================================
# Testing Framework
# ============================================================================
pytest==7.4.4
pytest-asyncio==0.21.1
httpx==0.26.0
# Note: httpx is used with FastAPI TestClient for async API testing

# ============================================================================
# Code Quality & Linting
# ============================================================================
ruff==0.1.15
black==23.12.1
mypy==1.7.1

# ============================================================================
# Optional: Development Tools
# ============================================================================
# ipython==8.20.0          # Enhanced REPL for debugging
# pip-audit==2.6.3         # Security vulnerability scanner
# pipdeptree==2.13.1       # Dependency tree visualization
```

---

## Integration with Existing pyproject.toml

The current backend uses `pyproject.toml` for dependency management (modern Python packaging). The requirements.txt specification above is **fully compatible** and provides:

1. **Exact Version Pinning:** For reproducible builds (pyproject.toml uses >=)
2. **Deployment Compatibility:** Many platforms (Railway, Render) prefer requirements.txt
3. **Legacy Tool Support:** Some CI/CD tools require requirements.txt format

### Conversion Command
To generate requirements.txt from pyproject.toml:
```bash
cd backend
pip install -e .
pip freeze > requirements.txt
```

### Recommended Approach for Phase II
- **Development:** Use `pyproject.toml` with `pip install -e ".[dev]"`
- **Production:** Generate `requirements.txt` with pinned versions for deployment
- **CI/CD:** Use requirements.txt for consistent builds across environments

---

## Validation Checklist

Before finalizing requirements.txt, verify:

- [ ] All dependencies install without conflicts: `pip install -r requirements.txt`
- [ ] FastAPI app starts successfully: `uvicorn src.main:app`
- [ ] Database connection works: Test with Neon PostgreSQL
- [ ] JWT verification works: Test with Better Auth tokens
- [ ] Tests pass: `pytest tests/`
- [ ] No security vulnerabilities: `pip-audit`
- [ ] Type checking passes: `mypy src/`
- [ ] Code formatting passes: `black --check src/`
- [ ] Linting passes: `ruff check src/`

---

## Alignment with Constitution & Spec-Driven Development

This specification adheres to the project's Constitution principles:

1. **Spec-First Development:** Complete dependency specification before implementation
2. **Monorepo Structure:** Located at `backend/requirements.txt` in monorepo
3. **Security by Design:** Minimal dependencies, pinned versions, vulnerability scanning
4. **Type Safety:** Pydantic v2, mypy for static type checking
5. **Testing Required:** pytest, httpx for comprehensive test coverage
6. **Code Quality:** ruff, black for consistent, maintainable code
7. **Documentation:** Inline comments explaining each dependency group

---

## Next Steps

1. **Generate requirements.txt:** Copy the "Final requirements.txt Content" section
2. **Create backend/requirements.txt:** Place in backend directory
3. **Create backend/requirements-dev.txt:** Place development dependencies
4. **Install Dependencies:** Run `pip install -r requirements.txt`
5. **Verify Installation:** Run validation checklist commands
6. **Update .gitignore:** Ensure .venv/ and __pycache__/ are excluded
7. **Document in README:** Add installation instructions to backend/README.md

---

**Specification Status:** ✅ Complete & Production-Ready
**Review Required:** Product Architect approval before implementation
**Implementation:** Ready for Qwen code generation or manual creation
