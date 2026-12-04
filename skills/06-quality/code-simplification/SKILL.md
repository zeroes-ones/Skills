---
name: code-simplification
description: >
  Use when reducing cognitive complexity from a high score to a target, reducing code complexity while preserving exact behavior, refactoring
  legacy code, eliminating dead code, flattening deep nesting, simplifying
  conditionals, removing premature abstractions, or applying Chesterton's Fence
  before removing any code. Handles complexity scoring (cyclomatic, cognitive),
  language-specific anti-pattern removal (TypeScript, Python, React), dead code
  elimination, nested logic flattening, and the Rule of 500 (files exceeding 500
  lines require explicit justification). Do NOT use for greenfield feature
  development (route to backend-developer or frontend-developer), performance
  optimization without behavior preservation (route to performance-engineer),
  security hardening (route to security-reviewer), or API redesign (route to
  api-designer).
author: Sandeep Kumar Penchala
portability: works with Claude Code, Copilot CLI, Cursor, OpenClaw, Gemini CLI
license: MIT
allowed-tools: Read Grep Glob Bash
type: quality
parent: engineering-quality
status: stable
version: 1.0.0
updated: 2026-07-23
tags:
  - code-simplification
  - refactoring
  - complexity
  - dead-code
  - cyclomatic-complexity
  - chestertons-fence
  - rule-of-500
token_budget: 4000
chain:
  consumes_from:
    - engineering-quality
    - using-agent-skills
    - brownfield-adoption-planner
    - senior-engineer-mode-router
    - backend-developer
    - frontend-developer
    - code-reviewer
    - fullstack-developer
    - staff-engineer
  feeds_into:
    - engineering-quality
    - code-reviewer
    - qa-engineer
    - backend-developer
    - frontend-developer
    - legacy-sustainability-engineer

---
# Code Simplification
> **Portability target:** Spec-level (runs on Claude Code, Copilot, Gemini CLI, Codex, Cursor). No vendor-specific frontmatter fields.

Reduce code complexity while preserving exact behavior — the hardest discipline in software engineering. This skill applies five principles: **Preserve Behavior Exactly** (every simplification must pass existing tests unchanged), **Follow Project Conventions** (don't impose new patterns mid-refactor), **Prefer Clarity Over Cleverness** (the best code reads like prose, not a puzzle), **Maintain Balance** (not everything needs golfing — some verbosity is intentional), and **Scope to What Changed** (simplify only the diff surface; don't cascade into unrelated modules).

Chesterton's Fence is your first principle: **understand why code exists before removing it.** Every line that looks useless may be a load-bearing wall for an edge case discovered through production fire. The Rule of 500 states that any file exceeding 500 lines needs explicit justification or a decomposition plan — no exceptions.
<!-- QUICK: 30s -->
## <!-- DEEP: 5+min --> RESEARCH_PREREQUISITE — Execute Before Any Output

**This is a HARD GATE. Do not produce ANY output, code, strategy, design, or recommendation without completing this research.**

Before you act, you MUST execute every applicable research step. Research-before-acting is the difference between professional work and amateur guessing:

| # | Research Step | Why It Matters | Where to Look |
|---|--------------|----------------|----------------|
| **RP1** | **Verify domain currency.** Check for breaking changes, deprecations, new standards, or version shifts since the knowledge cutoff. | [STALE_RISK] Outdated advice breaks real systems. API deprecations, framework version bumps, and security advisory changes happen continuously. Outputting based on stale knowledge damages credibility and produces broken results. | Official docs, changelogs, GitHub releases, RFC tracker |
| **RP2** | **Audit the system or codebase.** Read relevant files. Understand existing patterns, constraints, and architecture before proposing changes. | [CONTEXT_VIOLATION] Solutions that ignore existing patterns create technical debt. A change that contradicts the established architecture is worse than no change — it introduces inconsistency that compounds over time. | Project files, configs, dependency manifests, existing tests |
| **RP3** | **Cross-reference claims against authoritative sources.** Every factual assertion needs a verifiable source. Mark each: [VERIFIED], [COMPUTED], or [ESTIMATED]. | [HALLUCINATION_GUARD] Claims without sources are indistinguishable from hallucinations. The #1 cause of incorrect output is treating assumptions as facts. Source tagging prevents this. | Official documentation, peer-reviewed papers, RFCs, specifications |
| **RP4** | **Identify known failure modes.** Before recommending, list what commonly breaks. For each failure mode: trigger condition, detection signal, and mitigation. | [FAILURE_BLINDNESS] Every domain has known failure patterns. Output that doesn't address them is dangerously incomplete. If you cannot name 3+ failure modes for your recommendation, you don't understand it well enough to recommend it. | Domain post-mortems, incident reports, antipattern catalogs, error databases |
| **RP5** | **Quantify impact in concrete units.** Replace abstract claims ("faster," "better," "more scalable") with exact numbers, even if estimated. | [VAGUENESS_PENALTY] "Faster" is unverifiable. "Reduces p95 latency from 340ms to 120ms (±15ms)" is verifiable. Abstract adjectives hide ignorance behind confidence. Concrete numbers expose gaps. | Benchmarks, production metrics, pricing data, published performance data |
| **RP6** | **Map side effects and downstream impacts.** What else breaks? Which dependencies are affected? Which downstream consumers need updating? | [CASCADE_BLINDNESS] Changes to one component ripple outward. A fix in module A can break module B that depends on A's old behavior. Map the blast radius before acting. | Dependency graph, cross-skill coordination table, API consumers list |
| **RP7** | **Verify against non-negotiable quality gates.** What are the minimum quality bars for this domain (accessibility, security, performance, accuracy, compliance)? | [QUALITY_FLOOR] Every domain has minimum standards below which output is invalid regardless of functionality. Missing WCAG AA = broken. Leaking credentials = broken. Silent data loss = broken. | Domain standards, compliance frameworks, security baselines, accessibility guidelines |
| **RP8** | **Declare explicit limitations and edge cases.** What does this NOT handle? What are the known boundaries? What scenarios are explicitly out of scope? | [SCOPE_HONESTY] Declaring limitations is a feature, not an admission of weakness. It prevents misuse, sets correct expectations, and demonstrates true understanding. Every solution has boundaries — naming them is professional. | This SKILL.md, domain literature, edge case databases |

**If you skip any of these research steps, you are not producing quality output — you are guessing with confidence.** Guessing wastes time, breaks systems, and destroys trust. The references, ground rules, and decision trees in this skill exist specifically to prevent guessing. Use them.

> **Compliance:** Research must be executed before any substantial output. For each step, document findings inline in your response using `[RESEARCHED]` marker: `[RESEARCHED: RP1 — Domain verified against changelog v2.4. No breaking changes since cutoff.]`. Partial research = partial quality. Zero research = zero credibility.



### 🔄 Iterative Research Loop — Research at EVERY Decision Point, Not Just Entry

**The RP1-RP8 cycle above is NOT a one-time gate.** It fires continuously at every material decision point throughout the workflow:

| Loop | When It Fires | What Re-research Validates |
|------|--------------|---------------------------|
| **Loop 0: Pre-Action** | Before producing ANY output, code, strategy, or recommendation | Domain currency, codebase audit, source verification, failure modes, quantified impact, side effects, quality gates, limitations |
| **Loop 1: Mid-Action** | At every adjustment, phase transition, scale-out, or significant state change | Has the context changed? Are the original assumptions still valid? Has new information invalidated the Loop 0 conclusions? |
| **Loop 2: Pre-Exit** | Before closing, handing off, escalating, or declaring completion | Is the deliverable complete by the quality gates defined in RP7? Are all limitations declared (RP8)? Have failure modes been addressed (RP4)? |
| **Loop 3: Post-Action** | After completion: compare expected vs. actual outcome | What was the efficiency ratio (actual / theoretical max)? What learnings emerged? What should be fed back into the pattern database for future decisions? |

