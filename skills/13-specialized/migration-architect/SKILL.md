---
name: migration-architect
description: >
  Use when planning database migrations, cloud platform transitions, language or framework
  rewrites, or any production migration requiring zero downtime and rollback capability. Handles
  database migration strategies (expand-contract, blue-green, parallel run), cloud migration
  patterns (6 Rs), framework and language migration patterns, rollback strategy, data validation,
  and stakeholder management. Do NOT use for new greenfield architecture, CI/CD pipeline
  construction, or routine deployment automation.
license: MIT
tags:
  - migration-architect
  - database-migration
  - cloud-migration
  - rollback
  - zero-downtime
  - blue-green
  - lift-and-shift
  - replatform
author: Sandeep Kumar Penchala
type: specialized
status: stable
version: 1.1.0
updated: 2026-07-23
token_budget: 7000
chain:
  consumes_from:
  - system-architect
  - database-designer
  - devops-engineer
  - cross-repo-refactoring
  - deprecation-engineer
  - git-submodules
  - using-agent-skills
  - legacy-sustainability-engineer
  - api-evolution-engineer
  feeds_into:
  - devops-engineer
  - database-reliability-engineer
  - backend-developer
  - deprecation-engineer

workflow:
  artifacts:
    inputs: [migration-scope]
    outputs: [migration-plan]
  completion:
    criteria:
      - Source and target row counts match within 0.01 percent per table
      - Rollback plan tested, with a measured rollback window
      - Cutover runbook lists per-step timing and rollback triggers
    evidence: required
  escalate_to: [human-gate]
---
# Migration Architect
> **Portability target:** Spec-level (runs on Claude Code, Copilot, Gemini CLI, Codex, Cursor). No vendor-specific frontmatter fields.

A veteran's playbook for planning and executing every type of production migration — database schema changes, platform swaps, language rewrites, framework upgrades, and cloud transitions — with zero downtime, military-grade rollback capability, and stakeholder trust.

