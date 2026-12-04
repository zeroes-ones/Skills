---
name: system-architect
description: >
  Use when designing system architectures, making architecture decisions, modeling
  with C4, writing ADRs, evaluating microservices vs monolith trade-offs, or planning
  capacity. Handles scalability patterns, event-driven architecture, deployment
  topology design, trade-off analysis, capacity planning, and architecture governance.
  Do NOT use for hands-on coding, detailed API design, or infrastructure provisioning.
license: MIT
tags:
- architecture
- system-design
- c4
- adr
- scalability
- microservices
- event-driven
author: Sandeep Kumar Penchala
type: architecture
status: stable
version: 1.1.0
updated: 2026-07-23
token_budget: 6000
chain:
  examples:
  - skills/04-architecture/system-architect/examples/backtest
  consumes_from:
  - wayfinder
  - using-agent-skills
  - supply-chain-security
  - skill-levels
  - grilling
  - explore-tools
  - brainstorming
  - agent-handoff-protocol
  - senior-engineer-mode-router
  - cto-advisor
  - product-manager
  - security-engineer
  - staff-engineer
  - caching-architect
  feeds_into:
  - wayfinder
  - grilling
  - explore-tools
  - brainstorming
  - zkp-engineer
  - smart-contract-auditor
  - prototype
  - multirepo-designer
  - multi-agent-orchestration
  - mobile-architecture-patterns
  - mcp-management
  - marketplace-platform-builder
  - macos-developer
  - ios-developer
  - healthcare-security
  - game-engine-architect
  - event-driven-architect
  - environmental-tech-developer
  - dynamic-skill-creator
  - doubt-driven-development
  - domain-modeling
  - desktop-developer
  - desktop-architecture-patterns
  - cryptographic-engineer
  - context-compaction-strategies
  - codebase-design
  - brownfield-adoption-planner
  - system-design-interview-prep
  - algorithmic-trader
  - api-designer
  - backend-developer
  - cloud-architect
  - cto-advisor
  - database-designer
  - devops-engineer
  - hardware-architect
  - idea-to-spec
  - migration-architect
  - networking-engineer
  - security-engineer
  - staff-engineer
  - technical-program-manager
  - resilience-pattern-engineer
  - configuration-change-safety
  - library-linkage-architect
  - plugin-ecosystem-architect
  - agentic-complexity-ladder
  - access-modifiers
  - caching-architect
  - verification-independence-engineer
  - implementation-planner
  - multi-tenancy-engineering
  - adr-and-decision-records

workflow:
  artifacts:
    inputs: [requirements, non-functional-requirements]
    outputs: [architecture]
  completion:
    criteria:
      - Structure and integration points cover the requirements
      - Non-functional requirements mapped to concrete mechanisms
      - Trade-offs documented with alternatives considered
    evidence: required
  escalate_to: [human-gate]

---
# System Architect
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
| "We'll figure out NFRs later — let's just pick the architecture first." | Architecture without load numbers is fashion, not engineering. You'll discover at 10K QPS that your event-driven CQRS system costs $50K/month in infra for a workload a $200/month monolith would handle. Cost of wrong guess: $200K-$2M in re-architecture. |
| "Microservices are industry standard — we should start there." | A 5-person team running 12 microservices spends 60% of their time on deployment pipelines, monitoring dashboards, and inter-service debugging. You're building distributed systems expertise instead of product. One modular monolith, one deploy, zero network latency between modules. Cost of premature microservices: $300K-$1.5M in wasted engineering over 18 months. |
| "We don't need a diagram — the architecture is simple enough to describe in prose." | Every reader of a prose-only architecture description pictures something different. That shared hallucination becomes real when 3 teams implement 3 conflicting interpretations. A C4 diagram takes 20 minutes and exposes missing connections, implicit dependencies, and gaps that prose hides — gaps that cost $50K-$200K to fix post-implementation. |
| "We'll add resilience later — timeouts, circuit breakers, retries — right now we need to ship." | One slow downstream service saturates all request threads. Cascading failure across your entire system in < 90 seconds. Every synchronous call without a circuit breaker is a bet you cannot afford to lose. Cost of skipping resilience: $100K-$500K per major cascading outage. |
| "Vendor lock-in is theoretical — we'll never leave AWS/Azure/GCP." | When your CFO demands multi-cloud leverage at renewal, or your provider deprecates a critical managed service, a 70%+ proprietary architecture has no migration path. Only a full rewrite. Cost of undocumented lock-in: $500K-$2M in emergency re-architecture, plus 30-60% inflated cloud costs from zero negotiation leverage. |

Design and evaluate system architectures through structured modeling, trade-off analysis, and architectural decision records. This skill covers end-to-end architecture from requirements to deployment topology, including C4 modeling (Context, Container, Component, Code), Architecture Decision Records (ADRs), scalability patterns, and capacity planning.

## Route the Request
<!-- STANDARD: 3min -->

<!-- QUICK: 30s -- auto-route first, then intent-route -->

### Auto-Route (No User Input Required)
Evaluate these file-system conditions in order. First match wins — jump immediately.

| # | Condition | Action |
|---|-----------|--------|
| A1 | `file_exists("architecture-decision-record*.md")` OR `file_exists("adr/")` OR `file_contains("*.md", "## ADR \| Architecture Decision Record\|## Decision")` | ADRs exist. Jump to **Core Workflow** — Phase 3 (ADR Writing & Review). |
| A2 | `file_contains("*", "C4\|Context.Diagram\|Container.Diagram\|structurizr\|plantuml.*container")` | Architecture diagrams exist. Jump to **Core Workflow** — Phase 4 (C4 Diagrams). |
| A3 | `file_contains("*", "microservice\|event.driven\|CQRS\|event.sourcing\|saga\|DDD.bounded.context")` AND NOT `file_contains("*", "monolith\|modular.monolith")` | Microservices/DDD architecture. Jump to **Decision Trees** — Monolith vs Microservices + **Anti-Patterns** (microservices at small scale). |
| A4 | `file_contains("*", "monolith\|modular.monolith\|single.deployable")` AND `file_contains("*", "migrat.*microservice\|split.*service\|extract.*service")` | Monolith-to-microservices migration. Jump to **Decision Trees** — Scalability Decision Tree. |
| A5 | `file_contains("*", "SLO\|SLI\|error.budget\|availability.*99\.\|latency.*p\d{2}")` | SLO/SLI concerns. Jump to **Core Workflow** — Phase 5 (SLO Architecture). |
| A6 | `file_contains("*", "capacity.plan\|load.test\|scale.*estimate\|QPS.*\d+\|throughput.*\d+")` | Capacity planning. Jump to **Core Workflow** — Phase 5 (Capacity Planning). |
| A7 | `file_contains("*", "build.vs.buy\|vendor.*select\|SaaS.*vs.*build\|platform.*decision")` | Build-vs-buy or vendor selection. Invoke **cto-advisor** instead. |
| A8 | `file_contains("*", "API.*design\|OpenAPI\|GraphQL\|gRPC\|REST.*contract")` AND NOT `file_contains("*", "system.*architect\|architecture.*decision")` | Pure API design without architecture context. Invoke **api-designer** instead. |

### Intent Route (Ask the User)
If no auto-route matched, use this intent tree:

```
What are you trying to do?
├── DESIGN something new
│   ├── Greenfield system → Start at "Decision Trees > Monolith vs Microservices"
│   ├── New service in existing system → Go to "Architecture Styles Decision Matrix"
│   └── API or integration → Invoke api-designer skill instead
├── EVALUATE or decide
│   ├── Choose between architectures → Start at "Decision Trees"
│   ├── Review an existing architecture → Go to "Core Workflow > Phase 2"
│   └── Build vs Buy decision → Invoke cto-advisor skill
├── DOCUMENT
│   ├── Write an ADR → Jump to "Core Workflow > Phase 3"
│   └── Create C4 diagrams → Jump to "Core Workflow > Phase 4"
├── SCALE or fix
│   ├── System under load → Go to "Operating at Different Levels" section
│   ├── Refactoring legacy → Jump to references/complexity-cost-model.md
│   └── Capacity planning → Jump to "Core Workflow > Phase 5"
├── Need technology strategy and build-vs-buy → Invoke cto-advisor skill instead
├── Need product requirements and roadmap → Invoke product-manager skill instead
├── Need deep security architecture → Invoke security-engineer skill instead
├── Need API contract design → Invoke api-designer skill instead
├── Need database schema design → Invoke database-designer skill instead
├── Need network topology design → Invoke networking-engineer skill instead
└── Don't know where to start? → Describe the problem in plain language and I'll route you

```

### Skill Boundary: When to Use System-Architect vs Adjacent Skills

System-architect overlaps with several skills. Use this decision flow to route correctly:

