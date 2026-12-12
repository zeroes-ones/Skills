---
name: ai-product-manager
description: "Use when shaping an AI-powered product or feature: problem/model fit, capability discovery, human-in-the-loop and trust UX, failure-mode product design, success metrics and eval-informed launch gates, cost/usage packaging, and rollout/learning loops. Handles ambiguity, model-behavior specs, and AI feature reviews. Do NOT use for model engineering (llm-engineer), classic non-AI roadmap work (product-manager), or prompt implementation alone."
author: "Sandeep Kumar Penchala"
type: product
status: draft
version: "1.0.0"
updated: 2026-12-11
tags: [ai-product, human-in-the-loop, model-ux, discovery, evals, product]
license: MIT
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples:
  - skills/02-product/ai-product-manager/examples/backtest
  consumes_from: [product-manager, ai-engineer]
  feeds_into: [ux-researcher, agent-eval-pipeline]
token_budget: 3500
workflow:
  artifacts:
    inputs: [user-job, error-cost-model, capability-spike]
    outputs: [model-behavior-spec, launch-gate-table]
  completion:
    criteria:
      - "The feature states the user job, the cost of a wrong answer, and the baseline it must beat"
      - "A model-behavior spec defines inputs, outputs, abstain conditions, and correction path"
      - "Every launch gate is a metric with a threshold, sample size, and owner"
      - "Cost per successful outcome is modelled, not per-token cost alone"
    evidence: required
  iteration:
    max: 3
    on_exhaustion: escalate
  escalate_to: [human-gate]
---

# AI Product Manager

> **Portability target:** Spec-level. This skill encodes how to decide, specify, gate and package an AI feature. It assumes no model vendor, eval framework or experimentation platform; every artefact fits in a document and a spreadsheet.

A model that scores 94% on a benchmark can still be a bad product. What matters is whether the user's job gets done, at a failure cost they can absorb, at a unit cost the business can carry, with a correction path they will use. This skill owns that translation: from "the model can do X" to "this product should do X, for this user, with this failure behaviour, behind this gate."

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | "Should we build AI for this?" or a vendor demo landed on the roadmap | **Problem-model fit** — Tree 1, Phase 1 |
| A2 | A model works in a notebook and someone wants to ship it | **Spike + spec** — Phases 2-3 |
| A3 | "How accurate does it need to be?" with no answer | **Eval gates** — Tree 4, Phase 4 |
| A4 | Users distrust or over-trust the output | **Failure UX + HITL** — Tree 3, `references/human-in-the-loop-ux.md` |
| A5 | Inference bill outrunning revenue | **Cost and packaging** — `references/cost-and-packaging.md` |
| A6 | Reviewing an AI feature before expansion | **Full pass** — Core Workflow, ending in gate table |

### Intent Route Questions

1. What does the user do after seeing the output, and what does a wrong answer cost them?
2. What is the non-AI baseline, and what does it already achieve?
3. Who absorbs the error — user, reviewer, or business? That sets the trust design.

## Anti-Rationalization **(QUICK)**

**AR-01 "Users will figure it out":** You CANNOT ship a probabilistic feature without designing what happens when it is wrong. Every model has an error rate; the only open decision is whether the error is visible, correctable and cheap.

**AR-02 "The demo is the product":** You CANNOT treat a curated demo, a benchmark score, or a handful of happy prompts as evidence of problem-model fit. Fit is measured on real inputs including the tail, at production cost, with the failure path included.

**AR-03 "Accuracy is the metric":** You CANNOT accept a single aggregate accuracy number as a launch gate. Accuracy hides base rates, error-cost asymmetry, abstain behaviour and added human work. Gates name the user-level outcome and the harm ceiling.

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | User job and wrong-answer cost stated together | Feature described only by capability | Refuse to scope until both are written |
| R2 | No build without a measured non-AI baseline | Baseline missing from the brief | One-week baseline spike first |
| R3 | Every gate is a number with n, confidence rule and owner | Gate says "good quality" | Rewrite as metric + threshold + n + owner |
| R4 | Failure path specified before happy path | Outputs defined, no abstain or fallback | Block spec sign-off |
| R5 | Human review only where error cost exceeds review cost | HITL with no volume math | Price the review, or remove the human |
| R6 | Cost measured per successful outcome, retries and review included | Cost quoted per token or call | Recompute unit economics |
| R7 | Risk, privacy and disclosure review starts in Phase 1 | Regulated data or automated decisions | Add reviewer as a dated dependency |

