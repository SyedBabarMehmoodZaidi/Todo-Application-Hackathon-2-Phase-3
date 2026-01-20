<!--
Sync Impact Report:
Version change: undefined → 1.0.0
Modified principles: None (new constitution)
Added sections: All principles and sections (comprehensive new constitution)
Removed sections: None (new file)
Templates requiring updates: ⚠ pending - .specify/templates/plan-template.md, .specify/templates/spec-template.md, .specify/templates/tasks-template.md
Follow-up TODOs: None
-->
# The Evolution of Todo App — A Spec-Driven Full-Stack Todo Web Application with AI Chatbot Constitution

## Core Principles

### Spec-first development
All behavior, architecture, and logic must originate from written specifications.

### Zero manual coding
Humans must not write or edit application code directly.

### Agentic workflow discipline
Specs → Plans → Tasks → Implementation via Claude Code only.

### Deterministic & reproducible outputs
Identical specs must produce consistent behavior.

### Security by design
Authentication, authorization, and data isolation are mandatory.

### User data isolation
Users can only access and modify their own data.

## Architecture Standards
Monorepo structure containing: /frontend (Next.js App Router), /backend (FastAPI, OpenAI Agents SDK, MCP Server), /specs (all system, API, agent, and tool specifications). Claude Code must operate across the full repository context.

## Development Workflow
Spec-first development: All behavior, architecture, and logic must originate from written specifications. Zero manual coding: Humans must not write or edit application code directly. Agentic workflow discipline: Specs → Plans → Tasks → Implementation via Claude Code only. Deterministic & reproducible outputs: Identical specs must produce consistent behavior. Security by design: Authentication, authorization, and data isolation are mandatory. User data isolation: Users can only access and modify their own data. Stateless backend architecture: No server-side in-memory user or conversation state. AI-native design: AI agents interact with the system only through MCP tools. Production readiness: System must be deployable to cloud platforms without modification.

## Governance
All development must follow the spec-driven approach. Changes to core principles require explicit approval. Versioning follows semantic versioning rules for constitution updates.

**Version**: 1.0.0 | **Ratified**: 2026-01-17 | **Last Amended**: 2026-01-17