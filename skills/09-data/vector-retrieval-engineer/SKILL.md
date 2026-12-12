---
name: vector-retrieval-engineer
description: "Use when operating vector search infrastructure: vector database selection, index types (HNSW/IVF/PQ), embedding pipelines and reindexing, metadata filtering, hybrid search plumbing, capacity/latency tuning, and freshness/backfill. Handles cost and failure modes of vector stores. Do NOT use for RAG prompt/context design (rag-engineer), general database design (database-designer), or embedding model fine-tuning (fine-tuning-engineer)."
author: "Sandeep Kumar Penchala"
type: data
status: draft
version: "1.0.0"
updated: 2026-12-11
tags: [embedding-index, nearest-neighbor, indexing, retrieval, data-infrastructure]
license: MIT
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples:
  - skills/09-data/vector-retrieval-engineer/examples/backtest
  consumes_from: [data-engineer, caching-architect]
  feeds_into: [rag-engineer, llm-engineer]
token_budget: 3500
workflow:
  artifacts:
    inputs: [corpus-profile, query-workload, sla-targets]
    outputs: [vector-store-design, reindex-plan, tuning-report]
  completion:
    criteria:
      - "Index choice is justified by measured recall at the target latency, not a vendor benchmark"
      - "Every index carries a rebuild path that fits the declared freshness SLA"
      - "Filtered queries are proven to return k results under production filter cardinality"
      - "Cost per million vectors per month is estimated and bounded"
      - "Tenant isolation is verified with a cross-tenant negative test"
    evidence: required
  iteration:
    max: 3
    on_exhaustion: escalate
  escalate_to: [human-gate]
---

# Vector Retrieval Engineer

> **Portability target:** Spec-level. Index mechanics, recall measurement and reindex procedure are stated independently of any vendor. Product names appear only as examples; every rule is executable against a self-hosted engine or a managed API.

Vector search fails in ways SQL never does: the query returns *an* answer, on time, with no error, and the answer is subtly wrong because the index dropped the neighbor you needed. There is no constraint violation to catch it. The discipline of this skill is turning "looks right" into measured recall, bounded cost, and a rebuild path that survives a model upgrade.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | "Which vector DB / index should we use for N vectors?" | **Selection** — Decision Tree 1, then Core Workflow Phase 2 |
| A2 | p95 latency climbing while recall holds, or recall falling while latency holds | **Tuning** — Decision Tree 3, Best Practices 4-6 |
| A3 | Embedding model upgrade, dimension change, or corrupted vectors in the store | **Reindex** — Decision Tree 2, Tree 4 |
| A4 | Filtered queries return fewer than k results, or tenants see each other's rows | **Filtering** — `references/metadata-and-tenancy.md`, R3 and R5 |
| A5 | Monthly vector-store bill growing faster than the corpus | **Capacity** — `references/capacity-and-failure-modes.md` |
| A6 | Keyword search works but semantic search does not (or the reverse) | **Hybrid** — Best Practice 7, Tree 3 |

### Intent Route Questions

1. Vector count today and in 12 months, plus dimensions and whether float32, int8 or PQ is acceptable.
2. What is the recall floor (R@10 or R@100) and the p95 latency ceiling, measured on *your* queries?
3. Which metadata predicates are mandatory (`tenant_id`, `doc_type`, date range), and at what cardinality?

## Anti-Rationalization **(QUICK)**

**AR-01 Benchmark recall is not your recall:** You CANNOT justify an index with a vendor's published recall number. Published benchmarks use uniform random queries on clean corpora; your queries are clustered, your filters are skewed, and your deletions are recent. Measure on a sampled query set from production logs or a labeled dev set.

**AR-02 A green latency graph is not a working index:** You CANNOT declare a tuning change successful without a recall measurement before and after. Lowering `ef_search`, raising compression, or adding a filter all improve latency by discarding candidates — the graph looks better exactly when the answers get worse.

