# Sentinel Agent Constitution (v1.0.0-DRAFT)

> Drafted from `AGENTS.md` §6 principles + TDD §1 — pending ratification by Operator
> (run `/speckit.constitution` to finalize). These are already-true repo rules, not inventions.

## Core Principles

### I. Scope-First (NON-NEGOTIABLE)
Every tool invocation / HTTP request passes the Scope/Network Engine before execution;
deny is the default. No code path calls subprocess directly — everything goes through
Tool Executor adapters (`ToolAdapter` Protocol, registered via registry).

### II. LLM Output is Data, Not Commands (NON-NEGOTIABLE)
LLMs only emit parameters matching a Pydantic schema for adapters. Target-derived
content is always wrapped in `<untrusted_data>` / `<untrusted_experience>`.
Experience entries can never change scope/tier/budget (hard boundary, FR-E7).

### III. Append-Only Audit with Hash-Chain (NON-NEGOTIABLE)
Every outbound request + every gate decision is recorded in `audit_actions`
(SHA256 prev_hash chain, RAISE EXCEPTION on UPDATE/DELETE).

### IV. Fail-Safe
Expired gate → reject. Budget exhausted → pause. Kill-switch → full teardown.
All-providers-down CVE check → verdict `unknown`, never `likely_novel`.
Missing policy / expired token / ambiguous ownership → deny.

### V. Reproducibility & Pinned Everything
Absolute version pins (no `:latest`), reset lab clean before validate, migrations
Alembic-versioned, golden fixtures deterministic.

### VI. Hypothesis ≠ Finding
Source Analysis output is hypothesis only; only Validation (dynamic, on reset-clean
lab) confirms. Disclosure external transitions are always T3-gated.

## Quality Gates (all blocking, from AGENTS.md / CI)

- `ruff format && ruff check backend tests`
- `mypy backend/app backend/workers`
- `python -m pytest -m unit`
- `python -m pytest tests/safety` (BLOCKING — fail = no merge)
- Guardrail-affecting change ⇒ new/updated test in `tests/safety/` + TDD update + ADR if architectural

## Governance

- Never bypass/hardcode around `scope_engine`, `kill_switch`, `audit` — not even "temporarily for tests".
- New tool = new adapter + manifest with absolute pins; no ad-hoc subprocess calls.
- No secrets in repo (`.env` ignored + secret manager in prod).
- PRs: CodeRabbit advisory; CI + safety suite are the blocking gates.
- Spec-Kit workflow (001-docs-task-breakdown): each task spec file under
  `specs/checklist/task/<TASK-ID>.md` is the contract a sub-agent implements.
