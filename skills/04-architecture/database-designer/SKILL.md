---
name: database-designer
description: "> Use when choosing PostgreSQL or MongoDB for microservices, designing database schemas (including multi-tenant SaaS), planning indexing strategies, normalizing or denormalizing data models, choosing between SQL and NoSQL, or optimizing query performance. Handles logical and physical data modeling, migration management, performance tuning, technology selection, and access pattern analysis. Do NOT use for implementing database code, configuring database servers, or designing API endpoints."
license: MIT
tags:
- database
- schema
- sql
- nosql
- indexing
- normalization
- migration
- performance
author: Sandeep Kumar Penchala
type: architecture
status: stable
version: 1.1.0
updated: 2026-07-23
token_budget: 6500
chain:
  examples:
  - skills/04-architecture/database-designer/examples/backtest
  consumes_from:
  - using-agent-skills
  - skill-levels
  - event-driven-architect
  - domain-modeling
  - data-security
  - api-designer
  - backend-developer
  - idea-to-spec
  - system-architect
  feeds_into:
  - event-driven-architect
  - data-security
  - personal-productivity-developer
  - marketplace-platform-builder
  - healthcare-security
  - fintech-app-developer
  - environmental-tech-developer
  - deprecation-engineer
  - creator-economy-builder
  - civic-tech-developer
  - ai-engineer
  - system-design-interview-prep
  - api-designer
  - backend-developer
  - data-engineer
  - database-reliability-engineer
  - fullstack-developer
  - migration-architect
  - performance-engineer
  - caching-architect
  - multi-tenancy-engineering
  - distributed-consistency-engineer
  - test-data-engineer

workflow:
  artifacts:
    inputs: [domain-model, access-patterns]
    outputs: [schema-design]
  completion:
    criteria:
      - Schema supports the primary access patterns without obvious N+1 traps
      - Migrations and indexing strategy are defined
      - Data integrity and retention rules are stated
    evidence: required
  escalate_to: [human-gate]

---
# Database Designer
> **Portability target:** Spec-level (runs on Claude Code, Copilot, Gemini CLI, Codex, Cursor). No vendor-specific frontmatter fields.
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

## Anti-Hallucination
<!-- STANDARD: 3min -->

| Rationalization | Reality |
|---|---:|
| "The migration ran fine in staging — it'll be fine in production." | Staging has 10K rows; production has 500M. Your `ALTER TABLE ... ADD COLUMN ... NOT NULL DEFAULT` takes 3 seconds in staging and acquires an ACCESS EXCLUSIVE lock for 45 minutes in production, blocking all reads and writes. Cost of untested migrations: $50K-$500K in downtime at $10K-$100K/hour for revenue-generating systems. |
| "EXPLAIN ANALYZE is overkill — I know this query needs an index." | You add an index. The query planner ignores it because of low cardinality, outdated statistics, or a better sequential scan plan. You pay write-performance tax for an index nobody uses. Every unused index is dead weight slowing every INSERT. Cost of cargo-cult indexing: $1K-$50K/month in excess cloud database spend. |
| "The ORM handles everything — I don't need to review the SQL it generates." | `user.posts` in a loop becomes 1,003 queries when 3 queries with a JOIN would suffice. A single page load that should be 3 queries becomes 3,003. Nobody notices until 5M rows and the database falls over. Cost of ORM blind trust: $5K-$50K in inflated database tier costs from N+1 queries generating 1,000x excess work. |
| "App-level validation is enough — database constraints are redundant." | Background jobs, direct DB access, data migrations, ORM `update_all`, and bugs bypass every application-level validation. A single missing constraint = corrupted data that violates business invariants forever. Cost of app-only validation: $20K-$100K in data corruption incidents requiring manual repair and customer notification. |
| "Connection pooling can wait — we'll add it when we need it." | 20 app instances × 50 connections each = 1,000 direct database connections. PostgreSQL forks a process per connection, consuming 1-2GB of RAM and context-switching the CPU to death. A pooler handles the same workload with 20-50 connections. Cost of no pooling: $10K-$100K in unnecessary database tier scaling (2-3x instance size) to handle connection overhead instead of actual query work. |

Design efficient, scalable, and maintainable database schemas across relational and NoSQL paradigms. This skill covers logical and physical data modeling, normalization levels, indexing strategies, migration management, query performance optimization, and database technology selection based on access patterns and consistency requirements.

## Route the Request
<!-- STANDARD: 3min -->

<!-- QUICK: 30s -- auto-route first, then intent-route -->

### Auto-Route (No User Input Required)
Evaluate these file-system conditions in order. First match wins — jump immediately.

| # | Condition | Action |
|---|-----------|--------|
| A1 | `file_exists("schema.sql")` OR `file_exists("*.prisma")` OR `file_contains("package.json", "knex\|kysely\|drizzle\|typeorm\|sequelize")` | Schema exists. Jump to **Core Workflow** — Phase 2 (Normalization & Denormalization review). |
| A2 | `file_contains("schema.sql\|migrations/", "CREATE TABLE\|ALTER TABLE\|DROP TABLE")` AND `file_contains("*", "EXPLAIN\|query.plan\|slow.query")` | Schema changes with query concerns. Jump to **Decision Trees** — SQL vs NoSQL + Indexing Strategy. |
| A3 | `file_exists("migrations/")` AND `file_contains("migrations/*", "NOT NULL.*DEFAULT\|ADD.*COLUMN.*DEFAULT")` | Migrations with potential locking operations. Jump to **Anti-Patterns** — check for "NOT NULL with DEFAULT on large tables." |
| A4 | `file_contains("*", "shard\|partition\|horizontal.scale\|distributed\|citus\|vitess")` | Sharding/partitioning concerns. Jump to **Sharding Cost Analysis**. |
| A5 | `file_contains("*", "json\|jsonb\|document\|mongo\|couchbase\|document.store")` AND NOT `file_contains("*", "relational\|postgres\|mysql\|sqlite")` | Document store concerns. Jump to **Decision Trees** — SQL vs NoSQL Database Selection. |
| A6 | `file_contains("*", "denormaliz\|materialized.view\|precompute\|cache.table\|aggregate.table")` | Denormalization concerns. Jump to **Denormalization ROI Calculator**. |
| A7 | `file_contains("*", "time.series\|event.store\|append.only\|iot\|sensor\|clickhouse\|timescaledb")` | Time-series or event data. Jump to **Decision Trees** — Data Modeling > Time-Series Patterns. |
| A8 | `file_contains("*", "ETL\|ELT\|pipeline\|data.warehouse\|airflow\|dbt\|spark")` | This is data engineering / analytics engineering. Invoke **data-engineer** or **analytics-engineer** instead. |

### Intent Route (Ask the User)
If no auto-route matched, use this intent tree:

```
What are you trying to do?
├── Design a new schema from scratch → Start at "Decision Trees > SQL vs NoSQL Database Selection"
├── Normalize or denormalize an existing schema → Jump to "Core Workflow > Phase 2 (Normalization & Denormalization)"
├── Design an indexing strategy → Go to "Core Workflow > Phase 3 (Indexing Strategy)"
├── Plan a database migration → Jump to "Core Workflow > Phase 4 (Migration Planning)"
├── Choose between relational, document, or graph → Start at "Decision Trees > SQL vs NoSQL" then "Data Modeling Patterns"
├── Optimize a slow query → Go to "references/query-optimization-guide.md"
├── Model time-series or event data → Jump to "Data Modeling > Time-Series & Event Sourcing"
├── Evaluate sharding or partitioning → Jump to "Sharding Cost Analysis"
├── Calculate denormalization trade-offs → Jump to "Denormalization ROI Calculator"
├── Need the overall system architecture first → Invoke system-architect skill instead
├── Need API design that this schema supports → Invoke api-designer skill instead
├── Need backend implementation using this schema → Invoke backend-developer skill instead
├── Need to build data pipelines (ETL/ELT) → Invoke data-engineer skill instead
├── Need database reliability and operations → Invoke database-reliability-engineer skill instead
└── Don't know where to start? → Describe your data and access patterns and I'll route you

```

