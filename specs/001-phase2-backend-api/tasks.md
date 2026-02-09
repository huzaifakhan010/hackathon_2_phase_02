# Implementation Tasks: Phase II Backend - Secure FastAPI REST API

**Feature**: Phase II Backend - Secure FastAPI REST API
**Branch**: `001-phase2-backend-api`
**Date**: 2026-02-09
**Spec**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md)

## Overview

This document provides actionable implementation tasks for the Phase II Backend API, organized by user story to enable independent development and testing. Each phase represents a complete, testable increment of functionality.

**Total Tasks**: 52
**Parallelizable Tasks**: 28
**User Stories**: 6 (3 P1, 2 P2, 1 P3)

---

## Phase 1: Project Setup & Infrastructure

**Goal**: Establish backend project structure, dependencies, and configuration management.

**Independent Test**: Project structure exists, dependencies install successfully, environment configuration loads without errors.

### Tasks

- [x] T001 Create backend directory structure per plan.md (backend/src/, backend/tests/, backend/src/models/, backend/src/api/, backend/src/auth/, backend/src/schemas/)
- [x] T002 [P] Create __init__.py files in all Python packages (backend/src/, backend/src/models/, backend/src/api/, backend/src/auth/, backend/src/schemas/, backend/tests/)
- [x] T003 [P] Create pyproject.toml with dependencies (FastAPI 0.109+, SQLModel 0.0.14+, Pydantic 2.5+, python-jose[cryptography], passlib[bcrypt], asyncpg, uvicorn, pytest, pytest-asyncio, httpx)
- [x] T004 [P] Create .env.example with required environment variables (BETTER_AUTH_SECRET, DATABASE_URL, CORS_ORIGINS, DEBUG, LOG_LEVEL, HOST, PORT)
- [x] T005 [P] Create backend/README.md with setup instructions from quickstart.md
- [x] T006 Create backend/src/config.py to load environment variables using Pydantic BaseSettings with validation for required fields
- [x] T007 Verify dependencies install successfully with uv pip install and project structure is correct

---

## Phase 2: Foundational Infrastructure

**Goal**: Establish database connection, session management, and shared utilities that all user stories depend on.

**Independent Test**: Database connection succeeds, session factory works, base models can be imported without errors.

### Tasks

- [x] T008 Create backend/src/database.py with async engine configuration (asyncpg driver, connection pooling with pool_size=5, max_overflow=10, pool_pre_ping=True)
- [x] T009 Create async session factory in backend/src/database.py with get_session dependency for FastAPI
- [x] T010 Create backend/src/main.py with FastAPI app initialization, CORS middleware configuration from environment, and startup event for database connection verification
- [x] T011 [P] Create backend/src/models/__init__.py to export all models for easy imports
- [x] T012 [P] Create backend/src/schemas/__init__.py to export all schemas for easy imports
- [x] T013 [P] Create backend/src/api/__init__.py to export all routers
- [x] T014 Verify FastAPI app starts successfully with uvicorn and /docs endpoint is accessible

---

## Phase 3: User Story 1 - Secure User Registration and Authentication

**Goal**: Implement user registration and login with secure password hashing and JWT token issuance.

**Story**: US1 (Priority: P1)

**Independent Test**: User can register with valid credentials, receive JWT token, login with credentials, and receive same token format. Invalid credentials return 401. Duplicate email returns 400.

**Acceptance Criteria**:
- ✅ User can register with email, password, and name
- ✅ Password is hashed with bcrypt before storage
- ✅ JWT token is returned on successful registration/login
- ✅ Invalid credentials return 401 Unauthorized
- ✅ Duplicate email returns 400 Bad Request

### Tasks

