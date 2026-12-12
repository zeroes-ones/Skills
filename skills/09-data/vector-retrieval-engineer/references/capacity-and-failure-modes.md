# Capacity and Failure Modes

Vector infrastructure is memory-bound, and memory is the cost. Model it before you build, and keep
the failure catalogue beside the dashboard.

## Memory model

```
bytes_per_vector = dims × bytes_per_dim            # 4 float32, 1 int8, m PQ subquantizers
index_bytes      = N × bytes_per_vector
graph_bytes      = N × 2 × M × 4 × 1.3             # HNSW only
total            ≈ (index_bytes + graph_bytes) × replication_factor + overhead (10-20%)
```

Worked 100M × 1536:

| Representation | Vectors | Graph (M=32) | Total ≈ |
|---|---|---|---|
| float32 | 614 GB | 26 GB | 720+ GB |
| int8 | 154 GB | 26 GB | 200 GB |
| PQ m=96 | 9.6 GB | 26 GB | 40 GB |

The PQ row is why billion-scale search is possible; the recall cost is recovered with rerank.

## Build time

- Measure throughput on a 1M-vector sample: vectors/second including embedding if applicable.
- Full build time ≈ `N / throughput × (1 + overhead)`; add 30% for compaction and warmup.
- Rebuild must fit inside the freshness SLA minus a safety margin. If it does not, shard the build
  or move to incremental upserts.

## Cost model

```
monthly = (RAM_GB × $/GB-month) + (storage_GB × $/GB-month)
        + (replicas − 1) × primary + rebuild overhead + embedding tokens
```

Recompute at every 10× corpus growth and at every replication change. A number the team cannot
re-derive is a number that will surprise finance.

## Failure catalogue

| Failure | Mechanism | Early signal | Mitigation |
|---|---|---|---|
| Mixed vector spaces | Model upgrade wrote into the live collection | Recall drops with no latency change | New collection + dual-write (R4) |
| Post-filter under-return | Top-k candidates lack matches | Result count < k on selective filters | Engine pre-filter; partition |
| Tombstone bloat | Deletes leave segments unmerged | Deleted ratio > 20%; memory flat while rows fall | Compaction schedule; rebuild |
| Graph disconnection | Very selective pre-filter splits HNSW | Recall collapses only when filter present | Partition or sub-collection per filter |
| OOM on build | float32 HNSW over RAM budget | Build container restarts near completion | Quantize first; build shards sequentially |
| Replica lag | Async replication under write burst | Reads stale by minutes | Freshness metric; route reads to primary for recent writes |
| Bad vector row | NaN/zero-norm from failed embedding | One query returns nonsense neighbors | Validate on write; alert on any |
| Duplicate vectors | Non-idempotent backfill retry | Count grows without source growth | Content-hash IDs; dedupe job |
| Alias flip error | Alias points at incomplete index | Recall drop exactly at cutover | Warm + smoke test before flip; one-command rollback |
| Cost drift | Replicas added silently | Bill grows faster than corpus | Cost review at each 10× and each replica change |

## Runbook skeleton

1. **Detect:** recall alert, p95 alert, result-count alert, or cost alert.
2. **Contain:** for recall, pin the last known-good alias; for leak, disable shared read path.
3. **Diagnose:** check model/version uniformity, deleted ratio, filter selectivity, replica lag.
4. **Fix:** apply the matching mitigation; never change two variables at once.
5. **Verify:** rerun the labeled recall set and the filtered-query test.
6. **Record:** update the state log with the knob, the delta and the risk accepted.

## Capacity review questions

- What is the corpus in 12 months at current growth, and does the representation still fit?
- What is the rebuild time then, and does it still fit the freshness SLA?
- Which tenant will become the whale, and what happens when it does?
- What is the rollback path if the next index build is 20% slower than predicted?