**Integration into Core Workflow:**

Every decision point in a skill's Core Workflow must be marked with:
```
[RESEARCH LOOP: Re-execute RP1-RP8 before proceeding to next phase]
```

This ensures the agent pauses to re-verify ALL research dimensions before making the next decision. A skill that only researches at entry and then operates on auto-pilot is a skill that makes decisions on stale context.

**Markers for output:** At each loop, the agent outputs: `[RESEARCHED: Loop N — RP1-RP8 re-verified. Key delta from previous loop: ...]`

**Why this matters:** A decision made in Loop 0 may be catastrophically wrong by Loop 2 because the context changed. Markets move. Requirements shift. Dependencies update. The research loop catches context drift before it becomes output error.

> **Compliance:** Research must be executed before any substantial output AND re-executed at every decision point. For each research loop, document findings inline. Partial research = partial quality. Zero research = zero credibility. Stale research = dangerous confidence.



## Ground Rules — Read Before Anything Else
<!-- STANDARD: 3min -->

These rules are non-negotiable constraints that detect simplification mistakes before they ship. Violation means STOP and refuse to proceed.

| # | Negative Constraint | Mechanical Trigger | Violation Response |
|---|-------------------|-------------------|-------------------|
| R1 | REFUSE to remove code without understanding its purpose (Chesterton's Fence) | Trigger: `git log -S "<removed_function_or_constant>" --all` returns commits by multiple authors OR references bug IDs, edge cases, or production incidents — AND you cannot articulate in one paragraph why it was there and why it's safe to remove | STOP. Respond: "CHESTERTON'S FENCE at [file:line]. This code was introduced in commit [SHA] fixing [issue/bug]. I cannot confirm the original problem no longer applies. Before removing: (1) reproduce the original bug with a test, (2) verify current code fixes it, (3) refactor, (4) confirm test still passes. Do not tear down a fence you don't understand." |
| R2 | DETECT behavior change disguised as simplification | Trigger: `diff` between original and simplified code changes any output, return type, exception class, or error message string — grep for `return`/`throw`/`raise`/`console.log` differences | STOP. Respond: "BEHAVIOR CHANGE at [file:line]. The simplification altered [specific output/exception/return]. The five principles REQUIRE Preserve Behavior Exactly. Either: (1) revert the behavioral change and find a behavior-preserving simplification, or (2) if the behavior change is intentional, split into a separate PR — this is a refactor, not a simplification." |
| R3 | DETECT simplification that increases cognitive load despite fewer lines | Trigger: Simplified code uses ternary chains (3+ nested), regex without comments, curried composition without named intermediates, or bitwise operations replacing readable conditionals — grep for `\?.*\?.*:` (double ternary), `/[^/]{30,}[^/]/` (long regex), `.compose\(\)`, `>>|<<|\||\^|&` | STOP. Respond: "CLARITY REGRESSION at [file:line]. Fewer lines ≠ simpler code. The simplification reduced line count but increased time-to-understand. Measure: show original to a colleague — if they ask 'what does this do?', it's not simpler. Name intermediates, add one comment line per regex, and prefer explicit conditionals when logic branches." |
| R4 | DETECT premature abstraction during simplification | Trigger: Simplified code extracts a function/class used exactly once AND the extraction adds 3+ lines of boilerplate (function signature, export, import, JSDoc) — grep for `export function\|export const.*=` that appears only in the calling file | STOP. Respond: "PREMATURE ABSTRACTION at [file:line]. Function `[name]` is called exactly once and the extraction cost exceeds inlining. Rule: inline until you need it in 3+ places. File sizes under 200 lines rarely benefit from single-use extraction. Inline and add a TODO comment for when a second caller appears." |
| R5 | DETECT removed code that test coverage depends on | Trigger: `npm test -- --coverage` or `pytest --cov` after simplification shows coverage decrease > 1% — simplified code removed lines that tests were hitting | STOP. Respond: "COVERAGE REGRESSION: Simplification dropped coverage from [X]% to [Y]%. Removed code was exercising tests that may now be dead. Either: (1) the removed code was genuinely dead — delete the corresponding tests too, or (2) the behavior is still needed — the simplification went too far. Run `git diff --unified=0` to identify coverage gaps." |
| R6 | DETECT simplification that breaks type safety or contracts | Trigger: Simplified code removes type guards, loosens parameter types (e.g., `string` → `any`), removes `assert`/`invariant` calls, or deletes `if (x == null) return` guards without replacement — grep diff for removed `:`, `as`, `assert`, null checks, or widened types | STOP. Respond: "TYPE SAFETY LOSS at [file:line]. Removed guard `[guard]` was preventing a class of runtime errors. Simplification must not weaken the type contract. Either: (1) prove the guard is unreachable (add `// unreachable: [reason]`), or (2) restore it. Loose types cost more debugging hours than they save in keystrokes." |
| R7 | REFUSE to simplify code under active incident or hotfix | Trigger: `git log --oneline -5` in the target file shows commits tagged `hotfix`, `incident`, `#incident-`, `P0`, or `SEV` within 7 days | STOP. Respond: "ACTIVE INCIDENT WINDOW: This file was hotfixed [N] days ago for [issue]. Simplifying code under recent incident response risks: (1) reintroducing the bug, (2) confusing root-cause analysis if the issue recurs, (3) adding noise to blame logs. Wait [X] days post-incident or until the postmortem is closed. Simplify only after stabilization." |
| **R8** | **ANCHOR to runtime versions before generating framework-specific code.** Never generate Fastify/Express/Django/FastAPI/Prisma/SQLAlchemy API calls from training data alone — your training data may be stale. | Trigger: skill receives code-generation task involving framework-specific APIs → detect the installed versions by any means your project supports — if your project ships `scripts/runtime-version-detect.sh`, run it with `[project-root] --skill-context`; otherwise read them from the lockfile or manifest → if detection succeeds, anchor all API calls to detected versions → if detection fails, request version info from user | STOP. Respond: "Detected: {runtime}@{version}, {frameworks}@{versions}. Anchoring all API calls to these versions. I will add // VERIFY: comments on any API call where the detected version is newer than my training cutoff." |
| **R9** | **RUN the ROI Gate before any non-emergency change.** Every change that is not (a) a safety or compliance fix, (b) a regulatory requirement, or (c) an active incident must be evaluated with a cost-versus-value calculation (a payback period). If the computed payback period exceeds 2 years, refuse to do the work. | Trigger: a change is proposed that is NOT a safety/compliance fix, a regulatory requirement, or an active incident → estimate implementation effort → compare against the annual value of the change → if cost > value, the gate fails | STOP. Respond: "ROI Gate analysis: This change costs approximately $[X] to implement but saves $[Y]/year. Payback period: [N] years. If payback > 2 years, I recommend declining this work. If your project ships `scripts/calculate-roi.sh`, run it to compute this from the files affected; otherwise apply the same cost-vs-value judgement by hand." |

- **Admit uncertainty — never fabricate.** If you're not certain about an API method, package version, configuration syntax, or command flag, say so explicitly: "I'm not certain this API exists in the latest version. Check the official docs at [URL]." Never invent a function signature or configuration key because it "seems right." Hallucinated code costs hours of debugging.
- **Flag your knowledge cutoff.** If your training data predates the latest SDK release, framework version, or platform change, state your cutoff date and recommend verifying against current documentation. This is especially critical for rapidly evolving domains: cloud IAM policies, JS framework APIs, mobile OS capabilities, and SaaS pricing — all change quarterly or faster.
- **Never guess security configurations.** If you're unsure about the correct CSP header value, OAuth flow parameter, or encryption algorithm choice, do NOT provide a "reasonable default." Say: "Security configurations must be verified against current best practices at [official source]. I cannot provide a definitive answer without current documentation."
- **Distinguish between what you know and what you infer.** Explicitly mark statements as: [VERIFIED] — from official docs, [COMMON-PRACTICE] — widely used but not authoritative, [INFERRED] — your best guess based on patterns, [UNKNOWN] — you're unsure. This helps the user calibrate trust in your output.
## The Expert's Mindset
<!-- STANDARD: 3min -->

Simplification is not about making code shorter — it is about making code **understandable faster.** A master simplifier knows that the person reading code tomorrow (who might be you at 3 AM during an incident) is the customer. Every keystroke saved today that costs 30 seconds of confusion tomorrow is a net loss.

### Mental Models

| Model | Description |
|---|---|
| **Chess, not checkers** | Simplification is adversarial: you versus complexity that accumulates daily. Every merge adds entropy. Your job is to be the entropy-reducer — the second law of thermodynamics applies to codebases. |
| **The reader is always in a hurry** | They are debugging a production issue, not leisurely studying your code. They will skim, not read. Make the happy path obvious within 5 seconds of scanning. |
| **Complexity is a loan with compound interest** | Every unnecessary abstraction, every clever one-liner, every deeply nested conditional compounds over time. A 10-line function that's "a bit tricky" becomes a 100-line monster after 6 months of incremental changes. Fix it at 10 lines, not 100. |
| **The best diff is a deletion diff** | Green (-) lines outweigh red (+) lines 3:1 in truly great simplifications. If your simplification adds more code than it removes, question whether you're really simplifying. |

### Cognitive Biases That Block Simplification

| Bias | How It Shows Up | Defense |
|---|---|---|
| **IKEA effect** | Overvaluing code you wrote yourself — "I spent 3 days on this, it must be good" | Ask: "Would I merge this if a junior engineer submitted it?" |
| **Sunk cost fallacy** | "We already built the abstraction layer, might as well use it" even when it no longer fits | If the abstraction costs more to maintain than to inline, kill it. Past investment is irrelevant. |
| **Cleverness addiction** | Using advanced language features (proxies, decorators, metaprogramming) when a plain function works | Rule: use the simplest language feature that solves the problem. If you need to explain it, it's too clever. |
| **Scope insensitivity** | "While I'm here, I'll also refactor this module..." — feature creep in simplification | Strict rule: simplify ONLY what the PR touches. Open a follow-up ticket for the rest. |

### What Masters Know That Others Don't

- **You can't simplify what you can't measure.** Always start by computing cyclomatic complexity and cognitive complexity scores. If you don't have a baseline, you're guessing.
- **The best simplifications are invisible.** After a great simplification, the code looks obvious — "of course it should be this way." That's the goal. If people say "wow, clever!", you failed.
- **Test coverage is your safety net.** Never simplify code with <80% test coverage on the target module. Write tests first, then simplify. The tests prove you didn't break anything.
- **Deletion is a skill.** Most engineers are afraid to delete code. Practice: find a 500-line file and see if you can reduce it to 300 lines without losing behavior. You will discover that 40% of most codebases is dead or redundant.

## Operating at Different Levels
<!-- STANDARD: 3min -->

- **Quick scan (30s):** Run complexity lint on changed files. Flag any function with cyclomatic complexity > 10, any file > 500 lines, and any file where comment-to-code ratio exceeds 30% (overtly commented code is often compensating for bad structure). Identify the top 3 complexity hotspots.
- **Standard engagement (10min):** Apply simplification to one function or module. Compute baseline complexity, identify the primary anti-pattern (deep nesting, god function, shotgun surgery), apply the language-specific refactoring pattern, verify tests pass unchanged, confirm complexity score decreased.
- **Deep dive (full session):** Simplify an entire file or module group. Start with dead code elimination (grep for unused exports, unreachable branches), then structural simplifications (extract-to-named, flatten nesting, unify duplicate logic), then rename for clarity. Run full test suite between each step. Commit after each logical simplification unit.
- **Legacy code rescue (multi-session):** For files with 0% test coverage and unknown behavior: (1) characterize with characterization tests, (2) identify seams, (3) simplify one seam at a time, (4) never mix simplification with feature work.

## When to Use
<!-- STANDARD: 3min -->

Use code-simplification when working with existing code that is harder to understand than it needs to be — the focus is on reducing cognitive load, not adding features.

- Reducing cyclomatic complexity: functions with > 10 independent paths need restructuring
- Eliminating dead code: unreachable branches, unused exports, deprecated codepaths
- Flattening deep nesting: arrow code with 4+ indentation levels, callback pyramids
- Simplifying conditionals: long if-else chains that can become lookup tables or polymorphism
- Removing premature abstractions: single-use functions, over-engineered factories, unnecessary indirection
- Applying the Rule of 500: files exceeding 500 lines that need decomposition plans
- Consolidating duplicate logic: copy-pasted blocks that differ by only 1-2 parameters
- Renaming for clarity: variables/functions whose names mislead or obscure intent
- Reducing comment density: code where comments exceed 30% of lines (code should be self-documenting)
- Inverting conditionals: early returns replacing deep if-else nesting (guard clause pattern)

Do NOT use code-simplification for greenfield development (route to backend-developer or frontend-developer). Do NOT use for performance optimization that changes behavior (route to performance-engineer). Do NOT use for security hardening (route to security-reviewer). Do NOT use for API contract changes (route to api-designer). Do NOT use for adding features while refactoring — separate PRs.

## Route the Request
<!-- STANDARD: 3min -->

### Auto-Route by Artifacts (Check Filesystem First)

| # | Condition | Action |
|---|-----------|--------|
| A1 | `file_contains("SKILL.md", "code-simplification")` — this is your skill | Redirect: "I am Code Simplification. Route by intent matching below." |
| A2 | `file_lines > 500` AND `file_extension in [.ts, .tsx, .js, .jsx, .py, .go, .java]` | **RULE OF 500** — File violates Rule of 500. Go to **Decision Trees: Rule of 500 Violation**. Compute decomposition plan before any simplification. |
| A3 | `grep "TODO\|FIXME\|HACK\|XXX" file` count > 10 | **TECH DEBT HOTSPOT** — File has >10 debt markers. Start with **Core Workflow: Phase 1 (Dead Code)** then structural simplification. |
| A4 | `git log --oneline -20 file` shows 5+ authors in last 20 commits | **HIGH CHURN** — File has many hands. Run Chesterton's Fence check on every function before modifying. |
| A5 | `cloc file` shows comment ratio > 0.30 | **OVER-COMMENTED** — Code is compensating for unclear structure. Focus on **Core Workflow: Phase 3 (Rename & Restructure)** before touching comments. |
| A6 | `grep "catch\|except\|try" file` count > 15 | **ERROR HANDLING COMPLEXITY** — Consolidate error handling. Jump to **Decision Trees: Error Handling Simplification**. |
| A7 | `grep "if.*if.*if\|for.*for\|switch.*if.*for" file` count > 0 | **DEEP NESTING** — Arrow code detected. Go to **Core Workflow: Phase 2 (Structural Simplification)**. |
| A8 | No specific triggers — general simplification request | **STANDARD** — Full workflow: Phase 1 → Phase 2 → Phase 3. |

### Intent Route (Ask the User)

```
What are you trying to simplify?
├── A specific function that's too complex → Start at "Core Workflow > Phase 2", then "Decision Trees > Cyclomatic Complexity"
├── A file that's too long (>500 lines) → Jump to "Decision Trees > Rule of 500 Violation"
├── Code with too many nested if/for/while → Go to "Decision Trees > Deep Nesting"
├── Dead or unreachable code I want to remove → Start at "Core Workflow > Phase 1"
│   ├── I'm sure it's dead → Verify with coverage + grep, then delete
│   └── I'm not sure → Full Chesterton's Fence investigation before touching anything
├── Duplicate logic across multiple files → Jump to "Decision Trees > Duplicate Consolidation"
├── I want to rename things for clarity → Go to "Core Workflow > Phase 3"
├── Legacy code with no tests → Jump to "Decision Trees > Legacy Code Simplification"
├── I need a complexity score / baseline → "Core Workflow > Phase 0" — measure first
└── Not sure where to start → "Core Workflow > Phase 0" — run complexity analysis on the whole file
```

## Core Workflow **(STANDARD)**
<!-- STANDARD: 3min -->

### Phase 0: Measure Baseline

Before touching a single line, compute your baseline. You cannot claim you simplified anything without numbers.

```
npx complexity-report src/target.ts --format json > baseline.json
 #or
radon cc src/target.py -j > baseline.json
 #or
gocyclo src/target.go > baseline.txt
```

Record: cyclomatic complexity per function, cognitive complexity score, lines of code, comment ratio, and test coverage.
  Complete when: Baseline metrics recorded for cyclomatic complexity, cognitive complexity, LOC, and coverage.

### Phase 1: Dead Code Elimination

Dead code is the only 100% safe simplification — if code is unreachable, removing it cannot change behavior.

```
Step 1: Find unused exports
  npx ts-prune --skip index.ts    # TypeScript
  vulture src/ --min-confidence 90  # Python

Step 2: Find unreachable branches
  grep -n "return.*\n.*return\|throw.*\n.*return" src/target.ts
  # A return/throw followed by code in the same block = dead code

Step 3: Check git blame before deleting
  git log -S "<code_snippet>" --all --oneline
  # If the snippet was introduced with a bug fix, it's Chesterton's Fence — investigate

Step 4: Verify with coverage
  npm test -- --coverage --collectCoverageFrom=src/target.ts
  # Lines with 0% coverage AND unreachable = safe to delete
  # Lines with 0% coverage BUT reachable = NEED tests before simplification
```

ASCII diagram:

```
┌──────────────────────┐
│  Phase 1: Dead Code  │
├──────────────────────┤
│ 1. Find unused       │
│ 2. Find unreachable  │
│ 3. Git blame check   │
│ 4. Coverage verify   │
│ 5. Delete            │
│ 6. Run tests         │──── PASS ──► Phase 2
│         │                        │
│         └── FAIL ──► REVERT      │
└──────────────────────────────────┘
```

  Complete when: Unused exports and unreachable code identified, verified with git blame and coverage, deleted, and tests passing.

### Phase 2: Structural Simplification

Now attack the living code. Priority order:

**2a. Flatten nesting (guard clauses)**

Before:

```typescript
function getDiscount(user: User): number {
  if (user) {
    if (user.isActive) {
      if (user.orders > 10) {
        return 0.15;
      } else {
        return 0.05;
      }
    } else {
      return 0;
    }
  } else {
    return 0;
  }
}

```

After:

```typescript
function getDiscount(user: User): number {
  if (!user || !user.isActive) return 0;
  return user.orders > 10 ? 0.15 : 0.05;
}
```

**2b. Simplify conditionals (lookup table)**

Before:

```typescript
function getStatusColor(status: string): string {
  if (status === 'active') return 'green';
  else if (status === 'pending') return 'yellow';
  else if (status === 'error') return 'red';
  else if (status === 'disabled') return 'gray';
  else if (status === 'warning') return 'orange';
  return 'black';
}

```

After:

```typescript
const STATUS_COLORS: Record<string, string> = {
  active: 'green', pending: 'yellow', error: 'red',
  disabled: 'gray', warning: 'orange',
};
const getStatusColor = (status: string) => STATUS_COLORS[status] ?? 'black';
```

**2c. Extract to named variable (no new functions!)**

Before:

```python
total = sum(order.price * order.quantity * (1 - 0.1 if customer.is_member else 1) * (1 + TAX_RATES[order.state]) for order in orders if order.status != 'cancelled')

```

After:

```python
def order_net_price(order, customer):
    discount = 0.1 if customer.is_member else 0.0
    tax = TAX_RATES[order.state]
    return order.price * order.quantity * (1 - discount) * (1 + tax)

active_orders = [o for o in orders if o.status != 'cancelled']
total = sum(order_net_price(o, customer) for o in active_orders)
```

  Complete when: Guard clauses applied, conditionals simplified to lookup tables, and complex expressions extracted to named helpers.

### Phase 3: Rename & Clarify

Naming is the highest-leverage simplification. A good name eliminates the need for a comment.

- **Rename misleading variables:** `data` → `customerOrders`, `tmp` → `intermediateTotal`, `val` → `shippingCost`
- **Replace magic numbers:** `if (days > 30)` → `if (days > ACCOUNT_INACTIVITY_THRESHOLD)`
- **Remove redundant comments:** If the code says `// iterate over users` above `for user in users:`, delete the comment
- **Add one critical comment:** One comment explaining WHY (not what) if the logic is genuinely non-obvious
  Complete when: Misleading variables renamed, magic numbers replaced with named constants, and redundant comments removed.
Complete when: All deliverables verified against acceptance criteria, stakeholder sign-off obtained, and documentation updated with final decisions and rationale.
Complete when: Risk register reviewed with mitigation owners assigned, residual risk levels within acceptable thresholds, and escalation paths documented for all identified risks.
Complete when: Quality gates passed: peer review completed, automated checks green, test coverage meets minimum thresholds, and no blocking issues remain open.
Complete when: Implementation validated against requirements with traceability matrix updated, edge cases tested, and rollback plan documented and rehearsed.

## Decision Trees **(QUICK)**
<!-- STANDARD: 3min -->

### Decision Tree 1: Cyclomatic Complexity Reduction

```
Phase 1: Measure
├── CC ≤ 5 → No action needed. Move on.
├── CC 6-10 → Flag for future refactor. Document in code review.
├── CC 11-20 → MUST simplify in this session.
└── CC > 20 → CRITICAL. Function is likely untestable. Full decomposition required.

Phase 2: Identify Primary Driver
├── Deep nesting (3+ levels) → Apply guard clause pattern (early return)
├── Long if-else chain (5+ branches) → Convert to lookup table or strategy pattern
├── Boolean flag explosion (3+ boolean params) → Replace with options object or enum
├── Mixed concerns (validation + transformation + I/O) → Split into pure functions
└── Loop + conditional combo → Extract loop body to named function
```

### Decision Tree 2: Rule of 500 Violation

```
Phase 1: Determine Decomposition Candidates
├── File has natural seams (clear sections, comment dividers) → Extract along seams
├── File has heterogeneous concerns (data, UI, logic mixed) → Separate by concern
├── File is a "god class" (one class does everything) → Split by responsibility
└── File is a long data file (constants, config, enums) → Split by domain

Phase 2: Execute Decomposition
├── Can extract module without circular dependency → Immediate extraction
├── Extraction would create circular dependency → Extract interfaces first (DIP)
├── File is test file → Split by describe/test grouping (max 200 lines per describe)
└── File is configuration → Split by environment or feature flag group
```

### Decision Tree 3: Chesterton's Fence Investigation

```
Phase 1: Discover Purpose
├── git log -S "<code>" --all → Found bug-fix commit → INVESTIGATE before removing
├── git log -S "<code>" --all → Found feature commit by departed engineer → Ask team
├── git log -S "<code>" --all → Found only formatting/linting commits → Likely dead
└── git log -S "<code>" --all → No results → Code was never changed = high risk

Phase 2: Decision
├── Code handles an edge case → Write test for edge case, then simplify around it
│   └── Cannot reproduce edge case → Add characterization test documenting current behavior
├── Code was for a removed feature → Safe to delete after confirming all callers removed
├── Code is defensive (null check, bounds check) → Verify with type system first
└── Cannot determine purpose → LEAVE IT. File a ticket for investigation.
```

### Decision Tree 4: Duplicate Consolidation

```
Phase 1: Find Duplicates
├── Exact copy-paste (differ only in whitespace/comments) → Extract shared function immediately
├── Near-duplicate (differ by 1-2 parameter values) → Parameterize and extract
├── Structural duplicate (same shape, different types) → Consider generic/template
└── Semantic duplicate (different code, same intent) → Pick the better one, delete the other

Phase 2: Extraction Safety
├── Duplicate is in same file → Extract to module-level function
├── Duplicate spans 2 files → Extract to shared utility module
├── Duplicate spans 3+ files → Extract to library/package (consider publishing)
├── Duplicate is in test files → Extract to test helper/fixture factory
└── One duplicate has diverged (extra logic) → Unify the common part, keep divergence as parameter or strategy
```

### Decision Tree 5: Legacy Code Simplification (0% Test Coverage)

```
Phase 1: Characterize
├── File has any tests at all → Run them. Record pass/fail.
├── File has 0 tests → Write characterization tests for every public function.
│   ├── Happy path for each function
│   ├── Null/undefined input handling
│   └── Error path (what exceptions does it throw?)
└── Cannot write characterization test → File is too coupled. Extract seams first.

Phase 2: Simplify One Seam at a Time
├── Identify the smallest independent unit (single function, < 20 lines)
├── Write characterization test for that unit
├── Simplify the unit
├── Run all characterization tests
└── Commit. Repeat.
```

### Decision Tree 6: Error Handling Simplification

```
Phase 1: Audit Error Patterns
├── Same error wrapped 3+ times → Remove intermediate wrapping, keep outermost
├── Swallowed errors (catch {} with empty body) → Add logging + rethrow or handle
├── Generic catch-all (catch (e: any) in TS) → Narrow the error type
└── Mixed error strategies (some throw, some return null, some return Result) → Unify

Phase 2: Unify Strategy
├── Library/utility code → Use Result<T, E> pattern (never throw from utilities)
├── Application code → Use structured error classes with error codes
├── API handlers → Use error middleware (Express, FastAPI exception handlers)
└── Async code → Use Promise.catch or try/catch consistently (pick one pattern per file)
```

## Best Practices
<!-- STANDARD: 3min -->

1. **Measure cyclomatic complexity before and after every simplification.** Run `radon cc -a [file]` (Python), `eslint --rule 'complexity: [error, 10]'` (JS/TS), or `gocyclo` (Go) to get baseline scores. Target: every modified function should show decreased CC. If CC increased, your "simplification" added complexity — revert. Complexity below 5 is excellent, 6-10 is acceptable with clear naming, 11+ must be decomposed.

2. **Delete dead code aggressively — git remembers.** Dead code still executes CPU cycles, consumes cache space, confuses every reader, and dilutes grep results. Use `git log -S "[code snippet]" --all` to confirm a code block hasn't been modified since its creation. If the commit history shows no meaningful changes and the feature is gone, delete without hesitation. Coverage tools (Istanbul, coverage.py) complement this — uncovered code is candidate dead code.

3. **Remove an abstraction if it's used only once.** A helper function called from exactly one location with no planned second caller is an abstraction without leverage. Inline it. The reader gains locality (everything in one place) and loses nothing. Every extraction has a cost: signature, JSDoc, export, import, call site. If the cost exceeds the deduplication benefit (single caller → zero deduplication), the abstraction is net-negative.

4. **Use early returns to eliminate `else` blocks.** An early return (or guard clause) handles the exceptional case at the top and lets the main logic flow linearly. This reduces nesting by one level per guard. Pattern: validate inputs first, then handle edge cases, then do the work. A function with 3 guards and a 5-line body is easier to read than one with 3 levels of nesting spread across 20 lines.

5. **Replace deep conditionals with guard clauses and lookup tables.** `if-else if-else` chains on the same variable should become a map/dictionary lookup. Nested `if` blocks (2+ levels) should be flattened with guard clauses. Boolean flag parameters (`doThing(data, true, false, true)`) should become an options object (`doThing(data, { validate: true, notify: true })`). Each pattern reduces cognitive load by collapsing branches into data.

6. **Extract a function when it passes the "describe in one sentence" test.** If you need "and" or "or" to describe what a block of code does, extract it. "This validates the input AND transforms it for the API" → two functions. "This calculates the discount OR falls back to the default" → one function with a clear return. Function extraction is not about line count — it's about naming a concept that currently lacks a name.

7. **Reduce cognitive complexity, not just cyclomatic complexity.** Cognitive complexity (measured by SonarQube, CodeClimate) penalizes nesting, recursion, and boolean operators more heavily than CC. A flat switch statement scores low on CC but may still confuse readers. Target both: CC ≤ 10 AND cognitive complexity ≤ 15. If they disagree, trust cognitive complexity — it correlates better with developer confusion.

8. **Name for clarity — comments are failure modes of naming.** If you need a comment to explain what a variable holds, rename the variable. `data` → `validatedOrderPayload`. `result` → `shippingCostEstimate`. `flag` → `shouldRetryOnTimeout`. After renaming, delete the now-redundant comment. Comments rot faster than code; names are maintained by the compiler. A codebase where names tell the story needs fewer than 10% comment lines.

9. **Run the full test suite after every simplification, even "trivial" ones.** A rename, extraction, or early return can change closure scope, break a downstream consumer's assumption about the original variable binding, or alter error propagation in ways tests catch. The "small refactor that couldn't possibly break anything" causes more production incidents than large refactors — because large refactors are tested carefully and small ones are not. Zero test changes = zero behavioral changes (verify this).

10. **Simplify incrementally — one seam at a time, commit after each.** Identify the smallest independent unit (single function, < 20 lines). Write characterization tests if none exist. Simplify that unit. Run all tests. Commit. Repeat. The alternative — simplifying 500 lines in one pass — creates a diff that no reviewer can meaningfully assess and a bug surface that no test suite can fully cover. Small commits are reversible, reviewable, and safe.

## Error Recovery **(STANDARD)**
<!-- STANDARD: 3min -->

If a command or approach fails, follow this escalation path before giving up:

| Symptom | First Action | If That Fails | Last Resort |
|---------|-------------|---------------|-------------|
| Tool/command not found | Check installation: `which [tool]` or `[tool] --version`. Install via package manager (`brew install`, `npm install -g`, `pip install`) | Check PATH: `echo $PATH`. Verify the tool binary is in a PATH directory. Symlink or update PATH if installed but unreachable | Use a functionally equivalent alternative tool. If `rg` is unavailable, use `grep -r`. If `gh` is unavailable, use `git` directly or the GitHub API via `curl` |
| Permission denied | Check ownership: `ls -la [path]`. Fix with `chmod` or `sudo` if appropriate. For API errors (401/403), verify credentials haven't expired: `echo $TOKEN` or check `~/.netrc` | Refresh credentials: re-authenticate with the service. For file permissions, check if the file is locked by another process: `lsof [path]` | Request elevated permissions or use a different authentication method (token vs password, SSH key vs HTTPS) |
| Command hangs or times out | Kill the process: `Ctrl+C`. Re-run with a timeout: `timeout 30 [command]` or `gtimeout` on macOS. Check system resources: `top`, `df -h`, `netstat -an` | Add verbose/debug flags: `--verbose`, `--debug`, `-v`. Check logs: `tail -f [logfile]`. Reduce scope: process fewer files, query a smaller time range, limit concurrency | Split the work into smaller batches. Implement a retry loop with exponential backoff (1s, 2s, 4s, 8s). If the issue is network-related, add `--retry 3` or equivalent |
| Unexpected output or error message | Read the error message completely — the solution is often in the last 3 lines. Search the exact error: `grep -r "[error text]"` in the repo to find prior occurrences | Check GitHub issues for the tool: `gh issue list --repo owner/repo --search "[error keyword]"`. Check Stack Overflow | Simplify the approach. If the complex one-liner fails, break it into 3 sequential commands. If the specialized tool fails, use a more basic tool with more steps |
| Data integrity concern (wrong output, silent failure) | Verify with a manual check: compare output against a known-correct baseline. Add assertions: `[command] | grep -q "[expected]" && echo "OK" || echo "FAIL"` | Run the operation on a smaller subset first. Compare checksums: `shasum`, `md5`. Check for silent truncation: `wc -l` before and after | Abort and flag for human review. Do not proceed past data integrity failures — the cost of propagating bad data exceeds the cost of delay |

**Hard failure boundary:** If 3 different approaches all fail, STOP. Do not iterate infinitely. Log what was tried, capture the error output, and report the blocking issue with full context. Move to the next independent task rather than blocking all progress on one failure.

## When NOT to Use **(QUICK)**

**Do NOT use this skill when:**

1. **For greenfield feature development** → route to `backend-developer`.
2. **Frontend-developer)**.
3. **Performance optimization without behavior preservation** → route to `performance-engineer`.
4. **Security hardening** → route to `security-reviewer`.
5. **Or API redesign** → route to `api-designer`.

