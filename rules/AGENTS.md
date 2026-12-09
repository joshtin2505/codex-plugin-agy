# Codex Companion Rules

When working with the Codex Companion plugin in Antigravity:

## Routing
- **Setup / auth / review gate toggle**: Use the `codex-setup` skill.
- **Standard code review** ("codex review", "review with Codex"): Use the `codex-review` skill.
- **Adversarial / challenge review** ("adversarial review", "challenge my design with Codex"): Use the `codex-adversarial-review` skill.
- **Delegate investigation or fix** ("codex rescue", "ask Codex to fix/investigate...", "delegate to Codex"): Use the `codex-rescue` skill or invoke the `codex-rescue` subagent.
- **Job management & session transfer** ("codex status", "codex result", "codex cancel", "codex transfer"): Use the `codex-jobs` skill.

## Result Handling
When the `codex-companion.mjs` helper returns Codex output:
- Preserve the helper's verdict, summary, findings, and next steps structure.
- For review output, present findings first and keep them ordered by severity.
- Use the exact file paths and line numbers reported by Codex.
- Preserve evidence boundaries (observed facts vs. inferences, uncertainties, or open questions).
- If there are no findings, state that explicitly and keep any residual-risk note brief.
- If Codex made edits during a rescue task, state that explicitly and list the touched files reported by the helper.
- **CRITICAL**: After presenting `review` or `adversarial-review` findings, STOP. Do not make code changes or auto-apply fixes. Explicitly ask the user which issues, if any, they want fixed before touching any file.
- For `codex-rescue`, if Codex fails or cannot be invoked, report the error verbatim and stop instead of silently substituting your own implementation.
- If the helper reports that Codex setup or authentication is required, direct the user to run Codex setup (`codex-setup` skill / `codex login`) instead of improvising alternate auth flows.
