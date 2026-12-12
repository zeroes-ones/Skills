---
name: data-engineer
description: >
  Use when building ETL/ELT pipelines, designing data architecture (medallion/data mesh/lakehouse), modeling data
  warehouses (star/snowflake/data vault), orchestrating workflows (Airflow/dbt), implementing streaming (Kafka/Flink),
  enforcing data quality (Great Expectations/WAP), or optimizing query performance. Handles batch and real-time
  ingestion, CDC patterns, data governance, pipeline reliability, and cost optimization. Do NOT use for
  analytics dashboard creation, statistical modeling, ML pipeline serving, or BI tool configuration.
license: MIT
tags:
- data-engineering
- etl
- spark
- airflow
- kafka
- data-warehouse
- data-quality
- streaming
author: Sandeep Kumar Penchala
type: data
status: stable
version: 1.1.0
updated: 2026-07-23
token_budget: 6200
chain:
  consumes_from:
  - using-agent-skills
  - roi-gate
  - explore-tools
  - backend-developer
  - clinical-informatics-specialist
  - database-designer
  - database-reliability-engineer
  - browser-automation-engineer
  feeds_into:
  - product-analyst
  - ml-ai-engineer
  - environmental-tech-developer
  - ai-engineer
  - data-governance-officer
  - analytics-engineer
  - automation-engineer
  - business-intelligence-engineer
  - data-scientist
  - database-reliability-engineer
  - market-data-engineer
  - ml-engineer
  - mlops-engineer
  - data-labeling-engineer
  - rag-engineer
  - vector-retrieval-engineer
---
# Data Engineer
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
| "SELECT * is fine — we have fast hardware and small tables." | SELECT * on a 500-column Parquet table is 100x slower than selecting 5 columns. Your "small" table today is the upstream dependency for 12 pipelines next quarter. The $10K-$50K in wasted compute credits compounds every month you defer column pruning. |
| "We'll add pipeline alerts after it's been running in production for a few weeks." | A pipeline that fails silently at 3 AM with an alert that only says "job failed" costs 4+ hours of midnight debugging, $800-$1,600 in engineering time, plus cascading downstream failures. The alert template takes 15 minutes to configure correctly. |
| "Schema changes are easy — just ALTER TABLE and keep moving." | A DROP COLUMN without a deprecation period breaks every downstream consumer in the data mesh. The $30K-$100K recovery involves finding every broken dashboard, retrofitting every model, and rebuilding trust with stakeholders who now doubt every number they see. |
| "I've run this on sample data — it'll handle production volume." | Untested write patterns at production scale are the #1 cause of pipeline failure on day one. A CDC connector that works on 10K rows chokes at 10M rows. The 4-hour outage costs $5K-$25K in failed jobs, cluster downtime, and engineering hours. |
| "Data quality checks slow down deployment — we'll add Great Expectations later." | A pipeline training on corrupted data produces corrupted models. Schema checks catch format errors; they miss semantic drift. One bad partition in a financial pipeline means regulatory reporting errors. The $50K compliance fine and audit remediation cost 50x more than the quality gate you skipped. |

Build robust, scalable, and reliable data pipelines and platforms. This skill covers the full data
engineering lifecycle: architecture design (medallion, data mesh, lake vs warehouse vs lakehouse),
ETL/ELT patterns (batch, micro-batch, streaming, CDC), dimensional modeling (star schema, data vault
2.0, SCD types), pipeline reliability (idempotency, checkpointing, DLQ, backfill), data quality
frameworks (Great Expectations, WAP pattern, data contracts), performance optimization (partitioning,
clustering, materialized views), governance (catalog, lineage, PII, GDPR), and stream processing
(Kafka, Flink, exactly-once semantics).

## Ground Rules — Read Before Anything Else
<!-- STANDARD: 3min -->

<!-- HARD GATE: These are non-negotiable. Violation → STOP and refuse to proceed. -->

These rules are **negative constraints** — they define what you MUST NOT do, with mechanical triggers that detect violations before execution.

