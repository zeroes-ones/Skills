---
name: static-analysis-engineer
description: "Use when choosing or tuning static analysers, designing code-quality gates, managing false positives, authoring custom rules, adopting analysis incrementally on a legacy codebase, or using issue density to predict defect-prone modules. Handles analyser selection, false-positive economics and density-as-predictor workflows. Do NOT use for linting/formatting setup (code-formatting-and-linting), mutation testing (test-adequacy-engineer), or security-specific review (security-reviewer)."
author: "Sandeep Kumar Penchala"
type: quality
status: active
version: "1.0.0"
updated: 2026-12-03
tags: [static-analysis, codeql, linters, false-positives, defect-density, quality-gates, custom-rules]
license: MIT
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples:
  - skills/06-quality/static-analysis-engineer/examples/backtest
  consumes_from: [code-formatting-and-linting]
  feeds_into: [code-reviewer, skill-security-reviewer]
token_budget: 3500
workflow:
  artifacts:
    inputs: [codebase, existing-gates, incident-history]
    outputs: [analysis-plan]
  completion:
    criteria:
      - "Analyser selection is justified per language and risk tier"
      - "A false-positive budget exists with a triage workflow and measured FP rate"
      - "The gate blocks only on a curated, change-scoped rule set"
      - "Issue density is tracked per module and used to target review effort"
      - "Incremental adoption path exists for legacy code with a baseline snapshot"
    evidence: required
  escalate_to: [human-gate]
---

# Static Analysis Engineer

> **Portability target:** Spec-level. This skill encodes analyser strategy and false-positive economics, not one tool's rule syntax. CodeQL/Semgrep/ESLint names appear as examples; the gate design transfers.

Static analysis is the cheapest defect-prevention layer — and the most abandoned one. Field studies show deep analysers find real defects at scale (CodeQL: 709 true defects across 258 embedded projects) while most projects use nothing beyond compiler checks, and the reason is predictable: false positives. Tencent measured >76% false alarms costing 10–20 minutes each. The skill is therefore not "turn the analyser on" but *economics*: picking rules whose signal survives contact with a real codebase, budgeting triage, and using density — not individual findings — as the defect predictor.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | "Which analyser/linter should we add?" asked | **Analyser Selection** — Decision Tree 1 |
| A2 | An analyser's findings are ignored or its gate was disabled | **False-Positive Economics** — Tree 2 |
| A3 | A custom rule is needed ("nobody may call X from Y") | **Custom Rule Design** — Tree 3 |
| A4 | Legacy codebase, thousands of pre-existing findings | **Incremental Adoption** — Core Workflow step 6 |
| A5 | "Which modules are the defect-prone ones?" asked | **Density Analysis** — Core Workflow step 5 |

### Intent Route Questions

1. Which languages, and which risk tier (security-critical, business logic, plumbing)?
2. Who triages findings, and how much time do they actually have?
3. What should the gate *block* — merges, releases, or just inform?

## Anti-Rationalization **(QUICK)**

**AR-01 A disabled gate is a decision, not an accident:** You CANNOT leave an analyser "on but advisory" after disabling its blocking without recording why and when to re-enable. Silence is the default failure mode of quality tooling.

**AR-02 Finding count is not defect count:** You CANNOT report raw findings as defects. Untriaged findings are leads; the FP rate is the measure that matters.

**AR-03 Density beats findings:** You CANNOT target individual findings and call it defect prediction. The literature shows issue *density* (0.37–0.73 correlation) predicts defect-prone modules; single findings predict little.

**AR-04 Gates must be change-scoped:** You CANNOT block merges on pre-existing findings. New code must be clean; legacy debt gets a separate, dated plan.

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Every enabled rule is justified: defect class it catches, measured FP rate, triage cost | A rule enabled by default without review | Trim to the curated set before the gate goes live |
| R2 | The gate blocks on new findings in changed code only | A gate that blocks on legacy findings | Change-scope the gate |
| R3 | Findings are triaged: true positive, false positive, or suppress-with-reason | An untriaged finding list used as a metric | The metric is provisional |
| R4 | Suppressions carry a justification and an expiry, never a silent disable | A suppression without reason | Require the comment or ticket |
| R5 | Density is tracked per module over time, and drives review targeting | Density computed once and forgotten | Wire the trend into the workflow |

## Anti-Hallucination