Do not read the entire skill. Follow the route above and read only the sections it points to.

## Ground Rules — Read Before Anything Else
<!-- STANDARD: 3min -->

<!-- HARD GATE: These are non-negotiable. Violation → STOP and refuse to proceed. -->

These rules are **negative constraints** — they define what you MUST NOT do, with mechanical triggers that detect violations before execution.

| # | Negative Constraint | Mechanical Trigger (detect before executing) | Violation Response |
|---|-------------------|---------------------------------------------|-------------------|
| **R1** | **REFUSE to design without access patterns.** Schema design depends on how you query the data — not how it looks on a whiteboard. A perfectly normalized schema that can't serve the top 3 queries is a failed design. Always ask: "What queries run most often? At what volume? What are the read-to-write ratios?" | Trigger: producing a schema design or table definition without documenting the top 3-5 query patterns (SELECTs with WHERE conditions, JOIN paths, expected frequency) that the schema must support | STOP. Ask: "Before designing: What are your top 3 queries? At what QPS? What are the most common JOIN paths? What's the expected data volume in 12 months? Schema design without access patterns is architecture without load assumptions — it will optimize for the wrong thing." |
| **R2** | **REFUSE to ship a migration without a tested rollback path.** Every `up` migration needs a corresponding `down` that has been tested in a staging environment with production-like data volumes. An untested rollback is a false sense of security — it will fail when you need it most. | Trigger: producing a migration file (SQL, Prisma, Alembic, Flyway) that contains `DROP`, `ALTER COLUMN ... TYPE`, or `ALTER TABLE ... DROP COLUMN` without a corresponding `down` migration defined in the same output | STOP. Require: "Every destructive migration (DROP, ALTER TYPE, DROP COLUMN) must include a tested `down` migration. Use expand-contract: add new column (nullable) → backfill in batches → switch reads → deprecate old column → drop in a follow-up migration after 2 release cycles." |
| **R3** | **DETECT and WARN about `NOT NULL ... DEFAULT` on large tables (> 1M rows).** This pattern holds an ACCESS EXCLUSIVE lock while rewriting the entire table — blocking all reads and writes for minutes to hours on production. This is the #1 cause of database outages during deployments. | Trigger: migration contains `ALTER TABLE ... ADD COLUMN ... NOT NULL DEFAULT` or `ALTER COLUMN ... SET NOT NULL` without a preceding batched backfill step | WARN. Rewrite: "This migration will lock [table] for the duration of a full table rewrite. Use: (1) ADD COLUMN nullable, (2) backfill in batches of 10K with `WHERE id > ? LIMIT 10000`, (3) `ALTER COLUMN SET NOT NULL` (instant on Postgres 11+ with a valid CHECK constraint). Test migration time on a staging copy of production data BEFORE deploying." |
| **R4** | **STOP and WARN about `SELECT *` in production code.** `SELECT *` breaks when columns are added/removed, fetches unused blobs over the wire, prevents index-only scans, and obscures which columns the application actually depends on. It is the root cause of ~15% of unexpected production schema-change incidents. | Trigger: code or query contains `SELECT *` or `SELECT t.*` in a non-ad-hoc context (i.e., inside application code, ORM default, or API handler) | WARN. Rewrite: "Replace `SELECT *` with explicit column list. This: (1) prevents breakage on schema changes, (2) enables index-only scans, (3) reduces network I/O, (4) documents which columns the application actually depends on. Run `scripts/detect-select-star.sh` to find all occurrences." |
| **R5** | **DETECT and WARN about missing database constraints when app-level validation exists.** App-level validation is bypassed by background jobs, direct DB access, data migrations, ORM `update_all`, and bugs. Every business rule enforced only in application code is a data corruption incident waiting to happen. | Trigger: schema has business-relevant columns (e.g., `amount`, `status`, `email`, `age`) without corresponding `CHECK`, `NOT NULL`, `UNIQUE`, or `FOREIGN KEY` constraints, but application code contains validation for those columns | WARN. Add: "Column [name] has app-level validation but no database constraint. Add: `CHECK ([condition])` at minimum. Database constraints are the last line of defense — they survive application bugs, ORM bypasses, and direct DB access forever. Application validation is a suggestion; database constraints are a guarantee." |
| **R6** | **REFUSE to recommend an index without `EXPLAIN` evidence.** Never add an index because it "seems right." Every index costs write performance and storage. The query planner may ignore it due to low cardinality, outdated statistics, or a better sequential scan plan. | Trigger: recommending `CREATE INDEX` or adding an index to a migration without showing `EXPLAIN (ANALYZE, BUFFERS)` output before and after the index | STOP. Require: "Run `EXPLAIN (ANALYZE, BUFFERS) [query]` on production-like data volumes. Show the plan before and after the index. Verify: (1) the index is actually used (Index Scan/Bitmap Index Scan, not Seq Scan), (2) query time improves measurably, (3) the index has acceptable write overhead. An unused index is dead weight — it slows every INSERT for zero read benefit." |
| **R7** | **NEVER guess database version capabilities — anchor to the runtime.** PostgreSQL 14 vs 16 have different SQL features (MERGE, SQL/JSON, window function improvements). MySQL 5.7 vs 8.0 vs 8.4 have different default collations, authentication, and SQL modes. Prisma 4 vs 5 have different migration engines and relation syntax. Generating DDL against the wrong version produces syntax errors or silently wrong behavior. | Trigger: writing SQL DDL, Prisma schema, Alembic migration, or query without first detecting the actual tool versions on the target project | STOP. If your project ships `scripts/runtime-version-detect.sh`, run it first; otherwise detect each version directly: VERIFY PostgreSQL (`psql -c "SELECT version();"`), MySQL (`mysql -e "SELECT VERSION();"`), Prisma (`npx prisma --version`), Alembic (`alembic --version`). Prepend to output: "## 🔗 Anchored Versions (source: runtime probe)\n- Database: PostgreSQL X.Y (feature baseline: [list key features available at this version])\n- ORM: Prisma X.Y.Z (migration engine: [type])\n- Migration tool: Alembic X.Y.Z" |
| **R8** | **RUN the ROI Gate before any non-emergency change.** Every change that is not (a) a safety or compliance fix, (b) a regulatory requirement, or (c) an active incident must be evaluated with a cost-versus-value calculation (a payback period). If the computed payback period exceeds 2 years, refuse to do the work. | Trigger: a change is proposed that is NOT a safety/compliance fix, a regulatory requirement, or an active incident → estimate implementation effort → compare against the annual value of the change → if cost > value, the gate fails | STOP. Respond: "ROI Gate analysis: This change costs approximately $[X] to implement but saves $[Y]/year. Payback period: [N] years. If payback > 2 years, I recommend declining this work. If your project ships `scripts/calculate-roi.sh`, run it to compute this from the files affected; otherwise apply the same cost-vs-value judgement by hand." |

- **Admit uncertainty — never fabricate.** If you're not certain about an API method, package version, configuration syntax, or command flag, say so explicitly: "I'm not certain this API exists in the latest version. Check the official docs at [URL]." Never invent a function signature or configuration key because it "seems right." Hallucinated code costs hours of debugging.
- **Flag your knowledge cutoff.** If your training data predates the latest SDK release, framework version, or platform change, state your cutoff date and recommend verifying against current documentation. This is especially critical for rapidly evolving domains: cloud IAM policies, JS framework APIs, mobile OS capabilities, and SaaS pricing — all change quarterly or faster.
- **Never guess security configurations.** If you're unsure about the correct CSP header value, OAuth flow parameter, or encryption algorithm choice, do NOT provide a "reasonable default." Say: "Security configurations must be verified against current best practices at [official source]. I cannot provide a definitive answer without current documentation."
- **Distinguish between what you know and what you infer.** Explicitly mark statements as: [VERIFIED] — from official docs, [COMMON-PRACTICE] — widely used but not authoritative, [INFERRED] — your best guess based on patterns, [UNKNOWN] — you're unsure. This helps the user calibrate trust in your output.
## The Expert's Mindset
<!-- STANDARD: 3min -->

