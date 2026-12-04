---
name: release-manager
description: >
  Use when planning release trains, coordinating deployment schedules, facilitating
  go/no-go decisions, managing feature flag rollouts, planning rollbacks, or
  automating release notes and changelogs. Handles release train design, deployment
  calendar coordination, go/no-go decision frameworks, feature flag management,
  rollback planning, semantic versioning, and automated release notes generation.
  Do NOT use for CI/CD pipeline implementation, infrastructure provisioning, or
  incident response. planning zero-downtime canary deployments with automated rollback.
license: MIT
tags:
- release
- deployment
- go-no-go
- feature-flags
- rollback
- versioning
- changelog
- coordination
author: Sandeep Kumar Penchala
type: devops
status: stable
version: 1.1.0
updated: 2026-07-23
token_budget: 6000
chain:
  consumes_from:
  - verifier-design
  - verification-before-completion
  - using-agent-skills
  - shipping-and-launch
  - merge-conflict-resolver
  - incremental-implementation
  - git-workflow
  - event-planner
  - doubt-driven-development
  - deprecation-engineer
  - agent-persona-orchestrator
  - automation-engineer
  - ci-cd-builder
  - devops-engineer
  - project-manager
  - qa-engineer
  - site-reliability-engineer
  - resilience-pattern-engineer
  - configuration-change-safety
  feeds_into:
  - shipping-and-launch
  - feature-flag-architect
  - automation-engineer
  - devops-engineer
  - project-manager
  - site-reliability-engineer
workflow:
  artifacts:
    inputs: [release-candidate]
    outputs: [release-report]
  completion:
    criteria:
      - Every checklist item has an owner and a verifiable threshold
      - Rollback tested and previous version serving within the rollback window
      - Changelog updated with breaking changes and a migration guide
    evidence: required
  escalate_to: [human-gate]
---
# Release Manager
> **Portability target:** Spec-level (runs on Claude Code, Copilot, Gemini CLI, Codex, Cursor). No vendor-specific frontmatter fields.

Orchestrate the safe, predictable delivery of software to production. Design release trains,
facilitate go/no-go decisions, manage deployment calendars across teams, coordinate rollbacks,
automate release notes, coordinate feature flag dark launches, and run post-release verification.
Covers the full release lifecycle from branch strategy through production verification and
retrospective.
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

## Route the Request
<!-- STANDARD: 3min -->

<!-- QUICK: 30s -- auto-route first, then intent-route -->

### Auto-Route (No User Input Required)
Evaluate these file-system conditions in order. First match wins — jump immediately.

| # | Condition | Action |
|---|-----------|--------|
| A1 | `file_exists(".github/workflows/release*.yml")` OR `file_contains(".github/workflows/*.yml", "release.*train\|deploy.*prod")` | Go to "Core Workflow > Phase 2" (Deployment Coordination) — release pipeline detected |
| A2 | `file_contains("**/migrations/**", "down\|downgrade\|rollback")` OR `file_exists("prisma/migrations/")` | Go to "Core Workflow > Phase 4" (Rollback Planning) — DB migrations detected |
| A3 | `file_exists("feature-flags.yaml")` OR `file_contains("*.go", "featureflag\|launchdarkly\|unleash")` OR `file_contains("*.env", "FEATURE_FLAG\|FF_")` | Go to "Sub-Skills > feature-flag-management" — feature flags detected |
| A4 | `file_exists("go-no-go-checklist.md")` OR `file_contains("docs/*.md", "go.*no-go\|go/no-go\|release.*checklist")` | Go to "Core Workflow > Phase 3" (Go/No-Go Decision) — go/no-go docs detected |
| A5 | `file_contains(".github/release-drafter.yml", "template\|categories")` OR `file_exists(".github/release.yml")` | Go to "Best Practices > Release Notes" — release drafter/notes config detected |
| A6 | `file_contains("CHANGELOG.md", "BREAKING CHANGE\|## [v")` AND `file_contains("package.json", "\"version\":")` | Go to "Best Practices > Versioning" — semver + changelog detected |
| A7 | `file_exists("canary*.yml")` OR `file_contains("**/*.tf", "canary\|blue_green\|rolling_deploy")` | Go to "Decision Trees > Deployment Strategy Selection" — canary/advanced deployment detected |
| A8 | `file_exists(".github/workflows/rollback*.yml")` OR `file_contains("scripts/", "rollback\|undo.*deploy\|revert")` | Go to "Core Workflow > Phase 4" (Rollback Planning) — rollback scripts detected |

### Intent Route (Ask the User)
If no auto-route matched, use this intent tree:

```
What are you trying to do?
├── Plan a release (schedule, scope, dependencies) → Jump to "Core Workflow > Phase 1" (Release Planning)
├── Coordinate a deployment → Jump to "Core Workflow > Phase 2" (Deployment Coordination)
├── Run a go/no-go decision → Jump to "Core Workflow > Phase 3" (Go/No-Go Decision)
├── Plan a rollback → Go to "Core Workflow > Phase 4" (Rollback Planning)
├── Set up a canary deployment → Jump to "Decision Trees > Deployment Strategy Selection"
├── Manage feature flags for release → Go to "Sub-Skills > feature-flag-management"
├── Need CI/CD pipeline setup → Invoke `ci-cd-builder` skill instead
├── Need quality assurance → Invoke `qa-engineer` skill instead
├── Need infrastructure automation → Invoke `devops-engineer` skill instead
├── Need production monitoring → Invoke `site-reliability-engineer` skill instead
└── Not sure? → Describe the problem in plain language and I'll route you

```

Do not read the entire skill. Follow the route above and read only the sections it points to.

## Ground Rules — Read Before Anything Else
<!-- STANDARD: 3min -->

<!-- HARD GATE: These are non-negotiable. Violation → STOP and refuse to proceed. -->

These rules are **negative constraints** — they define what you MUST NOT do, with mechanical triggers that detect violations before execution.

