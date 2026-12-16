# Wave 02 / Evidence and gates

Base PR #1: 636edac21866d42603bb67479c66644ed61dd88e, open draft. No runs returned for pull_request, push or workflow_dispatch at that SHA. No automatic CI or merge initiated.

## Executed
The exact authored JavaScript engine was evaluated in the tool runtime against the 12 read-back seed archives. The suite exercised 1600 generated packages, 560 exact spreadsheet formula sets, 4 platform bundle modes, 4 rejected invalid selections, 2 search checks and deterministic generation. CRC and ZIP central-directory consistency, XML tag nesting (not full XML parsing/schema), expected package media types, internal OOXML relationship targets, absence of macro parts, localized field presence and palette were checked. Multiplication families omit meaningless totals for input columns; KPI family omits aggregate row. The same test suite is committed in tools/test-studio.mjs.

## Limits
Three common layout engines; 100 distinct field sets, not 100 unique visual layouts. Two color variants, not different page geometries. Browser previews are data-driven approximations. Native Office/Google/LibreOffice/OpenOffice rendering, actual recalculation, Google conversion, schema validation and accessibility are not established by structural checks. Browser interaction and standalone Node/Python execution are not claimed here. The studio is local HTTP, not hosted. Invoice/contract/benefit drafts require jurisdiction-specific review.

## Local LibreOffice spot checks
LibreOffice 25.2.3.2 headless PDF export: business-letter-de-plum.docx (1 page, expected text, visual inspection passed), pitch-deck-de-plum.odp (3 pages, expected text). Visual inspection of the initial ODP found unintended blue default shape fills and low contrast. Added explicit no-fill/no-stroke graphic style to generated ODP/OTP frames and re-executed the 1,600-package structural suite. The original seed remains unchanged. Final rendering acceptance is recorded separately from these structural results.

Final ODP sample: reconstructed exact generator output (7037 bytes, whole-file CRC32 8f90d7c6), exported with LibreOffice Impress to three PDF pages, rendered all pages to PNG and visually inspected. Blue fills are gone; text is visible with Plum palette. DOCX sample similarly rendered to one page and visually inspected. These are two concrete sample imports/renders, not all families or native template instantiation. Live formula recalculation, browser E2E, other office suites, original standalone verifier and CI remain NOT_RUN. Local GitHub clone was blocked by DNS; connector read-back and in-runtime engine tests were used instead.