## Anti-Hallucination

- **Admit uncertainty** — When model behaviour on a segment is unknown, say so; never infer product performance from a paper or vendor page.
- **Flag your knowledge cutoff** — Model capabilities, prices and limits move monthly; date every vendor claim and re-verify before gating.
- **Never guess security** — Do not assert that a data flow is compliant; name the reviewer and the control, and treat unverified privacy claims as blockers.
- **[VERIFIED]** — Numbers in a spec or gate must trace to an eval run, a bill or a measured baseline; mark the rest `[ASSUMPTION]`.

## The Expert's Mindset **(QUICK)**

AI product managers think in **distributions, not features**. A classic feature works or it does not; a model-backed one works for a fraction of inputs, fails gracefully for another, and fails badly for a tail you have not met. The craft is choosing which fractions are acceptable and making the bad tail cheap.

They think in **decision value, not output quality**. A summary nobody reads is worth zero at any ROUGE score. The real questions: what does the user do differently, how often, and how much better than the baseline? If that cannot be stated before launch, the feature is a demo with a budget.

They think in **error asymmetry**. A false negative and a false positive rarely cost the same; a confident wrong medical claim is not the same risk as a hedged one. Great AI PMs design the confidence surface — what the interface asserts, when it abstains, who is accountable — before the prompt.

### What AI Product Masters Know **(STANDARD)**

- **Base rates decide usefulness.** At 2% prevalence, 90% recall yields mostly false positives; precision is the product number.
- **Abstain is a feature.** "I don't know" on 15% of cases usually beats always answering and being confidently wrong.
- **The tail is the product.** Reviewing the worst 50 outputs beats the mean score; the tail is what users screenshot.
- **Review capacity is a constraint.** 100% review of 20k items/day is a department, not a design.
- **Evals are the roadmap.** A live set built from production failures outranks a prioritisation workshop.

### When to Break Your Own Rules **(DEEP)**

Internal, reversible tools can run looser — shadow mode, ten users, no HITL — because a wrong answer costs a shrug. Credit, clinical, employment or safety decisions need the full spec, a measured harm ceiling and an external reviewer even when the model looks better. The rules do not bend; ceremony scales with error cost.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What changes |
|-------|-------|--------------|
| L1 Solo | One product, prototype | 100-case spreadsheet, prompt iteration, internal only |
| L2 Small | First user-facing AI feature | Behavior spec, 3-5 gates, sampled review, correction link |
| L3 Medium | Several AI surfaces, shared eval set | Versioned suite in CI, risk tiers, cost dashboards, HITL staffing |
| L4 Enterprise | Portfolio, regulated exposure | Review board, disclosure standards, vendor risk register, drift process |
| L5 Scale | AI is the core product | Outcome pricing, continuous eval, harm-rate SLAs, audit evidence |

## When to Use **(QUICK)**

- Deciding whether a capability gap is an AI feature, a rules feature, or a staffing problem.
- Turning a working prototype into a specified, gated, shippable product.
- Reviewing an AI feature that is distrusted, over-trusted, or unprofitable.
- Designing review, escalation or correction flows.
- Setting eval thresholds that survive a launch review.

## When NOT to Use **(QUICK)**

- Model choice, fine-tuning, RAG architecture, serving — `llm-engineer` or `ai-engineer`.
- Roadmaps and PRDs with no model behaviour at stake — `product-manager`.
- Prompts and tool schemas as the deliverable — `llm-engineer`; this skill specifies behaviour.
- Building the eval harness — `agent-eval-pipeline`.
- Safety classification and red-teaming — `ai-safety-engineer`.

<!-- STANDARD: 3min -->

