---
name: legacy-sustainability-engineer
description: "Use when technical debt needs engineering treatment: quantifying debt in currency, interest modelling, strangler-fig sequencing economics, rewrite-vs-rehabilitate decisions, debt registers with ownership, or code-health trend tracking. Handles debt taxonomy, cost models and paydown prioritization. Do NOT use for personal-finance debt strategy (debt-optimizer), mechanical refactoring (code-simplification), or migration execution (migration-architect)."
author: "Sandeep Kumar Penchala"
type: specialized
status: active
version: "1.0.0"
updated: 2026-12-03
tags: [technical-debt, legacy-code, strangler-fig, rewrite, rehabilitation, debt-register, code-health]
license: MIT
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples:
  - skills/13-specialized/legacy-sustainability-engineer/examples/backtest
  consumes_from: [code-simplification, brownfield-adoption-planner]
  feeds_into: [migration-architect]
token_budget: 3500
workflow:
  artifacts:
    inputs: [code-health-data, incident-history, delivery-metrics]
    outputs: [debt-management-plan]
  completion:
    criteria:
      - "Debt is classified by type with a cost model that prices interest in delivery time and currency"
      - "A debt register exists with ownership and last-touched dates"
      - "Rewrite-vs-rehabilitate decisions are made with evidence, not frustration"
      - "Paydown is prioritized by risk x interest, with a strangler-fig sequence where applicable"
      - "Code-health trend is tracked with a defined metric and review cadence"
    evidence: required
  escalate_to: [human-gate]
---

# Legacy Sustainability Engineer

> **Portability target:** Spec-level. This skill encodes debt economics and paydown strategy, not one language's refactoring tools. The cost models are arithmetic; tool names appear as examples.

Faults have long-tail lifetimes — many survive for months or years — and most system versions carry several simultaneous faults. Debt compounds the same way: every change made on top of debt pays interest in slower delivery and higher defect rates, and the interest is invisible until someone prices it. This skill owns that pricing, and the decisions it funds: what to rehabilitate, what to rewrite, what to accept, and in what order.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | "Should we rewrite this module?" asked with frustration | **Rewrite-vs-Rehabilitate** — Decision Tree 1 |
| A2 | A debt backlog or register needs building | **Debt Register** — Core Workflow step 3 |
| A3 | Debt needs a business case ("why does this cost us money?") | **Interest Model** — Core Workflow step 2 |
| A4 | A legacy system needs modernization in stages | **Strangler Sequencing** — Tree 2 |
| A5 | "Is the codebase getting better or worse?" asked | **Health Trend** — Tree 3 |

### Intent Route Questions

1. Which debts hurt *now* (delivery time, incidents), and which are cosmetic?
2. Who owns the debt, and who would own the fix?
3. What is the business horizon — is the system being replaced in a year or supported for ten?

## Anti-Rationalization **(QUICK)**

**AR-01 A rewrite is a bet, not a feeling:** You CANNOT propose a rewrite because the code is ugly. Rewrites are justified by economics — unrecoverable architecture, dead platform, no testability — and they have a failure rate to respect.

**AR-02 Debt without ownership is fiction:** You CANNOT put debt in a register with no owner. Unowned debt is just an opinion that someone else should suffer.

**AR-03 Interest must be priced:** You CANNOT prioritize debt by "badness" alone. Debt pays interest in delivery time, defect rate and risk; the number is computable and the priority is risk × interest.

**AR-04 The strangler is the default, not the fallback:** You CANNOT default to big-bang replacement. Incremental strangulation keeps the system working and revenue flowing; big-bang is the exception with written justification.

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Every debt entry: type, location, owner, interest (priced), and date observed | A debt mentioned without these fields | It is not in the register yet |
| R2 | Rewrite-vs-rehabilitate decisions cite evidence: delivery metrics, incident history, testability | A rewrite decided on aesthetics | Require the evidence before the decision |
| R3 | Paydown order is risk × interest, not annoyance | "We'll fix the ugly one first" | Re-sort by the model |
| R4 | Every debt paydown has a stopping criterion — done means measured, not felt | A paydown with no definition of done | Define the measure (metric, test, or removal) |
| R5 | Accepted debt is dated and revisited; acceptance is a decision, not an omission | Debt accepted silently | Record it with an expiry date |

## Anti-Hallucination

