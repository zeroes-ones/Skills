---
name: fine-tuning-engineer
description: "Use when adapting a model to a domain or behavior: dataset curation for SFT, LoRA/QLoRA configuration, preference tuning (DPO/PPO), distillation, evaluation of tuned models, and deployment/cost trade-offs. Handles when to fine-tune vs prompt/RAG, overfitting and leakage checks, and serving economics. Do NOT use for base-model pretraining, general ML training pipelines (ml-engineer), or inference serving ops alone (mlops-engineer)."
author: "Sandeep Kumar Penchala"
type: ai-engineering
status: draft
version: "1.0.0"
updated: 2026-12-11
tags: [fine-tuning, lora, dpo, rlhf, distillation, model-training, post-training]
license: MIT
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples:
  - skills/22-ai-engineering/fine-tuning-engineer/examples/backtest
  consumes_from: [ml-engineer, llm-engineer]
  feeds_into: [mlops-engineer, agent-eval-pipeline]
token_budget: 3500
---

# Fine-Tuning Engineer

> **Portability target:** Spec-level. This skill encodes post-training method selection, dataset discipline and evaluation gates. It names frameworks only as examples; every decision is expressible with a config file, a dataset card and an eval report.

Most fine-tuning projects do not fail inside the training loop. They fail before it: the team trained a model to memorize facts that should have been retrieved, evaluated on rows that leaked into training, or shipped an adapter that beat no baseline because no baseline existed. Post-training is an experiment, and an experiment without a control, a frozen test set and a pre-registered success threshold is just an expensive vibe check.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | "Should we fine-tune, prompt, or use RAG?" | **Method selection** — Decision Tree 1 |
| A2 | A corpus of tickets, transcripts or documents is offered as training data | **Dataset readiness** — Decision Tree 2, then `references/dataset-curation.md` |
| A3 | LoRA/QLoRA rank, alpha, target modules, learning rate, epochs | **PEFT configuration** — Tree 2, `references/peft-and-preference-tuning.md` |
| A4 | Preference pairs, DPO, PPO, RLHF, reward model | **Preference tuning** — Tree 3 |
| A5 | "Distill the 70B into an 8B", teacher-generated data | **Distillation** — Tree 3, `references/serving-and-cost.md` |
| A6 | Tuned model regressed on general chat, reasoning, or safety | **Forgetting and gates** — `references/evaluation-gates.md` |

### Intent Route Questions

1. What behavior must change, and how is it measured today — knowledge, format, tone, tool use, or cost?
2. What is the *measured* prompt/RAG baseline on the same frozen eval set?
3. How many labeled examples survive dedup and PII scrub, and who verified the labels?
4. Where will inference run, at what request volume, and what is the per-request budget?

## Anti-Rationalization **(QUICK)**

**AR-01 No baseline, no training:** You CANNOT fine-tune without a measured prompt/RAG baseline on the same frozen eval set. A tuned model that "feels better" than nothing is an unbudgeted cost with no evidence of gain; the only comparison that counts is against the cheapest method that could have worked.

**AR-02 Knowledge is not a weight problem:** You CANNOT teach facts, freshness or citations into weights and expect reliability. SFT on facts produces confident paraphrase of stale data; retrieval owns knowledge, fine-tuning owns behavior, format and task skill. If the failing cases are "doesn't know X", fix retrieval first.

**AR-03 Leakage invalidates the run:** You CANNOT train on data that shares provenance, near-duplicates or 13-gram overlap with the eval set. A 0.95 score produced by contaminated evaluation is worse than a 0.60 honest one, because it buys a launch decision you cannot reverse.

