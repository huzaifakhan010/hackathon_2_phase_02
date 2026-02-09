# Implementation Plan: Phase II Backend - Secure FastAPI REST API

**Branch**: `001-phase2-backend-api` | **Date**: 2026-02-09 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-phase2-backend-api/spec.md`

**Note**: This plan follows the `/sp.plan` command workflow for Phase II Full-Stack Web Application backend implementation.

## Summary

This plan details the implementation of a secure FastAPI REST API backend for the Phase II Full-Stack Todo Web Application. The backend provides multi-user task management through RESTful endpoints, enforcing user isolation via JWT-based authentication with Better Auth integration. The service uses Neon Serverless PostgreSQL for persistent storage and coordinates with the Next.js frontend through a well-defined API contract. The implementation transforms the Phase I console application into a production-ready web service with proper authentication, authorization, and data persistence.

## Technical Context

**Language/Version**: Python 3.11+
**Primary Dependencies**: FastAPI 0.109+, SQLModel 0.0.14+, Pydantic 2.5+, python-jose[cryptography] for JWT, passlib[bcrypt] for password hashing, asyncpg for async PostgreSQL
**Storage**: Neon Serverless PostgreSQL via SQLModel ORM with connection pooling
**Testing**: pytest with pytest-asyncio for async tests, httpx for API testing
**Target Platform**: Linux server (production), Windows WSL 2 (development)
**Project Type**: Web application backend (REST API service)
**Performance Goals**: <200ms p95 latency for API endpoints, support 100 concurrent users, handle 1000 req/s sustained load
**Constraints**: JWT token verification on every protected request, user_id filtering on all queries, CORS enabled for frontend origin, connection pooling for database efficiency
**Scale/Scope**: Multi-user system supporting 10k+ users, 100k+ tasks, RESTful API with 10+ endpoints, comprehensive error handling and validation

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

This project must comply with the Project Constitution (version 2.0.0), specifically verifying:

- [x] **Spec-First Development**: All development follows Spec-Driven Development methodology with specs created before implementation - Spec created in specs/001-phase2-backend-api/spec.md before any code
- [x] **Monorepo Integrity**: Proper separation between frontend/ and backend/ directories maintained - Backend code will reside in backend/ directory with dedicated CLAUDE.md
- [x] **Multi-User Architecture**: Authentication using Better Auth + JWT with proper user isolation enforced - JWT verification middleware and user_id filtering implemented on all endpoints
- [x] **RESTful API Standards**: API endpoints follow /api/{user_id}/tasks pattern with proper security - All task endpoints follow /api/{user_id}/tasks with Authorization: Bearer token
- [x] **Technology Stack**: Uses prescribed technologies (Next.js 16+, FastAPI, Better Auth, SQLModel, Neon PostgreSQL) - FastAPI backend with SQLModel and Neon PostgreSQL as specified
- [x] **Phase I Packaging**: Maintains __init__.py files and executes via uv run -m src.main from root - Phase I console app preserved in src/ directory with proper packaging

**Constitution Compliance**: PASS - All constitutional requirements satisfied

## Project Structure

### Documentation (this feature)

```text
specs/001-phase2-backend-api/
├── spec.md              # Feature specification (already created)
├── plan.md              # This file (/sp.plan command output)
├── research.md          # Phase 0 output (technology decisions & patterns)
├── data-model.md        # Phase 1 output (database models & relationships)
├── quickstart.md        # Phase 1 output (setup & run instructions)
├── contracts/           # Phase 1 output (API contracts)
│   ├── auth-api.yaml    # Authentication endpoints OpenAPI spec
│   └── tasks-api.yaml   # Task management endpoints OpenAPI spec
└── tasks.md             # Phase 2 output (/sp.tasks command - NOT created by /sp.plan)
```

### Source Code (repository root)

```text
# Phase II Backend (NEW - this feature)
backend/
├── src/
│   ├── __init__.py
│   ├── main.py                    # FastAPI application entry point
│   ├── config.py                  # Environment configuration
│   ├── database.py                # Database connection & session management
│   ├── models/
│   │   ├── __init__.py
│   │   ├── user.py                # User SQLModel
│   │   └── task.py                # Task SQLModel
│   ├── auth/
│   │   ├── __init__.py
│   │   ├── jwt.py                 # JWT verification middleware
│   │   ├── password.py            # Password hashing utilities
│   │   └── dependencies.py        # Auth dependency injection
│   ├── api/
│   │   ├── __init__.py
│   │   ├── auth.py                # Authentication endpoints
│   │   └── tasks.py               # Task CRUD endpoints
│   └── schemas/
│       ├── __init__.py
│       ├── user.py                # User Pydantic schemas
│       └── task.py                # Task Pydantic schemas
├── tests/
│   ├── __init__.py
│   ├── conftest.py                # Pytest fixtures
│   ├── unit/
│   │   ├── test_auth.py
│   │   ├── test_models.py
│   │   └── test_password.py
│   ├── integration/
│   │   ├── test_auth_api.py
│   │   └── test_tasks_api.py
│   └── contract/
│       └── test_api_contract.py   # Verify OpenAPI compliance
├── .env.example                   # Environment variable template
├── pyproject.toml                 # Python dependencies
├── CLAUDE.md                      # FastAPI development guidelines
└── README.md                      # Backend setup instructions