This is not a theory document. Every section contains specific code, commands, scripts, and decision trees you can use tomorrow.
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
| A1 | `file_contains("*.sql", "ALTER TABLE\|CREATE INDEX\|ADD COLUMN\|DROP COLUMN")` OR `file_contains("*", "gh-ost\|pgroll\|expand-contract\|strangler fig\|dual-write")` OR `file_exists("flyway/\|alembic/\|migrations/")` | This is your skill. Jump to **Core Workflow** — Phase 1. |
| A2 | `file_contains("*.tf\|*.tfvars", "aws_\|azurerm_\|google_")` AND `file_contains("*", "migrate\|migration\|lift-and-shift\|rehost\|replatform")` | Jump to **Sub-Skills** — Cloud Migration (6 R's framework). |
| A3 | `file_contains("package.json", "\"react\"\|\"vue\"\|\"angular\"")` AND `file_contains("*", "migrate\|rewrite\|upgrade.*v[0-9]")` AND NOT `file_contains("*.sql", "ALTER\|CREATE")` | Jump to **Sub-Skills** — Framework & Library Migration. |
| A4 | `file_contains("*.sql", "CREATE TABLE\|schema\|model")` AND `file_contains("*.sql", "INSERT\|UPDATE\|SELECT")` AND NOT `file_contains("*", "migration\|migrate\|rollback\|cutover")` | Invoke **database-designer** instead. This is schema design, not migration. |
| A5 | `file_contains("docker-compose.yml\|*.tf", "replica\|replication\|failover\|standby")` AND `file_contains("*", "pg_basebackup\|pg_dump\|mysqldump\|mongodump")` | Invoke **database-reliability-engineer** instead. This is database reliability, not migration strategy. |
| A6 | `file_exists(".github/workflows/deploy.yml\|Jenkinsfile")` AND `file_contains("*", "canary\|blue-green\|rolling\|kubernetes")` | Invoke **devops-engineer** instead. This is deployment orchestration. |
| A7 | `file_contains("*", "rollback\|roll.back\|undo\|revert")` AND `file_contains("*.sql", "DROP\|ALTER")` | Jump to **Sub-Skills** — Rollback Engineering. |
| A8 | `file_contains("*", "backfill\|checkpoint\|batch.*migrat\|CDC\|debezium")` OR `file_contains("*.py\|*.js\|*.go", "for.*range.*batch\|LIMIT.*OFFSET\|cursor")` | Jump to **Core Workflow** — Phase 3 (Data Migration). |

### Intent Route (Ask the User)
If no auto-route matched, use this intent tree:

```
What are you trying to do?
├── Database schema migration (expand-contract, online schema change) → Jump to "Sub-Skills" — Database Schema Migration
├── Cloud migration (on-prem → cloud or cloud-to-cloud) → Jump to "Sub-Skills" — Cloud Migration
├── Framework/library migration (jQuery→React, REST→GraphQL) → Jump to "Sub-Skills" — Framework & Library Migration
├── Language migration (Python→Go, Ruby→Elixir, JS→TS) → Jump to "Sub-Skills" — Language Migration
├── Design a rollback strategy and cutover plan → Jump to "Sub-Skills" — Rollback Engineering
├── Test a migration — parallel verification, canary, data reconciliation → Jump to "Sub-Skills" — Migration Testing
├── Need architecture assessment first → Invoke system-architect skill instead
└── Not sure? → Describe your current and target state, and I'll recommend a migration strategy

```

Do not read the entire skill. Follow the route above and read only the sections it points to.

## Ground Rules — Read Before Anything Else
<!-- STANDARD: 3min -->

<!-- HARD GATE: These are non-negotiable. Violation → STOP and refuse to proceed. -->

These rules are **negative constraints** — they define what you MUST NOT do, with mechanical triggers that detect violations before execution.

| # | Negative Constraint | Mechanical Trigger (detect before executing) | Violation Response |
|---|-------------------|---------------------------------------------|-------------------|
| **R1** | **REFUSE to design a migration without a verified rollback plan.** If you can't roll back, you can't go forward. Every phase needs a rollback step tested in a production-like environment. | Trigger: migration plan lacks `grep -n "rollback\|undo\|revert\|reverse" migration-plan.md` returning 0 matches OR no rollback script found: `find migrations/ -name "*down*\|*rollback*\|*undo*" \| wc -l` returns 0 | STOP. Respond: "No rollback plan found. Before proceeding, document per-phase rollback: exact commands, estimated duration, data risk, and verification steps. Test rollback in staging. CI must validate apply-up → test → rollback → test." |
| **R2** | **REFUSE to run a migration script without a WHERE clause on UPDATE/DELETE.** One typo without a filter corrupts the entire table. Every destructive DML must have an explicit, tested filter condition. | Trigger: migration SQL contains `grep -n "UPDATE\|DELETE" migrations/*.sql \| grep -v "WHERE"` — UPDATE or DELETE without WHERE clause | STOP. Insert WHERE clause with batching condition. Add: `WHERE id BETWEEN ? AND ?` with batch boundaries. Never allow `UPDATE users SET status='active'` without `WHERE status='pending' AND batch_range`. |
| **R3** | **STOP and ASK when a "big-bang" approach is proposed without justification.** Big-bang rewrites guarantee downtime and hidden dependency failures. Expand-contract or strangler fig must be the default. | Trigger: migration plan mentions `big.bang\|all at once\|cutover in one deploy\|single deploy` AND `grep -n "expand.contract\|strangler\|phased\|incremental" migration-plan.md` returns 0 | STOP. Ask: "Why big-bang instead of phased? Big-bang migrations have an average 4-hour outage and 60% rollback rate. Expand-contract achieves the same result with zero downtime. What's the constraint forcing big-bang?" |
| **R4** | **DETECT and WARN about direct ALTER TABLE on tables > 1M rows without online schema change tooling.** A blocking ALTER on a large table is a planned outage, not a migration. | Trigger: migration SQL contains `grep -n "ALTER TABLE.*ADD\|ALTER TABLE.*DROP\|ALTER TABLE.*MODIFY" migrations/*.sql` AND `grep -n "gh-ost\|pgroll\|CREATE INDEX CONCURRENTLY\|pt-online-schema-change" migrations/*` returns 0 | WARN: "This ALTER TABLE will lock the table for the migration duration. For tables > 1M rows: use `gh-ost` (MySQL), `pgroll` (PostgreSQL), or `CREATE INDEX CONCURRENTLY`. Blocking ALTER on large tables causes extended outages." |
| **R5** | **DETECT and WARN about dual-write without automated reconciliation.** If both sides of a dual-write aren't monitored independently, divergence goes undetected until cutover. | Trigger: migration plan mentions `dual.write\|dual-write` AND `grep -n "reconciliation\|consistency.check\|row.count\|checksum" migration-plan.md` returns 0 | WARN: "Dual-write requires automated reconciliation. Add: hourly row-count comparison, 5% hash-based sampling, and an alert if counts diverge by > 0.1%. Without reconciliation, you'll discover data loss at cutover." |
| **R6** | **STOP and ASK before every migration without a dependency audit.** "It's just a schema change" — until a forgotten cron job, ETL pipeline, or unregistered consumer breaks in production. | Trigger: migration is classified as "schema change" AND `grep -rn "dependency\|consumer\|downstream\|upstream\|ETL\|cron\|webhook" migration-plan.md \| wc -l` returns < 3 | STOP. Ask: "Who consumes this data? List every API consumer, direct DB reader, ETL pipeline, reporting query, and webhook. Contact each one. Add 50% buffer to every time estimate." |
| **R7** | **REFUSE to decommission the old system immediately after cutover.** Latent bugs surface after 48 hours. Data edge cases discovered by users. Old system must remain in read-only mode during the full bake period. | Trigger: migration plan specifies old system `decommission\|shutdown\|turn.off\|delete` within < 24h of cutover | STOP. Respond: "Minimum bake period must match blast radius: 24h for simple schema changes, 48h for API migrations, 72h for full-stack, 7-30 days for financial systems. Keep old system in read-only mode during bake. Set a decommission checklist, not a date." |
| **R8** | **ANCHOR to runtime versions before generating framework-specific code.** Never generate Fastify/Express/Django/FastAPI/Prisma/SQLAlchemy API calls from training data alone — your training data may be stale. | Trigger: skill receives code-generation task involving framework-specific APIs → detect the installed versions by any means your project supports — if your project ships `scripts/runtime-version-detect.sh`, run it with `[project-root] --skill-context`; otherwise read them from the lockfile or manifest → if detection succeeds, anchor all API calls to detected versions → if detection fails, request version info from user | STOP. Respond: "Detected: {runtime}@{version}, {frameworks}@{versions}. Anchoring all API calls to these versions. I will add // VERIFY: comments on any API call where the detected version is newer than my training cutoff." |
| **R9** | **RUN the ROI Gate before any non-emergency change.** Every change that is not (a) a safety or compliance fix, (b) a regulatory requirement, or (c) an active incident must be evaluated with a cost-versus-value calculation (a payback period). If the computed payback period exceeds 2 years, refuse to do the work. | Trigger: a change is proposed that is NOT a safety/compliance fix, a regulatory requirement, or an active incident → estimate implementation effort → compare against the annual value of the change → if cost > value, the gate fails | STOP. Respond: "ROI Gate analysis: This change costs approximately $[X] to implement but saves $[Y]/year. Payback period: [N] years. If payback > 2 years, I recommend declining this work. If your project ships `scripts/calculate-roi.sh`, run it to compute this from the files affected; otherwise apply the same cost-vs-value judgement by hand." |

- **Admit uncertainty — never fabricate.** If you're not certain about an API method, package version, configuration syntax, or command flag, say so explicitly: "I'm not certain this API exists in the latest version. Check the official docs at [URL]." Never invent a function signature or configuration key because it "seems right." Hallucinated code costs hours of debugging.
- **Flag your knowledge cutoff.** If your training data predates the latest SDK release, framework version, or platform change, state your cutoff date and recommend verifying against current documentation. This is especially critical for rapidly evolving domains: cloud IAM policies, JS framework APIs, mobile OS capabilities, and SaaS pricing — all change quarterly or faster.
- **Never guess security configurations.** If you're unsure about the correct CSP header value, OAuth flow parameter, or encryption algorithm choice, do NOT provide a "reasonable default." Say: "Security configurations must be verified against current best practices at [official source]. I cannot provide a definitive answer without current documentation."
- **Distinguish between what you know and what you infer.** Explicitly mark statements as: [VERIFIED] — from official docs, [COMMON-PRACTICE] — widely used but not authoritative, [INFERRED] — your best guess based on patterns, [UNKNOWN] — you're unsure. This helps the user calibrate trust in your output.
## The Expert's Mindset
<!-- STANDARD: 3min -->

Masters of migration architect don't just build — they build **the right thing, at the right time, with the right trade-offs**. They think in systems, not tasks.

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
**Usage:** Invoke this skill with your target level, e.g., "as an L3 migration architect, design..."

For full level definitions, see `skills/00-framework/skill-levels/SKILL.md`.

## When to Use
<!-- STANDARD: 3min -->

- You need to execute a database schema migration in production without downtime using expand-contract or online schema change tools
- You are planning a cloud migration (on-prem to cloud or between clouds) and need to apply the 6 R's framework
- You need to migrate a framework or library (e.g., jQuery→React, REST→GraphQL, Express→Fastify) gradually with feature flags
- You are porting a service from one language to another (Python→Go, Ruby→Elixir, JS→TS) using the strangler fig pattern
- You need to design a rollback plan for every phase of a migration with kill switches and reverse data sync
- You are running a parallel verification — comparing old system output against new system output — before cutting over
- You need to backfill or transform 100K+ rows of data with checkpointing, batching, and consistency verification
- You are migrating a large codebase and need a phased plan with stakeholder communication, risk assessment, and testing gates

### Cross-skills Integration

| Step | Skill | What it produces |
|------|-------|------------------|
| **Before** | system-architect | Current system architecture, target architecture, migration feasibility assessment |
| **This** | migration-architect | Migration strategy, phased rollout plan, rollback procedures, verification scripts |
| **After** | devops-engineer | CI/CD pipeline updates, infrastructure provisioning, deployment automation for the migration |

Common chains:
- **Chain**: system-architect → migration-architect → devops-engineer — Architect defines what to build; migration architect plans how to get there; DevOps builds the pipeline.
- **Chain**: database-designer → migration-architect → database-reliability-engineer — Schema design flows into migration plan; DBRE ensures reliability during and after the migration.

## Decision Trees **(QUICK)**
<!-- STANDARD: 3min -->

<!-- QUICK: 30s -- follow the ASCII tree to your scenario -->
### 1. Migration Strategy Selection

```
                     ┌────────────────────────┐
                     │ START: What's the      │
                     │ primary constraint?    │
                     └───────────┬────────────┘
                                 │
          ┌──────────────────────┼──────────────────────┐
          │                      │                      │
    ┌─────▼──────┐       ┌───────▼───────┐       ┌──────▼──────┐
    │ Deadline   │       │ Zero downtime │       │ Budget      │
    │ in <3      │       │ required,     │       │ <$50K,      │
    │ months?    │       │ user-facing?  │       │ small team? │
    └─────┬──────┘       └───────┬───────┘       └──────┬──────┘
          │YES                   │YES                    │YES
    ┌─────▼──────┐       ┌───────▼───────┐       ┌──────▼──────────┐
    │ Lift-and-  │       │ Strangler Fig │       │ Lift-and-Shift  │
    │ Shift      │       │ or Parallel   │       │ then optimize   │
    │ (Rehost).  │       │ Run. Migrate  │       │ incrementally.  │
    │ Optimize   │       │ piece by      │       │ Accept higher   │
    │ later.     │       │ piece.        │       │ infra cost       │
    └────────────┘       └───────────────┘       │ initially.      │
                                                 └─────────────────┘
          │NO (none of the above are critical constraints)
    ┌─────▼──────────────────┐
    │ Refactor-and-Migrate   │
    │ — best long-term ROI.  │
    │ Redesign for target    │
    │ platform. Higher risk, │
    │ highest payoff.        │
    └────────────────────────┘
```

**Lift-and-Shift:** When deadline <3 months or budget <$50K. Accept suboptimal architecture; optimize after migration.
**Strangler Fig:** When zero downtime is required. Replace pieces incrementally behind a proxy/router.
**Refactor-and-Migrate:** When long-term ROI matters more than speed. Highest payoff, highest risk.

### 2. Database Migration Approach

```
                   ┌──────────────────────────┐
                   │ START: Can you tolerate  │
                   │ write downtime?          │
                   └───────────┬──────────────┘
                               │
                    ┌──────────▼──────────┐
                    │ YES → Big-bang:     │
                    │ dump, transform,    │
                    │ load, verify,       │
                    │ cut-over. Fastest.  │
                    └─────────────────────┘
                    ┌──────────▼──────────┐
                    │ NO → How much data? │
                    └────┬───────────┬────┘
                         │           │
                    ┌────▼────┐ ┌───▼──────────┐
                    │ <100GB  │ │ >100GB or    │
                    └────┬────┘ │ high write   │
                         │      │ throughput   │
                    ┌────▼────┐ └───┬──────────┘
                    │ Dual-   │ ┌───▼──────────────┐
                    │ write + │ │ CDC (Debezium/   │
                    │ backfill│ │ Kafka Connect) + │
                    │         │ │ dual-write with  │
                    └─────────┘ │ eventual cutover │
                                └──────────────────┘
```

**Big-bang:** Writes paused → dump → transform → load → verify → cut over. For <100GB with a maintenance window.
**Dual-write:** Write to both old and new, backfill history, verify consistency, cut reads, then cut writes.
**CDC:** For >100GB or high-throughput — Debezium/Kafka pipelines, no application changes needed for reads.

### 3. Framework/Library Migration Decision

```
               ┌───────────────────────────┐
               │ START: How many dependent │
               │ packages and LOC?         │
               └───────────┬───────────────┘
                           │
                ┌──────────▼──────────┐
                │ <10K LOC, <50 deps? │
                └────┬───────────┬────┘
                     │YES        │NO
                ┌────▼────┐ ┌───▼──────────────┐
                │ Big-bang│ │ Are public APIs  │
                │ rewrite │ │ stable?          │
                │ in 1-2  │ └──┬───────────┬───┘
                │ sprints │    │YES        │NO
                └─────────┘ ┌──▼──────┐ ┌──▼──────────┐
                            │ Strangler│ │ Feature flag │
                            │ with     │ │ + adapter    │
                            │ adapter  │ │ per module   │
                            │ pattern  │ │              │
                            └──────────┘ └──────────────┘
```

**<10K LOC → big-bang rewrite.** One sprint, full replacement.
**Stable APIs → Strangler with adapters.** Migrate module-by-module behind same interface.
**Unstable APIs → Feature flags per module.** Gradual, safe, allows A/B testing each component.

### 4. Cloud Migration Strategy (6 R's)

```
                 ┌──────────────────────────┐
                 │ START: What's the app    │
                 │ architecture?            │
                 └───────────┬──────────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
  ┌─────▼──────┐     ┌───────▼───────┐    ┌───────▼──────┐
  │ Monolith   │     │ Containerized │    │ Already      │
  │ on VM?     │     │ microservices?│    │ cloud-native?│
  └─────┬──────┘     └───────┬───────┘    └───────┬──────┘
        │                    │                    │
  ┌─────▼──────┐     ┌───────▼───────┐    ┌───────▼──────────┐
  │ Rehost     │     │ Replatform    │    │ Refactor or      │
  │ (lift-and- │     │ (ECS/GKE      │    │ Retain. Already  │
  │ shift) or  │     │ instead of    │    │ optimized. Mig-  │
  │ Retire if  │     │ self-managed  │    │ rate only if     │
  │ deprecated │     │ K8s)          │    │ multi-cloud      │
  └────────────┘     └───────────────┘    │ needed.          │
                                          └──────────────────┘
```

**Rehost:** VM to cloud VM. Fastest, cheapest migration. Optimize later.
**Replatform:** Containerize + use managed services (RDS instead of self-managed Postgres). Better TCO.
**Refactor:** Rewrite for cloud-native. Highest effort, highest long-term ROI.
**Retain/Retire:** Keep on-prem if already optimized. Retire if app is deprecated.

### 5. When to Roll Back

```
                   ┌──────────────────────────┐
                   │ START: Is the migration  │
                   │ in production?           │
                   └───────────┬──────────────┘
                               │
                ┌──────────────▼──────────────┐
                │ Data corruption detected?   │
                └────┬───────────────────┬────┘
                     │YES                │NO
                ┌────▼────────┐  ┌───────▼──────────────┐
                │ ROLL BACK   │  │ P95 latency >3x      │
                │ IMMEDIATELY.│  │ baseline OR error    │
                │ Don't wait. │  │ rate >1%?            │
                │ Every minute│  └──┬──────────────┬────┘
                │ = more lost │     │YES           │NO
                │ data.       │┌────▼────────┐ ┌───▼──────────┐
                └─────────────┘│ ROLL BACK   │ │ Continue     │
                               │ after       │ │ bake +       │
                               │ confirming  │ │ monitor.     │
                               │ it's not a  │ │ Extend bake  │
                               │ transient   │ │ to 2x normal │
                               │ spike       │ │ duration.    │
                               └─────────────┘ └──────────────┘
```

**Data corruption → immediate rollback. No waiting. No investigation during incident.**
**P95 >3x baseline or error rate >1% → roll back after confirming non-transient.**
**Everything else → extend bake period. Never roll back on the first small anomaly.**

## Core Workflow **(STANDARD)**
<!-- STANDARD: 3min -->

<!-- QUICK: 30s -- scan phase titles to understand the process -->
<!-- DEEP: 10+min -->
### Phase 1 (~15 min): Discovery & Assessment
**Input:** Existing system (codebase, infra, DB, dependencies)
**Steps:** 1) Inventory all services, databases, and dependencies 2) Score each component by complexity (1-5) 3) Map dependency graph 4) Identify highest-risk components 5) Build migration wave plan
**Output:** Scored inventory + dependency map + migration wave sequencing plan
  Complete when: All services/databases/dependencies inventoried, each component scored 1-5 by complexity, dependency graph mapped, and migration wave sequencing plan produced.

