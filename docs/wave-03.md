# Wave 03 — verified evidence

## Repository baseline
- PR #1 and #2 were already merged at the time of this wave. PR #2 was merged into the Wave 01 branch, not main. Wave 03 derives from that merged branch (9a6571e9220a70450ea79ded6e407a8a41bbde41).
- Previous head: 982e3fb537f34bb926d98ce20875e56ac06c6899. No matching Actions runs returned for pull_request, push or workflow_dispatch for either earlier PR. No CI runs initiated or merges performed in this wave.

## Executed regressions
- Exact retrieved Wave 02 engine: 1,600 package cases, 560 formula sets, 4 bundle modes, 4 invalid inputs, 2 search cases, 1 determinism case passed in JS runtime.
- Wave 03 engine: 100 distinct geometry signatures; 2,000 edited Office package cases, 12 French package cases, 3 arithmetic cases, 2 favorite persistence checks passed. After the print-width and ODF total corrections, the same suite passed with extra cached-total assertions. These are structural checks, not native app certification.
- Direct PDF: 1,015 variants, 1,525 total pages, header/trailer and xref offsets checked, default presentation page counts verified. French project brief rendered with Poppler: 1 page, accents extracted correctly and visual inspection passed.
- Native LibreOffice 25.2.3.2, exact generated samples matched by CRC32: XLSX monthly-budget de/forest (5603 bytes, 4b0d3e5d); ODS invoice-items en/ink (7916 bytes, 0e2811ea); DOCX business-letter de/ember (4575 bytes, 97121d23). Native headless PDF conversion succeeded, one page each after fixes. Text extracted and visual inspected.
- Calc UNO: XLSX B4 changed from 100 to 200 (C4=80): D4 20 -> 120, D8 86 -> 186. ODS B2 changed 7 -> 10 (C2=2): D2 14 -> 20, D6 124 -> 130. calculateAll() performed before/after. Both passed again after print fixes.
- Initial native export split both spreadsheets across two pages; ODS cached total printed as zero. Corrected cell matching for self-closing ODF cells, updated cached sum, narrowed columns and configured XLSX fit-to-page. Both final PDF samples show all columns on one page and correct totals.
- PDF outputs are static, non-fillable and use standard Latin-1-compatible fonts. No claim of PDF/A, accessibility, embedded Unicode font or PDF form support.

## Implementation scope and acceptance gaps
100 content-specific families with distinct parameterized geometry profiles using shared engines; not 100 bespoke art-directed page layouts. Five palettes, DE/EN for all families, FR for three pilot families. Gallery thumbnails and print preview approximate the Office rendering. Favorite IDs persist locally; editor values are session-only. Direct PDF generation is separate from native conversion and browser print. Local conversion needs LibreOffice installed.
Browser E2E script is implemented but NOT_RUN: repository clone in execution environment blocked by DNS, full project not available to local browser. Microsoft Office, Google Workspace and Apache OpenOffice imports and native template instantiation NOT_RUN. Google account files were not created. Complete schema conformance, full application rendering matrix, accessibility and GitHub Actions NOT_RUN. No unauthorized cost, remote deployment or merge.