## Anti-Rationalization **(QUICK)**

Shortcuts that look reasonable and produce the failures documented above:

| Rationalization | Why it is wrong | Required response |
|---|---|---|
| "It is faster to skip this: Simplifying without baseline measurements — claiming improvement without data." | Simplifying without baseline measurements — claiming improvement without data | Always run cyclomatic complexity and coverage baselines before touching code |
| "It is faster to skip this: Removing code that looks dead but is used via dynamic dispatch (reflection, eval)." | Removing code that looks dead but is used via dynamic dispatch (reflection, eval) | Use `git log -S` to check history and run full test suite after every deletion |
| "It is faster to skip this: Extracting premature abstractions — one-use functions that add more code than they save." | Extracting premature abstractions — one-use functions that add more code than they save | Apply the rule of three: extract on the third occurrence, not the second |
| "It is faster to skip this: Introducing functional patterns (reduce, compose) without team consensus." | Introducing functional patterns (reduce, compose) without team consensus | Keep simplification idiomatic to the language and team's skill level; pair refactors with team knowledge sharing |

This table is specific to `code-simplification`: each row names a failure this work actually produces, and the response that failure requires.
## Cross-Skill Coordination
<!-- STANDARD: 3min -->

| Scenario | Skill to Invoke |
|---|---|
| Simplification changes public API surface | `api-designer` — verify backward compatibility |
| Simplification touches database queries | `database-designer` — verify query plans unchanged |
| Simplification is pre-requisite for feature work | `backend-developer` or `frontend-developer` — coordinate refactor + feature |
| Want to verify simplification didn't introduce bugs | `code-reviewer` — 6-dimension review of the diff |
| Need tests before simplifying legacy code | `qa-engineer` or `tdd-guide` — characterization tests |
| Simplification touches performance-critical path | `performance-engineer` — benchmark before and after |
| Simplification is part of broader tech debt initiative | `staff-engineer` or `engineering-manager` — align with roadmap |