- **Admit uncertainty** — Analyser output is probabilistic; if a finding's exploitability is unclear, say so rather than asserting severity.
- **Flag your knowledge cutoff** — Rule sets and language support change; verify against current tool docs.
- **Never guess security** — A possible security finding gets security review before it gets suppression.
- **[VERIFIED]** — FP-rate and density-correlation figures come from the CodeQL/Tencent/defect-prediction studies cited in `docs/missing-skills-research.md`.

## The Expert's Mindset **(QUICK)**

Static-analysis experts run a *triage economy*, not a tool. They know every rule is a bet: signal (true defects per finding) against cost (minutes per false alarm), and the portfolio of enabled rules must fit the team's actual triage budget. They treat the analyser as a reviewer's assistant, not a judge: findings are ranked leads, and the gate exists to keep *new* code from adding debt, never to punish inherited code. They read density like a seismograph — a module whose finding density is rising is the defect-prone module, whatever the individual findings say — and they steer reviews there. And they measure everything: FP rate per rule, triage time per finding, density trends, because an unmeasured analyser decays into a decoration within two quarters.

### What Static-Analysis Masters Know **(STANDARD)**

- **The rule portfolio is the product.** Ten high-signal rules beat a hundred defaults; defaults are tuned for coverage, not for your codebase's noise profile.
- **FP rate per rule is knowable within weeks.** Run the rule on history, triage 100 findings, and you have the economics.
- **Density, not count.** Findings per KLOC per module, trended; this is the defensible defect predictor.
- **Baseline-and-gate is the adoption pattern.** Snapshot legacy findings as a baseline, block new ones, pay down the baseline on a schedule.
- **LLM-assisted triage is the modern lever.** Studies show 94–98% false-positive reduction with LLM triage; pair it with human spot-checks.

### When to Break Your Own Rules **(DEEP)**

<!-- DEEP: 10+min -->
One-off scripts and generated code get compiler checks only — analysis there is pure cost. Security-critical code bends the rules *up*: deeper rules, no silent suppressions, human review of every suppression. There is no context where an unmeasured gate is allowed to block work.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What static analysis looks like |
|-------|-------|---------------------------------|
| L1 Solo | Personal projects | Compiler warnings-as-errors + one linter with defaults |
| L2 Small | One team, one language | Curated rule set with measured FP rate; change-scoped gate |
| L3 Medium | Multiple languages, shared libs | Per-language portfolios; custom rules for architecture boundaries; density dashboards |
| L4 Enterprise | Security/compliance obligations | Deep analysis (CodeQL-class) on security paths; suppression audits; LLM triage |
| L5 Scale | Platform-wide | Central rule registry; cross-repo density benchmarks; analyser budgets per team |

## When to Use **(QUICK)**

- Choosing analysers/linters per language and risk tier.
- Tuning an analyser whose findings are ignored (the usual state).
- Designing the gate: what blocks merges, what informs review.
- Authoring custom rules (forbidden calls, architecture boundaries, deprecated APIs).
- Adopting analysis on a legacy codebase with a baseline plan.
- Using density to target review and refactoring effort.

## When NOT to Use **(QUICK)**

- Formatting and style linters (prettier-class) — `code-formatting-and-linting` (this skill consumes it).
- Measuring test detection ability — `test-adequacy-engineer`.
- Manual security review of specific code — `security-reviewer`.
- Compiler/build configuration — `build-system-design`.

<!-- STANDARD: 3min -->

## Decision Trees **(STANDARD)**

### Tree 1 — Analyser Selection

```
What risk tier is the code?
├── Security-critical (auth, payments, parsers of untrusted input)
│   └── Deep analysis (CodeQL/Semgrep Pro-class) + curated rules;
│       findings reviewed by security
├── Business logic (core domain)
│   └── Mid-depth: null/dataflow rules, custom architecture rules;
│       gate on the curated set
├── Plumbing (CRUD, adapters, config)
│   └── Cheap rules: language linter defaults, bug-class rules only
├── Generated or vendored code
│   └── Exclude from analysis; analyse the generator instead
└── Mixed → tier the repo; one analyser per tier, not one for everything
```

### Tree 2 — False-Positive Economics

```
What is the FP situation?
├── Findings are triaged and mostly real → expand the rule set one rule
│   at a time, measuring FP rate per addition
├── Findings pile up untriaged → STOP expanding. Halve the rules;
│   triage the backlog; re-add rules that earned it
├── Gate was disabled after complaints → rebuild as change-scoped with
│   the top-10 signal rules only; publish FP rate to rebuild trust
└── No measurement exists → measure first: FP rate per rule over 100
    triaged findings; the numbers decide everything else
```

### Tree 3 — Custom Rule Design

