# Autype CLI reference for agents

Always add `--json` when consuming command output programmatically. Send stdout to the next program;
treat stderr as diagnostics.

## Authentication

For a persistent local login, run once:

```bash
autype auth login
autype doctor --json
```

Use `autype auth login --overwrite` to replace the stored key, `autype auth status --json` to
inspect the active source, and `autype auth logout` to remove the stored key. Never provide a key as
a command argument.

Agents and CI may temporarily override stored authentication through the environment:

```bash
AUTYPE_API_KEY=ak_...
AUTYPE_BASE_URL=https://api.autype.com
AUTYPE_TIMEOUT_MS=120000
```

Use `AUTYPE_ACCESS_TOKEN` instead of `AUTYPE_API_KEY` only when the host already provides an Autype
OAuth token. Never set both. Environment credentials take precedence over the stored API key.

## Core commands

```bash
autype doctor --json
autype validate SOURCE [document options] --json
autype readiness SOURCE [document options] --json
autype render SOURCE [document options] [--output FILE] [--no-wait] --json
autype status JOB_ID --json
autype download JOB_ID --output FILE --json
```

For agent-authored or long documents, keep content in `report.mdd` and supplementary request data in
`report.json`:

```json
{
  "document": { "type": "pdf", "size": "A4", "orientation": "portrait", "language": "en" },
  "stylePresetId": "system:executive-annual-report",
  "variables": { "companyName": "Acme Ltd" }
}
```

Pass it as `--data report.json`. The file may also contain abbreviations, citations, defaults, style
metadata, PDF profile, or webhook settings. It must never contain `content`; the Extended Markdown
source is authoritative. Explicit CLI document options override file values. `--variables` merges
over file variables. `--settings JSON_OR_@FILE` remains supported for compatibility, but it cannot
be combined with `--data`.

Document options:

```text
--type pdf|docx|...
--size A4|Letter|...
--orientation portrait|landscape
--style STYLE_PRESET_ID
--variables JSON_OR_@FILE
--data JSON_OR_YAML_FILE
--settings JSON_OR_@FILE
--no-strict                    legacy escape hatch for validate/render only
```

Strict reference validation is the default. Use `--no-strict` only when the user deliberately needs
to process a legacy document that cannot yet satisfy current reference checks.

Use `--overwrite` only when replacing the target was explicitly intended.

## Persistent documents

```bash
autype documents list [--project ID] [--page N] [--limit N] --json
autype documents get DOCUMENT_ID --json
autype documents create SOURCE --project ID --title TITLE [document options] --json
autype documents update DOCUMENT_ID SOURCE [--data FILE] [--style ID] [--variables JSON_OR_@FILE] --json
```

## Templates, styles, and reusable blocks

```bash
autype templates list [--scope workspace|catalog] [--search TEXT] \
  [--category CATEGORY] [--locale LOCALE] [--page N] [--limit N] --json
autype templates get TEMPLATE_ID --json
autype templates render TEMPLATE_ID --variables JSON_OR_@FILE \
  [--type pdf|docx|odt] [--output FILE] [--no-wait] --json

autype styles list [--source all|workspace|system] [--search TEXT] --json
autype styles get STYLE_ID --json

autype blocks list [--search TEXT] [--category CATEGORY] --json
autype blocks get BLOCK_ID --json
autype blocks directive BLOCK_ID [--mode reference|snapshot] [--block-version N] \
  [--no-locked] --json
```

Template listing defaults to productive workspace templates. Built-in catalog templates are a
separate inspiration scope. Inspect `scope`, `productive`, `format`, and `warning` after
`templates get`. `templates render` accepts only productive workspace IDs, validates before
rendering, and uses strict references by default.

Apply a listed style with `--style STYLE_ID` on document/render commands or `stylePresetId` in the
data file. A system style ID begins with `system:`; workspace styles use UUIDs.

`blocks directive` returns a ready-to-insert Extended Markdown string. Reference mode defaults to
the latest version and tracks shared content. Snapshot mode produces an independent copy of the
selected version.

## API discovery and full coverage

```bash
autype api list [--search TEXT] --json
autype api describe OPERATION_ID --json
autype api schema SCHEMA_NAME --json
autype api call OPERATION_ID [options] --json
```

Call options:

```text
--param key=value       path parameter; repeatable
--query key=value       query parameter; repeatable
--body JSON_OR_@FILE    JSON or YAML request body
--file field=path       multipart file; repeatable
--field key=value       multipart text field; repeatable
--output path           required for binary responses
--overwrite             explicitly replace an existing output
```

Inspect an operation before calling it if its parameters are not already known. Do not infer request
fields from a similarly named operation.

## Authoring resource discovery

```bash
autype syntax [TOPIC]
autype resources list [--search TEXT] --json
autype resources show RESOURCE [--pointer JSON_POINTER] [--full] --json
autype resources validate SCHEMA JSON_OR_@FILE [--data-pointer JSON_POINTER] --json
```

Use `api schema` for HTTP request DTOs. Use `syntax` for content and `resources show` only for
reusable style defaults, page styles, regions, blocks, and operations. Without `--pointer`, styling
schemas return a compact outline. A JSON Pointer limits output to the needed subtree; `--full` is
explicit because complete schemas can consume substantial context. `resources validate` validates a
style locally without an API call or remote mutation. Use the derived `style-definition` resource
for a complete reusable style `definition`.

## Exit codes

| Code | Meaning                                         |
| ---: | ----------------------------------------------- |
|    0 | success                                         |
|    1 | unexpected CLI failure                          |
|    2 | invalid or unsafe local input                   |
|    3 | authentication or authorization failure         |
|    4 | API or document validation rejected the request |
|    5 | network, response, or local I/O failure         |
|    6 | timeout or aborted wait                         |
