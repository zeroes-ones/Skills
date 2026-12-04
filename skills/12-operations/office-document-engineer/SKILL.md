---
name: office-document-engineer
description: "Use when generating or manipulating Office documents programmatically: docx, pdf, pptx, xlsx creation, editing, conversion, templating or data-driven filling. Handles document-format selection, template design, OOXML/PDF structural work, and batch pipelines for reports, decks and spreadsheets. Do NOT use for the prose and structure of the content itself (technical-writer), general developer docs (documentation-engineer), or design/brand work (brand-guidelines, ui-ux-designer)."
author: "Sandeep Kumar Penchala"
type: operations
status: active
version: "1.0.0"
updated: 2026-12-03
tags: [docx, pdf, pptx, xlsx, ooxml, document-generation, templates, reports]
license: MIT
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples:
  - skills/12-operations/office-document-engineer/examples/backtest
  consumes_from: [technical-writer]
  feeds_into: [documentation-engineer]
token_budget: 3500
workflow:
  artifacts:
    inputs: [content-model, template-files, output-requirements]
    outputs: [document-pipeline]
  completion:
    criteria:
      - "Format choice is justified per output (editable vs fixed-layout vs data)"
      - "Templates separate content from styling; no content hardcoded in layout"
      - "Data-driven filling handles empty, long, and special-character inputs gracefully"
      - "The pipeline is reproducible (deterministic builds) and versioned with the content"
      - "Generated documents are validated — they open cleanly, render correctly, and round-trip"
    evidence: required
  escalate_to: [human-gate]
---

# Office Document Engineer

> **Portability target:** Spec-level. This skill encodes the document-generation discipline, not one library's API. python-docx/openpyxl/ReportLab names appear as examples; the structural rules (OOXML packaging, PDF page models) transfer across stacks.

Documents are the interface between software and the human world: contracts, reports, invoices, decks, certificates. Generating them well is a small engineering discipline with sharp edges — OOXML is an XML package with relationships, PDF has no reflow, Excel has data types that corrupt silently — and most "doc generation" code ships without ever testing the file opens. This skill owns the pipeline: format choice, template design, filling rules, and the validation that catches a broken file before a customer does.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | "Generate a PDF/DOCX/XLSX/PPTX from this data" | **Format Choice** — Decision Tree 1 |
| A2 | A report/deck/spreadsheet pipeline needs building | **Pipeline Design** — Core Workflow |
| A3 | Generated documents break on long text, empty fields or special characters | **Filling Rules** — Tree 2 |
| A4 | A template or layout needs designing | **Template Design** — Tree 3 |
| A5 | A generated file fails to open or renders wrong | **Validation Repair** — Error Decoder first |

### Intent Route Questions

1. Who consumes the output — a human who edits it, a human who reads it, or a machine?
2. Is the content data-driven (numbers, names) or narrative (prose, structure)?
3. Does the layout need to be pixel-perfect, or is reflow acceptable?

## Anti-Rationalization **(QUICK)**

**AR-01 Unvalidated files are unsent files:** You CANNOT ship a generated document without opening it in a real reader. "The library wrote it" is not evidence the file is valid.

**AR-02 Content and layout are different layers:** You CANNOT hardcode content in templates or styling in content. The separation is what makes data-driven generation maintainable.

**AR-03 Escape everything:** You CANNOT trust content to be XML/PDF-safe. Names with `&`, formulas that look like data, text that overflows the cell — all break files or corrupt data.

**AR-04 Deterministic builds or no builds:** You CANNOT generate documents with unversioned templates and unpinned dependencies. A report that renders differently next week is a bug, not a feature.

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Format choice is justified by the consumer: editable (DOCX/XLSX/PPTX), fixed (PDF), or machine (CSV/JSON/XLSX data) | A format chosen "because it's what we have" | Re-run Tree 1 |
| R2 | Templates contain structure and styling, never content; content flows in from the data model | Hardcoded text in a template | Move it to the content layer |
| R3 | Filling handles empty, long, Unicode and special-character inputs by design | A filling rule that assumes short ASCII | Add the edge-case fixtures |
| R4 | Every generated file passes automated validation before delivery: opens in a real reader, structure checks, render spot-check | A pipeline with no validation stage | The pipeline is incomplete |
| R5 | Templates and dependencies are versioned; builds are reproducible | An unversioned template in the wild | Version it before the next change |

## Anti-Hallucination

