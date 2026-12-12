---
name: rag-engineer
description: "Use when building retrieval-augmented generation: corpus and chunking design, embedding and index choice, hybrid search and reranking, context assembly and citation, RAG evaluation (recall, groundedness), and failure diagnosis. Handles freshness, access control, and cost. Do NOT use for vector database operations alone (vector-retrieval-engineer), prompt engineering without retrieval (llm-engineer), or model fine-tuning (fine-tuning-engineer)."
author: "Sandeep Kumar Penchala"
type: ai-engineering
status: draft
version: "1.0.0"
updated: 2026-12-11
tags: [rag, retrieval, embeddings, chunking, reranking, evaluation, semantic-search]
license: MIT
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples: [skills/22-ai-engineering/rag-engineer/examples/backtest]
  consumes_from: [llm-engineer, data-engineer, vector-retrieval-engineer]
  feeds_into: [agent-eval-pipeline, ai-engineer]
token_budget: 3500
---

# RAG Engineer

> **Portability target:** Spec-level. This skill encodes retrieval design, evaluation and failure diagnosis, not one vendor's stack. Index names, rerankers and metrics appear as interchangeable examples; every rule holds with a different vector store, embedding model or LLM.

Retrieval-augmented generation fails in two very different places, and conflating them is the most expensive mistake in the field. Either the right passage never reached the model (a retrieval failure), or it reached the model and the model answered anyway (a generation failure). Each has its own metrics, its own fixes, and its own bill. This skill owns the whole path — corpus to chunk to index to rerank to prompt to citation — and the measurement that tells you which half is broken.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | "Build a RAG assistant over our docs / tickets / wiki" | **Corpus Contract** — Core Workflow Phase 1, then Tree 1 |
| A2 | Answers are wrong, vague, or cite nothing usable | **Failure Triage** — Tree 3 before any code change |
| A3 | "Chunks are too small / too big / split mid-table" | **Chunk Design** — Tree 1, `references/corpus-and-chunking.md` |
| A4 | "Which embedding model / vector index should we use?" | **Index Choice** — Tree 2, `references/embeddings-and-indexes.md` |
| A5 | Keyword search misses error codes, or semantic search misses paraphrase | **Hybrid + Rerank** — `references/hybrid-search-and-rerank.md` |
| A6 | "How do we know it got better?" | **Eval Harness** — `references/rag-evaluation.md` |
| A7 | Multi-tenant or role-restricted corpus | **ACL Filtering** — Ground Rules R6, then Tree 2 |

### Intent Route Questions

1. Who asks the questions, and what does a correct answer look like — a fact, a procedure, a quote, a decision?
2. What is the corpus, how often does it change, and who is allowed to see each document?
3. What is the latency budget (p95 ms) and cost ceiling per 1,000 queries?
4. Is there an existing question set with known correct passages, or do we build one first?

## Anti-Rationalization **(QUICK)**

**AR-01 Demo is not evaluation:** You CANNOT ship a retrieval change validated by trying a handful of queries. Five cherry-picked questions prove the demo, not the system; a 50-question golden set with gold passage IDs is the minimum evidence that anything improved.

**AR-02 Blame the model last:** You CANNOT call an output a hallucination until you have checked whether the gold passage was in the retrieved context. Without that check you will spend weeks on prompt tuning for a chunking bug, and the wrong fix costs more than the bug.

**AR-03 More context is not more grounded:** You CANNOT fix a wrong answer by raising top-k alone. Extra passages dilute attention, push the relevant chunk into the middle of the window, and add cost; groundedness is measured, not assumed.

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Every retrieval change ships with a before/after metric on a frozen question set | A chunking, embedding, index or rerank change proposed with no eval run | Block the change; build or reuse the question set first |
| R2 | Gold passage present before generation is blamed | "The model is hallucinating" stated without a recall check | Run recall@k for that question; label the failure as retrieval or generation |
| R3 | Every chunk carries provenance and access tags | A chunk without source URI, version, and ACL tags | Re-index before serving; untagged chunks are unservable |
| R4 | Chunk size and overlap are measured, never defaulted | A copied `chunk_size=1000, overlap=200` with no comparison | Test 3 sizes on the eval set; record the winner and why |
| R5 | A retrieval latency budget exists in p95 milliseconds | Design discussion with no budget number | State the budget, then choose index and reranker to fit it |
| R6 | Access filters apply inside the query, not after top-k | ACLs applied by filtering results in application code | Push the filter into the index query; post-filtering leaks and under-recalls |
| R7 | Index staleness has an SLA and a lag metric | "We reindex sometimes" | Define cadence, lag alert and the maximum acceptable staleness |

