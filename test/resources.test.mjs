import { access, readdir, readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { dirname, resolve } from "node:path";
import test from "node:test";
import assert from "node:assert/strict";

const root = resolve(import.meta.dirname, "..");
const referenceRoot = resolve(root, "skills/autype-documents/references");
const publicReferenceFiles = [
  "capabilities.md",
  "cli-reference.md",
  "markdown-syntax.md",
  "quality-checks.md",
  "style-authoring.md",
  "workflows.md",
];

test("all local reference links resolve and the style scaffold is structurally complete", async () => {
  const markdownFiles = [
    resolve(root, "skills/autype-documents/SKILL.md"),
    ...publicReferenceFiles
      .filter((file) => file !== "markdown-syntax.md")
      .map((file) => resolve(referenceRoot, file)),
  ];
  for (const file of markdownFiles) {
    const content = (await readFile(file, "utf8")).replace(/\`\`\`[\s\S]*?\`\`\`/g, "");
    for (const match of content.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
      const target = match[1];
      if (/^[a-z]+:/i.test(target) || target.startsWith("#")) continue;
      await access(resolve(dirname(file), target));
    }
  }
  const example = JSON.parse(
    await readFile(resolve(referenceRoot, "examples/style-definition.json"), "utf8"),
  );
  assert.equal(example.definition.document.type, "pdf");
  assert.equal(example.definition.styles.schemaVersion, 2);
  assert.equal(example.definition.styles.layoutUnit, "mm");
  assert.ok(Array.isArray(example.definition.styles.pages));
  assert.ok(Array.isArray(example.definition.styles.regions));
});

test("does not bundle Document JSON schemas or a parallel JSON authoring guide", async () => {
  const entries = await readdir(referenceRoot);
  assert.ok(!entries.includes("schemas"));
  assert.ok(!entries.includes("document-json.md"));
});

test("routes content to Extended Markdown and JSON only to reusable styling", async () => {
  const skill = await readFile(resolve(root, "skills/autype-documents/SKILL.md"), "utf8");
  const styleGuide = await readFile(resolve(referenceRoot, "style-authoring.md"), "utf8");
  assert.match(skill, /document content exclusively as Extended Markdown/i);
  assert.match(skill, /references\/style-authoring\.md/);
  assert.doesNotMatch(skill, /references\/document-json\.md/);
  assert.match(styleGuide, /style-definition/);
  assert.ok(skill.split("\n").length < 160, "SKILL.md should stay compact");
});

test("documents the public CLI capability families", async () => {
  const capabilities = await readFile(resolve(referenceRoot, "capabilities.md"), "utf8");
  for (const term of [
    "project",
    "templates",
    "styles",
    "reusable blocks",
    "documents",
    ".mdd",
    "validate",
    "readiness",
    "records",
    "bulk",
    "images",
    "tool files",
    "PDFs",
    "Convert formats",
    "DOCX",
    "Lens",
    "jobs",
    "resources",
  ]) {
    assert.match(capabilities, new RegExp(term.replace(".", "\\."), "i"), term);
  }
  assert.doesNotMatch(capabilities, /MCP capability|autype:\/\//i);
});

test("CLI-facing references do not duplicate MCP transport instructions", async () => {
  for (const file of publicReferenceFiles) {
    const content = await readFile(resolve(referenceRoot, file), "utf8");
    assert.doesNotMatch(
      content,
      /autype:\/\/|images_upload|templates_list_markdown|styles_list|reusable_blocks_|builder_render|\bMCP\b/i,
      file,
    );
  }
});

test("public references contain no implementation disclosure or secrets", async () => {
  // Kept opaque so the public repository does not disclose the private terms it rejects.
  const forbiddenTokenDigests = new Set([
    "2bf7cf76a6c689d745dd4b181ab341c4f93792685f2bb72db5e57856ee48935a",
    "d19a7a092ac0dbae4de31594fa7268c2bad8cbb5f69b02ac3ff5180f4745726e",
    "c83c91fa43a3754027874a9dcd77b910adf602f6415e7904a9f377219e48bf4a",
    "7827e8eb2cb3b95f4d0ffac324b65208ff813b66884d08327ab0abb04fe780fb",
    "cf890dccf4345f4629e35ed978551c3e7774b552795a275f2242ca2601faf8ae",
    "d548c5b83fa61d8e3bd86ad42a7ffea9b7c86e3f9d8095c1577d3e1270bb9420",
    "a942b37ccfaf5a813b1432caa209a43b9d144e47ad0de1549c289c253e556cd5",
    "34fb46c847bb9df96e5205a39d382f648a6e8dce1e014cd85b4ca6a88d88ed03",
  ]);
  for (const file of publicReferenceFiles) {
    const content = await readFile(resolve(referenceRoot, file), "utf8");
    for (const token of content.toLowerCase().match(/[a-z0-9-]+/g) ?? []) {
      const digest = createHash("sha256").update(token).digest("hex");
      assert.ok(!forbiddenTokenDigests.has(digest), file);
    }
    assert.doesNotMatch(content, /ak_[A-Za-z0-9_-]{8,}/, file);
  }
});

test("documents deterministic CLI template, style, and reusable-block workflows", async () => {
  const workflows = await readFile(resolve(referenceRoot, "workflows.md"), "utf8");
  const cliReference = await readFile(resolve(referenceRoot, "cli-reference.md"), "utf8");

  for (const command of [
    "autype templates list",
    "autype templates render",
    "autype styles list",
    "autype styles get",
    "autype blocks list",
    "autype blocks get",
    "autype blocks directive",
  ]) {
    assert.ok(workflows.includes(command), command);
    assert.ok(cliReference.includes(command), command);
  }
  for (const mcpTool of [
    "templates_list_markdown",
    "templates_fill_and_render",
    "styles_list",
    "reusable_blocks_list",
    "builder_render",
  ]) {
    assert.ok(!workflows.includes(mcpTool), mcpTool);
  }
  assert.match(workflows, /workspace.*productive=true/is);
  assert.match(workflows, /catalog.*inspiration/is);
  assert.match(workflows, /reference.*snapshot/is);
});
