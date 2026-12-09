---
name: codex-review
description: >-
  Run a standard read-only OpenAI Codex code review on uncommitted changes or
  against a base branch (--base <ref>). Use when the user asks for a Codex
  code review of their local git changes.
---

# Codex Code Review

Run a normal read-only Codex code review through the shared built-in Codex reviewer.

## Companion Script

Resolve `scripts/codex-companion.mjs` two directories above this `SKILL.md` (`../../scripts/codex-companion.mjs`).

## Core Constraints

- **Read-only**: Do not fix issues, apply patches, or suggest you are about to edit code.
- Return Codex's review output verbatim, preserving verdict, findings, file paths, and line numbers.
- After presenting findings, **STOP** and ask the user which issues (if any) they want fixed.
- Standard review does not take custom focus text. If the user wants to challenge design choices or specify custom focus areas, use the `codex-adversarial-review` skill instead.

## Execution Mode

- If the user specified `--wait` (or asked to wait), run in the foreground.
- If the user specified `--background` (or asked to run in the background), run with `--background`.
- Otherwise, estimate the diff size first:
  - Working-tree review: check `git status --short --untracked-files=all`, `git diff --shortstat --cached`, and `git diff --shortstat`.
  - Base-branch review (`--base <ref>`): check `git diff --shortstat <base>...HEAD`.
  - Treat untracked files as reviewable work. Only conclude there is nothing to review if the relevant status/diff is completely empty.
  - Recommend **Wait for results** only when the change is clearly tiny (1–2 files). Otherwise recommend **Run in background**.
  - Ask once using `ask_question` with the two options (putting the recommended option first with `(Recommended)`):
    - `Wait for results`
    - `Run in background`

## Running the Review

- **Foreground**:
  ```bash
  node "<plugin-root>/scripts/codex-companion.mjs" review --wait [other flags like --base main --scope auto|working-tree|branch]
  ```
  Return the stdout verbatim without paraphrasing or fixing any issues.

- **Background**:
  ```bash
  node "<plugin-root>/scripts/codex-companion.mjs" review --background [other flags]
  ```
  The script spawns the detached background job and returns immediately with the job ID. Tell the user the job ID and that they can check progress with Codex status (`codex-jobs` skill).