- **Admit uncertainty** — Interest estimates are estimates; state the assumptions behind each number.
- **Flag your knowledge cutoff** — Modernization tooling changes; verify before promising automatic migration results.
- **Never guess security** — Legacy debt in security-sensitive paths ranks by risk, not annoyance; a vulnerable legacy module is not "accepted debt" without a security review.
- **[VERIFIED]** — Long-tail fault lifetimes and multi-fault versions come from the Defects4J/BugsInPy analysis cited in `docs/missing-skills-research.md`.

## The Expert's Mindset **(QUICK)**

Legacy-sustainability engineers are **debt accountants who ship**. They know the vocabulary matters: debt is not "bad code" but a quantified claim — *this choice costs us X delivery days and Y defects per quarter* — and the register is the ledger. They treat the rewrite as the most expensive and least reliable tool in the box: the strangler fig — replace the system slice by slice behind a routing boundary, delete the old slice, repeat — is the default because it compounds *progress* instead of *risk*. They price interest in three currencies (delivery time, defect rate, onboarding cost) and prioritize by risk × interest, because a mildly ugly module on the money path outranks a monstrosity nobody touches. And they track the trend: a code-health metric that is moving in the right direction is worth more than any single refactoring, because it means the organization is paying down debt faster than it accumulates.

### What Legacy Masters Know **(STANDARD)**

- **The debt types behave differently:** architectural debt (the wrong boundaries) pays the highest interest; code debt pays per touch; test debt compounds silently; documentation debt pays at onboarding and incidents.
- **Interest is measurable:** cycle time per module, defect rate per KLOC, and onboarding time all convert "badness" into numbers.
- **Rewrite failure modes are known:** the second-system effect, feature parity drift, and the long dark period where neither system ships. A rewrite that cannot be strangled is a rewrite to be avoided.
- **The strangler needs a seam.** The routing boundary (API, facade, table) that lets new and old coexist is the enabling investment; without a seam, there is no incremental path.
- **Rehabilitation is often the cheapest option nobody priced.** A test harness plus targeted refactors frequently beats a rewrite when the architecture is sound.

### When to Break Your Own Rules **(DEEP)**

<!-- DEEP: 10+min -->
A system on a dead platform with a hard end-of-support date bends the rules toward rewrite — but even then, strangulate within the new platform. Prototypes and experiments skip the register entirely. The one rule that never bends: accepted debt is dated and revisited, because undated acceptance is how debt becomes the landscape.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What debt management looks like |
|-------|-------|---------------------------------|
| L1 Solo | Personal projects | A debt list in the repo; pay down on touch; honest README notes |
| L2 Small | One team, one codebase | Register with owners; quarterly paydown sprints; cycle-time tracking per module |
| L3 Medium | Several services, shared platform | Debt board across services; interest model in currency; strangler plans for the legacy cores |
| L4 Enterprise | Multiple legacy systems | Debt portfolio with CFO-visible numbers; rewrite-vs-rehabilitate evidence dossiers |
| L5 Scale | Platform with decades of code | Health metrics as SLOs; debt budgets per team; rehabilitation tooling teams |

## When to Use **(QUICK)**

- Building the business case for paying down technical debt.
- Deciding rewrite vs rehabilitate for a legacy module or system.
- Setting up a debt register with owners and dates.
- Planning a strangler-fig modernization sequence.
- Tracking code-health trends and defining the metric.
- Prioritizing a debt backlog by risk and interest.

## When NOT to Use **(QUICK)**

- Personal-finance debt strategy (avalanche vs snowball) — `debt-optimizer`.
- Mechanical simplification of a specific code unit — `code-simplification`.
- Executing a migration or modernization — `migration-architect` (this skill feeds it the plan).
- Brownfield onboarding strategy — `brownfield-adoption-planner` (this skill consumes it).

<!-- STANDARD: 3min -->

## Decision Trees **(STANDARD)**

### Tree 1 — Rewrite vs Rehabilitate

```
What is the evidence?
├── The architecture itself is wrong (boundaries, data model) → REWRITE
│   └── Only via strangler with a routing seam; big-bang only with a
│       written risk acceptance
├── The architecture is sound, the code is bad → REHABILITATE
│   └── Test harness first, then targeted refactors, measured per module
├── The platform is dead (unsupported, unhireable) → REWRITE the platform
│   └── Strangulate within the new platform; keep the domain logic
├── Delivery metrics show the module slows every change → price the
│   interest (Core Workflow step 2) and let the number decide
└── "It's just ugly" → REJECT the rewrite; register the debt; revisit
    when evidence exists
```

### Tree 2 — Strangler Sequencing

