# Metadata and Tenancy

Filters are where vector search stops being a math problem and becomes a database problem. The
engine either applies the predicate while traversing the index or it does not — and the difference
is a factor of 100 in result count.

## Filter semantics

| Mode | How it works | Consequence |
|---|---|---|
| **Pre-filter** | Engine restricts the candidate set before/during graph traversal | Correct k, predictable latency; graph can disconnect on very selective filters |
| **Post-filter** | Engine returns top-k, you drop non-matching rows | Under-returns badly: 1% selectivity on k=10 yields ~0 rows |
| **Partition / namespace** | Physical or logical split by a high-cardinality key (tenant) | Best isolation and latency; costs per-namespace overhead |
| **Over-fetch** | Request `k / selectivity` candidates, filter after | Works only with a documented factor and a fallback |

Rule R3: the default is engine-side pre-filter. Over-fetch is allowed only when the engine cannot
pre-filter, the selectivity is known, and the factor is written down.

## Filter cardinality guide

- **High selectivity (≥50%)** — safe to pre-filter in any engine.
- **Medium (5-50%)** — pre-filter; verify graph traversal still reaches k.
- **Low (<5%)** — partition or materialize a sub-collection; pre-filtering a graph on 1% often
  disconnects nodes and returns fewer than k.
- **Single-tenant predicate** — almost always a namespace/partition, not a payload filter.

## Payload index design

- Index only predicates that appear in production queries; every payload index costs write time.
- Keep payloads small: `tenant_id`, `doc_type`, `source_id`, dates, and a few categorical flags.
- Do not store full document text in the payload; store a pointer.
- Range filters (dates) need a range-capable payload index, not a keyword field.

## Multi-tenancy

| Model | Isolation | Cost | Use when |
|---|---|---|---|
| Shared collection + `tenant_id` filter | Logical only; code must always apply it | Lowest | Thousands of small tenants, engine pre-filters well |
| Namespace / partition per tenant | Stronger; quota-able | Medium | Hundreds of tenants, some large |
| Collection per tenant | Strongest; separate index params | Highest | Regulated or very large tenants |
| Cluster/shard per tenant | Physical | Highest | Enterprise contracts with residency needs |

Requirements for any model:
- Every query builder injects `tenant_id` from authenticated context, never from user input.
- A negative test queries as tenant A for tenant B's known document and asserts zero results.
- Per-tenant quotas: vector count, qps, and rebuild priority.
- Whale detection: one tenant above ~20% of the corpus gets its own shard or namespace.

## Deletion and tenancy

Deletion must be scoped by `tenant_id` as well as `source_id`; a delete without the tenant predicate
is a cross-tenant availability bug waiting to happen. Verify that deletes are hard deletes or
tombstones with a compaction schedule — "deleted" rows that still occupy memory are a privacy and a
cost problem at once.

## Test set for filters

1. Each predicate alone at production cardinality.
2. The most restrictive combination used by the largest tenant.
3. A tenant with zero matching rows (must return empty, not error).
4. A predicate on a field that does not exist (must not widen the search).
5. Cross-tenant negative case, run in CI.