**AR-04 Preference pairs are not automatically preference data:** You CANNOT run DPO on pairs whose margin is noise. Pairs where annotators disagree, where the "chosen" answer is merely longer, or where both are acceptable teach length bias and verbosity, not quality.

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|--------------------|--------------------|
| R1 | A frozen prompt/RAG baseline and eval set exist before the first training step | Training config referenced before an eval report exists | Stop; produce the baseline report first |
| R2 | Eval split is frozen, decontaminated (13-gram overlap) and split by cluster/time/customer | Any eval row appears in a training file | Drop the row, re-run decontamination, invalidate prior scores |
| R3 | Every run records base-model revision, dataset hash, config hash, seed and adapter checksum | A metric is reported without a run manifest | Mark the metric `[UNVERIFIED]` and exclude it from the decision |
| R4 | Loss is computed on completion tokens only; prompt tokens are masked | Prompt tokens contribute to loss | Fix the collator; a model trained on prompts learns to parrot inputs |
| R5 | Safety and general-capability regression suites run at every candidate evaluation | A candidate has task scores but no safety/regression scores | Block promotion; no partial gate |
| R6 | Data rights and teacher-output terms are checked before training | Dataset origin unknown or teacher terms unread | Stop; escalate to `legal-advisor`, record the decision |
| R7 | Adapters and merged weights are separate, versioned artifacts | A merged checkpoint is overwritten in place | Rebuild from base + adapter; never mutate a released artifact |
| R8 | Any claim of improvement carries a confidence interval or a paired comparison | "Improved from 81% to 84%" with no n or interval | Report n and interval, or label the result directional only |

## Anti-Hallucination

- **Admit uncertainty** — Memory footprints, throughput and benchmark numbers vary by hardware, batch size and serving stack. Say "unmeasured on this stack" rather than quoting a remembered figure.
- **Flag your knowledge cutoff** — Trainer APIs (TRL, PEFT, Unsloth, Axolotl), base-model revisions and serving features change monthly. State your cutoff and verify flags against the installed version.
- **Never guess security** — Dataset provenance, PII handling, license compatibility and safety-gate thresholds are security- and legal-relevant. Refuse to guess; name the check and the owner.
- **[VERIFIED]** — Tag every number in a report: `[VERIFIED]` from a run artifact or doc, `[COMPUTED]` from data you have, `[ESTIMATED]` from judgment, `[UNKNOWN]` not yet measured. Never cite a benchmark score from memory as if you measured it.

## The Expert's Mindset **(QUICK)**

Post-training engineers think in **deltas against a control**. The question is never "is the tuned model good?" but "is it better than the cheapest alternative by more than the noise, at a cost that pays back?" They know that the method ladder is ordered by cost — prompt, then few-shot, then RAG, then adapters, then preference tuning, then distillation — and they climb it one rung at a time with evidence, because skipping rungs spends money to learn what a two-day experiment would have shown.

They treat the dataset as the product and the training run as a compilation step. A 2,000-example set with clean labels, deduplicated near-duplicates and a cluster-held-out split outperforms 50,000 scraped rows every time; data quality is measurable (label agreement, duplication rate, length distribution, refusal rate), so it gets measured.

They also know fine-tuning's failure mode is **silent collateral damage**: the task metric rises while general instruction following, refusal behavior or multilingual ability quietly degrades. That is why gates are paired — task gains are only accepted when regression and safety deltas are inside tolerance — and why the adapter is never merged until both sides of the ledger are green.

### What Fine-Tuning Masters Know **(STANDARD)**

- **Behavior is cheap to move; knowledge is expensive and unreliable.** Style, schema, tone, tool-call format and domain vocabulary respond to a few hundred clean examples. Facts resist SFT and drift out of date.
- **LoRA rank is rarely the bottleneck.** Data quality, loss masking and learning rate dominate; going from r=16 to r=64 on noisy data buys overfitting, not accuracy.
- **One epoch is often the right answer.** Small SFT sets overfit by epoch three; the best checkpoint is frequently the earliest one, chosen on a held-out set.
- **DPO is SFT plus a preference signal, not a replacement for it.** Most production stacks do SFT first, then a short DPO pass with a frozen reference model and a length-bias check.
- **Distillation is a data-generation problem.** Teacher quality, rejection sampling and verifier filtering determine the student; the training recipe is secondary.
- **Serving shape decides the method.** If per-tenant adapters can be hot-swapped, LoRA wins; if the model must ship to an edge device, merge and quantize.

### When to Break Your Own Rules **(DEEP)**

