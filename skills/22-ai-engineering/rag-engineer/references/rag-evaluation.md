# RAG Evaluation

> Loaded on demand. If a RAG change cannot be evaluated, it cannot be shipped safely. This file defines the minimum instrument.

## 1. The Golden Set

A case is: question, gold passage IDs, expected answer points, forbidden claims, and the corpus version it was written against.

| Slice | Share | Purpose |
|---|---|---|
| Factual lookup | 40% | Direct recall and citation accuracy |
| Procedural / how-to | 20% | Multi-chunk assembly and ordering |
| Comparison / multi-hop | 15% | Decomposition and diversity |
| Out-of-corpus | 15% | Refusal correctness |
| Ambiguous / conversational | 10% | Query rewriting and clarification |

Minimum viable set: 50 cases. Production: 150-300, refreshed quarterly from real user questions. Freeze a version; when it changes, the old numbers stop being comparable.

## 2. Retrieval Metrics

- **Recall@k** — fraction of questions whose gold passage appears in the top k candidates. This is the ceiling on everything else. Target: 0.90+ at k=20 for factual slices.
- **MRR** — mean reciprocal rank of the first gold passage. Sensitive to ranking quality near the top.
- **nDCG@10** — graded ranking quality after rerank. Use it to justify or remove a reranker.
- **Context precision** — share of retrieved passages that are actually relevant. Low precision wastes tokens and dilutes attention.

Report per slice. An aggregate recall of 0.88 that hides 0.61 on comparison questions is a misleading number.

## 3. Generation Metrics

- **Groundedness / faithfulness** — fraction of claims in the answer supported by the retrieved context. Score at claim level, not answer level; answer-level scoring hides the one invented number.
- **Answer relevance** — does the answer address the question, independent of correctness.
- **Citation precision** — fraction of cited chunk IDs that actually support the claim they are attached to.
- **Citation recall** — fraction of answer claims that carry a citation at all.
- **Refusal correctness** — out-of-corpus questions receive "insufficient evidence" rather than a guess.

## 4. LLM-as-Judge Done Properly

1. Write a rubric with 3-5 anchored levels and one worked example per level.
2. Label 50 answers by hand.
3. Run the judge on the same 50; compute agreement (Cohen's kappa, target ≥ 0.6 for production gating).
4. Revise the rubric where disagreements cluster; re-check.
5. Pin the judge model and version; re-calibrate when it changes.

An uncalibrated judge is a random number generator with good grammar. Never gate a release on a judge whose agreement with humans you have not measured.

## 5. Regression Gates

| Gate | Threshold | Blocks |
|---|---|---|
| Recall@20 | no drop > 2 points | chunker, embedding, index changes |
| nDCG@10 | no drop > 2 points | fusion and reranker changes |
| Groundedness | no drop > 3 points | prompt, model, context assembly |
| Refusal correctness | no drop > 5 points | prompt and corpus scope changes |
| p95 latency | within stated budget | any retrieval change |
| Cost per 1k queries | within stated ceiling | any change adding candidates or tokens |

Run the full set on every change to chunking, embeddings, fusion, reranker, prompt or model. For documentation-only changes, a smoke subset of 20 cases is enough.

## 6. What to Log Per Request

```
query, rewritten_query, candidates (ids + scores), fused_order,
reranked_order, context_ids_in_prompt_order, context_tokens,
answer, citations, grounded_claims, latency_ms, cost_usd, index_version
```

This log is what makes failure diagnosis a lookup instead of an investigation. Without `candidates` and `context_ids_in_prompt_order`, every wrong answer becomes an argument.

## 7. Cadence

- **Per change:** frozen set, automatic, blocking.
- **Weekly:** sample 30 live conversations, label failures, add hard cases to the set.
- **Quarterly:** full re-baseline including corpus refresh and judge recalibration.
