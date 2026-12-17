# Compatibility matrix — Wave 04

Status codes: STRUCTURAL = generated package checks only; HISTORICAL = previously executed at Wave 03; NOT_RUN = no application evidence in this wave.

| Target | Formats | Wave 04 structure | Native open/render/edit/reopen |
|---|---|---|---|
| Microsoft Word | DOCX/DOTX | STRUCTURAL | NOT_RUN |
| Microsoft Excel | XLSX/XLTX | STRUCTURAL | NOT_RUN |
| Microsoft PowerPoint | PPTX/POTX | STRUCTURAL | NOT_RUN |
| Google Docs | DOCX import | STRUCTURAL | NOT_RUN |
| Google Sheets | XLSX import | STRUCTURAL | NOT_RUN |
| Google Slides | PPTX import | STRUCTURAL | NOT_RUN |
| LibreOffice Writer | DOCX/ODT/OTT | STRUCTURAL | HISTORICAL DOCX render only |
| LibreOffice Calc | XLSX/ODS/OTS | STRUCTURAL | HISTORICAL XLSX/ODS live recalculation + PDF |
| LibreOffice Impress | PPTX/ODP/OTP | STRUCTURAL | HISTORICAL ODP render Wave 02 |
| Apache OpenOffice Writer | ODT/OTT | STRUCTURAL | NOT_RUN |
| Apache OpenOffice Calc | ODS/OTS | STRUCTURAL | NOT_RUN |
| Apache OpenOffice Impress | ODP/OTP | STRUCTURAL | NOT_RUN |
| PDF readers | PDF static, AcroForm | STRUCTURAL | Historical static PDF render; Wave 04 interactive reader NOT_RUN |
| Chromium | Studio | script prepared | NOT_RUN (clone DNS failure) |

Acceptance per application/version: open normal file, instantiate template, check text/geometry/fonts, input and recalculate formulas, save/reopen, export PDF, record screenshots and hashes; for Google import use a synthetic test file and authorized account only. No actual Google files created. No external API or paid workflow initiated.
