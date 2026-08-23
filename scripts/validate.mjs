import { access, readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const skillRoot = resolve(root, "skills/autype-documents");
const skillFile = resolve(skillRoot, "SKILL.md");
const content = await readFile(skillFile, "utf8");
const errors = [];
const portableFields = new Set([
  "name",
  "description",
  "license",
  "compatibility",
  "metadata",
  "allowed-tools",
]);

const frontmatter = content.match(/^---\n([\s\S]*?)\n---\n/);
if (!frontmatter) {
  errors.push("SKILL.md must start with YAML frontmatter.");
} else {
  let metadata;
  try {
    metadata = parse(frontmatter[1]);
  } catch (error) {
    errors.push(`SKILL.md frontmatter is invalid YAML: ${error.message}`);
  }
  if (metadata) {
    if (metadata.name !== "autype-documents") errors.push("Skill name must match its folder.");
    if (
      typeof metadata.description !== "string" ||
      metadata.description.length < 1 ||
      metadata.description.length > 1024
    ) {
      errors.push("Skill description must contain 1-1024 characters.");
    }
    if (metadata.license !== "MIT-0") errors.push("Skill license must be MIT-0 for ClawHub.");
    if (
      !metadata.metadata ||
      Object.values(metadata.metadata).some((value) => typeof value !== "string")
    ) {
      errors.push("Skill metadata values must be strings for portable Agent Skills clients.");
    }
    for (const field of Object.keys(metadata)) {
      if (!portableFields.has(field)) errors.push(`Non-portable frontmatter field: ${field}`);
    }
  }
}

if (content.split("\n").length > 500) errors.push("SKILL.md must stay below 500 lines.");
if (/\bTODO\b|\[TODO/i.test(content)) errors.push("Skill contains an unfinished placeholder.");

for (const match of content.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
  const target = match[1];
  if (/^[a-z]+:/i.test(target) || target.startsWith("#")) continue;
  await access(resolve(skillRoot, target)).catch(() =>
    errors.push(`Missing linked file: ${target}`),
  );
}

const syntax = await readFile(resolve(skillRoot, "references/markdown-syntax.md"), "utf8");
for (const [name, resource] of [
  ["SKILL.md", content],
  ["markdown syntax", syntax],
]) {
  if (/\binternally\b|under the hood|implementation detail/i.test(resource)) {
    errors.push(`${name} must document supported behavior without implementation details.`);
  }
}
for (const expected of ["# Autype Extended Markdown Syntax", "Semantic Layout", "Fixed Canvas"]) {
  if (!syntax.includes(expected)) errors.push(`Canonical syntax is missing: ${expected}`);
}

const readme = await readFile(resolve(root, "README.md"), "utf8");
for (const expected of [
  "npx skills add centerbitco/autype-agent-skills",
  "Codex",
  "Claude Code",
  "OpenCode",
  "OpenClaw",
  "Hermes Agent",
  "GitHub Copilot",
  "Gemini CLI",
  "Cursor",
  "ClawHub",
  "MIT-0",
]) {
  if (!readme.includes(expected))
    errors.push(`Compatibility documentation is missing: ${expected}`);
}

if (errors.length) {
  for (const error of errors) process.stderr.write(`ERROR: ${error}\n`);
  process.exit(1);
}

process.stdout.write("autype-documents skill structure is valid.\n");
