## OOXML Structure Quick Reference

- A DOCX/XLSX/PPTX is a zip package: `[Content_Types].xml` declares part types; `_rels/*.rels` declare relationships; document content lives in `word/`, `xl/`, `ppt/`.
- Most corruption: a part listed in content types but missing, or a relationship pointing at nothing. Diagnostic: unzip and cross-check the two files.
- Shared strings (XLSX): cell values may be indexed into `sharedStrings.xml`; direct string writing bypasses this correctly, hand-editing often does not.