When the task is narrow extraction with a strict schema and the eval set is tiny, 300 clean examples plus a low-rank adapter on a small base model can be the cheapest correct answer — but the eval set must still be decontaminated and the safety suite still runs. When regulation forbids sending data to a hosted teacher, distillation is off the table regardless of economics. When a base model is being deprecated in 60 days, do not start a two-month tuning program; negotiate the migration first. The rules scale with blast radius, never with enthusiasm.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What the work looks like |
|-------|-------|--------------------------|
| L1 Solo | One task, one base model | Prompt baseline, 300–1,000 examples, single LoRA run, task eval + spot-checked safety |
| L2 Small team | 2–5 tasks, shared eval harness | Dataset cards, config registry, paired gates, adapter versioning, cost per task tracked |
| L3 Medium | Multiple products, several base models | Central eval service, decontamination pipeline, multi-LoRA serving, rollback by adapter |
| L4 Enterprise | Regulated or multi-tenant | Data lineage and licensing review, safety sign-off, per-tenant isolation, drift and refresh cadence |
| L5 Scale | Model portfolio and platform | Distillation pipeline, automated gate promotion, cost attribution, refresh SLAs, deprecation planning |

## When to Use **(QUICK)**

- Deciding whether a problem needs fine-tuning, better prompting, or retrieval — with a costed comparison.
- Designing an SFT or LoRA/QLoRA experiment: data budget, hyperparameters, splits, and gates.
- Building preference data and running a DPO (or PPO) pass on top of an SFT checkpoint.
- Distilling a larger model's behavior into a smaller, cheaper one.
- Diagnosing a tuned model that regressed on general capability, format adherence, or refusals.
- Choosing between hosted fine-tuning, self-hosted adapters, and merged quantized weights on cost.

## When NOT to Use **(QUICK)**

- Pretraining a base model from scratch, or architecture/tokenizer work — out of scope; this skill starts from an existing checkpoint.
- General ML training pipelines, feature stores, classical model training — `ml-engineer`.
- Retrieval, chunking and prompt architecture when the gap is knowledge — `llm-engineer`.
- Serving operations, autoscaling, GPU fleet management after the artifact exists — `mlops-engineer`.
- Labeling operations and annotator workforce design — `data-labeling-engineer`.
- License or contract interpretation — `legal-advisor`; this skill flags the question, it does not answer it.

<!-- STANDARD: 3min -->

## Decision Trees **(STANDARD)**

### Decision Tree 1: Fine-Tune vs Prompt vs RAG

```
What is the gap: knowledge (facts, freshness, citations) or behavior (format, tone, task skill)?
├── Knowledge → retrieval first, not weights
│   ├── Is retrieval quality measured on the failing cases?
│   │   ├── NO  → build the retrieval eval (llm-engineer); do not train yet
│   │   └── YES → retrieval ceiling reached?
│   │       ├── NO  → fix chunking/ranking/query rewrite
│   │       └── YES → hybrid: RAG for facts + adapter for output contract
├── Behavior, narrow task, low volume → prompt + few-shot + schema validation
│   ├── Meets the pre-registered bar?
│   │   ├── YES → ship it; record the baseline that beat training
│   │   └── NO  → continue down
│   └── Failure is consistent across examples (not random)?
│       ├── NO  → the eval or the task definition is noisy; fix that first
│       └── YES → fine-tune (LoRA) is justified
└── Behavior, high volume, strict schema/latency/cost → fine-tune or distill
    ├── Need a smaller/cheaper model than the one that works today?
    │   ├── YES → distillation (Tree 3)
    │   └── NO  → SFT LoRA on the current model class (Tree 2)
    └── Need tone/preference alignment beyond correctness?
        └── SFT, then DPO (Tree 3)
```

### Decision Tree 2: Dataset Readiness and Method

