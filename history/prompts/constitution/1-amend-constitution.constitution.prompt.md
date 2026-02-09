---
id: 1
title: "Amend Constitution"
stage: constitution
date_iso: "2026-02-08"
surface: agent
model: claude-opus-4-6
feature: "none"
branch: "001-beautify-todo-frontend"
user: "Huzefa"
command: "/sp.constitution Project Constitution.md with Explicit Rules for Phase II Full-Stack Web Application & Beyond"
labels:
  - "governance"
  - "constitution"
  - "spec-driven-development"
  - "monorepo"
link_spec: null
link_ticket: null
link_adr: null
link_pr: null
files_yaml:
  - ".specify/memory/constitution.md"
  - "history/prompts/constitution/1-amend-constitution.constitution.prompt.md"
tests_yaml: []
---

# Prompt Text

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
```

# Response Text

Updated the project constitution at `.specify/memory/constitution.md` to include specific rules and guidelines for Phase II Full-Stack Web Application development. The constitution now covers:

- Core principles including Spec-First Development, Monorepo Integrity, Multi-User Architecture with Security First, RESTful API Standards & Database Integrity, Technology Stack Adherence, and Feature Progression & Completeness Assurance
- Governance & Spec-Driven Process requirements
- Standards & Technology Rules for Phase II, database standards, and security standards
- Monorepo Structure & Execution Rules with directory organization and execution guidelines
- Feature progression from Phase I through Phase V
- Bonus opportunities for subagents, internationalization, and advanced capabilities
- Required artifacts and amendment procedures

The constitution is version 2.0.0 and serves as the unbreakable guiding charter for the entire 5-phase Evolution of Todo project, with explicit focus on Phase II requirements including Better Auth, JWT tokens, Neon Serverless PostgreSQL, and proper monorepo structure.

# Outcome

The constitution has been successfully updated to reflect the specific requirements for Phase II Full-Stack Web Application development with multi-user support, authentication, and proper monorepo structure. It maintains core SDD principles while adding specific technology stack requirements and execution rules.