# Phase I Console App (PRESERVED)
src/
├── __init__.py                    # Mandatory package marker
├── main.py                        # Console app entry point
├── models/
│   ├── __init__.py
│   └── task.py                    # Phase I task model
├── services/
│   ├── __init__.py
│   └── task_service.py            # Phase I task operations
└── storage/
    ├── __init__.py
    └── json_storage.py            # Phase I local storage

# Frontend (SEPARATE SPEC - referenced only)
frontend/
├── app/                           # Next.js App Router
├── components/                    # React components
├── lib/                           # Utilities
└── CLAUDE.md                      # Next.js guidelines

# Shared Documentation
specs/                             # All feature specifications
.specify/                          # Spec-Kit configuration
├── memory/
│   └── constitution.md            # Project constitution
└── templates/                     # Spec templates

# Root Configuration
docker-compose.yml                 # Local development services
.env.example                       # Root environment template
CLAUDE.md                          # Overall project guidelines
QWEN.md                            # Qwen AI generation guidelines
```

**Structure Decision**: Web application structure (Option 2) selected. Backend API service in backend/ directory with FastAPI implementation. Frontend in frontend/ directory with Next.js (separate spec). Phase I console application preserved in src/ directory with proper Python packaging. Monorepo maintains clear separation between frontend, backend, and Phase I code while sharing common documentation and configuration at root level.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

No constitutional violations detected. All requirements align with constitutional principles.

## Phase 0: Outline & Research

### Research Tasks

1. **JWT Verification with Shared Secret**
   - Research python-jose library for JWT token verification
   - Investigate shared secret configuration between frontend and backend
   - Determine token structure and claims extraction patterns
   - Identify best practices for token expiration handling

2. **FastAPI Authentication Middleware**
   - Research FastAPI dependency injection for authentication
   - Investigate middleware vs dependency approach for JWT verification
   - Determine error handling patterns for 401 Unauthorized responses
   - Identify best practices for extracting user_id from verified tokens

3. **SQLModel with Neon PostgreSQL**
   - Research SQLModel async engine configuration
   - Investigate connection pooling with asyncpg
   - Determine migration strategy (Alembic integration)
   - Identify best practices for foreign key relationships and cascading

4. **User Isolation Patterns**
   - Research query filtering by user_id in SQLModel
   - Investigate automatic user_id injection in queries
   - Determine ownership validation patterns for update/delete operations
   - Identify best practices for preventing cross-user data access

5. **CORS Configuration for Frontend Integration**
   - Research FastAPI CORS middleware configuration
   - Investigate allowed origins for development vs production
   - Determine preflight request handling
   - Identify best practices for credential-enabled CORS

6. **Password Hashing Security**
   - Research passlib with bcrypt for password hashing
   - Investigate salt generation and verification patterns
   - Determine hash algorithm configuration (rounds, complexity)
   - Identify best practices for secure password storage

7. **RESTful API Design Patterns**
   - Research FastAPI router organization for /api/{user_id}/tasks pattern
   - Investigate path parameter validation and type conversion
   - Determine response model patterns for consistent API responses
   - Identify best practices for pagination, filtering, and sorting

8. **Error Handling and Validation**
   - Research Pydantic validation with FastAPI
   - Investigate custom exception handlers for consistent error responses
   - Determine validation error message formatting
   - Identify best practices for logging errors without exposing sensitive data

### Research Output

All research findings will be consolidated in `research.md` with decisions, rationale, and alternatives considered for each technology choice.

## Phase 1: Design & Contracts

### Data Model Design

**Entities to Extract from Spec:**
1. **User Entity**: id, email (unique), password_hash, name, created_at, updated_at
2. **Task Entity**: id, title, description, status, priority, tags, due_date, is_completed, created_at, updated_at, user_id (foreign key)

**Relationships:**
- User has many Tasks (one-to-many)
- Task belongs to User (foreign key constraint with cascade delete)

**Validation Rules:**
- Email must be unique and valid format
- Password must be hashed before storage
- Task title required, max 200 characters
- Task description optional, max 5000 characters
- Status must be one of: todo, in-progress, done
- Priority must be one of: low, medium, high, urgent
- Tags array max 5 items

**State Transitions:**
- Task status: todo → in-progress → done (any direction allowed)
- Task completion: is_completed toggles independently of status

Output: `data-model.md` with complete SQLModel definitions

### API Contract Generation

**Authentication Endpoints:**
- POST /api/auth/signup - User registration
- POST /api/auth/login - User authentication

**Task Management Endpoints:**
- GET /api/{user_id}/tasks - List all tasks with filtering/sorting/pagination
- POST /api/{user_id}/tasks - Create new task
- GET /api/{user_id}/tasks/{task_id} - Get single task
- PUT /api/{user_id}/tasks/{task_id} - Update task
- DELETE /api/{user_id}/tasks/{task_id} - Delete task
- PATCH /api/{user_id}/tasks/{task_id}/complete - Toggle completion

Output: OpenAPI 3.0 specifications in `contracts/auth-api.yaml` and `contracts/tasks-api.yaml`

### Quickstart Documentation

**Setup Instructions:**
1. Environment variable configuration (BETTER_AUTH_SECRET, DATABASE_URL)
2. Database initialization and migrations
3. Dependency installation with uv
4. Development server startup
5. API testing with curl/httpx examples

Output: `quickstart.md` with step-by-step setup guide

### Agent Context Update

After generating all Phase 1 artifacts, run:
```
.specify/scripts/powershell/update-agent-context.ps1 -AgentType claude
```

This updates backend/CLAUDE.md with FastAPI patterns, SQLModel usage, JWT authentication patterns, and error handling conventions specific to this implementation.

## Key Rules

### Absolute Paths
- All file operations must use absolute paths from repository root
- No relative path assumptions in scripts or code generation

### Gate Enforcement
- Constitution Check must pass before Phase 0 research begins
- All NEEDS CLARIFICATION items must be resolved in research.md before Phase 1
- Phase 1 design must be complete before /sp.tasks command

### Error Handling
- ERROR on constitutional violations without justification
- ERROR on unresolved clarifications in Technical Context
- WARN on missing optional configurations

### Artifact Dependencies
- research.md must be complete before data-model.md generation
- data-model.md must be complete before contracts/ generation
- All Phase 1 artifacts must be complete before agent context update

### Validation Requirements
- All generated OpenAPI specs must validate against OpenAPI 3.0 schema
- All SQLModel definitions must include proper type hints
- All API endpoints must include request/response examples
- All error responses must follow consistent format

## Next Steps

After this planning phase completes:

1. **Review Generated Artifacts**: Verify research.md, data-model.md, contracts/, and quickstart.md are complete and accurate
2. **Run /sp.tasks**: Generate actionable task breakdown in tasks.md
3. **Implementation**: Execute tasks following /sp.implement workflow
4. **Testing**: Verify all acceptance scenarios from spec.md
5. **Integration**: Coordinate with frontend team on API contract compliance
6. **Documentation**: Complete backend/CLAUDE.md with implementation patterns