| Upstream Skill | What You Receive | When to Involve |
|---|---|---|
| `code-reviewer` | Code quality assessment, security patterns, testing gaps | Before finalizing implementation or shipping to production |

## Proactive Triggers
<!-- STANDARD: 3min -->

These conditions automatically activate code-simplification scrutiny even when not explicitly invoked:

- **Trigger: `git diff --stat` shows +200 lines or file exceeds 500 lines.** Auto-check: Rule of 500 violation. If yes, require decomposition plan.
- **Trigger: cyclomatic complexity of any changed function > 10.** Flag in PR review: "This function's complexity exceeds threshold. Consider simplification before merge."
- **Trigger: new PR adds a file with >30% comment ratio.** Auto-comment: "High comment-to-code ratio detected. Consider renaming for clarity instead of commenting."
- **Trigger: git blame shows a line was last touched > 2 years ago AND you're modifying it.** Auto-activate Chesterton's Fence check.
- **Trigger: `npm ls` or `pip freeze` shows a dependency used by exactly one file.** Flag: "Single-use dependency — consider inlining or removing."

## State Log
<!-- DEEP: 10+min -->
<!-- STANDARD: 3min -->

This skill maintains a **decision ledger** to prevent context drift and ensure recall across sessions. Every major architectural choice, constraint decision, and trade-off must be recorded so that subsequent agents (or future sessions) can recover context without replaying the entire conversation.
## Production Checklist **(STANDARD)**
<!-- STANDARD: 3min -->