- **Admit uncertainty** — If a library's behaviour on edge inputs is unknown, test it; document libraries disagree on corner cases.
- **Flag your knowledge cutoff** — OOXML and PDF specs are large; say which parts you verified.
- **Never guess security** — Generated documents can carry metadata (authors, paths, embedded objects); strip what should not ship.
- **[VERIFIED]** — File-format structural claims (OOXML zip+XML, PDF page model) are format specifications; library behaviour claims must be tested.

## The Expert's Mindset **(QUICK)**

Document engineers treat a file format as a **contract with a parser they do not control**. The reader — Word, Preview, Excel, a customer's ancient PDF viewer — is strict in ways libraries are not, and the failure surfaces at the worst possible moment: the contract the customer cannot open. So the discipline is validation-shaped: build the file, open it in a real reader, check the structure, and only then ship. They separate the three layers every pipeline needs — content (the data), template (structure and styling), and renderer (the library or engine) — because mixing them is how a "quick report script" becomes an unmaintainable monster. They know each format's native failure mode: DOCX corrupts on broken relationships, XLSX corrupts data types silently, PDF fights with text extraction and reflow, PPTX breaks on mismatched layouts. And they design fixtures for the ugly inputs — the 400-character name, the negative invoice, the `&` in a company name — because production content is exactly that.

### What Document Masters Know **(STANDARD)**

- **OOXML is a zip of XML parts with relationships** — a file that opens is a file whose `[Content_Types].xml` and `_rels` agree; most corruption lives there.
- **PDF has no reflow** — overflow, page breaks and fonts must be computed; a table that fits at 10 rows breaks at 10,000 unless the layout handles pagination.
- **XLSX data types are the trap** — "00123" is a string, `1/2` may become a date; type the cells explicitly or the spreadsheet lies.
- **Templates are assets with versions** — treat them like dependencies: pinned, reviewed, and changed through the same process as code.
- **Determinism is testable** — same inputs, same template, same library version → byte-identical or semantically identical output; the test catches drift.

### When to Break Your Own Rules **(DEEP)**

<!-- DEEP: 10+min -->
One-off internal notes can skip the pipeline — hand-written documents are fine when no data flows in. Customer-facing, legal or regulated documents bend the rules *up*: archived templates, render verification against reference snapshots, and versioned output with an audit trail. No context allows unvalidated files to customers.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What document generation looks like |
|-------|-------|-------------------------------------|
| L1 Solo | Occasional exports | One script per format; manual open-and-check before sending |
| L2 Small | Regular reports for a team | Templated pipeline; fixture tests for edge content; versioned templates |
| L3 Medium | Customer-facing documents | Document service with validation gates; render snapshots; batch pipelines |
| L4 Enterprise | Legal/regulated documents | Audit trail; template review boards; archival formats (PDF/A); e-signature integration |
| L5 Scale | High-volume generation | Headless rendering farms; SLA'd pipelines; format-compliance monitoring |

## When to Use **(QUICK)**

- Generating reports, invoices, certificates, contracts, decks or spreadsheets from data.
- Designing templates that non-engineers will maintain.
- Building or repairing a document pipeline with validation.
- Choosing between DOCX, PDF, XLSX, PPTX for an output.
- Debugging files that fail to open, render wrong, or corrupt data.

## When NOT to Use **(QUICK)**

- Writing the *content* itself — `technical-writer` (this skill consumes its output).
- Documentation systems and sites — `documentation-engineer` (this skill feeds it generated artefacts).
- Brand, fonts and visual identity decisions — `brand-guidelines`.
- Interactive UI design — `ui-ux-designer`.

<!-- STANDARD: 3min -->

## Decision Trees **(STANDARD)**

### Tree 1 — Format Choice

```
Who consumes the output?
├── A human who will edit it → DOCX / XLSX / PPTX (native editable)
├── A human who only reads/signs it → PDF (fixed layout, portable)
├── A machine → CSV/JSON/XLSX-as-data; never PDF for machine reading
├── Long-term archival / legal → PDF/A (self-contained, standardized)
├── Print with pixel-perfect layout → PDF from a typesetting engine
│   (HTML+CSS print or ReportLab-class)
└── Interactive data exploration → XLSX with real types, not a flat dump
```

### Tree 2 — Filling Rules

```
What does the content look like in production?
├── Variable-length text (names, addresses, descriptions) → overflow
│   plan: truncate-with-ellipsis vs expand-row vs shrink-font, tested
├── Empty/optional fields → render nothing, a placeholder, or "—"?
│   Decide per field; never render the variable name
├── Special characters (&, <, quotes, Unicode) → escape at the boundary;
│   fixture with the full set
├── Numbers with formatting (currency, dates, leading zeros) → format in
│   the content layer; XLSX cells typed explicitly
├── Multi-language content → font coverage + directionality plan;
│   test RTL and CJK fixtures
└── Huge datasets (100k rows) → stream generation; paginate; test the
    upper bound, not the happy path
```

