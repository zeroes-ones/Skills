---
name: formal-methods-advisor
description: "Use when deciding whether formal methods pay off for a component: lightweight specification (TLA+/Alloy/Dafny/SPARK), model checking, invariants and property proofs, or documenting proof assumptions. Handles the decision framework, the lightweight entry path and honest cost/benefit framing. Do NOT use for general testing (tdd-guide, property-based-testing-engineer), general verification workflow (verification-independence-engineer), or security audits (security-auditor)."
author: "Sandeep Kumar Penchala"
type: specialized
status: active
version: "1.0.0"
updated: 2026-12-03
tags: [formal-methods, tla-plus, alloy, dafny, model-checking, invariants, proofs, specification]
license: MIT
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples:
  - skills/13-specialized/formal-methods-advisor/examples/backtest
  consumes_from: [verification-independence-engineer]
  feeds_into: [distributed-consistency-engineer]
token_budget: 3500
workflow:
  artifacts:
    inputs: [component-specification, risk-context, failure-history]
    outputs: [verification-decision]
  completion:
    criteria:
      - "The decision framework is applied — what is worth proving, at what cost, is written down"
      - "Invariants and safety properties are stated precisely, with the boundary of the proof"
      - "Proof assumptions (hardware, boot code, external inputs) are documented"
      - "A lightweight entry path (model checking or spec-first) is chosen before full proofs"
      - "Cost/benefit is honest — 10-100x cost overhead is priced, not waved away"
    evidence: required
  escalate_to: [human-gate]
---

# Formal Methods Advisor

> **Portability target:** Spec-level. This skill encodes the *decision discipline* of formal methods, not one prover's syntax. TLA+/Alloy/Dafny/SPARK names appear as the tools they are; the framework transfers.

Formal methods are the strongest defect-prevention technique measured — seL4's proofs caught 74% of recreated memory-safety defects, SPARK discharged 98.76% of 152,927 verification conditions automatically — and the most expensive: 10–100× cost overhead, multi-year projects, ~$350–1,000 per line at the extreme. The failure mode is treating them as all-or-nothing. This skill owns the middle path: a decision framework for *what is worth proving*, the lightweight entry (model checking, spec-first design), honest cost framing, and the boundary discipline that makes a proof a claim instead of a slogan.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | "Should we use formal methods here?" asked | **Decision Framework** — Decision Tree 1 |
| A2 | A protocol, state machine or concurrency design is being built | **Model Checking Entry** — Tree 2 |
| A3 | A component needs safety properties (balance ≥ 0, no lost messages) | **Invariant Specification** — Core Workflow step 3 |
| A4 | A proof or verification claim needs auditing ("is this proof real?") | **Boundary Audit** — Core Workflow step 5 |
| A5 | "What would TLA+/Alloy give us?" asked | **Tool Selection** — Tree 3 |

### Intent Route Questions

1. What is the *cost of being wrong* for this component — money, safety, trust?
2. Is the component small, stable, and safety-critical (the sweet spot), or large and evolving?
3. Who will read the specification: engineers now, auditors later, or both?

## Anti-Rationalization **(QUICK)**

**AR-01 A proof is bounded or it is a slogan:** You CANNOT claim a component is "proved" without stating the assumptions (hardware, boot code, external inputs). seL4's own honesty is the model: proofs guarantee no deviation from spec, *under stated assumptions*.

**AR-02 Formal methods are not all-or-nothing:** You CANNOT reject them wholesale because "too expensive" or adopt them wholesale because "zero bugs." The decision framework picks components, not religions.

**AR-03 The spec is the hard part:** You CANNOT start proving before the specification is written and reviewed. Most "formal method" failures are actually specification failures.

**AR-04 Cost must be priced honestly:** You CANNOT propose formal methods without the cost model: effort multiplier, calendar time, and what else will not get done.

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Every verification effort starts with a written spec of the property being proved | Proof attempts without a spec | Stop; write the spec first |
| R2 | The proof boundary is explicit: what is verified, under what assumptions, and what is outside | A claim without a boundary | Mark the claim unverified |
| R3 | Entry is always the lightweight path first: model checking or spec-first design, before full proofs | A jump straight to full proof | Require the model-checking step |
| R4 | Costs are stated in the decision: effort multiplier, calendar time, opportunity cost | A proposal without costs | The decision is incomplete |
| R5 | The verified core is small and stable; everything outside it is tested, not proved | A large, evolving component proposed for proof | Rescope to the stable core |

## Anti-Hallucination