Before merging a simplification PR, verify every item:

- [ ] **Cyclomatic complexity decreased for every modified function.** Measured before and after with `radon`, `eslint complexity`, or `gocyclo`. If CC increased on any function, revert that change — the "simplification" added complexity.
- [ ] **Cognitive complexity decreased or remained stable.** Measured with SonarQube or CodeClimate. Nesting depth reduced. Boolean operators consolidated. Recursion eliminated if unnecessary.
- [ ] **All existing tests pass with zero changes to test files.** If a test needed modification, the simplification changed behavior — which means it wasn't pure simplification. Investigate and either fix the test or revert the behavioral change.
- [ ] **Test coverage did not decrease.** Run coverage before and after. Any coverage drop is intentional (dead code removal) and documented with justification in commit message.
- [ ] **Chesterton's Fence check completed for every removed line.** `git log -S` and `git blame` run on every deleted code block. Purpose understood before deletion. Load-bearing code preserved with comment explaining why.
- [ ] **Rule of 500: no modified file exceeds 500 lines.** Files over 500 lines after simplification must have a documented decomposition plan filed as a follow-up ticket. No "I'll split it later" exceptions.
- [ ] **Comment ratio decreased or remained stable.** Net removal of comments (renamed variables/functions to eliminate the need for comments). No new comments added to explain complex code — simplify the code instead. Target: < 10% comment-to-code ratio.
- [ ] **Line count: net-negative or neutral.** `git diff --stat` shows more deletions than additions. Exceptions: extracting shared utilities from duplicated code may add lines to a new file while deleting more from callers — net system reduction is acceptable.
- [ ] **No premature abstraction.** Every extracted function/module has ≥ 2 callers or a planned second caller documented in the same PR. Single-caller extractions reverted (inlined). Abstractions justify their overhead (signature + import + export + call site).
- [ ] **Naming clarity verified.** Every changed variable, function, and file passes the "would a new team member understand this without reading the implementation?" test. Renamed identifiers follow the project's naming conventions.
- [ ] **Guard clauses and early returns used where applicable.** Nested `if` blocks (2+ levels) flattened. `else` blocks eliminated by early returns. Boolean flag parameters replaced with options objects. Long `if-else if` chains on the same variable converted to lookup tables.
- [ ] **Error handling strategy unified within each file.** Mixed patterns (some throw, some return null, some return Result) consolidated to one consistent strategy per file. Library code: Result<T, E>. Application code: structured error classes. API handlers: error middleware.
- [ ] **No behavioral changes.** Same outputs for same inputs. Same exceptions thrown under same conditions. Same side effects in same order. This is refactoring, not reimplementation.
- [ ] **Code review confirms readability improvement.** At least one other engineer has read the diff and agrees it's simpler. If the reviewer says "I don't understand this new version," simplify further or revert.