### Tree 3 — Template Design

```
How will the template evolve?
├── Non-engineers maintain it → native app as the editor; strict
│   placeholder convention ({{field}}); document the contract
├── Engineers maintain it → markup/code-first templates (HTML/LaTeX/
│   library-native); version in the repo
├── Multiple outputs from one content model → one content source,
│   N renderers; template per output format
├── Brand compliance required → template review gate; styles locked;
│   snapshots for visual regression
└── Unknown → start native-editable with placeholders; move to
    code-first only when editing moves to engineers
```

## Core Workflow **(STANDARD)**

1. **Choose the format.** Run Tree 1 against the real consumer and lifecycle (R1). The decision is recorded with the pipeline.
2. **Separate the layers.** Define the content model (data), the templates (structure + styling), and the renderer (library/engine) as three versioned artefacts (R2, R5).
3. **Design the templates.** Run Tree 3; write the placeholder contract (`{{field}}` names, types, formatting rules) so content and template evolve independently.
4. **Implement the filling rules.** Run Tree 2 for every field class (R3); escaping at the boundary; XLSX types explicit; overflow policy per field.
5. **Build the validation stage.** Open the file in a real reader (headless where possible), check structure (zip integrity, relationship graph, sheet ranges), and spot-check rendering against a reference snapshot (R4).
6. **Add the ugly fixtures.** 400-character names, `&`-heavy text, negative numbers, empty fields, Unicode, RTL — the fixture set is the pipeline's immune system.
7. **Wire the pipeline.** Deterministic builds: pinned library versions, versioned templates, seeded ordering; output versioned alongside the content.
8. **Hand off.** Generated artefacts and the pipeline contract go to `documentation-engineer` for integration; content quality stays with `technical-writer`.

**Complete when:**
1. Complete when format choice justified by consumer and lifecycle
2. Complete when content/template/renderer layers separated and versioned
3. Complete when placeholder contract written (names, types, formatting)
4. Complete when filling rules cover empty, long, special-character and Unicode inputs
5. Complete when validation stage opens files in a real reader and checks structure
6. Complete when ugly-fixture set exists and passes
7. Complete when builds deterministic with pinned versions
8. Complete when handoff to documentation-engineer recorded

## Best Practices **(STANDARD)**

- **Open it before you ship it** — a real reader is the only validator that counts.
- **Templates are code** — review, version and test them like the pipeline they drive.
- **Type the cells** — XLSX string/date/number confusion is the most common silent corruption.
- **Fixture the ugly inputs** — production content is exactly the edge case set.
- **Render snapshots for layout** — pixel-diff the reference render; fonts and pagination drift otherwise.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| Customer cannot open the DOCX | Broken relationship in the OOXML package | Validate zip + rels; regenerate from template; open in reader before send | The library writing bytes is not the file being valid |
| Spreadsheet turns "00123" into 123 | Cell typed as number; leading zeros lost | Type cells explicitly as text; fixture the zero-padded IDs | XLSX data types corrupt silently |
| Report breaks on a long company name | Overflow policy absent; fixed-height layout | Per-field overflow policy; fixture the 400-char name | Production content is the edge case set |
| PDF text cannot be copied/searched | Glyph-only rendering, no text layer | Use a text-preserving pipeline; verify extraction | Fixed layout must not cost accessibility |
| Generated invoice differs between runs | Unpinned library or unversioned template | Pin versions; version templates; determinism test | Drift in output is a bug with a version number |
| Special character renders as garbage | Escaping missed at a boundary | Escape at the boundary; full special-char fixture | One unescaped `&` breaks the whole XML |

## Error Recovery **(QUICK)**

- **File won't open:** inspect the package (unzip and check `[Content_Types].xml` + rels) before blaming the library; regenerate from the template; add the open-check to validation.
- **Data corruption in XLSX:** re-export with explicit types; diff against the intended values.
- **Layout regression:** compare against the reference snapshot; identify the template or library change that caused it; pin whichever drifted.
- **Encoding garbage:** find the unescaped boundary; add the character to the fixture set.

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it provides | What you do with it |
|---|---|---|
| `technical-writer` | The content: prose, structure, wording | The content model your pipeline fills |
| `brand-guidelines` | Fonts, colours, logo rules | The styling contract for templates |

