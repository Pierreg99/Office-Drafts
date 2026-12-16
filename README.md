# Office-Drafts

![Office Drafts](assets/banner.svg)

**DE:** Makrofreie, bearbeitbare Office-Vorlagen. **EN:** Macro-free editable office templates.

[![Dokumente](https://img.shields.io/badge/Documents-DOCX%20%2F%20ODT-087F8C)](templates/documents/) [![Tabellen](https://img.shields.io/badge/Spreadsheets-XLSX%20%2F%20ODS-172B45)](templates/spreadsheets/) [![Folien](https://img.shields.io/badge/Slides-PPTX%20%2F%20ODP-087F8C)](templates/presentations/)

## Wave 01 – Template library

| Template / Vorlage | Office / Google import | Office template | OpenDocument | ODF template |
|---|---|---|---|---|
| Project brief / Projektsteckbrief | [DOCX](templates/documents/project-brief.docx) | [DOTX](templates/documents/project-brief.dotx) | [ODT](templates/documents/project-brief.odt) | [OTT](templates/documents/project-brief.ott) |
| Monthly budget / Monatsbudget | [XLSX](templates/spreadsheets/monthly-budget.xlsx) | [XLTX](templates/spreadsheets/monthly-budget.xltx) | [ODS](templates/spreadsheets/monthly-budget.ods) | [OTS](templates/spreadsheets/monthly-budget.ots) |
| Project kickoff / Projektstart | [PPTX](templates/presentations/project-kickoff.pptx) | [POTX](templates/presentations/project-kickoff.potx) | [ODP](templates/presentations/project-kickoff.odp) | [OTP](templates/presentations/project-kickoff.otp) |

Google Workspace: upload ordinary DOCX/XLSX/PPTX and open with Docs/Sheets/Slides; save a separate Google-native copy if desired. No shared Google template gallery is provisioned. LibreOffice and OpenOffice: use ODF documents or native ODF templates. Microsoft Office: use OOXML documents or template files.

## Build and verification

```sh
node tools/build.mjs
python3 tools/verify.py
```

[Masterclass DE/EN](docs/masterclass.md) · [Compatibility and acceptance](docs/compatibility.md) · [Catalog](catalog.json)

Application rendering, native application import and formula recalculation are separate acceptance gates. Do not equate ZIP/XML checks with full application compatibility. No macros, external links, or API calls in generated templates. No personal data is embedded.

## Next waves

Letters, invoices, CVs, reports, minutes, business plans, annual budgets, project trackers, inventory, CRM, calendars, school templates, pitches and training decks. Expand only with a documented acceptance check per template.
