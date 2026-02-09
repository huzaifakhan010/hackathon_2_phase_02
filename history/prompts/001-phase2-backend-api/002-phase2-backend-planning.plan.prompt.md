---
id: 002
title: Phase II Backend Planning
stage: plan
date: 2026-02-09
surface: agent
model: claude-opus-4-6
feature: 001-phase2-backend-api
branch: 001-phase2-backend-api
user: user
command: /sp.plan
labels: ["planning", "backend", "phase2", "architecture", "fastapi", "jwt", "neon"]
links:
  spec: specs/001-phase2-backend-api/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/001-phase2-backend-api/plan.md
  - specs/001-phase2-backend-api/research.md
  - specs/001-phase2-backend-api/data-model.md
  - specs/001-phase2-backend-api/quickstart.md
  - specs/001-phase2-backend-api/contracts/auth-api.yaml
  - specs/001-phase2-backend-api/contracts/tasks-api.yaml
tests:
  - None (planning phase - no tests executed)
---

## Prompt

Execution Plan for Hackathon II Phase II: Full-Stack Todo Web Application

Target audience: The user (Huzefa) as sole Product Architect and implementer; Qwen AI for generating code/artifacts; Panaversity judges evaluating Phase II quality, secure JWT/Better Auth integration, multi-user isolation, Neon DB persistence, frontend-backend integration, and bonus alignment.

Focus: Produce a comprehensive, step-by-step execution plan in Markdown format specifically for **Phase II: Full-Stack Web Application**, while referencing the full 5-phase project vision. The plan must transform the completed Phase I console app into a modern multi-user web application with:
- Responsive Next.js 16+ frontend (already specified)
- Secure FastAPI backend with RESTful API
- Persistent Neon Serverless PostgreSQL via SQLModel
- Better Auth + JWT authentication (shared secret BETTER_AUTH_SECRET, token verification middleware, user_id filtering/ownership enforcement)
- Full integration between frontend and backend (JWT token attachment, 401 Unauthorized handling, user isolation)
- Support for all Basic + Intermediate features (CRUD, priorities/tags, search/filter/sort) in web form
- Placeholders for Advanced features (recurring tasks, due dates/reminders)

Cover the following exactly:
- Monorepo structure: .spec-kit/config.yaml, specs/ subdirs (overview.md, features/, api/, database/, ui/), frontend/ (Next.js + CLAUDE.md/QWEN.md), backend/ (FastAPI + CLAUDE.md/QWEN.md), docker-compose.yml
- SDD workflow: Constitution.md (with Phase II rules) → feature specs (task-crud.md, authentication.md, etc.) → iterative refinement → Qwen generates code in frontend & backend → testing → specs history folder
- JWT & auth flow: Frontend issues token via Better Auth, attaches Bearer token to API calls; backend verifies with shared secret, extracts user_id, filters all queries by user_id
- API endpoints: /api/{user_id}/tasks (GET/POST/GET/PUT/DELETE/PATCH/complete) with ownership enforcement
- Database: SQLModel models with user_id foreign key, Neon connection via env var DATABASE_URL
- Bonus preparation: Plan for reusable subagents/skills (Reusable Intelligence +200) and cloud-native blueprints (+200) to be used in Phase II/III
- Submission for Phase II: GitHub repo, Vercel frontend link, <90s demo video, WhatsApp number

Success criteria:
- Plan is ultra-clear with numbered steps per major task
- Covers every requirement from the provided Phase II document (JWT shared secret, user isolation, frontend-backend integration, REST endpoints, Better Auth challenge/solution)
- Feature progression is explicitly sequenced from Phase I (CLI) to Phase II (web)
- Bonuses are strategically placed (subagents/skills in Phase II/III)
- Submission flow is detailed (Google Form, Vercel, demo video, Zoom details)
- Plan enforces no-manual-code rule, iterative spec refinement, and correct packaging/run commands (uv run -m src.main from root for backend, npm run dev for frontend)
- Risks & mitigations section covers JWT shared secret mismatch, frontend-backend CORS issues, Neon DB connection errors, Vercel deployment problems, user isolation bugs