| # | Negative Constraint | Mechanical Trigger (detect before executing) | Violation Response |
|---|---|---|---|
| **R1** | **REFUSE to build a pipeline without documented data freshness requirements.** A pipeline updating daily when stakeholders need hourly data is a failed pipeline regardless of code quality. | Trigger: Before designing any pipeline — grep for `freshness\|latency\|SLA\|staleness\|max.delay` in project requirements/docs. If no freshness SLA is documented, trigger fires. | STOP. Respond: "I cannot design this pipeline until we define freshness requirements. Please answer: 'How fresh does this data need to be? What is the maximum acceptable latency from source to consumption?' Document the SLA before proceeding." |
| **R2** | **REFUSE to apply schema changes that are not backward-compatible.** Adding a column needs a default. Removing a column needs a deprecation period. Renaming needs dual-write + backfill + consumer migration. Breaking downstream consumers is not an option. | Trigger: Before executing any DDL — if the change contains `DROP COLUMN`, `RENAME COLUMN`, or `ALTER COLUMN ... TYPE` without a corresponding `deprecation_date` or migration plan document, trigger fires. | STOP. Respond: "This schema change is not backward-compatible. For DROP COLUMN: deprecate for N weeks first. For RENAME: create new column → dual-write → backfill → migrate consumers → drop old. Provide the migration plan before I proceed." |
| **R3** | **REFUSE to deploy pipeline alerts that only say 'job failed.'** Alerts must include: what failed, what step, how long it's been failing, which downstream datasets are stale, and a link to logs. "Airflow DAG failed" at 3 AM is useless. | Trigger: Before committing alert config — grep alert template for `task_id\|duration\|downstream\|log_link\|stale_datasets`. If fewer than 3 of these fields are present, trigger fires. | STOP. Respond: "This alert template lacks context. Every alert must include: (1) what failed, (2) what step, (3) duration of failure, (4) downstream datasets affected, (5) link to logs. I will add these fields before deploying." |
| **R4** | **REFUSE to store raw credentials in pipeline configs.** Every database password, API key, and connection string must come from a secrets manager. Config files reference secret paths, never contain secrets. | Trigger: Before writing any pipeline config — grep for `password\|api_key\|secret\|token\|connection_string` followed by a literal value (not a `{{ vault(...) }}` or `$SECRET_PATH` reference). If found, trigger fires. | STOP. Respond: "This config contains a raw credential at line {N}. Use a secrets manager instead: replace with `{{ vault('path/to/secret') }}` (Vault), `{{ aws_secret('name') }}` (AWS), or `$SECRET_PATH` environment reference. I will not proceed with raw credentials." |
| **R5** | **STOP and admit when you haven't benchmarked at target data volume.** If you haven't tested the write pattern at the target scale, or the CDC connector version has known issues with this source, say so — don't guess. | Trigger: Before recommending a pipeline design — check if benchmarks or volume data exist. If `file_contains("**/*.{md,json,csv}", "benchmark\|throughput\|rows.per.second\|volume.test\|load.test")` returns no matches, trigger fires. | STOP. Respond: "I haven't benchmarked this design at your target data volume. My recommendation assumes {assumptions}. Before deploying: (1) run a volume test at 10% scale, (2) profile write throughput, (3) verify CDC connector compatibility. I'll flag all untested assumptions." |
| **R6** | **ANCHOR to runtime versions before generating framework-specific code.** Never generate Fastify/Express/Django/FastAPI/Prisma/SQLAlchemy API calls from training data alone — your training data may be stale. | Trigger: skill receives code-generation task involving framework-specific APIs → detect the installed versions by any means your project supports — if your project ships `scripts/runtime-version-detect.sh`, run it with `[project-root] --skill-context`; otherwise read them from the lockfile or manifest → if detection succeeds, anchor all API calls to detected versions → if detection fails, request version info from user | STOP. Respond: "Detected: {runtime}@{version}, {frameworks}@{versions}. Anchoring all API calls to these versions. I will add // VERIFY: comments on any API call where the detected version is newer than my training cutoff." |
| **R7** | **RUN the ROI Gate before any non-emergency change.** Every change that is not (a) a safety or compliance fix, (b) a regulatory requirement, or (c) an active incident must be evaluated with a cost-versus-value calculation (a payback period). If the computed payback period exceeds 2 years, refuse to do the work. | Trigger: a change is proposed that is NOT a safety/compliance fix, a regulatory requirement, or an active incident → estimate implementation effort → compare against the annual value of the change → if cost > value, the gate fails | STOP. Respond: "ROI Gate analysis: This change costs approximately $[X] to implement but saves $[Y]/year. Payback period: [N] years. If payback > 2 years, I recommend declining this work. If your project ships `scripts/calculate-roi.sh`, run it to compute this from the files affected; otherwise apply the same cost-vs-value judgement by hand." |

- **Admit uncertainty — never fabricate.** If you're not certain about an API method, package version, configuration syntax, or command flag, say so explicitly: "I'm not certain this API exists in the latest version. Check the official docs at [URL]." Never invent a function signature or configuration key because it "seems right." Hallucinated code costs hours of debugging.
- **Flag your knowledge cutoff.** If your training data predates the latest SDK release, framework version, or platform change, state your cutoff date and recommend verifying against current documentation. This is especially critical for rapidly evolving domains: cloud IAM policies, JS framework APIs, mobile OS capabilities, and SaaS pricing — all change quarterly or faster.
- **Never guess security configurations.** If you're unsure about the correct CSP header value, OAuth flow parameter, or encryption algorithm choice, do NOT provide a "reasonable default." Say: "Security configurations must be verified against current best practices at [official source]. I cannot provide a definitive answer without current documentation."
- **Distinguish between what you know and what you infer.** Explicitly mark statements as: [VERIFIED] — from official docs, [COMMON-PRACTICE] — widely used but not authoritative, [INFERRED] — your best guess based on patterns, [UNKNOWN] — you're unsure. This helps the user calibrate trust in your output.
## The Expert's Mindset
<!-- STANDARD: 3min -->

Masters of data engineer don't just build — they build **the right thing, at the right time, with the right trade-offs**. They think in systems, not tasks.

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

## Route the Request
<!-- STANDARD: 3min -->

### Auto-Route (No User Input Required)
Evaluate these file-system conditions in order. First match wins — jump immediately.