**AR-03 In-place model swaps are forbidden:** You CANNOT overwrite vectors from one embedding model with another inside a live index. Cosine similarity between vectors from different model spaces is meaningless; the index returns confident garbage with no error path. New model means new collection, dual-write, backfill, cut over, then delete.

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Recall is measured on a labeled query set at the target k, before and after every tuning change | A tuning proposal with no recall delta | Block the change; run the recall harness first |
| R2 | Every index has a rebuild plan whose wall-clock fits the declared freshness SLA | Index params or embedding model changed without a rebuild estimate | Estimate build time from vectors × per-vector throughput; if over SLA, redesign |
| R3 | Filtering happens inside the ANN search, never after it, unless over-fetch is documented | A `search(k)` followed by a Python/JS filter | Switch to engine-side pre-filter; if unsupported, document over-fetch factor and its failure bound |
| R4 | Every vector records embedding model name, version, and dimension; one collection holds one space | Mixed `model_version` values in one collection | Freeze writes, build the new collection, dual-write, backfill, cut over |
| R5 | Tenant isolation is proven by a negative test that queries as tenant A for tenant B's data | No cross-tenant test in CI | Add the test before go-live; treat a leak as a security incident |
| R6 | Cost per 1M vectors per month is stated before go-live and re-derived at each 10× growth | Growth without a cost re-derivation | Produce the estimate from `references/capacity-and-failure-modes.md` |

## Anti-Hallucination

- **Admit uncertainty** — If you have not measured recall on this corpus, say "recall is unmeasured" rather than quoting a plausible 0.95.
- **Flag your knowledge cutoff** — Index features, quantization modes and managed-service limits change quarterly; confirm current behavior in the vendor's docs or by a test query, and date the claim.
- **Never guess security** — Tenancy, row-level isolation and deletion guarantees are security properties. Verify with a negative test; never infer them from a filter parameter's name.
- **[VERIFIED]** — Tag every number in the design (recall, p95, GB, $/month) with how it was obtained: measured, computed from the memory formula, or vendor-stated.

## The Expert's Mindset **(QUICK)**

Vector retrieval engineers think in **recall budgets**, not index brands. Every knob — `M`, `ef_search`, `nprobe`, PQ subquantizers, filter selectivity, replica count — trades recall for latency or memory, and the only honest way to spend that budget is to measure the curve and pick a point with margin. They know that an ANN index is a *lossy cache of a distance function*: it is allowed to be wrong, so the system must be designed around "probably the right neighbor" instead of assuming exactness.

They also think in **two clocks**. The corpus clock (documents change, get deleted, get re-embedded) and the query clock (latency SLO, freshness SLA). Most vector outages are a clock mismatch: an index that was correct at build time answering queries about a corpus that has moved, or a reindex that cannot finish inside the freshness window it promised.

### What Vector Retrieval Masters Know **(STANDARD)**

- **Memory dominates cost, and quantization dominates memory** — 100M × 1536 dims is ~614 GB in float32; int8 is ~154 GB; PQ at 96 bytes/vector is ~10 GB. The index type follows from the memory budget, not the other way round.
- **Filters break ANN silently** — post-filtering a 1% selective predicate on a top-100 ANN result returns ~1 row, not 100. Pre-filtering with a low-cardinality filter can also collapse graph connectivity.
- **Deletes are tombstones until compaction** — recall and memory both degrade after heavy churn; rebuild or compact on a schedule.
- **Hybrid is plumbing, not a feature toggle** — BM25 and dense scores are not on the same scale; rank fusion (RRF, k≈60) is more stable than weighted sum until you calibrate.
- **Freshness is a product decision with a price** — sub-minute freshness needs streaming upserts and replicas; hour-level freshness can be a batch job at a fraction of the cost.

### When to Break Your Own Rules **(DEEP)**

