---
name: multi-tenancy-engineering
description: "\"Use when designing or auditing tenant isolation in a SaaS or platform: isolation models (silo/pool/bridge), noisy-neighbour defence, per-tenant quotas and rate limits, tenant-scoped data access, or a cross-tenant leak investigation. Handles the isolation decision tree, enforcement points, leak-test design and tenant lifecycle (onboard/offboard/migrate). Do NOT use for generic schema design and normalization (database-designer), SaaS pricing or packaging (saas-monetization-strategist), generic API design (api-designer), or platform build tooling (platform-engineer).\""
author: "Sandeep Kumar Penchala"
type: architecture
status: active
version: "1.0.0"
updated: 2026-12-03
tags: [multi-tenancy, saas, isolation, noisy-neighbor, quotas, tenant-security, data-leak]
license: MIT
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples:
  - skills/04-architecture/multi-tenancy-engineering/examples/backtest
  consumes_from: [system-architect, database-designer]
  feeds_into: [secure-api-design]
token_budget: 3500
workflow:
  artifacts:
    inputs: [tenant-model, data-classification, traffic-profiles]
    outputs: [tenancy-plan]
  completion:
    criteria:
      - "The isolation model (silo/pool/bridge) is chosen per tier with cost and risk stated"
      - "Every data-access path is tenant-scoped at an enforced boundary, not by convention"
      - "Noisy-neighbour defence exists — per-tenant quotas, rate limits and fair scheduling"
      - "A cross-tenant leak test exists and has been run"
      - "Onboarding, offboarding and tenant migration procedures are written"
    evidence: required
  escalate_to: [human-gate]
---

# Multi-Tenancy Engineering

> **Portability target:** Spec-level. This skill encodes isolation models and enforcement design, not one vendor's SaaS console. Database and queue examples are capability illustrations; every rule is checkable in any stack.

Multi-tenancy is where correctness and reliability meet business model. A cross-tenant data leak is an existential incident — worse than downtime — and the noisy neighbour is the classic capacity failure. Neither is acceptable as "we'll catch it in review": isolation must be an enforced property of the design, with a test that proves it.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | Schema or queries contain a `tenant_id` column pattern, or "workspace/org scoping" is discussed | **Isolation Audit** — Decision Tree 1 |
| A2 | Reports of one customer's load slowing others, or a noisy-neighbour incident | **Quota & Fairness Design** — Tree 2 |
| A3 | "We need per-tenant encryption/keys" or a security review of tenant separation | **Data Isolation Design** — Tree 3 |
| A4 | Tenant onboarding/offboarding/migration design requested | **Tenant Lifecycle** — Core Workflow step 6 |
| A5 | A suspected cross-tenant leak | **Leak Test** first — Core Workflow step 5, nothing else |

### Intent Route Questions

1. How many tenants, what size distribution (1:10:100 ratio), and do sizes change fast?
2. Which resources do tenants share: compute, database, queues, caches, storage?
3. What is the worst-case tenant behaviour the design must survive (runaway job, exfiltration attempt, accidental cross-query)?

## Anti-Rationalization **(QUICK)**

**AR-01 Conventions are not boundaries:** You CANNOT treat "every query includes tenant_id" as isolation. Conventions fail silently; enforcement must be a choke point that cannot be bypassed.

**AR-02 One leak is existential:** You CANNOT defer leak testing because "the risk is low." The test is cheap; the incident is not.

**AR-03 Noisy neighbour is a design bug, not a customer problem:** You CANNOT blame the customer whose batch job saturates shared compute. The platform must protect every tenant from every other tenant.

