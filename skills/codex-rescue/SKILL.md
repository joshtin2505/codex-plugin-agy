---
name: codex-rescue
description: >-
  Delegate a debugging investigation, second-opinion diagnosis, or explicit
  code fix task to OpenAI Codex, with support for resuming previous Codex
  threads, choosing models (including spark) or reasoning effort, and
  foreground/background execution. Use when the user asks Codex to investigate,
  solve, rescue, or continue a coding task.
---

# Codex Rescue (Task Delegation)

Hand off an investigation, fix request, or follow-up task to OpenAI Codex through the shared companion runtime.

## Companion Script

Resolve `scripts/codex-companion.mjs` two directories above this `SKILL.md` (`../../scripts/codex-companion.mjs`).

## Steps

1. If the user did not supply a task description, ask what Codex should investigate or fix.

2. **Thread continuation check** (skip if the user explicitly passed `--resume` or `--fresh`):
   - Run:
     ```bash
     node "<plugin-root>/scripts/codex-companion.mjs" task-resume-candidate --json
     ```
   - If the JSON reports `"available": true`, use `ask_question` once with:
     - `Continue current Codex thread`
     - `Start a new Codex thread`
     Put `Continue current Codex thread (Recommended)` first if the user's message sounds like a follow-up ("continue", "resume", "apply the top fix", "dig deeper"); otherwise put `Start a new Codex thread (Recommended)` first.
   - Add `--resume-last` if continuing, or omit it if starting fresh.

3. **Build flags**:
   - `--write`: Include by default unless the user explicitly requested read-only diagnosis, research, or planning without edits.
   - `--background`: Include if the user asked for background execution (or for large, open-ended tasks). Omit for foreground execution.
   - `--resume-last`: Include if `--resume` was requested or chosen in step 2.
   - `--model <model>`: Include only if the user explicitly requested a model. Map `spark` -> `gpt-5.3-codex-spark`.
   - `--effort <level>`: Include only if requested (`none`, `minimal`, `low`, `medium`, `high`, `xhigh`).

4. **Execute**:
   - Prefer invoking the `codex-rescue` subagent via `invoke_subagent` (passing the exact `<plugin-root>/scripts/codex-companion.mjs` path and flags), OR run directly via `run_command`:
     ```bash
     node "<plugin-root>/scripts/codex-companion.mjs" task [--background] [--write] [--resume-last] [--model <model>] [--effort <effort>] "<task prompt>"
     ```
   - Optionally use the `gpt-5-4-prompting` skill to tighten the forwarded prompt without performing independent repo investigation.

5. **Present output**:
   - Return the stdout of `codex-companion.mjs` verbatim.
   - If Codex failed or could not be invoked, report the error verbatim and stop (do not silently substitute your own implementation).
   - If Codex is missing or unauthenticated, direct the user to `codex-setup`.