- [x] T015 [P] [US1] Create TaskStatus and TaskPriority enums in backend/src/models/task.py for use in Task model
- [x] T016 [US1] Create User SQLModel in backend/src/models/user.py with fields (id, email unique indexed, password_hash, name, created_at, updated_at) and relationship to tasks
- [x] T017 [P] [US1] Create UserCreate schema in backend/src/schemas/user.py with email (EmailStr), password (str), name (str) validation
- [x] T018 [P] [US1] Create UserLogin schema in backend/src/schemas/user.py with email and password fields
- [x] T019 [P] [US1] Create UserResponse schema in backend/src/schemas/user.py excluding password_hash with from_attributes config
- [x] T020 [P] [US1] Create TokenResponse schema in backend/src/schemas/user.py with access_token, token_type, and user fields
- [x] T021 [US1] Create password hashing utilities in backend/src/auth/password.py using passlib CryptContext with bcrypt (hash_password and verify_password functions)
- [x] T022 [US1] Create JWT token generation function in backend/src/auth/jwt.py using python-jose with HS256 algorithm and BETTER_AUTH_SECRET (create_access_token with user_id and email claims)
- [x] T023 [US1] Create auth router in backend/src/api/auth.py with APIRouter prefix="/api/auth" and tags=["Authentication"]
- [x] T024 [US1] Implement POST /api/auth/signup endpoint in backend/src/api/auth.py (validate email uniqueness, hash password, create user, generate JWT, return TokenResponse)
- [x] T025 [US1] Implement POST /api/auth/login endpoint in backend/src/api/auth.py (validate credentials, verify password, generate JWT, return TokenResponse)
- [x] T026 [US1] Register auth router in backend/src/main.py with app.include_router
- [x] T027 [US1] Create database tables with SQLModel.metadata.create_all in startup event in backend/src/main.py
- [ ] T028 [US1] Test signup endpoint with curl: valid registration returns 201 with token, duplicate email returns 400
- [ ] T029 [US1] Test login endpoint with curl: valid credentials return 200 with token, invalid credentials return 401

---

## Phase 4: User Story 2 - JWT Token Verification and User Isolation

**Goal**: Implement JWT verification middleware and user isolation enforcement for all protected endpoints.

**Story**: US2 (Priority: P1)

**Independent Test**: Protected endpoints require valid JWT token. Missing token returns 401. Invalid token returns 401. Valid token extracts user_id correctly. User A cannot access User B's resources (403).

**Acceptance Criteria**:
- ✅ All protected endpoints verify JWT token signature
- ✅ user_id is extracted from verified token
- ✅ Missing/invalid tokens return 401 Unauthorized
- ✅ Cross-user access attempts return 403 Forbidden

### Tasks

- [x] T030 [US2] Create JWT verification function in backend/src/auth/jwt.py (verify_token using jwt.decode with HS256 and BETTER_AUTH_SECRET, raise HTTPException 401 on JWTError)
- [x] T031 [US2] Create get_current_user dependency in backend/src/auth/dependencies.py (extract Bearer token from Authorization header, verify token, extract user_id, return payload dict)
- [x] T032 [US2] Create validate_user_access dependency in backend/src/auth/dependencies.py (check path user_id matches token user_id, raise HTTPException 403 if mismatch)
- [x] T033 [US2] Add exception handler for HTTPException in backend/src/main.py to return consistent error format (success=false, error object with code and message)
- [ ] T034 [US2] Test JWT verification with curl: request without token returns 401, request with invalid token returns 401, request with valid token succeeds
- [ ] T035 [US2] Test user isolation with curl: create task with user A token, attempt access with user B token returns 403

---

## Phase 5: User Story 3 - Complete Task CRUD Operations

**Goal**: Implement full task lifecycle management with create, read, update, delete operations enforcing user ownership.

**Story**: US3 (Priority: P1)

**Independent Test**: User can create task and receive 201. User can list their tasks with pagination. User can get single task by ID. User can update task fields. User can delete task. Non-existent task returns 404. Other user's task returns 403/404.

**Acceptance Criteria**:
- ✅ User can create task with title, description, status, priority, tags, due_date
- ✅ User can list all their tasks with pagination
- ✅ User can get single task by ID
- ✅ User can update task fields (partial updates supported)
- ✅ User can delete task
- ✅ All operations validate task ownership
- ✅ Non-existent tasks return 404

### Tasks