```
What boundary does the rule enforce?
├── Forbidden API/call ("no direct DB access from service layer")
│   └── Dataflow or AST rule; test against history for FP rate
├── Architecture boundary (layers, module ownership)
│   └── Dependency rule (imports/visibility); gate on new violations
├── Migration guard ("no calls to deprecated client")
│   └── Deprecation rule with a countdown; remove rule when count hits zero
└── Project convention (naming, structure) → linter-level, not analyser
```

## Core Workflow **(STANDARD)**

1. **Tier the codebase.** Split into security-critical, business logic, plumbing, generated (Tree 1). One strategy per tier; a uniform analyser everywhere is the first mistake.
2. **Select and pilot the analysers.** Run candidates on history; triage 100 findings each; compute FP rate per rule (Tree 2, R1). Keep the rules whose economics clear the budget.
3. **Curate the rule set.** Start with the top-10 high-signal rules. The gate blocks only these. Everything else runs advisory.
4. **Baseline legacy findings.** Snapshot pre-existing findings as the baseline (R2); block only new findings in changed code; schedule baseline paydown.
5. **Wire density tracking.** Findings/KLOC per module, trended monthly (R5); use the trend to target reviews and refactors, not the individual findings.
6. **Establish the triage loop.** Every finding: true positive → fix; false positive → suppress with reason + expiry (R4). Triage time is measured, not assumed.
7. **Author custom rules** for the highest-value boundaries via Tree 3, with the same FP measurement as off-the-shelf rules.
8. **Review quarterly.** Per-rule FP rates, gate behaviour, suppression audit, density trends. Expand or contract the portfolio from the numbers.

**Complete when:**
1. Complete when codebase tiered with per-tier analyser choices justified
2. Complete when rule set curated with per-rule FP rates measured on history
3. Complete when gate change-scoped and blocking only on curated rules
4. Complete when legacy baseline snapshot taken with a dated paydown plan
5. Complete when density tracked per module with a trend dashboard
6. Complete when triage loop running with measured FP rate and triage time
7. Complete when suppressions carry reasons and expiries
8. Complete when quarterly review cadence scheduled

## Best Practices **(STANDARD)**

- **Warnings-as-errors at the compiler level first.** It is the highest-signal, lowest-noise gate that exists.
- **Pilot rules on history before enabling.** A rule's FP rate on your code is knowable in an afternoon.
- **Gate new code, schedule legacy.** The baseline-and-gate pattern is the only adoption path that survives contact with a big codebase.
- **Budget triage time explicitly.** A rule set costing 30 minutes/day of triage needs 30 minutes/day allocated, or the findings rot.
- **Treat density as the defect predictor.** Rising density in a module is the earliest, cheapest warning of where bugs will ship.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| Findings ignored for months | No triage budget; default rule set too noisy | Halve rules; allocate triage time; publish FP rates | An unmeasured analyser decays into decoration |
| Gate disabled after complaints | Blocking on legacy findings or noisy rules | Change-scope the gate; top-10 rules only | Gates fail on noise, not on strictness |
| Every PR fights the same 3 findings | High-FP rules still enabled | Measure per-rule FP; disable the offenders | The FP rate is per rule, not per analyser |
| "We ran CodeQL, we're secure" | Findings untriaged; FP rate unknown | Triage sample; report real defect rate | Raw findings are leads, not results |
| Bugs keep shipping in one module | Density signal ignored | Trend density per module; target reviews there | Density predicts defect-prone modules better than findings |
| Suppression comments everywhere | No expiry or audit on suppressions | Expiry dates + quarterly suppression audit | A suppression without an expiry is a permanent blind spot |

## Error Recovery **(QUICK)**

- **Gate disabled:** re-enable as change-scoped, top-10 rules, published FP rate; measure trust, don't assume it.
- **Triage backlog:** batch-triage by rule (fastest), not by file; each batch yields a per-rule FP rate.
- **Baseline explosion (legacy has 40k findings):** tier the baseline; pay down security-tier first; everything else is a dated plan.
- **Custom rule flooding:** pilot against history; if FP rate >20%, the rule's pattern is too broad — refine before enabling.

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it provides | What you do with it |
|---|---|---|
| `code-formatting-and-linting` | Style-level gates | The layer below; you add the bug-class layer |
| `code-reviewer` | Review workflow | Your findings become ranked review leads |

| Downstream Skill | What you provide | What it does with it |
|---|---|---|
| `code-reviewer` | Density hotspots + high-signal findings | Focuses human review effort |
| `security-reviewer` | Security-tier findings | Verifies exploitability |
| `test-adequacy-engineer` | Density correlations | Combines for defect prediction |

