# Wave 04 evidence

Base PR #3 merged on main at 6548c2ce87db2084d6588ffc0ad270e794ebd70d, former head daf47266f43a13e728b80732fa50d35c3e4db3b7. No matching Actions runs returned for pull_request, push, workflow_dispatch. Branch feature/office-drafts-wave-04 derived from main. First attempted expansion failed due to stale 100-family assertions; fixed and reran. No merge or remote service charges initiated.

## Executed (JS runtime against retrieved source)
- Original historical suite: 1,600 package, 560 formula sets, 2,000 editor, 12 French and 1,015 PDF cases passed before expansion.
- Expanded suite: 3200 package cases, 1120 formula sets; 4000 edited package cases, 200 distinct geometry signatures; 2045 PDF variants, 3075 pages. 24 Spanish/Italian Office pilot cases checked separately; 12 French retained.
- Project state tests: persistence, restoration, paired block movement, invalid backups rejected atomically, removal, quota fallback and validated snapshot isolation. AcroForm: 815 generated variants with six widget annotations, xref and header/trailer checks. Not an interactive viewer test.
- Historical native LibreOffice evidence unchanged in docs/wave-03.md. No claim of new native suite execution. Local clone failed DNS again (git ls-remote). Browser E2E code expanded, NOT_RUN. GitHub Actions NOT_RUN. See compatibility matrix.

## Decisions and gaps
200 parameterized layouts are not bespoke professional page designs. Drag-and-drop reorders field/value pairs and spreadsheet rows, not freeform geometry or full Office WYSIWYG. Project local storage is per family/language; no cloud sync or multiple named versions. PDF forms use standard Latin-1 fonts, no embedded Unicode fonts; non-Latin text can be replaced with '?'. Google/Microsoft/OpenOffice native checks, actual browser interaction and PDF viewer fill/save/reopen remain NOT_RUN. Full schema compliance and accessible layout review not established. Spreadsheet comparison templates use simple additive totals; review suitability for alternatives. Studio remains offline by default.
