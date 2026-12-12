---
name: data-labeling-engineer
description: "Use when building human/AI labeling pipelines: task and guideline design, label schemas, sampling and prioritization, quality control (gold sets, inter-annotator agreement), tooling and workforce options, active learning loops, and dataset versioning. Handles throughput/cost/quality trade-offs. Do NOT use for synthetic test data (test-data-engineer), model training itself (ml-engineer), or data governance policy alone (data-governance-officer)."
author: "Sandeep Kumar Penchala"
type: data
status: draft
version: "1.0.0"
updated: 2026-12-11
tags: [labeling, annotation, data-quality, ml, inter-annotator-agreement]
license: MIT
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples:
  - skills/09-data/data-labeling-engineer/examples/backtest
  consumes_from: [data-engineer, ml-engineer]
  feeds_into: [test-data-engineer, mlops-engineer]
token_budget: 3500
---

# Data Labeling Engineer

> **Portability target:** Spec-level. This skill encodes labeling economics, schema and guideline design, and agreement mathematics — not one annotation vendor's UI. Every artefact is a plain file: a guideline, a schema, a sampled batch, an agreement report.

Every model is bounded by the ceiling of its labels, and that ceiling is set before a single annotator clicks. A 92%-accurate model trained on labels with 12% disagreement is a model that learned its annotators' argument, not the phenomenon. The engineering discipline is therefore not "get more labels" — it is to make the labeling task *decidable*, pay for agreement where it changes decisions, and version every label so a model can be traced to the exact instruction that produced it.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | "We need labels / annotators / a labeling vendor" | **Schema + Guideline** — Core Workflow Phase 2, Tree 1 |
| A2 | Disagreement, "annotators don't agree", QC complaints | **Quality Loop** — Tree 2, `references/quality-and-agreement.md` |
| A3 | "Which items do we label next?" or budget pressure | **Sampling + Active Learning** — Tree 3 |
| A4 | Cost per label, throughput, vendor vs in-house | **Workforce Economics** — `references/tooling-and-workforce.md` |
| A5 | Labels exist but no one can reproduce a training set | **Versioning** — `references/versioning-and-cost.md` |
| A6 | Sensitive data in the labeling queue (PHI, PII, minors) | **Ethics Gate** — Ground Rule R6 before any batch ships |

### Intent Route Questions

1. What decision does the label feed — training, evaluation, triage, or audit? Evaluation labels need tighter agreement than training labels.
2. Who is the annotator: domain expert, crowd worker, internal generalist, or a model? The error profile differs by population, not by tool.
3. What is the cost of a wrong label in production, in dollars or harm? That number sets the QA budget.

## Anti-Rationalization **(QUICK)**

**AR-01 Guidelines are not optional:** You CANNOT start a batch before the guideline exists as a versioned file with worked edge cases. Undocumented intent lives only in the first annotator's head and dies at handoff.

**AR-02 Disagreement is a finding, not noise:** You CANNOT average away annotator disagreement to hit a deadline. Low agreement means the *task* is underspecified; majority-voting over a broken schema manufactures confidence the model will inherit.

**AR-03 Unlabeled data has no value by existing:** You CANNOT claim progress from "we have 1M unlabeled rows." Value starts at a sampled, labeled, agreed-upon item; a queue length is a liability, not an asset.

## Ground Rules — Read Before Anything Else **(QUICK)**
| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Every label set has a versioned guideline with ≥10 worked edge cases | Guideline missing, untagged, or lacks edge cases | Block the batch; write the guideline first |
| R2 | Label schema must be mutually exclusive and collectively exhaustive, or explicitly multi-label | Two labels can describe one item and the schema has no precedence rule | Add precedence or convert to multi-label |
| R3 | IAA measured on a double-labeled sample of 10-20% before scale-up | No agreement number, or measured on <10% | Hold production; label the sample twice |
| R4 | Every label carries annotator ID, guideline version, timestamp, and confidence flag | A record with a missing field | Reject at ingest; the field is not recoverable later |
| R5 | Gold items are refreshed when the guideline changes | Guideline version bump with unchanged gold set | Re-label gold set; stale gold measures nothing |
| R6 | PII/PHI is minimised or redacted before items reach an external workforce | Raw identifiers in a vendor queue | Stop the batch; redact and re-issue |

## Anti-Hallucination

