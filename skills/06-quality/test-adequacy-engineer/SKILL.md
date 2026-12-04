---
name: test-adequacy-engineer
description: "Use when measuring whether a test suite can actually detect faults: mutation testing, mutant selection and triage, mutation-score gates, coverage limits, and suite-health metrics. Handles change-scoped mutation gates, equivalent-mutant handling and the honest interpretation of coverage. Do NOT use for writing tests (tdd-guide, property-based-testing-engineer), static analysis (static-analysis-engineer), or CI pipeline design (ci-cd-builder)."
author: "Sandeep Kumar Penchala"
type: quality
status: active
version: "1.0.0"
updated: 2026-12-03
tags: [mutation-testing, coverage, test-adequacy, quality-gates, mutants, suite-health]
license: MIT
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples:
  - skills/06-quality/test-adequacy-engineer/examples/backtest
  consumes_from: [property-based-testing-engineer]
  feeds_into: [code-reviewer]
token_budget: 3500
workflow:
  artifacts:
    inputs: [test-suite, changed-code, coverage-report]
    outputs: [adequacy-report]
  completion:
    criteria:
      - "A mutation gate is defined with a score threshold and a change scope"
      - "Mutants are selected deliberately (operators, scope), not run blanket"
      - "Equivalent and trivial mutants are triaged with a documented policy"
      - "Coverage is reported as necessary-but-not-sufficient, with the numbers"
      - "Weak-kill spots (low mutation score modules) have an action plan"
    evidence: required
  escalate_to: [human-gate]
---

# Test Adequacy Engineer

> **Portability target:** Spec-level. This skill encodes mutation-testing discipline and its honest limits, not one tool's configuration. Stryker/PIT/cargo-mutants names appear as examples; the gate design transfers.

"Coverage is 85%" is the most repeated and least meaningful sentence in quality engineering: statement coverage alone corresponds to roughly 10% fault detection. Mutation testing answers the question coverage cannot — *if the code were wrong, would these tests notice?* — by seeding faults (mutants) and measuring how many the suite kills. This skill owns that measurement, its gates, and its honest limits: the coupling hypothesis behind mutants is contested, so the score is a proxy to be interpreted, not a truth to be worshipped.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | "What is our coverage / is coverage a good gate?" asked | **Coverage Honesty** — Decision Tree 1 |
| A2 | A mutation gate or score threshold needs design | **Gate Design** — Tree 2 |
| A3 | Mutation run reports many surviving mutants | **Triage & Action** — Tree 3 |
| A4 | A critical module needs proof its tests can detect faults | **Scoped Mutation Run** — Core Workflow |
| A5 | "Are these tests actually testing anything?" asked of a suite | **Adequacy Audit** — Core Workflow |

### Intent Route Questions

1. What decision will the score drive: merge block, release gate, or roadmap?
2. What is the change scope: PR diff, module, or whole system?
3. Who triages survivors, and what budget do they have?

## Anti-Rationalization **(QUICK)**

**AR-01 Coverage is not adequacy:** You CANNOT claim a suite is good because coverage is high. Coverage proves execution, not detection; a suite that asserts nothing can be 100%.

**AR-02 Mutation score is a proxy, not proof:** You CANNOT present a score as truth. The coupling hypothesis is contested in the literature; treat the score as strong evidence, state its limits.

**AR-03 Untriaged survivors are not a score:** You CANNOT report a mutation score without triaging survivors into equivalent, trivial and real. Untriaged survivors silently include mutants no test *should* kill.

**AR-04 Whole-system mutation is not a per-change gate:** You CANNOT block merges on a whole-system score. Gates must be change-scoped, or they are noise that gets disabled.

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Every adequacy claim names the method: mutation (with operators + scope) or coverage (with the limits stated) | A score without its method | Require the method line before trusting it |
| R2 | Mutation gates are change-scoped: mutants seeded in the diff, score on the diff | A global-score merge gate appears | Redesign the gate |
| R3 | Survivors are triaged: equivalent, trivial, or real — with a policy for each | A survivor list with no triage | The score is provisional |
| R4 | Equivalent mutants get a written justification or a test that documents why they are equivalent | "It's equivalent" without reasoning | Require the justification |
| R5 | Low-score modules get an action plan, not a dashboard entry | A red module with no owner | Assign the plan before the report closes |

## Anti-Hallucination