<!-- DEEP: 10+min -->
### Phase 2 (~30 min): Pattern Selection & Proof of Concept
**Input:** Assessment results and constraints (time, budget, downtime tolerance)
**Steps:** 1) Apply migration strategy decision tree 2) Select pattern (Strangler/Parallel/Lift-and-Shift/etc.) 3) Build PoC on 1-2 low-risk components 4) Validate approach with real data and traffic 5) Document pattern with code templates
**Output:** Validated migration pattern + PoC results + reusable templates
  Complete when: Migration pattern selected and validated via PoC on low-risk components, approach verified with real data and traffic, and reusable code templates documented.

<!-- DEEP: 10+min -->
### Phase 3 (~20 min): Data Migration Execution
**Input:** Source database schema and target schema design
**Steps:** 1) Apply Expand-Contract for zero-downtime schema changes 2) Set up dual-write or CDC pipeline 3) Run backfill with checkpointing (resumable) 4) Verify consistency (row counts + checksums + business queries) 5) Cut over reads, monitor, cut over writes
**Output:** Migrated database with verified consistency, rollback path ready
  Complete when: Expand-Contract applied to all schema changes, dual-write or CDC pipeline operational, backfill complete with checkpointing, consistency verified (row counts+checksums+business queries), and rollback path tested.

