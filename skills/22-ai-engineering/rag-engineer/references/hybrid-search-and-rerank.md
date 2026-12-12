# Hybrid Search and Reranking

> Loaded on demand. Retrieval has two distinct jobs — find candidates broadly, then order them precisely. Different tools do each job well.

## 1. Why Hybrid

Dense embeddings capture meaning; lexical matching captures strings. Real corpora need both:

- A user asks "why does my upload fail with E4021" — dense retrieval blurs the code, BM25 nails it.
- A user asks "my files won't go through" — BM25 has no shared terms, dense retrieval finds the upload failure passage.
- Product names, SKUs, statute numbers, function names and error codes are lexical by nature.

Hybrid is the default for production corpora. Single-method retrieval is a deliberate simplification, justified only by eval evidence.

## 2. Fusion

Reciprocal rank fusion (RRF) is the safe default:

```
score(d) = sum over retrievers of 1 / (k + rank_i(d)),  k ≈ 60
```

Why RRF beats weighted score averaging: BM25 scores are unbounded and corpus-dependent, cosine similarity is bounded and model-dependent. Normalizing them requires calibration that drifts with every corpus change; ranks do not.

Tune only the candidate depth per retriever (typically 50-100 each), then fuse. Weighted fusion is justified only when one retriever is measurably stronger on your eval set and you can defend the weights with numbers.

## 3. Reranking

A cross-encoder reads query and passage together and scores relevance directly. It is far more precise than either retriever and far more expensive — cost is linear in candidates.

Operating rules:

- Rerank 25-100 candidates; keep 5-10 for the prompt.
- Set a hard timeout at roughly 80% of your latency slice and fail open to the fused order.
- Rerankers are multilingual only if the model says so; check the language slices on your eval set.
- Late-interaction models (ColBERT-style) sit between: better than bi-encoders, cheaper than cross-encoders, larger index.

Measure the lift as nDCG@10 before and after rerank. If it does not move, remove the reranker — you are paying latency for a feeling.

## 4. Latency Budget

A worked budget for a 400 ms p95 target:

| Stage | Budget |
|---|---|
| Query embedding | 20-40 ms |
| BM25 search | 5-15 ms |
| Dense ANN search | 10-40 ms |
| Fusion | < 5 ms |
| Rerank 50 candidates | 40-120 ms |
| Context assembly | < 10 ms |
| LLM generation | remainder |

Under a 150 ms budget, drop the reranker and cut k. Under 80 ms, consider caching frequent queries and precomputed embeddings for known intents.

## 5. Query Transformation

- **Rewriting:** expand acronyms and resolve pronouns against conversation history before retrieval.
- **Multi-query:** generate 2-3 paraphrases, retrieve for each, fuse. Lifts recall on vague questions; triples retrieval cost.
- **HyDE:** generate a hypothetical answer and embed it. Helps on sparse corpora, hurts on precise ones; measure.
- **Decomposition:** split multi-part questions into sub-queries, retrieve per part. Required for comparison questions ("how does X differ from Y").

Every transformation is a quality/cost trade. Add one at a time and keep it only if recall or groundedness moves on the frozen set.

## 6. Deduplication and Diversity

Near-duplicate chunks (mirrors, versioned copies, repeated boilerplate) crowd out diverse evidence. Apply:

1. Exact hash dedupe at ingestion.
2. Near-duplicate suppression at assembly (cosine above ~0.95, keep the newest version).
3. Optional maximal marginal relevance for exploratory questions where diversity beats redundancy.

Report duplicate rate as an ingestion metric. A corpus with 30% duplicates effectively has 70% of its context budget.