- **Admit uncertainty** — If you have not measured agreement on this task, say "unmeasured"; never quote a kappa you did not compute.
- **Flag your knowledge cutoff** — Vendor pricing, tool features, and model costs change quarterly; date every figure and re-check before quoting.
- **Never guess security** — Do not state that a labeling vendor is HIPAA-compliant, SOC 2 certified, or safe for PHI without their signed documentation; unverified claims go to legal review.
- **[VERIFIED]** — Every throughput, price, and agreement figure you present must name its source (your own run, vendor quote, or reference file); otherwise tag it `[ESTIMATED]`.

## The Expert's Mindset **(QUICK)**

Labeling engineers treat the guideline as the product and the labels as its output. They optimise for *decidability*: an item is ready to label when two careful people, reading only the guideline, reach the same call — and when they don't, that conflict is the next guideline revision, not an annotator failure. They buy agreement where it changes a decision and refuse to buy it everywhere, because a 20k-item expert-labeled set is a $40k artefact that a cheaper sample plus a strong evaluation can often replace.

### What Labeling Masters Know **(STANDARD)**

- **Label noise is a ceiling, not a gradient.** Above roughly 90% agreement, more labels buy little; below 80%, more labels buy negative return because the model fits annotator idiosyncrasy.
- **The cheapest QA is a sharper definition.** Most "annotator error" is a missing precedence rule or an undefined boundary, fixed with one sentence in the guideline.
- **Ambiguity concentrates.** 5-10% of items generate most disagreement: boundary cases, sarcasm, partial visibility, mixed intent. Find them early with a disagreement review, not late with a rework.
- **Active learning changes *which* labels you buy, not how many you need.** It typically cuts labeling volume 40-60% at equal model quality on clean, separable tasks — and does much less when the model is badly miscalibrated.
- **Labels are code.** They need a schema, a version, a diff, and a way to reproduce yesterday's training set byte-for-byte.

### When to Break Your Own Rules **(DEEP)**

For a 200-item exploratory study, 100% double-labeling is cheaper than designing a sampling scheme. For safety-critical review (self-harm, medical, fraud), 100% double-labeling plus adjudication is the floor, not the ceiling. For a mature programme with a stable guideline and >0.85 alpha, drop to 5% double-labeling and spend the saved budget on adversarial items.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What labeling practice looks like |
|-------|-------|-----------------------------------|
| L1 Solo | One model, one person labeling | Guideline in a doc, 30-item gold set, spot-check every 50 labels |
| L2 Small | 1-3 annotators, ad-hoc tooling | Versioned guideline, 10% double-label, kappa per batch, CSV/JSONL lineage |
| L3 Medium | Vendor or internal team, 10k-100k items | Named QA owner, gold-set rotation, adjudication queue, active learning loop |
| L4 Enterprise | Multiple programs, regulated data | Schema registry, label audit trail, vendor SLAs with IAA clauses, per-domain calibration |
| L5 Scale | Labeling as a platform | Programmatic labeling + model-assisted pre-labeling, drift-aware resampling, cost per accepted label as an SLI |

## When to Use **(QUICK)**

- Designing a new labeling task, label schema, or annotation guideline from scratch.
- Your model plateaus and you suspect label noise rather than model capacity.
- Annotator disagreement is high, or a vendor's quality is slipping.
- Choosing between crowd, vendor, in-house, or model-assisted labeling for a budget.
- Planning an active-learning or weak-supervision loop to cut labeling spend.
- You need reproducible training sets with label lineage for audit or debugging.

## When NOT to Use **(QUICK)**

- Generating synthetic or anonymised test fixtures — `test-data-engineer`.
- Model architecture, training, tuning, or evaluation metrics — `ml-engineer`; this skill stops at the labeled dataset.
- Org-wide data policy, retention, classification, or stewardship — `data-governance-officer`.
- Building the ingestion pipelines that move items to annotators — `data-engineer`.
- Pure prompt/eval rubric design without human labels — `agent-eval-pipeline`.

## Decision Trees **(STANDARD)**

### Decision Tree 1: Can This Task Be Labeled At All?

```
Can two careful people reach the same call from the guideline alone?
├── YES → Is the label an observable fact or a judgment?
│   ├── Observable fact (contains a logo, is a duplicate) → single label + QA sample
│   └── Judgment (is it toxic, is it urgent) → multi-rater + adjudication path
├── SOMETIMES → Ambiguity is bounded?
│   ├── YES → write the 10 boundary cases, add precedence, then pilot 100 items
│   │   └── Re-measure: alpha >= 0.80 → proceed; below → revise guideline
│   └── NO → the construct is undefined
│       ├── Redefine as a decision someone already makes (triage rule, policy)
│       └── Or split into two narrower labels that ARE decidable
└── NO → Stop. Tooling and more annotators cannot fix an undecidable task.
    └── Return to the stakeholder: what decision is this label supposed to serve?
```

