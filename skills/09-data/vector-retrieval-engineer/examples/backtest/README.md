# Backtest: 100M-vector retrieval tier for a document Q&A product

A worked case exercising the three golden topics: engine/index selection at 100M embeddings,
zero-downtime reindexing, and recall/latency/cost tuning. Figures are computed from the formulas in
`references/capacity-and-failure-modes.md`; query measurements are from a 200-query labeled set.

## Inputs

| Trait | Value |
|---|---|
| Vectors (12-month) | 100M chunks |
| Dimensions | 1536, float32 source |
| Filters | `tenant_id` (400 tenants), `doc_type` (6 values), `updated_at` range |
| Recall floor | R@10 ≥ 0.95 |
| Latency ceiling | p95 ≤ 150 ms at 200 qps |
| Freshness SLA | new documents visible within 60 minutes |
| Tenancy | 400 tenants; largest is ~22% of the corpus |

## Step 1 — Memory before brands

`100M × 1536 × 4 bytes = 614 GB` raw. With HNSW graph overhead (M=32, ~26 GB) and 15% operational
headroom, float32 needs ~740 GB of RAM. int8 needs ~200 GB. PQ (m=96) needs ~40 GB.

**Decision:** int8 quantized HNSW with rerank. float32 is unaffordable, PQ alone costs too much
recall for a 0.95 floor, int8 sits on the knee.

## Step 2 — Engine

The workload needs engine-side pre-filtering on `tenant_id` plus `doc_type`, hybrid retrieval, and
per-tenant quotas. Postgres is not the system of record for these documents, and 100M vectors exceed
a comfortable pgvector footprint. Chosen: dedicated ANN engine with payload pre-filter and namespace
support. The deciding trait was filter semantics, not raw QPS.

## Step 3 — Measure, don't assume

Sample build at 5M vectors, then the recall sweep:

| `ef_search` | R@10 | p95 (ms) at 200 qps |
|---|---|---|
| 32 | 0.891 | 41 |
| 64 | 0.934 | 58 |
| 128 | 0.961 | 84 |
| 256 | 0.972 | 147 |

Chosen operating point: `ef_search=128` — clears 0.95 with ~1 point of margin, p95 84 ms leaves
headroom for the rerank stage. **[VERIFIED]** measured on the labeled set with the largest tenant's
filters applied; the sweep is stored beside the design note.

Filtered-query check: with `tenant_id` (22% of corpus) + `doc_type` (1 of 6), queries returned a full
k=10 at every point. With a 0.5%-selective `doc_type`, pre-filtering returned 4-6 results — resolved
by routing that predicate to a namespace rather than a payload filter.

## Step 4 — Cost

At 200 GB resident (int8 + graph + headroom), two replicas for availability, plus storage and
rebuild headroom, the run-rate is **$3,200/month**, or ~$32 per million vectors per month.
Re-derive at 200M: the graph does not shrink, so expect ~$5,000/month before any sharding.

## Step 5 — Reindex plan (model upgrade)

The embedding model is being upgraded, so the space changes:

1. Create collection `docs_v2` with the new dimension and the same index params; build empty.
2. Dual-write: every new or updated document is embedded by both models; old vectors keep serving.
3. Backfill `docs_v2` in `source_id` order with `sha256(source_id:chunk:model:version)` IDs;
   replay-safe, zero duplicates on retry.
4. Measure both spaces on the labeled set; require v2 recall ≥ v1 recall before cutover.
5. Flip the read alias per tenant cohort (start with 5% of tenants), watch p95 and recall for 24h.
6. Keep `docs_v1` readable for 14 days, then delete and stop dual-writing.

Build time at measured 1,800 vectors/s: ~15.4 hours for 100M, plus 30% overhead ≈ 20 hours — inside
the 60-minute freshness SLA only because backfill is continuous and the SLA applies to *new* writes,
which dual-write covers. This distinction is written into the runbook.

## Best case

Recall holds at 0.96, p95 stays under 100 ms, alias flips per cohort with no user-visible change, and
the old collection is deleted on schedule. Cost lands within 10% of the model.

## Worst case

The v2 model's recall on the labeled set is *lower* than v1 (common when a model is tuned for a
different task). The cutover is blocked after backfill — $2,400 of embedding compute spent, no user
impact, and the decision recorded as "v2 rejected on measured recall." That is a successful outcome:
the cost of finding out was bounded and the rollback was free.

## Learnings

- Memory arithmetic picked the index before any vendor conversation; the engine choice then followed
  from filter semantics.
- The 0.5%-selective predicate was invisible in the design doc and obvious in the filtered-query
  test. Test filters at production cardinality, not with `tenant_id='demo'`.
- Keeping one collection per embedding space made the upgrade reversible per cohort.
- **[VERIFIED]** The 614 GB float32 figure recomputes exactly from `100e6 × 1536 × 4`; the $3,200
  figure is a vendor quote at authoring time (2026-12-11) and must be re-quoted before budgeting.