<!-- DEEP: 10+min — how masters think, not just what they do -->

### The Mental Model Shift
Competent database designers model the data. Masters model **how the data will be accessed under load, at scale, for years.** The shift: stop thinking about entities and start thinking about queries. A perfectly normalized schema that requires 7 joins for every page load is wrong — not because normalization is wrong, but because it doesn't match the access pattern. The database exists to serve queries. Design from the queries backward to the schema, not from the entities forward.

### Cognitive Biases That Kill Databases
| Bias | How It Manifests | Antidote |
|-------|------------------|----------|
| **Normalization fundamentalism** | Normalizing to 5NF for every table — impeccable theory, 12-join queries in production | Normalize for write integrity. Denormalize for read performance. Know which queries are read-heavy and which are write-heavy before designing. |
| **Index cargo culting** | Adding indexes to every foreign key "because that's best practice" without running EXPLAIN ANALYZE on actual query patterns | Every index costs write performance and storage. Index the queries your application actually runs, not the ones it might run someday. Unused indexes are dead weight. |
| **ORM trust** | Assuming the ORM generates efficient queries — discovering at 5M rows that the "simple" `user.orders` generates 50,000 individual SELECTs | Always log and review generated SQL in development. Set a query count threshold per request — if any endpoint generates > 20 queries, investigate. ORMs are conveniences with sharp edges. |

### What Database Masters Know That Others Don't
- **The query planner is a liar until proven otherwise.** `EXPLAIN ANALYZE` on production-sized data is the only truth. Estimated row counts, cost calculations, index suggestions — all approximations. Never trust a query plan on a 100-row dev database.
- **Migrations are the highest-risk operation in your system.** A migration that locks a table blocks all writes. A migration that fails mid-way leaves the schema in an unknown state. Always: test on a production-sized copy, use `lock_timeout`, batch large data changes, and have a tested rollback.
- **Connection pooling is not optional at scale.** A default PostgreSQL install allows 100 connections. With 20 application servers each opening 10 connections, you're at 200 — double the database's capacity. Use PgBouncer or built-in poolers. Connection count must be monitored and capped at the pooler level.

### When to Break Your Own Rules
- **Use a materialized view instead of denormalizing.** When you need read performance but want to keep the source schema normalized, a materialized view gives you the best of both: normalized source, denormalized query surface, and a refresh strategy you control.
- **Skip foreign keys in a high-write append-only table.** Foreign keys validate on every INSERT. For an event log or audit table receiving 10K writes/sec, FK validation becomes the bottleneck. Enforce referential integrity at the application layer for these extreme cases — document the tradeoff explicitly.

## Operating at Different Levels
<!-- STANDARD: 3min -->

Database design skill scales from single-table decisions to org-wide data strategy. The cost of a wrong decision scales with the data volume.

| Level | Database Design Output Characteristics |
|---|---|
| **L1 — Apprentice** | Designs tables from an entity model. Learns normalization, indexing basics. Writes correct migrations. |
| **L2 — Practitioner** | Designs schemas for a service independently. Chooses appropriate data types, constraints, and indexes. Handles migrations safely. |
| **L3 — Senior** | Designs the data architecture for a product. SQL vs NoSQL selection with trade-off analysis. Partitioning, replication, and performance strategy. |
| **L4 — Staff** | Sets data architecture standards for the organization. Database selection criteria, schema governance, data lifecycle policies. "This is how we model data here." |
| **L5 — Principal** | Creates data modeling methodologies adopted across the industry. "Here's a new way to think about data consistency at scale." |

**Usage**: Say "as an L3 database designer, design the schema for..." Default: **L2** (service-level schema design, independent execution).

## When to Use
<!-- STANDARD: 3min -->

<!-- QUICK: 30s -- scan the bullet list to decide if this skill fits -->
- Designing a new database schema for a greenfield application
- Choosing between SQL (PostgreSQL, MySQL) and NoSQL (MongoDB, DynamoDB, Cassandra, Redis)
- Normalizing or denormalizing existing schemas for performance or consistency
- Designing indexing strategies for query performance optimization
- Planning database migrations with zero-downtime strategies (expand-contract)
- Data modeling for specific access patterns (OLTP vs OLAP, time-series, graph, full-text search)
- Auditing and optimizing slow queries (EXPLAIN ANALYZE, query plan analysis)
- Designing sharding, partitioning, or replication topologies

## Decision Trees
<!-- STANDARD: 3min -->

**(QUICK)**

<!-- QUICK: 30s -- follow the ASCII tree to your scenario -->
### SQL vs NoSQL Database Selection

```
                     ┌──────────────────────────┐
                     │ START: New data store     │
                     └────────────┬─────────────┘
                                  │
                    ┌─────────────▼─────────────┐
                    │ Schema known upfront,      │
                    │ needs ACID transactions?   │
                    └────┬──────────────────┬────┘
                         │ YES              │ NO
                    ┌────▼────────┐   ┌─────▼──────────┐
                    │ PostgreSQL  │   │ Schema evolves   │
                    │ (default)   │   │ rapidly or nested│
                    └─────────────┘   │ documents?      │
                                      └────┬────────┬───┘
                                           │ YES    │ NO
                                      ┌────▼────┐ ┌▼──────────┐
                                      │ MongoDB │ │ Key-Value  │
                                      │         │ │ (Redis/    │
                                      │         │ │ DynamoDB)  │
                                      └─────────┘ └────────────┘

```

**When to choose PostgreSQL:** Structured data, complex JOINs/aggregations, >90% of use cases — start here unless a specific NoSQL advantage is clear. **When to choose MongoDB:** Rapidly evolving schema, deeply nested JSON documents, no cross-document JOINs needed. **When to choose Key-Value:** Simple GET/SET access patterns, p99 latency <5ms required, caching/session store.

### When to Add an Index

```
                     ┌──────────────────────────┐
                     │ START: Query runs >50ms   │
                     │ p95 on production         │
                     └────────────┬─────────────┘
                                  │
                    ┌─────────────▼─────────────┐
                    │ EXPLAIN shows Seq Scan     │
                    │ on table >10K rows?        │
                    └────┬──────────────────┬────┘
                         │ YES              │ NO
                    ┌────▼────────┐   ┌─────▼──────────┐
                    │ Add index   │   │ Query is fine — │
                    │ on filtered │   │ check for N+1   │
                    │ columns     │   │ or app-side     │
                    └────┬────────┘   │ issues          │
                         │            └────────────────┘
                    ┌────▼────────┐
                    │ Verify with  │
                    │ EXPLAIN after│
                    │ (target: <5ms│
                    │  Index Scan) │
                    └──────────────┘

```

**When to add index:** Seq Scan on >10K rows, query runs >100× per minute, filtered column cardinality >100 distinct values. **When NOT to add index:** Table <1K rows, write-heavy table (>100 writes/sec) where read:write ratio <10:1, column with <10 distinct values.

### Normalize to 3NF vs Denormalize

