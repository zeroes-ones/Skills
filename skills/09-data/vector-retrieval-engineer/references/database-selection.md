# Vector Database Selection

Selection is a workload-matching exercise, not a popularity contest. Score each candidate on the
five traits below, then choose the cheapest engine that clears the recall and latency floors.

## The five traits that decide it

| Trait | Why it decides | How to measure |
|---|---|---|
| Vector count × dims | Determines whether the index fits in RAM | `N × D × bytes_per_dim` |
| Filter shape | Pre-filter support and selectivity handling vary wildly | Cardinality of every predicate at production scale |
| Hybrid need | Sparse+BM25+dense fusion is first-class in some engines, bolted on in others | Does it expose lexical retrieval or only vectors? |
| Tenancy | Namespace/quota support or you build it | Is isolation enforced by the engine or by your code? |
| Ops appetite | Self-hosted ANN is a 24/7 responsibility | Who pages at 03:00? |

## Candidate families

- **pgvector / Postgres extension.** Wins when rows and filters already live in Postgres and the
  corpus is under ~5-10M vectors. `HNSW` and `IVFFlat` indexes; exact SQL filters; transactional
  consistency with source rows. Weakness: index build memory and p95 under concurrency; no native
  hybrid unless you add `tsvector` and fuse in SQL.
- **pgvectorscale / StreamingDiskANN.** Extends Postgres to larger corpora with disk-resident
  graphs. Consider when you want one datastore and the corpus outgrew RAM.
- **Qdrant / Weaviate / Milvus.** Dedicated ANN services with payload filters, sparse vectors and
  multi-tenancy primitives. Choose on operational maturity and filter semantics, not feature lists.
- **Vespa.** Retrieval-first engine with strong ranking and hybrid; heavier to operate, excellent
  when ranking logic is the product.
- **Managed services (Pinecone, cloud vector offerings, Turbopuffer).** Buy latency and zero ops;
  give up tuning depth. Verify which knobs exist before committing (see Gotchas in SKILL.md).
- **Embedded / file-based (LanceDB, Chroma, SQLite extensions).** Right for single-process apps,
  notebooks and edge; wrong for concurrent multi-tenant serving.

## Trade-off matrix

| Criterion | pgvector | Dedicated ANN | Managed | Disk ANN |
|---|---|---|---|---|
| Ops burden | Low (existing DB) | Medium-High | Lowest | Medium |
| Filter semantics | SQL-exact, index-assisted | Payload pre-filter | Varies | Payload pre-filter |
| Max practical scale | ~10M in RAM | 100M+ sharded | Vendor-defined | 1B+ |
| Cost at 100M | High (RAM) | Medium | Highest per unit | Lowest |
| Tuning depth | Medium | High | Low | High |
| Hybrid support | Manual | Native (some) | Varies | Manual |

## Selection procedure

1. Compute the float32, int8 and PQ memory footprints for the 12-month corpus size.
2. List every production predicate with its cardinality; test whether the engine pre-filters.
3. Confirm the engine exposes the tuning knobs you need: search breadth, quantization, rebuild.
4. Run the same 200-query labeled set against a 5-10% sample on two finalists.
5. Price both at target scale including replicas, backups and rebuild headroom.
6. Choose, and write down which trait decided it — the note is what lets a future team revisit.

## Anti-selection heuristics

- Do not choose an engine by benchmark QPS; benchmark corpora are uniform and your queries are not.
- Do not choose managed before confirming that rebuild and quantization controls exist.
- Do not choose "one datastore for everything" past the point where p95 misses the SLO.
- Do not migrate engines to fix a recall problem that a filter bug caused.