## Anti-Hallucination

- **Admit uncertainty** — When you do not know a corpus's structure, say so and inspect a sample of documents instead of assuming clean markdown.
- **Flag your knowledge cutoff** — Embedding models, index features and reranker leaderboards move monthly; state that rankings must be re-measured on the customer's own data.
- **Never guess security** — Access control in RAG is a data-leak boundary; if ACL semantics are ambiguous, default to deny and escalate rather than infer permissions.
- **[VERIFIED]** — Every recall, groundedness and latency number you report must come from a named eval run or a measured trace, tagged `[VERIFIED]`; otherwise mark it `[UNVERIFIED]` and say what would verify it.

## The Expert's Mindset **(QUICK)**

RAG engineers think in two loops, not one. The **retrieval loop** asks whether the evidence the model needs is reachable and rankable; the **generation loop** asks whether the model used the evidence it was given. A senior practitioner instruments both separately, because the fixes are disjoint: chunking, embeddings, query rewriting and filters live in one loop; prompt grounding, citation requirements and context ordering live in the other.

The second discipline is **corpus honesty**. Most "RAG quality" problems are corpus problems — duplicated pages, stale versions, tables flattened into unreadable text, documents whose headings carry the meaning that the chunker threw away. The best practitioners spend their first day reading fifty random documents and their first week building the question set, not tuning a reranker.

The third is **budget thinking**. Retrieval is a latency-and-cost contract: every extra candidate, reranker call and thousand tokens of context is money and milliseconds on every query, forever. Experts choose the cheapest architecture that clears the quality bar on the eval set, then defend that bar against feature creep.

### What RAG Masters Know **(STANDARD)**

- **Chunking is a modelling decision, not a preprocessing step.** The chunk defines the unit of retrievability and the unit of citation; splitting mid-table makes a fact permanently unreachable.
- **Recall@k is a ceiling on answer quality.** If the gold passage is not in the candidate set, no prompt, model or temperature can recover it; measure recall before generation quality.
- **Hybrid wins on real corpora.** Dense retrieval handles paraphrase and intent; BM25 handles error codes, product names, IDs and rare tokens. Fusing both beats either on almost every production corpus.
- **Rerankers buy precision cheaply.** A cross-encoder over 50 candidates typically lifts top-5 precision for tens of milliseconds; the cost is linear in candidates, so cap them.
- **The middle of the context is where evidence goes to die.** Order matters: strongest passages first and last, duplicates removed, and an explicit "insufficient evidence" path.
- **Grounding is a citation contract.** A claim without a resolvable source ID is an assertion, and assertions are exactly what the user cannot verify.

### When to Break Your Own Rules **(DEEP)**

<!-- DEEP: 10+min -->
Two cases justify shortcuts. A **single-document, single-user** assistant with a 20-page corpus can skip the vector index entirely and put the whole document in context — retrieval infrastructure is pure overhead below roughly 30k tokens of stable corpus. A **hard-latency** path (voice, autocomplete) may drop the reranker and use hybrid-only retrieval with a smaller k, accepting lower precision for a 60 ms budget. Both shortcuts are legitimate only when the eval set confirms the quality loss is inside tolerance, and both must be revisited when the corpus or the budget changes.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What the practice looks like |
|-------|-------|------------------------------|
| L1 Apprentice | One corpus, one assistant | Fixed-size chunks, one embedding model, top-k into the prompt, manual spot checks |
| L2 Practitioner | Product feature, weekly corpus changes | Structure-aware chunks with metadata, hybrid retrieval, a 50-question eval set, reranker |
| L3 Senior | Multi-corpus, permissioned, cost-attributed | Per-tenant namespaces, ACL filters in-query, recall and groundedness gates in CI, freshness SLAs |
| L4 Staff | Platform serving many teams | Shared ingestion pipeline, embedding model migration playbooks, eval-as-a-service, cost per answered question |
| L5 Transformative | Retrieval as an organizational capability | Corpus ownership contracts, retrieval SLOs, continuous eval on live traffic, measured answer-level business outcomes |

