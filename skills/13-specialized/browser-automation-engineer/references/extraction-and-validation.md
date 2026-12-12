# Extraction and Validation

> Loaded on demand. Extraction without validation is data generation, not data collection.
> Every batch must be able to answer: how many records were expected, how many arrived, and why.

## Extraction Contract Template

| Field | Source | Type | Required | Validation |
|---|---|---|---|---|
| `sku` | `data-product-id` attribute | string | yes | Matches `^[A-Z]{2}-\d{4}$` |
| `name` | Product heading text | string | yes | Length 1-200, no placeholder text |
| `price` | Price node text | decimal | yes | > 0, currency matches locale |
| `in_stock` | Availability label | boolean | yes | One of two known labels |
| `captured_at` | Run clock (UTC) | timestamp | yes | Within the run window |
| `source_url` | Page URL | string | yes | Canonical, no tracking params |

Write the contract before the selector. The contract tells you which absences are errors and
which are legitimately optional; without it, every null looks like a bug or none does.

## Validation Gates

| Gate | Check | Failure action |
|---|---|---|
| Schema | Types, required fields, enums | Reject the record |
| Count | Extracted vs expected (pagination total or previous run) | Quarantine batch, investigate |
| Null rate | Per-field null share under threshold | Block persistence |
| Uniqueness | Business key has no duplicates | Dedupe, then report the duplicate rate |
| Cross-field | Price > 0, end >= start, currency consistent | Reject the record |
| Freshness | `captured_at` inside the run window | Reject the batch |
| Plausibility | Values inside historical min/max bands | Flag for review, do not silently drop |

Set thresholds from history, not taste. If the last 30 runs had a 0.2% null rate, a 5% null rate
is a signal; if the field is optional, exclude it from the gate.

## Pagination Completeness

1. Determine the expected total from the site's own count, a sitemap, or the previous run.
2. Walk pages until the stop condition, and record the page number, URL, and row count for each.
3. Stop on: no next link, repeated page fingerprint, empty result set, or the expected total.
4. Detect a repeated page fingerprint (same first and last record) and halt — infinite pagination
   is a common failure when a site ignores the page parameter.
5. Reconcile: `sum(page counts) - duplicates == validated records`.
6. If the total is unknown, report the count and the last page reached rather than claiming
   completeness.

## Record Envelope

```json
{
  "run_id": "2026-12-11T14:05:00Z-catalogue-a1",
  "source_url": "https://example.com/catalogue?page=3",
  "captured_at": "2026-12-11T14:06:12Z",
  "records": [
    { "sku": "AB-1042", "name": "Widget", "price": "19.99", "in_stock": true }
  ],
  "page_count": 25,
  "expected_total": 2400,
  "notes": []
}
```

The envelope travels with the records. A CSV alone cannot answer provenance questions later.

## Quarantine Rules

- A batch that fails count or schema validation is written to `quarantine/`, never to the live
  table.
- Quarantine records the failing gate, the sample of bad rows, and the run id.
- Partial pages are retried once; a second failure quarantines the page and continues, with the
  gap recorded in the run report.
- Never "fill" a missing field with a default. A default is an invented value wearing a schema.

## Reconciliation Report

| Line | Value |
|---|---|
| Expected | 2,400 |
| Pages walked | 24 of 24 |
| Raw rows | 2,412 |
| Duplicates removed | 12 |
| Schema rejects | 0 |
| Persisted | 2,400 |
| Status | COMPLETE |

If `Persisted` does not equal `Expected - known exclusions`, the run is `INCOMPLETE` and the gap
must be named. Silence is the only unacceptable outcome.