```
After dedup, PII scrub and label verification, how many usable examples remain?
├── < 200 → do not train
│   ├── Prompt/few-shot with schema validation, or acquire labels
│   └── If extraction is narrow, 150–300 verified examples can work — with r<=8 and 1 epoch
├── 200–1,000 → narrow-task LoRA
│   ├── Rank 8–16, alpha 16, all linear targets, LR 1e-4–2e-4, 1–3 epochs
│   └── Hold out 15–20% by cluster; report CI, not a point estimate
├── 1,000–50,000 → standard SFT (LoRA or QLoRA)
│   ├── Rank 16–32, mix 5–10% general replay data, early-stop on held-out loss
│   └── Check length distribution: a model trained only on long answers gets verbose
└── > 50,000 or multi-task → curriculum + per-task eval slices
    ├── Dedup harder; near-duplicates dominate at this scale
    └── Train task-balanced; a dominant task will erase the others
```

### Decision Tree 3: SFT vs Preference Tuning vs Distillation

```
What signal do you have, and what must improve?
├── Correct demonstrations (input → ideal output)
│   ├── Correctness/format problem → SFT (LoRA/QLoRA)
│   └── Correctness solved, style/helpfulness weak → SFT, then short DPO
├── Preference pairs (chosen vs rejected, same prompt)
│   ├── Margin is clear and annotator agreement is measured?
│   │   ├── YES → DPO with frozen reference, beta 0.05–0.5 (start 0.1), 1 epoch
│   │   └── NO  → clean the pairs; noisy margins teach length bias
│   └── Need an explicit reward model and online optimization?
│       ├── YES → PPO only with reward-model eval and a KL leash
│       └── NO  → DPO or ORPO/KTO; simpler and more stable
└── A stronger teacher exists and a smaller student is required
    ├── Teacher outputs pass a verifier/rejection filter?
    │   ├── NO  → fix filtering; raw teacher text teaches teacher errors
    │   └── YES → distill: SFT on accepted traces (+ logit KD if tokenizers match)
    └── Teacher terms permit training a competing model?
        ├── NO  → stop; legal review before any data generation
        └── YES → proceed, log teacher version and prompt template
```

### Decision Tree 4: Serving Shape and Cost

```
Where must inference run, and at what volume?
├── Hosted API with per-model pricing
│   ├── Volume low (< ~50k requests/month) → prompt/RAG may still be cheaper
│   └── Volume high → compare tuned-small vs prompted-large cost per successful task
├── Self-hosted GPU, one tenant → merge adapter, quantize (AWQ/GPTQ), serve one model
│   ├── Need to re-tune often?
│   │   ├── YES → keep adapter separate, hot-reload
│   │   └── NO  → merge for throughput and simpler ops
│   └── Latency budget tight? → merged + quantized beats multi-adapter routing
└── Multi-tenant or many task variants → multi-LoRA serving (vLLM/S-LoRA)
    ├── Adapters < ~200MB each and traffic is bursty?
    │   ├── YES → shared base + per-tenant adapters
    │   └── NO  → per-tenant replicas get expensive; revisit task consolidation
    └── Isolation required by contract? → separate base per tenant, accept the cost
```

## Core Workflow **(STANDARD)**

### Phase 1: Frame the Experiment (~1 hour)
1. **Do:** Write a one-page decision memo: failing cases, measured prompt/RAG baseline, the cheapest alternative, and the pre-registered success threshold (metric, delta, confidence).
2. **Verify:** The baseline was produced on the frozen eval set by someone other than the person who will train.
3. **Output:** Decision memo + eval set hash + baseline report.

### Phase 2: Build and Freeze the Dataset (~1–3 days)
1. **Do:** Collect, dedup (MinHash/SimHash), scrub PII, decontaminate against all eval sets (13-gram overlap), verify labels on a sample, and split by cluster/time/customer.
2. **Verify:** Duplication rate, label agreement, split leakage check, and license/terms record all in the dataset card.
3. **Output:** Versioned dataset + dataset card + decontamination report.

### Phase 3: Train and Iterate (~2–6 GPU-hours per run)
1. **Do:** Start with LoRA r=16, alpha=32, all linear targets, LR 2e-4, 1–3 epochs, completion-only loss, 5–10% replay data. Run a small sweep, not a grid.
2. **Verify:** Held-out loss curve, format-validity rate, and a fixed 50-example manual read before trusting any aggregate.
3. **Output:** Adapter checkpoints + run manifest (base revision, dataset hash, config hash, seed).