## When to Use **(QUICK)**

- Building or auditing a RAG assistant over documents, tickets, contracts, code or knowledge bases.
- Answers cite the wrong source, cite nothing, or confidently answer from outside the corpus.
- Choosing between keyword, dense and hybrid retrieval, or deciding whether a reranker earns its latency.
- Designing chunking and metadata for a corpus with tables, versions and access restrictions.
- Standing up a RAG eval harness with recall, groundedness and citation metrics before a launch.
- Diagnosing why a working demo degrades on real user questions.

## When NOT to Use **(QUICK)**

- Vector database provisioning, index tuning and ANN internals in isolation — `vector-retrieval-engineer`.
- Prompt design, model choice, structured output and tool calling without a retrieval corpus — `llm-engineer`.
- Fine-tuning or continued pretraining an embedding or generation model — `fine-tuning-engineer`.
- Pure data pipeline work with no retrieval or answer layer — `data-engineer`.
- Agent loop design where retrieval is one tool among many — `agent-eval-pipeline` and `agentic-complexity-ladder`.

<!-- STANDARD: 3min -->

## Decision Trees **(STANDARD)**

### Decision Tree 1: Chunking and Metadata Design

```
Does the corpus have reliable structure (headings, sections, records)?
├── YES → Split on structure first
│   ├── Sections exceed the model's useful passage size (~800 tokens)?
│   │   ├── YES → Split at paragraph boundaries, keep section path in metadata
│   │   └── NO  → One chunk per section; prepend title + section path to the text
│   ├── Tables or code blocks present?
│   │   ├── YES → Never split a table row-block; store as its own chunk with header repeated
│   │   └── NO  → Continue
│   └── Are answers usually spans inside a longer argument?
│       ├── YES → Small-to-big: index small chunks, return the parent section
│       └── NO  → Chunk = retrieval unit = citation unit
└── NO → Extract structure before chunking
    ├── PDFs / slides / scans → layout parse, then re-apply the YES branch
    ├── Support tickets → one chunk per ticket (problem + resolution), never per message
    └── Still unstructured → fixed 300-500 token windows, 10-15% overlap, evaluate 3 sizes
```

### Decision Tree 2: Retrieval Architecture Selection

```
What does a query need to match?
├── Exact tokens (IDs, error codes, product names) → BM25 or sparse must be present
├── Paraphrase and intent → dense embeddings must be present
└── Both (almost always) → hybrid: BM25 + dense, fuse with reciprocal rank fusion
    ├── Is top-5 precision still below target after fusion?
    │   ├── YES → add a cross-encoder reranker over top 50, keep top 5
    │   └── NO  → stop; do not add latency you cannot justify on the eval set
    ├── Is p95 latency budget under 150 ms?
    │   ├── YES → hybrid only, k=20, no reranker, cache frequent queries
    │   └── NO  → hybrid + rerank, reranker timeout at 80% of budget
    └── Are documents access-restricted?
        ├── YES → filter by tenant and ACL inside the index query, before ranking
        └── NO  → namespace per corpus for isolation and cheaper reindexing
```

### Decision Tree 3: Wrong-Answer Triage

```
User reports a wrong or unsupported answer.
├── Step 1: was the gold passage in the top-k candidates?
│   ├── NO → Retrieval failure
│   │   ├── Passage exists in corpus but never retrieved → embedding mismatch,
│   │   │   vocabulary gap, or filter too tight
│   │   ├── Passage cannot be found by any query → chunking destroyed it
│   │   │   (split table, lost heading) or ingestion dropped it
│   │   └── Passage is stale or duplicated → freshness or dedupe problem
│   └── YES → Step 2: was it inside the final context window?
│       ├── NO  → Context-assembly failure: truncated, deduped away, or ranked
│       │         below the cut by rerank/ordering
│       └── YES → Generation failure
│           ├── Answer contradicts context → grounding prompt or model instruction
│           └── Answer adds unsupported claims → citation requirement not enforced
└── If any step is unmeasurable, build the instrument before proposing a fix.
```

