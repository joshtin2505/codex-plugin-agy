---
name: codex-jobs
description: >-
  Check status of running or recent Codex background jobs, fetch the stored
  result of a finished Codex job, cancel an active Codex job, or transfer a
  JSONL session into a resumable Codex thread. Use when the user asks for
  codex status, codex result, codex cancel, or codex transfer.
---

# Codex Job Management & Transfer

Manage asynchronous Codex jobs and inspect stored results for the current repository.

## Companion Script

Resolve `scripts/codex-companion.mjs` two directories above this `SKILL.md` (`../../scripts/codex-companion.mjs`).

## Operations

Run the matching command in the current workspace directory and return its output verbatim:

- **Check job status**:
  ```bash
  node "<plugin-root>/scripts/codex-companion.mjs" status [job-id] [--all]
  ```
- **Fetch finished job result** (includes the Codex session ID and `codex resume <session-id>` command when available):
  ```bash
  node "<plugin-root>/scripts/codex-companion.mjs" result [job-id]
  ```
- **Cancel an active background job**:
  ```bash
  node "<plugin-root>/scripts/codex-companion.mjs" cancel [job-id]
  ```
- **Transfer a Claude JSONL session into a resumable Codex thread**:
  ```bash
  node "<plugin-root>/scripts/codex-companion.mjs" transfer --source "<path-to-jsonl>"
  ```

## Output Rules

- Present the command output verbatim.
- Preserve job IDs, Codex session IDs, and `codex resume <session-id>` commands so the user can reopen any run directly in Codex.
- If `result` returns a code review, follow the review-only rule: **stop** and do not auto-apply fixes without asking the user first.