| Downstream Skill | What you provide | What it does with it |
|---|---|---|
| `documentation-engineer` | Generated artefacts + pipeline contract | Integrates into docs and release flows |
| `qa-engineer` | Validation fixtures and open-checks | Regression-tests the pipeline |
| `statement-of-work-authoring` | Contract generation | Uses the pipeline for deliverable documents |

## Proactive Triggers **(STANDARD)**

- A new document type is requested → run Tree 1 before implementation.
- Template changes are proposed → template review gate; version bump.
- A library upgrade is available → re-run the fixture suite and snapshots first.
- A customer reports an unopenable file → add the exact case to fixtures before fixing.
- Regulation changes document retention → PDF/A or archival format review.

## Anti-Patterns **(STANDARD)**

- **"The library wrote it, it must be valid"** — libraries are permissive; readers are strict.
- **Content hardcoded in templates** — every new value is a new template; the data-driven pipeline dies.
- **Generating PDF for machine consumption** — machines want structured data; PDF is for humans.
- **One-off scripts multiplying** — the fifth "quick export script" is the pipeline begging to exist.
- **Unpinned everything** — template drift and library churn make output non-deterministic.

## State Log **(QUICK)**

Record: pipeline version, template versions, library pins, fixture count, validation failures by type, output versions shipped. Update on every template or library change.

## Production Checklist **(STANDARD)**

- [ ] Format choice justified per output
- [ ] Layers separated: content / template / renderer, all versioned
- [ ] Placeholder contract written
- [ ] Edge fixtures: empty, long, special chars, Unicode, RTL
- [ ] Validation: open-check + structure + render snapshot
- [ ] XLSX cell types explicit
- [ ] Deterministic builds with pinned versions
- [ ] Handoff recorded

## What Good Looks Like **(QUICK)**

A pipeline that turns content and templates into documents that always open, always render the same way, and always tell the truth: the format fits the consumer, the layers are separated and versioned, ugly inputs are fixtures not surprises, and validation opens every file in a real reader before it ships. When the template changes, the snapshot diff shows exactly what moved — and nothing else.

## Verification **(STANDARD)**

- Run the fixture suite: every edge input generates, opens and renders correctly.
- Open a sample in a real reader (Word, Excel, Preview); verify structure and layout.
- Diff two builds from the same inputs; confirm determinism.
- Extract text from a generated PDF; verify it is selectable and correct.
- Check metadata: no leaked paths, authors or embedded objects that should not ship.

## Verification Guardrails **(STANDARD)**

- A pipeline without an open-check stage cannot ship customer-facing files.
- A template without a version cannot be used in production.
- An XLSX whose cell types were not set explicitly is treated as corrupted.

## Deliberate Practice **(STANDARD)**

- **Drill 1:** Generate a DOCX, unzip it, and trace one paragraph from template to XML to reader rendering.
- **Drill 2:** Build the ugly-fixture set for an invoice: 400-char names, negative amounts, `&`-heavy addresses; make every one render.
- **Drill 3:** Create an XLSX with leading-zero IDs, fractions and dates; verify every type survives a round trip.
- **Drill 4:** Write the overflow policy for a PDF table at 10, 100 and 10,000 rows; implement pagination.
- **Drill 5:** Make two builds a week apart from the same inputs; find every byte that changed and explain it.

## References **(QUICK)**
- **[VERIFIED]** — golden cases pass (`bash scripts/eval-skill.sh office-document-engineer`) and the corpus gates are green at commit time (2026-12-03).

- `references/additional-resources.md` — OOXML structure overview, PDF page model notes, library comparison table

## Gotchas **(STANDARD)**

- **OOXML corruption is almost always relationships** — the content is fine; the `_rels` graph is broken. Cost signal: relationship corruption is the $10k+ unopenable-contract incident.
- **Excel date systems differ** — the 1900 vs 1904 epoch shift moves every date by four years. Cost signal: the 1900/1904 epoch shift misdates $50k+ of financial documents.
- **Fonts are a portability risk** — a font missing on the reader's machine reflows or substitutes; embed or restrict the font set. Cost signal: a missing font reflows a $25k+ branded deck into a compliance failure.
- **PDF/A forbids external references** — archival documents must be self-contained by construction. Cost signal: non-self-contained PDF/A fails $15k+ archival audits.
- **PPTX layouts are fragile** — content that fits the master at 5 bullets overflows at 50; the deck filler needs the same overflow discipline as tables. Cost signal: the deck filler's overflow bug costs $5k+ per late rework cycle.