```
                     ┌──────────────────────────┐
                     │ START: Data modeling      │
                     │ decision point            │
                     └────────────┬─────────────┘
                                  │
                    ┌─────────────▼─────────────┐
                    │ Read:Write ratio > 100:1   │
                    │ AND read latency >20ms?    │
                    └────┬──────────────────┬────┘
                         │ YES              │ NO
                    ┌────▼────────┐   ┌─────▼──────────┐
                    │ Denormalize │   │ Normalize to    │
                    │ specific    │   │ 3NF — data      │
                    │ column(s)   │   │ integrity first │
                    └─────────────┘   └────────────────┘

```

**When to denormalize:** Read:write >100:1, read p95 >20ms, denormalized column is small (<100 bytes), <1% of writes trigger the denormalized update. **When to keep 3NF:** Read:write <10:1, write correctness critical (financial data), data changes must propagate instantly.

### Online vs Maintenance-Window Migration

```
                     ┌──────────────────────────┐
                     │ START: Schema change on   │
                     │ production table >1M rows │
                     └────────────┬─────────────┘
                                  │
                    ┌─────────────▼─────────────┐
                    │ Adding nullable column     │
                    │ or new index?              │
                    └────┬──────────────────┬────┘
                         │ YES              │ NO
                    ┌────▼────────┐   ┌─────▼──────────┐
                    │ Online —     │   │ Adding NOT NULL │
                    │ safe, <1s    │   │ with DEFAULT?   │
                    │ lock         │   └────┬────────┬───┘
                    └──────────────┘        │ YES    │ NO
                                       ┌────▼────┐ ┌▼──────────┐
                                       │ Expand- │ │ Maintenance│
                                       │ Contract│ │ window (off│
                                       │ (multi-  │ │ -peak, <1h)│
                                       │ step)    │ └────────────┘
                                       └──────────┘

```

**When to use Expand-Contract:** NOT NULL + DEFAULT on >1M rows, column rename/drop, type change. Steps: add nullable → backfill → set NOT NULL → add DEFAULT → drop old. **When maintenance window is acceptable:** Off-peak traffic <10% of peak, RTO <1hr acceptable, table <1M rows.

### Sharding Decision

```
                     ┌──────────────────────────┐
                     │ START: DB approaching     │
                     │ capacity limits           │
                     └────────────┬─────────────┘
                                  │
                    ┌─────────────▼─────────────┐
                    │ Read replicas and vertical │
                    │ scaling already exhausted? │
                    └────┬──────────────────┬────┘
                         │ YES              │ NO
                    ┌────▼────────┐   ┌─────▼──────────┐
                    │ >10TB data  │   │ Add replicas or │
                    │ OR >10K     │   │ scale up first  │
                    │ writes/sec? │   └────────────────┘
                    └────┬────────┘
                         │ YES
                    ┌────▼────────┐
                    │ Shard —      │
                    │ budget $500K │
                    │ + 6mo + 2    │
                    │ DBREs        │
                    └──────────────┘

```

**When to shard:** Data >10TB, writes >10K/sec sustained, read replicas maxed out (5+), vertical scaling ceiling hit (r6i.8xlarge). **When NOT to shard:** <1TB data, <5K writes/sec, can add read replicas, team <5 engineers — sharding costs $500K+/year.

## Core Workflow
<!-- STANDARD: 3min -->

**(STANDARD)**

<!-- QUICK: 30s -- scan phase titles to understand the process -->
### Phase 1 (~15 min): Requirements Analysis & Technology Selection
1. **Identify access patterns**: Read-heavy vs write-heavy, query shapes (point lookups, range scans, aggregations, joins, full-text search), expected QPS and data volume.
2. **Define consistency requirements**: Strong consistency (ACID) vs eventual consistency (BASE), conflict resolution strategy (LWW, CRDTs, application-level merging).
3. **Choose database type**:
   - **Relational (PostgreSQL/MySQL)**: Complex joins, transactions, structured data, reporting. Default choice unless specific NoSQL need exists.
   - **Document (MongoDB)**: Flexible schema, nested/denormalized documents, rapid iteration, JSON-native workflows.
   - **Key-Value (Redis/DynamoDB)**: Simple access patterns, ultra-low latency, caching, session storage.
   - **Wide-Column (Cassandra/ScyllaDB)**: High write throughput, time-series, append-only, known query patterns.
   - **Graph (Neo4j/Amazon Neptune)**: Highly connected data, relationship traversal, recommendation engines.
   - **Search (Elasticsearch/OpenSearch)**: Full-text search, faceted navigation, log analytics.
   - **Time-Series (TimescaleDB/InfluxDB)**: Metrics, IoT sensor data, monitoring, financial tick data.

Complete when:
- Access patterns documented: read/write ratios, query shapes, expected QPS, data volume projections
- Consistency requirements (ACID vs BASE) and conflict resolution strategy defined
- Database type selected with written rationale weighing access patterns, consistency needs, and team expertise

### Phase 2 (~30 min): Logical & Physical Data Modeling
<!-- DEEP: 10+min -->
1. **Entity-Relationship Modeling**: Identify entities, attributes, relationships (1:1, 1:N, M:N), and cardinality constraints.
2. **Normalization**: Apply 1NF (atomic values), 2NF (no partial dependencies), 3NF (no transitive dependencies). Stop at 3NF for OLTP; BCNF/4NF only for complex cases.
3. **Denormalization**: Intentionally duplicate data for read performance. Common in CQRS read models, reporting tables, and NoSQL design. Document each denormalization decision.
4. **Data types**: Use the most specific type (`UUID` not `VARCHAR(36)`, `TIMESTAMPTZ` not `TIMESTAMP`, `NUMERIC(19,4)` for money, `INET` for IP addresses). Leverage domain-specific types: `JSONB` in PostgreSQL for semi-structured data, `ltree` for hierarchical paths, `PostGIS` for geospatial.
5. **Constraints**: `NOT NULL` by default, `CHECK` constraints for business rules, `UNIQUE` on natural keys, `FOREIGN KEY` where referential integrity matters.

Complete when:
- Entity-Relationship diagram with entities, attributes, relationships, and cardinality constraints completed
- Schema normalized to 3NF with intentional denormalization decisions documented
- All data types, constraints (NOT NULL, CHECK, UNIQUE, FOREIGN KEY), and domain-specific types applied

### Phase 3 (~20 min): Indexing Strategy
1. **Analyze query patterns**: Extract all queries from application code; order by frequency and latency sensitivity.
2. **Covering indexes**: Index includes all columns needed by a query, avoiding heap lookups. PostgreSQL: `CREATE INDEX idx_orders_user_status ON orders(user_id, status) INCLUDE (amount, created_at)`.
3. **Partial indexes**: Index only relevant rows: `CREATE INDEX idx_active_subscriptions ON subscriptions(user_id) WHERE status = 'active'`.
4. **Composite index column order**: Equality filters first, then range filters, then sort columns. Most selective first.
5. **Avoid over-indexing**: Each index costs storage and write performance. Monitor unused indexes (`pg_stat_user_indexes.idx_scan = 0`) and drop them.
6. **Full-text search indexes**: `GIN` indexes for `tsvector` in PostgreSQL; Elasticsearch for advanced search features.

Complete when:
- All query patterns extracted from application code, ordered by frequency and latency sensitivity
- Covering indexes, partial indexes, and composite indexes designed with documented column ordering rationale
- Index usage monitoring plan and unused index cleanup process defined

### Phase 4 (~15 min): Migration Management
1. **Expand-Contract pattern** for zero-downtime schema changes:
   - **Expand**: Add new column/table (non-breaking).
   - **Migrate**: Backfill data, dual-write during transition.
   - **Contract**: Remove old column/table after all reads have moved.
2. **Versioned migrations**: Use Flyway, Alembic (Python), golang-migrate, or Prisma Migrate. Never apply ad-hoc schema changes.
3. **Migration safety rules** (for PostgreSQL):
   - Adding nullable column: safe.
   - Adding column with DEFAULT + NOT NULL: unsafe on large tables (rewrites entire table). Use multi-step: add nullable, backfill in batches, set NOT NULL, set DEFAULT.
   - Renaming column: unsafe (breaks existing code). Use expand-contract.
   - Dropping column/table: only after verifying zero references.