<!-- DEEP: 10+min -->
For a corpus under ~1M vectors with a relaxed latency target, brute-force exact search is defensible and removes an entire class of recall bugs — break R1's tuning ceremony and use flat search. For offline batch clustering where recall is not user-facing, quantized IVF-PQ with low `nprobe` is fine even at R@10 ≈ 0.8. The rules that never bend: R3 (filter semantics), R4 (one space per collection), R5 (tenant isolation).

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What changes |
|-------|-------|--------------|
| L1 Solo | < 1M vectors, one app | pgvector or SQLite/Lance; exact or HNSW defaults; recall spot-check by hand |
| L2 Small | 1M–10M, one team | Managed engine or self-hosted single node; labeled query set; nightly reindex; cost tracked monthly |
| L3 Medium | 10M–100M, several teams | Dedicated ANN service; quantized HNSW; pre-filter design per tenant; blue/green collections; recall CI gate |
| L4 Enterprise | 100M–1B, multi-tenant SaaS | Sharded collections; per-tenant namespaces + quotas; hybrid + rerank tier; capacity model reviewed quarterly |
| L5 Scale | > 1B, latency-critical | Disk-resident ANN (DiskANN family), tiered storage, per-region replicas, continuous backfill, formal freshness SLA |

## When to Use **(QUICK)**

- Choosing a vector store and index type for a corpus you can size and a workload you can characterize.
- A retrieval feature is live but nobody can state its recall, its p95, or its monthly cost.
- Embedding model upgrade, dimension change, or chunking change requires a reindex plan with no downtime.
- Filtered or multi-tenant queries return too few results, or isolation is unproven.
- Hybrid (keyword + semantic) search needs to be plumbed and fused correctly.
- The bill, the memory footprint, or the rebuild time is growing faster than the corpus.

## When NOT to Use **(QUICK)**

- Designing the prompt, context window, chunk-selection policy or answer synthesis — `rag-engineer`.
- Schema design, normalization, transactions and query planning for the *relational* store — `database-designer`.
- Training, fine-tuning or evaluating the embedding model itself — `fine-tuning-engineer`.
- Caching hot query results and invalidation policy at the API edge — `caching-architect` (this skill consumes its output).

<!-- STANDARD: 3min -->

## Decision Trees **(STANDARD)**

### Decision Tree 1: Engine and Index Selection

```
How many vectors, and who operates the index?
├── < 5M and rows already live in Postgres
│   ├── Filters are relational (tenant, status, date) → pgvector HNSW, pre-filter in SQL
│   └── p95 > 200 ms after ef_search tuning → pgvectorscale / StreamingDiskANN, or exit
├── 5M–100M
│   ├── Hybrid + rich filters + multi-tenancy → Qdrant / Weaviate / Vespa
│   ├── Spiky traffic, no ops appetite → managed service (Pinecone, cloud pgvector)
│   └── Cost-first, batch-tolerant → quantized IVF-PQ (int8 or PQ) on your own compute
└── > 100M
    ├── RAM budget covers float32 → sharded HNSW, replicas per region
    ├── RAM budget covers int8 only → quantized HNSW + rerank
    └── RAM budget covers neither → disk ANN (DiskANN family) or object-storage tier
        └── Gate: R@10 ≥ 0.95 after rerank, else raise memory or lower corpus
```

### Decision Tree 2: Reindex Strategy

```
Why are you reindexing, and what freshness did you promise?
├── Index param change only (same vectors, same space)
│   ├── Engine supports alias flip (alias → new collection) → build shadow, warm, flip
│   └── No alias → dual-write to both, backfill, cut reads, delete old
├── Embedding model or dimension change (new vector space)
│   ├── Always new collection; never overwrite (R4)
│   ├── Dual-write new writes to both spaces during backfill
│   └── Cut over per-tenant or per-cohort, not all at once
└── Corpus repair (deletes, corrupted rows, chunking change)
    ├── Freshness SLA ≥ 24h → full offline rebuild into shadow index
    └── Freshness SLA < 1h → stream upserts + compact; rebuild only the affected shard
```

### Decision Tree 3: Recall / Latency / Cost Tuning

```
Which constraint is binding?
├── Latency binding, recall healthy
│   ├── Lower ef_search / nprobe in 10% steps → remeasure recall each step
│   ├── Still slow → quantize vectors (int8 first, PQ only with rerank)
│   └── Still slow → add replica / shard; never lower k silently
├── Recall binding, latency healthy
│   ├── Raise ef_search / nprobe until recall plateaus; note the knee
│   ├── Recall still low → check filter selectivity and tombstone ratio
│   └── Recall still low → index is wrong type or vectors are stale; rebuild
└── Cost binding, both acceptable
    ├── Move cold tenants to a compressed tier
    ├── Reduce dimensions (matryoshka truncation) with a recall check
    └── Replace full replicas with disk-resident index for the long tail
```