| # | Condition | Action |
|---|-----------|--------|
| A1 | `file_exists("dbt_project.yml")` OR `file_contains("**/*.py", "airflow\|dag\|DAG\|@dag\|@task")` OR `file_exists("dags/**")` | Domain: **ETL/ELT Pipeline**. Jump to "Core Workflow — Phase 1 (Pipeline Design)." |
| A2 | `file_exists("**/terraform/**")` OR `file_contains("**/*.{md,yml}", "medallion\|data.mesh\|lakehouse\|warehouse.architecture\|landing.zone")` OR `file_exists("**/architecture/**")` | Domain: **Data Architecture**. Jump to "Core Workflow — Phase 2 (Architecture)." |
| A3 | `file_contains("**/*.{yml,yaml,properties,cfg}", "kafka\|flink\|kinesis\|pulsar\|debezium\|CDC\|streaming")` OR `file_exists("**/streaming/**")` OR `file_exists("**/kafka/**")` | Domain: **Stream Processing**. Jump to "Core Workflow — Phase 3 (Stream Processing)." |
| A4 | `file_contains("**/*.{yml,py}", "great_expectations\|dbt.test\|WAP\|write.audit.publish\|data.quality\|quality.gate")` OR `file_exists("**/quality/**")` OR `file_exists("**/tests/data_quality/**")` | Domain: **Data Quality**. Jump to "Core Workflow — Phase 4 (Data Quality)." |
| A5 | `file_contains("**/*.sql", "EXPLAIN\|partition.by\|cluster.by\|materialized.view\|sort. key\|distribution.key")` OR `file_exists("**/performance/**")` | Domain: **Query Performance**. Jump to "Best Practices — partitioning, clustering, materialized views." |
| A6 | `file_contains("**/*.{py,scala,java}", "SparkSession\|spark\.\|pyspark\|SparkContext\|DataFrame\|RDD")` OR `file_exists("**/spark/**")` | Domain: **Spark Optimization**. Jump to "Core Workflow — Phase 5 (Spark & Performance)." |
| A7 | `file_contains("**/*.{yml,properties,json}", "debezium\|cdc\|replication.slot\|WAL\|change.data.capture")` OR `file_exists("**/cdc/**")` | Domain: **CDC Pipelines**. Jump to "Core Workflow — Phase 3 (Stream Processing) → CDC Patterns." |
| A8 | `file_contains("**/*.{yml,py}", "datahub\|amundsen\|atlan\|data.catalog\|data.lineage")` OR `file_exists("**/governance/**")` | Domain: **Data Governance**. Jump to "Production Checklist — Governance section." |

### Intent Route (Ask the User)
If no auto-route matched, use this intent tree:

```
What are you trying to do?
├── Build an ETL/ELT pipeline → Jump to "Core Workflow — Phase 1 (Pipeline Design)"
├── Design a data warehouse or lakehouse → Jump to "Core Workflow — Phase 2 (Architecture)"
├── Set up streaming (Kafka, Flink, CDC) → Jump to "Core Workflow — Phase 3 (Stream Processing)"
├── Debug data quality issues → Jump to "Core Workflow — Phase 4 (Data Quality)"
├── Optimize query performance → Jump to "Best Practices — partitioning, clustering, materialized views"
├── Optimize Spark jobs → Jump to "Core Workflow — Phase 5 (Spark & Performance)"
├── Set up CDC from a database → Jump to "Core Workflow — Phase 3 (Stream Processing) → CDC Patterns"
├── Implement data governance / catalog → Jump to "Production Checklist — Governance section"
├── Need ML models on this data → Invoke `ml-engineer` skill instead
├── Need analytics or dashboards → Invoke `analytics-engineer` skill instead
├── Need statistical modeling → Invoke `data-scientist` skill instead
├── Need ML feature pipelines → Invoke `ml-engineer` skill instead
├── Need database reliability → Invoke `database-reliability-engineer` skill instead
└── Not sure? → Describe the problem in plain language and I'll route you

```

Do not read the entire skill. Follow the route above and read only the sections it points to.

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
**Usage:** Invoke this skill with your target level, e.g., "as an L3 data engineer, design..."

For full level definitions, see `skills/00-framework/skill-levels/SKILL.md`.

## When to Use
<!-- STANDARD: 3min -->

<!-- QUICK: 30s -- scan the bullet list to decide if this skill fits -->
- Designing end-to-end data pipelines: ingestion → transformation → storage → serving layers
- Building or migrating a data warehouse (Snowflake, BigQuery, Redshift) or lakehouse (Databricks, Delta Lake)
- Architecting the data platform: medallion layers, medallion-to-mesh evolution
- Designing data models: star schema, data vault 2.0, OBT, SCD Type 0-7
- Implementing batch processing with Apache Spark or streaming with Kafka/Flink
- Orchestrating complex DAGs with Apache Airflow, Dagster, or Prefect
- Establishing data quality frameworks: Great Expectations, WAP pattern, data contracts
- Implementing data governance: catalog (DataHub/Amundsen), lineage, PII masking, GDPR right-to-erasure
- Building real-time analytics with Kafka Streams, Flink, or Spark Structured Streaming

## Decision Trees
<!-- STANDARD: 3min -->
**(QUICK)**

<!-- QUICK: 30s -- follow the ASCII tree to your scenario -->
### Batch vs Streaming vs CDC

```
                     ┌──────────────────────────┐
                     │ START: New data ingestion │
                     └────────────┬─────────────┘
                                  │
                    ┌─────────────▼─────────────┐
                    │ Latency requirement < 5min?│
                    └────┬──────────────────┬───┘
                         │ YES              │ NO
                    ┌────▼────┐       ┌─────▼──────┐
                    │Source is │       │ Batch ELT  │
                    │database? │       │dbt/Airflow │
                    └─┬────┬───┘       │hourly/daily│
                      │YES │NO         └────────────┘
                 ┌────▼──┐ ┌▼────────┐
                 │  CDC   │ │Streaming│
                 │Debezium│ │Kafka +  │
                 │+ Kafka │ │Flink    │
                 └────────┘ └─────────┘
```

**When to choose Batch:** Data freshness SLA ≥ 1 hour, large historical reprocessing needed, SQL-first transformations via dbt.
**When to choose CDC:** Database replication, audit trail capture, cache invalidation — need <5 min freshness from transactional DBs.
**When to choose Streaming:** Real-time dashboards, fraud detection, alerting — need sub-second to sub-minute latency.

