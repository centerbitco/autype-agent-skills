# Document quality checks

Apply checks proportionally to the document. Complex page designs, imports, forms, and long
documents need more visual coverage than a one-page letter.

## Source and semantics

- The document starts with a logical title or H1 unless the selected design intentionally supplies
  it.
- Heading levels form a useful hierarchy; intentional skipped levels are warnings, not automatic
  blockers.
- Variables are defined or intentionally left for later filling.
- Internal references, citations, footnotes, captions, and reusable block IDs resolve.
- Task lists use supported checkbox syntax and render as checkboxes.
- Tables have meaningful headers and are not used solely for spacing.
- Layout containers are used for actual layout relationships, not routine spacing or keep-together.
- Global styles provide normal typography and spacing; local overrides are exceptional.
- Images have valid references, suitable resolution, and meaningful alternative text.

## Readiness

- Run validation before readiness.
- Treat readiness as a semantic source assessment.
- Resolve broken references, missing media, invalid fields, impossible page geometry, and
  unsupported output-profile combinations.
- Review warnings in context; do not weaken document intent merely to silence a non-critical
  warning.

## Visual review

Inspect every page for short documents. For long documents inspect at least the first page, final
page, every distinct page design or section, pages containing wide tables, charts, images, forms,
footnotes, references, and likely page breaks.

Check:

- no clipping, overlap, accidental blank or sparsely occupied trailing pages, widows, isolated
  captions, or short list/table continuations orphaned on the next page;
- readable font sizes and contrast;
- correct margins, page size, orientation, headers, footers, and page numbering;
- stable tables, charts, diagrams, QR codes, forms, and checkboxes;
- correct first/odd/even/section page behavior;
- consistent central style application;
- expected content in TOC and figure/table/code listings;
- usable DOCX structure when editable output is requested.

## Import comparison

For imported DOCX, compare the source and rendered Autype result for page settings, typography,
headings, lists, tables, images, captions, links, references, fields, headers, footers, section
breaks, and orientation. Document any unsupported source feature that was intentionally simplified
or converted to an image.

## Completion statement

State which checks actually ran and which did not. Separate source validation, readiness, render
completion, and visual inspection; none implies the others.