## Core Workflow **(STANDARD)**

**Phase 1 — Profile the corpus and the queries (~30 min).** Count vectors, dimensions, churn rate (upserts/day, deletes/day), filter predicates with cardinalities, and k. Pull 200-500 real queries with their expected documents to form the labeled recall set. Output: a one-page workload profile.

**Phase 2 — Choose engine and index (~60 min).** Run Tree 1 against the profile. Compute memory with the formula in `references/capacity-and-failure-modes.md`, pick the quantization tier, and write the trade-off down with the recall floor and p95 ceiling it must hold. Output: design note with cost per 1M vectors per month.

**Phase 3 — Prove it (~90 min).** Build the index on a 5-10% sample, run the recall harness at the target k with production filters applied, and sweep the tuning knob to produce a recall/latency curve. Verify filtered queries return k results at production cardinality. Output: measured curve plus the chosen operating point with margin.

**Phase 4 — Operate it (~45 min).** Write the rebuild/backfill runbook (Tree 2), the freshness metric, the recall regression check, and the tenant-isolation negative test. Schedule compaction and cost review. Output: runbook plus dashboards.

**Complete when:**
1. Complete when corpus profile states vector count, dimensions, churn/day and k
2. Complete when a labeled recall set of ≥200 real queries exists and is versioned
3. Complete when engine choice cites the workload traits that decided it
4. Complete when memory and $/month per 1M vectors are computed, not estimated by feel
5. Complete when measured R@k at the chosen operating point clears the floor with margin
6. Complete when p95 at the target qps is measured, not extrapolated from a single query
7. Complete when filtered queries return k results at production filter cardinality
8. Complete when the reindex runbook fits inside the declared freshness SLA
9. Complete when a cross-tenant negative test exists and passes in CI
10. Complete when the tuning report records the knob, the recall delta and the latency delta

## Best Practices **(STANDARD)**

1. **Size memory before choosing an index.** `vectors × dims × bytes_per_dim` plus graph overhead decides whether HNSW is even possible; pick the index that fits the budget.
2. **Pre-filter with the engine, and prove the filter is selective enough.** Low-cardinality filters (`status IN (2 values)`) can collapse HNSW connectivity; partition or use a payload index instead.
3. **Over-fetch only with a documented bound.** `k × 1/selectivity` is the arithmetic; if the predicate is 1% selective you need ~100× candidates, which usually means the filter belongs in the engine.
4. **Quantize in tiers and measure each tier.** float32 → int8 is usually ≤1 point of recall; PQ can cost 3-10 points and needs a rerank stage to recover.
5. **Keep one vector space per collection.** Store `model`, `version`, `dims` on every row and forbid mixed values (R4).
6. **Tune `ef_search`/`nprobe`, not `k`.** Reducing k to hit latency changes the product's answer; reducing the search breadth changes only accuracy — and that is measured.
7. **Fuse hybrid results with RRF before trying weighted sums.** Reciprocal rank fusion (k≈60) is scale-free; weighted sums need per-corpus calibration and drift.
8. **Track tombstone ratio as a first-class metric.** Above ~20% deleted rows, recall and memory both degrade; compact or rebuild.
9. **Make backfill idempotent with a content hash.** `id = hash(source_id, chunk_index, model_version)` prevents duplicate vectors on retry.
10. **Warm the index before flipping traffic.** Load it into page cache / RAM, run representative queries, then shift reads.
11. **Alert on recall drift, not only latency.** A nightly sample of the labeled set against live results catches silent regressions.
12. **Re-derive cost at every 10× growth.** Linear-looking vector costs hide superlinear memory and rebuild-time costs.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| Filtered search returns 2-3 rows for `k=10` | Post-filtering a highly selective predicate on a top-k ANN result | Move the predicate into the engine as a pre-filter or partition key | ANN returns candidates, not answers; filtering after the fact divides your k |
| Recall drops after "optimizing" memory | PQ compression discarded the discriminating dimensions | Add a rerank stage over a larger candidate set, or use int8 | Compression is a recall trade; it must be measured, never assumed |
| Queries get slower every week | Tombstones and incremental segments never compacted | Schedule compaction; rebuild when deleted ratio > 20% | An ANN index is a log-structured structure with a maintenance bill |
| Answers are plausible but wrong after a model upgrade | Two embedding spaces mixed in one collection | New collection, dual-write, backfill, alias flip (AR-03) | Cosine similarity across model spaces is noise with confidence |
| One tenant's queries dominate p99 for everyone | No per-tenant quota; large tenant's filters scan wide | Namespace per tenant, quota per namespace, separate shard for whales | Multi-tenancy in vector search is a capacity problem before it is a privacy problem |

