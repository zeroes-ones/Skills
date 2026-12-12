# Embedding Pipelines

The index is only as good as the vectors fed to it. Pipelines fail on chunking, idempotency, and
model-version discipline — usually in that order.

## Stages

1. **Extract** source rows with a stable `source_id` and a monotonic `updated_at`.
2. **Chunk** into retrieval units; keep `chunk_index` and the parent `source_id`.
3. **Normalize** text (whitespace, encoding, boilerplate removal) with one deterministic function.
4. **Embed** in batches with retry and rate-limit handling.
5. **Validate** the vector: fixed dimension, finite values, non-zero norm.
6. **Upsert** with a deterministic ID and the model metadata.
7. **Record** counts, failures and lag; alert on lag against the freshness SLA.

## Chunking

| Strategy | Use when | Watch out |
|---|---|---|
| Fixed tokens with overlap | Default for prose | Splits tables and code |
| Structural (headings, sections) | Docs, contracts, code | Uneven lengths; cap long sections |
| Semantic / sentence-window | Q&A, support content | Costlier; needs evaluation |
| One vector per row | Short records (tickets, products) | Long rows lose detail |

Chunk size is a retrieval decision: 256-512 tokens is a common starting range, but validate against
the recall set rather than a blog post.

## Identity and idempotency

```
vector_id = sha256(source_id + ":" + chunk_index + ":" + model + ":" + model_version)
```

- Re-running a batch must be a no-op, never a duplicate.
- Store `source_id`, `chunk_index`, `model`, `model_version`, `dims`, `content_hash`, `updated_at`
  as filterable metadata on every vector.
- Deletes propagate by `source_id`; orphaned chunks are a corpus defect and inflate cost.

## Dimensions

- 1536 or 1024 dims dominates cost; 256-512 is often enough after evaluation.
- Matryoshka models allow truncation: embed at full size, truncate to 512/256, renormalize, then
  measure recall. Typical loss is small; measure it, never assume.
- Changing dimensions means a new collection — the space changes even when the model family does not.

## Model version migrations

1. Freeze the current version as `vN`; write it on every existing vector if not already present.
2. Create collection `vN+1` with the new model's dimension and index params.
3. Dual-write: every new or updated document is embedded for both spaces.
4. Backfill `vN+1` from source with idempotent IDs; track progress by `source_id` watermark.
5. Evaluate both spaces on the labeled query set; compare recall and downstream answer quality.
6. Flip the read alias per cohort or tenant; keep `vN` readable for rollback.
7. After the rollback window, delete `vN` and stop dual-writing.

Never embed old and new vectors into the same collection. Distances between spaces are meaningless
and the failure is silent.

## Operational metrics

- Embedding lag (source `updated_at` → vector visible): compare against freshness SLA.
- Failure rate by stage; retries must not double-write.
- Tokens embedded per day × price = the re-embedding budget.
- Null/NaN/zero-norm vector count: should be zero, alert on any.
- Coverage: distinct `source_id` in the index / distinct `source_id` in the source table.
