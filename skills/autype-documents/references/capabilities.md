# Autype CLI capability map

Use this map to choose the smallest relevant CLI command. For less familiar or advanced operations,
inspect only the matching API operation instead of loading every contract into context.

| Goal                           | CLI command or discovery                                    |
| ------------------------------ | ----------------------------------------------------------- |
| Check identity and permissions | `autype doctor --json`                                      |
| Organize work                  | `autype api list --search project --json`                   |
| Find reusable starting points  | `autype templates list/get/render`                          |
| Reuse document design          | `autype styles list/get`                                    |
| Reuse reusable blocks          | `autype blocks list/get/directive`                          |
| Manage editable documents      | `autype documents` or `autype api list --search document`   |
| Compose a long document        | local `.mdd` source plus optional `--data document.json`    |
| Check or export                | `autype validate/readiness/render/status/download`          |
| Fill repeatable data           | `autype api list --search record --json`                    |
| Render many records            | `autype api list --search bulk --json`                      |
| Use images                     | `autype api list --search image --json`                     |
| Manage tool files              | `autype api list --search file --json`                      |
| Process PDFs                   | `autype api list --search pdf --json`                       |
| Convert formats                | `autype api list --search convert --json`                   |
| Read incoming DOCX documents   | `autype api list --search import --json` or `--search lens` |
| Inspect asynchronous jobs      | `autype api list --search job --json`                       |
| Author content and design      | `autype syntax` and `autype resources list/show/validate`   |

## Selection rules

- Use persistent documents for sources that will be edited or reused; use temporary rendering for a
  one-off artifact.
- Compose long or iterative documents in a local `.mdd` file. Keep supplemental data in a separate
  JSON or YAML file passed with `--data`.
- Use records when one document is repeatedly filled; use bulk rendering when many rows must be
  exported.
- Upload files before passing returned file IDs to PDF, conversion, Lens, or import operations.
- Tool and render operations may be asynchronous. Poll the documented status operation, then use the
  returned download URL or download command. Never invent storage URLs.
- System styles and catalog templates are immutable reusable starting points. Create workspace
  resources only when the user asks for shared customization.
- Run `autype api describe OPERATION_ID --json` before an unfamiliar mutation. Similar operation
  names do not imply identical request fields.
- Keep document content in Extended Markdown. Document JSON is not part of the V2 agent-authoring
  workflow.

## Styling resources

Use `autype resources list --json` to discover available focused contracts. Read only the smallest
relevant resource or JSON pointer, for example:

```bash
autype resources show defaults --json
autype resources show page-style-entry --pointer /properties/margins --json
autype resources show page-region --pointer /properties/grid --json
autype resources show region-block --json
```

Validate a style locally before creating or updating a shared style:

```bash
autype resources validate style-definition @style-request.json --data-pointer /definition --json
```