## Error Recovery **(QUICK)**

| Symptom | First Action | If That Fails | Last Resort |
|---|---|---|---|
| Recall below floor at target latency | Raise `ef_search`/`nprobe` until the knee; remeasure | Add rerank over 3-5× candidates | Fall back to exact search for the affected query class |
| Build time exceeds SLA | Measure per-vector build throughput on a sample | Shard the build and merge reads via aliases | Serve from previous index past SLA and declare staleness |
| Filtered queries under-return | Confirm predicate is engine-side, check selectivity | Over-fetch with documented factor | Materialize a filtered sub-collection per hot predicate |
| Cost overrun on memory | Quantize to int8, measure recall delta | Move cold tenants to a disk tier | Reduce retained history and re-embed on demand |
| Suspected tenant leak | Disable the shared read path immediately | Audit filter construction for missing tenant predicate | Treat as security incident; notify per policy |

**Hard failure boundary:** after three distinct approaches to the same symptom, stop tuning and escalate to `human-gate` with the measured curve, the cost model and the two candidate trade-offs. Continuing to twist knobs without a new measurement converts a known limitation into an unknown regression.

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it provides | What you do with it |
|---|---|---|
| `data-engineer` | Source tables, CDC/changefeed, batch pipeline and backfill mechanics | Build the embedding pipeline and upsert path on top of its contracts |
| `caching-architect` | Cache tiers, TTL and invalidation semantics | Decide which retrieval results cache and when index writes invalidate them |
| `database-designer` | Relational schema and keys for source documents | Derive stable `source_id`, chunk keys and tenancy columns |

| Downstream Skill | What you provide | What it does with it |
|---|---|---|
| `rag-engineer` | Recall/latency profile, metadata contract, freshness SLA | Designs chunk selection, context assembly and prompts against real limits |
| `llm-engineer` | Retrieval API contract and failure semantics | Wires tool calls, fallbacks and evaluation harnesses |
| `observability-engineer` | Recall, p95, tombstone ratio and cost metrics | Builds dashboards and alerts for the retrieval tier |

## Proactive Triggers **(STANDARD)**

- T1: A PR changes `ef_search`, `nprobe`, `M`, quantization, or `k` → require a recall delta.
- T2: An embedding model name or dimension appears in a migration → require a reindex plan (Tree 2).
- T3: A new filter predicate appears in a query builder → require a cardinality check at production scale.
- T4: `deleted_count / total_count` > 0.2 → schedule compaction or rebuild.
- T5: Corpus growth crosses 2× since the last cost review → re-derive $/1M vectors.
- T6: A tenant's vector share exceeds 20% of the corpus → namespace and quota review.
- T7: p95 rises >30% week-over-week with flat traffic → check tombstones and segment count first.
- T8: A retrieval feature ships without a recall harness → block release (R1).
- T9: Backup or restore is untested for the vector store → schedule a restore drill.
- T10: Any query path applies a filter after `search()` → flag as R3 violation.

## Anti-Patterns **(STANDARD)**

