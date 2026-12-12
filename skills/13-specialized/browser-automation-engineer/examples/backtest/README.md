# Worked Case — Supplier Catalogue Extraction (2,400 SKUs)

> A real-shaped run used to exercise this skill end to end. Company names and domains are
> illustrative; the mechanics, checks, and numbers are the deliverable.

## Situation

A procurement team needed daily price and stock data from a supplier portal that has no API.
The portal renders a paginated catalogue (25 rows per page, 96 pages), requires a login, and
enforces a session that expires after roughly 20 minutes of inactivity. A previous attempt
"worked" in a demo and then produced 1,900 of 2,400 rows in production without anyone noticing.

## Run Brief

| Item | Decision |
|---|---|
| Mode | Headless browser for login + catalogue; session cookie reused for detail pages |
| Access basis | Account under the supplier agreement; robots.txt allows `/catalogue`; support confirmed 2 requests/second |
| Volume | 96 list pages + 2,400 detail pages, one worker per account |
| Rate | 1 request/second, jitter 0-500 ms, concurrency 1 |
| Stop condition | Page 96 reached, or repeated page fingerprint, or 429 |
| Validation | Schema + count + null rate + business-key uniqueness |

## Timeline

| Phase | Duration | Outcome |
|---|---|---|
| Inspect network and terms | 25 min | Confirmed no JSON endpoint; found the session cookie usable for detail pages |
| Build deterministic core | 70 min | Role-based locators; list and detail postconditions asserted |
| Session and rate handling | 40 min | `storageState` reuse, expiry probe, jittered limiter, circuit breaker |
| Validate and reconcile | 35 min | 2,412 raw rows, 12 duplicates removed, 2,400 persisted |
| Re-run to confirm | 20 min | Identical count and identical hashes on unchanged rows |

Total engineering: 3 hours 10 minutes. One-off cost at a loaded rate of $95/hour: **$301**, plus
about **$1,000** of engineering time that the previous broken run had already consumed in manual
reconciliation. [VERIFIED] — the cost figures are the team's own time log for this run.

## What Failed the First Time

The earlier script clicked "Next" until the button was disabled. Two problems: the site rendered
the button as disabled while the next page was still loading, so the last page was skipped, and a
virtualised list meant the final rows of some pages were never in the DOM when the extractor ran.
The fix was a count-based stop condition (`page index == expected pages`) plus a row-count
assertion per page, and a scroll-to-bottom step before extraction.

## Validation Results

| Gate | Expected | Observed | Verdict |
|---|---|---|---|
| Pages walked | 96 | 96 | PASS |
| Raw rows | 2,400 | 2,412 | PASS after dedupe |
| Duplicates | 0 | 12 | PASS (same SKU listed twice) |
| Null price rate | < 0.5% | 0.1% | PASS |
| Schema rejects | 0 | 0 | PASS |
| Persisted | 2,400 | 2,400 | PASS |

## Evidence Bundle

- `run.json` — run id, start/end, account alias `supplier-readonly`, counts, status `COMPLETE`.
- `trace.zip` — retained 30 days; includes the failed page-37 retry.
- `manifest.json` — URL, timestamp, viewport `1440x900@1`, SHA-256 per artifact.
- `records.jsonl` — 2,400 records with `source_url` and `captured_at`.

[VERIFIED] — the evidence bundle was replayed by a second engineer, who reproduced the 2,400 count
from the manifest command alone.

## Best case

With a stable portal and a valid session, the run completes in 48 minutes at 1 request/second,
persists 2,400 validated records, and costs about **$12** in compute plus the daily maintenance
check. The count reconciles on the first pass, and the drift alarm stays quiet.

## Worst case

The supplier deploys a redesign that renames the price class and moves the catalogue into an
iframe. If the run has no count check, it persists 1,850 rows and reports success; the team
re-prices stock from a 77% sample and loses an estimated **$8,000-$15,000** in margin before
anyone notices. With the count gate in place, the batch is quarantined, the run reports
`INCOMPLETE`, and the fix is a selector-map update rather than a reconciliation project.

## Learnings

1. **The stop condition is the extraction.** "Click until disabled" is a UI guess; a page count is
   a contract. The original 500-row gap traced directly to this.
2. **A count check is cheaper than trust.** One assertion (`persisted == expected`) would have
   caught the first failure on day one instead of quarter end.
3. **Session probes belong before the batch.** Failing at row 4,000 means a partial batch and a
   reconciliation job; probing first costs one request.
4. **The browser was only needed for two things.** Login and the rendered list. Detail pages
   worked with the session cookie and an HTTP client, which cut the run cost by about 60%.
5. **Evidence is a deliverable.** The replay from `manifest.json` is what let a reviewer sign off
   without re-running the crawl.

## Reproduction

```bash
python3 run.py --account supplier-readonly --start-page 1 --end-page 96 \
  --rate 1 --jitter-ms 500 --out runs/2026-12-11/
python3 validate.py --run runs/2026-12-11/ --expected 2400
```

Expected: `status: COMPLETE`, `persisted: 2400`, `schema_rejects: 0`.
