# Failure Diagnosis

> Loaded on demand. Every wrong answer is one of five failures. Name it with evidence before changing anything.

## 1. Taxonomy

| Class | Definition | First measurement |
|---|---|---|
| Retrieval miss | Gold passage not in top-k candidates | Recall@k for that question |
| Ranking miss | Gold passage retrieved but below the context cut | Rank position of gold passage |
| Context-assembly loss | Gold passage retrieved and ranked, but dropped by dedupe, truncation or ordering | Compare candidate order to prompt order |
| Generation failure | Gold passage in the prompt, answer contradicts or adds claims | Groundedness at claim level |
| Corpus defect | Passage absent, stale, duplicated or unparseable | Ingestion manifest and freshness lag |

Two adjacent classes are often confused: a **ranking miss** looks like a retrieval miss if you only log the final prompt, and a **corpus defect** looks like a generation failure if you never check whether the passage exists at all.

## 2. Triage Procedure (10 minutes)

1. Take the exact user query and the exact answer.
2. Run the query against the index with the same filters; capture top 50 IDs and scores.
3. Is a gold or near-gold chunk in the list? If no → retrieval or corpus defect.
4. If yes, find its rank. Is it inside the number of candidates that survived into the prompt? If no → ranking or context-assembly loss.
5. If yes, read the final prompt. Is the passage present verbatim? If no → assembly loss (dedupe/truncation).
6. If yes, read the answer claim by claim against the passage. Any unsupported claim → generation failure.

Record the classification with the request ID. The distribution over a week tells you where to invest; individual arguments tell you nothing.

## 3. Common Root Causes by Class

**Retrieval miss**
- Chunk destroyed the fact (table split, heading detached)
- Vocabulary gap and no lexical retriever
- Filter too tight (tenant, date, language)
- Query rewrite dropped the discriminating term
- Embedding model truncating long chunks silently

**Ranking miss**
- No reranker, or reranker candidate cap too low
- Fusion weights dominated by the weaker retriever
- Boilerplate chunks outranking substantive ones

**Context-assembly loss**
- Dedupe removed the correct version and kept the stale one
- Token budget truncated from the bottom, where the evidence sat
- Ordering put the strongest passage in the middle

**Generation failure**
- Prompt permits answering from prior knowledge
- No citation requirement, so claims go unattributed
- Too many passages, model attends to the wrong one
- Conflicting passages with no instruction about recency or authority

**Corpus defect**
- Source changed schema; parser silently produced empty text
- Reindex lag beyond the freshness SLA
- Duplicate versions with no `updated_at` tiebreak

## 4. Instrumentation Checklist

- [ ] Candidates with scores logged before and after fusion
- [ ] Prompt-order chunk IDs and token counts logged
- [ ] Index version and embedding model recorded per request
- [ ] Ingest counts and parse-failure counts recorded per run
- [ ] Freshness lag exported as a metric with an alert
- [ ] Eval set questions carry gold passage IDs that survive reindexing

## 5. Worked Diagnosis

Symptom: "Answers about refund windows are wrong 30% of the time."
Evidence: recall@20 = 0.94; gold chunk rank after fusion = 3; prompt order = positions 4 and 5 of 5; token count 6,800 of 8,000.
Diagnosis: ranking/assembly, not retrieval. The reranker cap was 10 while the assembler kept 5, and dedupe dropped the newer policy version because the old one scored higher.
Fix: keep newest version on near-duplicates, rerank 50, keep 6, place strongest first and last. Result: groundedness 0.78 → 0.91 on the refund slice.

The general lesson: the fix was two lines in assembly plus one policy in dedupe, and it was only findable because candidates and prompt order were logged.