## Core Workflow **(STANDARD)**

### Phase 1: Corpus and Query Contract (~2-4 h)
1. **Do:** Inventory the corpus — sources, formats, update cadence, owners, ACL model. Sample 50 documents and read them.
2. **Verify:** Every source has an owner, a refresh cadence and an access rule; tables and PDFs are identified.
3. **Output:** One-page corpus contract and a list of 20 real user questions.

### Phase 2: Chunk, Enrich, Index (~1-2 days)
1. **Do:** Apply Tree 1. Emit chunks with `doc_id, source_uri, title, section_path, version, updated_at, acl_tags, tenant_id, lang`.
2. **Verify:** Random 30-chunk audit — each chunk readable standalone, each carries provenance, no table split mid-row.
3. **Output:** Indexed corpus plus an ingestion manifest with counts and a reindex command.

### Phase 3: Retrieve, Rerank, Assemble (~1-2 days)
1. **Do:** Apply Tree 2. Hybrid retrieval, fused ranking, optional reranker, ACL filter pushed into the query.
2. **Verify:** p95 latency and cost per 1,000 queries measured against the stated budget.
3. **Output:** Retrieval service plus a context assembler with dedupe, ordering and citation IDs.

### Phase 4: Evaluate and Operate (~ongoing)
1. **Do:** Build the golden set: question, gold passage IDs, expected answer points, forbidden claims. Run recall@k, nDCG@10, groundedness and citation precision.
2. **Verify:** Every metric reproducible from one command; judge-based scores calibrated against a human-labelled sample.
3. **Output:** Eval report, regression gate in CI, freshness lag dashboard, and a failure log tagged retrieval vs generation.

**Complete when:**
1. Complete when the corpus contract names owner, cadence, format and ACL model per source
2. Complete when every chunk carries provenance, version and access tags
3. Complete when chunk size and overlap were selected by comparison, not default
4. Complete when recall@k is measured on a frozen question set with gold passage IDs
5. Complete when retrieval and generation failures are counted separately in the same report
6. Complete when groundedness and citation precision have numeric targets and a current value
7. Complete when p95 retrieval latency and cost per 1,000 queries sit inside the stated budget
8. Complete when ACL filtering happens inside the index query and a leak test passes
9. Complete when index freshness has an SLA, a lag metric and an alert
10. Complete when the eval runs as a CI gate that blocks regressions on the next retrieval change

## Best Practices **(STANDARD)**

1. **Build the question set before tuning anything.** 50 real questions with gold passage IDs cost an afternoon and turn every later argument into a measurement.
2. **Chunk on structure, then on size.** Headings, sections and records are meaning; token windows are a fallback for unstructured text, never the first choice.
3. **Prepend context to every chunk.** Title plus section path at the top of each chunk raises recall cheaply and makes the chunk citable without a lookup.
4. **Keep the citation unit equal to the retrieval unit.** If the answer quotes a span, that span must map to a chunk ID the UI can resolve.
5. **Fuse with reciprocal rank fusion, not score averaging.** BM25 and cosine scores live on different scales; rank fusion needs no calibration and degrades gracefully.
6. **Cap reranker candidates and set a timeout.** Rerank 50, keep 5, fail open to the fused order when the reranker exceeds its slice of the latency budget.
7. **Filter access before ranking.** Post-filtering top-k both leaks ranking signal and starves results; filters belong in the index query.
8. **Deduplicate near-identical chunks.** Mirrored pages and versioned copies crowd out diverse evidence and waste context budget.
9. **Order for attention.** Strongest evidence first, second-strongest last, and an explicit instruction to answer only from context.
10. **Make "insufficient evidence" a first-class answer.** A refusal with the nearest sources is worth more than a confident fabrication.
11. **Version the index, not just the code.** Record embedding model, chunker version and corpus snapshot with every eval run so numbers stay comparable.
12. **Price each query.** Track retrieval calls, rerank tokens and context tokens per answered question; report cost next to quality.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| Answers miss facts that are visibly in the docs | Fixed-size chunks split tables and headings away from content | Re-chunk on structure; keep table rows intact; prepend section path | The chunker decides what is retrievable, forever |
| Semantic search misses exact error codes like `E4021` | Dense embeddings blur rare tokens | Add BM25 and fuse ranks; keep exact-match path for IDs | Hybrid is the default, not the upgrade |
| Recall@20 is 0.9 but answers still cite the wrong section | Ranking and context assembly, not retrieval | Rerank, dedupe, and reorder; verify the right chunk survives truncation | Retrieved is not the same as presented |
| Same question, different answer each run | Non-determinism plus weak grounding instructions | Pin temperature, enforce citation IDs, require quote-before-claim | Ungrounded answers vary; grounded ones converge |
| Multi-tenant assistant leaks a document across accounts | ACL filters applied after top-k in application code | Push tenant and ACL filters into the index query; add a leak test to CI | A leak is a security incident, not a quality bug |
| Users see answers from last quarter's policy | Index staleness with no lag metric | Reindex on change or on schedule; alert on ingestion lag | Freshness is a feature with an SLA |