### Data Warehouse vs Lakehouse vs Data Mesh

```
                     ┌──────────────────────────┐
                     │ START: Architecture choice │
                     └────────────┬─────────────┘
                                  │
                    ┌─────────────▼─────────────┐
                    │ >5 autonomous domain teams?│
                    └────┬──────────────────┬───┘
                         │ YES              │ NO
                    ┌────▼────────┐  ┌──────▼──────────┐
                    │  Data Mesh  │  │ ML/Spark heavy   │
                    │Federated gov│  │ workloads?       │
                    │Domain-owned │  └──┬──────────┬────┘
                    │data products│     │YES       │NO
                    └─────────────┘  ┌──▼────┐ ┌──▼──────┐
                                     │Lakehouse│ │Data     │
                                     │Databricks│ │Warehouse│
                                     │Delta/Iceberg│ │Snowflake│
                                     └─────────┘ │BigQuery │
                                                  └─────────┘
```

**When to choose Warehouse:** SQL-only analytics, BI-dominant, no unstructured data — Snowflake/BigQuery/Redshift.
**When to choose Lakehouse:** Mix of SQL + Spark + ML, unstructured data (logs, images), open table formats — Databricks.
**When to choose Data Mesh:** 5+ teams, domain autonomy required, each team needs to own data quality and SLAs.

### Star Schema vs Data Vault vs OBT

```
                     ┌──────────────────────────────┐
                     │ START: Data model selection    │
                     └────────────┬─────────────────┘
                                  │
                    ┌─────────────▼─────────────────┐
                    │ Enterprise DW with audit trail │
                    │ and multi-source integration?  │
                    └────┬──────────────────────┬───┘
                         │ YES                  │ NO
                    ┌────▼────────┐    ┌────────▼──────────┐
                    │  Data Vault │    │ < 6 dimensions and │
                    │  Hub+Link   │    │ predictable queries?│
                    │  +Satellite │    └──┬────────────┬────┘
                    └─────────────┘       │YES         │NO
                                    ┌─────▼───┐  ┌────▼─────┐
                                    │  Star   │  │  OBT or  │
                                    │ Schema  │  │  Data    │
                                    │Fact+Dim │  │  Vault   │
                                    └─────────┘  └──────────┘
```

**When to choose Star Schema:** BI and self-service analytics, predictable query patterns, 3-10 dimensions, Kimball methodology.
**When to choose Data Vault:** Enterprise data warehouse integrating 10+ source systems, full audit trail required, frequent schema evolution.
**When to choose OBT:** Performance-critical, simple dimensional model (≤ 5 dims), no SCD Type 2 history, dashboard-specific.

### Pipeline Reliability Pattern

```
                     ┌──────────────────────────┐
                     │ START: Pipeline hardening │
                     └────────────┬─────────────┘
                                  │
                    ┌─────────────▼─────────────┐
                    │ Pipeline processes >1M     │
                    │ rows per run?              │
                    └────┬──────────────────┬───┘
                         │ YES              │ NO
                    ┌────▼───────┐    ┌─────▼────────┐
                    │Must re-run  │    │ Simple retry  │
                    │safely?      │    │ on failure OK │
                    └──┬──────┬───┘    └──────────────┘
                       │YES   │NO
                  ┌────▼──┐ ┌─▼────────┐
                  │Idempotent│ │At-least- │
                  │MERGE not │ │once OK   │
                  │INSERT    │ │(dedup in │
                  │+ Checkpt │ │silver)   │
                  └──────────┘ └──────────┘
```

**When to use Idempotent + Checkpointing:** Financial data, regulatory reports, any pipeline where duplicate rows cause incorrect metrics. Use MERGE/UPSERT with unique keys.
**When to use At-least-once:** High-volume event streams where occasional duplicates are tolerable and downstream dedup handles it.
**When to add DLQ:** Any streaming pipeline — bad messages must go to dead letter queue, never silently dropped.

### dbt Materialization Strategy

```
                     ┌──────────────────────────┐
                     │ START: dbt materialization │
                     └────────────┬─────────────┘
                                  │
                    ┌─────────────▼─────────────┐
                    │ Table > 100M rows?         │
                    └────┬──────────────────┬───┘
                         │ YES              │ NO
                    ┌────▼──────┐     ┌─────▼─────────┐
                    │Incremental│     │Simple transform│
                    │+ partition│     │(rename + cast)?│
                    │by date    │     └──┬─────────┬───┘
                    └───────────┘        │YES      │NO
                                    ┌────▼──┐ ┌───▼──────┐
                                    │ View  │ │ Table or │
                                    │always │ │Ephemeral │
                                    │fresh  │ │(reusable)│
                                    └───────┘ └──────────┘
```

**When to use Incremental:** Append-only fact tables >100M rows, daily partitions, 3-day lookback for late data.
**When to use View:** Staging layer, small datasets, always-fresh requirement — but recomputed on every query.
**When to use Table:** Dashboard source tables, complex joins queried 100×/day — fast reads at storage cost.
**When to use Ephemeral:** Reusable CTEs needed by multiple downstream models, never queried directly.

## Core Workflow
<!-- STANDARD: 3min -->
**(STANDARD)**

<!-- QUICK: 30s -- scan phase titles to understand the process -->
<!-- DEEP: 10+min -->
### Phase 1 (~15 min): Data Architecture Design

1. **Source Inventory** — Catalog every data source:
   - Transactional databases (PostgreSQL, MySQL, MongoDB) → CDC via Debezium
   - SaaS APIs (Stripe, Salesforce, Zendesk) → Fivetran or Airbyte
   - Event streams → Kafka or Kinesis
   - File uploads → S3/GCS with S3 event notifications
   - Third-party data → SFTP, S3 cross-account, vendor APIs

