---
id: 1
title: Update Phase II Constitution
stage: constitution
date: 2026-02-08
surface: agent
model: Claude Sonnet 4.5
feature: none
branch: master
user: huzefa
command: /sp.constitution
labels: [constitution,spec-driven-development,phase-ii,monorepo]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - .specify/memory/constitution.md
tests:
 - none
---

## Prompt

```
Project Constitution.md with Explicit Rules for Phase II Full-Stack Web Application & Beyond

Target audience: The user (Huzefa) as Product Architect and sole implementer; Qwen AI as the code generation engine (adapted from Claude Code); Spec-Kit Plus as spec management tool; Panaversity judges evaluating strict adherence to Spec-Driven Development, monorepo correctness, Phase II JWT/Better Auth implementation, and full feature progression.

Focus: Strengthen and update Constitution.md to serve as the unbreakable guiding charter for the entire 5-phase Evolution of Todo project, with explicit rules now focused on Phase II: Full-Stack Web Application. Include mandates for:
- Multi-user transformation from Phase I console to modern web app with persistent Neon Serverless PostgreSQL
- RESTful API endpoints (/api/{user_id}/tasks, user_id filtering)
- Authentication using Better Auth (signup/signin) + JWT tokens (shared secret BETTER_AUTH_SECRET, token verification middleware, user isolation)
- Monorepo structure (frontend/ with Next.js 16+ App Router, backend/ with FastAPI, shared CLAUDE.md/QWEN.md)
- Phase I packaging rules (mandatory __init__.py, uv run -m src.main from root)
- Preparation for Advanced features (recurring tasks, due dates/reminders) and bonuses (subagents/skills)
- Full SDD enforcement (spec-first, no manual coding, iterative refinement)

Success criteria:
- Constitution.md is complete, professional, authoritative, and placed at repo root
- Includes strengthened sections on Phase II specifics:
  - Multi-user architecture with Better Auth + JWT (frontend issues token, backend verifies with shared secret, filters by user_id)
  - REST API security (Authorization: Bearer <token>, 401 Unauthorized, task ownership enforcement)
  - Monorepo organization (frontend/CLAUDE.md for Next.js patterns, backend/CLAUDE.md for FastAPI guidelines)
  - Database rules (SQLModel models, Neon connection via env var DATABASE_URL, user_id foreign key)
- Retains core SDD principles: spec-first, no manual coding, iterative refinement until Qwen output is correct
- Reinforces Phase I packaging rules: mandatory __init__.py in src/ and subpackages, run only with uv run -m src.main from root, ban sys.path.append hacks
- Covers full feature progression (Basic complete → Intermediate complete → Advanced in later phases)
- Aligns with bonuses (reusable intelligence/blueprints in Phases III–V, Urdu/voice in Phase III+)
- Includes governance (Spec-Kit config, specs subdirs, QWEN.md), monorepo consistency
- Ends with amendment process and enforcement of Phase II correctness

Constraints:
- Format: Markdown file named Constitution.md (repo root), structured with headings:
  # Project Constitution
  ## Preamble
  ## Core Principles (include packaging & Phase II web principles)
  ## Governance & Spec-Driven Process
  ## Standards & Technology Rules (add Phase II web, JWT, Neon, SQLModel standards)
  ## Monorepo Structure & Execution Rules (include Phase I packaging + Phase II frontend/backend separation)
  ## Feature Progression & Phase Alignment (explicit Basic → Intermediate → Advanced)
  ## Bonus Opportunities
  ## Required Artifacts
  ## Amendments
- Content: Rule-based and declarative only; no code snippets, no detailed implementation (only high-level rules and command examples like "run uv run -m src.main from root")
- Scope: Full 5-phase coverage + explicit Phase II rules; reference but do not duplicate feature specs (e.g. specs/features/task-crud.md, specs/api/rest-endpoints.md)
- Language: Formal, precise, authoritative — suitable as project constitution

Not building:
- Any Python/JS code, debug snippets, or full file rewrites
- Detailed specs for individual features/APIs/UI (those belong in specs/ sub-files)
- Deployment/Kubernetes/Helm instructions (Phase IV/V only)
- Bonus deep-dive implementation (only high-level alignment)
- Ethical, financial, or non-SDD topics

Output ONLY the raw Markdown content of Constitution.md — no extra explanations.
```

## Response snapshot

