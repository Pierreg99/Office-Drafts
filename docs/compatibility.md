# Compatibility and acceptance

| Gate | State |
|---|---|
| Binary template generation | CREATED |
| ZIP / XML / formula and relationship verifier | Implemented; see recorded execution separately |
| Word / Excel / PowerPoint rendering and template instantiation | NOT_RUN |
| Google Docs / Sheets / Slides import and native copies | NOT_RUN |
| LibreOffice Writer / Calc / Impress rendering | NOT_RUN |
| Apache OpenOffice rendering | NOT_RUN |
| Live formula recalculation | NOT_RUN |
| Accessibility and ODF/OOXML schema conformance | NOT_RUN |
| CI | Manual only; no automatic paid execution requested |

Office files are intentionally simple, macro-free drafts. A supported file extension does not prove complete interoperability. The budget has neutral numeric inputs rather than a fixed currency. No tax/legal compliance is implied. Template placeholders are bilingual. Test on current target applications before relying on them.

Manual acceptance: open each standard file and instantiate each template; check all visible text, layout and editability; test plan 100 / actual 80 -> variance 20; confirm totals; save/reopen; check Google conversion separately; record app and version.
