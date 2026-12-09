import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";

const ROOT_DIR = path.resolve(fileURLToPath(new URL("..", import.meta.url)));

test("plugin.json has required Antigravity manifest fields", () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, "plugin.json"), "utf8"));
  assert.equal(manifest.name, "codex");
  assert.equal(typeof manifest.description, "string");
  assert.ok(manifest.description.length > 0);
  assert.ok(fs.existsSync(path.join(ROOT_DIR, manifest.logo)));
  assert.ok(Array.isArray(manifest.suggestedPrompts));
  assert.equal(manifest.suggestedPrompts.length, 3);
});

test("hooks.json follows Antigravity Stop hook schema", () => {
  const hooks = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, "hooks.json"), "utf8"));
  assert.ok(hooks["codex-review-gate"]);
  assert.ok(Array.isArray(hooks["codex-review-gate"].Stop));
  assert.equal(hooks["codex-review-gate"].Stop[0].type, "command");
  assert.match(hooks["codex-review-gate"].Stop[0].command, /stop-review-gate-hook\.mjs/);
});

test("stop-review-gate-hook returns {} when gate is disabled", () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "codex-agy-test-"));
  try {
    const result = spawnSync(process.execPath, [path.join(ROOT_DIR, "scripts", "stop-review-gate-hook.mjs")], {
      cwd: ROOT_DIR,
      input: JSON.stringify({
        conversationId: "test-conv",
        cwd: tempDir,
        terminationReason: "NO_TOOL_CALL",
        continuationActive: false
      }),
      env: { ...process.env, PLUGIN_DATA: path.join(tempDir, "plugin-data") },
      encoding: "utf8"
    });
    assert.equal(result.status, 0, result.stderr);
    assert.deepEqual(JSON.parse(result.stdout.trim()), {});
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});

test("stop-review-gate-hook short-circuits when continuationActive is true", () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "codex-agy-test-"));
  try {
    const result = spawnSync(process.execPath, [path.join(ROOT_DIR, "scripts", "stop-review-gate-hook.mjs")], {
      cwd: ROOT_DIR,
      input: JSON.stringify({
        conversationId: "test-conv",
        cwd: tempDir,
        terminationReason: "NO_TOOL_CALL",
        continuationActive: true
      }),
      env: { ...process.env, PLUGIN_DATA: path.join(tempDir, "plugin-data") },
      encoding: "utf8"
    });
    assert.equal(result.status, 0, result.stderr);
    assert.deepEqual(JSON.parse(result.stdout.trim()), {});
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});

test("codex-companion setup --json runs cleanly", () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "codex-agy-test-"));
  try {
    const result = spawnSync(
      process.execPath,
      [path.join(ROOT_DIR, "scripts", "codex-companion.mjs"), "setup", "--json"],
      {
        cwd: tempDir,
        env: { ...process.env, PLUGIN_DATA: path.join(tempDir, "plugin-data") },
        encoding: "utf8"
      }
    );
    assert.equal(result.status, 0, result.stderr);
    const parsed = JSON.parse(result.stdout);
    assert.equal(typeof parsed.ready, "boolean");
    assert.equal(typeof parsed.reviewGateEnabled, "boolean");
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});