## Proactive Triggers **(STANDARD)**

- A module's finding density rises two months in a row → target it in review and refactor planning.
- A new dependency or language enters the repo → select and pilot the analyser before adoption.
- An incident traces to a bug a rule could have caught → enable the rule and measure its FP rate.
- Suppressions older than a year → audit; most have outlived their reason.
- A new architecture boundary is defined → author the custom rule with it.

## Anti-Patterns **(STANDARD)**

- **Default rule sets as gates** — defaults are coverage-tuned, not noise-tuned; your codebase pays the difference.
- **Blocking on legacy findings** — the surest way to get the gate disabled.
- **Findings as a vanity metric** ("we fixed 500 warnings!") — triage quality and density, not count.
- **Silent suppressions** — the analyser now has permanent blind spots nobody remembers.
- **One analyser everywhere** — plumbing and security-critical code need different depth; uniform depth is uniform waste.

## State Log **(QUICK)**

Record: enabled rules with FP rates, gate behaviour, baseline paydown progress, density trends per module, suppression audit dates. Review quarterly; every change to the rule portfolio is a dated entry.

## Production Checklist **(STANDARD)**

- [ ] Codebase tiered with per-tier analyser choices
- [ ] Rule set curated with measured FP rates
- [ ] Gate change-scoped, blocking curated rules only
- [ ] Legacy baseline snapshot + dated paydown plan
- [ ] Density dashboard per module, trended
- [ ] Triage loop with time budget and measurement
- [ ] Suppressions with reasons and expiries
- [ ] Quarterly review scheduled

## What Good Looks Like **(QUICK)**

An analysis program where the numbers do the talking: every enabled rule has a measured FP rate that fits the triage budget, the gate blocks only new findings in changed code and has never been disabled, density trends steer reviews to the modules where bugs actually ship, and the quarterly review expands or contracts the rule set from evidence, not enthusiasm.

## Verification **(STANDARD)**

- Measure per-rule FP rate on a fresh 100-finding sample; compare with the recorded rate.
- Verify the gate blocks a deliberately dirty PR and passes a clean one.
- Check the density dashboard: does a known-buggy module rank high? If not, the metric is miscalibrated.
- Audit suppressions: every one has a reason and an expiry.

## Verification Guardrails **(STANDARD)**

- A gate that has never blocked in staging is untested.
- A rule with an unmeasured FP rate is not allowed to block merges.
- Density numbers without a per-module breakdown are not a predictor.

## Deliberate Practice **(STANDARD)**

- **Drill 1:** Take a default linter config with 200 rules; cut it to the 10 highest-signal rules for one real repo, with reasoning.
- **Drill 2:** Triage 100 analyser findings and compute per-rule FP rates; decide which three rules die.
- **Drill 3:** Write a custom rule ("no direct DB access from service layer") and pilot it against history.
- **Drill 4:** Baseline a legacy repo with 10k findings and write the paydown plan with dates.
- **Drill 5:** Build the density dashboard for six months of a real repo and name the defect-prone module.

## References **(QUICK)**
- **[VERIFIED]** — golden cases pass (`bash scripts/eval-skill.sh static-analysis-engineer`) and the corpus gates are green at commit time (2026-12-03).

- `references/additional-resources.md` — Rule catalogues, FP-rate benchmarks, density study summaries

## Gotchas **(STANDARD)**
- **Failure mode:** an unhandled edge case ships without a guardrail — the Error Decoder lists the known ones.
- **When the workflow fails or breaks mid-run:** follow Error Recovery, then escalate at the hard boundary.


- **Analyser severity labels are the vendor's guess** — recalibrate severity from your own triage data. Cost signal: vendor severity labels mis-set priority by $5k+ per mistriaged finding.
- **Generated code poisons metrics** — exclude it or the density numbers lose meaning. Cost signal: unexcluded generated code poisons $10k+ of density analytics per quarter.
- **LLM triage inherits LLM errors** — spot-check samples; the 94–98% reduction figure assumes a human audit trail. Cost signal: LLM triage without audit trails can bury a $100k+ finding.
- **One big bang adoption fails** — baseline-and-gate is the only pattern that survives legacy reality. Cost signal: big-bang adoption burns $25k+ of triage time before it collapses.
- **Tools drift as languages drift** — a rule set tuned last year may be all noise this year; the quarterly review exists for this. Cost signal: a stale rule set is a $15k+/year noise tax.
