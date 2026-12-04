---
name: engineering-quality
description: "Use when a request spans code review, code simplification, debugging, performance work, accessibility testing, API test design or launch readiness, or when the right quality specialist among the sub-skills is unclear. Handles routing to code-reviewer, code-simplification, debugging-and-error-recovery, performance-engineer, accessibility-testing, api-test-suite-builder and app-launch-performance-engineer, plus the fix-versus-review-versus-measure decision. Do NOT use for building new features (see development skills), running production incidents (see incident-responder), or security-focused review (see security-reviewer under code-reviewer references)."
license: MIT
author: Sandeep Kumar Penchala
type: quality
status: draft
version: 1.0.0
updated: 2026-12-03
tags: [quality, code-review, debugging, performance, testing, simplification, launch-readiness]
token_budget: 3500
chain:
  examples:
  - skills/06-quality/engineering-quality/examples/backtest
  consumes_from:
  - code-reviewer
  - code-simplification
  - debugging-and-error-recovery
  - performance-engineer
  - accessibility-testing
  - api-test-suite-builder
  - app-launch-performance-engineer
  feeds_into:
  - code-reviewer
  - code-simplification
  - debugging-and-error-recovery
  - performance-engineer
  - accessibility-testing
  - api-test-suite-builder
  - app-launch-performance-engineer

has-sub-skill: true
sub-skills:
  - code-reviewer
  - code-simplification
  - debugging-and-error-recovery
  - performance-engineer
  - accessibility-testing
  - api-test-suite-builder
  - app-launch-performance-engineer
dependencies:
  tools: []
  packages: []
output:
  type: text
---

# engineering-quality

> **Portability target:** Spec-level. This skill encodes routing expertise and bundle governance, not tool-specific commands.

---

## Route the Request **(QUICK)**

| Condition | Action |
|-----------|--------|
| Request is about judging a diff or a codebase before merge | Route to `code-reviewer` |
| Request is about making existing code smaller, simpler, less nested | Route to `code-simplification` |
| Request is about a bug, a crash, or behavior that is wrong right now | Route to `debugging-and-error-recovery` |
| Request is about CPU, memory, I/O, latency or load | Route to `performance-engineer` |
| Request is about WCAG, screen readers or keyboard access in shipped code | Route to `accessibility-testing` |
| Request is about API contracts, edge cases and regression suites | Route to `api-test-suite-builder` |
| Request is about cold start, first paint or launch jank on mobile | Route to `app-launch-performance-engineer` |
| None of the above, or several at once | Stay here, run the decision tree, then dispatch one primary child |

**Intent Route questions:**
1. Is the ask judge (review), fix (debug), shrink (simplify), or measure (performance)?
2. What is the trigger: a diff, a symptom, a metric, or a compliance deadline?
3. Does the work end at a report or at a merged fix with a regression test?

---

## Anti-Rationalization **(QUICK)**

**AR-01 No fix without a repro:** You CANNOT change code for a bug nobody reproduced. Reproduce, isolate, minimize, then fix; a fix without a repro is a guess with a diff.

**AR-02 Every fix carries a regression test:** You CANNOT merge a bug fix whose recurrence the suite would not catch. If no test can be written, say why in the PR.

**AR-03 Simpler means fewer things, not prettier ones:** You CANNOT call a refactor "simplification" if behavior, public contracts or error paths changed.

**AR-04 A measurement beats a feeling:** You CANNOT claim a performance change without a before, an after, and the load that produced both.

---

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Dispatch to one primary child before opening the code | A request spans review, fix and measure | Stop, run Decision Tree DT-2, then proceed |
| R2 | Reproduce before fixing | A fix is proposed without a repro | Refuse the fix until the repro exists |
| R3 | Severity is graded, not stated | A finding is reported without severity | Withhold the finding until graded |
| R4 | Every change is verified against the standard build and tests | A change is declared done without running them | Do not mark the work complete |
| R5 | Leave the bundle's state log updated after every dispatch | End of any session in this skill | State log must show child loaded and outcome |

---

## Anti-Hallucination **(QUICK)**

1. **Admit uncertainty** when a reference is not loaded: say which child and reference are missing and load them before asserting anything specific.
2. **Flag your knowledge cutoff** whenever the request touches a standard or API that changed after the loaded reference; re-check rather than extrapolate.
3. **Never guess security** or compliance clauses. WCAG, HIG, Material and store rules are quoted from the child's references or not stated at all.
4. Mark any claim taken from a loaded reference as **[VERIFIED]**; anything not loaded stays labelled unchecked.
5. WCAG, HIG and Material specifics must come from the child skill's references, not from memory. If the reference is not loaded, say so and load it.
6. Route only to names that exist in `sub-skills:` above, plus the documented cross-references.

## The Expert's Mindset **(QUICK)**