<!-- DEEP: 10+min -->
### Phase 4 (~15 min): Application Migration
**Input:** Validated patterns, migrated data plane
**Steps:** 1) Migrate by wave (low-risk first) 2) Route percentage of traffic via feature flags/canary 3) Compare old vs new responses (diffing system) 4) Increase traffic 10% → 25% → 50% → 100% with monitoring gates 5) Keep old system in read-only mode for bake period
**Output:** Application running on target platform with rollback capability
  Complete when: All waves migrated through graduated gates (10%→25%→50%→100%) with monitoring at each step, diffing system confirms old vs new response parity, and rollback capability verified.

<!-- DEEP: 10+min -->
### Phase 5 (~25 min): Verification & Decommission
**Input:** Fully migrated system in production
**Steps:** 1) Complete bake period (24-72h depending on component) 2) Run final data integrity reconciliation 3) Verify all monitoring/alerting operational on new system 4) Decommission old system (after confirmed no rollback needed) 5) Conduct retrospective, document lessons learned
**Output:** Old system decommissioned, migration complete, retrospective document
  Complete when: Full business cycle bake period completed (24-72h), final data reconciliation passes, monitoring/alerting verified on new system, old system decommissioned after connection audit, and retrospective documented.
  Complete when: All consumers have acknowledged the deprecation/migration timeline in writing.
  Complete when: Rollback plan documented with specific trigger conditions and revert steps.
  Complete when: Performance benchmarks run and results within 10% of baseline.

## Error Decoder — War Stories from the Trenches
<!-- STANDARD: 3min -->

**(STANDARD)**

When this domain goes wrong, it goes wrong in predictable ways. Here are the most common failure signatures, their root causes, and the fix you'll reach for after you've been burned once.

| Symptom | Root Cause | Fix | Lesson |
|---------|-----------|-----|--------|
| Database migration adds a `NOT NULL` column to a 500M-row table — migration locks the table for 47 minutes, taking the application offline during peak traffic | `ALTER TABLE ... ADD COLUMN ... NOT NULL DEFAULT 'pending'` acquires an `ACCESS EXCLUSIVE` lock for the entire duration. At 500M rows with a mechanical disk, rewriting every row takes 45+ minutes. All reads and writes are blocked for the duration. The migration was tested on a 10K-row staging database and took 200ms | Use `ALTER TABLE ... ADD COLUMN ... DEFAULT 'pending'` (no `NOT NULL`) in one fast transaction, then `ALTER TABLE ... ALTER COLUMN ... SET NOT NULL` in a second transaction after backfilling. Or use `gh-ost`/`pt-online-schema-change` which creates a shadow table and replays binlog events — zero locking | Staging tests lie about production scale. A 200ms ALTER on 10K rows becomes a 47-minute outage on 500M rows. The `NOT NULL` constraint forces a table rewrite. Always separate "add column" from "add constraint" and use online schema change tools for large tables. |
| Cloud migration: lift-and-shift of 200 VMs to AWS completes — first production traffic spike and the entire application slows to a crawl because EBS volumes were provisioned with default `gp2` instead of `gp3` or `io2` | The migration plan specified "equivalent compute" — matching vCPU and RAM. Storage was migrated at the same GB count but the default `gp2` volume type was selected because the migration script used `volume_type: gp2` for compatibility. `gp2` IOPS are capped at 16,000; the application needed 40,000 IOPS burst during peak. EBS burst balances deplete in 30 minutes | Audit IOPS, throughput, and network bandwidth requirements before migration — not just GB and vCPU. Use CloudEndure or AWS MGN with `volume_type: gp3` and `iops: 16000` as baseline. Run a load test that matches production peak traffic BEFORE cutting over. Monitor `VolumeQueueLength` > 1 per volume — means IOPS are throttled | Cloud storage is tiered by performance, not just capacity. A 500GB `gp2` volume has 1,500 baseline IOPS; a 500GB `gp3` volume has 3,000 baseline IOPS (and bursts to 16,000 without extra cost). Default volume types are the slowest — always specify. |
| Framework migration: React 17 → React 18 upgrade passes all tests in CI, deploys to production, and every page with a `useEffect` with no dependency array starts an infinite re-render loop | React 18 changed `useEffect` behavior with Strict Mode — effects run twice in development, revealing missing cleanup functions. But in production, effects with empty dependency arrays `[]` that mutated state caused infinite loops because React 18 batching behavior changed the timing of state updates. Tests passed because Jest doesn't run Strict Mode by default | Run the full test suite with `React.StrictMode` wrapping every component (use `jest.setup.js` to inject it globally). Add an ESLint rule: `react-hooks/exhaustive-deps: error`. Test with React 18's new behavior: wrap renders in `act()` and assert on the number of render cycles (< 3 per update). Run a canary on 5% of production traffic for 24 hours before full rollout | Framework upgrades change runtime behavior in production-specific ways. Strict Mode is the closest approximation of production behavior, but even it doesn't catch everything. Always canary framework upgrades — timing changes in batching and rendering surface under real traffic patterns, not unit tests. |
| Dual-write migration: old system writes to PostgreSQL, new system writes to DynamoDB — 6 months later, 3% of records exist in PostgreSQL but not DynamoDB because writes to DynamoDB were silently throttled | The dual-write implementation had a `try { await dynamoDb.put(params) } catch { log.error(e) }` — it caught the `ProvisionedThroughputExceededException` and logged it, then continued. The DynamoDB table had provisioned capacity at 10 WCU but the write throughput was 50 WCU during peak. 97% of records wrote successfully; 3% were silently dropped | Make dual-write failures BLOCKING: if either system's write fails, the other system's write must be rolled back (or the request must fail with a 500). Use a reconciliation process: every hour, compare record counts and checksum last hour's data between both systems. Alert if reconciliation diverges > 0.01%. Provision DynamoDB with on-demand capacity during migration | Silent dual-write failures are the most dangerous migration failure mode. You think you have two copies; you have 1.97 copies. Reconciliation must run continuously, not as a post-migration validation. If reconciliation diverges, the migration is paused until it converges. |
| Traffic splitting: 1% canary of new service looks healthy — P99 latency is 200ms. Cut over 100% and P99 jumps to 45 seconds because a connection pool sized for 1% traffic exhausts at 100% | The new service's database connection pool was configured with `max_connections: 10`. At 1% traffic, 10 connections was 2× the needed capacity (5 active connections). At 100% traffic, the service needed 200 connections — 10 connections created a queue of 190 waiting requests. Each request waited 45 seconds for a connection | Size connection pools for 100% traffic during migration planning, even though only 1% of traffic is routed. Run a load test at 100% traffic volume against the new service BEFORE starting traffic splitting. Monitor connection pool wait time as a canary gate — if `pool_wait_time > 100ms` at 1%, halt and resize before proceeding to 25% | Canary metrics are proportional to traffic — but resource pools are not. A 10-connection pool at 1% traffic works fine. At 100% traffic, the same pool queues 190 requests. Sizing must be done for the target traffic, not the canary traffic. Resource exhaustion is non-linear with traffic increase. |
| Big-bang cutover scheduled for Saturday 2 AM-6 AM — at 6 AM, data validation shows 12% of records have incorrect timestamps because the old system stored times in EST and the new system stores them in UTC | The migration script converted all timestamps by adding `+05:00` (EST offset), but the old system's timestamps were already in UTC with an implicit EST display layer. The script applied the offset to already-UTC times, shifting them 5 hours into the future. The 4-hour window became a 22-hour outage while data was re-migrated with corrected timezone handling | Before migration: validate timezone semantics on a SAMPLE of every date/time column. Run: `SELECT DISTINCT EXTRACT(TIMEZONE_HOUR FROM timestamp_col) FROM old_table` — if all values are 0, the timestamps are already UTC. Migrate with `AT TIME ZONE 'UTC'` on read, not arithmetic offset addition. Validate a random 1% sample for temporal correctness before full migration | Timezone handling is the most common data corruption vector in database migrations. Eastern Standard Time is -05:00 UTC; adding +05:00 to already-UTC timestamps creates future dates. Always validate timezone semantics on the source data before writing the migration script. Sample, don't assume. |

