# Corpus and Chunking

> Loaded on demand. The chunk is the retrieval unit, the citation unit and the unit of context cost. Everything downstream inherits its defects.

## 1. Corpus Inventory

Before any chunking, record per source:

| Field | Why it matters |
|---|---|
| Owner | Who fixes stale or malformed documents |
| Format | Markdown, HTML, PDF, DOCX, tickets, code, chat |
| Refresh cadence | Determines ingestion scheduling and freshness SLA |
| Volume and growth | Determines index sizing and reindex cost |
| Access model | Tenant, role, document-level ACL, public |
| Duplication | Mirrors, versioned copies, generated pages |
| Language mix | Drives embedding model and analyzer choice |

Sample fifty random documents and read them. The most common production surprise is that the "documentation corpus" includes generated API stubs, deprecated pages, and PDFs whose text layer is a scan.

## 2. Parsing Before Chunking

- **HTML/Markdown:** preserve heading hierarchy and produce a `section_path` such as `Billing > Refunds > Partial refunds`.
- **PDFs:** use a layout-aware parser; verify tables survive as rows, not as scrambled columns. Check 10 extractions by eye per new template.
- **Slides:** one chunk per slide plus speaker notes; slide decks rarely contain full sentences.
- **Tickets:** one chunk per ticket containing problem statement and resolution, never per message. A single reply without context is unretrievable.
- **Code:** one chunk per function or class, with file path and signature prepended.

Reject or quarantine documents that fail parsing. Silent empty extractions are the most expensive ingestion bug because the corpus appears healthy.

## 3. Chunking Strategies

| Strategy | Use when | Failure mode |
|---|---|---|
| Fixed token window | Unstructured prose, no reliable headings | Splits tables, sentences and arguments |
| Structure-aware | Headings, sections, records exist | Oversized sections still need splitting |
| Recursive split | Mixed markdown with long sections | Boundary choice is implicit; audit it |
| Semantic (embedding-based) | Long narrative where topic shifts are subtle | Cost and non-determinism; hard to reproduce |
| Small-to-big (parent) | Answers are spans inside long arguments | Two storage layers; parent may exceed budget |
| One chunk per record | Tickets, FAQs, product rows | Long records need summarization + body |

Defaults that survive contact with real corpora: 300-500 tokens for factual Q&A, 600-800 for procedure and policy, 10-15% overlap, never split a table row-block, never split a code block.

## 4. Context Prepending

Prepend a compact header to every chunk before embedding:

```
[Product: Billing] [Section: Refunds > Partial refunds] [Updated: 2026-04-02]
Partial refunds are available for 30 days...
```

This raises recall because the query often names the product or section rather than the exact sentence, and it makes the chunk self-describing when it appears alone in a prompt.

## 5. Metadata Schema

Minimum fields on every chunk:

- `chunk_id` — stable, content-addressed where possible
- `doc_id`, `source_uri`, `title`, `section_path`
- `version`, `updated_at`, `ingested_at`
- `acl_tags`, `tenant_id`, `visibility`
- `lang`, `content_type` (prose, table, code, faq)
- `parent_id` when using small-to-big

Stable `chunk_id` is what makes citations resolvable and eval reproducible. If chunk IDs change on every reindex, citation precision cannot be measured across versions.

## 6. Chunk Audit Procedure

After every chunker change, sample 30 chunks at random and check:

1. Can the chunk be understood without the surrounding document?
2. Does it carry source, version and section path?
3. Are tables intact with headers repeated?
4. Is any chunk a near-duplicate of another in the sample?
5. Does the chunk length distribution match the design (p50, p95)?

Log the audit result with the chunker version. A chunker change without an audit is an unmeasured experiment on the whole corpus.