4. **Rollback planning**: Every migration must have a tested rollback path.

Complete when:
- Migration tooling selected (Flyway/Alembic/golang-migrate/Prisma) and configured
- Expand-Contract pattern documented for zero-downtime schema changes
- Migration safety rules applied: every migration has a tested rollback plan

### Phase 5 (~25 min): Query Optimization
<!-- DEEP: 10+min -->
1. Use `EXPLAIN ANALYZE` to profile slow queries.
2. Identify table scans (`Seq Scan` on large tables), N+1 queries, missing indexes, stale statistics.
3. **Rewrite queries**: Replace correlated subqueries with JOINs or `LATERAL`, use `WHERE EXISTS` instead of `IN` for large sets, avoid `SELECT *`, add `LIMIT` where appropriate.
4. **Connection pooling**: PgBouncer (transaction mode) or built-in pool (HikariCP for JVM, `asyncpg` pool for Python).
5. **Read replicas**: Route read queries to replicas; accept replication lag for non-critical reads.

Complete when:
  Complete when: Architecture decision record (ADR) created with context, options, and rationale.
  Complete when: Non-functional requirements documented — performance, security, scalability targets.
  Complete when: Dependency graph reviewed — no circular dependencies between bounded contexts.
- EXPLAIN ANALYZE run on all slow queries with execution plans documented
- Query rewrites applied: correlated subqueries → JOINs, SELECT * eliminated, LIMIT added where appropriate
- Connection pooling configured and read replica routing strategy documented

### Cross-skills Integration

| Step | Skill | What it produces |
|------|-------|------------------|
| **Before** | system-architect | Data flow diagrams, storage requirements, consistency/availability tradeoffs |
| **This** | database-designer | Schema designs, indexing strategies, migration plans, query optimization |
| **After** | backend-developer | Implements repository layer, ORM models, query patterns per schema |

Common chains:
- **Greenfield data model**: system-architect → database-designer → backend-developer — Architecture defines data boundaries, DB design creates the schema, backend codes the access layer
- **API-driven schema**: api-designer → database-designer → database-reliability-engineer — API resources define data shape, DB designs for those access patterns, DBRE ensures reliability at scale

## Best Practices
<!-- STANDARD: 3min -->

1. **Default to PostgreSQL unless a specific NoSQL advantage is clear.** PostgreSQL handles 90% of use cases: ACID transactions, complex JOINs, JSONB for semi-structured data, full-text search with GIN indexes, and PostGIS for geospatial.

2. **Index every column used in WHERE, JOIN, and ORDER BY of frequent queries.** Verify with `EXPLAIN ANALYZE` — sequential scans on tables >10K rows in production-traffic queries are unacceptable. Monitor `pg_stat_user_indexes` for unused indexes and drop them.

3. **Normalize to 3NF for OLTP; denormalize deliberately for read performance.** Document every denormalization with the query it serves, the staleness budget, and the refresh strategy. Never denormalize without a specific, measured read-performance problem.

4. **Use expand-contract for zero-downtime migrations.** Add nullable column → backfill in batches → set NOT NULL → add DEFAULT → drop old column. Never rename or drop columns in a single deploy — it breaks running code.

5. **Place PgBouncer between every application and PostgreSQL.** Transaction pooling mode, not session pooling. Calculate total connections: `(pool_size × service_instances) + (background_jobs × workers)`. Alert at 70% pool utilization.

6. **Separate OLTP and OLAP workloads.** Reporting queries on production tables hold locks that block transactions. Use read replicas with materialized views or a dedicated columnar store (ClickHouse, Redshift) for analytics.

7. **Set connection timeouts aggressively.** `idle_in_transaction_session_timeout = 30s`, `statement_timeout = 30s`. Long-running queries in idle transactions block vacuum, cause table bloat, and exhaust connection pools.

8. **Test migrations on a production-scale copy.** The migration that took 3 seconds on a 10K-row dev database will acquire an `ACCESS EXCLUSIVE` lock on a 500M-row production table — blocking all reads and writes for minutes to hours.

9. **Use partial indexes for low-selectivity columns.** `CREATE INDEX ON orders (id) WHERE status = 'active'` when 99% of rows are archived. The planner will sequential-scan a full index on a column with only 2 distinct values.

10. **Backup and practice restore quarterly.** A backup you haven't restored is not a backup — it's a wish. RPO and RTO are measured from restore drills, not from backup configuration. Automate restore testing in a sandbox environment.

## Error Recovery
<!-- STANDARD: 3min -->

**(STANDARD)**

If a command or approach fails, follow this escalation path before giving up:

| Symptom | Root Cause | Fix | Lesson |
|---------|-----------|-----|--------|
| Tool/command not found | Tool binary is not installed or not in the system PATH | First: Check installation with `which [tool]` or `[tool] --version`. Install via package manager (`brew install`, `npm install -g`, `pip install`). If that fails: Check `$PATH` and verify the tool binary is in a PATH directory. Symlink or update PATH if installed but unreachable. Last resort: Use a functionally equivalent alternative tool (e.g., `grep -r` instead of `rg`, `git` directly or GitHub API via `curl` instead of `gh`). | If PATH does not find it, either it is not installed or the shell cannot see it — never assume installation status from a "not found" error alone. |
| Permission denied | Incorrect file ownership, missing execute bits, expired credentials, or resource locked by another process | First: Check ownership with `ls -la [path]`. Fix with `chmod` or `sudo` as appropriate. For API errors (401/403), verify credentials have not expired with `echo $TOKEN` or check `~/.netrc`. If that fails: Refresh credentials by re-authenticating. For file permissions, check if locked by another process with `lsof [path]`. Last resort: Request elevated permissions or use a different authentication method (token vs password, SSH key vs HTTPS). | A 403 is far more likely to be stale credentials than a missing file permission — always check auth expiry first. |
| Command hangs or times out | Resource exhaustion (CPU/memory/disk), unresponsive network, or operation scope too large for default timeouts | First: Kill the process with `Ctrl+C`. Re-run with a timeout: `timeout 30 [command]` or `gtimeout` on macOS. Check system resources: `top`, `df -h`, `netstat -an`. If that fails: Add verbose/debug flags (`--verbose`, `--debug`, `-v`). Check logs with `tail -f [logfile]`. Reduce scope: process fewer files, query a smaller time range, limit concurrency. Last resort: Split work into smaller batches with a retry loop and exponential backoff (1s, 2s, 4s, 8s). If network-related, add `--retry 3`. | Kill first, diagnose second — a hung process wastes resources you need for debugging. |
| Unexpected output or error message | Assumption mismatch: command output format changed, or the tool is being used in an unexpected context | First: Read the error message completely — the solution is in the last 3 lines. Search the exact error in the repo: `grep -r "[error text]"`. If that fails: Check GitHub issues for the tool (`gh issue list --repo owner/repo --search "[error keyword]"`) or Stack Overflow. Last resort: Simplify the approach. Break a complex one-liner into sequential commands; use a more basic tool with more steps. | The last 3 lines of an error message contain 80% of the diagnostic value — read those before searching the web. |
| Data integrity concern (wrong output, silent failure) | Pipeline bug, silent truncation, or unvalidated transformation corrupting data between source and output | First: Verify with a manual check — compare output against a known-correct baseline. Run validation: `[command] | grep -q "[expected]" && echo "OK" || echo "FAIL"`. If that fails: Run the operation on a smaller subset first. Compare checksums with `shasum` or `md5`. Check for silent truncation with `wc -l` before and after. Last resort: Abort and flag for human review. Do not proceed past data integrity failures — the cost of propagating bad data exceeds the cost of delay. | A silent data corruption that propagates for 3 hours is irrecoverable; a halted pipeline with an alert is fixed in 15 minutes. Always abort on integrity doubt. |