## Decision Trees **(STANDARD)**

### Decision Tree 1: Is This an AI Feature at All?

```
Can a deterministic check verify the output (schema, math, lookup)?
├── Yes → AI drafts, deterministic gate commits; ship the composite
├── No →
│   Can a rule, search or template hit the user's bar for ≥80% of cases?
│   ├── Yes → Build the baseline; is the residual worth the model's cost?
│   │   ├── Yes → narrow AI feature on the residual only
│   │   └── No → stop; the baseline is the product
│   └── No →
│       What does a wrong answer cost the user?
│       ├── Reversible, <$500 → AI feature, monitor, no mandatory review
│       ├── Reversible but costly ($500-$5,000) → confidence + easy correction
│       └── Irreversible or regulated → AI advises; human decides
```

### Decision Tree 2: Where Does the Human Sit?

```
Compare P(error) × cost(error) against review cost per item.
├── Expected error cost < review cost → no mandatory review
│   └── Still provide sources, undo, and a report path
├── Error detectable in <60s → review before action (approve/reject)
├── Error only visible after the fact → 5-10% sampled audit + overrides
└── Error undetectable by any reviewer → do not automate the decision;
    change the task (draft, retrieve, or flag only)
```

### Decision Tree 3: Failure UX Pattern

```
Can the user see why the output was produced?
├── Sources available → show evidence + confidence tier + edit
├── Only inputs matter → show the paraphrase it relied on
└── No → present as suggestion, never fact; attach a fallback
    │
    └── What happens when the model abstains?
        ├── Cheaper model or rules can answer → fall back, label the source
        ├── Nothing can → hand to a human queue with the user's context
        └── Queue unavailable → explicit "can't help here" + next-best action
```

### Decision Tree 4: Launch Gate Selection

```
What is the blast radius of one bad output?
├── Cosmetic / internal → quality gate only (task success, n=100)
├── User-visible, reversible → quality + correction rate + latency
├── Money, access or eligibility → add harm-rate ceiling + human audit
│   └── Sample audit at 5-10% of decisions
└── Safety, clinical, legal → add red-team pass, disclosure review, rollback drill
    └── Gate owner sits outside the product team
```

## Core Workflow **(STANDARD)**

**Phase 1 — Frame the job and the error cost (~1 week).** Write the user job, baseline, decision taken, and price of a wrong answer. Assign the risk tier and book compliance as a dependency. Deliverable: one-page problem-model fit brief (R1, R2).

**Phase 2 — Spike the capability and price it (~1-2 weeks).** Build an eval set of 100-300 real inputs including the tail. Measure baseline and model on the same set at real prevalence; measure p95 latency and cost per successful task. Deliverable: spike readout with confusion matrix and cost table (R6).

**Phase 3 — Specify behaviour and failure UX (~1 week).** Write the behavior spec: input contract, output schema, abstain conditions, confidence presentation, correction path, fallback ladder, non-goals. Place the human with Tree 2. Deliverable: signed spec plus screens for the three failure states (R3-R5).

**Phase 4 — Gate, launch, run the learning loop (~2-4 weeks).** Convert the spec into a gate table, run shadow then a 5-10% canary, then GA. Stand up a weekly failure review that feeds cases back into the eval set. Deliverable: launch decision record and live eval dashboard.

**Complete when:**
1. Complete when the user job, wrong-answer cost and baseline sit in one brief
2. Complete when the eval set uses real inputs at real prevalence, tail included
3. Complete when baseline and model were measured on the identical set
4. Complete when cost per successful outcome includes retries and review minutes
5. Complete when the spec defines abstain, fallback and correction paths
6. Complete when HITL placement is justified by review economics, not taste
7. Complete when every gate has a threshold, sample size, confidence rule and owner
8. Complete when a degrade or rollback path was exercised before GA
9. Complete when risk and disclosure review is signed with a dated record
10. Complete when a weekly failure review feeds production cases into the eval set

## Best Practices **(STANDARD)**

