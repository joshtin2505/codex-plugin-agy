# Codex Plugin for Antigravity (`codex-plugin-agy`)

Use **OpenAI Codex** directly from inside **Google Antigravity** for code reviews, adversarial design reviews, task rescue delegation, background job management, and optional stop-time review gates.

Adapted from OpenAI's [`openai/codex-plugin-cc`](https://github.com/openai/codex-plugin-cc) for Antigravity's native plugin architecture (`plugin.json`, skills, subagents, rules, and `hooks.json`).

---

## What You Get

- **Standard Code Review (`codex-review`)**: Read-only Codex code review of your uncommitted changes or branch (`--base <ref>`), in foreground (`--wait`) or background (`--background`).
- **Adversarial Review (`codex-adversarial-review`)**: Steerable challenge review that questions design choices, tradeoffs, assumptions, race conditions, and failure modes with custom focus text.
- **Task Delegation / Rescue (`codex-rescue` skill + `codex-rescue` subagent)**: Hand off tricky bugs, root-cause investigations, or explicit fixes to Codex — with `--resume`/`--fresh` thread continuation, `--model` (including `spark` -> `gpt-5.3-codex-spark`), and `--effort`.
- **Background Job Management (`codex-jobs`)**: Check job progress (`status`), read stored outputs & `codex resume <session-id>` commands (`result`), cancel active jobs (`cancel`), or import Claude JSONL sessions (`transfer`).
- **Setup & Optional Stop-Time Review Gate (`codex-setup` + `hooks.json`)**: Verify local Codex CLI & auth, install Codex if missing, and toggle an optional Antigravity `Stop` hook that runs Codex automatically after code-editing turns.
- **GPT-5.4 Prompting Reference (`gpt-5-4-prompting`)**: Built-in prompting patterns and recipes for getting sharp results from Codex.

---

## Requirements

- **Google Antigravity** (IDE, Antigravity 2.0, or `agy` CLI)
- **Node.js 18.18 or later**
- **OpenAI Codex CLI** (`npm install -g @openai/codex`) signed in via `codex login` (ChatGPT subscription or OpenAI API key)

---

## Install in Antigravity

### Option 1: Install globally via `git clone` (Recommended)

Clone directly into your Antigravity global plugins directory:

**macOS / Linux:**
```bash
git clone https://github.com/<your-username>/codex-plugin-agy.git ~/.gemini/config/plugins/codex
```

**Windows (PowerShell):**
```powershell
git clone https://github.com/<your-username>/codex-plugin-agy.git "$env:USERPROFILE\.gemini\config\plugins\codex"
```

### Option 2: Install via `agy` CLI

```bash
git clone https://github.com/<your-username>/codex-plugin-agy.git /tmp/codex-plugin-agy
agy plugin install /tmp/codex-plugin-agy
```

### Option 3: Install per-project (Workspace Plugin)

Clone or copy this repository into `.agents/plugins/codex/` inside your project root to share it with your team via Git.

> Antigravity discovers the plugin automatically—no restart required.

---

## Usage Examples

Once installed, just ask Antigravity naturally (or reference the skill name):

### Check Setup & Authentication
```text
Check my Codex setup
```

### Standard Code Review (Read-Only)
```text
Run a Codex review on my current changes
Run a Codex review against main in the background
```

### Adversarial Design Review (Read-Only)
```text
Run an adversarial Codex review against main focusing on race conditions and rollback safety
```

### Delegate a Bug or Task to Codex (`codex-rescue`)
```text
Ask Codex to investigate why the integration tests are failing
Ask Codex to fix the failing test with the smallest safe patch
Ask Codex (--resume) to apply the top fix from the last run
Ask Codex with --model spark to fix the typo quickly
```

### Manage Background Jobs
```text
Check Codex status
Show the latest Codex result
Cancel the running Codex job
```

### Optional Stop-Time Review Gate
```text
Enable the Codex review gate
Disable the Codex review gate
```

> [!WARNING]
> When enabled, the `Stop` hook runs a Codex review after turns that edit code. If Codex finds blocking issues, Antigravity continues the turn to address them. Monitor usage limits when enabling this gate.

---

## Configuration

This plugin uses your existing local Codex CLI binary, authentication, and configuration:

- User config: `~/.codex/config.toml`
- Project overrides: `.codex/config.toml` (when trusted)

Example `.codex/config.toml`:
```toml
model = "gpt-5.4-mini"
model_reasoning_effort = "high"
```

Every delegated task and review also records a Codex session ID so you can reopen it directly in Codex with:
```bash
codex resume <session-id>
```

---

## Development & Validation

Run the test suite:
```bash
npm test
```

Validate the plugin manifest and structure with Antigravity CLI:
```bash
agy plugin validate . --strict
```

---

## License & Attribution

Licensed under the [Apache License 2.0](./LICENSE).  
Adapted from [openai/codex-plugin-cc](https://github.com/openai/codex-plugin-cc) (Copyright 2026 OpenAI) for Google Antigravity. See [NOTICE](./NOTICE).