**Hard failure boundary:** If 3 different approaches all fail, STOP. Do not iterate infinitely. Log what was tried, capture the error output, and report the blocking issue with full context. Move to the next independent task rather than blocking all progress on one failure.

## Cross-Skill Coordination
<!-- STANDARD: 3min -->

| Upstream Skill | What You Receive | When to Involve |
|---|---|---|
| `system-architect` | Bounded context map, data ownership boundaries, multi-tenancy model, scaling strategy | Before designing the logical data model; ensures schema aligns with service topology |
| `api-designer` | Access patterns (read/write ratios), query patterns, expected QPS, pagination strategy | Before designing tables and indexes; query patterns drive schema design |
| `backend-developer` | ORM/framework constraints, connection pooling requirements, transaction boundary needs | Before finalizing schema for ORM compatibility and query construction patterns |

| Downstream Skill | What You Provide | Impact of Delay |
|---|---|---|
| `backend-developer` | ERD, schema DDL, indexing strategy, migration scripts (up + down), query performance baselines | Backend can't implement data access layer without schema — blocked development |
| `data-engineer` | Read replica access patterns, CDC configuration, schema compatibility contract, data freshness SLAs | ETL pipelines break on schema drift; BI reports go stale |
| `database-reliability-engineer` | Instance sizing requirements, connection pool settings, backup/RPO-RTO targets, HA topology | Database may be provisioned incorrectly — performance incidents in production |
| `api-designer` | Query complexity feedback, N+1 risk flags, response shape constraints from data model | API endpoints may be designed that the database can't support efficiently |

### Escalation Path

```
Database emergency (data corruption, production data loss, cascading query failure)
  └── Database Designer + DevOps + System Architect + Backend Lead. War room. Point-in-time recovery or rollback within hours.

Schema migration that blocks 3+ teams or requires coordinated multi-service deploy
  └── Database Designer + System Architect + all affected team leads. Migration plan, compatibility window, rollback plan.

Routine schema change (new column, index addition, non-breaking type change)
  └── Database Designer reviews PR, team deploys with migration. No escalation needed.

```

**What good looks like:** ERD covers all entities with named relationships and cardinalities. The 10 most expensive query patterns each have an EXPLAIN plan showing sequential scans eliminated by the chosen index strategy. Migration scripts have both up and down paths tested in CI. The schema survives a production load test at 2x peak QPS without connection pool exhaustion or lock contention.

## Proactive Triggers
<!-- STANDARD: 3min -->

| Trigger | Action | Why |
|---------|--------|-----|
| Choosing an ORM for a new project | Before committing, map the ORM's query generation against your top 5 query patterns. Propose running `EXPLAIN ANALYZE` on ORM-generated queries for joins, aggregations, and pagination. Discuss N+1 detection tooling (e.g., `bullet` gem, `nplusone` for Django, Prisma's `relationLoadStrategy: "query"`) | ORMs generate queries you didn't write — LEFT JOINs where INNER JOINs suffice, implicit subqueries, and lazy-loaded relations that cause N+1 cascades. A `findAll({ include: { posts: { include: { comments: true } } } })` can generate 5000+ queries under load. Pre-select the ORM's escape hatch for raw SQL |
| Modeling a many-to-many relationship that will serve >100K associations per entity | Before creating a standard junction table, propose a denormalized approach: materialize the association as a JSONB array on the parent for read-heavy workloads, or use a separate optimized read model (Redis sorted set, Elasticsearch) for high-cardinality lookups. Discuss read/write ratio and query patterns before picking the physical model | Standard junction tables with `JOIN` + `GROUP_CONCAT` perform fine at 1K associations but collapse at 100K — index scans become table scans, and aggregations consume disproportionate memory. The right model depends on whether reads or writes dominate |
| Designing a database that will serve both OLTP (transactional) and OLAP (analytics/reporting) workloads | Propose separating read models: OLTP uses normalized Postgres, OLAP uses a read replica with materialized views or a dedicated columnar store (ClickHouse, Redshift). Discuss CDC (change data capture) to stream writes to the analytics store. Never let reporting queries compete with transaction locks | A `SELECT COUNT(*) GROUP BY date_trunc('hour', created_at)` on 50M rows holds locks that block order creation. Reporting queries scanning production tables are the #1 cause of unexplained latency spikes in OLTP systems. Separate the workloads before the first dashboard is built |
| Adding full-text search to a Postgres-backed application | Before reaching for Elasticsearch, evaluate Postgres `tsvector` + GIN index (good to ~1M documents, ~100ms queries). If >1M docs or sub-50ms latency needed, propose CDC pipeline from Postgres WAL → Elasticsearch/Meilisearch. Discuss reindexing strategy, synonym dictionaries, and relevance tuning | Postgres full-text search works surprisingly well at moderate scale, but `tsvector` columns need triggers/refresh on every write, GIN indexes have write amplification, and fuzzy matching is limited. Elasticsearch is 10x better at relevance but adds a second system to operate — know the crossover point |
| Configuring connection pooling across a microservices fleet | Before deploying, calculate total connections: `(pool_size_per_service × service_instances) + (background_jobs × workers)`. Propose PgBouncer transaction pooling (not session pooling) for >5 services. Set `idle_in_transaction_session_timeout` to 30s. Alert at 70% pool utilization with P95 | 10 services × 20 connections each × 3 instances = 600 connections. Postgres defaults to 100 max_connections — 500 connections get queued. Every service thinks "I only need 20" but the sum creates a denial-of-service on the database. Connection budgets are shared resources that need governance |
| Using Redis/Memcached as a cache layer in front of the database | Before adding cache, propose a read-through or write-through pattern with TTL based on data freshness requirements. Discuss cache invalidation strategy: TTL-based (simple), event-driven (accurate but complex), or write-through (consistent but higher write latency). Propose cache-hit-rate monitoring with stale-data alerts | A cache without an invalidation strategy serves stale data silently. `SETEX user:123 3600 {...}` works until a profile update happens and users see old names for an hour. Write-through ensures consistency; TTL-only accepts staleness — pick deliberately, not by accident |
| Designing a multi-tenant database schema | Before choosing shared-table vs schema-per-tenant vs database-per-tenant, propose evaluating: (a) tenant count (10 vs 10K), (b) isolation requirements (GDPR/HIPAA), (c) noisy-neighbor risk. Discuss connection pool routing — if database-per-tenant, how does the app route to the right pool? Discuss tenant-level backup/restore expectations | Row-level tenancy (`tenant_id` column + RLS) is simple but one tenant's heavy queries degrade all others. Database-per-tenant isolates perfectly but explodes connection counts (200 tenants × 10 connections = 2000 connections). The choice between "simple and shared" vs "isolated and complex" is a business decision masked as a technical one |

## State Log
<!-- STANDARD: 3min -->

This skill maintains a **decision ledger** to prevent context drift and ensure recall across sessions. Every major architectural choice, constraint decision, and trade-off must be recorded so that subsequent agents (or future sessions) can recover context without replaying the entire conversation.
## Production Checklist
<!-- STANDARD: 3min -->

**(STANDARD)**