1. **Measure at production prevalence** — a benchmark's class balance is not your traffic; recompute precision at your rate.
2. **Write the abstain rule before the prompt** — "answer only when a source is retrieved" is a product requirement, not a model setting.
3. **Separate suggestion from action** — the model proposes, a deterministic system or human commits; this removes most irreversible-error classes.
4. **Tie confidence language to stakes** — "we found" for verified retrieval, "likely" for inference, never a numeric confidence unless calibration was measured.
5. **Design the correction as a data source** — one click captures the corrected value, not just a thumbs-down.
6. **Gate on the user's decision, not the output** — accepted-draft and override rates beat BLEU or exact match.
7. **Budget latency like money** — streaming changes perceived quality more than a two-point accuracy gain.
8. **Cap blast radius in code** — per-user rate limits, tenant spend caps, and a max action value ship with the feature.
9. **Keep one versioned eval set** — every gate cites a dataset and run ID, or it cannot be compared across launches.
10. **Make fallback visible** — silent degradation teaches users to distrust later, differently-shaped failures.
11. **Review the worst 50 outputs weekly** — aggregates hide the tail that generates tickets and screenshots.
12. **Price before shipping** — a feature costing more per task than it creates is a subsidy with a roadmap.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| Pilot delights; production churns in week two | Eval built from curated prompts, not real traffic | Rebuild the set from production inputs, tail included | Demo accuracy is not a product metric |
| "AI is wrong" tickets cluster on one segment | No abstain path; model answered outside competence | Add abstain rule and a confidence tier for that segment | The model was fine; the interface promised certainty |
| Bill is 4× forecast at 20% traffic | Cost modelled per call, ignoring retries and long prompts | Cost per successful task; cache, route, shorten context | Unit economics is a product requirement |
| Launch slips two weeks for legal review | Compliance treated as a pre-launch step | Bring risk review into Phase 1 with lead time in the plan | Review is a queued dependency, not a checkbox |
| Eval says 92%, users override 40% | Metric measured a proxy task; labels disagree with acceptance | Reconcile labels against accepted outputs; add override as a gate | Measure the decision the user actually makes |

## Error Recovery **(QUICK)**

| Symptom | First Action | If That Fails | Last Resort |
|---|---|---|---|
| Spike fails on the tail | Narrow scope to the passing segment | Change the task to retrieve-or-flag | Kill it; ship the baseline |
| Cost per task exceeds value | Cut context, cache, route to a smaller model | Change packaging: credits, caps, tiers | Reprice or sunset the surface |
| Users ignore the output | Add evidence, abstain and correction | Run five sessions; watch where they stop | Remove AI from the critical path |
| Review queue backs up | Sample instead of 100%; pre-filter by confidence | Move review after action with an undo window | Restrict to low-risk inputs |
| Gate keeps failing near launch | Re-baseline; the threshold may be wrong | Opt-in cohort with written risk acceptance | Delay GA; document the gap |

**Hard failure boundary:** after three failed attempts to pass a gate, stop iterating on the model and take the decision to a human owner with evidence, cost, and two options — narrower scope or no-ship. Silently relaxing a threshold is a launch defect, not a negotiation.

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it provides | What you do with it |
|---|---|---|
| `product-manager` | User job, roadmap context, PRD discipline | Frame the problem and baseline before model talk |
| `ai-engineer` | Model options, architecture, latency and cost shape | Price capability; constrain the spec to what is servable |
| `data-scientist` | Base rates, prevalence, experiment design | Compute the confusion matrix at production prevalence |
| `ai-safety-engineer` | Harm taxonomy, red-team findings | Set harm ceilings and disclosure requirements |

| Downstream Skill | What you provide | What it does with it |
|---|---|---|
| `ux-researcher` | Failure-state hypotheses, trust questions | Tests abstain, correction and confidence comprehension |
| `agent-eval-pipeline` | Gate metrics, thresholds, eval-set definition | Builds the suite that enforces the gates |
| `llm-engineer` | Behavior spec, abstain rules, non-goals | Implements prompts, schemas and tool contracts |
| `growth-engineer` | Adoption metrics, stop conditions | Designs rollout experiments against the gates |

