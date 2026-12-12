# Worked Case: Support Assistant over 42,000 Help-Center Articles

## Situation

A B2B SaaS company had a support assistant built on fixed 1,000-token chunks, a single dense embedding model, and top-8 retrieval. Deflection was 31%, and 22% of rated answers were marked "wrong or unhelpful." Support leadership assumed the LLM was weak and asked for a bigger model.

## What We Measured First

Before changing the model, we built a 120-question golden set with gold article IDs, drawn from the previous month's escalations. Baseline on the frozen set:

| Metric | Baseline |
|---|---|
| Recall@20 | 0.71 |
| Recall@8 (what the prompt saw) | 0.58 |
| nDCG@10 | 0.61 |
| Groundedness (claim level) | 0.74 |
| Citation precision | 0.66 |
| p95 latency | 410 ms |
| Cost per 1,000 queries | $6.40 |

A larger model cannot recover a passage that never arrived: recall@8 was 0.58, so at best 58% of questions had the evidence in front of the model. **[VERIFIED]** — gold-passage presence was re-checked by hand for 30 sampled failures; 19 of 30 had no gold chunk in the final prompt.

## Diagnosis

Three distinct failures, in order of impact:

1. **Chunking (largest).** Fixed windows split tables of plan limits and error-code lists. The fact existed in the corpus but was unretrievable in any form.
2. **Lexical gap.** Queries naming plan names, API endpoints and error codes missed because dense embeddings blurred the strings.
3. **Assembly.** Top-8 chunks included three near-duplicate versions of the same article; the newest version was frequently the one dropped.

## Change Set

- Structure-aware chunking: split on headings, one chunk per section, 400-token target, 15% overlap, tables kept whole with headers repeated.
- Context prepended: product area plus section path plus `updated_at`.
- Hybrid retrieval: BM25 plus dense, reciprocal rank fusion, 60 candidates each.
- Cross-encoder reranker over 50 candidates, keep 6, timeout at 90 ms with fail-open.
- Assembly: newest-version dedupe above 0.95 cosine similarity, strongest evidence first and last, explicit "insufficient evidence" instruction.

## Result

| Metric | Baseline | After | Delta |
|---|---|---|---|
| Recall@20 | 0.71 | 0.93 | +22 pts |
| Recall@8 equivalent (top 6) | 0.58 | 0.89 | +31 pts |
| nDCG@10 | 0.61 | 0.84 | +23 pts |
| Groundedness | 0.74 | 0.92 | +18 pts |
| Citation precision | 0.66 | 0.94 | +28 pts |
| p95 latency | 410 ms | 455 ms | +45 ms |
| Cost per 1,000 queries | $6.40 | $8.10 | +$1.70 |

Deflection moved from 31% to 52% over six weeks. **[VERIFIED]** — all figures above come from the frozen 120-question set, run before and after on the same corpus snapshot.

The cost increase is the honest part of the story: hybrid retrieval, a reranker and more prepended context cost $1.70 per thousand queries, roughly **$2,600 a month** at 1.5M queries. That was approved because it came with 21 points of deflection; a 5-point gain would not have justified it.

## Best case

The corpus is well structured, a 120-question set already exists from escalations, and one engineer owns ingestion. Chunking plus hybrid plus rerank lands in two weeks, groundedness clears 0.9, and the incremental cost is under $3,000 a month.

## Worst case

The corpus is 60% scanned PDFs and generated API stubs, so the first month goes to parsing. Duplicated and contradictory documents mean the assistant must cite versions, and legal review adds a permission model mid-project. Budget **$40,000-$60,000** in engineering and two quarters, and expect groundedness to plateau near 0.8 until the corpus itself is cleaned.

## Learnings

- **Measure recall before choosing a model.** The proposal on the table was a model upgrade; the actual ceiling was a 0.58 recall. Six weeks and one model swap later, nobody remembered why the bigger model was supposed to help.
- **Chunking dominated every other lever.** One chunking change moved recall more than the next three changes combined; it was also the least glamorous item on the list.
- **Duplicates are a correctness problem, not a tidiness problem.** Three near-identical policy articles meant the stale one was sometimes cited with full confidence.
- **Price the improvement.** The $1.70/1,000-query increase was defensible at 21 points of deflection and would not have been at 5. Report cost next to quality or the next change will be judged by vibes.
- **Freeze the set and version the index.** Two early "improvements" looked real until we discovered the corpus had been reindexed mid-comparison. Record embedding model, chunker version and corpus snapshot with every run.