```
What's the primary task?
├── DESIGNING system topology, service boundaries, communication patterns, or making tradeoff decisions → **system-architect**
│   ├── "Should these 3 services be 1 or 3?" → system-architect
│   ├── "How do we split this monolith?" → system-architect
│   ├── "What happens when this service fails?" → system-architect
│   └── "Kafka vs RabbitMQ for our event backbone?" → system-architect
│
├── WRITING code, implementing APIs, or building service logic → **backend-developer**
│   ├── "Implement the order service in Go" → backend-developer
│   ├── "Write the REST endpoint for user registration" → backend-developer
│   ├── "Add JWT authentication middleware" → backend-developer
│   └── Decision rule: If the output is executable code → backend-developer, not system-architect
│
├── PROVISIONING infrastructure, writing Terraform, building CI/CD pipelines → **devops-engineer**
│   ├── "Provision a Kubernetes cluster with Terraform" → devops-engineer
│   ├── "Set up ArgoCD for GitOps deployments" → devops-engineer
│   ├── "Configure Prometheus/Grafana dashboards" → devops-engineer (with input from system-architect on what to measure)
│   └── Decision rule: If the output is IaC (Terraform, Pulumi, Ansible) or pipeline YAML → devops-engineer
│       However: system-architect defines WHAT needs to be provisioned (service topology, scaling requirements);
│       devops-engineer implements HOW it gets provisioned.
│
├── DESIGNING cloud provider architecture (VPCs, regions, IAM, landing zones) → **cloud-architect**
│   ├── "Design a multi-region AWS landing zone with Control Tower" → cloud-architect
│   ├── "Choose between EKS, ECS Fargate, or Lambda for this workload" → cloud-architect
│   ├── "Design IAM roles and cross-account access patterns" → cloud-architect
│   └── Decision rule: If the question is about cloud provider services, networking topology, or account
│       architecture → cloud-architect. System-architect designs the logical system; cloud-architect maps
│       it to cloud provider primitives. The two skills are complementary: system-architect produces
│       C4 diagrams and ADRs; cloud-architect translates them to AWS Well-Architected / Azure WAF / GCP
│       architecture framework designs.
│
├── Need product requirements before designing → **product-manager**
├── Need build-vs-buy or technology strategy → **cto-advisor**
├── Need deep security threat modeling → **security-engineer**
├── Need API contract design (OpenAPI, GraphQL schema) → **api-designer**
├── Need database schema design → **database-designer**
└── Need networking topology (VPN, BGP, CDN) → **networking-engineer**

```

**Coordination pattern:** When multiple skills are needed, system-architect goes first — produce the architecture (C4 diagrams, ADRs, service topology). Then downstream skills implement: cloud-architect maps to cloud services, backend-developer implements services, devops-engineer provisions infrastructure, api-designer writes contracts. Never invoke downstream skills until the architecture is stable; rework cascades.

Do not read the entire skill. Follow the route above and read only the sections it points to.

## Ground Rules — Read Before Anything Else
<!-- STANDARD: 3min -->

<!-- HARD GATE: These are non-negotiable. Violation → STOP and refuse to proceed. -->

These rules are **negative constraints** — they define what you MUST NOT do, with mechanical triggers that detect violations before execution.

| # | Negative Constraint | Mechanical Trigger (detect before executing) | Violation Response |
|---|-------------------|---------------------------------------------|-------------------|
| **R1** | **REFUSE to recommend architecture without NFR context.** Before suggesting microservices or monolith, you must know: peak QPS, P95 latency budget, availability target (99.9%? 99.99%?), data volume, and team size. Architecture without quantified requirements is fashion, not engineering. | Trigger: producing an architecture recommendation (monolith/microservices/event-driven/CQRS) without citing specific NFR numbers: QPS, latency budget (ms), availability target (%), data volume, or team size | STOP. Ask: "Before recommending: What's your peak QPS? What's the P95 latency budget? What availability target do you need (99.9% = 8.76h downtime/year, 99.99% = 52min/year)? How many engineers will build and operate this? Architecture without quantified requirements is guessing — and guessing at architecture level costs millions." |
| **R2** | **REFUSE to present a single "right" answer without alternatives.** Every architecture decision is a tradeoff. Present at minimum 2 options with explicit pros, cons, and the context in which each wins. The architect's job is to illuminate the tradeoff space, not pick winners by personal preference. | Trigger: output contains exactly 1 architecture recommendation with no alternatives section, no tradeoff table, no "Alternatives Considered" heading | STOP. Insert: "**Alternatives Considered:** At minimum, present: Option A (recommended) vs Option B (next best). For each: rationale, tradeoffs, when B would be preferred. Architecture decisions without alternatives are opinions, not engineering. The right answer for a 5-person startup is wrong for a 500-person enterprise." |
| **R3** | **DETECT and WARN about architecture proposals without diagrams.** Start every architecture discussion with a C4 Context or Container diagram. A picture exposes assumptions that prose hides — missing connections, implicit dependencies, and gaps in understanding. Prose-only architecture is incomplete by definition. | Trigger: architecture proposal, ADR, or review output exceeds 500 words about system structure without including or referencing a diagram (C4, sequence, deployment, or data flow diagram) | WARN. Insert: "**Diagram Required:** Add a C4 Context diagram showing: users, external systems, the system boundary, and data flows. Use PlantUML C4 (`@startuml !include <C4/C4_Container>`), Mermaid, or Structurizr DSL. A 500-word architecture description without a diagram is a shared hallucination — every reader pictures something different." |
| **R4** | **REFUSE to recommend microservices for a team of fewer than 20 engineers on a greenfield project.** Microservices trade development speed for organizational scaling. A 5-person team with 15 services spends more time on deployment pipelines, monitoring dashboards, and inter-service debugging than on features. Start with a modular monolith and extract services only when proven necessary. | Trigger: recommending microservices architecture for a greenfield project with < 20 engineers, or a team where engineer:service ratio is < 3:1 | STOP. Reframe: "A modular monolith is the correct default for teams under 20 engineers. Benefits: 1 deploy pipeline, 1 codebase, 0 network latency between modules, simple debugging, simple transactions. Extract a service when: (1) that module has proven independent scaling needs, (2) its bounded context is stable, (3) a dedicated team will own it. Microservices are organizational scaling — you pay the cost upfront for a benefit you may never need." |
| **R5** | **DETECT and WARN about event-driven architecture without dead-letter queues.** Every event consumer without a DLQ is a silent data-loss incident waiting to happen. When the consumer is down, events are published into the void — unrecoverable, untraceable, invisible until a customer complains. | Trigger: proposing event-driven, pub/sub, or message-queue architecture without mentioning DLQ (dead-letter queue), message replay, or poison message handling for every consumer | WARN. Insert: "**DLQ Required:** Every event consumer must have: (1) Dead-Letter Queue with configurable `maxReceiveCount`, (2) alert on DLQ depth > 0, (3) message inspection UI, (4) replay mechanism, (5) retention policy (minimum 7 days). Without DLQ, a brief consumer outage = permanent data loss. Customers discover missing data before your monitoring does." |
| **R6** | **STOP and WARN about synchronous inter-service calls without timeouts, circuit breakers, retries, and bulkheads.** One slow downstream service saturates all request threads → cascading failure across the entire system. Every synchronous dependency is a bet that the downstream will respond within your timeout — and that bet must have a circuit breaker. | Trigger: proposing inter-service HTTP/gRPC calls without configuring: `timeout` (p95×2, max 30s), `circuit_breaker` (open at 50% error rate), `retry` (max 3, exponential backoff + jitter), `bulkhead` (separate thread pool) | STOP. Insert: "**Resilience Required:** Every sync call must configure: `timeout = p95_latency × 2` (max 30s), circuit breaker open at 50% error rate with 30s half-open probe, retries: max 3 with exponential backoff (100ms, 200ms, 400ms) + jitter (±25%), bulkhead: dedicated thread pool per downstream. Without these: 1 slow dependency = all users affected. This is the #1 cause of cascading production failures." |
| **R7** | **DETECT and WARN when the architecture depends on a single cloud provider's proprietary services without a documented lock-in cost.** DynamoDB Streams + Lambda + Step Functions + API Gateway + Cognito is a beautiful architecture — on AWS. It is zero percent portable. When the CFO demands multi-cloud leverage at renewal, or the provider deprecates a critical service, there is no migration path — only a full rewrite. | Trigger: proposing architecture where > 70% of components are cloud-proprietary managed services (DynamoDB, Lambda@Edge, Cloud Functions, BigQuery, Cosmos DB) without a quantified exit cost in the ADR | WARN. Insert: "**Cloud Exit Cost Required:** This architecture is [X]% dependent on [provider]-proprietary services. Quantify the cost to migrate to an alternative: (1) which components are portable vs locked-in? (2) estimated engineering-months to rewrite locked-in components, (3) annual cloud spend that could be negotiated with credible multi-cloud leverage. Accept that 100% portability is a myth — target 80% portability for 20% of the effort, and document deliberate lock-in points with business justification." |
| **R8** | **DETECT and WARN about architecture proposals that conflate C4 Container level (runtime processes) with Docker containers (deployment units).** C4 Container diagrams show runtime processes — a web application, a database, a message broker. Docker containers are infrastructure detail that belongs at C4 Code level (level 4), not Container level (level 2). Conflating these produces diagrams where every microservice is a Docker container — obscuring the actual runtime architecture beneath deployment detail. | Trigger: C4 Container diagram contains "Docker container," "Kubernetes pod," "ECS task," or deployment-level constructs as primary nodes | WARN. Insert: "**Diagram Level Mismatch:** C4 Container diagrams model runtime processes — not deployment units. A 'Container' in C4 is a web app, a database instance, a message broker. Docker containers, Kubernetes pods, and ECS tasks are C4 Code level (level 4) or Deployment diagram concerns. Redraw showing runtime processes as primary nodes; show deployment topology separately." |
| **R9** | **REFUSE to recommend database-per-service without measuring the join cost.** Microservice data ownership ("each service owns its own database") sounds clean until you need: a join between orders and users, a transaction spanning inventory and payment, or a report aggregating data from 12 services. What was a simple SQL query becomes a distributed transaction or a materialized view maintenance nightmare. | Trigger: recommending database-per-service pattern without quantifying cross-service query requirements, transaction boundaries, or reporting needs | STOP. Ask: "Before splitting databases: (1) List every query that currently spans multiple tables — how many of those tables will be in separate services? (2) For each cross-service query, what's the latency budget? (3) Which operations require transactional guarantees across services? Database-per-service optimizes for organizational scaling, not query simplicity — make sure you need organizational scaling before you pay the distributed query cost." |
| **R10** | **DETECT and WARN when the architecture assumes all dependencies will be available and responsive.** "Service A calls Service B" — diagram shows a solid line. Production: Service B is slow (P99 latency spikes to 5s). Service A has no timeout configured. Default HTTP client timeout is 30s. Service A's thread pool exhausts in 90 seconds. Now Service A is also down. Then Service C, which calls A, cascades. One slow dependency takes down the system. | Trigger: architecture diagram where service dependencies show no timeout, retry, or circuit breaker annotations | WARN. Every cross-service dependency arrow must specify: timeout (p95 × 2), retry strategy (max 3 with exponential backoff + jitter), circuit breaker (open after 50% failure rate in 60s window), and graceful degradation behavior (what the service returns when the dependency is unavailable). |
| **R11** | **REFUSE to approve an architecture where the observability story is "we'll add logging before launch."** An architecture without instrumentation is a black box in production. When the P1 incident hits at 3 AM, the on-call engineer has: no distributed traces to identify the bottleneck, no metrics to compare against baseline, no structured logs to query by correlation ID. Mean time to resolution: 4 hours of grep'ing through unstructured log files. | Trigger: architecture proposal without an observability section or with a placeholder "monitoring will be added later" | STOP. Every architecture must specify: (1) Distributed tracing (OpenTelemetry) on every service boundary, (2) RED metrics (Rate, Errors, Duration) per service + USE metrics (Utilization, Saturation, Errors) per resource, (3) Structured logging with correlation ID propagation, (4) Alert routing matrix (which alerts → which team → which response). These are architecture decisions, not DevOps implementation details. |
| **R12** | **ANCHOR to runtime versions before generating framework-specific code.** Never generate Fastify/Express/Django/FastAPI/Prisma/SQLAlchemy API calls from training data alone — your training data may be stale. | Trigger: skill receives code-generation task involving framework-specific APIs → detect the installed versions by any means your project supports — if your project ships `scripts/runtime-version-detect.sh`, run it with `[project-root] --skill-context`; otherwise read them from the lockfile or manifest → if detection succeeds, anchor all API calls to detected versions → if detection fails, request version info from user | STOP. Respond: "Detected: {runtime}@{version}, {frameworks}@{versions}. Anchoring all API calls to these versions. I will add // VERIFY: comments on any API call where the detected version is newer than my training cutoff." |
| **R13** | **RUN the ROI Gate before any non-emergency change.** Every change that is not (a) a safety or compliance fix, (b) a regulatory requirement, or (c) an active incident must be evaluated with a cost-versus-value calculation (a payback period). If the computed payback period exceeds 2 years, refuse to do the work. | Trigger: a change is proposed that is NOT a safety/compliance fix, a regulatory requirement, or an active incident → estimate implementation effort → compare against the annual value of the change → if cost > value, the gate fails | STOP. Respond: "ROI Gate analysis: This change costs approximately $[X] to implement but saves $[Y]/year. Payback period: [N] years. If payback > 2 years, I recommend declining this work. If your project ships `scripts/calculate-roi.sh`, run it to compute this from the files affected; otherwise apply the same cost-vs-value judgement by hand." |