## Error Recovery **(QUICK)**

| Symptom | First Action | If That Fails | Last Resort |
|---|---|---|---|
| Eval scores collapse after a chunking change | Re-run the previous index version to confirm the regression | Restore the old chunker, diff chunk samples, isolate the rule that broke | Roll back and re-chunk from a corpus snapshot |
| Reranker blows the latency budget | Cap candidates at 25 and add a hard timeout | Drop rerank on the slow path, keep hybrid order | Remove the reranker behind a flag; revisit with a smaller model |
| Recall fine, groundedness low | Tighten the grounding prompt and require quotes | Reduce k and reorder context; test with a stronger model | Escalate to `llm-engineer` with the failure log |
| Ingestion fails on a new document type | Quarantine the documents, keep the index serving | Add a parser for the type and re-ingest the quarantine | Serve the corpus without that source and record the gap |
| Cost per query doubles unexpectedly | Inspect retrieval calls, k, and context tokens per request | Add caching and cut k to the eval-set minimum | Enforce per-tenant token budget at the gateway |

**Hard failure boundary:** After three approaches on the same failure, stop tuning and produce a written triage: gold-passage presence, context-window presence, generation behaviour, with numbers. Escalate to a human with that artefact rather than making a fourth guess.

## Cross-Skill Coordination **(STANDARD)**

### Upstream (What This Skill Needs)

| Upstream Skill | Artifact Needed | What You'll Use It For |
|---|---|---|
| `llm-engineer` | Prompt and model contract, output schema | Grounding instructions, citation format, model limits |
| `data-engineer` | Ingestion pipelines, source inventory, freshness data | Corpus contract, reindex triggers, document metadata |
| `vector-retrieval-engineer` | Index configuration, ANN parameters, namespace design | The index this skill queries and tunes |
| `ml-ai-engineer` | Embedding model evaluation and migration plan | Model choice, dimension, multilingual coverage |

### Downstream (What This Skill Produces)

| Downstream Skill | Deliverable | What They'll Do With It |
|---|---|---|
| `agent-eval-pipeline` | Golden question set, recall and groundedness metrics | Fold into behavioural and regression evaluation suites |
| `ai-engineer` | Retrieval service, context assembler, eval report | Compose into the product's AI feature and launch review |
| `ai-safety-engineer` | Refusal path, citation contract, ACL leak tests | Extend into red-teaming and safety evaluation |

## Proactive Triggers **(STANDARD)**

- A RAG demo is accepted without an eval set → flag the missing instrument before launch planning starts. 🔴
- A "hallucination" report arrives → demand the gold-passage check before any prompt edit. 🔴
- Someone raises top-k to fix wrong answers → show the groundedness and cost deltas first. 🟡
- A new document type enters the corpus → schedule a chunk audit; parsers fail silently. 🟠
- Embedding model upgrade proposed → require a dual-index comparison on the frozen question set. 🔴
- ACL rules change in the source system → verify the index filter and run the leak test. 🔴
- Latency p95 drifts upward → check candidate counts and reranker timeouts before scaling hardware. 🟡
- Users start asking questions the corpus cannot answer → add them to the eval set as expected refusals. 🟠