**AR-04 Isolation models are not permanent:** You CANNOT design without a migration path (silo ↔ pool ↔ bridge), because tenant economics change and the path must exist before it is needed.

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Every tenant-scoped data path must terminate at an enforced boundary (row-level security, per-tenant schema, per-tenant store, middleware-enforced filter) | A "WHERE tenant_id" appears in application code as the *only* control | Stop; move the check to the boundary |
| R2 | Every shared resource has per-tenant quotas: rate, concurrency, storage, compute | A shared resource without quotas appears | Add quotas before proceeding |
| R3 | The leak test must fail the build when tenant separation breaks | Leak test missing from the verification plan | Treat the design as unverified |
| R4 | Tenant size extremes (1 user vs 100k) must be named and designed for | Sizing assumes uniform tenants | Run Tree 1 with the extremes |
| R5 | Offboarding must remove access and data atomically, with a record | Offboarding described informally | Write the procedure with a check step |

## Anti-Hallucination

- **Admit uncertainty** — If you do not know the tenant size distribution, say so; the design differs materially for uniform vs skewed.
- **Flag your knowledge cutoff** — Platform-native isolation features (RLS, schema-per-tenant limits) evolve; verify current limits before depending on them.
- **Never guess security** — When isolation strength is ambiguous, choose the stronger model and document the cost.
- **[VERIFIED]** — Isolation model costs below are order-of-magnitude engineering estimates; per-vendor limits must be checked live.

## The Expert's Mindset **(QUICK)**

