import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import test from "node:test";
import assert from "node:assert/strict";
import { parse } from "yaml";

const root = resolve(import.meta.dirname, "..");
const skillPath = resolve(root, "skills/autype-documents/SKILL.md");

async function skillParts() {
  const content = await readFile(skillPath, "utf8");
  const match = content.match(/^---\n([\s\S]*?)\n---\n/);
  assert.ok(match, "SKILL.md must contain frontmatter");
  return { content, metadata: parse(match[1]) };
}

test("skill keeps the CLI and offline fallback order explicit", async () => {
  const { content } = await skillParts();
  const cli = content.indexOf("`autype` CLI");
  const offline = content.indexOf("local `.mdd`");
  assert.ok(cli > 0 && offline > cli);
  assert.match(content, /MCP server exposes and\s+documents its own capabilities/i);
});

test("skill uses only portable Agent Skills frontmatter", async () => {
  const { metadata } = await skillParts();
  assert.equal(metadata.name, "autype-documents");
  assert.equal(metadata.license, "MIT-0");
  assert.deepEqual(Object.keys(metadata).sort(), ["description", "license", "metadata", "name"]);
  assert.ok(Object.values(metadata.metadata).every((value) => typeof value === "string"));
});

test("skill does not embed secrets or a second API client", async () => {
  const { content } = await skillParts();
  assert.doesNotMatch(content, /ak_[A-Za-z0-9_-]{8,}/);
  assert.doesNotMatch(content, /fetch\(|curl\s+https:\/\/api\.autype/i);
});

test("public agent instructions expose behavior without implementation details", async () => {
  const { content } = await skillParts();
  const syntax = await readFile(
    resolve(root, "skills/autype-documents/references/markdown-syntax.md"),
    "utf8",
  );
  for (const resource of [content, syntax]) {
    assert.doesNotMatch(resource, /\binternally\b|under the hood|implementation detail/i);
  }
});

test("repository documents universal and native skill ecosystems", async () => {
  const readme = await readFile(resolve(root, "README.md"), "utf8");
  for (const name of [
    "skills.sh",
    "Codex",
    "Claude Code",
    "OpenCode",
    "OpenClaw",
    "Hermes Agent",
    "ClawHub",
  ]) {
    assert.match(readme, new RegExp(name.replace(".", "\\.")));
  }
});

test("skill description defines positive and negative trigger boundaries", async () => {
  const { metadata } = await skillParts();
  assert.match(metadata.description, /PDF|DOCX|document/i);
  assert.match(metadata.description, /Do not use for ordinary prose/i);
});

test("skill routes long documents through separate local files", async () => {
  const { content } = await skillParts();
  const workflows = await readFile(
    resolve(root, "skills/autype-documents/references/workflows.md"),
    "utf8",
  );
  for (const resource of [content, workflows]) {
    assert.match(resource, /long.*document/i);
    assert.match(resource, /\.mdd/);
    assert.match(resource, /--data/);
    assert.doesNotMatch(resource, /builder session|builder_render/i);
  }
});