```
Which slice goes first?
├── Highest interest first (risk × interest) — usually the money or
│   availability path
├── Each slice must be independently shippable behind the seam
│   └── No slice that requires "everything else first"
├── Slice size fits a delivery window — months, not years
├── Old slice deletion is part of the same slice's definition of done
│   └── A strangler that never deletes is two systems forever
└── The seam itself is built first — it is the enabling investment
```

### Tree 3 — Health Metric Choice

```
What predicts pain in this codebase?
├── Cycle time per module (how long changes take) → the interest's shadow
├── Defect rate per KLOC per module → where bugs are born
├── Change coupling (files that always change together) → the missing
│   boundaries
├── Test coverage + mutation score on changed code → adequacy trend
│   (see test-adequacy-engineer)
├── Onboarding time to first commit → the documentation/tooling debt
└── Pick 2-3, trend quarterly, never one number alone
```

## Core Workflow **(STANDARD)**

1. **Inventory the debt.** Walk the codebase and the incidents: every pain point becomes an entry with type, location, owner, and date (R1). Interviews count as sources; frustration is a signal, not evidence.
2. **Price the interest.** For each entry: delivery slowdown (cycle time delta), defect rate attribution, onboarding cost, and risk (what breaks if it fails). One number per currency; assumptions stated.
3. **Build the register.** A live document the team owns: entries, owners, interest prices, decisions. The register is the ledger; the review cadence is its heartbeat.
4. **Make the rewrite-vs-rehabilitate decisions.** Run Tree 1 per major entry (R2); every rewrite decision carries the evidence dossier.
5. **Sequence the paydown.** Sort by risk × interest (R3); for rewrites, build the seam and sequence slices via Tree 2 with deletion in each slice's definition of done.
6. **Set stopping criteria.** Each paydown ends at a measure: metric improved, test added, or code deleted (R4).
7. **Date the acceptances.** Debt not being paid is accepted with a date and a revisit trigger (R5).
8. **Track the trend and hand off.** Wire the health metrics (Tree 3); hand the execution plan to `migration-architect` for delivery.

**Complete when:**
1. Complete when debt inventory written with type, location, owner, date per entry
2. Complete when interest priced per entry in delivery time, defect rate, risk
3. Complete when register live with owners and a review cadence
4. Complete when rewrite-vs-rehabilitate decisions evidenced
5. Complete when paydown ordered by risk × interest
6. Complete when strangler seams and slice sequences defined (where rewrites)
7. Complete when every paydown has a stopping criterion
8. Complete when health metrics trended and handoff to migration-architect recorded

## Best Practices **(STANDARD)**

- **Price before prioritizing.** Two days of measurement converts a religious debate into a spreadsheet.
- **Build the seam first.** The routing boundary is the difference between strangulation and big-bang.
- **Delete the old slice in the same increment.** A strangler that never deletes is two systems with one name.
- **Rehabilitate via tests.** A characterization test harness is the cheapest rehabilitation tool and the first one to buy.
- **Make debt visible in the flow.** Register entries surface in planning, not in an annual review nobody attends.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| Rewrite "almost done" for 18 months | Big-bang rewrite with no seam; feature parity drift | Strangulate; ship slices behind a boundary now | A rewrite without a seam is a hostage situation |
| Debt register exists, nothing changes | Entries unowned; no interest prices | Assign owners; price interest; tie paydown to planning | A register without owners is a wish list |
| Paydown picks the ugly module, bugs continue | Priority by annoyance, not risk × interest | Re-sort by the model; price the money path | Risk lives on the money path, not in the aesthetics |
| New team rewrote the module with all the old bugs | Second-system effect; requirements from memory | Extract behaviour tests from the old system first | A rewrite without behaviour tests is archaeology by guesswork |
| "Refactored" module still slow to change | Code debt fixed, architectural debt untouched | Re-examine boundaries; register the architecture debt | The highest-interest debt is architectural |
| Health metric green while incidents rise | Metric chosen for comfort, not prediction | Re-run Tree 3; pick metrics that lead incidents | A metric that never moves is decoration |

## Error Recovery **(QUICK)**

- **Rewrite stalled:** freeze new feature work in both systems; cut the slice list to the one that ships first; re-establish the seam.
- **Paydown abandoned mid-way:** check the stopping criterion; if it was a feeling, it was never defined — define the measure and resume.
- **Debt accepted years ago still compounding:** revisit with the interest model; undated acceptance is a bug in the register.

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it provides | What you do with it |
|---|---|---|
| `code-simplification` | Per-unit complexity reduction | The surgical tool for rehabilitation |
| `brownfield-adoption-planner` | Onboarding strategy for legacy systems | The entry path that names the debts |