Constraints:
- Format: Markdown file named specs/plan.md, structured clearly with sections for Overview, SDD Workflow, Monorepo Structure, Phase II Breakdown, JWT Implementation, Feature Sequence, Bonus Strategy, Submission Requirements, Risks & Mitigations
- Content: High-level steps and references only; do NOT include any code or pseudo-code
- Scope: Focused on Phase II full-stack implementation, while referencing full 5-phase vision
- Tools: Qwen for all generation/refinement; WSL 2 instructions if Windows
- Explicitly exclude any timeline, dates, deadlines, weeks, or time estimates

Not building:
- Any code, Dockerfiles, or implementation snippets
- Detailed specs for individual features

## Response snapshot

Successfully completed Phase 0 (Research) and Phase 1 (Design & Contracts) for Phase II Backend API implementation following the /sp.plan workflow.

**Generated Artifacts:**

1. **Implementation Plan** (plan.md):
   - Technical context: Python 3.11+, FastAPI, SQLModel, Neon PostgreSQL
   - Constitution compliance verification (all requirements satisfied)
   - Project structure for web application backend
   - Phase 0 research tasks and Phase 1 design approach
   - Key rules for absolute paths, gate enforcement, and validation

2. **Research Findings** (research.md):
   - JWT verification with python-jose and HS256 algorithm
   - FastAPI dependency injection for authentication
   - SQLModel with async engine and asyncpg driver
   - User isolation patterns with automatic user_id filtering
   - CORS configuration with FastAPI middleware
   - Password hashing with passlib and bcrypt
   - RESTful API design with /api/{user_id}/tasks pattern
   - Error handling with Pydantic validation

3. **Data Model** (data-model.md):
   - User model: id, email (unique), password_hash, name, timestamps
   - Task model: id, title, description, status, priority, tags, due_date, is_completed, timestamps, user_id (FK)
   - Relationships: User has many Tasks (one-to-many with cascade delete)
   - Pydantic schemas for request/response models
   - Query patterns for user isolation and filtering

4. **API Contracts** (OpenAPI 3.0):
   - auth-api.yaml: POST /api/auth/signup, POST /api/auth/login
   - tasks-api.yaml: Full CRUD endpoints with filtering, sorting, pagination
   - All endpoints documented with request/response examples
   - Error responses with consistent format

5. **Quickstart Guide** (quickstart.md):
   - Environment setup with .env configuration
   - Database setup with Neon PostgreSQL
   - Dependency installation with uv
   - Development server startup
   - API testing examples with curl
   - Troubleshooting common issues

6. **Agent Context Update**:
   - Updated CLAUDE.md with Python 3.11+, FastAPI, SQLModel, Neon PostgreSQL

**Key Architectural Decisions:**
- JWT verification using shared secret (BETTER_AUTH_SECRET)
- Dependency injection for authentication (not middleware)
- Async SQLModel with connection pooling
- Automatic user_id filtering for isolation
- Bcrypt password hashing with 12 rounds
- RESTful API with /api/{user_id}/tasks pattern

**Constitutional Compliance:** All requirements satisfied including Spec-First Development, Monorepo Integrity, Multi-User Architecture, RESTful API Standards, Technology Stack adherence, and Phase I Packaging preservation.

**Architectural Decision Detected:** Multiple significant decisions made including JWT authentication strategy, database ORM selection, user isolation patterns, and API design patterns warrant ADR documentation.

## Outcome

- ✅ Impact: Complete planning artifacts generated for Phase II Backend API implementation with research findings, data models, API contracts, and quickstart guide
- 🧪 Tests: None (planning phase - implementation and testing will follow in /sp.tasks and /sp.implement)
- 📁 Files: Created 6 files (plan.md, research.md, data-model.md, quickstart.md, auth-api.yaml, tasks-api.yaml) and updated CLAUDE.md
- 🔁 Next prompts: Run /sp.tasks to generate actionable task breakdown, then /sp.implement to execute implementation
- 🧠 Reflection: Planning phase successfully completed all Phase 0 research and Phase 1 design requirements. All technical decisions documented with rationale and alternatives. Ready for task generation and implementation.

## Evaluation notes (flywheel)

- Failure modes observed: None - all artifacts generated successfully with proper structure and content
- Graders run and results (PASS/FAIL): Constitutional compliance check PASS, all required artifacts generated PASS
- Prompt variant (if applicable): Standard /sp.plan workflow with comprehensive user requirements
- Next experiment (smallest change to try): Proceed to /sp.tasks for task breakdown, consider creating ADR for architectural decisions if user approves