## Anti-Patterns **(STANDARD)**

| ❌ Anti-Pattern | ✅ Do This Instead |
|---|---|
| ❌ Tuning the prompt to fix a passage that was never retrieved | ✅ Check gold-passage presence in top-k first; fix chunking or embeddings |
| ❌ Fixed 1,000-token chunks because a tutorial said so | ✅ Split on structure, compare three sizes on the eval set, record the winner |
| ❌ Raising top-k from 5 to 30 to "improve recall" | ✅ Measure recall@k and groundedness; past the knee you pay tokens for noise |
| ❌ Post-filtering results for permissions after ranking | ✅ Push tenant and ACL filters into the index query and test for leaks |
| ❌ Judging quality from three hand-picked queries | ✅ Freeze a 50-question set with gold passages and run it every change |
| ❌ Treating an LLM judge's score as ground truth | ✅ Calibrate the judge against human labels and report agreement |
| ❌ Reindexing only when someone remembers | ✅ Freshness SLA with a lag metric and an alert on ingestion delay |

## State Log **(QUICK)**

| Turn | Action | Decision | Risk Accepted | Mitigation |
|------|--------|----------|---------------|-----------|
| 1 | Sampled corpus and read 50 documents | Structure-aware chunking | Tables may still parse poorly | Chunk audit on 30 random chunks |
| 2 | Compared 3 chunk sizes on the eval set | 400 tokens, 15% overlap | Slight recall loss on long procedures | Small-to-big parent retrieval |
| 3 | Chose hybrid + rerank | BM25 + dense, rerank top 50 | +70 ms p95 latency | Reranker timeout at budget, cache |

**Anti-Drift Check:** before each response, confirm (1) the last change was evaluated on the frozen set, (2) the failure being fixed was labelled retrieval or generation, (3) no access filter was moved out of the index query.

## Production Checklist **(STANDARD)**

- [ ] **CR1: Corpus contract exists** — Complete when every source has an owner, format, cadence and ACL model
- [ ] **CR2: Chunk audit passed** — Complete when 30 random chunks are readable standalone and carry provenance
- [ ] **CR3: Metadata complete** — Complete when every chunk has source URI, version, section path, ACL tags and tenant
- [ ] **CR4: Gold question set frozen** — Complete when at least 50 questions carry gold passage IDs and expected answer points
- [ ] **CR5: Recall measured** — Complete when recall@k is reported per corpus slice and meets the target
- [ ] **CR6: Groundedness measured** — Complete when claim-level groundedness is scored and calibrated against human labels
- [ ] **CR7: Citation contract enforced** — Complete when every answer maps claims to resolvable chunk IDs
- [ ] **CR8: Refusal path tested** — Complete when out-of-corpus questions return "insufficient evidence" with nearest sources
- [ ] **CR9: ACL leak test green** — Complete when a cross-tenant probe returns zero foreign documents
- [ ] **CR10: Latency budget verified** — Complete when p95 retrieval and rerank latency sit under the stated budget
- [ ] **CR11: Cost per query known** — Complete when retrieval, rerank and context token costs are reported per 1,000 queries
- [ ] **CR12: Freshness SLA wired** — Complete when ingestion lag is a metric with an alert threshold
- [ ] **CR13: Eval gate in CI** — Complete when a retrieval or prompt change fails the build on a metric regression
- [ ] **CR14: Failure log tagged** — Complete when wrong answers are classified retrieval vs generation with evidence

## What Good Looks Like **(QUICK)**

A well-built RAG system is boring in the best way: every answer names its sources, refusals are clean and explainable, and a wrong answer is diagnosable in minutes because the gold passage, the candidate set and the final context are all logged. The eval report fits on one page — recall, nDCG, groundedness, citation precision, p95 latency, cost per query — and each number moves only when someone changed something on purpose.