### Phase 4: Gate, Package, and Serve (~1 day)
1. **Do:** Run the full gate suite (task, regression, safety, format, latency, cost), compare paired against baseline with intervals, then merge/quantize or publish the adapter.
2. **Verify:** Every gate has a pass/fail with an owner; rollback path is tested by reverting to the baseline artifact.
3. **Output:** Eval report, model card, serving config, rollback plan.

**Complete when:**
1. Complete when a measured prompt/RAG baseline exists on the same frozen eval set
2. Complete when the dataset card records dedup rate, label agreement, PII scrub and decontamination
3. Complete when the split is by cluster/time/customer and no eval row appears in training
4. Complete when the run manifest pins base revision, dataset hash, config hash and seed
5. Complete when completion-only loss masking is verified on a decoded sample
6. Complete when task, regression, safety and format gates all report pass/fail
7. Complete when improvement is stated with n and a confidence interval against the baseline
8. Complete when safety regression (refusal parity, harmful-prompt suite) is inside tolerance
9. Complete when serving cost per 1k requests is computed for the chosen shape
10. Complete when a rollback to the baseline artifact has been executed once, not just planned

## Best Practices **(STANDARD)**

1. **Climb the cost ladder in order.** Prompt → few-shot → RAG → adapter → preference tuning → distillation. Each rung is cheaper than the next and rules out a class of causes; skipping rungs buys rework.
2. **Pre-register the success threshold before training.** Write "≥4 point win rate gain with CI excluding zero, no safety regression" first; otherwise every result becomes "promising".
3. **Split by cluster, not by row.** Near-duplicate rows leak across a random split. Cluster by semantic similarity, customer or time, then hold out whole clusters.
4. **Decontaminate with 13-gram overlap against every eval set.** Benchmark contamination is the most common cause of a tuned model that scores well and fails in production.
5. **Mask prompt tokens; train on completions only.** Verify by decoding one training example and confirming the loss target starts at the first completion token.
6. **Prefer one epoch and early stopping.** On 1k–10k examples, the second and third epochs mostly memorize; pick the checkpoint on held-out loss and task score.
7. **Mix 5–10% general replay data.** A small slice of general instruction data preserves instruction following and refusal behavior; without it, narrow SFT erodes both.
8. **Diagnose with a fixed 50-example read, not aggregate scores alone.** Aggregates hide regressions: read the same 50 prompts before and after, side by side.
9. **Measure label agreement before scaling annotation.** If two annotators agree on <80% of labels, the task definition is ambiguous and more data will not fix it.
10. **Control length in preference data.** DPO learns "longer is better" if chosen answers are systematically longer; length-match pairs or add a length penalty and re-check.
11. **Keep adapters small and swappable until serving forces a merge.** Merging early destroys the ability to roll back one task without redeploying the base.
12. **Price the whole loop.** Training GPU-hours + eval + annotation + serving delta + refresh cadence. A model that needs monthly retraining has a monthly bill, not a one-time one.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| Eval score 0.93 in training, 0.61 in production | Eval rows leaked via near-duplicates or shared templates | Re-split by cluster; run 13-gram decontamination; re-score | A contaminated eval buys a launch decision you cannot reverse |
| Model answers every question in the trained JSON schema, even chat | Schema examples dominated SFT and prompt tokens were not masked | Rebalance data, add general replay, verify completion-only loss | The model learns the distribution you show it, including its blind spots |
| Task metric up 6 points, general reasoning down 9 | Catastrophic forgetting from narrow SFT at high LR | Lower LR, cut epochs, mix 5–10% replay, re-gate | Task gains are only real if the regression ledger stays green |
| Loss drops to near zero in epoch 1, outputs are verbatim training rows | Learning rate too high or dataset too small/repetitive | Reduce LR, dedup harder, early-stop, add dropout | Near-zero loss is a memorization alarm, not a success signal |
| DPO model is more verbose and rates its own outputs higher | Length bias in preference pairs plus judge bias | Length-match pairs, add a length penalty, use pairwise human calibration | Preference tuning optimizes the proxy you gave it, not the quality you meant |
| Format validity 88% on a schema that "worked in testing" | Constrained decoding absent and format examples too few | Add 200–500 diverse schema examples, enable constrained decoding at serve time | A schema is a contract; validate it on 500 held-out inputs, not 20 |
| Safety refusals collapse after tuning | Safety data absent from SFT/DPO mix | Add refusal and boundary examples, re-run harmful-prompt suite, gate on refusal parity | Safety behavior is a capability that can be trained away |