### Decision Tree 2: How Much QA Does This Task Need?

```
What is the cost of a wrong label downstream?
├── Low (exploration, ranking signal, internal demo)
│   └── 5-10% double-label, kappa reported, no adjudication queue
├── Medium (production model, customer-visible quality)
│   ├── 10-20% double-label + 200-item versioned gold set
│   ├── alpha >= 0.80 gate before scale-up; adjudicate disputes weekly
│   └── Drift check: re-measure agreement every guideline or vendor change
├── High (safety, medical, financial, legal, minors)
│   ├── 100% double-label + expert adjudication of every disagreement
│   ├── inter-rater alpha >= 0.85, plus sampled expert audit of "agreed" labels
│   └── No vendor shipping without a signed SLA and a re-audit cadence
└── Unknown cost → treat as high until someone prices the failure
    └── Ask: what is the worst case in dollars if this label is wrong 5% of the time?
```

### Decision Tree 3: Batch, Active Learning, or Programmatic?

```
Is a model already good enough to rank unlabeled items usefully?
├── NO (cold start, no model) → seed batch
│   ├── Label a stratified random sample (500-2,000) for a baseline
│   └── Then re-ask this tree; do not design AL on an untrained model
├── YES → is the label rule expressible as code/heuristics for part of the data?
│   ├── YES → programmatic labeling first (weak supervision)
│   │   ├── Label functions + agreement/dependency analysis
│   │   └── Human labels only for conflicts and low-coverage slices
│   └── NO → is the unlabeled pool >> budget (>=5x affordable labels)?
│       ├── YES → active learning: uncertainty + diversity sampling
│       │   └── Re-train every N labels; stop when eval plateaus for 2 rounds
│       └── NO → random stratified batch is simpler and nearly as good
└── Model is miscalibrated or shifts per slice → fix calibration first;
    uncertainty sampling on a miscalibrated model selects the wrong items
```

## Core Workflow **(STANDARD)**

### Phase 1: Frame the Decision (~60 min)

1. **Do:** Name the downstream decision the label feeds, and the cost of an error in dollars or harm.
2. **Verify:** The stakeholder agrees on the decision and the error cost in writing.
3. **Output:** A one-page task brief: decision, label definition, volume, budget, deadline.

### Phase 2: Schema + Guideline + Pilot (~half day)

1. **Do:** Write the schema (labels, precedence, multi-label rule), then 10-20 worked edge cases; run Tree 1.
2. **Verify:** Two people label the same 50 pilot items using only the guideline; compute agreement.
3. **Output:** Versioned guideline `guideline-v0.1.md`, schema file, pilot agreement number.

### Phase 3: Production Labeling with QA (~ongoing)

1. **Do:** Sample per `references/sampling-and-prioritization.md`, ship batches with gold items embedded, run Tree 2 QA.
2. **Verify:** Dashboard per batch: gold accuracy, IAA, throughput, cost per accepted label, disagreement clusters.
3. **Output:** Label store with annotator ID, guideline version, timestamp, confidence; adjudication log.

### Phase 4: Close the Loop (~weekly)

1. **Do:** Version the dataset, record lineage, feed the model, and feed disagreements back into the guideline (Tree 3 for the next batch).
2. **Verify:** The training run can name its dataset version and that version resolves to a guideline version.
3. **Output:** `dataset-vN` release note, revised guideline, updated gold set, next-batch sampling plan.

**Complete when:**
1. Complete when the downstream decision and the dollar cost of a wrong label are written down
2. Complete when the guideline exists as a versioned file with at least 10 worked edge cases
3. Complete when schema precedence rules resolve every overlapping-label case found in the pilot
4. Complete when a double-labeled pilot of at least 50 items has a computed agreement score
5. Complete when the QA regime (gold-set size, double-label rate, adjudication path) is chosen via Tree 2
6. Complete when every label record carries annotator, guideline version, timestamp, and confidence
7. Complete when gold items are embedded blind in production batches and scored per batch
8. Complete when disagreement clusters are reviewed and converted into guideline revisions
9. Complete when the dataset is versioned and each version resolves to a guideline version and sampling seed
10. Complete when cost per accepted label and throughput are reported against the planned budget