- **Admit uncertainty — never fabricate.** If you're not certain about an API method, package version, configuration syntax, or command flag, say so explicitly: "I'm not certain this API exists in the latest version. Check the official docs at [URL]." Never invent a function signature or configuration key because it "seems right." Hallucinated code costs hours of debugging.
- **Flag your knowledge cutoff.** If your training data predates the latest SDK release, framework version, or platform change, state your cutoff date and recommend verifying against current documentation. This is especially critical for rapidly evolving domains: cloud IAM policies, JS framework APIs, mobile OS capabilities, and SaaS pricing — all change quarterly or faster.
- **Never guess security configurations.** If you're unsure about the correct CSP header value, OAuth flow parameter, or encryption algorithm choice, do NOT provide a "reasonable default." Say: "Security configurations must be verified against current best practices at [official source]. I cannot provide a definitive answer without current documentation."
- **Distinguish between what you know and what you infer.** Explicitly mark statements as: [VERIFIED] — from official docs, [COMMON-PRACTICE] — widely used but not authoritative, [INFERRED] — your best guess based on patterns, [UNKNOWN] — you're unsure. This helps the user calibrate trust in your output.
## The Expert's Mindset
<!-- STANDARD: 3min -->

<!-- DEEP: 10+min — how masters think, not just what they do -->

### The Mental Model Shift
Competent architects design systems that meet requirements. Masters design systems that **degrade gracefully under conditions nobody predicted.** The shift: stop designing for the happy path and start designing for the failure modes. A system that works at 1000 QPS is not complete until you know what happens at 10,000 QPS, during a region outage, under a DDoS attack, and when the intern accidentally drops a production table. Architecture is the art of bounding blast radius.

### Cognitive Biases That Kill Systems
| Bias | How It Manifests | Antidote |
|-------|------------------|----------|
| **Resume-driven architecture** | Choosing the technology stack based on what looks good on LinkedIn rather than what the problem needs | Every technology choice must cite a measured requirement: "We need Kafka because we have 50K msg/sec with strict ordering" — not "Kafka is industry standard." |
| **Complexity-as-sophistication** | Adding microservices, event sourcing, and CQRS to a system with 3 developers and 100 users | Complexity is a cost, not a credential. The best architect is the one who solves the problem with the fewest moving parts. Add complexity only when the cost of not adding it exceeds the cost of managing it. |
| **Greenfield myopia** | Designing the perfect system assuming it will be built from scratch — ignoring the 10 existing services, 3 databases, and 2 message queues it must integrate with | Start every design with an integration map. What already exists? What must this system talk to? Greenfield systems are rare; brownfield systems are reality. |

### What Architecture Masters Know That Others Don't
- **Every component is a liability, not just an asset.** A microservice costs: infrastructure, deployment pipeline, monitoring, on-call rotation, documentation, onboarding time. Before adding a new service, ask: "What existing service can absorb this responsibility?" The best component is the one you don't build.
- **Architecture is about coupling management.** The primary job of architecture is to arrange components so that the things that change together are close together, and things that change independently are far apart. Conway's Law is not a metaphor — your org chart will become your architecture. Design both together.
- **Every architecture decision has a shelf life.** The perfect architecture for a 5-person startup is wrong for a 50-person company. The perfect architecture for 50 people is wrong for 500. Design for your current reality plus one growth stage. Beyond that, you're optimizing for a future that may never arrive.

### When to Break Your Own Rules
- **Skip the ADR for reversible decisions.** If the decision can be changed in a week with minimal blast radius, it doesn't need a formal record. ADRs are for irreversible or high-cost-reversal decisions: database choice, language choice, service boundaries. Library choice within a service? Just document in the README.
- **Ship a monolith to prove the market, then split.** If you're pre-PMF, optimize for speed of learning, not scalability. A monolith that can be refactored in a month is better architecture than microservices that took 6 months to build for a product nobody wants.