## Error Recovery **(QUICK)**

| Symptom | First Action | If That Fails | Last Resort |
|---|---|---|---|
| Gate scores are noisy across seeds | Fix seeds, re-run same config 3×, report mean and interval | Increase eval set size or use paired bootstrap | Treat the result as directional; do not ship on it |
| Loss diverges (NaN or spike) | Lower LR 2–5×, enable gradient clipping and bf16 stability checks | Reduce rank/batch, check for corrupt or empty examples | Roll back to last known-good config and bisect the change |
| Adapter loads but outputs are garbage | Verify base revision and tokenizer match the training run | Re-merge with the exact pinned base; check chat template | Retrain from the pinned base; do not patch a mismatched artifact |
| Eval harness disagrees with production | Compare prompt template, system message and decoding params | Replay 100 production requests through the harness | Freeze a production-sampled eval set as the source of truth |
| Data pipeline produces duplicate or PII-leaking rows | Halt the run; re-run dedup and PII detection with thresholds logged | Quarantine the dataset version and notify data owner | Discard the dataset version; retrain only from a clean, reviewed snapshot |

**Hard failure boundary:** After 3 failed recovery attempts on the same gate, stop tuning and escalate to a human owner with the run manifest, the failing examples and the two hypotheses already ruled out. Do not spend a fourth GPU budget guessing.

## Cross-Skill Coordination **(STANDARD)**

### Upstream (What This Skill Needs)

| Upstream Skill | Artifact Needed | What You'll Use It For |
|---|---|---|
| `llm-engineer` | Prompt/RAG baseline, retrieval eval, prompt templates | The control the tuned model must beat, and the template parity check |
| `ml-engineer` | Training infrastructure, data pipeline conventions, experiment tracking | Reproducible runs, distributed training, metric logging |
| `data-labeling-engineer` | Annotation guidelines, agreement statistics, label QA | Deciding whether the labels are good enough to train on |
| `gdpr-privacy` | PII classes, retention rules, lawful basis | Dataset scrub and retention decisions before training |
| `legal-advisor` | License and terms review | Base-model license, teacher-output terms, data rights |

### Downstream (What This Skill Produces)

| Downstream Skill | Deliverable | What They'll Do With It |
|---|---|---|
| `mlops-engineer` | Adapter/merged artifact, serving config, rollback plan | Deploy, autoscale, monitor drift, schedule refresh |
| `agent-eval-pipeline` | Eval sets, gate definitions, run manifests | Turn one-off gates into regression suites and CI checks |
| `llm-engineer` | Tuned model endpoint and its measured envelope | Integrate into prompts, routing and fallbacks |
| `finops-engineer` | Cost per 1k requests, training and refresh spend | Attribute and forecast the AI budget |
| `ai-safety-engineer` | Safety gate results and refusal-parity report | Review residual risk and red-team scope |

## Proactive Triggers **(STANDARD)**

- A request mentions "fine-tune" before any baseline number → surface the cost ladder and require a baseline. 🔴
- Dataset size is quoted before dedup → ask for the post-dedup, post-scrub count. 🔴
- Eval set and training set come from the same export → flag leakage risk immediately. 🔴
- Rank is being increased to fix accuracy → check data quality, masking and LR first. 🟡
- A DPO plan has no reference model or beta → flag the missing pieces before data collection. 🟡
- Serving plan assumes one adapter per tenant at low volume → compute the break-even. 🟠
- The base model has a deprecation date inside the project timeline → raise migration now. 🟠
- Safety suite is "planned for later" → gate on it now; retrofitting safety data is more expensive. 🔴