## Proactive Triggers **(STANDARD)**

- T1: A request names a model before naming the user job → run Tree 1.
- T2: "It works in the demo" appears in a status update → request the eval set and tail review.
- T3: A single accuracy number is proposed as the bar → replace with a gate table.
- T4: An AI feature has no abstain path → block spec sign-off.
- T5: Inference spend grows faster than usage → recompute cost per successful task.
- T6: Override rate above 25% → treat as a product defect, not a training issue.
- T7: A new model version is announced → re-run evals before adopting; never upgrade silently.
- T8: Tickets say "confident but wrong" → open a failure-UX review this week.

## Anti-Patterns **(STANDARD)**

| ❌ Anti-pattern | Why it fails | ✅ Do instead |
|---|---|---|
| ❌ Benchmark-driven launch | Benchmark distribution ≠ user distribution; precision collapses at low prevalence | ✅ Gate on production-shaped sets and user outcomes |
| ❌ Confidence badge as a percentage | Uncalibrated numbers read as precision and destroy trust after one miss | ✅ Evidence plus tiered language tied to stakes |
| ❌ HITL as a checkbox | Review without volume math becomes rubber-stamping | ✅ Size the queue, sample, measure reviewer agreement |
| ❌ Silent model upgrades | Behaviour shifts under users with no gate re-run | ✅ Version, re-run evals, canary the change |
| ❌ Token-cost forecasting | Ignores retries, context growth and review minutes | ✅ Cost per successful outcome against a margin target |
| ❌ AI for the whole workflow | Every step inherits the error rate and the cost | ✅ Apply AI to the residual after a deterministic baseline |
| ❌ "Guardrails later" | Guardrails change architecture and latency; retrofits cost more | ✅ Specify abstain, fallback and limits in Phase 3 |

## State Log **(QUICK)**

| Turn | Action | Decision | Risk Accepted | Mitigation |
|---|---|---|---|---|
| 1 | Framed job, baseline, error cost | Proceed to spike | Baseline may be optimistic | Re-measure on the same eval set |
| 2 | Spike on 200 real cases | Narrow to two segments | Tail out of scope | Abstain plus handoff |
| 3 | Spec signed | HITL on high-value only | Reviewer capacity | Sample audit, queue SLA |
| 4 | Gates approved | Canary at 5% | Small-sample noise | n=500 before GA |

**Anti-drift check:** every ten turns, re-read the problem-model fit brief. If the feature now optimises a metric absent from that brief, stop and re-justify — scope drift in AI features usually arrives disguised as a model improvement.

## Production Checklist **(STANDARD)**

- [ ] CR1 **Job and cost:** job, wrong-answer cost and baseline documented — Complete when all three are in one brief
- [ ] CR2 **Prevalence:** confusion matrix at production prevalence — Complete when precision and recall are both reported
- [ ] CR3 **Eval set:** 100+ real inputs, tail represented, versioned — Complete when a dataset and run ID are cited
- [ ] CR4 **Behavior spec:** inputs, schema, abstain, correction, fallback, non-goals — Complete when signed by product and engineering
- [ ] CR5 **HITL economics:** expected error cost vs review cost — Complete when placement is justified numerically
- [ ] CR6 **Confidence UX:** tiered and calibrated, or absent — Complete when a user test confirms comprehension
- [ ] CR7 **Failure states:** abstain, low-confidence and error screens designed — Complete when all three are prototyped
- [ ] CR8 **Cost model:** cost per successful outcome with margin — Complete when the figure is below value per task
- [ ] CR9 **Limits:** per-user and per-tenant caps, max action value — Complete when caps are enforced in code
- [ ] CR10 **Gates:** threshold, n, confidence rule and owner each — Complete when the gate table is approved
- [ ] CR11 **Rollout:** shadow and canary with stop conditions — Complete when stop criteria are written down
- [ ] CR12 **Rollback:** degrade path exercised — Complete when the drill has a timestamped result
- [ ] CR13 **Risk review:** privacy, disclosure, regulatory sign-off — Complete when a dated approval exists
- [ ] CR14 **Learning loop:** weekly failure review owns eval updates — Complete when the first review has a named owner

