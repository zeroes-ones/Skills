## PDF Page Model Notes

- No reflow: pagination, overflow and page breaks are the generator's job.
- Text layer vs glyphs: extraction/searchability needs real text operators, not outlines.
- Fonts: embed or restrict the set; missing fonts reflow or substitute on the reader's machine.
- PDF/A: self-contained (fonts embedded, no external refs) for archival.