| Anti-Pattern ❌ | Why It Fails | ✅ Do Instead |
|---|---|---|
| ❌ "We'll use HNSW because it's the default" | HNSW's RAM cost at 100M+ vectors can exceed the whole infra budget | ✅ Compute memory first, then pick index and quantization tier |
| ❌ Filtering results in application code | Top-k ANN candidates rarely contain enough rows for selective predicates | ✅ Push the predicate into the engine; partition by tenant |
| ❌ Reusing one collection across model versions | Vectors from different spaces are incomparable; no error is raised | ✅ One space per collection with dual-write cutover |
| ❌ Reporting a single recall number from a benchmark | Benchmark queries are not your queries; recall is workload-specific | ✅ Measure on a versioned set of real queries with real filters |
| ❌ Tuning `k` down to hit latency | It changes the product answer, not just the speed | ✅ Tune search breadth (`ef_search`, `nprobe`) and measure recall |
| ❌ Ignoring deletes until the next rebuild | Tombstones inflate memory and quietly erode recall | ✅ Track deleted ratio and compact on a schedule |
| ❌ Treating vector cost as linear forever | Memory, replicas and rebuild time all step up with corpus size | ✅ Re-derive cost at every 10× and at each replication change |

## State Log **(QUICK)**

| Turn | Action | Decision | Risk Accepted | Mitigation |
|---|---|---|---|---|
| 1 | Profiled corpus | 42M vectors, 1024 dims, 3% daily churn | Sample may not represent peak | Re-profile after 30 days |
| 2 | Chose index | int8 HNSW, M=32, ef_search=128 | ~1 point recall loss vs float32 | Rerank top-50 with exact dot product |
| 3 | Built shadow index | Alias flip at 02:00 UTC | Brief dual-write cost | Watch write lag for 24h |

**Anti-Drift Check:** before closing, confirm the design note still names the recall floor, the p95 ceiling, the freshness SLA, the chosen operating point, and the $/1M-vector estimate. If any of the five is missing or stale, the design has drifted and the work is not done.

## Production Checklist **(STANDARD)**

- [ ] CR1 **Corpus profile:** count, dims, churn, filters recorded — Complete when the profile matches a live `count` query.
- [ ] CR2 **Recall set:** ≥200 labeled queries versioned — Complete when the harness runs from CI or a one-command script.
- [ ] CR3 **Operating point:** recall and p95 measured together — Complete when both clear their floors with ≥20% margin.
- [ ] CR4 **Filter proof:** every predicate returns k at production cardinality — Complete when tested with the largest tenant's filter.
- [ ] CR5 **Tenant isolation:** negative test exists — Complete when tenant A's query cannot return tenant B's row in CI.
- [ ] CR6 **Embedding provenance:** model, version, dims stored per vector — Complete when a query can filter by them.
- [ ] CR7 **Reindex runbook:** shadow build, dual-write, alias flip — Complete when a dry run finishes inside the freshness SLA.
- [ ] CR8 **Backfill idempotency:** content-hash IDs — Complete when a replayed batch creates zero duplicates.
- [ ] CR9 **Compaction schedule:** tombstone ratio tracked — Complete when the alert fires at 20% deleted.
- [ ] CR10 **Compression measured:** int8/PQ recall delta recorded — Complete when rerank recovers the loss or the loss is accepted.
- [ ] CR11 **Cost model:** $/1M vectors/month computed — Complete when it reconciles with last month's invoice within 15%.
- [ ] CR12 **Restore drill:** index rebuilt from source of truth — Complete when restore time is measured, not assumed.
- [ ] CR13 **Dashboards:** recall, p95, qps, tombstone ratio, memory, cost — Complete when each has an owner and a threshold.
- [ ] CR14 **Hybrid fusion:** RRF or calibrated weights — Complete when both retrievers contribute on a labeled set.

## What Good Looks Like **(QUICK)**

A design note that fits on two pages: corpus profile with real numbers, an engine choice defended by workload traits rather than popularity, a memory and cost calculation you can re-derive, and a measured recall/latency curve with the chosen operating point marked. Beside it, a runbook that rebuilds the index inside the freshness SLA and a dashboard where recall is a first-class graph next to p95.

**Signs of excellence:** recall regressions are caught by CI before users notice; reindexes are routine and reversible; cost per million vectors is a number the team knows without looking. **Signs of dysfunction:** "it seems to work" is the recall evidence; the index has never been rebuilt; the embedding model version is unknown; filtered queries return three results and nobody has counted.

## Verification Guardrails **(STANDARD)**