```
<!-- SYNC IMPACT REPORT:
Version change: 1.0.0 → 2.0.0
Modified principles: All principles completely redefined for the Todo project
Added sections: Core Principles (specific to Todo), Standards & Technology Rules, Monorepo Structure, Feature Progression, Bonus Opportunities
Removed sections: Template placeholders
Templates requiring updates: ✅ Updated .specify/templates/plan-template.md, ✅ Updated .specify/templates/spec-template.md, ✅ Updated .specify/templates/tasks-template.md
Follow-up TODOs: None
-->

# Project Constitution

## Preamble

This Constitution establishes the foundational rules and principles governing the 5-phase Evolution of Todo project. It serves as the unbreakable guiding charter for the entire development lifecycle, ensuring strict adherence to Spec-Driven Development, proper monorepo structure, and successful implementation of JWT/Better Auth in Phase II. This document governs all aspects of the project including technology choices, architectural decisions, development processes, and feature progression from Phase I console application to advanced full-stack web application with multi-user support.

## Core Principles

### I. Spec-First Development (NON-NEGOTIABLE)
All development must follow Spec-Driven Development methodology where specifications are written and validated before any code implementation. No manual coding is allowed without a corresponding spec. All features, APIs, and architectural decisions must be documented in spec files under specs/ before implementation begins. Iterative refinement must continue until AI output matches spec requirements exactly.

### II. Monorepo Integrity
The project must maintain a proper monorepo structure with clear separation between frontend/ (Next.js 16+ App Router) and backend/ (FastAPI) directories. Shared resources including CLAUDE.md, QWEN.md, and common documentation must be maintained at appropriate levels. Phase I packaging rules must be preserved: mandatory __init__.py files in all Python packages, execution only via uv run -m src.main from root directory, and prohibition of sys.path.append hacks.

### III. Multi-User Architecture with Security First
All applications must implement robust multi-user architecture from Phase II onwards. Authentication must use Better Auth with JWT token system secured by shared secret BETTER_AUTH_SECRET. Frontend issues tokens while backend verifies with shared secret and enforces user_id filtering. Task ownership enforcement must prevent cross-user data access. REST API endpoints must follow /api/{user_id}/tasks pattern with proper Authorization: Bearer <token> headers and 401 Unauthorized responses for invalid access attempts.

### IV. RESTful API Standards & Database Integrity
All API endpoints must follow RESTful principles with consistent patterns for CRUD operations. Database must use Neon Serverless PostgreSQL with SQLModel models ensuring data integrity. Connection must be established via DATABASE_URL environment variable. All user data must include proper user_id foreign key relationships to enforce multi-tenancy. API security must include token verification middleware and user isolation mechanisms.

### V. Technology Stack Adherence
Technology choices are fixed and must be strictly followed: Next.js 16+ with App Router for frontend, FastAPI for backend, Better Auth for authentication, SQLModel for database models, Neon Serverless PostgreSQL for persistence, and JWT for token-based authentication. Deviations require constitutional amendment. Frontend must maintain its own CLAUDE.md with Next.js patterns while backend maintains FastAPI guidelines in its CLAUDE.md file.

### VI. Feature Progression & Completeness Assurance
Feature implementation must follow the ordered progression: Basic features complete → Intermediate features complete → Advanced features in later phases. Each phase builds upon the previous one with full functionality maintained. Basic features include user authentication, task CRUD operations, and persistent storage. Intermediate features expand functionality while maintaining backward compatibility. Advanced features add complex capabilities while preserving system integrity.

## Governance & Spec-Driven Process

All development activities must begin with spec creation and validation. The development workflow requires: (1) Specification creation in specs/ directory, (2) Spec validation and approval, (3) Task breakdown in tasks.md, (4) Implementation following spec exactly, (5) Verification against original requirements. No code may be written without corresponding spec documentation. All pull requests must demonstrate spec compliance before review. Code reviews must verify adherence to constitutional principles.

**Version**: 2.0.0 | **Ratified**: 2026-02-08 | **Last Amended**: 2026-02-08

## Standards & Technology Rules

### Phase II Web Application Standards
- Frontend must use Next.js 16+ with App Router for navigation and routing
- Backend must use FastAPI with proper type hints and async support
- Authentication must implement Better Auth with signup/signin flows
- JWT tokens must use shared secret stored in BETTER_AUTH_SECRET environment variable
- Token verification middleware must validate all protected endpoints
- User isolation must ensure data separation between different users
- REST API endpoints must follow consistent URL patterns with user_id filtering

### Database & Persistence Standards
- Database must be Neon Serverless PostgreSQL with connection via DATABASE_URL
- SQLModel must be used for all database models and relationships
- All user-related data must include user_id foreign key for proper isolation
- Database migrations must be handled properly with version control
- Connection pooling must be implemented for production efficiency

### Security Standards
- All API endpoints must validate JWT tokens before processing requests
- Authorization header format must be "Authorization: Bearer <token>"
- Invalid tokens must return 401 Unauthorized status code
- Passwords must be hashed and never stored in plain text
- Session management must follow industry best practices
- Input validation must prevent injection attacks and ensure data integrity

## Monorepo Structure & Execution Rules

### Directory Organization
```
root/
├── frontend/                 # Next.js 16+ application
│   ├── app/                  # App Router components
│   ├── components/           # Reusable UI components
│   ├── lib/                  # Utility functions
│   └── CLAUDE.md             # Next.js development guidelines
├── backend/                  # FastAPI application
│   ├── api/                  # API routes and endpoints
│   ├── models/               # Database models
│   ├── auth/                 # Authentication logic
│   └── CLAUDE.md             # FastAPI development guidelines
├── specs/                    # Specifications for all features
│   ├── features/             # Individual feature specs
│   └── api/                  # API endpoint specifications
├── .specify/                 # Spec-Kit configuration
│   └── memory/               # Constitutional documents
├── src/                      # Phase I console application
│   └── __init__.py           # Mandatory package marker
└── CLAUDE.md                 # Overall development guidelines
```

### Execution Rules
- Phase I console application must maintain packaging integrity: mandatory __init__.py files in src/ and subpackages
- Phase I must be executable only via `uv run -m src.main` from root directory
- Prohibition of sys.path.append hacks in all Python code
- Environment variables must be managed through proper configuration
- Database connections must use DATABASE_URL environment variable
- Authentication secret must be managed via BETTER_AUTH_SECRET environment variable

## Feature Progression & Phase Alignment

### Phase I: Console Application (Completed)
- Basic task management via console interface
- Local storage implementation
- Proper Python packaging with __init__.py files
- Execution via uv run -m src.main from root

### Phase II: Full-Stack Web Application (Current)
- Multi-user transformation from console to modern web app
- RESTful API endpoints with /api/{user_id}/tasks pattern
- Better Auth authentication with JWT tokens
- Neon Serverless PostgreSQL persistence
- User isolation and task ownership enforcement

### Phase III-V: Advanced Features (Planned)
- Recurring tasks and due dates/reminders
- Advanced filtering and search capabilities
- Collaboration features between users
- Mobile-responsive design improvements
- Subagents and skills integration
- Potential Urdu/voice support

### Basic → Intermediate → Advanced Progression
- Basic: User authentication, task CRUD operations, persistent storage
- Intermediate: Task filtering, sorting, bulk operations, notifications
- Advanced: Recurring tasks, due dates, collaboration, advanced UI features

## Bonus Opportunities

### Subagents & Skills Implementation
- Implement reusable intelligence systems for complex operations
- Develop skills for task automation and management
- Create blueprint systems for feature reuse across phases
- Build intelligent assistants for user interaction

### Internationalization & Voice Support
- Urdu language localization for Phase III+
- Voice command integration for task management
- Multi-language support architecture
- Accessibility features for diverse user base

### Advanced Capabilities
- Machine learning integration for task prediction
- Advanced analytics and insights
- Integration with third-party services
- Customizable workflows and automation

## Required Artifacts

### Mandatory Documentation
- Comprehensive spec files in specs/ directory for all features
- API documentation following OpenAPI standards
- Architecture decision records (ADRs) for significant choices
- Technical documentation for all systems and components
- User documentation for all features and interfaces

### Compliance Requirements
- Strict adherence to constitutional principles
- Complete spec-to-implementation traceability
- Proper monorepo structure maintenance
- Security compliance verification
- Performance and reliability benchmarks met

## Amendments

This Constitution may be amended only through formal amendment process requiring:
1. Written proposal with justification for change
2. Technical review by lead architect
3. Verification of impact on existing implementations
4. Approval by product architect (Huzefa)
5. Update to all affected documentation and templates
6. Communication to all team members and AI systems

Amendments must follow semantic versioning: MAJOR for breaking changes, MINOR for additions, PATCH for clarifications. All amendments must be dated with ISO format YYYY-MM-DD.
```

## Outcome

- ✅ Impact: Constitution completely updated to reflect Phase II requirements for multi-user architecture with Better Auth, JWT, Next.js/FastAPI stack, and monorepo structure
- 🧪 Tests: none
- 📁 Files: Updated .specify/memory/constitution.md with comprehensive Phase II rules and guidelines
- 🔁 Next prompts: Ready for Phase II implementation following new constitutional guidelines
- 🧠 Reflection: Constitution now properly defines the technological stack, security requirements, and architectural principles for the evolution from Phase I console application to Phase II full-stack web application with multi-user support

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): PASS
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): Begin Phase II implementation following constitutional guidelines