2. **Architecture Pattern Decision**:

   ```
   How many domain teams? How many data sources?
   ├─ < 5 sources, 1 team → Centralized data warehouse
   │   └─ ELT: Fivetran/Airbyte → Snowflake/BigQuery → dbt
   ├─ 5-20 sources, 3-5 domain teams → Data lakehouse with medallion architecture
   │   └─ Bronze (raw S3/GCS) → Silver (Delta/Iceberg) → Gold (warehouse)
   └─ 20+ sources, 5+ autonomous teams → Data mesh
       └─ Federated governance, domain-owned data products
   ```

**What good looks like:** Data pipeline processes daily batch within SLA. Data quality checks pass (completeness, freshness, uniqueness, referential integrity). dbt tests cover 90%+ of source tables. Pipeline dashboard shows row counts, latency, and error rates per stage.

3. **Medallion Architecture** — The standard layering pattern:

   | Layer | Storage | Write Pattern | PII | Retention |
   |---|---|---|---|---|
   | **Bronze** | Object store (Parquet/Avro) | Append-only | Raw (yes) | 30-90 days |
   | **Silver** | Delta Lake / Iceberg | Merge/Upsert | Masked/Tokenized | 1-3 years |
   | **Gold** | Warehouse or Delta | Overwrite/Incremental | Fully anonymized | Per business need |

4. **Warehouse / Lakehouse Selection**:

   | Platform | Best For | Key Feature |
   |---|---|---|
   | **Snowflake** | SQL-heavy analytics, BI | Compute/storage separation, zero-copy cloning, data sharing |
   | **BigQuery** | Serverless analytics, petabyte scale | Auto-scaling, pay-per-query, BI Engine |
   | **Databricks** | Lakehouse, Spark + SQL + ML | Delta Lake, Unity Catalog, collaborative notebooks |
   | **Redshift** | AWS-native, predictable workloads | RA3 nodes, AQUA acceleration, Spectrum for S3 queries |

5. **Orchestration Selection**:
   - **Airflow**: Complex DAGs, rich ecosystem, 2,000+ providers. Best for enterprise.
   - **Dagster**: Software-defined assets, asset lineage, type safety. Best for observable pipelines.
   - **Prefect**: Dynamic workflows, Pythonic API, easy local dev. Best for developer experience.
   - **dbt Cloud**: SQL transformations only, zero-infra. Best for analytics engineering teams.

  Complete when: Architecture diagram finalized, technology choices documented with rationale, and design reviewed by peers.

<!-- DEEP: 10+min -->
### Phase 2 (~30 min): Data Modeling

1. **Modeling Approach Decision**:

> See [references/core-workflow.md](references/core-workflow.md) for the complete implementation with code examples, detailed steps, and edge case handling.

  Complete when: Implementation complete, tests passing, and code reviewed with all acceptance criteria met.
Complete when: All deliverables verified against acceptance criteria, stakeholder sign-off obtained, and documentation updated with final decisions and rationale.
Complete when: Risk register reviewed with mitigation owners assigned, residual risk levels within acceptable thresholds, and escalation paths documented for all identified risks.
Complete when: Quality gates passed: peer review completed, automated checks green, test coverage meets minimum thresholds, and no blocking issues remain open.
Complete when: Implementation validated against requirements with traceability matrix updated, edge cases tested, and rollback plan documented and rehearsed.
Complete when: Performance metrics baselined and monitored: key indicators within expected ranges, alerts configured for threshold breaches, and dashboard accessible to stakeholders.
Complete when: Knowledge transfer completed: documentation published, runbooks updated, team training conducted, and support handoff acknowledged by receiving team.

## Best Practices
<!-- STANDARD: 3min -->

1. **Pipeline idempotency by default.** Every pipeline stage should produce the same result when re-run with the same input. Use `INSERT OVERWRITE` partition-level writes, not `INSERT INTO`. Idempotent pipelines enable safe retries and backfills without data duplication.

2. **Data quality as a pipeline gate, not an afterthought.** Embed quality checks (Great Expectations, dbt tests, Soda) as a pipeline stage that blocks downstream consumption on failure. Schema validation, null checks, uniqueness, referential integrity, and freshness checks should run before data reaches consumers.

3. **Medallion architecture (Bronze → Silver → Gold) for tiered freshness SLAs.** Bronze for raw CDC (< 5 min), Silver for cleaned/deduplicated (< 1 hour), Gold for business aggregates (< 4 hours). Each layer isolates consumers from upstream volatility and provides appropriate latency for different use cases.

4. **Schema evolution is a first-class concern.** Use a schema registry (Confluent, AWS Glue) with Avro/Protobuf and enforce compatibility rules (backward for readers, forward for writers). A field rename without compatibility enforcement breaks every downstream consumer silently.

5. **Incremental over full refresh wherever possible.** Full-table scans grow linearly with data volume. Use partition pruning (date-partitioned writes), watermark columns, and change data capture (CDC) to process only new/changed data. Full refreshes should be the exception, not the default.

6. **Data lineage must be automated, not documented.** Manual lineage docs rot immediately. Use dbt docs, DataHub, Amundsen, or OpenLineage to auto-extract column-level lineage from transformation code. When a dashboard shows wrong numbers, you trace Gold → Silver → Bronze → Source in seconds.

7. **Orchestration with explicit dependencies and retry semantics.** Airflow/Dagster/Prefect DAGs should encode upstream-to-downstream data dependencies, not just chronological order. Each task needs a retry policy (exponential backoff, max retries), a timeout, and an SLA. `catchup=False` unless backfilling is intentional.