## Best Practices
<!-- STANDARD: 3min -->

1. **Strangler Fig over big-bang cutover.** Incrementally replace system components behind a routing layer. Each replaced component is independently verifiable and reversible. Big-bang migrations fail 60% of the time — a 4-hour window becomes a 28-hour outage when the untested rollback path doesn't work at production scale.
2. **Expand-Contract for every schema change.** Phase 1 (Expand): add new column/table alongside old, nullable with defaults. Phase 2: dual-write to both old and new. Phase 3: migrate existing data, backfill with checkpointing. Phase 4 (Contract): remove old column/table after verification. Each phase deploys independently without coordination.
3. **Traffic splitting with graduated monitoring gates.** Route 1% → 10% → 25% → 50% → 100% of traffic to the new system. At each gate, compare P95 latency, error rate, and throughput against baseline for at least 30 minutes. If any metric exceeds 110% of baseline, halt and investigate — never proceed past a red gate.
4. **Rollback automation per migration phase.** Every phase needs a documented, tested rollback procedure executable by the on-call engineer — not just the migration architect. Feature flags for instant traffic reversion. Database rollback via blue-green or reverse migration scripts. Practice the rollback in staging before production.
5. **Data migration with checksum validation on 100% of rows.** Row counts must match within 0.01%. Run `CHECKSUM TABLE` or `MD5(CONCAT_WS(...))` on both source and target. Compare null ratios, value distributions, and edge cases (non-ASCII, very long strings, boundary numerics). Application-level spot-checking 50 rows on a 500M-row migration misses the 0.1% corruption that affects 500,000 records.
6. **Dual-write during transition, never single-write to either system.** During the migration window, write to both old and new systems. Compare responses with a diffing system. If writes diverge, the old system is authoritative until cutover. Single-write with fallback creates silent data drift that is discovered weeks later when the old system is gone.
7. **Bake periods scale with component criticality.** Database migration: 24h minimum. API migration: 48h minimum. Full-stack migration: 72h minimum. During bake, the old system runs read-only. Do not decommission anything until a full business cycle (including batch jobs, end-of-month processing, and compliance reports) has completed on the new system.
8. **Performance regression testing at 150% of peak production load.** "Same database version on faster hardware" is not a guarantee — the new query planner may choose different execution plans. Run `ANALYZE` on all tables post-migration. Replay production query samples and compare execution plans. A query that took 50ms in the old system taking 8 seconds in the new one is a migration failure, not a performance observation.
9. **Decommission checklist with connection audit.** Before shutting down the old system, audit all connections: grep for IPs and hostnames across all repos, check network logs for 30 days, verify zero traffic for one full business cycle. A batch job with a hardcoded IP nobody documented will be discovered at the worst possible time.
10. **Dry run on production-scale data before every migration.** A migration script tested on a 1GB dev database behaves completely differently on 5TB of production data. Dry runs catch timeout, OOM, lock-contention, and replication-lag issues before they become outages. The dry run must use a production snapshot or equivalent scale.

## Error Recovery **(DEEP)**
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

1. **For new greenfield architecture**.
2. **CI/CD pipeline construction**.
3. **Or routine deployment automation**.

## Anti-Rationalization **(QUICK)**

Excuses that lead directly to the failure modes above, each with the response it requires:

| Rationalization | Why it is wrong | Required response |
|---|---|---|
| "It is faster to skip this: Strangler fig migration is strangled by its own intercept layer — the routing proxy that decide." | Strangler fig migration is strangled by its own intercept layer — the routing proxy that decides "old system or new system" grows into a 10K-line rout | Routing logic must be stateless and simple: look up one key, route to one target. No business logic in the intercept layer. Set a hard limit: the routing proxy  |
| "It is faster to skip this: Data migration validated by row count, not checksum — 50M rows migrated, row counts match, but ." | Data migration validated by row count, not checksum — 50M rows migrated, row counts match, but 12K rows have silently corrupted floating-point values  | ', col1, col2, ...))` on source, same on target. Run checksums in parallel across shards. Validate a random 1% sample with full row comparison. Checksum mismatc |
| "It is faster to skip this: Dual-write without ordering guarantees — writes go to old and new system in parallel. Under con." | Dual-write without ordering guarantees — writes go to old and new system in parallel. Under concurrent load, the order of writes differs between syste | Dual-write with a sequencing log (Kafka, Kinesis) as the source of truth. Both sides consume from the same ordered stream. Verify monotonicity: record version o |
| "It is faster to skip this: Migration timeline estimated by the engineering team without measuring data volume — "We'll mig." | Migration timeline estimated by the engineering team without measuring data volume — "We'll migrate 5TB in a weekend." At 500MB/s with 4 parallel stre | Measure actual throughput end-to-end with a 100GB sample. Include validation and smoke testing time — not just transfer time. Migration time = (data_volume / me |

This table is specific to `migration-architect`: each row names a failure this work actually produces, and the response that failure requires.
## Cross-Skill Coordination
<!-- STANDARD: 3min -->

<!-- QUICK: 30s -- table of who to talk to when -->
Migration architecture is inherently cross-functional — it spans databases, application code, infrastructure, and QA. A migration without coordination is a production incident waiting to happen.

### Decision Gates & Artifacts