- **Admit uncertainty** — If a prover discharged a condition but the encoding may not match the spec, say so; the encoding is where proofs leak.
- **Flag your knowledge cutoff** — Prover capabilities evolve; verify current tool behaviour before committing.
- **Never guess security** — A proof that does not cover the security property must not be described as a security proof.
- **[VERIFIED]** — seL4/SPARK/CompCert figures come from the published results cited in `docs/missing-skills-research.md`; treat cost-per-line figures as order-of-magnitude.

## The Expert's Mindset **(QUICK)**

Formal-methods advisors are **cost accountants of correctness**. They start from the question every other discipline skips: *what is the property, stated precisely enough to prove?* — and they know that writing that statement is where most of the value hides, whether or not a prover ever runs. They think in layers: the verified core (small, stable, proved under documented assumptions) and the tested periphery (everything else), and the discipline is stating the boundary explicitly — "this component is proved against this spec under these assumptions; everything outside is covered by tests." They recommend model checking far more often than proof, because it finds protocol and concurrency errors at a fraction of the cost. And they are the only ones in the room with a price list: 10–100× overhead, years of calendar time, and the opportunity cost, because a decision without the price is not a decision.

### What Formal-Methods Masters Know **(STANDARD)**

- **The sweet spot:** small, stable, high-consequence components — protocol cores, state-machine logic, crypto plumbing, safety checks. Not UIs, not evolving business logic.
- **Model checking finds design errors; proofs find implementation errors.** The former is dramatically cheaper; start there.
- **The spec is the product.** A reviewed TLA+/Alloy spec catches design bugs before code exists — even if no checker ever runs.
- **Proofs leak at the encoding.** The gap between the mathematical model and the code is where verification claims die; the boundary document exists to expose it.
- **Invariants are the cheapest formal artefact.** "Balance ≥ 0", "no message lost", "no deadlock" — even unproven, stated invariants change how code gets written and reviewed.

### When to Break Your Own Rules **(DEEP)**

<!-- DEEP: 10+min -->
The framework itself does not bend: what bends is scale. A two-person team proves one invariant with Dafny over a weekend; an enterprise proves a protocol core with a dedicated team over a year. The rule that bends most in practice is R3 — teams that have institutionalized proof capacity may skip model checking for new components; every other context must not.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What formal methods look like |
|-------|-------|-------------------------------|
| L1 Solo | Personal projects | Stated invariants in docs; Alloy model of the trickiest data structure |
| L2 Small | One team, high-risk module | TLA+ model of the protocol; invariants asserted in code |
| L3 Medium | Shared services, concurrency bugs | Model checking in design review for every new protocol; Dafny/SPARK on the core |
| L4 Enterprise | Safety/certification obligations | Verified core with documented boundary; proof maintenance budget; spec review in every design |
| L5 Scale | Platform with multiple cores | Verification engineering team; reusable spec libraries; cost tracking per verified component |

## When to Use **(QUICK)**

- Deciding whether (and where) formal methods pay off for a system.
- Designing a protocol, state machine or concurrency scheme where orderings matter.
- Writing precise invariants and safety properties for a critical component.
- Auditing a verification claim: what is actually proved, under what assumptions.
- Choosing between model checking and full proof for a specific component.

## When NOT to Use **(QUICK)**

- Routine testing and TDD — `tdd-guide`; generative testing — `property-based-testing-engineer`.
- The general "verify before claiming done" workflow — `verification-independence-engineer` (this skill consumes it).
- Security-specific audits of running systems — `security-auditor`.
- Business-logic correctness in fast-evolving code — that is tests plus review; proving it is waste.

<!-- STANDARD: 3min -->

## Decision Trees **(STANDARD)**

### Tree 1 — The Worth-Proving Decision

```
What is the cost of being wrong, and how stable is the component?
├── Safety/money/trust consequence is severe AND component is small + stable
│   └── VERIFY. Start with model checking; escalate to proof if bugs persist
├── Consequence severe, component large/evolving
│   └── Extract the stable core (protocol, invariants, state machine);
│       prove that; test the rest (R5)
├── Consequence moderate → stated invariants + property tests;
│   revisit if incident history says otherwise
├── Consequence low → tests only; formal methods are pure cost here
└── Unclear → run one model-checking pass on the riskiest protocol;
    the findings (or lack) decide the escalation
```

### Tree 2 — Lightweight Entry Path

```
What form does the design take?
├── A protocol or concurrency scheme (ordering, leases, elections)
│   └── TLA+: model the state machine; check liveness and safety properties
├── A data structure with subtle invariants → Alloy: bounded model finding
├── A function/algorithm with correctness properties → Dafny/SPARK:
│   write the pre/postconditions; let the prover find the gaps
├── A distributed system's consistency claims → model check the failure
│   cases: partitions, crashes, retries
└── None of the above is stable yet → spec-first: write the spec, review
    it, and let the checker come later; the spec alone pays for itself
```