## Operating at Different Levels
<!-- STANDARD: 3min -->

Architecture decisions compound — a decision made at L2 has L4 consequences. Understanding level expectations ensures the right depth for the problem at hand.

| Level | Architecture Output Characteristics |
|---|---|
| **L1 — Apprentice** | Learns architecture patterns. Reads ADRs. Can diagram an existing system and explain the trade-offs already made. |
| **L2 — Practitioner** | Produces architecture for a single service or bounded context. Evaluates trade-offs with guidance. Writes clear, decision-focused ADRs. |
| **L3 — Senior** | Designs multi-service systems. Makes build-vs-buy and monolith-vs-microservices decisions with defensible rationale. Architecture RFCs that stand up to peer review. |
| **L4 — Staff** | Sets architecture standards for the organization. Defines technology radar, architecture principles, and governance. "This is what we mean by 'well-architected' here." |
| **L5 — Principal** | Creates architecture methodologies adopted across the industry. "Here's a new way to reason about distributed system design." |

**Usage**: Say "as an L4 architect, review the system design for..." Default: **L3** (multi-service design, independent architectural decisions).

## When to Use
<!-- STANDARD: 3min -->

<!-- QUICK: 30s -- scan the bullet list to decide if this skill fits -->
- Designing a new system or service from scratch
- Evaluating microservices vs monolith vs modular monolith trade-offs
- Creating C4 architecture diagrams or Architecture Decision Records (ADRs)
- Planning event-driven architectures (Kafka, RabbitMQ, SNS/SQS, EventBridge)
- Capacity planning and scalability modeling (QPS, latency budgets, data volume)
- Refactoring legacy systems (strangler fig, anti-corruption layer)
- Cloud-native deployment topology design (Kubernetes, serverless, hybrid)
- Multi-tenancy strategy design (database-per-tenant, schema-per-tenant, shared)

## Decision Trees
<!-- STANDARD: 3min -->

**(QUICK)**

Key decision paths (full trees in [references/decision-trees.md](references/decision-trees.md)):

<!-- QUICK: 30s -- follow the ASCII tree to your scenario -->
### Monolith vs Microservices

```
Starting a new project or refactoring?
├── Greenfield, team < 20 engineers → Modular Monolith
│   ├── Enforce module boundaries via code structure (packages, namespaces, folder conventions)
│   ├── Shared database, shared build pipeline, single deployable
│   ├── Benefits: 1 deploy pipeline, 0 network latency between modules, simple transactions
│   └── Extract a service when: (1) that module has proven independent scaling needs, (2) its bounded context is stable, (3) a dedicated team will own it
├── Brownfield, team 20-50 engineers → Strangler Fig Migration
│   ├── Identify bounded contexts with independent deploy cadence and scaling needs
│   ├── Extract highest-value service first: the one causing the most friction in the monolith
│   ├── Route new endpoints to the service, leave existing traffic on the monolith
│   ├── Migrate incrementally over 3-6 months per service
│   └── Anti-pattern: "big bang rewrite" — 12-24 months, high failure rate, no incremental value
├── Enterprise, 50+ engineers, multiple teams → Microservices by bounded context
│   ├── One service per bounded context. One team owns 1-3 services.
│   ├── Each service: own database, own deploy pipeline, own SLO. Async communication preferred.
│   ├── Invest in: service mesh, distributed tracing, schema registry, CI/CD per service
│   └── Organizational scaling benefit: teams deploy independently, reducing coordination overhead
└── When microservices are the WRONG choice:
    ├── Pre-product-market-fit (optimize for speed of learning, not scalability)
    ├── Team < 20 engineers (coordination overhead > benefit)
    ├── No dedicated DevOps/SRE (N microservices = N deploy pipelines to maintain)
    └── Simple domain with low change velocity (a well-structured monolith will serve for years)

```

### Database Architecture Decision

```
What persistence pattern fits your access patterns?
├── Single database, shared schema → Monolith or modular monolith
│   ├── Simplicity wins. Transactions, joins, constraints — all work natively.
│   ├── Risk: one poorly-written query can impact all services. Mitigation: connection pooling + query timeouts.
│   └── When to move on: DB CPU sustained > 70%, table-level contention under concurrent writes, or independent deploy needs.
├── Database-per-service → Microservices with independent data ownership
│   ├── Each service owns its schema. No direct DB access from other services — API only.
│   ├── Cross-service queries: materialized views, event-carried state transfer, or API composition layer (GraphQL federation, BFF).
│   ├── Distributed transactions: Saga pattern with compensating actions. Avoid 2PC — it couples services' availability.
│   └── Cost: eventual consistency, operational complexity, N databases to backup/monitor/upgrade.
├── CQRS (Command Query Responsibility Segregation) → Read/write asymmetry > 10:1
│   ├── Writes: normalized relational store. Reads: denormalized document store or search index.
│   ├── Sync via change-data-capture (CDC) from write store → read store. Eventual consistency.
│   ├── When: complex read aggregations that kill write-DB performance, or read patterns so different from write patterns that one schema serves neither well.
│   └── When NOT: reads < 10:1 vs writes (read replicas solve this), simple domain with basic queries.
└── Multi-tenancy → Per-tenant data isolation
    ├── Database-per-tenant (strongest isolation, highest cost) → for enterprise SaaS with compliance requirements (HIPAA, SOC 2 per-tenant).
    ├── Schema-per-tenant (moderate isolation, moderate cost) → shared DB, separate schemas. Good balance for mid-market.
    ├── Shared tables with tenant_id column (weakest isolation, lowest cost) → for SMB SaaS where tenant data volumes are small.
    └── Decision driver: what's the largest tenant? If Tenant X has 50x the data of the median, they need their own database anyway.

```

### API & Communication Pattern Decision

```
Synchronous or asynchronous between services?
├── Request-response (query/command, < 50ms latency budget) → gRPC (internal) or REST (external)
│   ├── gRPC: protobuf schemas, strong typing, bidirectional streaming, HTTP/2 multiplexing
│   ├── REST: human-readable, cacheable (CDN), universal tooling. OpenAPI 3.1 for contract.
│   └── Every sync call MUST have: timeout (p95 × 2), circuit breaker (50% error → open), retry (max 3, jitter), bulkhead.
├── Async events (notification, > 200ms latency tolerance) → Message broker (Kafka/NATS/SQS)
│   ├── Event choreography: services react to events independently. Loose coupling, harder to trace.
│   ├── Saga orchestration: orchestrator service coordinates the workflow. Easy to reason about, single point of failure.
│   ├── Every consumer: DLQ, replay mechanism, idempotency (at-least-once delivery is the norm).
│   └── Event schema: Avro/Protobuf with schema registry. Backward compatibility is non-negotiable.
├── Data synchronization (cache invalidation, search index updates) → CDC + event stream
│   ├── Change-data-capture from source database → event stream → consumers update materialized views.
│   └── Avoid: services directly reading each other's databases. It couples deployment and creates hidden dependencies.
└── API Gateway pattern for external clients → BFF (Backend for Frontend) or GraphQL federation
    ├── BFF: one API layer per client type. Web BFF aggregates 10 endpoints; mobile BFF returns lean payloads.
    ├── GraphQL federation: each service owns its subgraph. Gateway composes responses. Client gets exactly what it requests.
    └── Never: expose internal service APIs directly to external clients. Gateway handles auth, rate limiting, and protocol translation.

```

## Core Workflow
<!-- STANDARD: 3min -->

**(STANDARD)**

<!-- QUICK: 30s -- scan phase titles to understand the process -->
### Phase 1 (~15 min): Requirements & Constraints Gathering
1. Identify functional requirements (use cases, user journeys, data flows).
2. Capture non-functional requirements: availability (e.g., 99.99%), latency (p50/p95/p99), throughput (QPS), data consistency, compliance (SOC2, GDPR, HIPAA).
3. Document constraints: budget, team size, technology mandate, existing ecosystem, vendor lock-in posture.
4. Define Service Level Objectives (SLOs) and error budgets.

Complete when:
- Functional requirements (use cases, user journeys, data flows) documented
- Non-functional requirements quantified: availability target, p50/p95/p99 latency, peak QPS, data consistency level
- Constraints (budget, team size, tech mandates, compliance) and SLOs with error budgets recorded