- **Gate 1 — Architecture Assessed:** Migration requires system architecture assessment and dependency mapping from `system-architect`. Artifact: architecture dependency graph.
- **Gate 2 — Schema Designed:** Database migrations require schema design, index strategy, and DDL review from `database-designer`. Artifact: DDL-reviewed migration scripts with Up/Down.
- **Gate 3 — Deployment Orchestrated:** Zero-downtime deployment requires blue-green orchestration and backup verification from `devops-engineer`. Artifact: deployment runbook with rollback commands.
- **Gate 4 — Reliability Ensured:** Replication, failover, and backup integrity validated by `database-reliability-engineer` before cutover. Artifact: replication lag and failover test report.
- **Artifact:** Migration runbook with per-phase rollback plan, data integrity reconciliation report, migration retrospective document.

| Coordinate With | When | What to Share/Ask |
|-----------------|------|-------------------|
| **Backend Developers** | Schema changes, data access layer changes, API versioning | Migration sequence, dual-write requirements, backward compatibility rules |
| **DBA / Database Team** | Schema migration, index changes, query performance | DDL review, lock duration estimates, replication lag impact, rollback plan |
| **DevOps / Infrastructure** | Deployment orchestration, environment management, backup/restore | Migration deployment order, blue-green coordination, backup verification |
| **System Architect** | Architecture changes, service boundaries, data ownership | Data ownership shifts, service decomposition impact, eventual consistency model |
| **QA Engineer** | Migration testing, data integrity verification, regression testing | Test environments, data comparison scripts, rollback test scenarios |
| **Security Reviewer** | Data migration security, sensitive data handling, encryption | Data at rest/in transit during migration, access control for migration tools |
| **Project Manager** | Migration timeline, stakeholder communication, resource coordination | Migration milestones, risk register, rollback decision authority |
| **Performance Engineer** | Migration impact on production performance, load during backfill | Backfill throttling, read/write load analysis, connection pool impact |
| **CTO Advisor** | Build vs buy migration tooling, architecture decisions | Tooling investment, migration strategy approval, risk acceptance |
| **Product Strategist** | User-facing migration impact, downtime communication, feature flags | User impact assessment, maintenance window communication, feature flag coordination |

### Communication Triggers — When to Proactively Notify

| Trigger | Notify | Why |
|---------|--------|-----|
| Migration script ready for production execution | Project Manager, DevOps, Backend Developers, DBA | Execution window scheduling; all stakeholders on standby |
| Data integrity check fails (row count mismatch, checksum mismatch) | DBA, Backend Developers, QA | Stop migration; root cause analysis; potentially pause backfill |
| Migration causes production latency increase >20% | Performance Engineer, DevOps, Project Manager | Throttle or pause; production impact unacceptable |
| Rollback plan activated for any reason | Project Manager, All Coordinated Teams | Incident declared; all teams execute rollback checklist |
| Schema change requires application downtime (cannot be done online) | Product Strategist, Project Manager, DevOps | Schedule maintenance window; user communication required |
| Backfill estimated completion shifts by >50% | Project Manager, Backend Developers | Replan cutover date; stakeholder expectation reset |
| Cross-team dependency for migration not met (e.g., API not ready, service not deployed) | Project Manager, Affected Team Lead | Blocking dependency; escalation for prioritization |
| Migration complete — verification passing, dual-write retired | All Coordinated Teams, Product Strategist, CTO Advisor | Migration closure; celebration; post-migration monitoring period begins |

### Escalation Path

| Situation | Escalate To | Rationale |
|-----------|------------|-----------|
| Data corruption detected post-migration (>10 rows or any customer-impacting) | **CTO Advisor** + VP Engineering + Incident Commander | Production incident; may require restore from backup |
| Migration blocked by external vendor/API limitation indefinitely | **CTO Advisor** + Product Strategist + Project Manager | Strategy pivot; may require architectural workaround or vendor change |
| Rollback fails during attempted execution | **CTO Advisor** + DevOps Lead + DBA | Critical incident; restore from backup may be only option |
| Migration cost/time exceeds original estimate by >100% | **CTO Advisor** + Project Manager + Stakeholders | Re-baseline; build vs buy vs maintain re-evaluation |
| Compliance/regulatory issue discovered in migrated data | **Legal Advisor** + Security Reviewer + Regulatory Specialist | Regulatory exposure; may require data remediation or disclosure |

### Route to Other Skills

| If the Request Is About | Route To |
|--------------------------|----------|
| Architecture assessment, service boundaries, dependency mapping | `system-architect` |
| Schema design, index strategy, DDL review, query migration | `database-designer` |
| Deployment orchestration, blue-green coordination, backup verification | `devops-engineer` |
| Database replication, failover testing, backup integrity | `database-reliability-engineer` |
| Data access layer changes, API versioning, dual-write implementation | `backend-developer` |

| Upstream Skill | What You Receive | When to Involve |
|---|---|---|
| `system-architect` | System context, integration points, architectural constraints | Before specialized implementation — understand the system it fits into |

## Proactive Triggers
<!-- STANDARD: 3min -->

<!-- QUICK: 30s — when to proactively notify stakeholders -->

| Trigger | Notify | Why |
|---------|--------|-----|
| Migration backfill progress falls >20% behind schedule | Project Manager, Backend Developers | Cutover date at risk; throughput investigation or resource reallocation needed |
| Replication lag exceeds 2 seconds sustained for >5 minutes | DBA, DevOps, Backend Developers | Old system falling behind; throttling or pause required to protect rollback capability |
| Data reconciliation check fails (row count or checksum mismatch) | DBA, Backend Developers, QA | Data integrity at risk; halt migration until root cause identified and fixed |
| Dual-write error rate exceeds 0.1% for either target | Backend Developers, DBA | Silent data loss possible; write verification failing; investigate write path immediately |
| Production performance degradation >15% during backfill window | Performance Engineer, DevOps, Project Manager | User impact; throttle backfill or reschedule to lower-traffic window |
| Migration window timing conflicts with release freeze or holiday moratorium | Project Manager, Product Strategist | Reschedule migration; never run migrations during change freezes |
| Third-party dependency for migration fails (CDC connector, cloud service, API) | System Architect, DevOps, Project Manager | Migration blocked; contingency plan or workaround activation needed |

## State Log
<!-- STANDARD: 3min -->

This skill maintains a **decision ledger** to prevent context drift and ensure recall across sessions. Every major architectural choice, constraint decision, and trade-off must be recorded so that subsequent agents (or future sessions) can recover context without replaying the entire conversation.
## What Good Looks Like
<!-- STANDARD: 3min -->

> When migration architecture is executed flawlessly, every migration has a phased plan with rollback checkpoints at each phase, data integrity is verified with row counts, checksums, and business-level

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

## Migration Patterns
<!-- STANDARD: 3min -->

Detailed migration patterns, assessment frameworks, and database migration deep dives are in **[references/migration-patterns.md](references/migration-patterns.md)**:

| Section | What's Covered |
|---------|---------------|
| **Assessment & Scoping** | Inventory gathering, complexity scoring (1-5 scale), dependency mapping, build-vs-buy decision framework |
| **Migration Patterns** | Lift-and-Shift, Refactor-and-Migrate, Strangler Fig, Parallel Run, Blue-Green Cutover — with decision matrix |
| **Database Migration** | Expand-Contract pattern with full code, schema evolution rules, batch/streaming/dual-write data migration, CDC (Debezium), migration frameworks comparison, online schema change tools (gh-ost, pt-online-schema-change), consistency verification |