**Signs of Excellence:** gold passage IDs exist for every eval question; chunk metadata reproduces the source page; reranker has a timeout and a fallback; access filters are in the index query; freshness lag is on a dashboard.

**Signs of Dysfunction:** quality debates settled by anecdote; top-k raised to compensate for bad chunks; no distinction between retrieval and generation failures; permissions applied in the UI; reindexing done by hand.

## Verification Guardrails **(STANDARD)**

### Pre-Generation
- [ ] The failure is labelled retrieval or generation with evidence, not assumed
- [ ] A frozen question set exists and the current baseline is recorded
- [ ] The latency and cost budgets are stated before architecture is chosen

### Post-Generation
- [ ] Every claimed improvement is a measured delta on the frozen set, tagged `[VERIFIED]`
- [ ] Chunk samples were re-audited after any chunker change
- [ ] The ACL leak test ran against the changed index
- [ ] Cost per 1,000 queries was recomputed, not estimated

## Deliberate Practice **(STANDARD)**

- **Drill 1:** Take 20 real support questions, find the gold passage for each by hand, then measure whether your index retrieves it at k=5, 10, 20.
- **Drill 2:** Re-chunk one messy PDF corpus three ways (fixed, structure-aware, small-to-big) and compare recall on the same 50 questions.
- **Drill 3:** Take five wrong answers and classify each as retrieval, context-assembly or generation using only logs, with no guessing.
- **Drill 4:** Build a 30-question set of questions the corpus cannot answer; measure refusal correctness and citation honesty.
- **Drill 5:** Halve the latency budget and re-choose the architecture; write down what quality you traded and why.

## References **(QUICK)**

- **[VERIFIED]** — golden cases pass (`bash scripts/eval-skill.sh rag-engineer`) and the template and workflow linters are clean at authoring time (2026-12-11).
- **[VERIFIED]** — worked cost and recall figures in `examples/backtest/README.md` are computed from the stated assumptions, not quoted from a vendor.

- `references/corpus-and-chunking.md` — corpus inventory, parsing, chunking strategies, metadata schema, audit procedure
- `references/embeddings-and-indexes.md` — embedding selection, dimensions, normalization, ANN indexes, namespaces, migration
- `references/hybrid-search-and-rerank.md` — BM25, dense, fusion, cross-encoders, candidate budgets, latency trade-offs
- `references/rag-evaluation.md` — golden set construction, recall/nDCG/groundedness, judge calibration, CI gates
- `references/failure-diagnosis.md` — failure taxonomy, triage procedure, instrumentation, worked diagnoses

## Gotchas **(STANDARD)**

- **Failure mode:** the corpus is cleaner in the demo than in production — duplicated pages, three versions of the same policy, scanned PDFs. Cost signal: a $2,000 re-chunking project that a one-day corpus audit would have scoped correctly.
- **When the workflow fails or breaks mid-run:** the retrieval stack is fine but the corpus owner changed the source schema; ingestion silently drops fields. Follow Error Recovery, then escalate with the ingestion manifest rather than re-indexing blind.
- **Worst case:** a permissioned corpus served without in-query ACL filters, leaking documents across tenants. Cost signal: a cross-tenant leak routinely exceeds $50,000 in incident response, notification and contract damage — far more than the $500 it costs to add a filter and a leak test.
- **Edge case:** a corpus under ~30k tokens does not need a vector index at all; the whole corpus in context is cheaper and more accurate. Cost signal: $300-$800 a month of unnecessary indexing and latency for a corpus that fits in one prompt.
- **Chunk overlap is not free.** Doubling overlap raises index size and duplicate evidence; past ~20% it mostly buys near-duplicate chunks that crowd the context. Cost signal: 15-25% more embedding and storage spend for no measurable recall gain.
- **Embedding model upgrades are migrations, not swaps.** Vectors from two models are incomparable; a partial reindex silently degrades recall. Cost signal: a botched migration costs $1,500-$5,000 in reindexing and a week of degraded answers.
- **Reranker latency is linear in candidates.** Reranking 200 candidates to keep 5 can triple p95 for a precision gain the eval set may not even show. Cost signal: $500-$2,000 a month in over-provisioned inference for a metric that did not move.