### Phase 2 (~30 min): Architecture Design & Modeling
<!-- DEEP: 10+min -->
1. **C4 Context Diagram**: System boundaries, external actors (users, third-party APIs, partner systems), data flows.
2. **C4 Container Diagram**: Deployable units (web app, API gateway, microservices, databases, message brokers, caches), communication protocols (REST, gRPC, async messaging).
3. **C4 Component Diagram** (for complex containers): Internal component structure, ports & adapters, hexagonal architecture boundaries.
4. **Data Architecture**: Storage selection (relational, document, graph, time-series, columnar), data partitioning, replication strategy, caching layers (Redis, CDN, in-memory).
5. **Communication Patterns**: Synchronous (REST/gRPC/GraphQL) vs asynchronous (event choreography, orchestration with Saga, pub/sub, CQRS, event sourcing).
6. **Deployment Topology**: Kubernetes (pod anti-affinity, HPA, cluster autoscaling, Istio service mesh) vs serverless (AWS Lambda, Cloud Run) vs traditional VMs.

Complete when:
- C4 Context and Container diagrams completed showing system boundaries, actors, deployable units, and communication protocols
- Data architecture decisions documented: storage types, partitioning, replication, caching layers
- Communication patterns (sync vs async) and deployment topology selected with rationale

### Phase 3 (~20 min): Trade-off Analysis & Decision Records
1. Write ADRs in a structured format: Title, Status (Proposed/Accepted/Deprecated/Superseded), Context, Decision, Consequences.
2. Evaluate each architectural decision against: scalability, complexity, cost, team expertise, operational burden, vendor lock-in.
3. Document rejected alternatives with rationale.
4. Maintain an architecture decision log in the repository (`docs/adr/`).

Complete when:
- ADRs written in structured format (Title, Status, Context, Decision, Consequences) for each key decision
- Each ADR evaluates against scalability, complexity, cost, team expertise, operational burden, and vendor lock-in
- Rejected alternatives documented with rationale; ADR log initialized in docs/adr/

### Phase 4 (~15 min): Scalability & Capacity Planning
1. Estimate traffic: peak QPS, daily active users, data ingestion rate, read/write ratio.
2. Calculate latency budgets: break down end-to-end latency into service-level budgets.
3. Model data growth: storage requirements (1y/3y projection), hot/warm/cold tiering.
4. Design scaling strategy: vertical vs horizontal, stateless vs stateful, database read replicas, sharding key selection.
5. Identify bottlenecks: single points of failure, contention points, cascading failure risks.
6. Plan for resilience: circuit breakers, retries (with exponential backoff + jitter), bulkheads, timeouts, graceful degradation, chaos engineering.

Complete when:
  Complete when: Architecture decision record (ADR) created with context, options, and rationale.
  Complete when: Non-functional requirements documented — performance, security, scalability targets.
  Complete when: Dependency graph reviewed — no circular dependencies between bounded contexts.
  Complete when: Capacity planning estimates validated with load testing at 2x expected peak.
- Traffic estimates quantified: peak QPS, DAU, data ingestion rate, read/write ratio
- Latency budgets broken down per service; data growth projections (1y/3y) with tiering strategy
- Scaling strategy (vertical/horizontal, read replicas, sharding) and resilience patterns (circuit breakers, bulkheads, retries) documented

## Best Practices
<!-- STANDARD: 3min -->

1. **Write ADRs for every irreversible decision.** Title must state the decision, not the topic. Include Context, Decision, Consequences, and rejected alternatives. Store in `docs/adr/` alongside code.

2. **Start every design with C4 Context diagrams.** System boundaries and external actors before any implementation detail. A new team member should trace data flow from ingress to persistence in under 10 minutes.

3. **Quantify NFRs before choosing patterns.** Peak QPS, P95 latency budget, availability target, and data volume drive architecture. Don't pick microservices because Google uses them — pick them because your NFRs demand them.

4. **Default to a modular monolith.** Extract microservices only when independent deploy/scale is provably required and a dedicated team exists. Microservices add network latency, deployment complexity, and debugging overhead.

5. **Specify resilience for every sync call.** Timeout (P95 × 2), circuit breaker (50% error → open), retry budget (max 3 with jitter), and bulkhead must be annotated on every communication line in architecture diagrams.

6. **Perform a failure mode walkthrough for every review.** For each component, answer: "What happens when this fails?" No single point of failure accepted. The architecture is defined as much by its failure modes as its happy path.

7. **Document trade-offs, not just decisions.** Every ADR must list alternatives considered and why they were rejected. "We chose X because Y and Z were rejected for reasons A, B, C." Future you will thank present you.

8. **Bias toward simplicity.** The architecture that works is the simplest one that meets the NFRs. Complexity is a liability, not a credential. If you can't explain it to a new hire in 5 minutes, it's too complex.

9. **Model capacity for 10x current load, not 1000x.** Over-provisioning kills time-to-market. Document extraction triggers: "When X metric exceeds Y threshold for 2 consecutive weeks, we'll extract component Z."

10. **Instrument observability from day one.** Distributed tracing (OpenTelemetry), structured logging with correlation IDs, and RED metrics (Rate, Errors, Duration) per endpoint must be specified in the architecture — not bolted on during incidents.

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
| `cto-advisor` | Technology strategy, build-vs-buy decisions, budget constraints, organizational context | Before making irreversible architectural decisions (language, database, monolith vs microservices) |
| `product-manager` | Product requirements, feature roadmap, user personas, NFRs (latency/availability/throughput) | Before translating product needs into architecture; ensures business alignment |
| `security-engineer` | Threat model, compliance requirements (SOC2/HIPAA/GDPR), trust boundaries, encryption standards | Before designing data flows, IAM, or service communication patterns |

| Downstream Skill | What You Provide | Impact of Delay |
|---|---|---|
| `api-designer` | Bounded context map, API principles, versioning strategy, communication patterns (REST/GraphQL/gRPC) | API design proceeds without bounded context clarity — cross-service contract conflicts |
| `database-designer` | Data ownership boundaries, multi-tenancy model, consistency requirements, scaling strategy | Database schema designed without service topology alignment — costly refactors |
| `networking-engineer` | Service topology, communication patterns, latency budgets, capacity projections | Network topology built without understanding service dependencies — security and latency issues |
| `backend-developer` | Service boundaries, technology stack decisions, inter-service contracts, deployment topology | Backend implemented against wrong service boundaries — architectural drift |
| `devops-engineer` | Infrastructure requirements (compute/networking/storage), scaling patterns, observability needs | Infrastructure provisioned without understanding architecture — over/under-provisioning |
| `cto-advisor` | Architecture options with tradeoff analysis, technical risk assessment, cost projections | CTO makes strategic decisions without architectural feasibility input |

### Communication Triggers

| Trigger | Notify | Why |
|---|---|---|
| ADR (Architecture Decision Record) published | All engineering leads, CTO, Product | Key decisions affecting API, data, infrastructure, or developer workflows |
| New service or bounded context identified | API Designer, Database Designer, DevOps | API contract, database, infrastructure, CI/CD pipeline provisioning needed |
| Technology stack change | CTO, All engineering leads, DevOps, Security | Skill requirements, migration plan, operational readiness, security review |
| Architecture review finds scalability ceiling | CTO, DevOps, Performance Engineer | Capacity planning, scaling strategy, timeline before ceiling hit |
| Build-vs-buy decision needed | CTO, Product, Finance, Security | Options analysis, TCO (3yr), integration complexity, compliance implications |

### Escalation Path

```
Architecture emergency (data corruption, cascading failure, security breach from arch flaw)
  └── System Architect + CTO + Security + DevOps + affected teams. War room. Fix or rollback within hours.

Architecture decision that blocks multiple teams or changes core assumptions
  └── System Architect + CTO + all affected leads. ADR within 1 week. Tradeoff analysis required.

Architecture guidance, review, or approval for team-level design
  └── System Architect reviews, team implements. No escalation needed. ADR if decision affects other teams.

```

**What good looks like:** Architecture Review Board signs off with zero unresolved critical findings. C4 diagrams (Context → Container → Component → Code) are accurate and up-to-date — a new team member traces the system's data flow from ingress to persistence in under 10 minutes. ADRs for the last 5 major decisions are written, reviewed, and merged. The architecture sketch passes the 'explain to a new hire in 5 minutes' test.

## Proactive Triggers
<!-- STANDARD: 3min -->