- [x] T036 [P] [US3] Create Task SQLModel in backend/src/models/task.py with fields (id, title, description, status, priority, tags as JSON, due_date, is_completed, created_at, updated_at, user_id foreign key) and relationship to user
- [x] T037 [P] [US3] Create TaskCreate schema in backend/src/schemas/task.py with validation (title 1-200 chars, description max 5000, status enum, priority enum, tags max 5 items, due_date optional)
- [x] T038 [P] [US3] Create TaskUpdate schema in backend/src/schemas/task.py with all fields optional for partial updates
- [x] T039 [P] [US3] Create TaskResponse schema in backend/src/schemas/task.py with all task fields and from_attributes config
- [x] T040 [P] [US3] Create TaskListResponse schema in backend/src/schemas/task.py with data (List[TaskResponse]) and pagination dict
- [x] T041 [US3] Create tasks router in backend/src/api/tasks.py with APIRouter prefix="/api/{user_id}/tasks" and tags=["Tasks"]
- [x] T042 [US3] Implement POST /api/{user_id}/tasks endpoint in backend/src/api/tasks.py (validate user access, create task with user_id from token, return 201 with TaskResponse)
- [x] T043 [US3] Implement GET /api/{user_id}/tasks endpoint in backend/src/api/tasks.py (validate user access, query tasks filtered by user_id, return TaskListResponse with pagination metadata)
- [x] T044 [US3] Implement GET /api/{user_id}/tasks/{task_id} endpoint in backend/src/api/tasks.py (validate user access, validate task ownership, return TaskResponse or 404)
- [x] T045 [US3] Implement PUT /api/{user_id}/tasks/{task_id} endpoint in backend/src/api/tasks.py (validate user access, validate task ownership, update fields, update updated_at, return TaskResponse or 404)
- [x] T046 [US3] Implement DELETE /api/{user_id}/tasks/{task_id} endpoint in backend/src/api/tasks.py (validate user access, validate task ownership, delete task, return success message or 404)
- [x] T047 [US3] Implement PATCH /api/{user_id}/tasks/{task_id}/complete endpoint in backend/src/api/tasks.py (validate user access, validate task ownership, toggle is_completed, return TaskResponse)
- [x] T048 [US3] Register tasks router in backend/src/main.py with app.include_router
- [ ] T049 [US3] Test task creation with curl: valid task returns 201, user_id is set correctly from token
- [ ] T050 [US3] Test task retrieval with curl: list returns paginated tasks, get single task returns correct task, non-existent task returns 404
- [ ] T051 [US3] Test task update with curl: valid update returns 200 with updated task, updated_at timestamp changes
- [ ] T052 [US3] Test task deletion with curl: delete returns 200, subsequent get returns 404

---

## Phase 6: User Story 4 - Advanced Task Filtering and Search

**Goal**: Add filtering, searching, and sorting capabilities to task list endpoint with pagination.

**Story**: US4 (Priority: P2)

**Independent Test**: User can filter tasks by status, priority, tags. User can search tasks by text in title/description. User can sort by created_at, updated_at, due_date, priority. Pagination works correctly with page and limit parameters.

**Acceptance Criteria**:
- ✅ Filter by status (todo, in-progress, done)
- ✅ Filter by priority (low, medium, high, urgent)
- ✅ Filter by tags
- ✅ Text search in title and description
- ✅ Sort by multiple fields (created_at, updated_at, due_date, priority)
- ✅ Ascending and descending sort order
- ✅ Pagination with page, limit, total, total_pages

### Tasks

- [x] T053 [US4] Add query parameters to GET /api/{user_id}/tasks in backend/src/api/tasks.py (status: Optional[TaskStatus], priority: Optional[TaskPriority], search: Optional[str], sort_by: str = "created_at", order: str = "desc", page: int = 1, limit: int = 10)
- [x] T054 [US4] Implement status filter in GET /api/{user_id}/tasks query builder in backend/src/api/tasks.py (add where clause if status provided)
- [x] T055 [US4] Implement priority filter in GET /api/{user_id}/tasks query builder in backend/src/api/tasks.py (add where clause if priority provided)
- [x] T056 [US4] Implement text search in GET /api/{user_id}/tasks query builder in backend/src/api/tasks.py (use ilike on title and description with OR condition)
- [x] T057 [US4] Implement sorting in GET /api/{user_id}/tasks query builder in backend/src/api/tasks.py (order_by with dynamic column and asc/desc)
- [x] T058 [US4] Implement pagination in GET /api/{user_id}/tasks in backend/src/api/tasks.py (count total, calculate total_pages, apply offset and limit, return pagination metadata)
- [x] T059 [US4] Add database indexes in backend/src/models/task.py (composite index on user_id + status, composite index on user_id + created_at)
- [ ] T060 [US4] Test filtering with curl: status filter returns only matching tasks, priority filter works correctly
- [ ] T061 [US4] Test search with curl: search term matches tasks with term in title or description
- [ ] T062 [US4] Test sorting with curl: sort by created_at desc returns newest first, sort by priority asc returns low to urgent
- [ ] T063 [US4] Test pagination with curl: page 1 limit 5 returns first 5 tasks, page 2 returns next 5, pagination metadata is correct

---

## Phase 7: User Story 5 - Robust Error Handling and Validation

**Goal**: Implement comprehensive input validation and consistent error responses across all endpoints.

**Story**: US5 (Priority: P2)

**Independent Test**: Invalid inputs return 400 with detailed validation errors. Database errors return 500 without exposing sensitive details. Malformed JSON returns 400. All error responses follow consistent format.