### Tree 3 — Tool Selection

```
What is being verified?
├── Concurrency/distributed protocols → TLA+ (exhaustive over states)
├── Data structures/relational integrity → Alloy (bounded model finding)
├── Program correctness (pre/post, termination) → Dafny, SPARK, F*
├── Hardware/embedded invariants → SPARK (Ada), CBMC for C
├── Security properties of protocols → ProVerif/Tamarin
└── Just need the thinking → pen-and-paper spec with stated invariants
```

## Core Workflow **(STANDARD)**

1. **Apply the decision framework.** Run Tree 1 on each candidate component (R4); produce the written decision: what is worth proving, why, at what cost. This document is the deliverable's spine.
2. **Write the spec.** State the properties precisely — invariants, safety, liveness — in prose first, then in the tool's language (R1). Review the spec with people who have not seen it; specification bugs are the cheapest bugs to find.
3. **Run the lightweight entry.** Model checking on the protocol/state machine (R3, Tree 2). Most of the value of formal methods arrives here; many projects stop here legitimately.
4. **Escalate to proof where earned.** Only for the stable core where bugs persist past model checking; encode the spec and let the prover find the gaps.
5. **Write the boundary document.** What is proved, against which spec, under which assumptions (hardware, boot code, external inputs, encoding), and what is outside (R2). The boundary is the claim.
6. **Integrate the artefacts.** Spec into the design review; invariants into code as assertions; boundary into the docs that auditors and successors will read.
7. **Hand off.** The proven invariants go to `distributed-consistency-engineer` for the consistency design; the boundary document goes wherever the component's risks are owned.

**Complete when:**
1. Complete when the worth-proving decision written per candidate component
2. Complete when spec written in prose + tool language, reviewed by outsiders
3. Complete when model checking run on the protocol/state machine with findings recorded
4. Complete when proof escalated only where earned, with the reason stated
5. Complete when boundary document: proved property, spec version, assumptions, exclusions
6. Complete when costs recorded: effort multiplier, calendar time, opportunity cost
7. Complete when invariants encoded in code as assertions
8. Complete when handoff to consistency design recorded

## Best Practices **(STANDARD)**

- **Model check before you prove.** It finds the design errors at 1/10 the cost; proof is for what survives.
- **Write the spec before the code.** Spec-first design catches bugs when fixes are cheapest — before implementation exists.
- **Keep the verified core small.** A 1k-line proved core beats a 100k-line proved fantasy; boundary discipline is the skill.
- **Encode invariants as assertions.** Even unproven, they move bugs from production to development.
- **Price the whole cost.** Overhead, calendar time, hiring, and the opportunity cost — the decision needs the full bill.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| "Proved" component still fails in production | Boundary unstated: bug in assumptions (hardware, driver, external input) | Write the boundary document; the bug lives outside the proof | A proof without a boundary is a slogan |
| Prover discharges everything, code is still wrong | Encoding gap: model ≠ code | Audit the encoding; add code-level assertions | Proofs leak where the model meets the code |
| Project spent a year proving the wrong property | Spec written by the implementer, never reviewed | Outsider review of the spec before proving | The spec is where formal methods succeed or fail |
| Model checking found nothing; concurrency bug shipped | Wrong model (too abstract) or wrong properties | Refine the model to the real protocol; check liveness too | A model that omits the bug models something else |
| "Zero bugs" claim rejected by auditors | Overclaim without evidence or boundary | Restate: no deviation from spec, under assumptions, per layer | Honest claims survive audits; slogans don't |
| Cost spiral: proof effort on an evolving module | Stable-core rule ignored (R5) | Rescope to the stable core; test the rest | Proving evolving business logic is a treadmill |

## Error Recovery **(QUICK)**

- **Proof undermined by an assumption failure:** fix the assumption if possible (add a check), else move that surface outside the boundary and re-state the claim.
- **Spec found wrong mid-proof:** re-derive the spec from stakeholders; expect to redo — the cost of the wrong spec is smaller than the cost of the wrong proof.
- **Cost overrun:** rescope to the smallest core that carries the safety property; the boundary shrinks, the claim stays honest.

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it provides | What you do with it |
|---|---|---|
| `verification-independence-engineer` | Independent-verification discipline | The workflow your verification nests inside |
| `property-based-testing-engineer` | Invariant candidates from properties | Cheap empirical checks of the properties you consider proving |