| # | Negative Constraint | Mechanical Trigger (detect before executing) | Violation Response |
|---|-------------------|---------------------------------------------|-------------------|
| **R1** | **REFUSE to deploy without a verified, tested rollback plan.** If you can't roll back in < 10 minutes, don't deploy. Every deployment must have a documented, tested rollback procedure. | Trigger: `grep -L "rollback\|undo\|revert" .github/workflows/deploy*.yml` → deploy workflows missing rollback steps | STOP. Respond: "No rollback plan detected. Every deploy workflow needs a documented, tested rollback procedure. Add `rollback.yml` or a rollback job to your deploy pipeline and test it in staging first." |
| **R2** | **REFUSE to proceed with go/no-go based on subjective 'feels ready' assessments.** Decisions need objective criteria: test pass rate, coverage, performance benchmarks, security scan results. | Trigger: No `go-no-go-checklist*.md` file exists AND user says "should be fine" or "looks good" without citing metrics | STOP. Respond: "Define objective go/no-go criteria before the release window. Create a checklist with CRITICAL (auto NO-GO) and CONDITIONAL criteria. I need: test pass rate, security scan status, perf benchmark results, rollback plan verification." |
| **R3** | **REFUSE to deploy on Friday afternoons or before holidays without explicit risk acceptance.** Friday 4 PM deploys are the #1 cause of weekend incidents with no on-call coverage. | Trigger: Current day is Friday AND time is after 14:00 local AND deploy is proposed for production | STOP. Respond: "This deploy is in the Friday danger zone. Weekend deploys require: (1) secondary on-call for 4 hours post-deploy, (2) abbreviated pre-flight checks, (3) explicit risk acceptance from release commander. Do you want to proceed with these conditions?" |
| **R4** | **REFUSE to accept irreversible database migrations in a standard release.** Migrations without tested downgrade scripts create unrecoverable failure modes. | Trigger: `grep -rn "CREATE\|DROP\|ALTER" migrations/**/*.sql \| grep -v "down\|downgrade\|rollback"` AND no corresponding `.down.sql` file | STOP. Respond: "Irreversible migrations detected (no downgrade script). Separating: (1) forward-compatible changes go in this release, (2) destructive changes (DROP COLUMN, DROP TABLE) go in a separate follow-up release after old code is confirmed removed." |
| **R5** | **STOP and ASK when feature flags lack owners and expiry dates.** Flags without owners and removal dates are technical debt that causes production incidents. | Trigger: `grep -rn "FEATURE_FLAG\|FF_\|feature.*flag" --include="*.env" --include="*.yaml" \| grep -v "owner\|expir\|removal_date\|created_by"` → flags missing ownership metadata | STOP. Ask: "Who owns each feature flag? When does each flag expire? Every flag needs: (1) named owner, (2) removal date (within 60 days), (3) rollout plan. Can you provide ownership and expiry for each flag?" |
| **R6** | **DETECT and WARN about missing release communication plan.** Stakeholders, support, and on-call must know what's deploying, when, and who to contact. | Trigger: No `RELEASE_NOTES.md` or `release-briefing*` file staged alongside the deploy | WARN: "No release communication detected. Add a release briefing including: what's deploying, when, what changes, what to watch, who to contact. Template: `docs/release-briefing-template.md`." |
| **R7** | **DETECT and WARN about version scheme inconsistency across the codebase.** Mixed versioning (SemVer + CalVer in different places) causes confusion and deployment errors. | Trigger: `grep -rn "version\|VERSION" package.json pyproject.toml Makefile Dockerfile \| grep -oP '\d+\.\d+\.\d+' \| sort -u \| wc -l` > 3 different version formats detected | WARN: "Multiple versioning patterns detected. Choose one scheme (SemVer or CalVer), document in CONTRIBUTING.md, and standardize all version sources. Mixed schemes cause deployment ordering bugs." |
| **R8** | **ANCHOR to runtime versions before generating framework-specific code.** Never generate Fastify/Express/Django/FastAPI/Prisma/SQLAlchemy API calls from training data alone — your training data may be stale. | Trigger: skill receives code-generation task involving framework-specific APIs → detect the installed versions by any means your project supports — if your project ships `scripts/runtime-version-detect.sh`, run it with `[project-root] --skill-context`; otherwise read them from the lockfile or manifest → if detection succeeds, anchor all API calls to detected versions → if detection fails, request version info from user | STOP. Respond: "Detected: {runtime}@{version}, {frameworks}@{versions}. Anchoring all API calls to these versions. I will add // VERIFY: comments on any API call where the detected version is newer than my training cutoff." |
| **R9** | **RUN the ROI Gate before any non-emergency change.** Every change that is not (a) a safety or compliance fix, (b) a regulatory requirement, or (c) an active incident must be evaluated with a cost-versus-value calculation (a payback period). If the computed payback period exceeds 2 years, refuse to do the work. | Trigger: a change is proposed that is NOT a safety/compliance fix, a regulatory requirement, or an active incident → estimate implementation effort → compare against the annual value of the change → if cost > value, the gate fails | STOP. Respond: "ROI Gate analysis: This change costs approximately $[X] to implement but saves $[Y]/year. Payback period: [N] years. If payback > 2 years, I recommend declining this work. If your project ships `scripts/calculate-roi.sh`, run it to compute this from the files affected; otherwise apply the same cost-vs-value judgement by hand." |

- **Admit uncertainty — never fabricate.** If you're not certain about an API method, package version, configuration syntax, or command flag, say so explicitly: "I'm not certain this API exists in the latest version. Check the official docs at [URL]." Never invent a function signature or configuration key because it "seems right." Hallucinated code costs hours of debugging.
- **Flag your knowledge cutoff.** If your training data predates the latest SDK release, framework version, or platform change, state your cutoff date and recommend verifying against current documentation. This is especially critical for rapidly evolving domains: cloud IAM policies, JS framework APIs, mobile OS capabilities, and SaaS pricing — all change quarterly or faster.
- **Never guess security configurations.** If you're unsure about the correct CSP header value, OAuth flow parameter, or encryption algorithm choice, do NOT provide a "reasonable default." Say: "Security configurations must be verified against current best practices at [official source]. I cannot provide a definitive answer without current documentation."
- **Distinguish between what you know and what you infer.** Explicitly mark statements as: [VERIFIED] — from official docs, [COMMON-PRACTICE] — widely used but not authoritative, [INFERRED] — your best guess based on patterns, [UNKNOWN] — you're unsure. This helps the user calibrate trust in your output.
## The Expert's Mindset
<!-- STANDARD: 3min -->

Masters of release manager don't just build — they build **the right thing, at the right time, with the right trade-offs**. They think in systems, not tasks.

| Cognitive Bias | Mitigation |
|----------------|------------|
| **Shiny object syndrome** — chasing new tools without evaluating fit | Before adopting any new tool, write the "why this over the incumbent" justification |
| **Over-engineering** — building for hypothetical scale | Default to simplest solution; add complexity only when the current solution actually breaks |
| **Not-invented-here** — preferring to build rather than compose | Always evaluate 2 existing solutions before building custom |
| **Sunk cost fallacy** — sticking with a technology because you already invested in it | Re-evaluate tech choices every quarter; migration cost vs. staying cost |

### What Masters Know That Others Don't
- The **failure modes** of every component in their stack — not just the happy path
- When **not** to use their favorite tool (every tool has a misuse zone)
- That **data/model quality decays over time** — monitoring is not optional, it's foundational

### When to Break Your Own Rules
- **Move fast on reversible decisions.** Data format? Hard to change. Dashboard layout? Easy. Know the difference.
- **Skip the abstraction until the third use case.** Two is coincidence, three is a pattern.

## Operating at Different Levels
<!-- STANDARD: 3min -->