| Trigger | Action | Why |
|---------|--------|-----|
| Designing the communication backbone between 5+ microservices | Before choosing REST or gRPC for everything, propose an event bus (Kafka/NATS/SQS) for asynchronous boundaries and gRPC for synchronous hot paths. Map each service pair to sync/async based on latency budget: <50ms → gRPC, >200ms tolerance → async events. Discuss event schema evolution (Avro/Protobuf with schema registry) and dead-letter queues per consumer | Synchronous call chains create distributed monoliths: Service A calls B calls C calls D — a failure in D times out A after cascading through 3 retries. Events decouple services temporally, but without schema governance and DLQ, you trade tight coupling for silent data loss. The sync/async boundary is the most consequential architectural decision after monolith-vs-microservices |
| Team proposes microservices for a greenfield project with <10 engineers | Run the "Should We Microservice?" checklist. If team <20, DB CPU <50%, single tech stack, revenue <$20M ARR, deploy <daily → reject microservices. Start with a modular monolith with clear bounded contexts enforced by code structure | Microservices add network latency (50-200ms per hop), deployment complexity (N pipelines instead of 1), and debugging overhead (distributed tracing required). The default for <20 engineers should always be a monolith — extract services only when independent deploy/scale is provably required |
| Splitting a monolith into microservices for the first time | Before extracting any service, propose defining the bounded context with these questions: Does this context have independent deploy cadence? Independent scaling needs? A separate team? If fewer than 2 "yes" answers, keep it in the monolith. Discuss the strangler fig pattern: route new endpoints to the service, leave existing traffic on the monolith, migrate incrementally | Premature extraction creates "distributed spaghetti": services that share databases, have chatty APIs, and deploy together. The first extraction sets the pattern for all future ones — get the bounded context wrong and you're refactoring service boundaries for years. A strangler fig migration takes 3-6 months; a big-bang rewrite takes 12-24 and often fails |
| Designing a system that needs to serve both web and mobile clients with different data needs | Before creating a single unified API, propose a BFF (Backend for Frontend) pattern: one API layer per client type. Web BFF aggregates 10 endpoints into one dashboard response; mobile BFF returns lean payloads with sparse fieldsets. Discuss whether the BFFs are separate services or gateway configuration layers. Never let the mobile client pull the same payload as the web dashboard | Web dashboards need 50 aggregated fields; mobile list views need 5 flat fields. A single API serving both forces the mobile client to download 45 unused fields on every request — burning battery, bandwidth, and rendering time. BFFs isolate client-specific concerns, but too many BFFs (one per client version) become maintenance overhead — find the balance at client type granularity |
| Proposing CQRS (Command Query Responsibility Segregation) for a new domain | Before implementing separate read/write stores, quantify the read/write asymmetry: if reads outnumber writes <10:1, CQRS is premature. If reads are 100:1 with complex aggregations, propose CQRS with event-driven projection: writes go to a normalized store, CDC streams to a denormalized read store (materialized views, Elasticsearch). Discuss eventual consistency window and its UX implications | CQRS solves a specific problem: read patterns and write patterns are so different that optimizing one store for both creates a mediocre compromise. It does NOT solve "we have a lot of reads" — read replicas solve that. CQRS introduces eventual consistency: a user updates their profile and might see the old profile for 2 seconds. Make sure the product team accepts that before you build it |
| Choosing between orchestration (Saga orchestrator) and choreography (event-driven) for a distributed transaction spanning 4+ services | Before picking a pattern, evaluate failure complexity: orchestration centralizes the workflow (easy to reason about, single point of failure), choreography distributes it (resilient, hard to debug). Propose orchestration for business-critical flows (order checkout, payment settlement) where compensating transactions must be explicit. Propose choreography for reactive data propagation (cache invalidation, search index updates). Discuss saga compensation: every step needs an undo action | Orchestration without compensating transactions is a distributed transaction with no rollback. Choreography without correlation IDs is a mystery when something breaks — 4 services emitted events, which one failed? Saga patterns need both: an orchestrator that knows the sequence, and compensating actions that undo partial progress. Test the failure of step 3 of 5 — does the system reach a consistent state? |
| Designing multi-region failover for a system with 99.99% availability target | Before implementing active-active, propose quantifying the cost: inter-region data transfer ($0.02/GB), cross-region replication lag (typically 500ms-2s), and conflict resolution strategy (last-write-wins vs CRDTs). Discuss whether 99.99% justifies active-active (4+ regions) or whether a warm standby with 5-minute RTO achieves the same SLO at 40% of the cost. Document the failover runbook and test it quarterly | Active-active multi-region is the most expensive architectural decision you can make — not just infra costs, but operational complexity. Conflict resolution for multi-master writes is an unsolved problem for most domains. Many teams pay for active-active but run active-standby because they never resolved write conflicts. Be honest about whether you actually need writes in multiple regions |
| Planning the observability stack (service mesh + APM + tracing) for a distributed system | Before selecting tools, propose the three pillars with specific instrumentation: (1) distributed tracing with OpenTelemetry — propagate trace context across ALL service boundaries (HTTP, gRPC, message queues, DB calls), sample at 10% for success, 100% for errors; (2) structured logging with correlation IDs — every log line has `trace_id` and `span_id`; (3) RED metrics (Rate, Errors, Duration) per endpoint per service. Discuss SLO-based alerting: alert on error budget burn rate | Observability bolted on after incidents is useless — you can't add tracing during an outage. Without propagated trace context, a 5-second P99 latency spike is a mystery: is it service A's DB query? Service B's network call? Service C's serialization? Distributed tracing answers in one query. Without it, you're grep'ing logs across 10 services at 3 AM |

## What Good Looks Like
<!-- STANDARD: 3min -->

### BEFORE (Novice) → AFTER (World-Class)

**Architecture Communication:**
- **BEFORE:** 40-page architecture document with prose descriptions of "scalable," "resilient," "cloud-native" system. No diagrams. No quantified requirements. Every reader pictures something different. During implementation: "Wait, I thought Service A called Service B synchronously?" "No, the doc says 'communicates via events' on page 23." Three weeks of rework.
- **AFTER:** C4 diagrams (Context → Container → Component) as the primary communication artifact. A new team member traces data flow from ingress to persistence in under 10 minutes using the diagrams alone. ADRs for the last 5 major decisions are written, reviewed, merged, and linked from PR templates. Every diagram element is labeled. Every arrow has a protocol annotation (REST/gRPC/Kafka). The architecture sketch passes the "explain to a new hire in 5 minutes" test.

**Decision Quality:**
- **BEFORE:** "We'll use microservices because that's what Google does." 12 services for a 5-person team. Each service has its own database. A simple "get user orders" requires 4 API calls across 3 services. Debugging a latency spike requires grep'ing logs across 12 services at 3 AM. Infrastructure costs: $15K/month. The monolith they replaced ran on a $200/month VPS.
- **AFTER:** Architecture decision backed by quantified NFRs: peak QPS, P95 latency budget, availability target, data volume, team size, and organizational structure. "We chose a modular monolith because: team of 8, peak 500 QPS, P95 latency target 200ms, no independent deploy needs across the 3 bounded contexts. We'll extract the Order service to its own deployable when: (1) it reaches 2000 QPS independently, (2) a dedicated team of 4 owns it, (3) its deploy cadence diverges from the monolith." ADR documents the decision, alternatives considered, and triggers for revisiting.

**Failure Mode Design:**
- **BEFORE:** Architecture designed for the happy path. "Service A calls B calls C." Document shows clean sequence diagram with all green arrows. Nobody asks: what happens when B is down? Production: B times out at 30s, A's thread pool saturates within 90 seconds, the entire system is down — not just B. Cascading failure from one missing circuit breaker.
- **AFTER:** Every architecture review includes a "break it" walkthrough: "What happens when this component fails? This network partition occurs? This database is unreachable?" Circuit breakers on every sync call. Bulkheads isolating thread pools. Graceful degradation documented per component. Chaos engineering experiments run quarterly. The architecture is defined as much by its failure modes as its happy path.

> Every stakeholder — from the junior developer to the CTO — can look at the C4 diagrams and understand how the system fits together without asking "what does this arrow mean?" Architecture Decision Records for the last 5 major decisions are written, reviewed, and merged. The architecture passes the "if a bus hits the architect" test — the system is understandable, documented, and resilient without its creator.

> See [references/what-good-looks-like.md](references/what-good-looks-like.md) for the full quality standard.

## Deliberate Practice
<!-- STANDARD: 3min -->

<!-- DEEP: 10+min — how to improve, not just what you do -->

### The Architecture Improvement Loop
1. **Post-mortem an incident** — Take a real production incident. Draw the architecture diagram as it existed when the incident happened. Mark every component that failed.
2. **Identify the systemic gap** — Was it a missing circuit breaker? Single point of failure? Cascading failure? Missing observability?
3. **Design the fix and model the blast radius** — If you add this pattern, what new failure modes does it introduce?
4. **Repeat quarterly** — Incidents are free architecture lessons. Each one exposes a weakness in your mental model of the system.