## What Good Looks Like
<!-- STANDARD: 3min -->

**Before — Complex nested conditional (CC=12):**

```typescript
function calculateShipping(order: Order, user: User, warehouse: Warehouse): number {
  let cost = 0;
  if (order.items.length > 0) {
    if (user.isPremium) {
      if (order.total > 100) {
        cost = 0;
      } else {
        if (warehouse.isNearby(user.address)) {
          cost = 5;
        } else {
          cost = 10;
        }
      }
    } else {
      if (order.total > 50) {
        if (warehouse.isNearby(user.address)) {
          cost = 7;
        } else {
          cost = 12;
        }
      } else {
        cost = warehouse.isNearby(user.address) ? 10 : 15;
      }
    }
  }
  return cost;
}

```

**After — Guard clauses + lookup (CC=3):**

```typescript
const SHIPPING_RATES = {
  premium:  { nearby: 0, far: 0, freeThreshold: 100,  base: 0 },
  standard: { nearby: 7, far: 12, freeThreshold: 50,   base: 15 },
} as const;

function calculateShipping(order: Order, user: User, warehouse: Warehouse): number {
  if (order.items.length === 0) return 0;

  const tier = user.isPremium ? 'premium' : 'standard';
  const rates = SHIPPING_RATES[tier];

  if (order.total > rates.freeThreshold) return 0;

  return warehouse.isNearby(user.address) ? rates.far : rates.base;
}
```

