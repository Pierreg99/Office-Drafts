# Office-Drafts Masterclass DE / EN

## Deutsch
1. Repository auschecken oder herunterladen; im Projektordner python3 -m http.server 8000 --bind 127.0.0.1 starten.
2. http://127.0.0.1:8000/studio/ öffnen. Suche und Kategorie eingrenzen.
3. Deutsch oder Englisch und Ocean oder Plum auswählen.
4. Inhaltsvorschau prüfen; für Microsoft Office normale OOXML-Dateien oder native Vorlagen laden, für Google die normalen OOXML-Dateien importieren, für LibreOffice/OpenOffice ODF-Dateien oder Vorlagen verwenden.
5. Einzelne Dateien oder ZIP der markierten/gefilterten Vorlagen herunterladen.
6. In der Zielanwendung öffnen, Platzhalter ersetzen und separat speichern. Tabellen: Eingaben B/C, Ergebnis D; je Familie Differenz, Addition oder Multiplikation. Einheiten/Preise und Annahmen kontrollieren.
7. Formeln nachrechnen und Layout prüfen, insbesondere bei Importen. Nicht automatisch als rechts- oder steuerkonform behandeln.

## English
Start the local HTTP server from the repository root, open /studio/, filter by family, choose language and palette, inspect the content preview and download individual files or ZIP bundles. Choose ordinary OOXML for Google import, OOXML templates for Microsoft Office, ODF documents/templates for LibreOffice/OpenOffice. Make a separate copy, replace placeholders and verify appearance and recalculated values in the target application. A content preview is not an Office render.

## Engineering
Use node tools/export.mjs dist de ocean to export all 400 files and three category ZIPs. Run node tools/test-studio.mjs and python3 tools/verify.py. Document application/version, import, rendering, recalculation, edit/save/reopen and template creation independently. Do not equate archive tests with application acceptance.

## Wave 03 / Editor
DE: Öffne eine Galeriekarte, markiere Favoriten, bearbeite Titel/Felder/Inhalte, gib Zahlen in Tabellen ein und kontrolliere Ergebnis und Summen. Lade die bearbeitete Datei oder ZIP herunter. PDF/Drucken zeigt die Browser-Druckansicht; die LibreOffice-Konvertierung läuft optional lokal über tools/convert_pdf.py. Favoriten bleiben im Browser gespeichert, Inhalte nicht über Neuladen hinweg. Französisch ist auf drei Familien beschränkt.

EN: Use the gallery to edit title, labels and values. Spreadsheet values are calculated locally and written into Office cells while preserving formulas. Download edited files or bundles. Print the HTML preview to PDF, or use the optional local LibreOffice converter for office-rendered PDFs. Favorites persist in local storage, edits only in the session. French is a three-family pilot. Native application acceptance remains separate.

PDF: Der Button PDF herunterladen erzeugt eine statische PDF-Datei direkt aus dem Modell. Alternativ alle 100 PDF-Vorlagen mit node tools/export-pdf.mjs pdf-templates de forest erzeugen. PDF is not an interactive form; standard fonts cover common Latin-1 text. Use Office conversion if native layout is required.

## Wave 04 / Projects & forms
DE: 200 Familien durchsuchen; Titel, Felder und Werte bearbeiten. Bausteine per Drag-and-drop oder Pfeiltasten umsortieren. Lokale Projektsicherung als JSON exportieren und wieder importieren (Import überschreibt übereinstimmende Familiensprache). Persönliche Daten nicht öffentlich teilen. PDF-Formular erzeugt sechs ausfüllbare Textfelder für Dokumente. ES/IT sind wie FR auf drei Pilotfamilien beschränkt. Keine freie WYSIWYG-Seitenfläche, keine eingebetteten Unicode-Fonts.
EN: Browse 200 families, edit and reorder paired labels/values, save local projects, back up and restore JSON. Import replaces matching family/language keys. AcroForm export is limited to document families with six text fields. French, Spanish and Italian are three-family pilots. Browser and native platform certification are separate gates.