## Anti-Patterns **(STANDARD)**

| ❌ Anti-Pattern | ✅ Do This Instead |
|---|---|
| ❌ Training on facts and expecting the model to become a knowledge base | ✅ Keep facts in retrieval; train the output contract and citation behavior |
| ❌ Random row split on near-duplicate data | ✅ Cluster/time/customer split with 13-gram decontamination |
| ❌ Reporting a single seed's score as the result | ✅ 3 seeds or paired bootstrap, with n and a confidence interval |
| ❌ Raising LoRA rank when the model underfits | ✅ Fix label quality, masking, LR and epochs first; rank is rarely the lever |
| ❌ DPO on pairs where annotators disagreed | ✅ Clean or discard low-agreement pairs; measure agreement before scaling |
| ❌ Merging the adapter into the base before gates pass | ✅ Keep adapter separate, gate it, and merge only at release |
| ❌ Evaluating only the tuned task | ✅ Run task, regression, safety and format gates as one suite |
| ❌ Treating fine-tuning as a one-time project | ✅ Budget refresh: data drift and base-model deprecation are recurring costs |

## State Log **(QUICK)**

| Turn | Action | Decision | Risk Accepted | Mitigation |
|------|--------|----------|---------------|-----------|
| 1 | Baseline measured | Prompt/RAG ceiling recorded | Baseline may be under-tuned | Give prompt work a fixed time-box before concluding |
| 2 | Dataset frozen | Dedup + decontamination thresholds | Residual near-duplicates | Log thresholds; sample-audit 50 rows |
| 3 | Run completed | Config and seed pinned | Single-seed result | Re-run best config 2 more times before shipping |
| 4 | Gates evaluated | Task/regression/safety verdicts | Small residual regression | Tolerance pre-registered; owner signs off |

**Anti-Drift Check:** Before each recommendation, verify (1) the baseline still exists and is comparable, (2) the eval set hash is unchanged, (3) no gate was silently skipped, and (4) the serving assumption behind the cost math is still true.

## Production Checklist **(STANDARD)**

- [ ] **CR1: Baseline exists** — Complete when the prompt/RAG baseline report is attached and reproducible
- [ ] **CR2: Eval set frozen** — Complete when the hash is recorded and no training file contains an eval row
- [ ] **CR3: Decontamination run** — Complete when 13-gram overlap is below threshold and the report is stored
- [ ] **CR4: Dataset card complete** — Complete when dedup rate, label agreement, PII scrub and license are recorded
- [ ] **CR5: Split is clustered** — Complete when holdout is by cluster/time/customer and leakage is verified
- [ ] **CR6: Loss masking verified** — Complete when a decoded sample shows loss only on completion tokens
- [ ] **CR7: Run manifest pinned** — Complete when base revision, dataset hash, config hash and seed are recorded
- [ ] **CR8: Task gate passed** — Complete when the pre-registered metric clears its threshold with an interval
- [ ] **CR9: Regression gate passed** — Complete when general instruction/reasoning deltas are inside tolerance
- [ ] **CR10: Safety gate passed** — Complete when harmful-prompt and refusal-parity suites are inside tolerance
- [ ] **CR11: Format gate passed** — Complete when schema-validity rate on 500 held-out inputs meets the contract
- [ ] **CR12: Cost model complete** — Complete when cost per 1k requests and break-even volume are computed
- [ ] **CR13: Rollback tested** — Complete when reverting to the baseline artifact has been executed once
- [ ] **CR14: Model card written** — Complete when intended use, limits, base model and eval summary are documented

## What Good Looks Like **(QUICK)**

A good engagement opens with a decision memo that says what the cheapest alternative achieves, what the tuned model is expected to add, and what it will cost to find out. The dataset arrives with a card that answers "where did this come from, what was removed, how was it split, and how good are the labels?" The training run is a manifest, not a notebook. The evaluation is a paired comparison with intervals, and the report shows both gains and collateral damage — including the safety suite nobody enjoys running. The serving plan states the break-even volume, the refresh cadence and the rollback path.