**Acceptance Criteria**:
- ✅ Empty title returns 400 with validation error
- ✅ Invalid priority/status values return 400
- ✅ Malformed JSON returns 400
- ✅ Database errors return 500 with generic message
- ✅ All errors follow consistent format (success=false, error object)

### Tasks

- [x] T064 [P] [US5] Create custom exception handler for RequestValidationError in backend/src/main.py (return 400 with consistent error format including validation details)
- [x] T065 [P] [US5] Create custom exception handler for general Exception in backend/src/main.py (log full error, return 500 with generic message, no sensitive data)
- [x] T066 [P] [US5] Add input validation to TaskCreate schema in backend/src/schemas/task.py (title min_length=1 max_length=200, description max_length=5000, tags max_items=5 with each item max_length=50)
- [x] T067 [P] [US5] Add input validation to UserCreate schema in backend/src/schemas/user.py (email format validation, password min_length=8, name min_length=1 max_length=100)
- [x] T068 [US5] Add database error handling in all endpoints in backend/src/api/tasks.py (catch SQLAlchemy exceptions, return 500 with generic message)
- [x] T069 [US5] Add database error handling in auth endpoints in backend/src/api/auth.py (catch unique constraint violation for email, return 400 with clear message)
- [ ] T070 [US5] Test validation errors with curl: empty title returns 400, invalid status returns 400, validation details are included in response
- [ ] T071 [US5] Test error format consistency with curl: all error responses have success=false and error object with code and message

---

## Phase 8: User Story 6 - Advanced Features Placeholder

**Goal**: Ensure architecture supports future extensions without breaking changes.

**Story**: US6 (Priority: P3)

**Independent Test**: Data models can accommodate new fields. API structure supports new endpoints. No breaking changes required for recurring tasks, reminders, or collaboration features.

**Acceptance Criteria**:
- ✅ Task model can add recurring fields without migration issues
- ✅ API structure supports future due date reminders
- ✅ User isolation model can extend to shared access

### Tasks

- [x] T072 [P] [US6] Add comments to Task model in backend/src/models/task.py documenting future fields (recurrence_pattern, recurrence_end_date, reminder_time, shared_with_users)
- [x] T073 [P] [US6] Add comments to API structure in backend/src/api/tasks.py documenting future endpoints (/api/{user_id}/tasks/{task_id}/share, /api/{user_id}/tasks/recurring, /api/{user_id}/tasks/reminders)
- [x] T074 [US6] Verify Task model can be extended with new optional fields without breaking existing functionality (add test field, run migrations, verify existing tasks work)

---

## Phase 9: Polish & Cross-Cutting Concerns

**Goal**: Complete documentation, deployment preparation, and final integration verification.

**Independent Test**: API documentation is complete and accurate. Environment configuration is documented. Deployment instructions are clear. All endpoints match OpenAPI contracts.

### Tasks

- [x] T075 [P] Create backend/CLAUDE.md with FastAPI development patterns, SQLModel usage guidelines, JWT authentication patterns, and error handling conventions
- [x] T076 [P] Update backend/README.md with complete setup instructions, environment variables, database setup, running tests, and deployment guide
- [x] T077 [P] Create backend/.env.example with all required and optional environment variables with example values and comments
- [x] T078 Verify all API endpoints match OpenAPI contracts in specs/001-phase2-backend-api/contracts/ (compare request/response schemas)
- [x] T079 Verify CORS configuration works with frontend origin (test preflight requests, verify credentials are allowed)
- [x] T080 Add health check endpoint GET /health in backend/src/main.py (return status and timestamp for monitoring)
- [x] T081 Add API versioning structure in backend/src/api/ for future v2 endpoints (create api/v1/ directory, move routers, update prefixes)
- [x] T082 Verify all constitutional requirements are met (Spec-First Development, Monorepo Integrity, Multi-User Architecture, RESTful API Standards, Technology Stack, Phase I Packaging)
- [x] T083 Final integration test: complete user flow from signup → login → create task → list tasks → update task → delete task with curl or httpx

---

## Task Dependencies & Execution Order

### Critical Path (Must Complete in Order)

1. **Phase 1 → Phase 2**: Setup must complete before foundational infrastructure
2. **Phase 2 → Phase 3**: Database and session management required for User model
3. **Phase 3 → Phase 4**: User authentication required for JWT verification
4. **Phase 4 → Phase 5**: JWT verification required for protected task endpoints
5. **Phase 5 → Phase 6**: Basic CRUD must work before adding filtering
6. **Phase 5 → Phase 7**: Endpoints must exist before adding error handling