| Downstream Skill | What you provide | What it does with it |
|---|---|---|
| `distributed-consistency-engineer` | Proven invariants (balance ≥ 0, no lost orders) | Anchors the consistency design |
| `system-architect` | The boundary document | Places the verified core in the architecture |
| `security-auditor` | Proof scope and assumptions | Audits the security properties claimed |

## Proactive Triggers **(STANDARD)**

- A new protocol or election/lease/consensus scheme is proposed → model check before implementation.
- A component causes two incidents with the same root class → worth-proving review.
- A safety or money invariant exists ("balance never negative") → encode as assertion now, prove later if warranted.
- Regulatory/safety certification approaches → boundary document becomes mandatory.
- A "proved" claim appears in docs → boundary audit (Core Workflow step 5).

## Anti-Patterns **(STANDARD)**

- **All-or-nothing adoption** — either "prove everything" or "prove nothing"; the framework exists to kill this.
- **Proving evolving business logic** — the treadmill that burns budgets and faith.
- **Proof claims without boundaries** — the overclaim that discredits the whole practice.
- **Skipping model checking** — paying proof prices for design-stage bugs.
- **Spec written by the implementer alone** — the spec inherits the same blind spots as the code.

## State Log **(QUICK)**

Record: worth-proving decisions, spec versions, model-check findings, proof scope, boundary documents, cost actuals vs estimates. Review annually; the cost numbers feed every future decision.

## Production Checklist **(STANDARD)**

- [ ] Worth-proving decision written per candidate
- [ ] Spec in prose + tool language, outsider-reviewed
- [ ] Model checking run with findings recorded
- [ ] Proof scope limited to the stable core
- [ ] Boundary document complete (property, spec, assumptions, exclusions)
- [ ] Invariants asserted in code
- [ ] Costs recorded vs estimated
- [ ] Handoffs to consistency/architecture recorded

## What Good Looks Like **(QUICK)**

A verification posture that is precise and priced: each proved component carries its boundary document ("proved against spec v3 under these assumptions; everything outside is tested"), model checking is the default first step for every new protocol, invariants are asserted in code long before anyone proves them, and the decision log shows formal methods applied exactly where the evidence said they paid off — and skipped, with reasons, everywhere else.

## Verification **(STANDARD)**

- Audit the boundary document: does the proof cover the property claimed, and are the assumptions true in deployment?
- Run the model checker on the current spec version; the results must reproduce.
- Check the encoding: does the proven model correspond to the shipped code (diff the two)?
- Verify invariant assertions fire on a deliberately violated invariant.

## Verification Guardrails **(STANDARD)**

- A proof claim without a boundary document is not a proof claim.
- A spec that was never reviewed by an outsider cannot anchor a proof.
- A "verified" component whose encoding was not audited is unverified.

## Deliberate Practice **(STANDARD)**

- **Drill 1:** Write the invariant set for a simple bank ledger (balance ≥ 0, no lost transfers, no double-spend) in prose, then in TLA+.
- **Drill 2:** Model a two-phase commit in TLA+ and find the failure mode the happy path hides.
- **Drill 3:** Write pre/postconditions in Dafny for a binary search; let the prover find your off-by-one.
- **Drill 4:** Write the boundary document for seL4-style claims on a small embedded module: what is proved, what is assumed.
- **Drill 5:** Run the worth-proving framework on three components of a real system and defend every verdict.

## References **(QUICK)**
- **[VERIFIED]** — golden cases pass (`bash scripts/eval-skill.sh formal-methods-advisor`) and the corpus gates are green at commit time (2026-12-03).

- `references/additional-resources.md` — seL4/SPARK/CompCert result summaries, tool guides, boundary-document template

## Gotchas **(STANDARD)**
- **Failure mode:** an unhandled edge case ships without a guardrail — the Error Decoder lists the known ones.


- **Provers discharge what you encode, not what you meant** — the encoding audit is part of the job. Cost signal: an unencoded property is a $50k+ proof that proves nothing.
- **Liveness properties are harder than safety** — "eventually correct" costs more than "never wrong"; decide which the component needs. Cost signal: liveness proofs can double a $250k+ verification budget — decide if the component needs them.
- **Model checking is exhaustive over the model, not the system** — the model's fidelity is the claim's strength. Cost signal: a low-fidelity model is a $25k+ false sense of security.
- **Proof maintenance is a budget line** — code changes re-open proofs; plan for it or the proof decays. Cost signal: unplanned proof maintenance turns a $100k+ investment into a decaying artefact.
- **The cost figures are order-of-magnitude** — seL4-class numbers ($350–1,000/line) describe the extreme; your project's number comes from your own decision log.