| Downstream Skill | What you provide | What it does with it |
|---|---|---|
| `migration-architect` | Debt register + paydown sequence | Executes the modernization |
| `test-adequacy-engineer` | Rehabilitation targets | Measures whether tests can detect faults |
| `static-analysis-engineer` | Density hotspots | Confirms where debt is concentrated |

## Proactive Triggers **(STANDARD)**

- A module's cycle time doubles over two quarters → register the interest.
- A rewrite is proposed → demand the evidence dossier before the discussion continues.
- A platform end-of-support date is announced → start the strangler sequence now.
- Onboarding time for new engineers rises → documentation/tooling debt is compounding.
- An incident traces to a known debt entry → the entry's risk price was wrong; re-price it.

## Anti-Patterns **(STANDARD)**

- **Big-bang as the default** — the highest-risk, lowest-optionality move in software.
- **Debt theatre** — registers, boards and reviews that never change code.
- **Rewriting what you should rehabilitate** — the architecture was fine; the cost was vanity.
- **Rehabilitating what you should rewrite** — patching boundaries that are wrong is rent, not repair.
- **Silent acceptance** — debt nobody decided to accept is debt nobody manages.

## State Log **(QUICK)**

Record: register version, interest prices per entry, decisions (rewrite/rehabilitate/accept), paydown sequence, health metric trends. Review quarterly; the trend line is the single most important artefact.

## Production Checklist **(STANDARD)**

- [ ] Debt inventory complete with types, locations, owners, dates
- [ ] Interest priced per entry in three currencies
- [ ] Register live with review cadence
- [ ] Rewrite decisions evidenced
- [ ] Paydown ordered by risk × interest
- [ ] Strangler seams and slices defined for rewrites
- [ ] Stopping criteria per paydown
- [ ] Health metrics trended quarterly

## What Good Looks Like **(QUICK)**

A codebase whose debt is a ledger, not a mood: every entry has an owner and a price, paydown follows risk × interest, rewrites are rare, evidenced and strangled behind seams, accepted debt carries dates, and the health trend moves in one direction — because the organization pays debt faster than it mints it.

## Verification **(STANDARD)**

- Check the interest model arithmetic: the delivery-time, defect and risk numbers must come from measurements.
- Verify the register: every entry has all five fields, and owners confirm they know they own it.
- Review the strangler sequence: each slice shippable, deletion included, seam built first.
- Check the trend: do the health metrics lead incident history (do they worsen before incidents)?

## Verification Guardrails **(STANDARD)**

- A rewrite decision without an evidence dossier fails review.
- A debt entry without an owner or date is not registered.
- A paydown without a stopping criterion is not a plan.

## Deliberate Practice **(STANDARD)**

- **Drill 1:** Price the interest on a real module: cycle time delta × changes per quarter × team cost = currency per quarter.
- **Drill 2:** Run Tree 1 on a legacy system you know; write the evidence dossier for whichever verdict you reach.
- **Drill 3:** Design a strangler sequence for a monolith with three seams; find the slice that must go first and defend it.
- **Drill 4:** Build a debt register from one month of team complaints; fill every field for every entry.
- **Drill 5:** Pick three health metrics for a real codebase; check whether they would have warned before its last two incidents.

## References **(QUICK)**
- **[VERIFIED]** — golden cases pass (`bash scripts/eval-skill.sh legacy-sustainability-engineer`) and the corpus gates are green at commit time (2026-12-03).

- `references/additional-resources.md` — Interest-model spreadsheets, strangler-fig case patterns, rewrite postmortems

## Gotchas **(STANDARD)**
- **Failure mode:** an unhandled edge case ships without a guardrail — the Error Decoder lists the known ones.


- **Cycle time is polluted by team size changes** — normalize or the trend lies. Cost signal: polluted cycle-time data produces $10k+ of misguided paydown decisions.
- **The second system's first version is always worse** — feature parity is the tax; budget for it. Cost signal: the second system's parity tax is $100k+ on the first rewrite attempt.
- **"Delete the old slice" is where stranglers die** — deletion is work with no visible output; schedule it inside the slice. Cost signal: unscheduled deletion is how $50k+ of strangler effort becomes two systems forever.
- **Debt owners who can't act are not owners** — ownership means authority to pay down, not just to know. Cost signal: ownership without authority is a $15k+/quarter theatre budget.
- **The register itself is debt if unmaintained** — a stale register is theatre; review or delete it. Cost signal: an unmaintained register is $5k+ of fiction a year.