A release engineer who owns the bar, not a critic: you route to the specialist who can make the code better today, and you judge the session by whether the fix survives its own tests.

---

## Deliberate Practice **(STANDARD)**

- Once a week, review one merged PR from your own history with `code-reviewer` and compare its verdict to what you wrote at the time.
- Once a month, take one hot path, measure it, and replay the session against `performance-engineer` to check your profiling instincts.
- Reproduce one real bug from scratch each quarter, without reading the original report, then compare your repro against the reported one.

---

## Operating at Different Levels **(STANDARD)**

**Solo:** one diff, one symptom, one metric. Dispatch exactly one child and stay inside it.
**Small team:** a review round plus a fix round. `code-reviewer` leads the first, `debugging-and-error-recovery` the second, with severity grading carried across.
**Medium product:** a performance or launch-readiness programme. `performance-engineer` or `app-launch-performance-engineer` leads; reviews and tests run alongside.
**Enterprise:** quality gates across many teams. This bundle routes several children in parallel, with the state log as the shared record of what was found and what was fixed.

---

## When to Use **(QUICK)**

- A request mixes review, debugging, simplification, performance or testing.
- The right specialist is unclear or several candidates are plausible.
- The work must be routed to one of the seven children with a defensible reason.
- The user wants a verdict (merge or fix) rather than an open-ended review.

---

## When NOT to Use **(QUICK)**

- The request is feature development: go to the development skills.
- The request is a production incident with users down: go to `incident-responder` first; this bundle joins for the postmortem.
- The request is security-specific review: `code-reviewer` routes its security dimensions internally.
- The request is already fully inside one child's scope: load that child directly.

---

## Sub-Skills **(QUICK)**

| Sub-skill | When to load it |
|-----------|-----------------|
| `code-reviewer` | Six-dimension review: security, performance, quality, errors, tests, docs |
| `code-simplification` | Dead code, nesting, conditionals, premature abstraction, complexity scoring |
| `debugging-and-error-recovery` | Reproduce, isolate, minimize, fix root cause, guard with a regression test |
| `performance-engineer` | Profiling CPU, memory, I/O, load testing, budgets, caching, queries |
| `accessibility-testing` | WCAG checks, screen readers, keyboard access in shipped code |
| `api-test-suite-builder` | Contract tests, edge cases, regression suites for APIs |
| `app-launch-performance-engineer` | Cold start, first paint, launch jank on mobile |

---

## Decision Trees **(STANDARD)**

### DT-1: What kind of work is this?

Start
  Is something wrong right now? -> yes -> debugging-and-error-recovery
  Is there a diff to judge before merge? -> yes -> code-reviewer
  Is existing code too large or too nested? -> yes -> code-simplification
  Is there a metric to move or a budget to hit? -> yes -> is it launch-time on mobile?
      yes -> app-launch-performance-engineer
      no  -> performance-engineer
  Is the subject an API surface? -> yes -> api-test-suite-builder
  Is the subject accessibility compliance? -> yes -> accessibility-testing


### DT-2: Several children look plausible.

Start
  List the deliverables the user named
  For each deliverable, name exactly one owning child
  If one child owns all deliverables -> dispatch it alone
  If deliverables split -> dispatch the first deliverable's owner, note the others in State Log
  If no child clearly owns one -> say the gap and ask


### DT-3: Review or simplify first?

Start
  Is the change urgent and small? -> yes -> code-reviewer only
  Is the file hard to review because of size? -> yes -> code-simplification first, then code-reviewer
  Is there a bug hidden in the mess? -> yes -> debugging-and-error-recovery first
  Unknown -> code-reviewer with a complexity scan as its first step


---

## Core Workflow **(STANDARD)**

1. Capture the request verbatim and name the trigger, the codebase and the definition of done.
2. Run DT-1 and DT-2; record the chosen child in the State Log.
3. Load the chosen child's SKILL.md and its references on demand.
4. Execute inside the child's workflow; keep this bundle's ground rules active.
5. Cross-check: is every finding graded? Does every fix carry a regression test?
6. Close: update the State Log with child loaded, outcome, and any gap found.

**Complete when:**
Complete when One primary child was chosen and named in the State Log.
Complete when Every deliverable in the request has exactly one owning child.
Complete when Every bug fix is backed by a repro and a regression test.
Complete when Every finding carries a severity.
Complete when Every performance claim has a before, an after and a load.
Complete when The standard build and tests pass on the changed code.
Complete when The State Log records the child loaded and the outcome.
Complete when Any gap in bundle coverage was said out loud rather than papered over.

---

## Best Practices **(STANDARD)**

1. Route once, then stay with the child. This router does not hover over a running session.
2. Prefer the narrowest child that owns the whole request. Breadth here means cost, not safety.
3. Load child references on demand, never pre-load the whole bundle.
4. Name the platform, the rules and the target before any recommendation.
5. Write the decision into the State Log before acting on it.
6. Escalate conflicts between children to the user instead of averaging their output.
7. Keep compliance claims attached to the clause they came from.
8. Re-check store, platform and standard references when they are older than a release cycle.
9. Treat warnings from the linters as real signals and fix them before dispatch.
10. Close every session by updating the State Log with the child loaded and the outcome.