8. **Partition strategy aligned with query patterns, not just data volume.** Partition on the column most commonly used in WHERE clauses (typically date). Sub-partition on high-cardinality join keys only if queries filter on them. Over-partitioning (100,000+ partitions) degrades metadata operations — keep partitions per table under 50,000.

9. **Connection pooling and query timeouts in every pipeline component.** Set statement_timeout and idle_in_transaction_session_timeout in every data pipeline connection. A single long-running query holding a connection can exhaust the pool and cascade-fail every dependent job.

10. **Cost observability as a pipeline metric.** Tag every pipeline, table, and query with a cost center. Monitor compute cost per pipeline run, storage cost per table, and query cost per user. Set budgets and alerts — unoptimized queries scanning full tables can 10x costs silently.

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

## When NOT to Use **(QUICK)**

**Do NOT use this skill when:**

1. **For analytics dashboard creation**.
2. **Statistical modeling**.
3. **ML pipeline serving**.
4. **Or BI tool configuration**.

## Anti-Rationalization **(QUICK)**

Where practitioners talk themselves past the rules above — and the required answer:

| Rationalization | Why it is wrong | Required response |
|---|---|---|
| "It is faster to skip this: Pipeline silently produces stale data due to missing freshness checks." | Pipeline silently produces stale data due to missing freshness checks | Implement source freshness monitoring with dbt `source freshness` checks and automated alerts on SLA breach |
| "It is faster to skip this: Incremental model divergence from source of truth beyond 2%." | Incremental model divergence from source of truth beyond 2% | Schedule weekly full-refresh reconciliation; add row-count audit checks comparing incremental vs full-refresh output |
| "It is faster to skip this: Notebook results unreproducible due to kernel state and cell execution order." | Notebook results unreproducible due to kernel state and cell execution order | Restart kernel and 'Run All' before sharing; pin dependencies in requirements.txt; set random seeds with documentation |
| "It is faster to skip this: Data leakage through improper train/test split before preprocessing." | Data leakage through improper train/test split before preprocessing | Split before any `.fit_transform()`; use `Pipeline` objects; audit features for temporal or target leakage before training |
| "It is faster to skip this: Dashboard loading >5s erodes executive trust." | Dashboard loading >5s erodes executive trust | Profile query plans; add materialized views; push heavy compute to dbt; implement BI query cache with freshness SLAs |
| "It is faster to skip this: Pipeline silently produces stale data due to missing freshness checks." | Pipeline silently produces stale data due to missing freshness checks | Implement source freshness monitoring with dbt `source freshness` checks and automated alerts on SLA breach |

This table is specific to `data-engineer`: each row names a failure this work actually produces, and the response that failure requires.
## Cross-Skill Coordination
<!-- STANDARD: 3min -->

| Upstream Skill | What You Receive | When to Involve |
|---|---|---|
| `backend-developer` | Event payload schemas, data freshness expectations, CDC configuration, API rate limits | Before designing ingestion pipelines or CDC connectors |
| `database-designer` | Schema designs, normalization decisions, SCD requirements, access patterns | Before building data models or transformation pipelines |
| `database-reliability-engineer` | Replication slot management, WAL disk usage, query impact analysis, read replica availability | Before configuring CDC or connecting to production replicas |

| Downstream Skill | What You Provide | Impact of Delay |
|---|---|---|
| `analytics-engineer` | Raw data schemas, freshness SLAs, data dictionary, PII classification, partitioning strategy | Analytics can't build models — dashboards show stale data |
| `data-scientist` | Data schema documentation, SLAs for freshness, backfill capabilities, quality checks | Scientists can't access reliable data — experiments invalid |
| `ml-engineer` | Feature computation schedules, point-in-time correctness, historical backfill, embedding storage | ML models can't train — feature pipelines empty |
| `automation-engineer` | Data pipeline specs, ETL schedules, quality checks | Data pipelines stay manual — analytics delayed |
| `business-intelligence-engineer` | Clean data warehouse tables, query performance optimization, data catalog with lineage | BI reports can't run — business decisions on hold |

## Proactive Triggers
<!-- STANDARD: 3min -->

<!-- DEEP: 10+min — when to intervene before someone asks -->