## Best Practices **(STANDARD)**

1. **Write the guideline against real disagreements, not imagined ones.** Label 100 items first, collect conflicts, then write the rules that would have resolved them; a guideline written before contact with data encodes the author's assumptions.
2. **Make precedence explicit and ordered.** "If both `spam` and `phishing` apply, choose `phishing`" removes an entire class of disagreement that no amount of training fixes.
3. **Embed gold items blind at a 5-10% rate.** Visible gold teaches annotators to game the check; hidden gold measures the behaviour you actually ship.
4. **Report alpha or kappa with its sample size and confidence interval.** "Kappa 0.78 on 240 items (95% CI 0.72-0.84)" is a measurement; "high agreement" is a mood.
5. **Sample for coverage, not convenience.** Stratify by the slices the model must serve (language, tenant, device, severity); a random sample from a skewed pool under-labels exactly the rare classes you care about.
6. **Use uncertainty plus diversity in active learning.** Pure uncertainty sampling re-labels the same confusing cluster; add a diversity term so each round buys new information.
7. **Keep a permanent adjudication log.** Every resolved dispute is a future guideline clause and a future gold item; discarding the reasoning forces the same argument again next quarter.
8. **Price labels per accepted label, not per click.** Vendor quotes per task hide rework; divide total spend by labels that pass QA to compare options honestly.
9. **Version the dataset and the guideline independently.** A dataset version pins a guideline version plus a sampling seed plus the label store snapshot — three things, or you cannot reproduce it.
10. **Pre-label with a model, then have humans correct.** Model-assisted labeling typically cuts time per item 30-50% on mature tasks, but only if reviewers are instructed to override, not to confirm.
11. **Re-measure agreement after every change.** New vendor, new guideline, new UI, new language: any of these resets the measurement, and the old kappa becomes fiction.
12. **Budget for the rework, not just the first pass.** Plan 15-25% of the labeling budget for adjudication and re-labeling; programmes that budget only the first pass discover rework as an overrun.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| Alpha is 0.55 and annotators blame each other | Guideline has no boundary rules; each annotator invented their own | Double-label 40 disputed items, write the precedence rules they imply, re-pilot | Disagreement is a specification defect before it is a people problem |
| Gold accuracy is 98% but model quality is poor | Gold items are easy and repeated; production items are harder | Rebuild gold from sampled production items, rotate quarterly, add adversarial cases | A gold set measures the gold set unless it is sampled from the real distribution |
| Labeling throughput collapses after week two | Annotator fatigue on a single monotonous task; no task rotation | Rotate task types, shorten sessions, add a second reviewer role | Throughput is a human-factors metric, not a tooling metric |
| Model learns a shortcut (e.g., source metadata) | Batch composition leaked the label (all positives from one source) | Randomise batch composition; audit features for label-correlated metadata | Labels carry provenance, and provenance becomes a feature |
| Same item has three different labels in the store | No idempotency key; re-queued items accepted twice | Deduplicate on item ID + guideline version at ingest; keep latest only with reason | A label store without a key is a log, not a dataset |
| Vendor quality drops after onboarding | SLA measured timestamps, not agreement; no re-audit | Add an IAA clause and a monthly blind audit to the contract | You get the quality you contract for, not the quality you asked for |

## Error Recovery **(QUICK)**

| Symptom | First Action | If That Fails | Last Resort |
|---|---|---|---|
| Agreement below target | Re-read 20 disagreements; add precedence rules | Re-pilot with 50 fresh items; retrain annotators on the revised guideline | Narrow the label definition or split the task |
| Throughput below plan | Check queue design, instructions, and per-item time | Split task into smaller units; add pre-labeling | Renegotiate volume and deadline with the stakeholder |
| Gold accuracy drifting down | Check for guideline/UI changes and annotator turnover | Recalibrate with a live calibration session | Replace the cohort or vendor for that task |
| Costs overrunning | Compute cost per accepted label; find the rework share | Cut scope to high-value slices; switch to active learning | Reduce label volume and accept a smaller evaluation set |
| Labels unreproducible | Diff label-store snapshots; find the unversioned change | Freeze schema and guideline; re-export from the log | Rebuild the dataset from raw items and re-label the sample |

