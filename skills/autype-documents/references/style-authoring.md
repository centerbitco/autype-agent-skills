# Reusable style authoring

Prefer an existing system or workspace style. Create a style only for a reusable shared design; use
local overrides only for a genuine one-document exception.

## Efficient default workflow

Start from [examples/style-definition.json](examples/style-definition.json), adapt it, and run
`resources validate style-definition` before inspecting any additional schema. If validation fails,
use the returned `schemaPath` to read only that exact leaf. Do not pre-read every page, object,
region, or block contract.

## Style definition shape

A style create/update request wraps a `definition`. The definition may contain document defaults,
regular default styles, and an optional visual page-design bundle inside `styles`:

```json
{
  "name": "Corporate Report",
  "definition": {
    "fontFamily": "Arial",
    "fontSize": 10.5,
    "color": "#1f2937",
    "document": { "type": "pdf", "size": "A4", "orientation": "portrait" },
    "styles": {
      "h1": { "fontSize": 26, "fontWeight": "bold", "color": "#145f46" },
      "schemaVersion": 2,
      "layoutUnit": "mm",
      "pages": [],
      "regions": []
    }
  }
}
```

The CLI exposes the outer contract as `style-definition` and the nested visual contract as
`style-bundle`. `schemaVersion`, `layoutUnit`, `pages`, and `regions` are required when using the
visual page-design bundle; omit all four when only ordinary element styles are needed.

A complete compact scaffold is available at
[examples/style-definition.json](examples/style-definition.json). Adapt it instead of discovering
the whole schema, then inspect only leaf fields that the requested design adds.

## Page design

- A page entry defines a `variant` such as `default`, `documentFirst`, `sectionFirst`, `odd`,
  `even`, or `blank`; page format/orientation, margins, background, columns, page objects, and
  referenced header/footer region IDs belong there.
- A region is a reusable header or footer with a box and row/column grid. Each cell can contain
  multiple typed blocks such as text, image, line, variable, field, QR code, shape, or spacer.
- Page objects are background/foreground shapes, lines, images, and text anchored to the page or
  content area. Use them for sidebars, bands, watermarks, and cover decoration.
- Use `documentFirst` for a cover exception. Use `odd`/`even` only when mirrored publication design
  is requested. Every referenced region ID must exist.
- Units in the visual bundle are millimetres. Keep objects inside the intended page geometry unless
  clipping/overlap is explicit and visually verified.

Do not request broad `/properties` or `/properties/styles` subtrees; they contain the complete
visual contract. Query only the relevant leaf from `page-style-entry`, `page-region`, or
`region-block`:

```bash
autype resources show defaults --json
# Read only a field that is still unclear:
autype resources show defaults --pointer /properties/styles/properties/h1 --json
autype resources show style-bundle --pointer /properties/pages --json
autype resources show page-style-entry --pointer /properties/margins --json
autype resources show page-region --pointer /properties/grid --json
autype resources show region-block --json
```

After writing a style create/update request, validate each authored contract locally without
mutating Autype:

```bash
autype resources validate style-definition @style-request.json --data-pointer /definition --json
```

For atomic updates to an existing visual design, inspect the focused `style-operations` resource
through `autype resources show style-operations --json` rather than reconstructing the whole bundle.

## Safe workflow

1. List styles, then get the selected style before applying it.
2. Copy a system style only when customization is required; system IDs are immutable.
3. Inspect the style create/update tool or API operation before submitting the wrapper.
4. Run local focused schema validation; fix every error before a remote mutation.
5. Create or update through the API only with user authority.
6. Render a representative document containing headings, body text, lists, tables, images, and
   multi-page content.
7. Inspect first, odd/even, section-first, blank, landscape, header, and footer variants that exist.
8. Fix the central style rather than repeating content-level overrides.