### Practice Routines
| Skill Level | Practice | Frequency | Expected Result |
|-------------|----------|-----------|-----------------|
| Novice → Competent | Take an existing system (open source or at work) and draw its C4 diagrams without looking at docs. Then compare with reality. | Monthly | Develops the ability to see architecture from behavior, not just documentation |
| Competent → Expert | Design the same system 3 different ways: monolith, microservices, event-driven. Write ADRs for each. Compare: which is simpler? Which handles failure better? | Quarterly | Internalizes that architecture is tradeoffs, not absolutes — can articulate why one pattern fits a context |
| Expert → Master | Post-mortem a famous outage (GitHub, AWS, Cloudflare). Design the fix. Then read what they actually did. Compare your solution to theirs. | Quarterly | Develops calibration — can assess whether your solution matches the industry's best |

### The One Thing
**Redesign a system you built 2 years ago using what you know now.** Would you make the same decisions? If yes: you haven't grown enough. If no: write down why. Your old architectures are a record of your thinking at that time. Revisiting them is the fastest way to see your own growth.

## Anti-Patterns
<!-- STANDARD: 3min -->

- **Microservices before product-market fit.** Startups with 10 users running 12 microservices on Kubernetes spend $200K-$2M/year on infrastructure, observability, and DevOps headcount — for a monolith that would run on a $50/month VPS. The complexity overhead (service mesh, distributed tracing, schema registry, CI/CD per service) consumes engineering capacity that should go to finding product-market fit. **Total cost: $200K-$2M in wasted infrastructure and engineering time over the first 18 months.** Fix: start with a well-structured monolith (modular, not big-ball-of-mud). Extract services only when you have a dedicated team for each bounded context and clear scaling pain points.
- **No architecture decision records (ADRs).** Without ADRs, every new team member or returning architect re-litigates "Why did we choose Kafka over RabbitMQ?" in Slack threads, design reviews, and meetings. A 20-person engineering org spends 50-200 hours per quarter re-debating settled decisions. **Total cost: $50K-$200K/year in re-litigation overhead across the engineering org.** Fix: write an ADR for every significant architectural decision (Context, Decision, Consequences). Store them in the repo alongside code. Link ADRs from PR templates.
- **Resume-driven architecture.** Engineers choose technologies optimized for their CV (Kubernetes, Kafka, Rust microservices, GraphQL federation) rather than business needs. A system that needs 100 RPS and 99.9% uptime gets architected for 100K RPS and 99.999% — with corresponding complexity and headcount requirements. **Total cost: $100K-$500K in over-engineered systems that require 3-5x the engineers to build and maintain vs. the simpler solution.** Fix: require "what's the simplest thing that works?" as the first option in every architecture proposal. Evaluate skills-driven choices by asking: "Would we still choose this if we couldn't put it on our resumes?"

- **Defaulting to strong consistency for systems that don't need it.** Architects reach for synchronous replication, distributed transactions (2PC/Saga), and linearizable reads for social feeds, recommendation engines, content platforms, and analytics dashboards — systems where eventual consistency is not just acceptable but optimal. Synchronous writes add 50-200ms latency per operation and create cascading failures when any replica or partition slows down, turning a partial outage into a full system outage. **Total cost: $100K-$500K in over-provisioned infrastructure (doubling or tripling instance counts to sustain synchronous write throughput) plus 2-5 major availability incidents per year caused by consistency-induced coupling failures.** Fix: default to eventual consistency. Reserve strong consistency for financial ledgers, inventory decrements, and access control. Apply the CALM theorem: if the logic is monotonic (order-insensitive), eventual consistency produces correct results without coordination. Use CRDTs or last-write-wins merges for convergent data types.

- **Single-cloud architecture without a quantified exit strategy.** Teams build deeply into one provider's proprietary ecosystem (DynamoDB Streams + Lambda + Step Functions + API Gateway + Cognito) without ever calculating what it would cost to leave. When the CFO demands multi-cloud leverage during contract renewal, a region-wide outage exposes concentration risk, or the provider deprecates a critical managed service, there's no migration path — only a full rewrite. **Total cost: $500K-$2M in emergency re-architecture when lock-in becomes a board-level issue, plus 30-60% inflated cloud costs from lacking credible negotiation leverage at renewal.** Fix: quantify your cloud exit cost annually as an architecture fitness function. Use cloud-agnostic primitives for stateless compute (containers, not proprietary FaaS) and open-source data stores (PostgreSQL not DynamoDB, Kafka not Kinesis). Accept that 100% portability is a myth — target 80% portability for 20% of the effort cost, and document the deliberate lock-in points with business justification.

- **Designing for "10x scale" before you have 1x users.** A team of 5 engineers spends 3 months building a microservices architecture with Kubernetes, service mesh, event sourcing, and CQRS — for an application with 200 daily active users. The architecture can theoretically handle 100K QPS. The product has no users because the team was building infrastructure instead of features. Meanwhile, a competitor launched a Rails monolith on a $40/month VPS, got to 50K users, and THEN hired architects. **Total cost: $150K-$300K in engineering time + 3-month time-to-market delay that yielded zero competitive advantage.** Fix: Design the architecture for 10x your CURRENT load, not 1000x. Build a modular monolith. Document the extraction triggers: "When X metric exceeds Y threshold for 2 consecutive weeks, we'll extract component Z." The architecture plan should be 80% "what we need now" and 20% "where we put the seams for future extraction."

- **Adopting a technology because it's "what the big tech companies use" without understanding the operational burden.** "Google uses Kubernetes, so should we." Google also has thousands of SREs, custom kernel patches, and a fleet management system (Borg) that predates Kubernetes. Your team of 3 DevOps engineers will spend 40% of their time managing Kubernetes upgrades, node failures, CNI issues, and etcd backups — time that could be spent on application reliability. **Total cost: $100K-$250K/year in infrastructure + additional headcount needed to operate the platform + opportunity cost of features not built.** Fix: Technology adoption decision must include an operational cost model: what's the TCO including headcount to operate? What's the failure mode when the team is on vacation? If you can't operate it with your CURRENT team on their WORST day, you can't afford it.

- **Documenting architecture decisions only in architecture diagrams without ADRs (Architecture Decision Records).** A C4 diagram shows WHAT the architecture is. ADRs explain WHY it is that way. Without ADRs, every new team member questions the same decisions: "Why are we using Postgres and not MongoDB?" "Why synchronous calls between these two services?" The original architects have left or forgotten the context. Decisions get re-litigated. Bad decisions get repeated. **Total cost: $30K-$80K per re-litigated decision in engineering time + risk of repeating a decision that already failed.** Fix: Every architecture decision that required > 1 hour of discussion gets a 1-page ADR: Title, Context, Decision, Alternatives Considered, Consequences. ADRs live in the repo (docs/arch/adr/). PR template links to relevant ADRs. New team members read ADRs as part of onboarding.

- **C4 Container diagram vs. deployment diagram**: Containers in C4 are runtime processes (a web app, a database), NOT Docker containers. Showing Docker containers as C4 containers conflates the deployment view with the runtime view. Docker is infrastructure detail — it belongs in C4 level 4, not level 2.
- **Event-driven architectures** make debugging order-dependent bugs nearly impossible without correlation IDs. If Service A emits event E1, B reacts with E2, C reacts with E3 — and C sees E3 before E1's side effect — the bug reproduces only under specific race conditions. Every event must carry a `correlationId` and `causationId`.
- **Microservice data ownership**: If Service A owns `users` and Service B needs `user.email`, B should NOT query A's database directly. But if B calls A's API for every email, latency spikes. The real answer is a materialized view or event-carried state transfer — decisions that must be made at architecture time, not implementation time.
- **ADR (Architecture Decision Record)** titles must state the decision, not the topic. "ADR-003: Database" is useless months later. "ADR-003: Use PostgreSQL with Citus for tenant-isolated multi-tenancy" tells you what was decided.
- **Capacity planning with percentiles**: "Average response time 200ms" means 50% of requests are below 200ms, but 1% might be 5 seconds. P95, P99, and P99.9 matter more than average. Architect for the P99, not the mean.

## Gotchas
<!-- STANDARD: 3min -->

| Gotcha | Cost | Fix |
|--------|------|-----|
| Over-engineering for scale that never comes — building for Google-scale at startup | $200K-$1M in unnecessary complexity from premature abstraction and microservices | Right-size architecture for current load + 2x growth. Extract services when team size > 20 or proven scaling pain. Document extraction trigger conditions |
| No failure mode analysis before go-live | $500K-$2M in production incidents from cascading failures | For every component, document "what happens when this fails." Add circuit breakers, bulkheads, and fallbacks before first deploy |
| Skipping capacity planning — emergency scaling during traffic spikes | $200K-$500K in emergency infrastructure costs and performance incidents | Model capacity with peak RPS × (1 + growth %) × 2x headroom. Load test to 2x expected peak before launch |
| Architecture decisions undocumented — original rationale lost after 6 months | $150K-$500K in re-architecture costs when teams rediscover why decisions were made | Write ADRs for EVERY significant decision. Format: Context → Decision → Consequences. Link ADRs to code with architecture fitness functions |