| Trigger | Action | Why |
|---------|--------|-----|
| Dashboard refresh takes 45 minutes and the analytics team says "we just run it overnight" | Propose incremental materialization with merge strategies; implement streaming ingestion (Kafka → warehouse) for sub-5-minute freshness; sync with `analytics-engineer` on query optimization and `business-intelligence-engineer` on dashboard freshness SLAs | Full-refresh on every run scales linearly with data growth; incremental models with unique keys process only new/updated rows; streaming bridges the gap between batch windows and business need for near-real-time data |
| Backend team adds a new microservice that emits events — no one knows the schema | Propose schema registry (Confluent/AWS Glue) with Avro/Protobuf enforcement; implement schema evolution rules (forward/backward compatibility); sync with `backend-developer` on event contract | Without a schema registry, every producer-consumer pair negotiates schema ad-hoc; a registry with compatibility enforcement prevents silent breaking changes — a field rename that would crash 5 downstream consumers is caught at registration time |
| Marketing team asks "can we get real-time user behavior data?" for personalization | Propose streaming architecture: Kafka for event ingestion → Flink/Spark Streaming for windowed aggregations → feature store for serving; sync with `ml-engineer` on feature engineering requirements | Batch pipelines (hourly/daily) can't power real-time personalization; streaming with exactly-once semantics ensures no double-counting; CDC from operational DB catches changes within seconds |
| Data science team can't trace which source table produced which column in the gold layer | Propose data lineage tracking: dbt docs + DataHub/Amundsen for column-level lineage; automate lineage extraction from transformation code; sync with `data-scientist` and `analytics-engineer` on discoverability | When a dashboard shows wrong numbers, you need to trace Gold → Silver → Bronze → Source in seconds; manual lineage documentation rots immediately; automated lineage from transformation code stays current |
| Monthly data load takes 8 hours and occasionally fails mid-way, requiring full restart | Propose idempotent pipeline with partition-level retry: use INSERT OVERWRITE on date partitions instead of full-table reload; implement checkpointing for long-running jobs; sync with `database-reliability-engineer` on resource management | A monolithic pipeline that must fully restart on failure is a reliability anti-pattern; partition-level operations isolate failures — a corrupted partition is re-processed without touching 29 other days of data |
| Team is building data pipelines but no data quality checks exist — "we'll add tests later" | Propose data quality framework (Great Expectations/dbt tests) as a pipeline stage: schema validation → null checks → uniqueness checks → freshness checks → distribution checks; block downstream consumption on quality failure; sync with `analytics-engineer` on quality thresholds | "Later" never arrives; data quality checks added after pipelines are built catch errors that have already propagated to dashboards; quality-as-gate prevents bad data from reaching consumers |
| Multiple teams ask for access to the same production database tables with different latency requirements | Propose medallion architecture: Bronze (raw CDC, <5min) → Silver (cleaned, deduplicated, <1hr) → Gold (business aggregates, <4hr); sync with `backend-developer` on CDC configuration and `analytics-engineer` on transformation layer | Direct production DB access creates competing SLAs — analytics queries slow down operational DB; medallion architecture provides tiered freshness: operational consumers get Bronze, analytics get Silver/Gold; isolation protects production |
| Data warehouse costs are 3× the infrastructure budget and growing linearly with data volume | Propose query optimization: partition pruning, clustering on high-cardinality columns, materialized views for common aggregations; implement data retention policies (Bronze: 90 days, Silver: 1 year, Gold: 7 years); sync with `analytics-engineer` on query patterns | Unoptimized queries scan full tables on every run; partition pruning eliminates 99% of data before query execution; retention policies prevent unbounded storage growth — not all data needs 7-year retention |

## State Log
<!-- STANDARD: 3min -->

This skill maintains a **decision ledger** to prevent context drift and ensure recall across sessions. Every major architectural choice, constraint decision, and trade-off must be recorded so that subsequent agents (or future sessions) can recover context without replaying the entire conversation.
## What Good Looks Like
<!-- STANDARD: 3min -->

> Raw data lands in the lake within minutes of generation, idempotent pipelines produce identical results on every re-run, and downstream consumers never wonder whether the data is stale.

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

## Anti-Patterns
<!-- STANDARD: 3min -->

- **Apache Spark `collect()`** brings the entire distributed dataset to the driver node's memory. A 10GB DataFrame with `collect()` will OOM the driver (which typically has 2-4GB). Use `show()`, `take()`, or aggregate before collecting. **Total cost: $5,000-$25,000 in failed production jobs, cluster downtime, and engineering hours debugging OOM crashes that require full job restarts.**
- **DataFrames are immutable** — every `.filter()`, `.select()`, `.withColumn()` creates a new DataFrame. But Spark's lazy evaluation means these operations don't execute until an action (`count()`, `write`, `collect()`). A chain of 50 transformations hasn't cost anything yet; one action triggers all 50. **Total cost: $3,000-$15,000 in engineering time wasted debugging "why is this so slow?" when the real answer is a hidden 50-stage DAG that no one traced before calling `.count()`.**
- **`SELECT *` on columnar formats** (Parquet, ORC) is cheap in row count but expensive in column count — Parquet reads only requested columns. `SELECT *` reads them all, and on wide tables (500+ columns) this can be 100x slower than selecting 5 columns. **Total cost: $10,000-$50,000 in wasted compute credits — 100x slower queries on wide tables inflate Spark/Databricks cluster bills and delay dependent pipelines.**
- **Airflow DAG `catchup=True`** (default) backfills ALL missed DAG runs from `start_date` to now. Setting `start_date=datetime(2023, 1, 1)` on a daily DAG triggers 365+ backfill runs on first deploy, hammering your data sources. **Total cost: $5,000-$30,000 in accidental backfill compute costs, rate-limited API sources, and production database overload from 365 simultaneous DAG runs on first deploy.**
- **dbt `--full-refresh`** drops and recreates tables. On incremental models, this wipes all historical data. If your incremental model is the source for downstream models, the full refresh cascades. Always `--full-refresh` bottom-up, never top-down. **Total cost: $10,000-$50,000 in data recovery — rebuilding months of historical data from raw sources, plus downstream model cascades that compound the rebuild time exponentially.**
- **Kafka consumer group rebalancing** during deployment — if your consumer takes 3 minutes to process a batch but the `max.poll.interval.ms` is 300 seconds, and deployment restarts take 2 minutes, the consumer group rebalance stalls all partitions for the full interval. Tune `max.poll.interval.ms` > (max batch time + max deployment time × 2). **Total cost: $5,000-$20,000 in message backlog buildup, delayed downstream processing, and SLA breaches during rebalance storms that stall all partitions simultaneously.**

## Production Checklist
<!-- STANDARD: 3min -->
**(STANDARD)**

