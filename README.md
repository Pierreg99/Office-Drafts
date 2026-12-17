# Office-Drafts OMEGA ULTRA — Wave 04

![Office Drafts](assets/banner.svg)

**200 template families · 200 parameterized layout profiles · 5 color systems · DE/EN + FR/ES/IT pilots**

[![Studio](assets/editor-cta.svg)](studio/) [![Katalog](assets/catalog-cta.svg)](studio/catalog.json)

## Studio starten / Launch locally

```sh
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/studio/
```

Search, visual thumbnails, category filters, German/English content (French pilot: 3 families), Ocean/Plum/Forest/Ink/Ember palettes, persistent local favorites, editable titles/fields/values, calculated spreadsheet previews, platform filtering, print/PDF preview, direct edited Office file and ZIP downloads. No external API or hosted deployment. The 100 families use three shared layout engines with individual headings, fields and applicable formulas; they are not 100 independently designed layouts.

| Platform | Documents | Tables | Slides |
|---|---|---|---|
| Microsoft Office | DOCX / DOTX | XLSX / XLTX | PPTX / POTX |
| Google import | DOCX | XLSX | PPTX |
| LibreOffice / OpenOffice | ODT / OTT | ODS / OTS | ODP / OTP |

100 × 4 formats × 2 languages × 2 color variants = 1,600 generated combinations. 12 original Wave 01 files remain unchanged under [templates](templates/). The additional files are generated on demand, not committed as 1,600 separate binaries.

## CLI and regression
```sh
node tools/export.mjs dist de ocean
node tools/test-studio.mjs
python3 tools/verify.py
```
Export generates 400 files and three category ZIPs per language/design selection. Original verifier is separate. CI stays manual-only. No native Google template gallery created.

[Masterclass DE/EN](docs/masterclass.md) · [Wave 02 evidence](docs/wave-02.md) · [Compatibility](docs/compatibility.md)

**Acceptance:** structural generation and formula checks are not Office rendering, formula execution, schema validation, or native template instantiation. Verify in target applications before production use.

## Wave 03 editor and PDF
```sh
node tools/test-editor.mjs
python3 tools/test-browser.py # requires local Playwright + Chromium
python3 tools/convert_pdf.py document.docx pdf-output
```
PDF: print the live HTML preview from Studio, or explicitly invoke a local LibreOffice installation for Office rendering. No remote conversion. The editor uses 100 distinct algorithmic geometry profiles, not 100 hand-designed layouts. French content is limited to project brief, monthly budget and project kickoff. Favorite IDs are stored locally; edited content is session-only. [Evidence](docs/wave-03.md)

Direct PDF template export: choose PDF herunterladen in the editor or run `node tools/export-pdf.mjs pdf-templates de forest` for all 200 German families. The dependency-free PDF generator produces static, non-fillable PDFs from the editable model; it is separate from the browser print view and native Office rendering. Standard PDF Helvetica fonts support German, English and common French Latin-1 characters; unsupported characters are replaced with ?. `node tools/test-pdf.mjs` validates the PDF structure and cross-reference offsets.

### Native sample tests (optional)
```sh
node tools/native-samples.mjs native-samples
/usr/bin/python3 tools/test-native.py native-samples
python3 tools/convert_pdf.py native-samples/monthly-budget-de-forest-edited.xlsx native-pdfs
```
The native tests require local LibreOffice and python3-uno. See [Wave 03 evidence](docs/wave-03.md) for precise executed checks and limits.


## Wave 04
200 families (80 documents, 70 spreadsheets, 50 presentations). DE/EN all families; FR/ES/IT each three pilot families. 3,200 baseline Office cases, 4,000 editor cases, 2,045 static PDF variants, 815 AcroForm variants. Use block drag-and-drop or keyboard-accessible up/down buttons to reorder labels and values together (not a freeform canvas). Project edits persist locally per family and language; export/import JSON backup. No cloud sync. PDF forms: six fillable text widgets per document family, Latin-1 standard fonts; no universal Unicode embedding. Office exports preserve supported Unicode text; installed application font availability and rendering must be tested. [Wave 04 evidence](docs/wave-04.md) · [Compatibility matrix](docs/compatibility-matrix.md)
```sh
node tools/test-projects.mjs
node tools/test-forms.mjs
python3 tools/test-browser.py
```