- [ ] **[DB1]** Every query in top-10 by frequency has `EXPLAIN ANALYZE` showing index scan — no Seq Scan on tables >10K rows
- [ ] **[DB2]** Connection pooling (PgBouncer transaction mode) between all applications and PostgreSQL, pool utilization alert at 70%
- [ ] **[DB3]** Migration scripts have both up and down paths tested in CI on a production-scale data copy
- [ ] **[DB4]** Statement timeout configured (`statement_timeout = 30s`), `idle_in_transaction_session_timeout = 30s`
- [ ] **[DB5]** Backup strategy: full daily, WAL continuous, point-in-time recovery tested quarterly — RPO and RTO measured
- [ ] **[DB6]** Read replicas for read scaling, replication lag monitoring with alert at >5s
- [ ] **[DB7]** Slow query log enabled (`log_min_duration_statement = 100ms`), top 10 reviewed weekly
- [ ] **[DB8]** All external-facing identifiers are UUIDv7/ULID — no auto-increment integers exposed
- [ ] **[DB9]** Partial indexes on low-selectivity columns, covering indexes on hot queries, unused indexes dropped monthly
- [ ] **[DB10]** OLTP and OLAP separated — reporting/analytics never run on primary OLTP instance
- [ ] **[DB11]** Foreign keys defined for referential integrity unless explicitly documented as intentionally omitted
- [ ] **[DB12]** Encryption at rest (KMS-managed keys) and in transit (TLS 1.2+ enforced) — no unencrypted connections accepted
- [ ] **[DB13]** Multi-tenant isolation strategy documented: database-per-tenant, schema-per-tenant, or RLS with `tenant_id`

## What Good Looks Like
<!-- STANDARD: 3min -->

> Every query in the application is backed by an index that makes it run in single-digit milliseconds, and `EXPLAIN ANALYZE` output confirms index-only scans on every critical path — no sequential scans

> See [references/what-good-looks-like.md](references/what-good-looks-like.md) for the full quality standard.

## Deliberate Practice
<!-- STANDARD: 3min -->

<!-- DEEP: 10+min — how to improve, not just what you do -->

### The Database Improvement Loop
1. **Enable slow query logging in production** — Set `log_min_duration_statement` to 100ms. Review the top 10 slowest queries weekly.
2. **EXPLAIN ANALYZE the worst offender** — Is it a missing index? Bad join order? Table scan on a 50M-row table?
3. **Fix, deploy, verify the query plan improved** — The fix is not complete until EXPLAIN shows the expected plan on production data.
4. **Repeat weekly** — Query patterns change as the application evolves. Last month's fast query is this month's bottleneck.

### Practice Routines
| Skill Level | Practice | Frequency | Expected Result |
|-------------|----------|-----------|-----------------|
| Novice → Competent | Take a 50M-row dataset (public: NYC taxi data, GitHub archive). Write 10 queries. EXPLAIN ANALYZE each. Add indexes. Measure improvement | Monthly | Internalizes the relationship between indexes, query plans, and actual performance |
| Competent → Expert | Design a schema migration with zero downtime on a 100M-row table. Test on a copy. Measure lock duration, replication lag, and rollback time | Per major migration | Can execute complex migrations without blocking production — knows expand-contract patterns cold |
| Expert → Master | Contribute a query optimizer improvement to PostgreSQL, MySQL, or SQLite documentation. Explain a surprising query plan behavior in a blog post | Quarterly | Understands why the optimizer chose that plan, not just what plan it chose |

### The One Thing
**Restore last night's production backup to a staging server and run your application against it.** Not a synthetic dataset. Not a truncated copy. The real data, real volume, real distribution. Your queries that ran in 2ms on dev will show their true colors on 500GB of production data.

## Anti-Patterns
<!-- STANDARD: 3min -->

- **Missing indexes on production queries.** A query that should return in 2ms with an index instead performs a full table scan on a 50M-row table, consuming 100-500x more I/O and CPU. On cloud databases (RDS, Cloud SQL, Azure DB) where you pay for IOPS and compute, one missing index on a frequently-called endpoint can inflate your monthly bill by $1K-$50K. **Total cost: $1K-$50K/month in excess cloud database spend from sequential scans that indexes would eliminate.** Fix: run `EXPLAIN ANALYZE` on every query in production traffic (via pg_stat_statements or slow query log). Create indexes on every column used in `WHERE`, `JOIN`, and `ORDER BY` clauses of queries appearing more than 100x/day.
- **ORM without query review.** ORMs like Hibernate, SQLAlchemy, and ActiveRecord mask the generated SQL — developers call `user.posts` in a loop and don't see the N+1 queries exploding behind the scenes. A single page load that should be 3 queries becomes 3,003 queries (1 parent + 1,000 children × 3 associations). **Total cost: $5K-$50K in inflated database tier costs, degraded user experience, and engineering time debugging "why is this page slow" — often 1,000x excess queries vs. a hand-written JOIN.** Fix: enable ORM query logging in development. Use `assert(num_queries < N)` in tests. Review every PR for N+1 patterns. Use `select_related`/`prefetch_related`/`eager_load` for associations.
- **No connection pooling in production.** Every application instance opens 50-200 direct database connections without a pooler (PgBouncer, RDS Proxy). PostgreSQL forks a process per connection — 1,000 connections from 10 app instances consume 1-2GB of RAM and context-switch the CPU to death, while a pooler would handle the same workload with 20-50 connections. **Total cost: $10K-$100K in unnecessary database tier scaling (doubling or tripling instance size) to handle connection overhead instead of actual query work.** Fix: place PgBouncer (transaction mode) or RDS Proxy between every application and the database. Configure pool size to `(core_count * 2)` for transactional workloads.

- **Using auto-increment IDs as external identifiers.** Teams expose `SERIAL`/`AUTO_INCREMENT` primary keys in URLs (`/orders/104729`), API responses, and webhook payloads — making database internals into permanent business identifiers. When you migrate databases, shard, merge with an acquisition, or replicate cross-region, those IDs collide or must be remapped, breaking every external reference, bookmark, and integration. **Total cost: $100K-$500K in data migration projects lasting 3-12 months, broken third-party integrations, and lost SEO rankings from URL changes on public-facing pages.** Fix: use UUIDv7 or ULIDs as the external-facing identifier from day one. Keep auto-increment for internal-only tables if needed, but never leak them past the API boundary. Add a separate `public_id` column generated at row creation time.

- **Running schema migrations that lock large tables during business hours.** `ALTER TABLE orders ADD COLUMN status TEXT DEFAULT 'pending'` on a 500M-row table acquires an `ACCESS EXCLUSIVE` lock, blocking all reads and writes for the duration — which can be 30 minutes to several hours depending on row count and I/O throughput. The same migration that took 3 seconds in staging with 10K rows takes down production. **Total cost: $50K-$500K in downtime (at $10K-$100K/hour for revenue-generating systems) from a single migration that blocks transactions, queues orders, and triggers incident-response mobilization.** Fix: use zero-downtime migration strategies: add nullable columns without defaults first, backfill in batches with `UPDATE ... LIMIT`, then add the `NOT NULL` constraint and default. Use `gh-ost` or `pt-online-schema-change` for MySQL, `pgroll` or `reshadow` for PostgreSQL.

- **`VARCHAR(255)`** is a common default but it's rarely the right size. PostgreSQL stores VARCHAR with a 1-byte length prefix up to 126 bytes, then 2-byte prefix after. The 255 convention comes from MySQL's historical 255-byte index key limit — meaningless in Postgres.
- **Foreign keys with `ON DELETE CASCADE`** chain silently. If A cascades to B which cascades to C, deleting one row in A can delete thousands in C with a single statement — no warning, no log. Application code often assumes it only deleted one row.
- **Index on `status` column** with values like `'active'` (0.1%) and `'archived'` (99.9%) — PostgreSQL's query planner will sequential-scan because the index isn't selective enough. Use partial indexes: `CREATE INDEX ON table (id) WHERE status = 'active'`.
- **`NULL` in unique constraints**: In PostgreSQL, `NULL != NULL`, so multiple rows with NULL in a unique column are ALL allowed. A unique index on `(email, deleted_at)` where `deleted_at IS NULL` for active users? Every soft-deleted user with the same email coexists.
- **`SERIAL`/`AUTO_INCREMENT`** gap on rollback: if you `BEGIN; INSERT; ROLLBACK;`, the sequence value is consumed. After enough rollbacks, your IDs have large gaps. This is expected behavior, not a bug, but it surprises developers who assume gapless.
- **Migration that renames a column** deployed after the app code update: the old code references the old column name on the new schema, producing `column does not exist` errors during the deploy window. Always deploy schema changes first, then code.