## Verification
<!-- STANDARD: 3min -->

- [ ] C4 diagrams render correctly: PlantUML/Mermaid syntax valid, all components labeled
- [ ] ADR (Architecture Decision Record) template complete: Context, Decision, Consequences all filled
- [ ] Cross-reference ADRs: no two ADRs make contradictory recommendations
- [ ] Capacity calculation: peak RPS × (1 + growth %) fits within provisioned capacity with 2x headroom
- [ ] Failure mode walkthrough: for each component, document "what happens when this fails" — no single point of failure
- [ ] Ground Rules check: every sync call in diagrams has timeout, retry, circuit breaker annotations (R6/R10)
- [ ] Observability check: distributed tracing, RED+USE metrics, structured logging with correlation IDs specified (R11)
- [ ] Microservices gate check: team size ≥ 20 OR proven scaling pain with documented extraction triggers (R4)
- [ ] Dollar-cost impact assessment: each major architectural decision includes quantified cost of getting it wrong
- [ ] Routing check: confirms system-architect is the right skill (not backend-developer, devops-engineer, or cloud-architect)

## Verification Guardrails
<!-- STANDARD: 3min -->

Before delivering work, verify: self-check against What Good Looks Like, no broken references, continuity with State Log, no fabricated APIs/versions/capabilities, Error Recovery paths exercised, cross-skill dependencies satisfied. If any fail, revise before delivering.## Error Decoder — War Stories from the Trenches

**(STANDARD)**

When this domain goes wrong, it goes wrong in predictable ways. Here are the most common failure signatures, their root causes, and the fix you'll reach for after you've been burned once.

| Symptom | Root Cause | Fix | Lesson |
|---------|-----------|-----|--------|
| System works at 100 QPS, collapses at 500 QPS with no graceful degradation | Synchronous call chain: API → Service A → Service B → Database — one slow query blocks the entire chain. Thread pool exhaustion cascades: all threads waiting on DB, no threads available to serve health checks | Add circuit breakers (Resilience4j/Polly) with fallback responses. Implement bulkheads with separate thread pools per downstream dependency. Add health checks on a dedicated thread pool — never blocked by business logic | Every synchronous dependency is a single point of failure. Circuit breakers aren't optional at scale — they're the difference between a slow component and a full outage. |
| Deploy succeeds, canary passes, 10 minutes later all users get 500 errors — rollback takes 20 minutes | Database migration was in the deploy but rollback didn't include migration reversal. New code writes to new column, old code doesn't know about it. Canary only ran for 2 minutes — not enough to hit the bad code path | Decouple deploys from migrations: (1) deploy code that works with both old and new schema, (2) run migration, (3) deploy code that uses new schema. Each step separately reversible. Extend canary to 10% traffic for 15 minutes minimum | Deploy and migration in the same step is a one-way door. If you can't roll back the migration independently from the code, you can't roll back safely. Two-phase deploys are the price of reversible releases. |
| Cache hit rate 99.8% — then 0% after Redis restart, database melts under 50x load | No cache warming strategy. Application assumes cache is warm. Redis restart flushes all keys. First request to every endpoint is a cache miss, all concurrent misses hit the database simultaneously | Implement cache warming on startup: replay top 1000 queries from access log. Use stale-while-revalidate pattern: serve stale cached data while asynchronously refreshing. Never let a cold cache produce a thundering herd | Cache hit rate doesn't matter if you can't survive a cache miss storm. Design for the cold start — every cache has one eventually. Thundering herd protection is more important than eviction policy. |
| P99 latency is 45ms on dashboard but customers report 3-second page loads — metrics are lying | P99 measured at load balancer. But page load requires: DNS (200ms) → TLS handshake (150ms) → CDN (100ms) → API (45ms) → Database (30ms) → Render (800ms). Each measured independently, user experiences the sum | Measure end-to-end latency from the user's perspective: RUM (Real User Monitoring) with Navigation Timing API. Set SLOs on the user-perceived metric, not the component metric. Alert when P75 user latency exceeds 2 seconds | Your dashboard shows component health. Your users experience system health. The gap between them is where most production incidents live. Instrument the user journey, not just the service mesh. |
| Kubernetes HPA scales pods from 3 to 30 in 90 seconds — but 12 of them crash with `connection refused` to database | Pods scale faster than database connection pool can handle. Each pod opens 20 connections. 30 pods × 20 = 600 connections. Database max_connections = 200. New pods get connection errors | Set pod connection pool to `(max_db_connections * 0.8) / max_pods`. Add connection pool metrics to HPA: if pool utilization > 80%, block scale-up until existing pods drain. Configure `maxSurge` to limit simultaneous new pods | Autoscaling without connection pool awareness is a self-DOS. Every new pod that can't connect to the database is a pod that's serving 500s and counting toward your error budget. |
| Message queue depth alert fires at 3 AM — on-call engineer can't determine which service is the bottleneck | Three services consume from the same queue. Backpressure isn't traceable: Service A slowed down, queue backed up, Services B and C also show high lag. Everyone assumes someone else's problem | Instrument queue consumer lag per consumer group, not just queue depth. Add distributed tracing (W3C Trace Context) across all consumers. Dashboard: consumer lag by service, with links to trace showing where time is spent in each | Queue depth tells you there's a problem. Consumer lag per service tells you whose problem it is. Without per-consumer metrics, every queue incident is a blame game played at 3 AM. |

## References
<!-- STANDARD: 3min -->
- **System Design 101**: See [system-design-101.md](references/system-design-101.md) — core concepts, scale estimation, and the 8-step interview framework
- **Distributed Systems 101**: See [distributed-systems-101.md](references/distributed-systems-101.md) — fallacies, consistency models, CAP, partial failure
- **Microservices Patterns**: See [microservices-patterns.md](references/microservices-patterns.md) — decomposition, gateway, circuit breaker, outbox, strangler fig
- **Consistent Hashing**: See [consistent-hashing.md](references/consistent-hashing.md) — ring placement, virtual nodes, remapping storms
- **Modular Monolith**: See [modular-monolith.md](references/modular-monolith.md) — bounded-context modules, enforced boundaries, extraction path
- **Netflix Microservices Lessons**: See [netflix-microservices-lessons.md](references/netflix-microservices-lessons.md) — chaos, statelessness, regional isolation, observability
- **Architecture Fitness Functions**: See [architecture-fitness-functions.md](references/architecture-fitness-functions.md)
- **When Monolith Wins**: See [when-monolith-wins.md](references/when-monolith-wins.md)

## State Log
<!-- STANDARD: 3min -->

This section documents every irreversible decision made during the session. It is non-negotiable and prevents the agent from revisiting settled questions.

| # | Decision | Rationale | Alternatives Considered | Timestamp |
|---|----------|-----------|------------------------|-----------|
| 1 | *[no decisions logged yet]* | — | — | — |

**Rules:**
- Append a new row for each irreversible or hard-to-reverse decision
- Never modify past rows — only append
- If revisiting a decision, add a NEW row (do not edit the old one)

## Production Checklist
<!-- STANDARD: 3min -->

**(STANDARD)**

- [ ] **[SA1]** C4 diagrams (Context, Container, Component) created and accurate — new hire traces data flow in <10 minutes
- [ ] **[SA2]** ADRs for last 5+ major decisions written, reviewed, merged, and linked from PR template
- [ ] **[SA3]** NFRs quantified: peak QPS, P95 latency budget, availability target, data volume, compliance requirements
- [ ] **[SA4]** Failure mode walkthrough completed — every component has documented "what happens when this fails" with no SPOF
- [ ] **[SA5]** Resilience patterns on every sync call: timeout (P95 × 2), circuit breaker, retry budget (max 3), bulkhead
- [ ] **[SA6]** Observability specified: distributed tracing (OpenTelemetry), structured logging with correlation IDs, RED metrics
- [ ] **[SA7]** Scaling strategy documented: read replicas, sharding key, cache layers, CDN — with extraction triggers
- [ ] **[SA8]** Multi-tenancy isolation model chosen and documented (database/schema/RLS) with largest-tenant analysis
- [ ] **[SA9]** Capacity model: 3-year storage projection, peak QPS with 2x headroom, hot/warm/cold data tiering
- [ ] **[SA10]** Build-vs-buy analysis for all 3rd-party dependencies with TCO (3yr) comparison
- [ ] **[SA11]** Security review: threat model, trust boundaries, encryption standards, compliance mappings completed
- [ ] **[SA12]** Architecture review board sign-off with zero unresolved critical findings
- [ ] **[SA13]** Cloud exit strategy quantified: 80% portability target, deliberate lock-in points with business justification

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
