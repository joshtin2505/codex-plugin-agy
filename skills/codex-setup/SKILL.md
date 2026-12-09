---
name: codex-setup
description: >-
  Check whether the local OpenAI Codex CLI is installed and authenticated,
  offer to install Codex if missing, and enable or disable the optional
  stop-time Codex review gate. Use when the user asks to set up Codex,
  check Codex status/auth, or toggle the Codex review gate.
---

# Codex Setup

Check whether the local Codex CLI is ready and optionally toggle the stop-time review gate.

## Companion Script

Resolve `scripts/codex-companion.mjs` two directories above this `SKILL.md` (`../../scripts/codex-companion.mjs`).

## Steps

1. Run the setup check in the current workspace directory:

```bash
node "<plugin-root>/scripts/codex-companion.mjs" setup --json [flags]
```

Supported optional flags:
- `--enable-review-gate`: Enables the `Stop` hook review gate for the current repository.
- `--disable-review-gate`: Disables the `Stop` hook review gate for the current repository.

2. Inspect the JSON output:
   - If Codex is **unavailable** and `npm` is available:
     - Use `ask_question` once with two options:
       - `Install Codex (Recommended)`
       - `Skip for now`
     - If the user chooses to install, run:
       ```bash
       npm install -g @openai/codex
       ```
     - Then re-run `node "<plugin-root>/scripts/codex-companion.mjs" setup --json [flags]`.
   - If Codex is already installed or `npm` is unavailable, do not ask about installation.

3. Present the final setup result clearly to the user:
   - Show whether Codex CLI is installed (and its version), whether authentication is active, and whether the stop-time review gate is enabled or disabled.
   - If Codex is installed but not authenticated, tell the user to run `codex login` in their terminal.
   - If the user enabled the review gate, include a brief reminder that the stop-time review gate runs Codex automatically after code-editing turns and can consume Codex usage limits quickly.