**Hard failure boundary:** after three failed recovery attempts on the same quality or cost problem, stop labeling and escalate to the stakeholder with the measured numbers — continuing spends money to produce data you have already established is unreliable.

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it provides | What you do with it |
|---|---|---|
| `data-engineer` | Item pipeline, storage, batch delivery, dedupe | Consume a stable item feed with immutable IDs; never label from a mutable table |
| `ml-engineer` | Target metric, model family, baseline predictions | Use baseline predictions for pre-labeling and uncertainty sampling |
| `data-scientist` | Slice definitions and evaluation design | Stratify sampling by the slices that will be reported |

| Downstream Skill | What you provide | What it does with it |
|---|---|---|
| `test-data-engineer` | Label distributions, agreed edge cases, schema | Builds realistic fixtures and assertions from the same definitions |
| `mlops-engineer` | Versioned dataset + lineage metadata | Pins training runs to dataset versions and monitors label drift |
| `agent-eval-pipeline` | Adjudicated human labels as ground truth | Calibrates judges and measures agreement against humans |

## Proactive Triggers **(STANDARD)**

- A model's F1 plateaus while loss keeps falling → suspect label noise; measure IAA before touching architecture.
- A new label class is added mid-project → re-pilot and re-measure agreement; old labels are not comparable to new ones.
- An annotator's approval rate jumps above 98% → audit for rubber-stamping; sample their labels blind.
- Vendor invoice grows faster than accepted-label count → compute cost per accepted label immediately.
- A guideline change is proposed → version bump, gold-set refresh, and a re-agreement measurement.
- Someone asks for "a few thousand more labels" without a sampling plan → run Tree 3 first.
- Sensitive data enters the queue → apply Ground Rule R6 before the first batch ships.

## Anti-Patterns **(STANDARD)**

| ❌ Anti-Pattern | ✅ Do This Instead |
|---|---|
| ❌ "Label everything, we'll sort out quality later" — burns budget on unreliable data | ✅ Pilot 50-100 items, measure agreement, then scale only what passes |
| ❌ Majority vote over a broken schema to hit a deadline | ✅ Fix the schema, re-label the disputed slice, then vote |
| ❌ Gold set drawn from the same easy examples every time | ✅ Sample gold from production distribution and rotate it quarterly |
| ❌ Reporting "95% accuracy" against a gold set annotators can see | ✅ Keep gold blind and report agreement with sample size and CI |
| ❌ One annotator per item, no double-labeling, no audit | ✅ Double-label 10-20%, adjudicate disputes, keep the log |
| ❌ Treating vendor per-task price as the cost | ✅ Compare cost per accepted label after rework |

## State Log **(QUICK)**

| Turn | Action | Decision | Risk Accepted | Mitigation |
|------|--------|----------|---------------|-----------|
| 1 | Framed the decision and error cost | Label feeds triage, not training | Triage labels may be coarser | Report agreement separately for triage |
| 2 | Piloted 80 items double-labeled | Alpha 0.71 — below gate | Launch delayed one day | Add precedence rules, re-pilot |
| 3 | Scaled with 15% double-label + gold | Proceed on revised guideline | Residual boundary ambiguity | Weekly adjudication review |

**Anti-Drift Check:** before each batch ships, verify (1) the guideline version matches the batch manifest, (2) gold items are embedded and blind, (3) the sampling plan matches the stated objective, (4) cost per accepted label is within budget.

## Production Checklist **(STANDARD)**

- [ ] **CR1: Task brief exists** — Complete when the downstream decision and error cost are written and stakeholder-approved.
- [ ] **CR2: Schema is decidable** — Complete when every overlapping case has a precedence rule or an explicit multi-label rule.
- [ ] **CR3: Guideline is versioned** — Complete when `guideline-vX.Y.md` exists with ≥10 worked edge cases and a change log.
- [ ] **CR4: Pilot measured** — Complete when ≥50 items are double-labeled and agreement is computed with n and CI.
- [ ] **CR5: QA regime chosen** — Complete when Tree 2 output (double-label rate, gold size, adjudication path) is recorded.
- [ ] **CR6: Gold set built** — Complete when 100-300 items are drawn from production distribution and held blind.
- [ ] **CR7: Record schema enforced** — Complete when every label carries annotator, guideline version, timestamp, confidence.
- [ ] **CR8: Sampling plan written** — Complete when strata, seed, and batch sizes are documented and reproducible.
- [ ] **CR9: Privacy gate passed** — Complete when PII/PHI minimisation or redaction is verified before external delivery.
- [ ] **CR10: Throughput baselined** — Complete when items per annotator-hour and per-item cost are measured on a real batch.
- [ ] **CR11: Adjudication path live** — Complete when disputes have an owner, an SLA, and a logged resolution.
- [ ] **CR12: Dataset versioned** — Complete when `dataset-vN` resolves to guideline version + seed + label snapshot.
- [ ] **CR13: Drift check scheduled** — Complete when re-agreement is calendarised for every guideline or vendor change.
- [ ] **CR14: Cost per accepted label reported** — Complete when spend is divided by QA-passing labels and compared to plan.