- **Admit uncertainty** — Mutation tools misreport mutants (compilation differences, dead code); verify surprising survivors manually before concluding.
- **Flag your knowledge cutoff** — Tool operator sets and performance characteristics change; verify against the tool's current docs.
- **Never guess security** — If a surviving mutant sits in a security-sensitive path, treat it as real until proven equivalent.
- **[VERIFIED]** — The effectiveness figures (coverage ≈10% detection; mutation recreates ~78% of real faults partially) come from the FSE 2014 and follow-up studies cited in `docs/missing-skills-research.md`.

## The Expert's Mindset **(QUICK)**

Adequacy experts measure **detection, not execution**. They know the two numbers every suite needs: coverage (did it run?) and mutation score (did it notice?). They design gates the way SREs design SLOs — a threshold only matters if it is scoped to a change, cheap enough to run, and paired with a triage loop, because a gate that blocks on noise gets disabled and a score nobody triages decays into a number. They are professionally suspicious of their own tool: equivalent mutants, weak operators and flaky tests all inflate or deflate the score, and the honest report says which. Their north star is not 100% — it is *no silent faults in the changed code*, which a change-scoped gate approximates and a global score does not.

### What Adequacy Masters Know **(STANDARD)**

- **Coverage proves execution; mutation proves detection.** The two answer different questions and must both be reported.
- **Change-scoped is the only merge-gate shape.** Mutants seeded in the diff, killed by tests touching the diff, computed per-PR in minutes.
- **Operator selection is strategy:** statement-level operators (AOR, ROR, negate conditions) are cheap and high-signal; weak operators (constant tweaks) produce equivalent-mutant floods.
- **Equivalent mutants are the tax.** A mutant that cannot change observable behaviour (e.g., `x = 0` before `x` is overwritten) is equivalent — document, don't delete silently.
- **The contested part is the extrapolation.** Mutants are a validated proxy for *real faults in the same class*; they do not prove detection of novel fault classes. State this.

### When to Break Your Own Rules **(DEEP)**

<!-- DEEP: 10+min -->
Prototypes and throwaway code skip mutation entirely — coverage smoke is enough. Safety-critical and money paths bend the rules *up*: higher thresholds, fuller operator sets, mandatory equivalent-mutant documentation. There is no context where an untriaged score is allowed to gate anything.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What adequacy work looks like |
|-------|-------|-------------------------------|
| L1 Solo | Personal projects | Mutation runs on critical modules by hand; honest coverage notes |
| L2 Small | One team, one repo | Change-scoped mutation gate in CI; triage as part of review |
| L3 Medium | Multiple repos, shared libs | Per-repo thresholds; operator policy; adequacy dashboards |
| L4 Enterprise | Regulated/security paths | Hard gates on critical modules; audit trails of triage decisions |
| L5 Scale | Platform-wide quality | Adequacy budgets per service; cross-repo mutation benchmarks |

## When to Use **(QUICK)**

- Designing or tuning a mutation gate for CI or review.
- Auditing a suite: "are these tests actually capable of detecting bugs?"
- Interpreting coverage honestly for management or certification.
- Triaging surviving mutants after a mutation run.
- Deciding where the next testing investment should go (low-score modules).

## When NOT to Use **(QUICK)**

- Writing the tests themselves — `tdd-guide`, `property-based-testing-engineer`.
- Static analysis, linting, type gates — `static-analysis-engineer`, `code-formatting-and-linting`.
- CI pipeline orchestration — `ci-cd-builder`.
- Test data generation — `test-data-engineer`.

<!-- STANDARD: 3min -->

## Decision Trees **(STANDARD)**

### Tree 1 — Coverage Interpretation

```
What claim is being made from coverage?
├── "Our tests run most of the code" → coverage is fine for this claim
│   └── Report line coverage + branch coverage separately
├── "Our tests would catch bugs" → coverage CANNOT make this claim
│   └── Requires mutation (Tree 2); say so in the report
├── "We can safely delete untested branches" → coverage as change-risk map
│   └── Use it to find deletion candidates, not correctness proof
└── Certification/audit requirement → report coverage AND adequacy;
    attach the method and the limits
```

### Tree 2 — Mutation Gate Design

```
What will the gate block, and when?
├── Merges → change-scoped: mutants in the diff, tests touching the diff,
│   score ≥ threshold (start 80%, tune to triage capacity)
├── Releases → module-scoped: critical modules gated, others advisory
├── Roadmap decisions → whole-system runs monthly, scores trended
│   └── Trends matter more than single scores
└── No gate, just insight → weekly report of weakest modules (R5)
```

### Tree 3 — Survivor Triage