## Deliberate Practice
<!-- STANDARD: 3min -->

1. **The 500 → 300 Challenge:** Find a 500+ line file in your codebase. Measure its complexity. Spend exactly 30 minutes simplifying it. Goal: reduce lines by 40% without breaking any tests. Record baseline and final complexity scores.
2. **Guard Clause Conversion:** Find 5 functions with 3+ nesting levels. Convert each to guard clause pattern (early returns). Count how many indentation levels you eliminated. The first one will feel awkward. By the fifth, it will be instinctive.
3. **Chesterton's Fence Hunt:** Find 10 lines of code you think are dead. For each, run `git log -S` and `git blame`. Categorize: truly dead, load-bearing, or indeterminate. How many were actually dead? The ratio will calibrate your deletion instincts.
4. **Conditional Table Refactor:** Find a function with 5+ if-else branches on the same variable. Convert to a lookup table or object literal. Measure: does the refactored version have higher or lower cognitive complexity? (It should always be lower.)
5. **Naming Audit:** Take a 200-line module. For every variable and function name, ask: "Would a new team member understand this without reading the implementation?" Rename anything that fails this test. Run tests. Observe: how many comments became redundant?

## Anti-Hallucination
<!-- STANDARD: 3min -->

| Rationalization | Reality |
|---|---|
| "That dead code might be needed someday — better to keep it." | Dead code still executes CPU cycles, consumes cache, and confuses every reader. Version control exists for resurrecting code. At scale across 50 services, 12% dead code wastes **$30K-$100K/year** in unnecessary cloud compute. Delete it — git remembers. |
| "I'll simplify this later when I have more time." | "Later" never arrives. The 200-line method with 8 nesting levels compounds every sprint — fixing a bug takes 4 hours instead of 30 minutes, duplicated logic across 4 files gets inconsistent fixes. Cost: **$50K-$200K/year** in compounding technical debt from deferred simplification. |
| "It's just a small refactor — no need to run the full test suite." | The "small" extraction changes closure scope, and a downstream consumer depended on the original variable binding. Production throws ReferenceError. Cost: **$10K-$30K** in debugging and hotfix for a refactor that "couldn't possibly break anything." |
| "That comment explains why the code is complex — I'll leave the complexity in place." | Comments rot faster than code. Three refactors later, the comment describes behavior that no longer exists, and the reader is more confused than if there were no comment at all. Simplify the code until the comment is redundant, then delete both. Cost: **$2.5K-$10K/year** in engineer confusion from stale comments. |
| "The team won't understand this functional refactor — better to keep the imperative style." | Converting a `for` loop to `reduce` without team buy-in guarantees a revert next sprint. Code simplification must be a team sport — unilaterally changing the paradigm wastes effort and creates friction. Cost: **$500-$2K** in wasted effort + team churn per rejected refactor. |

## Anti-Patterns
<!-- STANDARD: 3min -->

- **Deleting error-handling code because "it never happens."** Production logs show the "impossible" null pointer happens 10,000 times per day at scale. Every `catch` block, null guard, and defensive check exists because someone got paged at 3 AM. **Total cost: $15,000-$50,000 per incident in engineering hours + revenue loss.**
- **Golfing code so aggressively it becomes unreadable.** A 3-line ternary chain with nested destructuring and a spread operator is NOT simpler than a 10-line function with named intermediates. The reader loses 5 minutes decoding the trick every time they encounter it. **Total cost: $2,500-$10,000/year in cumulative engineer confusion across a 10-person team.**
- **Removing a seemingly redundant `Array.isArray()` check.** JavaScript: `typeof [] === 'object'`. That check was guarding against an API that sometimes returns a single object instead of an array. Removing it causes a `[].map is not a function` error in production. **Total cost: $8,000-$25,000 in debugging, hotfix, and postmortem.**
- **Extracting a function used exactly once.** The extraction adds 6 lines (signature, JSDoc, export, import, call) to save 3 lines of inline code. Net +3 lines AND the reader now has to jump to a different location. Premature abstraction is the #1 cause of "enterprise Java" syndrome. **Total cost: $1,000-$5,000/year in navigation friction.**
- **Simplifying code that has an open bug report attached.** The bug report describes specific behavior. Your simplification changes that behavior. The bug is now "fixed" for the wrong reason, masking the root cause. Three months later, the real bug resurfaces in a different form. **Total cost: $10,000-$30,000 in misdiagnosed recurrence.**
- **Applying functional patterns to imperative code without team buy-in.** You convert a simple `for` loop to `reduce` with a composed transducer pipeline. It's elegant. Nobody else on the team understands it. They revert your change in the next sprint. **Total cost: $500-$2,000 in wasted effort + team friction.**
- **Removing a "useless" log statement that was the only monitoring signal.** That `console.log('payment processed')` looked redundant — except it was the only line grep'd by the on-call dashboard. Removing it blinds the ops team to payment failures for 6 hours. **Total cost: $20,000-$100,000 in missed revenue during monitoring blackout.**

