# Autype Extended Markdown Syntax

This document describes the extended Markdown syntax supported by Autype. Standard Markdown syntax remains fully functional - extended properties are optional.

## Reusable Style Presets

For CLI and agent usage, prefer sending Extended Markdown content together with `stylePresetId` instead of embedding a large `defaults` object each time. Inline `defaults` remain supported and override the referenced style preset when both are provided.

Agents should prefer editable semantic elements over generated screenshots:
- Use `:::chart` for bar, line, pie, doughnut, radar, polarArea, scatter, and bubble charts.
- Use supported diagram code blocks such as `mermaid`, `plantuml`, or `graphviz` for editable source-based diagrams.
- Use AI-generated images only for photographic, illustrative, logo, or visual cover content that cannot be represented as a chart, table, or diagram source.

## Variables And Built-In Date Values

Variables use `{{variableName}}` and are resolved from the document's `variables` object or from Autype's built-in system values during rendering.

Use built-in variables for generic document metadata instead of inventing custom empty variables:

| Variable | Meaning | Example Use |
|----------|---------|-------------|
| `{{date}}` | Current render date | Report status: `{{date}}` |
| `{{currentDate}}` | Current render date, alias for `date` | Generated on `{{currentDate}}` |
| `{{year}}` | Current render year | Strategy `{{year}}` |
| `{{currentYear}}` | Current render year, alias for `year` | Fiscal year `{{currentYear}}` |

Use custom variables only for user-, organization-, or document-specific data that must be provided later, for example `{{clientName}}`, `{{invoiceNumber}}`, or `{{companyName}}`. If an AI agent already knows a concrete value, it should add that value to the document `variables` object instead of leaving the placeholder empty.

## Table of Contents