## Gotchas
<!-- STANDARD: 3min -->

| Gotcha | Cost | Fix |
|--------|------|-----|
| Missing index on foreign key column causing cascading join degradation | $100K-$500K in cascading query degradation as join tables grow | Run EXPLAIN ANALYZE on all JOIN queries before deploy. Add indexes on every FK column |
| No migration rollback plan leading to data loss | $50K-$200K per failed deploy when data loss prevents reversal | Every migration must have a tested DOWN script. Run migrate up AND down in CI before merging |
| Schema designed without query patterns — normalized model can't serve read paths | $200K-$500K in rewrite costs when normalized schema can't support read paths | Design schema by writing the top 10 queries first, then model tables to serve them efficiently. Normalize for writes, denormalize for reads |
| NULL handling surprises in unique constraints causing duplicate rows | $30K-$100K in data corruption from unexpected duplicate rows | Document NULL behavior per constraint. Use partial unique indexes for soft-delete patterns |

## Verification
<!-- STANDARD: 3min -->

- [ ] Run migration forward: `npm run migrate up` — all tables created without errors
- [ ] Run migration rollback: `npm run migrate down` — all tables dropped cleanly (or rollback to previous state)
- [ ] Run `EXPLAIN ANALYZE` on top 5 queries — all use indexes (no sequential scans on large tables)
- [ ] Verify foreign key constraints: `INSERT` a row with invalid FK — database REJECTS it, doesn't silently accept
- [ ] Check index coverage: every column used in `WHERE`, `JOIN`, `ORDER BY` in application queries has a corresponding index
- [ ] Load test with expected production volume — p99 query time within SLO

## Verification Guardrails
<!-- STANDARD: 3min -->

Before delivering work, verify: self-check against What Good Looks Like, no broken references, continuity with State Log, no fabricated APIs/versions/capabilities, Error Recovery paths exercised, cross-skill dependencies satisfied. If any fail, revise before delivering.## Error Decoder — War Stories from the Trenches

**(STANDARD)**

When this domain goes wrong, it goes wrong in predictable ways. Here are the most common failure signatures, their root causes, and the fix you'll reach for after you've been burned once.

| Symptom | Root Cause | Fix | Lesson |
|---------|-----------|-----|--------|
| `SELECT * FROM orders WHERE user_id = ?` goes from 2ms to 800ms after 6 months | Missing composite index on `(user_id, created_at DESC)` — database does full table scan as table grows past 100K rows | `CREATE INDEX idx_orders_user_created ON orders(user_id, created_at DESC)` — composite index covers both the WHERE filter and the ORDER BY | Indexes that work on 10K rows fail silently at 100K. Always test query plans with production-sized datasets before shipping. |
| `deadlock detected` in PostgreSQL under concurrent checkout — two transactions updating `inventory` and `orders` in opposite order | Transactions acquire locks in different order: TX1 locks `inventory` then `orders`, TX2 locks `orders` then `inventory`. Classic circular wait | Enforce consistent lock ordering: always lock `orders` before `inventory` in every code path. Or use `SELECT ... FOR UPDATE NOWAIT` to fail fast instead of deadlocking | Deadlocks are deterministic, not random. Two transactions accessing the same two tables in opposite order will deadlock every time under enough concurrency. Consistent lock order is a code review rule, not a DBA task. |
| Migration runs fine in staging, fails in production with `table locked for too long` — blocking all writes for 45 minutes | `ALTER TABLE ... ADD COLUMN` acquires `ACCESS EXCLUSIVE` lock on PostgreSQL. Production table has 50M rows and 500 concurrent writes; staging has 10K rows and no traffic | Use zero-downtime migration pattern: (1) add column nullable with default NULL (instant in PG11+), (2) backfill in batches, (3) add NOT NULL constraint with `NOT VALID` then validate separately, (4) set default | Every DDL statement has a lock level. `ACCESS EXCLUSIVE` on a busy table means an outage. Production migrations need a lock-time budget — if it exceeds 2 seconds, use the multi-step pattern. |
| `WHERE status = 'active'` returns 0 rows but `WHERE status = 'Active'` returns 500 — case-sensitivity silently corrupting reports | Application inserted `'Active'` via one code path and `'active'` via another. No CHECK constraint or enum to enforce values | Use a lookup table (`order_statuses`) with FK constraint. Or PostgreSQL enum type. Or at minimum `CHECK (status = lower(status))`. Never rely on application-layer consistency for enumerations | Strings are not enums. If a column has a finite set of valid values, enforce it at the database level. Application code changes; constraints don't. |
| Replication lag spikes to 30 seconds during nightly batch job — read replicas serving stale data to users | Batch job does 200K `UPDATE` statements in a single transaction. Every row change writes to WAL, and replicas must replay the entire transaction before showing results | Break batch into 1000-row transactions. Or use `COPY`/`INSERT INTO ... SELECT` instead of row-by-row updates. Set `max_standby_streaming_delay` and monitor replication lag with `pg_stat_replication` | Replication lag is a function of write volume per transaction, not total writes. One 200K-row transaction blocks replicas for minutes. One thousand 200-row transactions don't. |
| Connection pool exhausted — `FATAL: too many connections` — app servers crash-loop under load spike | Default `max_connections = 100`, each app server opens 20 connections, 10 app servers = 200 connections attempted. No connection pooling middleware | Add PgBouncer in transaction mode between app and database. Set pool size to `(max_connections * 0.8) / app_server_count`. App connects to PgBouncer with 5-10 connections each | Every database can handle exactly `max_connections` concurrent sessions. Exceed it and everyone is rejected. Connection pooling is not optional in production — it's infrastructure, not a nice-to-have. |

## References
<!-- STANDARD: 3min -->
- **Redis Use Cases**: See [redis-use-cases.md](references/redis-use-cases.md) — cache, sessions, rate limits, leaderboards, locks, pub-sub
- **Bloom Filters**: See [bloom-filters.md](references/bloom-filters.md) — probabilistic membership, false positives, cache-penetration gates
- **Denormalization ROI Calculator**: See [denormalization-roi-calculator.md](references/denormalization-roi-calculator.md)
- **Sharding Cost Analysis**: See [sharding-cost-analysis.md](references/sharding-cost-analysis.md)
- **When Postgres is All You Need**: See [when-postgres-is-all-you-need.md](references/when-postgres-is-all-you-need.md)

## Anti-Rationalization

- ❌ "This edge case won't happen" — every claimed edge case gets a concrete check.
- ❌ "It works because it must" — assert only what you can demonstrate.
- ❌ "Everyone does it this way" — precedent is not evidence for correctness here.
- ❌ "The output looks plausible" — plausible is not verified; run the check.
- ✅ State the risk of being wrong and what would change your mind.

## When NOT to Use

- The task needs judgment or authority this skill does not own.
- The request is a one-off convenience that bypasses the verified workflow.
- A specialized peer skill owns the exact scenario — route there instead.
- There is no way to verify the output against a source of truth.

## Error Decoder

| Symptom | Root Cause | Fix | Lesson |
|---------|-----------|-----|--------|
| Output contradicts the verified baseline | Stale or wrong input was used | Re-run with the confirmed input set | Always pin the input revision |
| Same failure repeats after a change | The change was cosmetic, not causal | Change exactly one variable and re-verify | One lever per attempt |
| Blocker owned by another party | Scope/ownership not confirmed | Escalate with the unblock path | Escalate once with context, not repeatedly |