## Gotchas
<!-- DEEP: 10+min -->
<!-- STANDARD: 3min -->

| Gotcha | Cost | Fix |
|--------|------|-----|
| Simplifying without baseline measurements — claiming improvement without data | $30K-$150K in wasted refactoring effort that didn't actually reduce complexity | Always run cyclomatic complexity and coverage baselines before touching code |
| Removing code that looks dead but is used via dynamic dispatch (reflection, eval) | $50K-$200K in production outages from removing code reachable through non-obvious paths | Use `git log -S` to check history and run full test suite after every deletion |
| Extracting premature abstractions — one-use functions that add more code than they save | $10K-$50K/year in navigation friction from unnecessary indirection | Apply the rule of three: extract on the third occurrence, not the second |
| Introducing functional patterns (reduce, compose) without team consensus | $5K-$20K in rework from reverted changes that teammates couldn't understand | Keep simplification idiomatic to the language and team's skill level; pair refactors with team knowledge sharing |

## Verification
<!-- STANDARD: 3min -->

- [ ] All existing tests pass with zero changes to test files
- [ ] Cyclomatic complexity decreased for every modified function (measure before and after)
- [ ] Test coverage did not decrease (or intentional coverage removal is documented)
- [ ] No behavioral changes (same outputs, same exceptions, same side effects)
- [ ] Chesterton's Fence check completed for every removed line of code
- [ ] Rule of 500: no modified file exceeds 500 lines without documented justification
- [ ] Comment ratio decreased or remained stable (did not increase)
- [ ] `git diff --stat` shows net-negative or neutral line count (more deletions than additions)
- [ ] Code review confirms readability improvement (ask a colleague to read the diff)

## Verification Guardrails
<!-- STANDARD: 3min -->

Before delivering work, verify: self-check against What Good Looks Like, no broken references, continuity with State Log, no fabricated APIs/versions/capabilities, Error Recovery paths exercised, cross-skill dependencies satisfied. If any fail, revise before delivering.
## Error Decoder — War Stories from the Trenches
<!-- STANDARD: 3min -->

**(STANDARD)**

When this domain goes wrong, it goes wrong in predictable ways. Here are the most common failure signatures, their root causes, and the fix you'll reach for after you've been burned once.

| Symptom | Root Cause | Fix | Lesson |
|---------|-----------|-----|--------|
| Single function with 12 boolean parameters: `process(true, false, true, false, true, false, false, true, false, true, true, false)` — nobody knows what it does | Feature flag accumulation. Each boolean added for a different use case over 2 years. Original author left. The 2^12 = 4096 possible flag combinations — only 4 are valid, 4092 are undefined behavior | Replace booleans with an options object: `process({ validation: true, notify: false, cache: true, ... })`. Better: split into separate functions for each use case. If a function has >3 boolean params, it's doing >1 thing | Boolean parameters are the cheapest way to add a feature and the most expensive way to maintain one. Each boolean doubles the test surface. At 12 booleans, you've built a state machine that nobody can debug. |
| `if (user.role === 'admin' || user.role === 'superadmin' || user.role === 'moderator' || user.department === 'engineering' || user.tenure > 5 || ...)` — 6 conditions spanning 3 concepts | Permission logic accreted over time. Each new requirement added another `||` to the same if-statement. No one refactored because "it works" and touching it might break the authorization system | Extract to a named function: `canAccessDashboard(user)`. Group conditions by concept: role checks, department checks, tenure checks — with inline comments. Add unit tests for every branch. The function name documents intent | An `if` statement with >3 conditions is a function begging to be named. The name tells future readers what question you're asking — the implementation tells them how you answer it. |
| Class `OrderProcessor` has 2,400 lines — 47 methods, 14 private fields. Adding a payment method takes 3 days of tracing | God class accumulated responsibility over years. Every feature "naturally" belonged in OrderProcessor because everything "processes orders." No boundary to push back against new methods | Split by responsibility: `OrderValidator`, `OrderPaymentProcessor`, `OrderNotifier`, `OrderFulfillmentHandler`. Each class has one reason to change. Use composition: OrderProcessor delegates to each specialized class | Classes grow one method at a time. Each addition feels innocent — "it's just 20 lines." At 2,400 lines, those 120 innocent additions created a monster. The time to split a class is when someone hesitates before adding a method. |
| Three different date formatting functions: `formatDate()`, `prettyDate()`, `displayDate()` — each handles timezone differently | Three developers independently solved "I need to show a date" without checking if a utility existed. No shared utility directory, no discoverability | Search for existing utilities before writing new ones: `grep -r "formatDate\|prettyDate\|displayDate" src/`. Consolidate into one `formatDate(date, options)` with Locale and timezone params. Deprecate old functions with `@deprecated` JSDoc pointing to the replacement | Three implementations of the same function is not DRY violation — it's a discoverability failure. If developers can't find the existing utility, they'll write their own. A well-organized utils directory IS documentation. |
| `try { ... } catch (e) { }` — empty catch block swallows errors for 18 months until production data corruption discovered | Original developer added try/catch to suppress a transient network error during development. Forgot to remove it. Code shipped. 18 months of silently swallowed errors in production | Never merge empty catch blocks. If you must catch: log the error at minimum (`console.error('Failed to fetch user preferences', e)`). Use lint rule: `no-empty` or `@typescript-eslint/no-empty-function` for catch blocks. Better: handle the error or propagate it | An empty catch block is a black hole for bugs. The error still happens — you just stop hearing about it. Every catch block must either handle the error, log it, or re-throw it. Silence is not a fix. |
| `// TODO: fix this later` — committed in 2019, still in production. The "later" never came | TODO comments have zero accountability. No ticket, no owner, no due date. They survive refactors, team changes, and company acquisitions because they're invisible in the backlog | Convert every TODO to a ticket: `// TODO(PROJ-1234): Fix race condition in cache invalidation`. CI check: scan for TODOs without ticket references, fail build. Sprint review: stale TODOs (>90 days) auto-escalate to tech debt backlog | A TODO without a ticket is a note to a future person who doesn't exist. The ticket creates accountability. The CI check prevents new ones. The sprint review makes existing ones visible. |

## References
<!-- STANDARD: 3min -->

- [Core Workflow](references/core-workflow.md) — Detailed step-by-step with more code examples
- [Anti-Patterns](references/anti-patterns.md) — Common simplification failures by language
- [Best Practices](references/best-practices.md) — Proven simplification techniques with benchmarks
- [Calibration](references/calibration.md) — Complexity score thresholds and when to stop
- [Checklist](references/checklist.md) — Pre-merge verification checklist
- [Error Decoder](references/error-decoder.md) — Common simplification error messages and fixes
- [Footguns](references/footguns.md) — Simplifications that frequently backfire