Multi-tenancy experts think in **blast radius**. Every shared thing — a database, a cache, a queue, a rate limiter — is a place where one tenant's behaviour can hurt another, and each has a different failure signature. They know isolation is a spectrum, not a boolean: silo (dedicated infrastructure), pool (shared with enforced separation), and bridge (shared control, isolated data plane) each trade cost against risk, and the honest design names the chosen point on that spectrum. They treat the tenant identifier the way security engineers treat credentials: it is set at the boundary, never trusted from the client, and its absence is an error. And they know the two tests that matter: the leak test (can tenant A ever read tenant B's data?) and the noisy-neighbour test (can tenant A's workload ever deny tenant B service?).

### What Multi-Tenancy Masters Know **(STANDARD)**

- **The skew matters more than the count.** 10k tenants where the largest is 0.1% of load is a different system from 50 tenants where the largest is 40%.
- **Isolation failure modes differ by model:** pools leak through missing predicates and index misconfigurations; silos fail through management-plane bugs (wrong instance attached to wrong tenant); bridges fail at the control/data boundary.
- **RLS is only as good as the policy's default-deny posture.** Row-level security that defaults to open on a missed flag is decoration.
- **Quotas must cover the burst, not the average.** A tenant's nightly job is the thing that wakes everyone up; concurrency caps beat rate caps for that.
- **Encryption-per-tenant is a key-management problem first.** The crypto is easy; rotating, revoking and scoping keys is the work.

### When to Break Your Own Rules **(DEEP)**

<!-- DEEP: 10+min -->
Internal tools with one "tenant" can start pooled with discipline and a dated note. Anything with legal or contractual separation obligations (health, finance, government) defaults to silo or bridge with per-tenant encryption, and the exception requires a written risk acceptance.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What multi-tenancy looks like |
|-------|-------|-------------------------------|
| L1 Solo | Single-tenant tool | No tenancy; document the assumption so it can be revisited |
| L2 Small | A few known tenants | Pooled DB with RLS + per-tenant quotas; manual onboarding |
| L3 Medium | Many tenants, skew emerges | Pooled data, isolated queues per size class; automated onboarding; leak test in CI |
| L4 Enterprise | Contractual isolation required | Bridge model or silo-per-class; per-tenant encryption; offboarding attestations |
| L5 Scale | Platform with marketplace | Multi-model: pool for tail, silo for whales; tenant cost attribution; migration tooling |

## When to Use **(QUICK)**

- Designing a new SaaS/platform and choosing silo vs pool vs bridge.
- Auditing an existing system for isolation gaps and noisy-neighbour exposure.
- A cross-tenant incident happened or is suspected.
- Adding per-tenant quotas, rate limits, or fair scheduling.
- Designing tenant onboarding, offboarding, or migration between isolation models.

## When NOT to Use **(QUICK)**

- SaaS packaging, pricing tiers, or monetization — `saas-monetization-strategist`.
- General REST/API contract design — `api-designer` (this skill feeds into `secure-api-design`).
- Database schema normalization in general — `database-designer`.
- Platform engineering (provisioning automation) — `platform-engineer`.

<!-- STANDARD: 3min -->

## Decision Trees **(STANDARD)**

### Tree 1 — Isolation Model Selection

```
What dominates: cost pressure or isolation obligation?
├── Hard isolation required (legal, contractual, security posture)
│   ├── Tenant count small, sizes large → SILO per tenant (or per class)
│   └── Tenant count large → BRIDGE: shared control plane, per-tenant data
│       plane (schema/keys/buckets per tenant)
├── Cost pressure dominates, no isolation obligation
│   ├── Tenant skew low, behaviour homogeneous → POOL with RLS + quotas
│   └── Tenant skew high (whales exist) → POOL for tail + SILO for whales
│       (multi-model), with migration path
└── Unknown
    └── Start POOL with strict quotas + leak test, keep the silo path
        designed but not built until skew data exists
```

### Tree 2 — Noisy-Neighbour Defence

```
Which shared resource is the complaint about?
├── Compute (CPU/memory) → per-tenant concurrency caps + fair scheduler
│   └── Cap concurrent jobs per tenant; queue the rest with priority classes
├── Database → connection pooling per tenant + query cost limits
│   └── Per-tenant connection pools; kill switches for runaway queries
├── Queues → per-tenant queues or sharded lanes
│   └── Separate queues per size class so one tenant's backlog can't delay others
├── Caches → per-tenant cache namespaces + memory quotas
│   └── Key namespacing at the cache layer; eviction per tenant
└── Network/API → per-tenant rate limits with burst allowances
    └── Token buckets keyed by tenant, not by IP or global
```

### Tree 3 — Data Isolation Enforcement

```
Where is the tenant boundary enforced?
├── Single shared table → Row-Level Security (default-deny) + middleware
│   └── Test: a query without tenant predicate must return zero rows
├── Shared schema with views → views as the only exposed surface
│   └── Test: direct table access must be revoked for app roles
├── Schema-per-tenant / DB-per-tenant → isolation by containment
│   └── Test: connection strings are resolved server-side, never client-supplied
└── Per-tenant encryption keys → envelope encryption with key hierarchy
    └── Test: key revocation makes the tenant's data unreadable within TTL
```

## Core Workflow **(STANDARD)**

1. **Profile the tenants.** Count, size distribution (name the extremes), behaviour classes (interactive, batch, bursty). This is the input every later decision depends on.
2. **Choose the isolation model per tier.** Run Tree 1; record cost and risk for the chosen point on the spectrum, and the migration path to the others.
3. **Design the enforcement points.** Run Tree 3; every data path ends at a boundary that cannot be bypassed (R1). The tenant ID is set server-side at the boundary.
4. **Design quota and fairness.** Run Tree 2 for each shared resource (R2); quotas cover bursts; priority classes for batch work.
5. **Write the leak test.** A test that provisions two tenants, attempts cross-access through every data path, and fails the build on success (R3). Include the management plane: wrong-instance, wrong-key, wrong-bucket.
6. **Write the lifecycle procedures.** Onboard (provision + verify), offboard (revoke + delete + attest — R5), migrate (between models, dual-write window, cutover check).
7. **Test the noisy-neighbour case.** One tenant runs a runaway workload; verify other tenants' latency stays inside SLO.
8. **Document and hand off.** The plan goes to `secure-api-design` for API hardening; keep the tenancy plan next to the architecture.

**Complete when:**
1. Complete when tenant profile written: count, size distribution, extremes named
2. Complete when isolation model chosen per tier with cost/risk rationale
3. Complete when every data path terminates at an enforced boundary, listed exhaustively
4. Complete when quotas exist for every shared resource, covering bursts
5. Complete when leak test exists and has run green on cross-tenant attempts
6. Complete when noisy-neighbour test run: other tenants stayed within SLO
7. Complete when onboard/offboard/migrate procedures written with verification steps
8. Complete when model migration path documented (silo ↔ pool ↔ bridge)

## Best Practices **(STANDARD)**

- **Set tenant ID at the boundary, once, server-side.** Client-supplied tenant IDs are the root of most cross-tenant bugs.
- **Default-deny isolation.** A missed predicate or flag must fail closed, not open.
- **Test the management plane.** Leaks happen in provisioning and migration, not only in queries.
- **Quota the burst.** Design for the tenant's worst legitimate hour, not its average.
- **Keep the migration path designed even if unused.** Moving a whale from pool to silo must be a procedure, not a re-architecture.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| Tenant A sees Tenant B's rows in a report | Missing predicate on one query path; convention-only isolation | Move filtering to enforced boundary (RLS default-deny); add the path to the leak test | Every query path is a boundary; the leak test must enumerate them all |
| One tenant's batch job slows everyone | No concurrency caps on shared compute | Per-tenant concurrency caps + priority classes for batch | Quotas protect the burst, not the average |
| Leak after a tenant migration | Migration tooling copied data without tenant rewrite | Migration runbook with post-cutover cross-tenant verification | Migrations are where isolation is most fragile |
| Offboarded tenant's data still visible | Offboarding removed access but not data/keys | Offboard = revoke keys + delete data + attest, in that order | Offboarding is an atomic procedure with a record |
| Connection storm from one tenant exhausts DB pool | Pooled connections without per-tenant limits | Per-tenant pools or admission control | Shared pools are a single point of failure between tenants |
| "We have RLS so we're safe" but the API returns all rows | RLS policy defaulting to open when a flag is missed | Default-deny policy + test that unpredicated queries return zero | The default posture is the security control |

## Error Recovery **(QUICK)**

- **Confirmed cross-tenant leak:** contain first (revoke the leaking path), notify per breach policy, then fix the boundary and extend the leak test with the exact path.
- **Noisy-neighbour incident:** apply the emergency quota, then design the permanent one from the incident's actual load signature.
- **Failed migration:** roll back to the dual-write source of truth; never "repair forward" across tenants without a fresh leak test.

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it provides | What you do with it |
|---|---|---|
| `system-architect` | Overall system decomposition | Place tenancy at the right boundaries |
| `database-designer` | Schema and datastore selection | Choose RLS vs schema-per-tenant mechanics |

| Downstream Skill | What you provide | What it does with it |
|---|---|---|
| `secure-api-design` | Isolation model + tenant boundaries | Hardens API surface against tenant-ID tampering |
| `chaos-engineer` | Noisy-neighbour test design | Fault-injects tenant extremes |
| `site-reliability-engineer` | Quota policies and runbooks | Folds into SLOs and on-call |

## Proactive Triggers **(STANDARD)**

- A tenant grows past 10% of platform capacity → re-run the skew analysis and Tree 1.
- A new shared resource is added (cache, queue, search) → quotas and leak-test coverage required.
- A tenant requests a bulk export/import → treat as a migration with post-verification.
- Contract with isolation obligations is signed → upgrade to silo/bridge + per-tenant keys.
- Support reports "customer X's stuff is slow" repeatedly → noisy-neighbour audit.

## Anti-Patterns **(STANDARD)**

- **"WHERE tenant_id = ?" in every query as the only control** — convention, not enforcement.
- **Rate limits keyed by IP or global bucket** — one tenant behind a NAT eats everyone's quota, and one tenant's burst blocks others.
- **Silo without management-plane tests** — dedicated infra leaks through provisioning bugs.
- **Leak test that only checks the primary query path** — leaks live in exports, reports, search, backups, and migrations.
- **Offboarding as "disable the login"** — access, keys, data and jobs must all be removed and attested.

## State Log **(QUICK)**

Record: tenant profile snapshot (count, skew), isolation model per tier, quota table, leak-test results by date, migration events. Update when skew changes >2× or a tenant crosses a size class.

## Production Checklist **(STANDARD)**

- [ ] Tenant profile written with extremes named
- [ ] Isolation model chosen per tier + migration path documented
- [ ] All data paths enumerated and boundary-enforced
- [ ] Quotas per shared resource, covering bursts
- [ ] Leak test in CI covering queries, exports, search, management plane
- [ ] Noisy-neighbour test run with SLO evidence
- [ ] Onboard/offboard/migrate procedures with verification steps
- [ ] Per-tenant key management (if applicable) with rotation and revocation

## What Good Looks Like **(QUICK)**

A design where the tenant boundary is a diagram you can point at, not a convention you can forget: every data path crosses an enforced choke point, the leak test fails the build on any cross-tenant success, one tenant's runaway job cannot degrade another's SLO, and offboarding a tenant is a single recorded procedure that ends with an attestation.

## Verification **(STANDARD)**

- Run the leak test against the real system: all cross-tenant attempts must fail closed.
- Run the noisy-neighbour test: other tenants' p99 must stay inside SLO during the attack workload.
- Offboard a test tenant end to end and verify zero residue (data, keys, sessions, jobs).
- Review every query path in the codebase for tenant predicates; each must terminate at the boundary.

## Verification Guardrails **(STANDARD)**

- A green leak test that doesn't cover exports/search/management plane is not evidence.
- A quota table without burst numbers is a placeholder.
- A migration without a post-cutover cross-tenant check is a leak waiting to happen.

## Deliberate Practice **(STANDARD)**

- **Drill 1:** Take a single-table schema and write the RLS policy with default-deny; list the five query paths that bypass it and how the leak test catches each.
- **Drill 2:** Design quotas for a shared queue with tenants of 1, 100, 10k workers; show how one tenant's backlog affects the others under each design.
- **Drill 3:** Write the offboarding runbook for a tenant with encryption keys, scheduled jobs and exports; find the three steps people forget.
- **Drill 4:** Model the cost of silo vs pool for 100 tenants at $X/month; find the tenant count where pooled RLS beats silo on cost at equal risk.
- **Drill 5:** Design a pool→silo migration for a whale tenant with a dual-write window and cutover criteria.

## References **(QUICK)**
- **[VERIFIED]** — golden cases pass (`bash scripts/eval-skill.sh multi-tenancy-engineering`) and the corpus gates are green at commit time (2026-12-03).

- `references/additional-resources.md` — Isolation-model cost models, RLS policy patterns, leak-test checklists

## Gotchas **(STANDARD)**

- **Search and export paths leak first.** Elasticsearch/OpenSearch indexes and CSV exports are usually outside the RLS boundary; the leak test must cover them. Cost signal: a cross-tenant leak is a $1M+ regulatory and trust incident, not a bug ticket.
- **Backups restore cross-tenant.** Restore tooling that rebuilds a pool from a silo-era backup can reassign ownership; verify post-restore. Cost signal: a production copy is a $500k+ GDPR-class exposure waiting for an auditor.
- **Tenant ID in the URL is still untrusted.** Set it from the authenticated session at the boundary. Cost signal: one noisy neighbour can cost $100k+ in SLO credits and churned tenants.
- **Cache keys without tenant namespace** are a leak with a short fuse — one collision and tenant A reads tenant B's payload. Cost signal: migration-time leaks have produced $250k+ remediation bills.
- **"Enterprise tier gets a silo"** without a migration procedure means the promise is fiction until the procedure exists. Cost signal: every unowned expiry becomes a $10k–$100k emergency-renewal scramble.