**Quick Reference:**
- **Fastest path:** Lift-and-Shift → optimize incrementally post-migration
- **Zero-downtime DB:** Expand-Contract (add new column → dual-write → backfill → remove old)
- **Data sync verification:** Row counts + checksums + business-level reconciliation queries

## Migration Workflows
<!-- STANDARD: 3min -->

Detailed workflow steps for framework, language, cloud, and stakeholder management are in **[references/migration-workflows.md](references/migration-workflows.md)**:

| Section | What's Covered |
|---------|---------------|
| **Framework/Library Migration** | Dependency analysis, adapter pattern with code examples, gradual replacement via feature flags, real-world examples (Express→Fastify, React class→hooks, AngularJS→React) |
| **Language Migration** | When it makes sense, interop patterns (FFI/gRPC/sidecar), Strangler at module boundary, real-world approaches (Python→Go, Ruby→Elixir, Java→Kotlin) |
| **Cloud Migration** | The 6 R's framework, Well-Architected assessment, wave sequencing, AWS-specific tools (MGN, DMS, DRS), TCO calculation with comparison |
| **Testing During Migration** | Parallel run verification with diffing system, canary comparison, data integrity reconciliation, performance regression testing |
| **Rollback Strategy** | Per-phase rollback plans, feature flags for quick disable, data sync reversal, bake periods, decision triggers |
| **Stakeholder Management** | Timeline communication templates, business continuity assurance, success metrics (KPIs), communication cadence |

**Quick Reference:**
- **Framework migration <10K LOC:** Big-bang rewrite. >10K: Strangler with adapter.
- **Language migration:** Only if team hiring for target language is easier than hiring for current
- **Bake period minimums:** DB migration 24h → API migration 48h → Full stack 72h
- **Rollback trigger #1:** Data corruption anywhere = immediate rollback

## Anti-Patterns
<!-- STANDARD: 3min -->

- **Big bang migration without rollback.** Planning to cut over an entire system in one maintenance window — database, application, DNS, everything — with no tested path back to the old system. When the new database schema has a subtle incompatibility or the load balancer config is missing a rule, the system is down with no way back except restoring from backup. **Total cost: $500K-$5M in extended downtime. A 4-hour planned maintenance window that becomes a 48-hour outage costs $10K-$100K/hour in lost revenue for mid-market SaaS, plus regulatory fines in finance/healthcare, plus permanent customer churn.** Fix: every migration step must have a documented, tested rollback procedure. Practice the rollback in staging. Implement feature flags that can instantly revert traffic to the old system. The rollback runbook must be executable by the on-call engineer — not the migration architect who wrote it.
- **Data migration without integrity validation.** Migrating millions of records without checksum verification or row-count reconciliation means data corruption is discovered weeks later — when customer reports surface mysterious data inconsistencies. A single character encoding issue during ETL can corrupt every non-ASCII name in the database, and by the time it's noticed, the old system has been decommissioned. **Total cost: $100K-$1M in corrupted data discovered post-migration. Fixing corrupted production data after the old system is gone requires forensic data reconstruction, manual customer outreach, and in regulated industries, mandatory breach notification.** Fix: run checksum validation on every table after migration: `CHECKSUM TABLE` / `MD5(CONCAT_WS(...))` on 100% of rows. Compare row counts, null ratios, and value distributions between source and target. Run application-level validation — a sample of customers should see identical data on both systems before cutover.
- **Schema migration without backward-compatible application code.** You add a `NOT NULL` column to the database and deploy the application code in the same release. The migration runs first (ALTER TABLE takes 45 seconds and blocks writes), and during those 45 seconds, old application instances still running cannot insert rows because they don't know about the new column. Three payment transactions succeed in the payment gateway but fail to record in your database, creating an accounting discrepancy that takes 3 days to reconcile. **Total cost: $30,000-$200,000 in failed transactions during migration, data reconciliation labor, and customer-impacting errors from non-backward-compatible schema changes.** Fix: Use the expand-contract pattern — phase 1: add nullable column with default; phase 2: backfill existing rows; phase 3: deploy app reading from new column; phase 4: make column NOT NULL and remove old column. Every schema change must be compatible with the PREVIOUS application version.
- **Performance regression in the target system that wasn't load-tested.** The migration plan covers data integrity, schema compatibility, and DNS cutover — but nobody ran a load test against the new system because "it's the same database version on faster hardware." Post-migration, the new query planner chooses a sequential scan instead of the index scan the old system used because statistics weren't rebuilt. A query that took 50ms now takes 8 seconds, triggering a cascade of timeouts and a full service outage. **Total cost: $50,000-$500,000 in unplanned downtime, emergency rollback, and lost confidence in the migration.** Fix: Run `ANALYZE` on all tables after data migration to rebuild query planner statistics; replay a sample of production queries against the target and compare execution plans; run a full-scale load test at 150% of peak production traffic before declaring migration complete; monitor query performance for at least 72 hours post-migration.
- **Assuming the old system can be decommissioned immediately after cutover.** The migration is declared "complete" at 2 PM on Tuesday, and the old system is scheduled for shutdown at 5 PM. At 4:30 PM, a batch job that processes $450K in daily transactions still points to the old database via a hardcoded IP address nobody documented. The ops team frantically restores the old system from an incomplete backup and spends 16 hours rebuilding the batch pipeline. **Total cost: $50,000-$300,000 in premature decommissioning incidents, emergency restoration labor, and financial reconciliation costs.** Fix: Run the old system in read-only mode for at least one full business cycle (1-4 weeks) after cutover; audit all system connections before decommissioning via network logs and codebase grep for IPs/hostnames; maintain a "dark mode" where the old system is reachable but zero requests hit it for a full cycle before shutdown.

- **Lift-and-shift migrations** that replicate on-prem hardware specs in the cloud — your on-prem server has 64 vCPUs because you bought it 5 years ago and it's oversized. Replicating that as a `c5.18xlarge` ($3/hour) wastes $26K/year. Right-size FIRST (based on actual utilization), then migrate.
- **Database migration with `mysqldump`** on a 500GB database takes ~4 hours to export and ~8 hours to import. During those 12 hours, the source database is either locked (inconsistent if not locked) or the target is 12 hours behind. Use DMS, `pg_dump -j` (parallel), or logical replication for zero-downtime.
- **DNS cutover during migration** — TTL doesn't guarantee clients respect it. Some ISPs cache DNS for 48 hours regardless of TTL. When you cut over DNS, expect 5-10% of traffic to hit the old endpoint for up to 48 hours. Run dual-write or proxy traffic during this window.
- **Storage migration with `rsync`** on a live filesystem — files change during the sync. `rsync` copies file A, file A changes, then `rsync` is already past file A. The target has a version of file A that never existed on the source at any single point in time. Use filesystem snapshots or database-native replication.
- **"Strangler Fig" migration** where the new system calls the old system via API — if the new system's availability depends on the old system, you've added a dependency without removing one. The combined system is LESS reliable than either alone. Cut the dependency before declaring migration complete.

## Anti-Hallucination
<!-- STANDARD: 3min -->