**Pre-generation:** confirm you have a vector count, a dimension, a recall floor, a p95 ceiling, and at least one real filter predicate. Without all five, any design is a guess — ask for them or label the output `[UNVERIFIED]`.

**Post-generation:** re-derive the memory figure from the formula; confirm every tuning claim carries a measured delta; check that every collection declares exactly one embedding space; confirm the reindex plan's build time is computed from measured throughput, not assumed.

- A tuning recommendation without a recall delta cannot ship.
- A collection without a model/version field cannot be trusted after the next upgrade.
- A filter applied outside the engine is a defect, not an optimization.

## Deliberate Practice **(STANDARD)**

| Level | Routine |
|---|---|
| Novice | Compute memory for 1M, 10M, 100M vectors at 768/1536 dims in float32, int8, PQ |
| Intermediate | Build one corpus twice with HNSW and IVF-PQ; plot recall vs latency for both |
| Advanced | Run a zero-downtime reindex with a model change on a live-like corpus; measure cutover lag |
| Expert | Design a multi-tenant sharded store where one whale tenant cannot degrade p99 for others |

- **Drill 1:** Take a real retrieval bug and write the recall test that would have caught it.
- **Drill 2:** Given a $/month budget, derive the largest corpus you can serve at R@10 ≥ 0.95.
- **Drill 3:** Break a filtered query by making the predicate 1% selective; fix it three ways and compare.
- **Drill 4:** Reconstruct a mixed-vector-space incident from logs and write the guard rule that prevents it.
- **Drill 5:** Read an ANN paper's parameter section and translate every parameter into a cost on your corpus.

## References **(QUICK)**

- `references/database-selection.md` — Engine comparison matrix, decision criteria, pgvector vs dedicated ANN, managed vs self-hosted trade-offs
- `references/index-types-and-tuning.md` — HNSW/IVF/PQ/DiskANN mechanics, parameter meanings, recall/latency curves, tuning procedure
- `references/embedding-pipelines.md` — Chunking, batching, dimension choices, idempotent upserts, model-version migrations
- `references/metadata-and-tenancy.md` — Pre/post-filter semantics, payload indexes, namespace-per-tenant, isolation tests
- `references/capacity-and-failure-modes.md` — Memory and cost formulas, build-time estimates, failure catalogue, runbooks
- **[VERIFIED]** — Every formula in `references/capacity-and-failure-modes.md` was recomputed and reconciled against a worked 100M-vector case in `examples/backtest/README.md` at authoring time (2026-12-11).
- **[UNVERIFIED]** — Vendor pricing, managed-service limits and index defaults named in these references are indicative as of 2026-12-11; re-quote and re-test against the live service before committing budget.

## Gotchas **(STANDARD)**

- **Failure mode:** the index answers confidently with stale vectors after an embedding upgrade — mixed spaces produce no error, only wrong neighbors. Cost signal: a silent quality regression costs $2,000-$5,000 in re-embedding and re-review before anyone notices.
- **When the workflow fails or breaks:** skip Phase 3 (prove it) and the design becomes a vendor brochure; recall is discovered by users. Cost signal: $1,500-$4,000 per month of mis-sized memory that was never measured.
- **Worst case:** post-filtering under a selective predicate returns near-empty results, the team "fixes" it by lowering the filter's strictness, and the product ships wrong answers. Cost signal: $2,500+ in rework once the semantics have to be restored.
- **Edge case:** an all-zeros or NaN vector from a failed embedding call poisons distance computations and can dominate a neighborhood. Cost signal: $600-$1,200 per debugging cycle to find a single bad row.
- **Deletes are not free** — tombstoned vectors still occupy memory and segments until compaction; a heavy-churn corpus silently doubles its RAM bill. Cost signal: $800-$3,000 per month of memory held by deleted rows.
- **`k` is a contract** — any component that silently reduces k to meet latency changes what the product can answer. Cost signal: $1,000+ per retuned downstream prompt that now lacks context.
- **Managed services hide the index** — you cannot tune what the vendor does not expose; verify that `ef_search`-equivalent, quantization and rebuild controls exist before committing. Cost signal: $3,000-$5,000 in migration effort when the control you need is missing.