```
Why did this mutant survive?
├── No test exercises the line → REAL. Weak spot. Action: test or accept risk
├── A test ran it but asserted nothing about it → REAL. Assertion gap.
│   Action: strengthen the test
├── Behaviour cannot differ (dead code, overwritten value) → EQUIVALENT.
│   Action: document why (R4), optionally delete the dead code
├── Behaviour differs but no observable outcome (logging, formatting)
│   → TRIVIAL. Action: exclude by operator policy, note the class
└── Test should have caught it but flaked/timed out → INFRASTRUCTURE.
    Action: fix the test; never reclassify to inflate the score
```

## Core Workflow **(STANDARD)**

1. **Define the decision.** What will the score drive — merge block, release gate, or roadmap? The gate design (Tree 2) follows the decision, not the other way around.
2. **Scope the run.** Change-scoped for merges; module-scoped for releases; whole-system for trend baselines. Record operators used (R1, R2).
3. **Run and collect.** Capture kills, survivors, timeouts, and the seed/version of the tool. Performance matters: run the cheap operators first.
4. **Triage survivors.** Run Tree 3 on every survivor (R3). Equivalents documented, trivials excluded by policy, reals become action items.
5. **Compute the honest score.** Score = kills / (total − equivalents − trivials). Report both the raw and the triaged number, with the method line.
6. **Act on weak spots.** Low-score modules get owners and plans (R5); assertion gaps go to the test author.
7. **Write the report.** Coverage line (necessary-not-sufficient), mutation score with triage notes, the contested-extrapolation caveat (AR-02), and the action list.
8. **Hand off.** Findings feed `code-reviewer` for the changed code and `property-based-testing-engineer` where properties would close the gaps.

**Complete when:**
1. Complete when the gate's decision context is stated (merge/release/roadmap)
2. Complete when scope and operator set recorded in the method line
3. Complete when all survivors triaged into real/equivalent/trivial with reasoning
4. Complete when triaged score reported alongside the raw score
5. Complete when coverage reported with its limits stated
6. Complete when weak modules have owners and action plans
7. Complete when the report carries the contested-extrapolation caveat
8. Complete when handoffs to reviewer/PBT recorded

## Best Practices **(STANDARD)**

- **Start change-scoped, grow to module gates.** Whole-system mutation as the first gate is how the practice gets abandoned.
- **Tune the threshold to triage capacity.** A threshold that produces 50 survivors a day burns out the team; raise it or narrow the scope until triage is sustainable.
- **Report raw and triaged scores separately.** Mixing them inflates the number and hides the equivalents.
- **Trend module scores over time.** A single score is a snapshot; a trend is a quality signal.
- **Delete dead code revealed by equivalents** — it is the cheapest cleanup mutation testing ever funds.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| Gate blocks every PR with 200 survivors | Whole-system scope or weak operators | Change-scope the gate; drop weak operators | A noisy gate gets disabled, then it protects nothing |
| High coverage, near-zero mutation score | Assertion-free tests (happy-path smoke) | Strengthen assertions; add properties on invariants | Coverage proves execution, not detection |
| Score jumps after "fixing" tool config | Survivors reclassified without triage | Re-run triage; reclassification is evidence, not tuning | The score is only as honest as the triage |
| Equivalent mutants flood the report | Dead code, overwritten writes, weak operators | Delete dead code; tighten operator policy | Equivalents are a code-smell report in disguise |
| Mutation run times out in CI | Whole-module scope without budget | Change-scoped runs; parallel workers; cheap operators first | Adequacy gates must fit the feedback loop |
| Management quotes the score as "bug-proof" | Report omitted the extrapolation caveat | Add the contested-coupling note; reframe as evidence | The proxy is strong evidence, never proof |

## Error Recovery **(QUICK)**

- **Gate disabled after noise complaints:** re-enable as change-scoped with a triaged threshold; publish the triage capacity number.
- **Survivor backlog:** batch-triage by module; convert each class of survivor into a policy (assertion gap → test author; equivalent → dead-code cleanup).
- **Score disputed:** re-run with the method line visible; disputes usually reveal a missing triage decision, not a tool bug.
- **Flaky kills:** quarantine the flaky tests; kills from flaky tests are not evidence.

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it provides | What you do with it |
|---|---|---|
| `property-based-testing-engineer` | Property suites with strong oracles | Your highest-signal kill sources |
| `tdd-guide` | Example-based tests | The baseline you measure |

| Downstream Skill | What you provide | What it does with it |
|---|---|---|
| `code-reviewer` | Weak-spot map of the change | Focuses review on low-detection lines |
| `static-analysis-engineer` | Density correlations | Combines with static findings for defect prediction |
| `qa-engineer` | Adequacy gaps | Fills with targeted regression packs |

