# Office-Drafts OMEGA ULTRA

![Office Drafts](assets/banner.svg)

**100 individual template families · 40 documents · 35 spreadsheets · 25 presentations**

[![Studio](assets/studio-cta.svg)](studio/) [![Katalog](assets/catalog-cta.svg)](studio/catalog.json)

## Studio starten / Launch locally

```sh
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/studio/
```

Search, category filters, German/English content, Ocean/Plum color variants, platform filtering, content previews, direct file and ZIP downloads. No external API or hosted deployment. The 100 families use three shared layout engines with individual headings, fields and applicable formulas; they are not 100 independently designed layouts.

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