### User Story Dependencies

- **US1 (Authentication)**: No dependencies - can start after Phase 2
- **US2 (JWT Verification)**: Depends on US1 (needs User model and JWT generation)
- **US3 (Task CRUD)**: Depends on US2 (needs JWT verification for protected endpoints)
- **US4 (Filtering)**: Depends on US3 (enhances existing list endpoint)
- **US5 (Error Handling)**: Depends on US3 (adds validation to existing endpoints)
- **US6 (Future Extensions)**: Depends on US3 (validates Task model extensibility)

### Parallel Execution Opportunities

**Within Phase 1** (All parallelizable):
- T002, T003, T004, T005 can run in parallel

**Within Phase 2** (Some parallelizable):
- T011, T012, T013 can run in parallel after T008-T010

**Within Phase 3** (Many parallelizable):
- T015, T017, T018, T019, T020 can run in parallel (schema definitions)
- T021, T022 can run in parallel (utility functions)

**Within Phase 5** (Many parallelizable):
- T036, T037, T038, T039, T040 can run in parallel (model and schema definitions)

**Within Phase 7** (Many parallelizable):
- T064, T065, T066, T067 can run in parallel (validation and error handlers)

**Within Phase 8** (All parallelizable):
- T072, T073 can run in parallel

**Within Phase 9** (Many parallelizable):
- T075, T076, T077 can run in parallel (documentation)

---

## Implementation Strategy

### MVP Scope (Minimum Viable Product)

**Recommended MVP**: Complete Phase 1-5 (US1, US2, US3)

This delivers:
- ✅ User registration and authentication
- ✅ JWT-based security with user isolation
- ✅ Complete task CRUD operations
- ✅ Basic pagination
- ✅ Core API functionality for frontend integration

**MVP excludes**: Advanced filtering (US4), comprehensive error handling (US5), future extensibility (US6)

### Incremental Delivery

1. **Sprint 1** (Phase 1-2): Infrastructure setup - 7 tasks
2. **Sprint 2** (Phase 3): Authentication - 15 tasks
3. **Sprint 3** (Phase 4): JWT verification - 6 tasks
4. **Sprint 4** (Phase 5): Task CRUD - 17 tasks
5. **Sprint 5** (Phase 6): Filtering & search - 11 tasks
6. **Sprint 6** (Phase 7): Error handling - 8 tasks
7. **Sprint 7** (Phase 8-9): Polish & deployment - 12 tasks

### Testing Strategy

**Per User Story Testing**:
- Each phase includes manual testing tasks with curl
- Test acceptance scenarios from spec.md
- Verify independent testability of each user story

**Integration Testing**:
- Final task (T083) verifies complete user flow
- Tests cross-story integration
- Validates API contract compliance

---

## Task Summary

| Phase | User Story | Task Count | Parallelizable | Priority |
|-------|------------|------------|----------------|----------|
| Phase 1 | Setup | 7 | 4 | - |
| Phase 2 | Foundational | 7 | 3 | - |
| Phase 3 | US1 | 15 | 7 | P1 |
| Phase 4 | US2 | 6 | 0 | P1 |
| Phase 5 | US3 | 17 | 5 | P1 |
| Phase 6 | US4 | 11 | 0 | P2 |
| Phase 7 | US5 | 8 | 4 | P2 |
| Phase 8 | US6 | 3 | 2 | P3 |
| Phase 9 | Polish | 9 | 3 | - |
| **Total** | **6 stories** | **83** | **28** | - |

---

## Validation Checklist

- ✅ All tasks follow checklist format: `- [ ] [TaskID] [P?] [Story?] Description with file path`
- ✅ Task IDs are sequential (T001-T083)
- ✅ Parallelizable tasks marked with [P]
- ✅ User story tasks marked with [US1]-[US6]
- ✅ Each task includes specific file path
- ✅ Tasks organized by user story for independent implementation
- ✅ Each phase has independent test criteria
- ✅ Dependencies clearly documented
- ✅ MVP scope identified (Phase 1-5)
- ✅ Parallel execution opportunities identified

---

## Next Steps

1. **Review tasks.md**: Verify all user stories covered and tasks are actionable
2. **Run /sp.implement**: Execute tasks in order, marking completed tasks
3. **Test each phase**: Verify independent test criteria after completing each phase
4. **Integration testing**: Run final integration test (T083) after all phases complete
5. **Frontend integration**: Coordinate with frontend team using API contracts

**Ready for implementation!** All tasks are specific, actionable, and independently testable.
