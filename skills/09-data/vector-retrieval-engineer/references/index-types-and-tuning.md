# Index Types and Tuning

Every ANN index is a lossy shortcut to nearest-neighbour search. Know what it discards and how the
knob moves the recall/latency/memory triangle.

## Index families

| Index | Structure | Memory | Build | Best at | Main failure |
|---|---|---|---|---|---|
| Flat | Exhaustive scan | N × D × bytes | None | < 1M, exactness | Latency |
| IVF-Flat | k-means lists + scan `nprobe` | Vectors + centroids | Medium | Large, batch-tolerant | List imbalance, edge vectors |
| IVF-PQ | Lists + product-quantized residuals | Very low (m bytes/vector) | Medium | Billion-scale, cost-first | Recall loss 3-10 points |
| HNSW | Multi-layer proximity graph | High (vectors + ~2·M·4 bytes/vector) | Slow, RAM-hungry | Low latency, high recall | Memory; filter collapse |
| DiskANN | Graph on SSD, compressed in RAM | Low RAM + SSD | Medium | 1B+, cost-first | Tail latency on cold pages |
| LSH | Hash buckets | Low | Fast | Streaming approximations | Poor recall at scale |

## Parameters that matter

**HNSW**
- `M` (links per node): 16 default, 32 for high-dim or high-recall. Memory grows linearly with M.
- `ef_construction`: build-time candidate list; 100-400. Higher = better graph, slower build.
- `ef_search`: query-time breadth; must be ≥ k. The single knob for the recall/latency trade.
- Rule: raise `ef_search` until recall plateaus, then back off to 1.2× the knee.

**IVF**
- `nlist`: number of lists; ≈ `4·sqrt(N)` is a common start (100M → ~40k lists).
- `nprobe`: lists scanned per query; 1-5% of `nlist` typical. Recall rises with nprobe.
- Rebuild after large inserts: new vectors cluster poorly against stale centroids.

**PQ**
- `m`: subquantizers; `dims / m` values per subquantizer. More m = better recall, more bytes.
- `nbits`: 8 is standard. 96 bytes/vector (m=96, nbits=8) at 1536 dims is ~16× compression.
- Always pair heavy PQ with a rerank stage over 3-5× candidates using full-precision vectors.

## Memory arithmetic (float32 unless stated)

```
raw      = N × D × 4 bytes
int8     = N × D × 1 byte
PQ       = N × m bytes
HNSW     = raw + N × 2 × M × 4 bytes (graph) × ~1.3 overhead
```

For 100M × 1536: raw ≈ 614 GB; int8 ≈ 154 GB; PQ(m=96) ≈ 9.6 GB; HNSW graph at M=32 ≈ 26 GB.
That single table usually decides the architecture before any benchmark runs.

## Tuning procedure

1. Build on a 5-10% sample with production filters.
2. Sweep `ef_search` (or `nprobe`) across 5 values; record recall@k and p95 at target qps.
3. Plot the curve; choose the operating point at the knee plus 20% margin.
4. Re-run with the most selective production filter enabled.
5. Record the chosen point, the curve, and the date in the design note.
6. Re-measure after any change to quantization, corpus size (+2×), or embedding model.

## Signals that the index is wrong, not mistuned

- Recall plateaus well below floor no matter the breadth → wrong index family or stale vectors.
- Latency collapses under a filter → post-filtering or graph disconnection.
- Recall degrades week over week with a static corpus → tombstone accumulation.
- Build time grows superlinearly → segment count or list imbalance; compact first.