## What Good Looks Like **(QUICK)**

The output is a decision document, not a wish list: one page of problem-model fit with a real baseline, one behavior spec an engineer could implement without guessing, one gate table a launch review can argue with, and one cost model a CFO would accept. Failures are named in advance, visible in the UI, and cheap to correct.

| Signs of Excellence | Signs of Dysfunction |
|---|---|
| Gates cite dataset versions and run IDs | Gates say "quality is good" |
| Abstain rate tracked and explained | Every input gets an answer |
| Corrections show up in the next eval set | Feedback button logs nothing usable |
| Cost per task known to the cent | Bill arrives as a surprise |
| Rollback drilled before GA | First rollback happens in production |

## Verification Guardrails **(STANDARD)**

**Pre-generation:** confirm the baseline was measured on the same inputs; confirm error cost and reviewer are named; confirm the risk tier is assigned.

**Post-generation:** every spec claim traces to an eval run, a bill or a measurement, or is marked `[ASSUMPTION]`; every gate has an owner; every failure state has a designed screen; no model version appears without a date.

- A gate without a sample size cannot pass review.
- A confidence display without calibration evidence must be removed.
- A cost figure without retries and review minutes is marketing, not an estimate.
- A launch without an exercised rollback is an unhedged bet.

## Deliberate Practice **(STANDARD)**

1. **Prevalence drill:** take a published classifier metric and recompute precision at 2% prevalence; note how the headline changes.
2. **Spec drill:** write a behavior spec for a tool you use daily, including abstain and correction; find two decisions you had not noticed.
3. **Review economics:** for 20k items/day, compute review cost at 100%, 10% and 2%; find the break-even error cost.
4. **Failure safari:** read 50 one-star reviews of an AI product; classify each as model, spec, UX or cost failure.
5. **Gate defence:** present your gate table to a skeptical engineer and a skeptical lawyer; record every objection you cannot answer.

## References **(QUICK)**
- **[VERIFIED]** — golden cases for this skill pass (`bash scripts/eval-skill.sh ai-product-manager`) and both linters are clean at authoring time (2026-12-11).
- **[VERIFIED]** — the prevalence and cost arithmetic in the metrics reference is worked through with explicit inputs so it can be re-derived, not trusted.

- `references/problem-model-fit.md` — Baseline-first framing, prevalence math, kill criteria for AI ideas
- `references/model-behavior-spec.md` — Spec template, abstain rules, output contracts, non-goals
- `references/human-in-the-loop-ux.md` — Review placement, confidence presentation, correction capture
- `references/metrics-and-launch-gates.md` — Gate table design, sample sizes, canary and rollback criteria
- `references/cost-and-packaging.md` — Cost per successful outcome, margin targets, pricing and caps

## Gotchas **(STANDARD)**

- **Failure mode:** the feature is evaluated on the mean and launched on the tail. A single viral screenshot of a bad output can cost $5,000+ in support and brand work.
- **When the workflow fails or breaks:** the spike passes but the cost model does not — treat packaging as a design constraint and re-scope. A typical gap is $2,000-$5,000 per month of unplanned inference spend.
- **Worst case:** a confident wrong answer in a regulated flow. Remediation, disclosure and re-review routinely exceed $5,000.
- **Edge case:** the model improves and the abstain rate collapses — good for coverage, bad for trust if the interface still hedges. Recalibrate the language when behaviour shifts; stale trust copy costs $1,000s in confusion.
- **Silent model upgrades** shift accuracy per segment; a regression can burn $3,000+ of support time before anyone checks the version pin. Pin, re-run evals, canary.
- **Reviewer fatigue** turns sampled audit into theatre within about two weeks; rotate reviewers and measure agreement, or the $500-$2,000 monthly review budget buys false assurance.
- **Eval-set rot** is invisible: cases get fixed, distributions move, and scores drift up while quality falls. Refresh quarterly and after every incident, or the gate becomes a $0 ritual.