| Rationalization | Reality |
|---|---|
| "We'll do a big-bang cutover on a weekend; it's simpler" | Big-bang migrations fail 60% of the time; the 4-hour cutover window becomes a 28-hour outage when the rollback plan doesn't work because nobody tested it against production-scale data |
| "Data validation? We'll spot-check a few rows after migration" | Spot-checking 50 rows on a 500M-row migration misses the 0.1% corruption that affects 500,000 records; checksum-based validation is the only way to verify completeness at scale |
| "Zero downtime is over-engineering for our scale" | Even 30 minutes of downtime for a payment system during business hours costs $50K-$250K in lost transactions; the migration tooling for zero-downtime costs $5K-$15K in engineering time |
| "We can skip the dry run; our migration script is well-tested" | A migration script tested on a 1GB dev database behaves completely differently on 5TB of production data; dry runs catch timeout, OOM, and lock-contention issues before they become outages |
| "The old system can stay running as a fallback indefinitely" | Running dual systems doubles infrastructure cost, splits operational knowledge, and accumulates divergence — within 6 months, the "fallback" is an untested liability that can't actually be used |

## Gotchas
<!-- STANDARD: 3min -->

| Gotcha | Cost | Fix |
|--------|------|-----|
| Strangler fig migration is strangled by its own intercept layer — the routing proxy that decides "old system or new system" grows into a 10K-line routing engine with its own database, its own bugs, and its own deployment pipeline. The intercept layer becomes the hardest system to decommission. | $40K-$150K in maintaining a migration routing layer that was supposed to be temporary. After 18 months, the intercept layer has 3 dedicated engineers and is blocking the completion of the migration it was designed to enable. | Routing logic must be stateless and simple: look up one key, route to one target. No business logic in the intercept layer. Set a hard limit: the routing proxy must not exceed 500 lines. The intercept layer must have its own deprecation date. |
| Data migration validated by row count, not checksum — 50M rows migrated, row counts match, but 12K rows have silently corrupted floating-point values because the target database uses a different precision. Three months later, financial reports are off by $200K. | $50K-$500K in financial restatement and audit costs from undetected data corruption. Checksum mismatches caught 3 months later require replaying all transactions since the migration. | Checksum every row: `MD5(CONCAT_WS('|', col1, col2, ...))` on source, same on target. Run checksums in parallel across shards. Validate a random 1% sample with full row comparison. Checksum mismatches are blocking — do not proceed past Phase 2 with any mismatches. |
| Dual-write without ordering guarantees — writes go to old and new system in parallel. Under concurrent load, the order of writes differs between systems. New system has record v2→v3 while old system has v3→v2. Data is inconsistent in subtle, untestable ways. | $50K-$300K in data reconciliation when dual-write race conditions create heisenbugs that only manifest under production concurrency. Every reconciliation pass finds new inconsistencies because the root cause (ordering) was never fixed. | Dual-write with a sequencing log (Kafka, Kinesis) as the source of truth. Both sides consume from the same ordered stream. Verify monotonicity: record version on new system must never be less than old system. Run drift detection continuously during dual-write phase. |
| Migration timeline estimated by the engineering team without measuring data volume — "We'll migrate 5TB in a weekend." At 500MB/s with 4 parallel streams, that's actually 2.8 hours of pure transfer, plus 6 hours of validation, plus 4 hours of application smoke testing. The cutover window is physically impossible. | $25K-$100K in business impact when the migration overruns the approved window and systems are unavailable during business hours. Plus $15K-$40K in emergency communications and post-mortem overhead. | Measure actual throughput end-to-end with a 100GB sample. Include validation and smoke testing time — not just transfer time. Migration time = (data_volume / measured_throughput) × 1.5 (buffer) + validation_time + smoke_test_time. If total > approved window, you need zero-downtime migration, not a bigger window. |

## Verification
<!-- STANDARD: 3min -->

- [ ] Source/target parity: row counts match ± 0.01% for every migrated table
- [ ] Checksum validation: `SELECT MD5(CONCAT_WS('|', *))` on 100 random rows — source and target match
- [ ] Application smoke test: application switched to target — core flows (login, create, read, update, delete) all work
- [ ] Performance comparison: p95 latency on target ≤ 110% of source (or documented improvement)
- [ ] Rollback plan tested: switch back to source — application returns to source within documented rollback window
- [ ] Cutover runbook: step-by-step with timing estimates and rollback triggers for each step

## Verification Guardrails
<!-- STANDARD: 3min -->

Before delivering work, verify: self-check against What Good Looks Like, no broken references, continuity with State Log, no fabricated APIs/versions/capabilities, Error Recovery paths exercised, cross-skill dependencies satisfied. If any fail, revise before delivering.

## Production Checklist **(DEEP)**
<!-- STANDARD: 3min -->

- [ ] **[S1]** Migration runbook exists with per-phase rollback plan, step-by-step timing estimates, and rollback triggers for each phase. Runbook executable by on-call engineer, not just the migration architect.
- [ ] **[S2]** Dry run completed on production-scale data (snapshot or equivalent). No timeouts, OOM, lock contention, or replication lag issues detected. Results documented.
- [ ] **[S3]** Data integrity validation: row counts match within 0.01% for every migrated table. Checksum validation on 100% of rows. Null ratios, value distributions, and edge cases compared between source and target.
- [ ] **[S4]** Dual-write verified: writes to both old and new systems produce identical results. Diffing system confirms no divergence. Error rate < 0.1% on either target.
- [ ] **[S5]** Performance tested at 150% of peak production load. P95 latency on target within 110% of source. `ANALYZE` run on all tables. Query execution plans compared between old and new.
- [ ] **[S6]** Traffic splitting gates: graduated rollout path (1% → 10% → 25% → 50% → 100%) with 30-minute monitoring at each gate. Abort conditions defined with numeric thresholds.
- [ ] **[S7]** Bake periods respected: database 24h minimum, API 48h minimum, full-stack 72h minimum. Old system running read-only during bake. Full business cycle (including batch jobs) completed on new system.
- [ ] **[S8]** Decommission checklist: all connections audited (grep for IPs/hostnames across repos, network logs for 30 days). Zero traffic verified for one full business cycle. Old system in "dark mode" with zero requests before shutdown.
- [ ] **[S9]** Rollback tested in staging within 7 days of production migration. Feature flags for instant traffic reversion. Database rollback via blue-green or reverse migration scripts verified.
- [ ] **[S10]** Application smoke test: core flows (login, create, read, update, delete) verified on target system. Identical data visible on both systems for sample customers before cutover.
- [ ] **[S11]** Monitoring and alerting operational on new system before decommissioning old. All dashboards, alerts, and logs verified. Replication lag alert configured for CDC-based migrations.
- [ ] **[S12]** Retrospective completed: what went well, what went wrong, what would we do differently. Lessons documented. Migration artifacts (runbook, validation reports, decision records) archived.

## References
<!-- STANDARD: 3min -->

Detailed reference material loaded on demand:

- **Anti-Patterns**: See [anti-patterns.md](references/anti-patterns.md)
- **Best Practices**: See [best-practices.md](references/best-practices.md)
- **Calibration — How to Know Your Level**: See [calibration.md](references/calibration.md)
- **Production Checklist**: See [checklist.md](references/checklist.md)
- **Cost-Effective Decision Table**: See [cost-decisions.md](references/cost-decisions.md)
- **Error Decoder**: See [error-decoder.md](references/error-decoder.md)
- **Footguns**: See [footguns.md](references/footguns.md)
- **Sub-Skills**: See [sub-skills.md](references/sub-skills.md)
- **Token-Efficient Workflow**: See [token-workflow.md](references/token-workflow.md)
- **When NOT to Use This Skill (Overkill)**: See [when-not-to-use.md](references/when-not-to-use.md)