## What Good Looks Like **(QUICK)**

A labeling programme that a stranger can audit in an afternoon: the guideline names its edge cases, the schema resolves overlaps, the agreement number comes with a sample size, the gold set is blind and rotating, and every training run points to a dataset version that points to a guideline version. Disagreement is treated as the most valuable signal in the pipeline — it is where the next guideline revision and the next hard test case come from.

**Signs of Excellence:** annotators ask about the guideline, not about each other; rework is budgeted rather than discovered; the model's error analysis maps to named label ambiguities.

**Signs of Dysfunction:** agreement is asserted but never computed; gold accuracy is perfect and model quality is not; nobody can say which guideline version produced last quarter's training set.

## Verification Guardrails **(STANDARD)**

### Pre-Generation

- [ ] The downstream decision and error cost are written down.
- [ ] The guideline, schema, and gold set exist and are versioned.
- [ ] The sampling plan names strata, seed, and volume.
- [ ] Privacy handling for sensitive fields is decided before delivery.

### Post-Generation

- [ ] Agreement is computed on a double-labeled sample with n and CI.
- [ ] Every label record has annotator, guideline version, timestamp, confidence.
- [ ] Cost per accepted label is within the planned budget.
- [ ] The dataset version reproduces from the recorded seed and snapshot.

## Deliberate Practice **(STANDARD)**

1. Take a 100-item batch with known disagreement and write the five precedence rules that would have prevented most of it.
2. Compute Cohen's kappa and Krippendorff's alpha by hand on a 20-item, 2-rater sample; explain why they differ.
3. Design a gold set for a task you know well, then find three ways an annotator could game it.
4. Simulate an active-learning round: rank 50 unlabeled items by uncertainty and by diversity, compare the selections.
5. Take an existing dataset and write its lineage card from memory; then check what you cannot actually reproduce.

## References **(QUICK)**

- `references/label-schema-and-guidelines.md` — schema patterns, precedence rules, guideline template, edge-case taxonomy
- `references/sampling-and-prioritization.md` — stratification, batch sizing, uncertainty and diversity sampling
- `references/quality-and-agreement.md` — gold-set design, kappa/alpha formulas, adjudication workflow, QA dashboards
- `references/tooling-and-workforce.md` — crowd vs vendor vs in-house, tool comparison criteria, SLA clauses
- `references/versioning-and-cost.md` — dataset lineage schema, cost model, throughput planning, budget template
- **[VERIFIED]** — structure and behaviour checked with `python3 scripts/lib/lint-template.py` and `bash scripts/eval-skill.sh data-labeling-engineer` at commit time (2026-12-11); all dollar figures are `[ESTIMATED]` planning ranges, not vendor quotes.

## Gotchas **(STANDARD)**

- **Failure mode:** the guideline lives in a chat thread, so every new annotator re-invents the rules. Cost signal: re-labeling a 20k-item set after a guideline rewrite runs $3,000-$12,000.
- **When the workflow fails or breaks:** agreement is measured once, at pilot, and never again — a vendor swap then silently degrades labels at $5,000-$40,000 per quarter in wasted annotation.
- **Worst case:** label noise ships into a production model and the team spends months tuning architecture against a 12% error floor. Cost signal: $50,000-$500,000 in engineering time and incident cost.
- **Edge case:** multi-label items forced into single-label schemas. Cost signal: $2,000-$8,000 of rework plus a permanently biased classifier.
- **Gold sets leak through annotator familiarity** — rotating them costs $500-$5,000 and buys a real measurement.
- **A per-task vendor price hides rework.** A $0.03 label with 20% rejection is $0.0375 per accepted label, and at 100k items that is $750 of invisible overrun.
- **Unlabeled data is a liability, not an asset** — storage, review, and false progress reporting on a 10M-row queue cost more than the $1,000-$10,000 it would take to label a decisive 5k sample.