- [Text Elements](#text-elements)
  - [Headings](#headings)
  - [Paragraphs](#paragraphs)
  - [Inline Formatting](#inline-formatting)
  - [Footnotes](#footnotes)
  - [Internal References](#internal-references)
- [Block Elements](#block-elements)
  - [Code Blocks](#code-blocks)
  - [Math Blocks](#math-blocks)
  - [Block Quotes](#block-quotes)
  - [Images](#images)
  - [Lists](#lists)
  - [Tables](#tables)
- [Special Elements](#special-elements)
  - [Page Sections](#page-sections)
  - [Semantic Layout](#semantic-layout)
  - [Fixed Canvas](#fixed-canvas)
  - [Page Breaks](#page-breaks)
  - [Table of Contents](#table-of-contents-1)
  - [List of Figures](#list-of-figures)
  - [Charts](#charts)
  - [QR Codes](#qr-codes)
  - [Variable References](#variable-references)
  - [Reusable Blocks](#reusable-blocks)
  - [Form Fields](#form-fields)

---

## Text Elements

### Headings

**Standard Markdown:**
```markdown
# Heading 1
## Heading 2
### Heading 3
```

**Extended HTML Syntax** (for styling properties):
```html
<h1 align="center">Centered Heading</h1>
<h2 align="center" color="#0066cc" fontSize="24">Styled Heading</h2>
<h3 fontFamily="Georgia" fontWeight="bold" spacing="10,20">Custom Font Heading</h3>
```

**Available Attributes:**
| Attribute | Values | Description |
|-----------|--------|-------------|
| `align` | `left`, `center`, `right`, `justify` | Text alignment |
| `color` | Hex color (e.g., `#ff0000`) | Text color |
| `fontSize` | Number (points) | Font size |
| `fontFamily` | Font name | Font family |
| `fontWeight` | `normal`, `bold` | Font weight |
| `fontStyle` | `normal`, `italic` | Font style |
| `letterSpacing` | `-5` to `20` | Character spacing in points |
| `textTransform` | `none`, `uppercase`, `lowercase`, `capitalize` | Visual case transformation |
| `indentLeft`, `indentRight` | `0` to `100` | Paragraph indents in points |
| `firstLineIndent` | `-50` to `100` | First-line indent in points |
| `hangingIndent` | `0` to `100` | Hanging indent in points |
| `backgroundColor` | Hex color | Paragraph background |
| `spacing` | `before,after` (e.g., `10,20`) | Spacing before/after in points |

---

### Paragraphs

**Standard Markdown:**
```markdown
This is a regular paragraph.
```

**Text2 Style** (secondary paragraph style):
```markdown
| This is a text2 paragraph.
| Multiple lines can use text2 style.
| Each line starts with pipe and space.
```

The `text2` style uses the styling defined in `defaults.styles.text2` (e.g., different font size, color, or spacing).

**Extended HTML Syntax** (for styling properties):
```html
<p align="justify">This paragraph is justified.</p>
<p align="center" color="#666666" fontSize="12">Styled paragraph text.</p>
<p fontFamily="Arial" spacing="5,10">Custom styled paragraph.</p>
```

**Available Attributes:** Same as headings.

---

### Inline Formatting

Standard Markdown inline formatting is fully supported:

```markdown
**bold text**
*italic text*
++underlined text++
`inline code`
[link text](https://example.com)
~~strikethrough~~
$E = mc^2$
==default highlight==
==custom highlight=={#fff59d}
<span color="#c62828">colored text</span>
```

Custom highlight colors accept hexadecimal `#RGB` or `#RRGGBB` values. The
color suffix belongs to the highlight and is not rendered as visible text.
Underline uses `++text++`. Inline math uses single dollar delimiters; use the
Math Block syntax below for display equations.

### Footnotes

For a one-off note, keep the text next to its reference with the compact
syntax `^[note text]`:

```markdown
The result was independently verified^[**Annual report**, page 42.].
```

Compact notes use the canonical reference-plus-definition form when
round-tripped. They are single-line but support inline formatting and links.

For a reusable or multiline note, insert a reference with `[^id]` and define
its content once on a separate line with `[^id]: content`. IDs start with a
letter and may contain letters, digits, `_`, and `-`. Definitions may appear
anywhere in the source; normalized output may place them after the document body.

```markdown
The result was independently verified[^review]. The same source may be used again[^review].

[^review]: **Independent review**, page 42.
```

Continue a longer note on lines indented with four spaces or a tab:

```markdown
[^review]: First line of the note.
    Second line with [supporting material](https://example.com).
```

Footnote numbers are assigned automatically by first appearance and are not
part of the stored ID. Define and reference footnotes only with the Extended Markdown syntax shown
above.

Footnotes are distinct from citations (`@[key]`) and internal references
(`[text](#anchor)`). Every named reference must have exactly one non-empty
definition. Compact and named footnotes cannot contain nested footnotes. Use
the named form when the same note is referenced more than once or needs
multiple lines.

**Line Breaks:**

Use `<br>` tags for line breaks within a paragraph:
```markdown
First line<br>Second line<br>Third line
```

---

### Internal References

Internal references allow you to create clickable links to headings, images, and charts within your document.

**Defining Anchors:**

Add an anchor to a heading using `{#anchor-id}` syntax:
```markdown
# Introduction {#intro}
## Methods {#methods}
### Data Analysis {#data-analysis}
```

Add an anchor to images, charts, and tables using the `anchor` attribute:
```markdown
![Diagram](image.png){anchor=fig-diagram caption="System Architecture"}

:::chart{type="bar" anchor="chart-sales" caption="Sales 2024"}

:::table{caption="Fee Schedule" anchor="tab-fees"}
```

**Referencing Anchors:**

There are three display modes for internal references:

| Syntax | Mode | Description | Example Output |
|--------|------|-------------|----------------|
| `[](#anchor)` | Auto | Shows numbered prefix + title | "Section 2.1 Introduction" |
| `[Text {num}](#anchor)` | Template | Replaces `{num}` with the number | "Table 1" or "See Figure 2" |
| `[Custom Text](#anchor)` | Custom | Shows your custom text as-is | "Custom Text" |

**Examples:**
```markdown
See [](#intro) for more details.
As shown in [Figure {num}](#fig-diagram), the architecture...
Refer to [Table {num}](#table-data) for the full dataset.
For sales data, refer to [the chart below](#chart-sales).
```

**Template Mode with `{num}`:**

The `{num}` placeholder is replaced with the element's number (e.g., "1", "2", "1.1"):
```markdown
[Figure {num}](#fig-1)        → "Figure 1"
[Table {num}](#table-data)    → "Table 1"
[See {num}](#fig-1)           → "See 1"
[Section {num}](#intro)       → "Section 1.1"
```

**Anchor ID Rules:**
- Must start with a letter (a-z, A-Z)
- Can contain letters, numbers, underscores, and hyphens
- Examples: `intro`, `fig-1`, `section_2`, `data-analysis`

**Validation:**
- Duplicate anchors will cause a validation error
- References to non-existent anchors will cause a validation error

---

## Block Elements

### Code Blocks

**Standard Markdown:**
````markdown
```python
def hello():
    print("Hello, World!")
```
````

**Extended Syntax** with `{attrs}` suffix:
````markdown
```python{renderAsImage=true width=500 align=center}
def hello():
    print("Hello, World!")
```
````

**Available Attributes:**
| Attribute | Values | Description |
|-----------|--------|-------------|
| `renderAsImage` | `true`, `false` | Render code as image |
| `backgroundColor` | CSS color | Background color |
| `width` | Number (pixels) | Width of rendered image |
| `align` | `left`, `center`, `right` | Alignment |
| `spacing` | `before,after` | Spacing before/after |

### Diagram Code Blocks

Autype renders supported diagram-language code blocks directly from their editable source. This avoids turning diagrams into opaque AI-generated images.

````markdown
```mermaid{renderAsImage=true width=600 align=center caption="System Architecture" anchor=fig-arch}
graph TD
    A[Client] --> B[API Gateway]
    B --> C[Service A]
    B --> D[Service B]
```
````

Supported diagram languages: `mermaid`, `plantuml`, `graphviz` (alias: `dot`), `c4plantuml`, `dbml`, `ditaa`, `erd`, `structurizr`, `tikz`, `vega`, `blockdiag`, `seqdiag`, `actdiag`, `nwdiag`, `packetdiag`, `umlet`, `wireviz`.

Attributes: same as code blocks (`renderAsImage`, `width`, `align`, `caption`, `anchor`, `backgroundColor`, `spacing`). Diagrams default to `renderAsImage=true`; set `renderAsImage=false` to show raw source code.

---

### Math Blocks

**Standard Markdown:**
```markdown
$$
E = mc^2
$$
```

**Extended Syntax** with `{attrs}` suffix:
```markdown
$${align=center renderAsImage=true spacing=10,20}
\int_{0}^{\infty} e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$
```

**Available Attributes:**
| Attribute | Values | Description |
|-----------|--------|-------------|
| `align` | `left`, `center`, `right` | Alignment |
| `renderAsImage` | `true`, `false` | Render as image for PDF |
| `spacing` | `before,after` | Spacing before/after |

---

### Block Quotes

**Standard Markdown:**
```markdown
> This is a block quote.
> It can span multiple lines.
```

**With Nested Content:**
```markdown
> **Important Note**
>
> This block quote contains paragraphs, lists, and other block elements.
>
> - Item one
> - Item two
```

**Extended Syntax** with `{attrs}` on the first line:
```markdown
> {backgroundColor="#f0f7ff" borderColor="#3b82f6" borderWidth=3 borderLeft=true indentLeft=8}
> This is a styled block quote with custom appearance.
```

**Available Attributes:**
| Attribute | Values | Description |
|-----------|--------|-------------|
| `fontFamily` | String | Font family |
| `fontSize` | Number | Font size in pt |
| `fontWeight` | `normal`, `bold` | Font weight |
| `fontStyle` | `normal`, `italic` | Font style |
| `color` | Hex color | Text color |
| `align` | `left`, `center`, `right`, `justify` | Text alignment |
| `backgroundColor` | Hex color | Background color |
| `borderColor` | Hex color | Border color |
| `borderWidth` | Number | Border width in pt |
| `borderRadius` | Number | Border radius in pt |
| `borderTop` | `true`, `false` | Show top border |
| `borderBottom` | `true`, `false` | Show bottom border |
| `borderLeft` | `true`, `false` | Show left border (default: true) |
| `borderRight` | `true`, `false` | Show right border |
| `indentLeft` | Number | Left indent in mm |
| `indentRight` | Number | Right indent in mm |

---

### Images

**Standard Markdown:**
```markdown
![Alt text](image.png)
![Alt text](image.png "Title")
```

**Extended Syntax** with `{attrs}` suffix:
```markdown
![Company Logo](logo.png){width=200 height=100 align=center}
![Photo](photo.jpg){width=400 align=right spacing=10,20}
![Cropped Photo](photo.jpg){width=600 height=300 fit=cover focalPoint="65,35" opacity=0.9}
![Detail](photo.jpg){crop="10,5,70,80"}
```

**AI-generated image placeholder (interactive Autype document agent only):**
The interactive document agent may use the temporary `autype-ai-image` source while it generates and stores an image. The placeholder is an intermediate agent instruction, not a valid final source for direct remote rendering.

```markdown
![#PROMPT: Hero photo: Warm professional photo of a healthy fast-casual bowl on a wooden table, natural daylight, premium brand look](autype-ai-image){width=700 align=center}
```

Before strict rendering, it must have been replaced with `/image/{assetId}`. CLI clients must use the documented image upload operation (discover it with `autype api list --search image --json`) and use its returned reference path (or use a known protected `/image/{assetId}`). Strict readiness and rendering reject unresolved placeholders instead of silently omitting them.

Do not invent local image filenames such as `hero.jpg` or `logo.png` unless the file is an existing uploaded or workspace asset with a known usable source path.

**Figure Captions:**
For legacy compatibility, the alt text is also used as the visible figure
caption unless `caption` is supplied. Keep accessible text without a visible
caption (for example, a logo on a cover) with `caption=false`:
```markdown
![Sales Dashboard 2024](dashboard.png){width=600 align=center}
![Autype logo](logo.png){width=160 align=center caption=false}
```
This will render as: *Figure 1: Sales Dashboard 2024*

You can give the visible caption different wording while preserving detailed
alternative text:
```markdown
![Bar chart with four quarterly groups](chart.png){width=400 caption="Revenue by Quarter"}
```

**Available Attributes:**
| Attribute | Values | Description |
|-----------|--------|-------------|
| `width` | Number (pixels) | Image width |
| `height` | Number (pixels) | Image height |
| `align` | `left`, `center`, `right` | Alignment |
| `fit` | `contain`, `cover`, `fill` | How the image fits explicit dimensions |
| `crop` | `x,y,width,height` percentages | Source crop rectangle |
| `focalPoint` | `x,y` percentages | Focal point used by `cover` |
| `opacity` | `0` to `1` | Image opacity |
| `caption` | String or `false` | Override the visible caption, or suppress it while retaining alt text |
| `spacing` | `before,after` | Spacing before/after |

---

### Lists

**Unordered Lists:**
```markdown
- Item 1
- Item 2
  - Nested item
  - Another nested item
- Item 3
```

**Ordered Lists:**
```markdown
1. First item
2. Second item
3. Third item
```

**Task Lists / Checkboxes:**
```markdown
- [x] Completed item
- [ ] Open item
- [X] Uppercase `X` is also accepted
1. [ ] Numbered task items are supported too
```

Task markers are semantic list-item state, not visible `[x]` text. They remain
editable in the rich-text editor and render as checked or unchecked boxes in
HTML, DOCX, and PDF exports. Use a space for an open item and `x` or `X` for a
completed item.

For list-level spacing or pagination, wrap the normal editable list:

```markdown
---list{spacingBefore=6 spacingAfter=8 keepTogether=true}---
- First item
- Second item
---/list---
```

The wrapper accepts `spacingBefore`, `spacingAfter`, `keepTogether`,
`keepWithNext`, `pageBreakBefore`, and `widowControl`. These attributes apply
to the editable list itself; a single-column layout is not required merely to
control list spacing or pagination.

---

### Tables

**Standard Markdown:**
```markdown
| Header 1 | Header 2 | Header 3 |
|----------|----------|----------|
| Cell 1   | Cell 2   | Cell 3   |
| Cell 4   | Cell 5   | Cell 6   |
```

**Extended Directive Syntax** (for styling, captions, alignment, column widths, and images):
```markdown
:::table{caption="Sales Data" align=center columnWidths="4,1fr,1fr" headerBg="#f0f0f0" rowAltBg="#fafafa"}
| Product | Q1 | Q2 |
| :------ | -: | -: |
| Widget  | 100| 150|
| Gadget  | 200| 250|
:::
```

Column text alignment follows standard Markdown separator colons:
`| :--- |` for left, `| :---: |` for center, and `| ---: |` for right.
Table block alignment uses the directive attribute `align=left|center|right`.

**Available Attributes:**
| Attribute | Values | Description |
|-----------|--------|-------------|
| `caption` | String | Table caption text |
| `anchor` | String | Anchor ID for cross-references |
| `align` | `left`, `center`, `right` | Horizontal alignment of the table block |
| `invisible` | `true`, `false` | Hide all borders and backgrounds (fully transparent table) |
| `hideHeaders` | `true`, `false` | Hide the header row |
| `columnWidths` | Comma-separated widths | Fixed cm (`4`), percent (`30%`), flexible (`1fr`), or `auto` |
| `headerBg` | CSS color | Header background color |
| `headerColor` | CSS color | Header text color |
| `headerFontSize` | Number | Header font size (pt) |
| `headerFontWeight` | `normal`, `bold` | Header font weight |
| `headerFontStyle` | `normal`, `italic` | Header font style |
| `headerAlign` | `left`, `center`, `right` | Header text alignment |
| `rowBg` | CSS color | Row background color |
| `rowAltBg` | CSS color | Alternating row background |
| `rowColor` | CSS color | Row text color |
| `rowFontSize` | Number | Row font size (pt) |
| `rowFontWeight` | `normal`, `bold` | Row font weight |
| `rowFontStyle` | `normal`, `italic` | Row font style |
| `rowAlign` | `left`, `center`, `right` | Row text alignment |
| `borderWidth` | Number | Border width (pt) |
| `borderColor` | CSS color | Border color |
| `borderStyle` | `solid`, `dashed`, `dotted` | Border style |
| `cellPadding` | Number | Cell padding (pt) |
| `spacingBefore` | Number | Space before the table (pt) while preserving keep-with-next chains |
| `spacingAfter` | Number | Space after the table (pt) |
| `keepTogether` | `true`, `false` | Prefer keeping the table on one page when it fits |
| `keepWithNext` | `true`, `false` | Keep the table with the following block |
| `pageBreakBefore` | `true`, `false` | Start the table on a new page |
| `widowControl` | `true`, `false` | Enable or disable widow/orphan protection |

**Example with full styling:**
```markdown
:::table{invisible=true cellPadding=12}
| Logo | Company |
|------|---------|
| ![logo](a.png){width=50} | Company A |
:::
```

**Images in Table Cells:**
```markdown
| Name | Logo |
|------|------|
| Company A | ![alt](image.png){width=100 height=50} |
```

---

## Special Elements

### Page Sections

Page sections allow positioning content at specific locations on a page.

**Syntax:**
```markdown
---page{align=center}---

# Centered Content

This content is vertically centered on the page.

---/page---
```

**With startY position:**
```markdown
---page{align=top startY=100}---

Content starting at 100 points from top.

---/page---
```

**Available Attributes:**
| Attribute | Values | Description |
|-----------|--------|-------------|
| `align` | `top`, `center`, `bottom` | Vertical alignment |
| `orientation` | `portrait`, `landscape` | Page orientation |
| `startY` | Number | Absolute Y position from top |
| `backgroundColor` | Hex color | Page background color |
| `backgroundImage` | Asset or HTTP(S) source | Full-page background image |
| `backgroundFit` | `contain`, `cover`, `fill` | Background image fit |
| `backgroundPositionX`, `backgroundPositionY` | `0` to `100` | Background focal position |
| `backgroundOpacity` | `0` to `1` | Background image opacity |
| `margins` | `top,right,bottom,left` | Local page margins in cm |
| `showHeader`, `showFooter` | `true`, `false` | Override header/footer visibility |
| `pageStyleId` | Style ID | Select a reusable document page style |
| `pageStart` | `auto`, `next`, `odd`, `even` | Control the physical page on which the section starts |
| `restartPageNumber` | Positive integer | Restart visible page numbering |
| `pageNumberFormat` | `decimal`, `lowerRoman`, `upperRoman`, `lowerAlpha`, `upperAlpha` | Visible number format |

Example cover page:

```markdown
---page{orientation=portrait align=bottom backgroundImage="/image/asset-id" backgroundFit=cover backgroundPositionX=50 backgroundPositionY=40 margins="2,2,2,2" showHeader=false showFooter=false}---
# Annual Report
Prepared for {{clientName}}
---/page---
```

**Flow section with a reusable page style:**

```markdown
---flow{id="appendix" pageStyleId="appendix" pageStart=odd restartPageNumber=1 pageNumberFormat=upperRoman}---
# Appendix

This editable flow starts on an odd page and uses the `appendix` master.
---/flow---
```

The same page assignment attributes work on `---columns{...}---`. Autype preserves these
Extended Markdown values through storage, editing, and rendering. Master-page definitions remain in
reusable styling JSON under `defaults.styles.pages` and `defaults.styles.regions`; inspect a
focused style resource only when creating or changing that design.

> **Page boundary rule:** A `---page{...}--- … ---/page---` section is already a
> dedicated page and supplies its own page boundaries. Do not place `---` or
> `---pagebreak---` immediately before or after it; that redundant break creates
> an empty page and is rejected by strict validation.

---

### Spacer

Adds vertical spacing between elements:

```markdown
---spacer---
---spacer{height=2}---
---spacer{height="50px"}---
```

**Height Values:**
- **Number**: Interpreted as lines (e.g., `height=2` = 2 lines)
- **String with px**: Interpreted as pixels (e.g., `height="50px"`)

Default height is 1 line if not specified.

---

### Page Breaks

**Simple Page Break:**
```markdown
---
```

**Page Break with Orientation:**
```markdown
---pagebreak{orientation="landscape"}---
---pagebreak{orientation="portrait"}---
```

---

### Table of Contents

Generates an automatic table of contents from document headings.

**Basic Syntax:**
```markdown
::toc
```

**With Options:**
```markdown
::toc{title="Table of Contents" maxLevel=3 hyperlink=true}
```

**Available Attributes:**
| Attribute | Values | Description |
|-----------|--------|-------------|
| `title` | String | Optional title displayed above TOC |
| `maxLevel` | 1-6 | Maximum heading level to include (default: 3) |
| `hyperlink` | `true`, `false` | Make entries clickable (default: true) |

**Note:** Editable office documents may prompt you to refresh generated
directories and page numbers when opened.

---

### List of Figures

Generates an automatic list of figures from images and charts with captions.

**Basic Syntax:**
```markdown
::listOfFigures
```

**With Options:**
```markdown
::listOfFigures{title="List of Figures"}
::listOfFigures{title="Abbildungsverzeichnis" tabStyle=hyphen}
```

**Short Alias:**
```markdown
::lof{title="Figures"}
```

**Available Attributes:**
| Attribute | Values | Description |
|-----------|--------|-------------|
| `title` | String | Optional title displayed above the list |
| `tabStyle` | `dot`, `hyphen`, `underscore`, `none` | Tab leader style between caption and page number (default: `dot`) |

**Note:** Figures are automatically numbered based on images and charts that have captions. Images use their alt text as caption, charts use the `caption` attribute. The figure prefix (e.g., "Figure", "Abb.") can be configured in the document defaults under `defaults.styles.figureCaption.prefix`.

---

### List of Tables

Generates an automatic list of all tables with captions in the document.

**Basic Usage:**
```markdown
::listOfTables
```

**With Options:**
```markdown
::listOfTables{title="List of Tables"}
::listOfTables{title="Tabellenverzeichnis" tabStyle=hyphen}
```

**Short Alias:**
```markdown
::lot{title="Tables"}
```

**Available Attributes:**
| Attribute | Values | Description |
|-----------|--------|-------------|
| `title` | String | Optional title displayed above the list |
| `tabStyle` | `dot`, `hyphen`, `underscore`, `none` | Tab leader style between caption and page number (default: `dot`) |

**Note:** Tables are automatically numbered based on tables that have the `caption` attribute. The table prefix (e.g., "Table", "Tabelle") can be configured in the document defaults under `defaults.styles.tableCaption.prefix`.

---

### Charts

Charts use directive syntax with data definitions:

Use this for data visualizations instead of generating chart screenshots as images. Built-in charts remain editable in the RichText editor and can be included automatically in `::listOfFigures`.

```markdown
:::chart{type="bar" width=600 height=400 title="Monthly Sales"}
labels: Jan, Feb, Mar, Apr
dataset: Sales | 100, 150, 200, 175 | #4285f4
dataset: Costs | 80, 90, 110, 100 | #ea4335
:::
```

**Chart Types:** `bar`, `line`, `pie`, `doughnut`, `radar`, `polarArea`, `scatter`, `bubble`

**Scatter Chart Example:**
```markdown
:::chart{type="scatter" title="Correlation Analysis"}
dataset: Group A | (10,20), (15,25), (20,30), (25,28) | #3b82f6
dataset: Group B | (12,15), (18,22), (22,18), (28,25) | #ef4444
:::
```

Alternative syntax with `series:` and `point:`:
```markdown
:::chart{type="scatter" title="Data Points"}
series: Measurements | #3b82f6
point: 10, 20
point: 15, 25
point: 20, 30
series: Predictions | #ef4444
point: 12, 22
point: 18, 28
:::
```

**Bubble Chart Example:**
```markdown
:::chart{type="bubble" title="Market Analysis"}
dataset: Products | (10,20,15), (25,30,25), (15,15,10) | #3b82f6
:::
```

The third value in bubble charts represents the radius (size) of the bubble.

**Figure Captions:**
Charts can have captions for auto-numbering in the List of Figures:
```markdown
:::chart{type="bar" caption="Quarterly Revenue 2024"}
labels: Q1, Q2, Q3, Q4
dataset: Revenue | 150000, 180000, 220000, 195000 | #3b82f6
:::
```
This will render with: *Figure 1: Quarterly Revenue 2024*

**Available Attributes:**
| Attribute | Values | Description |
|-----------|--------|-------------|
| `type` | Chart type | Type of chart |
| `width` | Number | Chart width |
| `height` | Number | Chart height |
| `title` | String | Chart title (displayed on chart) |
| `caption` | String | Figure caption (for auto-numbering) |
| `align` | `left`, `center`, `right` | Alignment |
| `showLegend` | `true`, `false` | Show legend |
| `showGrid` | `true`, `false` | Show grid lines |

---

### QR Codes

**URL QR Code:**
```markdown
:::qrcode{type="url" size=150 align=center}
https://example.com
:::
```

**WiFi QR Code:**
```markdown
:::qrcode{type="wifi" size=200}
ssid: MyNetwork
password: secret123
encryption: WPA
:::
```

**vCard QR Code:**
```markdown
:::qrcode{type="vcard" size=180}
name: John Doe
email: john@example.com
phone: +1234567890
organization: Acme Inc
:::
```

**Text QR Code:**
```markdown
:::qrcode{type="text" size=180 caption="Scan for details"}
Any text payload
:::
```

**Available Attributes:**
| Attribute | Values | Description |
|-----------|--------|-------------|
| `type` | `url`, `wifi`, `vcard`, `text` | QR code type |
| `size` | Number | Size in pixels |
| `errorCorrection` | `L`, `M`, `Q`, `H` | Error correction level |
| `align` | `left`, `center`, `right` | Alignment |
| `caption` | String | Optional caption below the QR code |

---

### Multi-Column Layout

Use the `---columns{...}---` section syntax to create multi-column layouts (similar to LaTeX two-column paper style):

**Two-Column Layout:**
```markdown
---columns{count=2}---

This content will flow across two columns. When the first column is full,
text automatically continues in the second column.

## Section Title

Headings, paragraphs, lists, images, and other elements all work inside columns.

- Item 1
- Item 2
- Item 3

---/columns---
```

**With Separator Line and Custom Spacing:**
```markdown
---columns{count=2 space=1.5 separate=true}---

Left column content here...

Right column content here...

---/columns---
```

**Three-Column Layout:**
```markdown
---columns{count=3 space=0.8}---

Content flows across three columns automatically.

---/columns---
```

**Available Attributes:**
| Attribute | Values | Description |
|-----------|--------|-------------|
| `count` | `1`-`4` | Number of columns (default: 2) |
| `space` | Number (cm) | Space between columns (default: 1.27 cm) |
| `separate` | `true`, `false` | Show separator line between columns |

> **Note:** Columns apply to an entire section. Content flows automatically from one column to the next.

---

### Semantic Layout

Use semantic layout when content must remain individually editable but needs
explicit side-by-side placement. Unlike flowing columns, each layout column has
its own content. The structure remains editable and stable across supported
document outputs.

Do not wrap ordinary one-column content in a layout merely to add spacing or
pagination. Put `spacingBefore`, `spacingAfter`, `keepTogether`, and
`keepWithNext` on the actual heading, paragraph, list, table, or other element.
Document typography, colors, and normal rhythm should come from the global
style preset; local properties are reserved for deliberate exceptions such as
an image/text split, a KPI row, or a designed cover panel.

```markdown
---layout{gap=12 backgroundColor="#f8fafc" padding="8,8,8,8" keepTogether=true}---
---column{width="1fr" verticalAlign=top}---
## Summary
Editable content in the left column.
---/column---
---column{width="2fr" verticalAlign=center backgroundColor="#ffffff"}---
![Product](product.png){width=360 align=center}
---/column---
---/layout---
```

Layout attributes: `gap`, `backgroundColor`, `borderWidth`, `borderColor`,
`borderStyle`, `padding`, `spacingBefore`, `spacingAfter`, and the common
pagination attributes. Column attributes: `width` (fixed centimeters as a
number, `%`, `fr`, or `auto`),
`verticalAlign`, `backgroundColor`, border attributes, and `padding`.

---

### Fixed Canvas

Use canvas only for deliberately fixed visual compositions such as title
pages, certificates, flyers, or decorative callouts. Coordinates and sizes are
percentages of the canvas. Canvas items are not individually editable in
exported office documents. Do not place form fields in a canvas; use semantic layout when
content or AcroForm controls must remain editable.

```markdown
---canvas{height=100 backgroundColor="#0f172a" pageBreakBefore=true}---
::canvasShape{x=0 y=0 width=100 height=100 shape=rectangle fillColor="#0f172a"}
::canvasImage{x=8 y=8 width=24 height=16 src="/image/logo-id" fit=contain zIndex=2}
::canvasText{x=10 y=38 width=80 height=20 text="Annual Report" fontSize=34 fontWeight=bold color="#ffffff" align=center zIndex=3}
::canvasText{x=20 y=62 width=60 height=10 text="{{companyName}}" fontSize=16 color="#cbd5e1" align=center zIndex=3}
---/canvas---
```

All canvas items require `x`, `y`, `width`, and `height` as percentages of the
canvas (`x`/`y`: `0` to `100`, `width`/`height`: `0.1` to `100`). Content
outside the canvas is clipped, which permits deliberate bleed at an edge.
Optional common attributes are `id`, `rotation`, `opacity`, and `zIndex`.
Supported item directives:

- `canvasText`: `text`, font properties, colors, alignment, vertical alignment, padding.
- `canvasImage`: `src`, `fit`, `focalPoint`, `alt`.
- `canvasShape`: `shape` (`rectangle`, `ellipse`, `line`), fill, border, and radius.

---

### Pagination Attributes

Block elements with extended attributes support:

| Attribute | Description |
|-----------|-------------|
| `keepTogether` | Avoid splitting the block across pages |
| `keepWithNext` | Keep the block with the following block |
| `pageBreakBefore` | Start the block on a new page |
| `widowControl` | Enable or disable widow/orphan protection |

Pagination behavior can vary by output format and element type. Inspect the
rendered result for critical page breaks and grouped content.

---

### Variable References

Variables can be referenced inline or as standalone blocks:

**Inline:**
```markdown
Dear {{customer.name}}, your order #{{order.id}} is ready.
```

**Standalone:**
```markdown
{{document.date}}
```

### Abbreviations

Reference a defined abbreviation with single tildes. The key must begin with a
letter, is case-sensitive, and may then contain letters or digits. Definitions
are passed separately in the document `abbreviations` map.

```markdown
The ~API~ is governed by the ~GDPR~ policy.
::listOfAbbreviations{title="Abbreviations" sortOrder=alphabetical}
```

`sortOrder` is `alphabetical` (default) or `document`. `::loa{...}` is the
short alias. Single-tildes are distinct from `~~strikethrough~~`.

### Citations and Bibliography

Reference CSL-JSON entries passed separately in `citations` with `@[citeKey]`.
Locators and author controls are part of the inline syntax:

```markdown
Prior work supports this result @[smith2026, pp. 42-45].
Smith @[-smith2026, ch. 3] provides the method.
@[smith2026!] describes the method in narrative form.
@[smith2026, p. 42, note="translated by the author"]

::bibliography{title="References"}
```

Supported locators are `p.`/`page`, `pp.`/`pages`, `ch.`/`chapter`,
`sec.`/`section`, and `vol.`/`volume`. Prefix the key with `-` to suppress the
author or suffix it with `!` for author-only display. Bibliography aliases are
`::bib` and `::references`. The bibliography includes cited entries and uses
the citation style configured in document defaults.

### Reusable Blocks

Reference an existing organization block by its exact ID. Autype resolves
the referenced version; agents should not invent IDs or create blocks unless the
user explicitly asks to manage the block library.

```markdown
::block{id="550e8400-e29b-41d4-a716-446655440000" version=latest mode=reference locked=true}
```

### Form Fields

Form fields are printable document elements and become interactive AcroForm
widgets in PDF exports. DOCX and ODT exports contain a printable visual
representation. They may be bound to a document variable. Supported types are
`text`, `number`, `multiline`, `date`, `checkbox`, `select`, `signature`, and
`initials`.

```markdown
::field{name="customerName" type=text label="Customer name" variable="customerName" required=true width=100}
::field{name="invoiceTotal" type=number label="Invoice total" value=149.9}
::field{name="notes" type=multiline label="Notes" value="First line\nSecond line\nThird line" height=80}
::field{name="approval" type=checkbox options="I approve"}
::field{name="interests" type=checkbox options="Product updates|Events|Research" selectionMode=multiple selected="Events|Research"}
::field{name="contactMethod" type=checkbox options="Email|Phone|Post" selectionMode=single selected="Email"}
::field{name="department" type=select label="Department" options="Sales|Finance|Legal"}
::field{name="signature" type=signature label="Signature" required=true signerRole="customer-signer" width=60 height=72}
::field{name="initials" type=initials label="Initials" required=true signerRole="customer-signer" width=30 height=40}
```

| Attribute | Description |
|-----------|-------------|
| `name` | Stable field identifier (required) |
| `type` | Field type (required) |
| `label` | Visible label |
| `placeholder` | Hint shown in an empty non-checkbox field |
| `variable` | Optional document variable used as the field value |
| `value` | Optional fixed value |
| `options` | `|`-separated values for `select` and `checkbox`; checkbox values are their visible labels |
| `selectionMode` | Checkbox behavior: `multiple` (default) or `single` |
| `selected` | `|`-separated initially selected checkbox values; single mode accepts at most one |
| `required` | Marks the field as required |
| `readOnly` | Marks the field as read-only |
| `width` | Width as percentage of available content width (`10`-`100`) |
| `height` | Minimum field height in points (`16`-`300`) |
| `spacingBefore` | Optional spacing before the field in points |
| `spacingAfter` | Optional spacing after the field in points |
| `borderMode` | Local override: `outline`, `underline`, or `none` |
| `borderLineStyle` | Local override: `solid`, `dashed`, or `dotted` |
| `borderWidth` / `borderColor` | Local border width and color |
| `backgroundColor` / `textColor` | Local field colors |
| `inset` / `borderRadius` | Inner padding and visual corner radius |
| `showHints` | Show or hide editor field metadata |
| `fontSize` | Input text size in points |
| `showContainerBorder` | Show or hide the editor block container |
| `checkboxBorderMode` | Independent checkbox border mode |
| `checkboxShape` | `square` or `circle` |
| `styleWidth` / `styleHeight` | Optional style-level dimensions; direct `width` / `height` take precedence |

For checkbox fields, `options` contains both the visible labels and their
submitted values. Do not use `placeholder` as checkbox copy. A single checkbox
may have one option; groups may use `selectionMode=multiple` or
`selectionMode=single`.

Global defaults use `defaults.styles.formField` with the same style properties.
The optional global `width` (`10`-`100` percent) and `height` (`0`-`300`
points, where `0` keeps the field-type-specific automatic height) provide
document-wide dimensions. Direct field `width` and `height` values are local
overrides.
Global spacing uses `defaults.spacing.before.formField` and
`defaults.spacing.after.formField`. Local directive values override these
defaults.

Multiline fixed values use `\n` inside the quoted `value`. The parser converts
these escapes to real line breaks in AST, JSON, Rich Text, HTML, DOCX, and PDF
output; serializing back to Markdown escapes them exactly once.

Form fields can be used as the sole content of a table cell. Select and checkbox
options in table cells use commas so the Markdown table delimiter stays
unambiguous:

```markdown
:::table{columnWidths="1fr,2fr"}
| Label | Value |
| --- | --- |
| Customer | ::field{name="customer" type=text} |
| Department | ::field{name="department" type=select options="Sales,Legal"} |
| Approval | ::field{name="approval" type=checkbox options="Approved"} |
:::
```

`signature` and `initials` create PDF form widgets. They do not apply a
cryptographic signature, qualified electronic signature, or PAdES seal.
`signerRole` may be set only on these two field types. A Workspace signature
process uses it together with `required=true` to bind the field to one process
role and makes the filled field read-only in the final PDF.

---

### Built-in Variables (Header/Footer)

These variables are automatically available in headers and footers:

| Variable | Description | Example Output |
|----------|-------------|----------------|
| `{{pageNumber}}` | Current page number | `1` |
| `{{totalPages}}` | Total page count | `99` |
| `{{date}}` | Current date (DD.MM.YYYY) | `02.02.2026` |

**Date Variable with Format:**

The date variable supports custom formatting, date manipulation, and timezone offsets:

```
{{date}}                          → 02.02.2026 (default format)
{{date/FORMAT}}                   → Custom format
{{date/FORMAT/OFFSET}}            → With date manipulation
{{date/FORMAT/OFFSET/TIMEZONE}}   → With timezone offset
```

**Format Tokens:**

| Token | Description | Example |
|-------|-------------|---------|
| `YYYY` | 4-digit year | 2026 |
| `YY` | 2-digit year | 26 |
| `MMMM` | Full month name | February |
| `MMM` | Short month name | Feb |
| `MM` | 2-digit month | 02 |
| `M` | 1-2 digit month | 2 |
| `dddd` | Full weekday | Sunday |
| `ddd` | Short weekday | Sun |
| `DD` | 2-digit day | 02 |
| `D` | 1-2 digit day | 2 |
| `HH` | 24-hour hour | 14 |
| `mm` | Minutes | 35 |

**Format Presets:**

| Preset | Equivalent Format | Example |
|--------|-------------------|---------|
| `iso` | `YYYY-MM-DD` | 2026-02-02 |
| `time` | `HH:mm` | 14:35 |
| `datetime` | `DD.MM.YYYY HH:mm` | 02.02.2026 14:35 |
| `long` | `D. MMMM YYYY` | 2. February 2026 |
| `monthYear` | `MMMM YYYY` | February 2026 |

**Date Offset (Manipulation):**

| Offset | Description |
|--------|-------------|
| `+1d` | Tomorrow |
| `-7d` | 7 days ago |
| `+1m` | Next month |
| `-1y` | Last year |
| `+2h` | 2 hours from now |
| `+30min` | 30 minutes from now |

**Timezone Offset:**

Format: `+HH:mm` or `-HH:mm` (offset from UTC)

**Examples:**

```markdown
{{date/DD.MM.YYYY}}              → 02.02.2026
{{date/YYYY-MM-DD}}              → 2026-02-02
{{date/D. MMMM YYYY}}            → 2. February 2026
{{date/iso}}                     → 2026-02-02
{{date/DD.MM.YYYY/+1d}}          → Tomorrow's date
{{date/MMMM YYYY/-1y}}           → February 2025
{{date/HH:mm//+01:00}}           → Time in CET
{{date/datetime/+7d/+02:00}}     → Next week, CEST
```

---

## Syntax Summary

| Element | Standard Syntax | Extended Syntax |
|---------|-----------------|-----------------|
| Heading | `# Text` | `<h1 align="center">Text</h1>` |
| Paragraph | `Text` | `<p align="justify">Text</p>` |
| Text2 | `\| Text` | Secondary paragraph style |
| Underline | - | `++text++` |
| Footnote | - | `[^id]` plus `[^id]: content` |
| Citation | - | `@[key, p. 42]` |
| Abbreviation | - | `~API~` |
| Code Block | ` ```lang ` | ` ```lang{attrs} ` |
| Math Block | `$$...$$` | `$${attrs}...$$` |
| Image | `![alt](src)` | `![alt](src){attrs}` |
| Page Section | - | `---page{attrs}---...---/page---` |
| Page Break | `---` | `---pagebreak{orientation="..."}---` |
| TOC | - | `::toc{attrs}` |
| List of Figures | - | `::listOfFigures{attrs}` or `::lof{attrs}` |
| List of Abbreviations | - | `::listOfAbbreviations{attrs}` or `::loa{attrs}` |
| Bibliography | - | `::bibliography{attrs}` or `::bib{attrs}` |
| Chart | - | `:::chart{attrs}...:::` |
| QR Code | - | `:::qrcode{attrs}...:::` |
| Columns | - | `---columns{count=2}---...---/columns---` |
| Semantic Layout | - | `---layout{attrs}---...---/layout---` |
| Fixed Canvas | - | `---canvas{attrs}---...---/canvas---` |
| Extended List | `- Item` | `---list{attrs}---...---/list---` |
| Form Field | - | `::field{name="..." type=text}` |

---

## Backward Compatibility

All standard Markdown syntax works without any extended attributes. Extended properties are purely optional and only needed when you want to customize styling or behavior beyond the defaults.