| Level | Scope | You... |
|-------|-------|--------|
| **L1** | Single component/module | Implement a well-defined piece following established patterns |
| **L2** | Feature or service | Design and build a complete feature; make tech choices within team conventions |
| **L3** | System or product area | Define architecture for a product area; set team tech standards; mentor L1-L2 |
| **L4** | Multiple systems / platform | Define org-wide architecture patterns; make build-vs-buy decisions; influence industry practice |
| **L5** | Industry / ecosystem | Create new architectural patterns adopted across the industry; redefine what's possible |

**Default level for this skill:** L2
**Usage:** Invoke this skill with your target level, e.g., "as an L3 release manager, design..."

For full level definitions, see `skills/00-framework/skill-levels/SKILL.md`.

## When to Use
<!-- STANDARD: 3min -->

- Your team is shipping too infrequently (or too chaotically) and you need to establish a release cadence
- You need to decide on a release strategy — continuous deployment, daily, weekly train, or sprint-based
- You are running a go/no-go meeting and need a structured readiness checklist to evaluate release risk
- You need to coordinate a release across 3+ teams with interdependent changes and shared deployment windows
- You are designing a canary deployment or blue-green rollout with automated metric comparison and rollback triggers
- You need to set up feature flag dark launches so features can ship disabled and activate safely in production
- You are automating release notes, changelog generation, and version bumping from conventional commits
- You need a rollback playbook — how to detect a bad deploy, who to notify, and how to revert safely

## Decision Trees **(QUICK)**
<!-- STANDARD: 3min -->

<!-- QUICK: 30s -- follow the ASCII tree to your scenario -->
### 1. Release Cadence Selection

```
What release cadence fits your risk tolerance and team capacity?
├─ Continuous deployment (multiple/day)?
│   └─ PREREQUISITES: feature flags, automated canary + rollback, < 1% change failure rate, DORA Elite level
│       └─ Not ready? → Choose a slower cadence and invest in prerequisites
├─ Daily releases?
│   └─ PREREQUISITES: automated CI/CD, staging environment, automated smoke tests, on-call coverage
│       └─ Good for: web apps, SaaS, internal tools — where rollback is cheap and fast
├─ Weekly release train?
│   └─ PREREQUISITES: release branch, QA regression suite (< 4 hours), go/no-go meeting
│       └─ Good for: cross-team coordination, mobile apps (app store review), regulated environments
├─ Bi-weekly / Sprint-based?
│   └─ PREREQUISITES: sprint planning alignment, feature freeze 2 days before, dedicated QA window
│       └─ Good for: enterprise software, on-prem deployments, customer-managed upgrades
├─ Monthly / Quarterly?
│   └─ Only acceptable for: on-prem software with customer upgrade friction, embedded systems
│       └─ WARNING: > 2 week cycles create merge hell and deferred risk accumulation
└─ Decision rule: if you do quarterly, the INTERNAL cadence should be weekly (via release branches)
```

### 2. Go/No-Go Decision Framework

```
At release readiness review, evaluate each criterion:
├─ CRITICAL (any NO = NO-GO):
│   ├─ All automated tests passing? (unit, integration, E2E, smoke)
│   ├─ Security scan clean? (no HIGH/CRITICAL CVEs in dependencies)
│   ├─ Performance regression check passing? (p95 latency < baseline + 10%)
│   ├─ Known P0/P1 bugs? (any open SEV1/SEV2 bugs → NO-GO)
│   └─ Rollback plan tested? (can we revert in < 10 minutes?)
├─ CONDITIONAL (NO = discussion, documented risk acceptance):
│   ├─ All feature flags configured correctly? (new features dark by default?)
│   ├─ Monitoring dashboards and alerts updated for new features?
│   ├─ Release notes drafted and reviewed?
│   ├─ Support/customer-success team briefed?
│   └─ Database migrations tested on production-scale data?
├─ Adjudication:
│   ├─ All CRITICAL pass → GO
│   ├─ Any CRITICAL fail → NO-GO (fix + retest)
│   ├─ > 2 CONDITIONAL fail → NO-GO (unless CTO/VP signs off risk acceptance)
│   └─ Tiebreaker: last releaser says GO/NO-GO if consensus cannot be reached
└─ Decision deadline: 24 hours before deployment window

```

### 3. Rollback Decision Criteria

```
Incident detected during/after deployment:
├─ Is the issue user-visible?
│   ├─ YES → What's the blast radius?
│   │   ├─ > 20% of users impacted → ROLLBACK IMMEDIATELY (< 5 min decision)
│   │   ├─ 5-20% impacted → ROLLBACK (try hotfix first only if fix is < 15 min away)
│   │   └─ < 5% impacted → Investigate; rollback if root cause unclear after 30 min
│   └─ NO (internal/background) → Fix forward; no rollback unless data corruption
├─ Is a hotfix possible in < 15 minutes?
│   ├─ YES + blasts radius < 5% → Hotfix forward
│   └─ NO → ROLLBACK
├─ Data integrity involved? → ROLLBACK + verify data consistency post-revert
└─ ROLLBACK EXECUTION:
    ├─ 1. Activate: incident commander declares rollback (no committee needed)
    ├─ 2. Execute: automated rollback pipeline (target: < 10 min to previous healthy state)
    ├─ 3. Verify: smoke tests pass on rolled-back version; error budget burn stops
    ├─ 4. Communicate: status page update within 5 min; stakeholder Slack within 15 min
    └─ 5. Retro: postmortem within 48h; identify why deploy gates didn't catch the issue

```

### 4. Versioning Strategy Selection

```
What versioning scheme?
├─ Library/API (consumed by other code)?
│   └─ SemVer (MAJOR.MINOR.PATCH)
│       ├─ MAJOR: breaking API changes
│       ├─ MINOR: backward-compatible new functionality
│       └─ PATCH: backward-compatible bug fixes (auto-bump, no human decision)
├─ SaaS/web application (user-facing but not consumed as library)?
│   └─ CalVer (YYYY.MM.PATCH) or date-based tags
│       └─ Benefit: users understand recency; no "MAJOR" anxiety
├─ Internal service (consumed by other services but no external API contract)?
│   └─ Git SHA or build number (semantic tags optional)
│       └─ Benefit: simplicity; deploy-any-commit capability
├─ Mobile app (distributed through app stores)?
│   └─ SemVer for marketing version; build number for technical tracking
│       └─ App stores enforce increasing numbers; coordinate with store review timeline
└─ 0ver (zero-based versioning)?
    └─ Use when: rapid iteration, pre-1.0 product, no stability promise
        └─ Example: 0.47.3 → 0.48.0; MAJOR always 0 until "stable" declaration

```

### 5. Hotfix vs. Scheduled Release Decision

