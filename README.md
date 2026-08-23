# Autype Agent Skills

Official portable Agent Skills for creating, editing, validating, importing, rendering, and
converting professional documents with [Autype](https://autype.com).

The `autype-documents` skill teaches compatible AI agents one content model—Autype Extended
Markdown—and how to use it through the Autype CLI without loading an entire API manual into every
conversation. A connected Autype MCP server remains a separate, self-describing integration.

## Compatibility

The skill follows the open [Agent Skills specification](https://agentskills.io/specification): a
portable folder containing `SKILL.md`, relative references, and only standard frontmatter fields.
The same folder works without maintained copies or vendor-specific forks.

The recommended installer is the open `skills` CLI used by [skills.sh](https://skills.sh):

```bash
npx skills add centerbitco/autype-agent-skills --skill autype-documents
```

It detects installed agents and places the skill in their native location. You can target several
agents explicitly:

```bash
npx skills add centerbitco/autype-agent-skills \
  --skill autype-documents \
  --agent codex claude-code opencode cursor github-copilot openclaw hermes-agent
```

Prominent supported locations are:

| Agent          | Project location                                                         | User location                                                             |
| -------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| Codex          | `.agents/skills/autype-documents`                                        | `~/.agents/skills/autype-documents` or `~/.codex/skills/autype-documents` |
| Claude Code    | `.claude/skills/autype-documents`                                        | `~/.claude/skills/autype-documents`                                       |
| OpenCode       | `.opencode/skills/autype-documents` or `.agents/skills/autype-documents` | `~/.config/opencode/skills/autype-documents`                              |
| Cursor         | `.agents/skills/autype-documents`                                        | `~/.cursor/skills/autype-documents`                                       |
| GitHub Copilot | `.agents/skills/autype-documents`                                        | `~/.copilot/skills/autype-documents`                                      |
| Gemini CLI     | `.agents/skills/autype-documents`                                        | `~/.gemini/skills/autype-documents`                                       |
| OpenClaw       | `skills/autype-documents`                                                | `~/.openclaw/skills/autype-documents`                                     |
| Hermes Agent   | `.hermes/skills/autype-documents`                                        | `~/.hermes/skills/autype-documents`                                       |

The `skills` installer also supports Amp, Cline, Roo Code, Goose, Kiro CLI, Windsurf, Zed, Kimi Code
CLI and dozens of other Agent Skills clients. Use `npx skills add ... --list` to inspect the
repository and the installer help for its current full agent list.

### Native registries

- **skills.sh / Vercel ecosystem:** the repository's standard `skills/` layout is directly
  discoverable by `npx skills add` and suitable for listing on skills.sh.
- **OpenClaw / ClawHub:** install the skills.sh listing with
  `openclaw skills install skills-sh:centerbitco/autype-agent-skills/autype-documents`, or use the
  universal command above. Maintainers can stage the folder in an OpenClaw skills directory and
  publish or update it through the current ClawHub sync workflow (`clawhub sync --all`).
- **Hermes Agent:** install through the universal command above, add this repository as a skill tap,
  copy the folder to `~/.hermes/skills`, or install a released `SKILL.md` URL with
  `hermes skills install`. Hermes resolves referenced support files and activates the skill for new
  sessions.

Registry publication changes external state and is intentionally not performed by this repository's
CI. Releases are validated locally before a maintainer publishes them.

## What the skill provides

- Markdown-first professional document creation
- central style and template reuse
- PDF and DOCX rendering workflows
- validation, export-readiness, and visual QA
- persistent documents and reusable blocks
- token-efficient composition of long documents through local `.mdd` files
- DOCX import and review guidance
- media, PDF-tool, conversion, Lens, records, and bulk workflows
- reusable style creation without bundling complete JSON schemas
- safe routing between the Autype CLI and an offline `.mdd` fallback

## Repository structure

```text
skills/
└── autype-documents/
    ├── SKILL.md
    ├── agents/
    │   └── openai.yaml
    └── references/
        ├── capabilities.md
        ├── cli-reference.md
        ├── markdown-syntax.md
        ├── quality-checks.md
        ├── style-authoring.md
        ├── workflows.md
        └── examples/style-definition.json
```

References load only when relevant. The bundled Markdown reference is synchronized from Autype's
canonical syntax; the sync script normalizes client-specific transport wording for CLI use.
`agents/openai.yaml` adds optional Codex and ChatGPT UI metadata without changing the portable
entrypoint.

## Requirements

The skill can author `.mdd` source offline. Rendering and online document operations require the
[`@autype/cli`](https://github.com/centerbitco/autype-cli) package with an Autype API key.

For CLI use:

```bash
npm install --global @autype/cli
autype auth login
autype doctor --json
```

Never store credentials inside this skill or a project repository.

## Manual installation

If an agent cannot use the universal installer, copy the complete folder—including references—to one
of its locations from the compatibility table:

```bash
mkdir -p .agents/skills
cp -R skills/autype-documents .agents/skills/
```

Do not copy only `SKILL.md`; referenced files are part of the skill. Restart the client if it does
not detect new skills live.

## Use

Agents may activate the skill automatically for Autype document work. It can also be requested
explicitly:

```text
Use $autype-documents to create, validate, and render a professional quarterly report.
```

The agent selects the available execution path:

1. the `autype` CLI;
2. offline `.mdd` authoring with an explicit note that render QA remains pending.

MCP clients do not need this skill to document their Autype tools; they use the server-provided tool
and resource discovery instead.

## Update canonical authoring resources

Maintainers synchronize only the Extended Markdown reference from `homepage/public/llm-resources` in
the canonical Autype repository. Styling schemas stay in the CLI package rather than being copied
into the skill. Follow every sync with repository validation and skill evaluations.

## Development

```bash
pnpm install
npm run check
```

The repository validates standard frontmatter, folder naming, linked resources, unresolved
placeholders, canonical reference presence, portable install locations, licensing, and the skill's
document-work trigger boundaries.

For an additional specification check, install the Agent Skills reference validator and run:

```bash
skills-ref validate skills/autype-documents
```

The universal installer can inspect the package without installing it:

```bash
npx skills add . --list
```

## Security

Review [SECURITY.md](SECURITY.md) before reporting a vulnerability. Do not include credentials,
signed URLs, or customer documents in public issues.

## License

The skill repository is licensed under the permissive [MIT-0](LICENSE).
