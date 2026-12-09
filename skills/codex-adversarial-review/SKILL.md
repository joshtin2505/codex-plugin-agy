---
name: codex-adversarial-review
description: >-
  Run a steerable adversarial OpenAI Codex review that challenges design
  choices, tradeoffs, assumptions, edge cases, and failure modes. Use when the
  user asks for an adversarial review, a skeptical challenge review, or a
  focused Codex review with custom risk areas.
---

# Codex Adversarial Review

Run a steerable challenge review that questions the chosen implementation, design decisions, tradeoffs, hidden assumptions, and failure modes.

## Companion Script

Resolve `scripts/codex-companion.mjs` two directories above this `SKILL.md` (`../../scripts/codex-companion.mjs`).

## Core Constraints

- **Read-only**: Do not fix issues or apply patches.
- Return Codex's review output verbatim without softening the critique.
- After presenting findings, **STOP** and ask the user which issues (if any) they want addressed.
- Preserve any custom focus text the user supplied (e.g., auth, race conditions, rollback safety, caching).

## Execution Mode

- If the user specified `--wait`, run in the foreground.
- If the user specified `--background`, run with `--background`.
- Otherwise, estimate the diff size first:
  - Working-tree review: check `git status --short --untracked-files=all`, `git diff --shortstat --cached`, and `git diff --shortstat`.
  - Base-branch review (`--base <ref>`): check `git diff --shortstat <base>...HEAD`.
  - Recommend **Wait for results** only when the change is clearly tiny (1–2 files). Otherwise recommend **Run in background**.
  - Ask once using `ask_question` with:
    - `Wait for results`
    - `Run in background`
    (putting the recommended option first with `(Recommended)`).

## Running the Review

- **Foreground**:
  ```bash
  node "<plugin-root>/scripts/codex-companion.mjs" adversarial-review --wait [--base <ref>] [--scope auto|working-tree|branch] "<optional focus text>"
  ```
  Return the stdout verbatim.

- **Background**:
  ```bash
  node "<plugin-root>/scripts/codex-companion.mjs" adversarial-review --background [--base <ref>] [--scope auto|working-tree|branch] "<optional focus text>"
  ```
  The script detaches the job and returns the job ID immediately. Tell the user the job ID and that they can check progress via Codex status (`codex-jobs` skill).