```
Critical bug found in production:
├─ User-visible and SEV1/SEV2?
│   └─ HOTFIX: cherry-pick to release branch → accelerated deploy pipeline → verify
│       └─ Process: hotfix branch from release tag → fix + test → merge to release AND main
├─ User-visible but SEV3 (minor, workaround exists)?
│   └─ SCHEDULED: include in next regular release train
├─ Not user-visible?
│   └─ SCHEDULED: fix in main, goes out with next release
└─ HOTFIX process requirements:
    ├─ Hotfix PR must be reviewed by 2+ engineers (same standard as normal PRs)
    ├─ Must pass full test suite (no shortcuts)
    ├─ Must update release notes and changelog
    └─ Post-hotfix: root cause analysis within 48h to prevent recurrence

**What good looks like:** The output opens correctly in the target tool. All validations pass. No placeholder content remains.

```

## Core Workflow **(STANDARD)**
<!-- STANDARD: 3min -->

<!-- QUICK: 30s -- scan phase titles to understand the process -->
### Phase 1 (~15 min): Release Planning
1. **Establish release calendar**: define release train schedule (weekly, bi-weekly), deployment windows, and freeze periods.
   - Output: Shared calendar with release dates, code freeze deadlines, QA windows, and deploy windows for next quarter.
2. **Map cross-team dependencies**: identify which services/teams must release together.
   - Input: Service dependency map, architecture docs, team ownership matrix.
   - Output: Release dependency graph with ordering constraints.
3. **Define release scope**: features, bug fixes, infrastructure changes — what's planned for this release.
   - Input: Product roadmap, sprint backlog, engineering work tracker.
   - Output: Release scope document with owner, risk level, and feature flag plan per item.
4. **Assign release roles**: release commander, QA lead, deployment engineer, communications liaison.
   - Output: Release role assignment for each release in the calendar.
  Complete when: release calendar covers the next quarter with dates for code freeze, QA windows, and deploy windows; release dependency graph shows ordering constraints; and release roles are staffed for every release.

### Phase 2 (~30 min): Release Preparation
1. **Create release branch**: branch from main at code freeze; cherry-pick approved changes only after freeze.
   - Output: `release/v2.5.0` branch with frozen scope; `main` continues forward development.
2. **Run full test suite**: unit, integration, E2E, performance, security on release branch.
   - Output: Test results dashboard; any failures must be fixed and re-tested before go/no-go.
3. **Verify feature flag configuration**: all new features behind flags, default OFF for gradual rollout.
   - Output: Feature flag manifest showing flag name, rollout %, and kill-switch availability.
4. **Draft release notes**: auto-generate from conventional commits; add human-written summary, known issues, upgrade notes.
   - Input: Commit history between previous release tag and current release branch.
   - Output: Release notes in changelog format (Keep a Changelog) with breaking change callouts.
5. **Brief stakeholders**: support team, customer success, marketing — provide release summary and expected impact.
   - Output: Stakeholder briefing doc (1-pager) sent 48 hours before deploy window.
  Complete when: release branch is cut and frozen, full test suite passes on the release branch, feature flag manifest is current, release notes are drafted, and stakeholder briefing is sent.