## Proactive Triggers **(STANDARD)**

- A PR touches a module with a low mutation score → flag in review.
- Coverage drops while score stays flat → tests are being deleted or bypassed.
- A release targets a critical module with no adequacy run → trigger the module gate.
- Equivalent-mutant counts spike → dead-code cleanup sprint.
- A bug ships in a module with high score → the extrapolation limit just became a finding; record it.

## Anti-Patterns **(STANDARD)**

- **Coverage as a blocking gate** — it optimizes for execution, not detection; teams game it within a sprint.
- **Global-score merge gates** — noise, delay, and eventually the gate is off.
- **Untriaged survivors reported as score** — the number is fiction until triage happens.
- **Worshipping 100%** — beyond a point, the remaining mutants are equivalents and trivia; the marginal cost explodes.
- **Silent reclassification** — every survivor class change is a written decision, or the score is marketing.

## State Log **(QUICK)**

Record: scope per run, operator set, tool version, raw vs triaged scores, survivor classes, action items by module. Trend monthly; revisit thresholds quarterly.

## Production Checklist **(STANDARD)**

- [ ] Gate decision context documented
- [ ] Change scope + operator set in the method line
- [ ] Survivors triaged with written reasoning
- [ ] Raw and triaged scores both reported
- [ ] Coverage limits stated in the report
- [ ] Weak modules owned with action plans
- [ ] Extrapolation caveat included
- [ ] Handoffs recorded

## What Good Looks Like **(QUICK)**

A suite whose adequacy is a reviewed fact, not a slogan: the method line says what was measured, the score is triaged and honest, weak modules have owners, and the gate is scoped so tightly that nobody ever talks about disabling it. When a bug ships, the postmortem can say *which* detection layer missed it — because the layers are measured separately.

## Verification **(STANDARD)**

- Re-run a sample of the tool's mutants by hand; verify kill/survive verdicts on 10 cases.
- Check the score arithmetic: kills / (total − equivalents − trivials).
- Verify the gate blocks on an intentionally weak PR in staging.
- Audit the triage log: every survivor has a class and a reason.

## Verification Guardrails **(STANDARD)**

- A score without a method line is unverifiable.
- A gate that has never blocked anything in staging is untested.
- A triage log with unclassified survivors invalidates the score.

## Deliberate Practice **(STANDARD)**

- **Drill 1:** Take a module at 90% coverage and run mutation on it; explain the gap between the two numbers in one paragraph.
- **Drill 2:** Write the equivalent-mutant justification for three survivors in real code; delete the dead code where justified.
- **Drill 3:** Design a change-scoped gate for a monorepo with 20-minute CI; make it fit in 3 minutes.
- **Drill 4:** Triage 20 survivors against Tree 3; classify each and defend the classifications.
- **Drill 5:** Trend six months of scores and write the one-page quality narrative.

## References **(QUICK)**
- **[VERIFIED]** — golden cases pass (`bash scripts/eval-skill.sh test-adequacy-engineer`) and the corpus gates are green at commit time (2026-12-03).

- `references/additional-resources.md` — Operator catalogues, gate design patterns, equivalence heuristics

## Gotchas **(STANDARD)**
- **Failure mode:** an unhandled edge case ships without a guardrail — the Error Decoder lists the known ones.
- **When the workflow fails or breaks mid-run:** follow Error Recovery, then escalate at the hard boundary.
- **Worst case:** verification is skipped and a broken output is trusted as done.


- **Mutation tools miscompile sometimes** — a "survivor" that is actually a compilation quirk is infrastructure, not a real gap. Cost signal: a miscompiled mutant misclassified as a gap sends $5k+ of engineering effort the wrong way.
- **Flaky tests kill mutants unreliably** — kills from flaky tests inflate the score; quarantine first. Cost signal: flaky kills inflate scores by $10k+ of false confidence per release.
- **Coverage tools disagree on branch semantics** — use one tool per report and say which. Cost signal: tool disagreement on branches distorts a $25k+ quality report.
- **Deleting untested code raises the score without improving anything** — it is often the right cleanup, but it is not a testing improvement. Cost signal: deleting untested code is cleanup, not testing — $0 improvement at $1k+ effort.
- **The extrapolation limit is real** — a high score means the suite detects seeded faults of known classes; novel fault classes remain open. Cost signal: novel fault classes remain the $50k+ open risk even at high scores.
