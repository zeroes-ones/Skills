# Embeddings and Indexes

> Loaded on demand. Model choice and index choice are separate decisions with separate costs: one is quality per token, the other is recall per millisecond.

## 1. Choosing an Embedding Model

Leaderboards are a starting filter, not a decision. Evaluate candidate models on your own frozen question set:

1. Build 50 questions with gold passage IDs.
2. Embed the corpus with each candidate.
3. Measure recall@20 and nDCG@10 per candidate.
4. Record dimension, storage, query latency and per-million-token price.

Choose the cheapest model whose recall is within 2 points of the best. A model that wins the leaderboard by 1 point and costs 4× is a bad trade at scale.

## 2. Properties That Matter

- **Asymmetric models** expect different prefixes for queries and documents (`query:`, `passage:`). Omitting them silently costs several recall points.
- **Max input length** truncates silently. A 512-token model quietly discards the tail of an 800-token chunk; verify with a long-chunk probe.
- **Normalization:** if the model card says normalize, normalize; cosine on unnormalized vectors is not cosine.
- **Multilingual coverage:** a corpus with 15% non-English documents needs a model evaluated on that slice, not on the aggregate.
- **Dimension:** 1536 vs 3072 doubles storage and slows exact search. Matryoshka models allow truncation if recall holds.

## 3. Index Families

| Index | Strength | Cost | Watch |
|---|---|---|---|
| HNSW | Low latency, high recall | Memory-resident graph | `m` and `ef_search` trade recall for latency |
| IVF-Flat | Memory efficient at scale | Needs training, recall varies by cluster | `nprobe` must be tuned per corpus |
| IVF-PQ | Very large corpora, compressed | Quantization loss | Measure recall after compression, not before |
| Flat / brute force | Exact, simple | Linear scan | Viable under roughly 100k vectors |
| BM25 / sparse | Exact tokens, interpretable | Cheap | Vocabulary mismatch on paraphrase |

Production default: HNSW for dense plus a BM25 or sparse index for lexical, queried together.

## 4. Tuning HNSW

- `m` (edges per node): 16-32 typical; higher improves recall and memory.
- `ef_construction`: 100-200; build-time only.
- `ef_search`: raise until recall plateaus; it is the live latency dial.
- Always report **recall against exact search** at your chosen `ef_search`. An ANN index that quietly dropped to 0.82 recall is a quality regression nobody attributed to the index.

## 5. Namespaces and Filters

- One namespace or collection per tenant or corpus slice; it makes reindexing, deletion and deletion-on-request tractable.
- Metadata filters must be applied **inside** the ANN query. Post-filtering top-k starves results when the filter is selective and leaks ranking signal across permissions.
- Test selective filters explicitly: a tenant with 0.1% of the corpus is where filtered ANN recall collapses.

## 6. Embedding Migration

Vectors from two models are not comparable. A safe migration:

1. Build the new index alongside the old one with a new namespace.
2. Re-embed the full corpus, not a sample.
3. Run the frozen question set against both; compare recall@20 and nDCG@10.
4. Shift traffic by percentage, keeping the old index warm.
5. Keep the old index until the new one has served a full freshness cycle.

Record embedding model, dimension, chunker version and corpus snapshot with every eval result. Numbers without that tuple are not comparable and should not be quoted.