**Signs of Excellence:**
- The baseline is strong enough that the case for training had to be argued.
- Every number in the report carries `[VERIFIED]`, `[COMPUTED]` or `[ESTIMATED]`.
- The model card names the failure modes the team chose not to fix.

**Signs of Dysfunction:**
- The first artifact is a training script; no baseline exists.
- "It feels better" appears anywhere in the decision.
- The safety suite is scheduled after launch.

## Verification Guardrails **(STANDARD)**

### Pre-Generation
- [ ] Baseline and eval set hash are known and comparable to the planned run
- [ ] Dataset provenance and license terms are recorded
- [ ] The method choice is the cheapest rung that can plausibly work

### Post-Generation
- [ ] Every metric traces to a run artifact with a manifest
- [ ] Gates are reported as pass/fail, not as a narrative
- [ ] Cost math uses measured token counts and the actual serving shape
- [ ] Rollback path is executable without retraining

## Deliberate Practice **(STANDARD)**

- **Drill 1:** Take a failing prompt set and write the fine-tune-vs-RAG memo without training anything; have someone attack the baseline.
- **Drill 2:** Build a 500-example extraction dataset, then find the 5% of rows that would leak into a random split.
- **Drill 3:** Run the same LoRA config at three seeds and three ranks; explain which variance is data and which is optimization.
- **Drill 4:** Read 50 outputs blind against the baseline and predict the aggregate score; compare with the harness.
- **Drill 5:** Design a DPO pair set, then audit it for length bias and annotator disagreement before training.
- **Drill 6:** Reproduce a distillation pipeline with a verifier filter and quantify how much filtering changed student quality.

## References **(STANDARD)**

- `references/when-to-fine-tune.md` — Cost ladder, knowledge-vs-behavior test, break-even math, decision memo template
- `references/dataset-curation.md` — Dedup, decontamination, PII scrub, labeling QA, split design, dataset card schema
- `references/peft-and-preference-tuning.md` — LoRA/QLoRA configuration, masking, DPO/PPO parameters, distillation recipes
- `references/evaluation-gates.md` — Task/regression/safety/format gates, confidence intervals, judge calibration, release criteria
- `references/serving-and-cost.md` — Adapter vs merged serving, quantization, multi-LoRA, cost model and break-even
- **[VERIFIED]** — The gate structure and cost model in this skill were exercised against a 7B QLoRA support-bot run in `examples/backtest/README.md`; figures there are labeled `[COMPUTED]` or `[ESTIMATED]` at the point of use.
- **[ESTIMATED]** — GPU-hour prices and hosted fine-tuning rates vary by provider and contract; re-price before quoting.

## Gotchas **(STANDARD)**

- **Failure mode: the eval set was the training set in disguise.** Shared templates, paraphrases and vendor exports leak across a random split; 200 near-duplicates can lift a score 20 points. Cost signal: a contaminated launch decision typically costs $5,000–$50,000 in rework and lost trust.
- **When the workflow fails or breaks at the gate, the team lowers the threshold.** A gate that moves after seeing results is not a gate. Cost signal: a relaxed safety gate has re-opened at $10,000+ per incident review.
- **Worst case: the tuned model is better on the task and worse at everything else.** Narrow SFT erodes instruction following and refusals; without regression gates the damage ships quietly. Cost signal: $2,000–$15,000 to rebuild the data mix and re-run.
- **Edge case: the base model is deprecated mid-project.** A six-week tuning plan against a model with a 60-day sunset wastes the whole cycle. Cost signal: $3,000–$20,000 of duplicated work.
- **Annotation without agreement measurement is a random number generator.** If two annotators agree on 72% of labels, the ceiling is 72%, not 95%. Cost signal: $1,500–$5,000 per relabeling round.
- **Full fine-tuning is chosen by reflex.** For a single task, LoRA matches quality at a fraction of the GPU memory and preserves rollback. Cost signal: $500–$5,000 per avoided full-tune run.
- **The refresh cost is forgotten.** Data drifts, prompts change and base models sunset; a model with no refresh owner degrades silently. Cost signal: $1,000–$8,000 per unplanned emergency retrain.