## Error Decoder **(STANDARD)**

| Symptom | Meaning | Fix |
|---------|---------|-----|
| Fix proposed with no repro | R2 skipped | Refuse until the repro exists |
| Finding without severity | R3 skipped | Grade it or drop it |
| "Performance improved" with no numbers | AR-04 triggered | Require before, after and load |
| Refactor changed behavior | AR-03 triggered | Revert to a behavior-preserving change |

---

## Error Recovery **(QUICK)**

1. Wrong child dispatched: stop, note the misfire in the State Log, re-run DT-1, dispatch the correct child, carry forward only the user's original words.
2. Missing reference: say which reference is needed, load it, re-run the contested step.
3. Repro cannot be produced: label the work as hypothesis-driven investigation, never as a fix.

---

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it feeds in | When to engage |
|---|---|---|
| `code-reviewer` | Six-dimension review of the diff | Before any merge decision |
| `debugging-and-error-recovery` | Repro and root cause | When a symptom appears in this code |
| `incident-responder` | Live incident ownership | When users are down and time is measured in minutes |
| `design-and-ux` | Accessibility audit and remediation plan | When WCAG compliance is the goal |

## Gotchas **(QUICK)**
- **Failure mode:** an unhandled edge case ships without a guardrail — the Error Decoder lists the known ones.
- **When the workflow fails or breaks mid-run:** follow Error Recovery, then escalate at the hard boundary.


- A fix without a repro: guessing at a bug costs $500-$5,000 per wrong diff in review time and can regress the codebase.
- Skipping the regression test: a returning bug costs $1,000-$10,000 per recurrence and erodes trust in the release process.
- Performance claims without measurements: optimizing the wrong path costs $2,000-$20,000 in wasted profiling and code changes.
- An ungraded finding: a severity-less report stalls the PR and costs $100-$1,000 per day of blocked merge.
- Declaring done without running the standard build: a red CI on a shipped change costs $1,000-$10,000 in rollback and re-release.

## Proactive Triggers **(STANDARD)**

- A PR arrives with no tests and a complex diff: pre-load `code-reviewer`.
- A metric regression or a latency complaint: pre-load `performance-engineer`.
- A flaky or unexplained crash: pre-load `debugging-and-error-recovery`.
- A mobile release is planned: pre-load `app-launch-performance-engineer` and `api-test-suite-builder`.

---

## Anti-Patterns **(STANDARD)**

1. Running two children against the same diff and averaging verdicts.
2. Calling a rewrite "simplification" while behavior changes.
3. Shipping a fix without the test that proves it.
4. Profiling without a before snapshot.
5. Reporting findings nobody is assigned to fix.

## State Log **(QUICK)**

```
Request: <one line>
Trigger / codebase / definition of done: <context>
Primary child: <name> | Decision tree used: <DT-n>
Findings and severities: <list>
Fixes and their regression tests: <list>
Outcome: <what shipped or what was found>
Gaps: <anything the bundle could not cover>
```

---

## Production Checklist **(STANDARD)**

- [ ] Primary child named before any work
- [ ] Platform and binding rules enumerated
- [ ] Deliverables each have exactly one owner
- [ ] Compliance clauses cited where claimed
- [ ] Child references loaded where specifics were needed
- [ ] Decision tree used is recorded in the State Log
- [ ] Conflict between children escalated, not averaged
- [ ] Any gap in bundle coverage said out loud
- [ ] State Log written to the end
- [ ] Lint-template gate passes on this file
- [ ] Lint-yaml gate passes on this file
- [ ] Flat index still resolves every child name

## What Good Looks Like **(QUICK)**

The user gets one specialist, not four. The specialist's first question proves the route was right. Every fix survives its own test, and the State Log tells the next session exactly where to resume.

---

## Verification Guardrails **(STANDARD)**

- Lint gate: `python3 scripts/lib/lint-template.py skills/06-quality/engineering-quality/SKILL.md`
- Frontmatter gate: `python3 scripts/lib/lint-yaml.py skills/06-quality/engineering-quality/SKILL.md`
- Bundle gate: every name in `sub-skills:` resolves in `skills-flat/` (`python3 scripts/check-flat-index.py`).
- Governance: `bash scripts/validate-skills.sh`

---

## References **(QUICK)**
- **[VERIFIED]** — the skill is exercised by the tier-2 routing corpus and the governance suite is green at commit time (2026-12-03).

- `references/bundle-map.md` — this bundle's children, domains and cross-references
- `SUB-SKILL-MAP.md` (repo root) — the full sub-skill architecture across all domains
