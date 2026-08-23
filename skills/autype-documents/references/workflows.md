# Autype CLI workflows

Read only the workflow relevant to the current request. Use `--json` for agent-executed commands so
results and validation errors remain machine-readable.

## Discover capabilities

```bash
autype doctor --json
autype api list --search template --json
autype api describe OPERATION_ID --json
autype api schema SCHEMA_NAME --json
autype resources list --json
autype resources show RESOURCE --pointer JSON_POINTER --json
autype syntax TOPIC
```

Use the dedicated commands for common document workflows. Use `api describe` before a less familiar
operation instead of guessing its fields.

## Create and render a document

1. Identify audience, output format, page format, language, content requirements, and existing style
   or template.
2. Search templates and system/workspace styles when connected.
3. Create an `.mdd` source with semantic elements and minimal local overrides.
4. Validate and run readiness.
5. Render with the selected style and variables.
6. Inspect the result visually and iterate.

```bash
autype validate report.mdd --data report.json --json
autype readiness report.mdd --data report.json --json
autype render report.mdd --data report.json --output report.pdf --json
```

## Compose a long document

Write long content progressively to a local file such as `report.mdd`. Keep supplementary settings
and values in `report.json` or `report.yaml`:

```json
{
  "document": { "type": "pdf", "size": "A4", "orientation": "portrait" },
  "stylePresetId": "system:executive-annual-report",
  "variables": { "companyName": "Acme Ltd" }
}
```

Do not place Extended Markdown in the data file or a shell argument. Edit logical sections in the
`.mdd` file, keep it under version control when appropriate, and run the same `--data report.json`
validate, readiness, and render commands throughout the draft.

## Create a persistent document

Use a persistent document when it will be edited, filled repeatedly, referenced later, or managed as
part of a workspace.

```bash
autype documents create report.mdd \
  --project PROJECT_ID \
  --title "Quarterly report" \
  --data report.json \
  --json
```

Store the returned document ID. Use Markdown update operations for later edits. Do not create a new
document merely to change existing content.

## Use a template

Templates have two separate scopes:

- `workspace`: organization-owned and `productive=true`; suitable for filling and export.
- `catalog`: built-in discovery material; use it as inspiration for a new Markdown document, not as
  a productive template ID.

```bash
autype templates list --scope workspace --search invoice --json
autype templates get TEMPLATE_ID --json
autype templates render TEMPLATE_ID \
  --variables @values.json \
  --type pdf \
  --output document.pdf \
  --json
```

Use `templates render` for direct productive filling and export. Use the returned `markdown` from
`templates get` when the content must be edited or saved as a persistent document. Preserve useful
variables and the reusable style reference. Do not author from a legacy `config` field or copy a
preview image as content.

## Use a reusable style

```bash
autype styles list --source system --search report --json
autype styles get system:executive-annual-report --json
autype render report.mdd \
  --style system:executive-annual-report \
  --output report.pdf \
  --json
```

System IDs use `system:<id>` and are immutable. Workspace styles use organization-owned UUIDs.
Create or copy a workspace style only when the user wants reusable customization. Prefer the
selected style over repeated local formatting.

## Use an existing reusable block

```bash
autype blocks list --search legal --json
autype blocks get BLOCK_ID --json
autype blocks directive BLOCK_ID --json
autype blocks directive BLOCK_ID --mode snapshot --block-version 3 --json
```

Insert the returned directive into the `.mdd` source; never invent a block ID. A reference defaults
to `version=latest` and receives future governed changes. A snapshot is an independent copy. Pin a
version only when the workflow requires it. Manage shared library blocks only when the user
explicitly asks.

## Import DOCX

Use Autype's DOCX importer rather than manually extracting OOXML. Review import warnings and inspect
the resulting source for headings, lists, tables, captions, references, headers, footers, page
sections, images, and fields. Unsupported charts may be imported as images. Always render and
compare the imported result visually before calling the conversion complete.

## Work with images and other media

Upload local media through Autype and use returned references. Do not invent storage paths. Preserve
aspect ratios unless intentional cropping is requested. Include alt text for meaningful images and
captions when they belong in a figure list.

## Use PDF and conversion tools

For merging, splitting, rotating, watermarking, protecting, compressing, extracting, OCR, or format
conversion, inspect the exact operation first:

```bash
autype api list --search pdf --json
autype api describe ToolsController_pdfMerge_v1 --json
```

For local files, inspect and call the documented multipart upload operation with `--file file=path`.
Pass returned file IDs to later operations through their documented JSON body. Use `--output` only
for binary response operations. Never overwrite source files by default.

## Work offline

When the CLI, network, or credentials are unavailable:

1. Produce a clean `.mdd` file.
2. Keep reusable styling in a separate style JSON file only when a new or changed style is needed.
3. Use syntax from the bundled reference.
4. State explicitly that server validation, readiness, rendering, and visual QA were not performed.
5. Provide the exact next CLI command without including secrets.