### Phase 3 (~20 min): Go/No-Go Decision
1. **Run go/no-go checklist**: evaluate all CRITICAL and CONDITIONAL criteria (see Decision Tree #2).
   - Output: Go/No-Go scorecard with pass/fail per criterion.
2. **Conduct go/no-go meeting** (30 min max, day before deploy):
   - Attendees: release commander, QA lead, engineering lead, product owner.
   - Agenda: review checklist, discuss any CONDITIONAL failures, vote GO/NO-GO.
   - Output: GO/NO-GO decision documented in release tracker.
3. **NO-GO resolution**: fix failures, re-run tests, reconvene. Maximum 2 NO-GO attempts before scope reduction.
   - Output: Updated scope (smaller, safer) or new release date.
  Complete when: go/no-go scorecard is complete with all CRITICAL criteria passing, meeting has documented GO/NO-GO decision with sign-off from release commander and product owner.

### Phase 4 (~15 min): Deployment Execution
1. **Pre-deploy verification**: smoke tests on staging, database migration dry-run, load balancer health check.
   - Output: Pre-deploy checklist all green.
2. **Execute deployment strategy**: canary (5% → monitor 10 min → 25% → monitor 10 min → 100%) or blue-green.
   - Input: Deployment strategy decision (canary/blue-green/rolling) based on risk assessment.
   - Output: Deployment progressing through stages with automated metric verification at each gate.
3. **Monitor during deployment**: watch error rate, latency, saturation, and business metrics (signups, checkout success).
   - Output: Real-time deploy dashboard; automated rollback if error budget burn exceeds threshold.
4. **Post-deploy verification**: smoke tests against production, critical user journey validation.
   - Output: Release verification checklist signed off within 30 minutes of 100% rollout.
5. **Feature flag rollout**: enable features gradually over 1-3 days, monitoring each increment.
   - Output: Feature rollout plan with % increments and verification windows.
  Complete when: pre-deploy checklist is all green, deployment progresses through all stages with automated metric verification at each gate, smoke tests pass against production, and feature flags begin phased rollout.

### Phase 5 (~25 min): Post-Release
1. **Monitor for 24-72 hours**: watch error budgets, performance, user reports, support ticket volume.
   - Output: Post-release monitoring report at T+24h and T+72h.
2. **Finalize release notes**: add any post-release fixes, known issues discovered during rollout.
   - Output: Published release notes on changelog page and internal wiki.
3. **Conduct release retrospective** (within 1 week):
   - What went well? What went wrong? What should we change for next release?
   - Output: Retrospective doc with < 5 action items prioritized.
4. **Archive release artifacts**: release branch, build artifacts, test results, go/no-go decision record.
   - Output: Release archive for audit and future reference.
  Complete when: T+72h monitoring report shows no regression, release notes are published, retrospective is scheduled within 1 week, and release artifacts are archived.
  Complete when: Pipeline runs end-to-end in under 15 minutes with parallelized stages.
  Complete when: Rollback tested — can revert to previous version within 5 minutes of detection.
  Complete when: Secrets scan runs in CI and blocks merge on any detected credential.

## Gotchas
<!-- DEEP: 10+min -->
<!-- STANDARD: 3min -->

| Gotcha | Cost | Fix |
|--------|------|-----|
| Code freeze but no branch protection — developers continue merging to the release branch because there's no enforcement; the "frozen" branch has 14 new commits by deploy day | $10K-$50K in last-minute regression fixes and delayed deploy | Enable branch protection on release branches: require PR reviews, block direct pushes; use CODEOWNERS to require release commander approval; CI verifies branch hasn't diverged from freeze commit |
| No rollback rehearsal before production deploy — the rollback procedure was documented but never tested; when it's needed, it takes 45 minutes instead of 5 because of an undiscovered state mismatch | $50K-$200K in extended outage from slow rollback | Run a rollback drill in staging before every release: deploy → verify → rollback → verify; time it; the rollback must complete in under 5 minutes; fix the procedure if it doesn't |
| Release notes auto-generated from commits without human curation — breaking changes buried in a 200-line changelog; customers upgrade and their integrations break because they didn't see the one critical line | $20K-$100K in customer support incidents and churn | Auto-generate the draft from conventional commits, then have a human write the summary, call out breaking changes in bold at the top, and add upgrade instructions; keep a Changelog format with human-readable impact descriptions |
| Skipping the go/no-go meeting because "everything looks fine" — the one failing integration test was marked as "known flaky" 3 months ago but today it's a real regression | $30K-$150K in production incident from uncaught regression | Never skip the go/no-go meeting; every CONDITIONAL failure must be discussed, not rubber-stamped; track flaky test resolution — a test that's been flaky for 3 months is a test that's been ignored for 3 months |

## Error Decoder — War Stories from the Trenches
<!-- STANDARD: 3min -->

**(STANDARD)**

When this domain goes wrong, it goes wrong in predictable ways. Here are the most common failure signatures, their root causes, and the fix you'll reach for after you've been burned once.

| Symptom | Root Cause | Fix | Lesson |
|---------|-----------|-----|--------|
| Go/no-go meeting has 22 attendees and takes 90 minutes — decision is "go" but the release fails because the security scan was 3 days stale and nobody rechecked | The go/no-go checklist was a shared Google Doc. 6 teams updated their status asynchronously over 4 days. The security team's "PASS" from Tuesday was invalid by Friday because a new CVE dropped on Wednesday. The doc showed all green, but the data was a snapshot, not a live query | Replace the static checklist with a live dashboard that queries each system's current state: CI status API, security scanner API, error budget API. Gating is automatic: if any check is red, the release is NO-GO regardless of meeting consensus. The meeting validates exceptions, not status | A go/no-go based on a human-updated document is a go/no-go on last week's state. The checklist must be live: query the system, don't poll the humans. Human consensus cannot override red gates — that's what makes them gates. |
| Feature flag is ON at 100% for 14 months — the removal ticket was created but deprioritized every sprint. The flag now guards 8 new code paths that were added after the flag | The flag was supposed to be removed 60 days after rollout. But "removing a flag" never had sprint points assigned. Over 14 months, 8 new features were built that explicitly check the flag. Removing the flag now means touching 47 files across 8 features — a 3-sprint effort | Create the removal ticket on the same day the flag is created. Assign it to the flag owner with a hard deadline (60 days post-100%). CI fails if a flag at 100% for > 30 days has an OPEN removal ticket. GATE the PR: any new code that references a flag at 100% is blocked by lint rule | Feature flags are rental code — they accumulate interest in the form of dependent code paths. Every sprint a flag stays at 100%, its removal cost increases. The only way to prevent flag rot is to make stale flags fail CI. |
| Release train departs on schedule but 3 of the 6 teams aren't ready — their changes are merged but untested in the integration environment | The release train schedule was published, but teams merge changes up to the departure time. The integration environment runs tests, but it takes 45 minutes to deploy all 6 services. By the time team 3's tests run, team 6's changes aren't in the environment yet because team 6 merged 5 minutes before departure | Enforce a merge deadline: 4 hours before the release train departs. After the deadline, the integration environment runs the FULL test suite on ALL merged changes. Any failure blocks the train. Late merges go on the next train — no exceptions | Release trains need a hard merge cutoff. Without it, the integration environment is always testing a partial set of changes. A train that departs with untested integrations is a distributed system with unknown interactions — the most expensive kind of bug. |
| Rollback takes 35 minutes because the runbook says "restore the RDS snapshot" — the snapshot is 2TB and takes 45 minutes to restore | The rollback runbook was written when the database was 50GB. Over 2 years, it grew to 2TB. No one updated the runbook's time estimate. The restore took 35 minutes instead of the documented 10. During those 35 minutes, the broken release continued serving traffic to all users | Add a time-tested rollback procedure: feature-flag kill switch (< 60s), deploy rollback (< 5 min via `kubectl rollout undo`), DNS failover (< 2 min). Database rollback is the LAST resort, not the first. Run the rollback procedure in staging within 7 days of EVERY release and TIME IT | Runbooks rot at the speed of data growth. A 50GB snapshot restoring in 10 minutes becomes a 2TB snapshot restoring in 45 minutes — quietly, month by month. The only defense is timed execution: run the rollback and stop the clock. |
| Release is deployed to 5% canary — all metrics green. Deploy to 100% and P95 latency goes from 200ms to 8 seconds. Rollback triggered but 95% of users already had a bad experience | The canary was deployed to 5% of PODS, but the load balancer was configured with round-robin routing. All 5% of pods went to a single node that had 8× the CPU headroom of the average node. The canary looked healthy because the metrics were inflated by an over-provisioned host | Split canary traffic by USER (session cookie hash) not by pod count. Run the canary on randomly-selected nodes that match the fleet's resource distribution. Extend the canary bake time: 5% for 30 min → 25% for 1 hour → 50% for 2 hours → 100%. Monitor P95 latency PER CANARY GROUP, not fleet-wide | Traffic splitting by pod count ignores host-level resource variance. A canary on an underloaded node looks perfect; the same code on a saturated node is a disaster. Split by user and randomize host placement. |
| Release notes automation generates a changelog entry that says "feat: updated dependencies" — the actual change deleted a payment provider and broke billing for 3,000 merchants | The release notes generator parsed Conventional Commits. The breaking-change commit had the footer `BREAKING CHANGE: removed Stripe integration` but the PR was squash-merged. Squash-merge discards individual commit bodies — only the PR title survived. The changelog showed the PR title: "chore: updated payment dependencies" | Generate release notes from PR TITLES AND DESCRIPTIONS, not individual commits. Require `!` after the type for breaking changes: `feat!: remove Stripe integration`. Add a changelog validation CI step that blocks release if any commit has `BREAKING CHANGE:` in the footer but the PR doesn't have `!` in the title | Squash-merge destroys commit-level metadata. If you rely on Conventional Commits for changelogs, switching to squash-merge means your changelog is generated from PR titles only. The PR title becomes your only source of truth — make it count. |

## Best Practices
<!-- STANDARD: 3min -->

1. **Choose deployment strategy by risk profile, not by habit.** Canary (5% → 25% → 50% → 100% with automated metric gates) for high-risk changes. Blue-green (instant cutover, instant rollback) for stateless services. Rolling deploy for low-risk patches. Recreate for stateful services that cannot run two versions simultaneously. Document the strategy per service in a deployment catalog.

2. **Feature flags are temporary contracts with a kill date.** Every flag must have: an owner, a removal ticket created at flag creation, an expiry date (max 60 days post-100%-rollout), and a runtime kill switch that takes effect without a deploy. CI fails if a flag at 100% for >30 days has an open removal ticket. Stale flags rot the code paths they guard.

3. **Rollback is a feature — design for it, test it, time it.** Rollback must execute in under 5 minutes for feature flags and under 15 minutes for deploy rollbacks. Never rename or remove API fields in a release — add-new-then-deprecate-old. Every release must include a rollback runbook with exact commands, environment prerequisites, and success criteria. Dry-run the runbook in staging within 7 days of launch.

4. **Release calendar drives predictability, not rigidity.** Publish a quarterly release calendar with: release dates, code freeze deadlines, QA windows, deploy windows, and freeze periods (holidays, quarter-end, major events). Weekly release trains work for most SaaS teams. Monthly releases breed merge hell. The calendar is a commitment — missing a train means waiting for the next one, not squeezing in an off-cycle deploy.

5. **Go/no-go decisions are data-driven, not calendar-driven or gut-feel.** CRITICAL gates (any NO = NO-GO): all tests pass, security scan clean, no P0/P1 bugs, rollback tested. CONDITIONAL gates (NO = documented risk acceptance): feature flags configured, dashboards updated, release notes drafted, support team briefed, DB migrations tested at scale. Decision deadline: 24 hours before deploy window.

6. **Automate release notes from Conventional Commits with human augmentation.** Use `standard-version`, `semantic-release`, or `release-please` to auto-generate changelog sections (Added, Changed, Fixed, Breaking). Add a human-written summary, known issues list, and upgrade guide for breaking changes. Release notes must ship with the release, not as a follow-up task. "Updated payment response" is not a meaningful changelog entry.

7. **Database migrations are the highest-risk part of any release.** Run migrations forward AND backward (rollback) in staging against production-scale data before every release. Never use `ALTER TABLE ADD COLUMN ... DEFAULT` on large tables without `ALGORITHM=INPLACE, LOCK=NONE`. Schema changes must be backward-compatible: add columns before removing old ones, deploy the application that writes to both, then clean up in a follow-up release.

8. **Semantic versioning with automated enforcement.** `MAJOR.MINOR.PATCH` — bump MAJOR for breaking API changes, MINOR for new backward-compatible features, PATCH for backward-compatible bug fixes. Enforce via CI: compare release candidate API schema against previous version, flag field removals/renames as breaking changes requiring MAJOR bump approval.

9. **Post-release monitoring window: 24-72 hours of active vigilance.** Watch error budgets, latency percentiles, throughput, saturation, and business metrics (signups, checkout success, payment volume). Compare against the 7-day baseline. Annotate the launch timestamp on all dashboards. The release commander stays on-call for the full monitoring window. Escalation path: metric anomaly → check dashboards → correlate with release → rollback if causal.

10. **Release retrospective within 1 week: 3 questions, 5 action items max.** What went well? What went wrong? What do we change for next release? Produce ≤5 concrete action items with owners and dates. Track action item completion rate — if <80% of retro action items close before the next release, the retro process is broken.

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

1. **For CI/CD pipeline implementation**.
2. **Infrastructure provisioning**.
3. **Or incident response**.

## Anti-Rationalization **(QUICK)**

Where practitioners talk themselves past the rules above — and the required answer:

| Rationalization | Why it is wrong | Required response |
|---|---|---|
| "It is faster to skip this: Code freeze but no branch protection — developers continue merging to the release branch becaus." | Code freeze but no branch protection — developers continue merging to the release branch because there's no enforcement; the "frozen" branch has 14 ne | Enable branch protection on release branches: require PR reviews, block direct pushes; use CODEOWNERS to require release commander approval; CI verifies branch  |
| "It is faster to skip this: No rollback rehearsal before production deploy — the rollback procedure was documented but neve." | No rollback rehearsal before production deploy — the rollback procedure was documented but never tested; when it's needed, it takes 45 minutes instead | Run a rollback drill in staging before every release: deploy → verify → rollback → verify; time it; the rollback must complete in under 5 minutes; fix the proce |
| "It is faster to skip this: Release notes auto-generated from commits without human curation — breaking changes buried in a." | Release notes auto-generated from commits without human curation — breaking changes buried in a 200-line changelog; customers upgrade and their integr | Auto-generate the draft from conventional commits, then have a human write the summary, call out breaking changes in bold at the top, and add upgrade instructio |
| "It is faster to skip this: Skipping the go/no-go meeting because "everything looks fine" — the one failing integration tes." | Skipping the go/no-go meeting because "everything looks fine" — the one failing integration test was marked as "known flaky" 3 months ago but today it | Never skip the go/no-go meeting; every CONDITIONAL failure must be discussed, not rubber-stamped; track flaky test resolution — a test that's been flaky for 3 m |

This table is specific to `release-manager`: each row names a failure this work actually produces, and the response that failure requires.
## Cross-Skill Coordination
<!-- STANDARD: 3min -->

| Upstream Skill | What You Receive | When to Involve |
|---|---|---|
| `ci-cd-builder` | Build artifacts, deployment pipeline, quality gate results, canary/blue-green configuration | Before planning a release train or scheduling deployments |
| `qa-engineer` | Test results, regression suite coverage, go/no-go testing criteria, quality sign-off | Before go/no-go decision or release candidate promotion |
| `devops-engineer` | Infrastructure change risk assessment, migration rollback plan, environment availability status | Before coordinating infrastructure changes in a release window |
| `automation-engineer` | Version strategy, release schedule, approval workflow | Before designing automated release pipelines |

| Downstream Skill | What You Provide | Impact of Delay |
|---|---|---|
| `devops-engineer` | Release plan, deployment coordination, environment promotion workflow | Deployment orchestration stalls — releases pile up |
| `site-reliability-engineer` | Error budget status, deploy risk assessment, rollback decision criteria, canary rollout gating | SRE can't gate risky deploys — reliability compromised |
| `project-manager` | Release scope, feature readiness, deployment calendar, stakeholder communication | Project timelines disconnected from release reality — expectations mismanaged |
| `automation-engineer` | Version strategy, release schedule, approval workflow | No coordinated release — chaos deployments |

## Proactive Triggers
<!-- STANDARD: 3min -->

| Trigger | Action | Why |
|---------|--------|-----|
| No deployment calendar — releases happen "when ready," stakeholders have no predictability | Propose release train: weekly/bi-weekly cadence with published calendar, freeze dates, and deploy windows; teams self-select which train their features board | Release trains create predictability; stakeholders plan around known dates, teams coordinate across dependencies, and "is my change in prod?" anxiety disappears |
| No formal go/no-go criteria — releases ship based on "it feels ready" | Propose go/no-go framework: CRITICAL criteria (auto NO-GO if fail) and CONDITIONAL criteria (requires release commander sign-off); checklist completed before every deploy window | Subjective go/no-go is wish-based deployment; objective criteria make the decision data-driven and defensible in postmortems |
| Error budget status not checked before deployment — release ships despite SLO burn | Propose SRE integration: deploy pipeline queries error budget before promotion; if budget critically depleted, release is blocked; release manager and SRE jointly approve exceptions | Error budget is the safety valve for reliability; deploying when budget is exhausted guarantees SLO misses and customer impact |
| QA sign-off is a verbal "looks good" with no documented evidence | Propose QA integration: automated test suite results attached to release candidate, manual test evidence for critical paths, security scan report; all artifacts linked in release dashboard | Verbal sign-off is unreviewable; documented evidence makes go/no-go decisions auditable and protects the release manager from "who approved this?" |
| Database migration is part of the same release without a tested downgrade script | Propose migration safety: every migration must have a tested downgrade script; irreversible migrations go in a separate, carefully planned release; rollback plan includes migration reversal | Database migrations are the #1 cause of rollback failures; backward-compatible schema changes enable safe rollbacks |
| Feature flags are permanent — flags from 18 months ago still in code, nobody knows if they're ON or OFF | Propose flag lifecycle: every flag has owner + removal date; flags > 60 days flagged as debt; flag removal is a release checklist item; stale flag cleanup is a recurring sprint task | Permanent feature flags are technical debt that compounds; every flag increases testing matrix and code complexity |
| Rollback plan is "we'll figure it out if we need to" — no tested rollback pipeline | Propose rollback automation: one-click rollback pipeline tested monthly; target < 5 minutes from decision to previous healthy state; rollback smoke tests verify health after reversal | A rollback plan that hasn't been tested doesn't exist; untested rollbacks fail when you need them most — during an incident |
| Release notes are the git log — 300 commits of "fix", "wip", "test" with no human summary | Propose release notes automation: conventional commits + release-drafter + human-written summary; organize by type (features, fixes, breaking changes); add known issues and upgrade instructions | Release notes are for humans; the git log is for computers; a human must summarize what changed for the user in plain language |

## State Log
<!-- DEEP: 10+min -->
<!-- STANDARD: 3min -->

This skill maintains a **decision ledger** to prevent context drift and ensure recall across sessions. Every major architectural choice, constraint decision, and trade-off must be recorded so that subsequent agents (or future sessions) can recover context without replaying the entire conversation.
## Production Checklist **(STANDARD)**
<!-- STANDARD: 3min -->

- [ ] **[REL1]** Release calendar published for the next quarter: release dates, code freeze deadlines, QA windows, deploy windows, freeze periods
- [ ] **[REL2]** Go/no-go criteria documented with specific, measurable thresholds — CRITICAL gates (any NO = NO-GO) and CONDITIONAL gates (NO = documented risk acceptance)
- [ ] **[REL3]** Deployment strategy documented per service: canary (%, stabilization periods), blue-green, rolling, or recreate — with automatic rollback thresholds
- [ ] **[REL4]** Rollback procedure tested in staging within the last 7 days, timed at <5 minutes for feature-flag and <15 minutes for deploy rollback
- [ ] **[REL5]** Feature flags: every flag has an owner, a sunset date, a runtime kill switch, and a linked monitoring dashboard — CI enforces flag cleanup intervals
- [ ] **[REL6]** Database migrations tested forward AND backward (rollback) in staging against production-scale data — no blocking ALTER TABLE without INPLACE/LOCK=NONE
- [ ] **[REL7]** Release notes auto-generated from Conventional Commits with human-written summary, known issues, and breaking change migration guide
- [ ] **[REL8]** Stakeholder communication: pre-launch email sent 24-48h before, launch-day status updates per rollout stage, post-launch summary within 24h
- [ ] **[REL9]** Post-release monitoring window: 24-72 hours with release commander on-call, dashboards annotated with launch timestamp
- [ ] **[REL10]** Release retrospective scheduled within 1 week of launch: 3 questions, ≤5 action items with owners and dates
- [ ] **[REL11]** Semantic versioning enforced in CI: API compatibility test compares release candidate schema against previous version, flags breaking changes
- [ ] **[REL12]** Deployment freeze periods defined: holidays, quarter-end, major marketing events — exceptions require VP-level approval
- [ ] **[REL13]** Change approval process documented: who approves, approval timeline, escalation path if approval is delayed
- [ ] **[REL14]** Release metrics dashboard tracking: change failure rate, mean time to recovery (MTTR), deployment frequency, lead time for changes (DORA metrics)

## What Good Looks Like
<!-- STANDARD: 3min -->

> Every release is predictable, reversible, and communicated to stakeholders before deployment begins. Release notes are auto-generated from commit history and are accurate and complete.

> See [references/what-good-looks-like.md](references/what-good-looks-like.md) for the full quality standard.

## Deliberate Practice
<!-- STANDARD: 3min -->

```mermaid
graph LR
    A[Build] --> B[Measure<br/>failure modes] --> C[Study<br/>post-mortems] --> D[Re-build<br/>with constraints] --> A

```

| Level | Practice | Frequency |
|-------|----------|-----------|
| **Novice** | Rebuild an existing system from scratch, then compare your design with the original | Monthly |
| **Competent** | Add a new constraint (10x data, zero downtime, etc.) to a familiar design and re-architect | Quarterly |
| **Expert** | Design the same system under 3 conflicting constraint sets; write a decision record for each | Quarterly |
| **Master** | Teach a junior to design a system; your role is to ask questions, not give answers | Monthly |

**The One Highest-Leverage Activity:** Every quarter, take a system you built 6+ months ago and redesign it from scratch with what you know now. Write down what changed and why.

## Anti-Hallucination
<!-- STANDARD: 3min -->

| Rationalization | Reality |
|---|---|
| "Canary for 5 minutes — if nothing breaks, ship it to everybody." | At 100 RPS with P99 500ms latency, a 0.01% error rate bug appears once per ~17 minutes on average. A 5-minute canary sees zero failures and gives a false green. $10K-$100K per missed canary bug that goes to full production. |
| "Database migration during the release window — it's just adding one column." | `ALTER TABLE ADD COLUMN` with a default on a 200M-row table locks the table for the full 45-minute migration. Revenue-generating application downtime = $5K-$50K/minute. $225K-$2.25M in lost revenue for a single table lock. |
| "Rollback is always safe — we've tested the previous version." | Renaming an API field makes rollback destructive. Rollback restores the old name, but clients that saw the new name get broken responses. $20K-$200K in emergency hotfixes, client failures, and support escalations per unsafe rollback. |
| "We can squeeze in one more commit — CI only takes 2 minutes." | Commit at 1:58 PM, release at 2 PM. CI actually takes 45 minutes. Release goes out with completely untested changes. $30K-$300K in post-deployment firefighting and customer-facing regressions from the untested commit. |
| "Feature flag cleanup is housekeeping — we'll do it during the next quiet sprint." | Flag at 100% for 6 months. The old code path rots silently. Emergency toggle back to 0% hits broken code that was "safe" to refactor away. 2-hour outage because nobody maintained both paths. $50K-$250K per stale-flag kill-switch failure. |

## Anti-Patterns
<!-- STANDARD: 3min -->

- **Release "go/no-go" decisions** based on test pass rate alone — tests pass because they test known scenarios. Unknown scenarios (the thing that will break) have no tests. A green test suite means "nothing we predicted broke" not "nothing broke." Go/no-go needs production canary data, not just test results. **Total cost: $50,000-$500,000 in incident response, lost revenue, and engineering firefighting per bad release.**
- **Canary deployment duration** — if you canary for 10 minutes and your P99 latency is 500ms with 100 RPS, that's 60K requests. A 0.01% error rate bug appears once per ~17 minutes on average. Your canary will miss it. Duration must be long enough to see the target error rate at least 5 times. **Total cost: $10,000-$100,000 in rollback effort, customer-impacting errors, and reputational damage per missed canary bug.**
- **Database migrations in release** — an `ALTER TABLE ADD COLUMN` with a default value on a 200M-row table locks the table for the entire duration. If the ALTER takes 45 minutes, your 10-minute deployment window is blown by 35 minutes and the table was locked the whole time. Use `ALGORITHM=INPLACE, LOCK=NONE` or online schema change tools. **Total cost: $5,000-$50,000 per minute of downtime for revenue-generating applications; a 45-minute lockout can cost $225,000-$2,250,000.**
- **Rollback safety** — a release that adds a new API field is safe to rollback (clients never saw the field). A release that RENAMES an API field is NOT safe to rollback — rollback restores the old name, but clients that saw the new name are now broken. Never rename; add-new-then-deprecate-old. **Total cost: $20,000-$200,000 in emergency hotfixes, client-side failures, and support escalations per unsafe rollback.**
- **Release train "all aboard"** cutoff — if you allow commits until 2 PM and release at 3 PM, a commit at 1:58 PM gets 2 minutes of CI. If CI takes 45 minutes, the release goes out without those changes tested. Cutoff must be `release_time - CI_duration - buffer`. **Total cost: $30,000-$300,000 in post-deployment firefighting, hotfix rollouts, and customer-facing regressions from untested changes.**
- **Feature flag technical debt — flags left in code for months after rollout** — a feature flag `new_checkout_flow` is rolled out to 100% of users and works perfectly. Six months and 40 commits later, a developer refactors the old checkout code path (the one guarded by `if (!featureFlag)`), removing a null check that the new code path doesn't need. But the flag is STILL in the code, and when a database migration on the `user_preferences` table fails, an operator flips the flag back to 0% as an emergency kill switch. All users hit the now-broken old code path — missing the null check that was removed 3 months ago. The checkout completely breaks, causing a 2-hour outage. **Total cost: $50K-$250K per incident from feature-flag-kill-switch failures where stale flags reference deleted code paths.** Fix: Every feature flag must have an owner, a removal ticket created at the time of flag creation, and an expiry date (max 60 days post-100%-rollout); implement automated flag cleanup — CI fails if a flag has been at 100% for > 30 days and its removal ticket isn't closed; maintain integration tests for BOTH code paths as long as the flag exists.
- **Release without version-pinning transitive dependencies** — your release pipeline builds a Docker image using `pip install -r requirements.txt` which specifies `requests>=2.25.0`. The build picks up `requests==2.31.0` on Monday. On Tuesday, a patch release `requests==2.31.1` ships with a subtle API change in a function your app depends on. The staging deploy gets the new version and passes tests. Production deploys 2 hours later. A new build in production gets `requests==2.31.2` — a different patch. Three different environments run three different dependency versions, and a production bug manifests only on the combination of library versions in production. The debugging effort takes 14 engineers 6 hours. **Total cost: $20K-$80K per incident in debugging non-deterministic dependency resolution bugs, plus $50K-$200K in customer impact from unreproducible production bugs.** Fix: Use lockfiles (poetry.lock, Pipfile.lock, package-lock.json) and commit them to the repository; build a SINGLE deployable artifact (Docker image) and promote it through environments rather than rebuilding at each stage; pin ALL dependencies to exact versions — no version ranges in production builds.
- **Missing release notes for a breaking change** — your team releases an API update that changes a field from `total_amount` (integer, cents) to `amount` (decimal, dollars). The changelog entry says "Updated payment response format." The mobile team doesn't read it because "it's just formatting." The iOS app, which uses an optimistic cache, divides the integer by 100 (converting cents to dollars) and displays $49.99 as $0.49 — then allows checkout at the wrong price. 800 orders are placed with incorrect totals before the bug is detected. Customer support spends 3 weeks manually reconciling orders, issuing refunds, and placating angry customers on social media. **Total cost: $30K-$150K in customer support labor, refund processing fees, brand damage, and emergency hotfix deployment from inadequate release notes on breaking changes.** Fix: Every release note must include a "Breaking Changes" section with migration instructions and affected client versions; require explicit approval from client team leads for any breaking change before release merge; automate API compatibility testing in CI that compares the release candidate's API schema against the previous version and flags any field removal, rename, or type change.

## Verification
<!-- STANDARD: 3min -->

- [ ] Release checklist: all items checked, each has owner, each verifiable (not "verify performance is good" → "p99 < 200ms under 1K RPS")
- [ ] Canary deployment: canary metrics collected for at least 10x the expected mean-time-to-failure at target error rate
- [ ] Rollback test: trigger rollback — previous version is serving traffic within rollback window (e.g., < 5 minutes)
- [ ] Database migration: migration runs forward and BACKWARD (rollback) — both complete without error in staging
- [ ] Release notes: CHANGELOG.md updated, breaking changes documented with migration guide
- [ ] Stakeholder sign-off: QA, Security, Product — all have explicitly approved (not "no one said no")

## Verification Guardrails
<!-- STANDARD: 3min -->

Before delivering work, verify: self-check against What Good Looks Like, no broken references, continuity with State Log, no fabricated APIs/versions/capabilities, Error Recovery paths exercised, cross-skill dependencies satisfied. If any fail, revise before delivering.

## References
<!-- STANDARD: 3min -->

Detailed reference material loaded on demand:

- **Anti-Patterns**: See [anti-patterns.md](references/anti-patterns.md)
- **Best Practices**: See [best-practices.md](references/best-practices.md)
- **Calibration — How to Know Your Level**: See [calibration.md](references/calibration.md)
- **Production Checklist**: See [checklist.md](references/checklist.md)
- **Error Decoder**: See [error-decoder.md](references/error-decoder.md)
- **Sub-Skills**: See [sub-skills.md](references/sub-skills.md)
