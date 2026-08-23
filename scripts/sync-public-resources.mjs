import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const sourceFile = "markdown-syntax.md";
const targetFile = "skills/autype-documents/references/markdown-syntax.md";
const check = process.argv.includes("--check");
const sourceArgument = process.argv.find((value) => value.startsWith("--source="));
const source = sourceArgument?.slice("--source=".length) || process.env.AUTYPE_RESOURCES_SOURCE;

if (!source) {
  process.stderr.write("Provide --source=/path/to/llm-resources or AUTYPE_RESOURCES_SOURCE.\n");
  process.exit(2);
}

const raw = /^https?:\/\//.test(source)
  ? await fetch(`${source.replace(/\/$/, "")}/${sourceFile}`).then(async (response) => {
      if (!response.ok)
        throw new Error(`${sourceFile} download failed with HTTP ${response.status}`);
      return response.text();
    })
  : await readFile(resolve(source, sourceFile), "utf8");

const cliFocused = raw
  .replace("## API/MCP Style Reuse", "## Reusable Style Presets")
  .replace(
    "For API, MCP, and agent usage, prefer sending Extended Markdown content together with",
    "For CLI and agent usage, prefer sending Extended Markdown content together with",
  )
  .replace("direct API or MCP rendering", "direct remote rendering")
  .replace(
    "MCP/API clients must upload an existing image through `images_upload` and use the returned `/temp-image/{id}` path",
    "CLI clients must use the documented image upload operation (discover it with `autype api list --search image --json`) and use its returned reference path",
  );
const normalized = `${cliFocused.trimEnd()}\n`;
const target = resolve(targetFile);
const current = await readFile(target, "utf8").catch(() => "");
if (check && current !== normalized) {
  process.stderr.write(`Bundled Autype resource is out of date: ${targetFile}\n`);
  process.exitCode = 1;
} else if (!check) {
  await writeFile(target, normalized);
}
process.stdout.write(`${createHash("sha256").update(normalized).digest("hex")}  ${targetFile}\n`);