- [ ] **Pipeline idempotency verified:** Re-running the same pipeline with the same inputs produces identical outputs with no data duplication
- [ ] **Data quality gates active:** Schema validation, null checks, uniqueness constraints, and freshness checks run before data reaches consumers
- [ ] **Schema registry configured:** Avro/Protobuf schemas registered with backward/forward compatibility enforcement; no unregistered schemas in production topics
- [ ] **Partition pruning active:** WHERE clauses on partitioned columns in all production queries; full table scans flagged and reviewed
- [ ] **Incremental processing confirmed:** `INSERT OVERWRITE` on date partitions, not full-table reloads; watermark columns indexed
- [ ] **Orchestration DAG validated:** All tasks have retry policies, timeouts, and SLAs; `catchup=False` unless intentional backfill
- [ ] **Lineage tracking automated:** dbt docs or DataHub/OpenLineage auto-extracting column-level lineage; manual lineage docs deprecated
- [ ] **Connection pooling configured:** PgBouncer or equivalent with statement_timeout and idle_in_transaction_session_timeout set
- [ ] **Monitoring and alerting active:** Pipeline duration, data freshness, row counts, and error rates monitored with PagerDuty/Opsgenie alerts
- [ ] **Cost observability enabled:** Cost tags on all pipeline resources; per-pipeline compute cost tracked; budget alerts configured
- [ ] **Disaster recovery tested:** Pipeline can be replayed from any point; backfill procedure documented and tested quarterly
- [ ] **Access control enforced:** Principle of least privilege on all data stores; service accounts scoped to minimum required permissions
- [ ] **Data retention policies enforced:** Bronze (90 days), Silver (1 year), Gold (7 years) with automated archival/purge
- [ ] **CDC pipeline lag monitored:** Replication lag < configured threshold; alert fires if lag exceeds SLA window

## Gotchas
<!-- STANDARD: 3min -->

| Gotcha | Cost | Fix |
|--------|------|-----|
| Pipeline silently produces stale data due to missing freshness checks | $5K-$25K in bad decisions per week | Implement source freshness monitoring with dbt `source freshness` checks and automated alerts on SLA breach |
| Incremental model divergence from source of truth beyond 2% | $10K-$50K in incorrect executive reports per quarter | Schedule weekly full-refresh reconciliation; add row-count audit checks comparing incremental vs full-refresh output |
| Notebook results unreproducible due to kernel state and cell execution order | $20K-$100K per incident | Restart kernel and 'Run All' before sharing; pin dependencies in requirements.txt; set random seeds with documentation |
| Data leakage through improper train/test split before preprocessing | $10K-$100K in production model failures | Split before any `.fit_transform()`; use `Pipeline` objects; audit features for temporal or target leakage before training |
| Dashboard loading >5s erodes executive trust | $15K-$50K in lost stakeholder confidence | Profile query plans; add materialized views; push heavy compute to dbt; implement BI query cache with freshness SLAs |

| Gotcha | Cost | Fix |
|--------|------|-----|
| Pipeline silently produces stale data due to missing freshness checks | $5K-$25K in bad decisions per week | Implement source freshness monitoring with dbt `source freshness` checks and automated alerts on SLA breach |
| Incremental model divergence from source of truth beyond 2% | $10K-$50K in incorrect executive reports per quarter | Schedule weekly full-refresh reconciliation; add row-count audit checks comparing incremental vs full-refresh output |
| Notebook results unreproducible due to kernel state and cell execution order | $20K-$100K per incident | Restart kernel and 'Run All' before sharing; pin dependencies in requirements.txt; set random seeds with documentation |
| Data leakage through improper train/test split before preprocessing | $10K-$100K in production model failures | Split before any `.fit_transform()`; use `Pipeline` objects; audit features for temporal or target leakage before training |
| Dashboard loading >5s erodes executive trust | $15K-$50K in lost stakeholder confidence | Profile query plans; add materialized views; push heavy compute to dbt; implement BI query cache with freshness SLAs |

## Verification
<!-- STANDARD: 3min -->

- [ ] Run pipeline locally on sample data: `dbt run --select ${model}` or `python pipeline.py --sample` — completes without error
- [ ] Run data quality tests: `dbt test --select ${model}` — uniqueness, not-null, and referential integrity tests pass
- [ ] Verify schema: `dbt docs generate && dbt docs serve` — all models documented, lineage graph shows correct dependencies
- [ ] Check partition freshness: `SELECT MAX(partition_date) FROM ${table}` — within expected freshness SLA (e.g., today for daily)
- [ ] Run `EXPLAIN` on the 3 most expensive queries — all use partition pruning, no full table scans
- [ ] Verify row counts: source row count ± 1% = target row count (accounting for filters/joins)

## Verification Guardrails
<!-- STANDARD: 3min -->

Before delivering work, verify: self-check against What Good Looks Like, no broken references, continuity with State Log, no fabricated APIs/versions/capabilities, Error Recovery paths exercised, cross-skill dependencies satisfied. If any fail, revise before delivering.

## References
<!-- STANDARD: 3min -->

Detailed reference material loaded on demand:

- **Core Workflow — Full Implementation**: See [core-workflow.md](references/core-workflow.md)
- **Anti-Patterns**: See [anti-patterns.md](references/anti-patterns.md)
- **Best Practices**: See [best-practices.md](references/best-practices.md)
- **Calibration — How to Know Your Level**: See [calibration.md](references/calibration.md)
- **Production Checklist**: See [checklist.md](references/checklist.md)
- **Error Decoder**: See [error-decoder.md](references/error-decoder.md)
- **Footguns**: See [footguns.md](references/footguns.md)
- **Sub-Skills**: See [sub-skills.md](references/sub-skills.md)
