---
name: api-evolution-engineer
description: "Use when APIs or data schemas must evolve without breaking consumers: compatibility policy, deprecation windows, consumer-driven contract tests, schema evolution rules, dual-write/dual-read migrations, or breaking-change classification., deprecating an API field that partners still call without breaking them. Handles compatibility contracts, consumer inventories and breaking-change gates. Do NOT use for initial API design (api-designer), database schema design (database-designer), or migration execution (migration-architect)."
author: "Sandeep Kumar Penchala"
type: architecture
status: active
version: "1.0.0"
updated: 2026-12-03
tags: [api-evolution, backward-compatibility, deprecation, contract-testing, schema-evolution, breaking-changes]
license: MIT
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples:
  - skills/04-architecture/api-evolution-engineer/examples/backtest
  consumes_from: [api-designer]
  feeds_into: [migration-architect]
token_budget: 3500
workflow:
  artifacts:
    inputs: [api-contracts, consumer-inventory, schema-versions]
    outputs: [evolution-plan]
  completion:
    criteria:
      - "A compatibility policy is written — what may change additively, what requires deprecation"
      - "Every API has a consumer inventory with usage telemetry per field and version"
      - "Deprecation windows are defined with announced dates and removal criteria"
      - "Contract tests run against real consumer patterns before every breaking change"
      - "Schema evolution rules per datastore are explicit, with dual-read/dual-write windows"
    evidence: required
  escalate_to: [human-gate]
---

# API Evolution Engineer

> **Portability target:** Spec-level. This skill encodes compatibility discipline, not one framework's versioning syntax. GraphQL/REST/gRPC/Protobuf examples are illustrative; the policy transfers.

External dependencies are a named root-cause category in incident research, and API changes are the classic cross-team breakage: the change is safe by every test, and it breaks someone else's integration overnight. Evolution is therefore a discipline of its own — not "designing APIs" (that is api-designer) but *changing them safely while the world depends on them*. This skill owns the policy, the inventory, the deprecation machinery, and the verification that makes breaking changes boring instead of dangerous.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | "Can we change/remove this field?" asked | **Change Classification** — Decision Tree 1 |
| A2 | A breaking change is proposed or an integration broke | **Deprecation Design** — Tree 2 |
| A3 | "Who consumes our API?" cannot be answered | **Consumer Inventory** — Core Workflow step 2 |
| A4 | A database schema change needs zero-downtime rollout | **Schema Evolution** — Tree 3 |
| A5 | Contract tests against consumers are needed | **Contract Testing** — Core Workflow step 5 |

### Intent Route Questions

1. Who consumes this API — internal teams, external customers, SDKs, mobile apps that never update?
2. What does the telemetry say about actual usage of the field/endpoint in question?
3. What is the cost of carrying compatibility (extra endpoints, dual-writes) versus the cost of breaking someone?

## Anti-Rationalization **(QUICK)**

**AR-01 "Nobody uses it" is a hypothesis:** You CANNOT remove a field or endpoint on a guess. The consumer inventory answers with telemetry; a guess breaks someone's Friday.

**AR-02 Breaking is a process, not an accident:** You CANNOT ship a breaking change by surprise. Breaking changes follow the deprecation window — announced, measured, and only then removed.

**AR-03 Versioning does not forgive breakage:** You CANNOT use "that's what v2 is for" as permission to break v1. Existing consumers stay on v1 until they migrate; v1's compatibility is the product.

**AR-04 Schema changes are API changes:** You CANNOT treat a database schema migration as internal-only when other systems read the data. Readers are consumers too.

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Every change is classified: additive (safe), breaking (deprecation path), or emergency (break + notify + postmortem) | An unclassified change proposal | Classify before review continues |
| R2 | No removal without telemetry: usage data per field/endpoint decides the deprecation window | Removal without usage numbers | Require the telemetry |
| R3 | Deprecation is announced with dates: deprecate date, warn date, remove date | A deprecation without dates | The change is unannounced breaking |
| R4 | Contract tests represent real consumer patterns before every breaking change | A breaking change without contract tests | The change is unverified |
| R5 | Schema migrations that other systems read are dual-read/dual-write with an explicit window | A schema change treating readers as internal | Design the compatibility window first |

## Anti-Hallucination

- **Admit uncertainty** — Consumer inventories are incomplete by nature (shadow IT, third parties); state the completeness confidence.
- **Flag your knowledge cutoff** — Framework deprecation features (e.g., GraphQL deprecation reasons, Protobuf reserved fields) evolve; verify current behaviour.
- **Never guess security** — Removing a field that turns out to be security-relevant (auth, permissions) defaults to keep-until-proven.
- **[VERIFIED]** — "External dependencies" as a root-cause category comes from the incident research cited in `docs/missing-skills-research.md`.

## The Expert's Mindset **(QUICK)**

API-evolution engineers think of the API as a **published promise with a balance sheet**. Every field and endpoint is a liability that must be carried until its consumers release it, and the inventory is the ledger that shows who still holds it. They classify every change mechanically — additive is a feature, breaking is a project — because the cost difference is an order of magnitude and the failure modes are asymmetric: one missed consumer costs an incident. They design deprecation as a *marketing campaign*: announce, measure adoption of the replacement, warn, remove on schedule — and they know the removal date is a commitment that can be renegotiated, never silently passed. They extend the same discipline to data: schemas have readers, readers are consumers, and the dual-read/dual-write window is how a schema change becomes boring. Their verification is consumer-shaped: contract tests recorded from real traffic patterns, because the consumers' actual calls — not the spec — are what must keep working.

### What Evolution Masters Know **(STANDARD)**

- **Additive is the default answer.** Add a field, add an endpoint, widen a type, default a parameter — evolution starts there.
- **Deprecation is 90% communication.** A deprecated-but-still-working endpoint is safe; an undocumented removal is an incident.
- **Telemetry is the decision-maker.** Usage per field, per version, per consumer turns "can we remove X?" from a debate into a query.
- **Contract tests capture reality.** Record real consumer requests (sanitized) as tests; the spec documents intent, the recordings document truth.
- **Mobile and embedded consumers lag forever.** SDKs ship with the device; compatibility horizons for them are measured in years, not sprints.

### When to Break Your Own Rules **(DEEP)**

<!-- DEEP: 10+min -->
Security emergencies (vulnerable endpoint must die now) and legal orders break the deprecation path — with the full emergency protocol: notify, break, postmortem, and pay the consumer debt afterwards. Pre-release APIs (v0, internal alpha) get a documented grace period with no compatibility promise. Everything else follows the full path.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What evolution looks like |
|-------|-------|---------------------------|
| L1 Solo | One API, few consumers | Changelog discipline; additive-by-default; manual deprecation notes |
| L2 Small | One team's API, internal consumers | Versioned contracts; consumer inventory from code search; contract tests in CI |
| L3 Medium | Public API with partners | Telemetry-driven deprecation; announced windows; SDK compatibility policy |
| L4 Enterprise | Multi-API platform, regulated | Evolution governance board; per-consumer SLAs; legal review of breakages |
| L5 Scale | Global API with billions of calls | Automated consumer analytics; canary deprecation; compatibility as an SLO |

## When to Use **(QUICK)**

- Deciding whether a proposed API change is additive or breaking.
- Designing deprecation for a field, endpoint or version.
- Building a consumer inventory from telemetry and code search.
- Setting up consumer-driven contract tests.
- Planning zero-downtime database schema evolution with external readers.
- Writing the compatibility policy for a team or company.

## When NOT to Use **(QUICK)**

- Designing a new API's shape — `api-designer` (this skill consumes it).
- Database normalization and indexing strategy — `database-designer`.
- Executing the migration project — `migration-architect` (this skill feeds it).
- Service contract semantics like idempotency — `distributed-consistency-engineer`.

<!-- STANDARD: 3min -->

## Decision Trees **(STANDARD)**

### Tree 1 — Change Classification

```
What kind of change is this?
├── Add field/endpoint/parameter with default → ADDITIVE. Ship it.
├── Widen a type (string→union), relax a constraint → ADDITIVE. Ship it.
├── Change semantics of existing field (units, meaning, nullability) → BREAKING
│   └── Deprecation path: add the new field, announce, migrate, remove old
├── Remove field/endpoint → BREAKING. Telemetry first (R2); deprecation path
├── Rename → BREAKING, usually unnecessary — aliases instead
├── Tighten a constraint (validation, size limits) → BREAKING for real
│   consumers; additive only if provably unused
└── Emergency (security/legal) → Tree 2's emergency branch
```

### Tree 2 — Deprecation Design

```
What is being deprecated, and who is affected?
├── Field with measured low usage → announce deprecation + replacement;
│   warn period scaled to consumer lag (mobile > server); remove on date
├── Endpoint with active consumers → provide replacement first;
│   measure migration rate; only schedule removal when migration ≥ threshold
├── Whole version (v1 → v2) → long horizon: v1 in maintenance mode,
│   sunset when v2 adoption + business case justify; never silently
├── Emergency (security hole) → break now + notify + postmortem;
│   the process applies to the recovery, not the break
└── Unknown consumers (incomplete inventory) → announce loudly through
    every channel; extend the warn period beyond the initial estimate
```

### Tree 3 — Schema Evolution

```
Who reads the data?
├── Only the owning service → internal migration, expand-contract optional
├── Other services read this schema → EXPAND-CONTRACT:
│   1) add new columns/table (dual-write), 2) migrate readers to new shape
│   (dual-read), 3) backfill + verify, 4) remove old columns
├── External systems/analytics read it → extend the window; contract tests
│   against the external reader's queries
└── Cannot dual-write (constraints, storage) → scheduled maintenance window
    with a tested rollback; readers notified as consumers (R5)
```

## Core Workflow **(STANDARD)**

1. **Write the compatibility policy.** What is additive, what requires deprecation, what windows apply per consumer class, and what the emergency path is. The policy is the constitution; the rest is administration.
2. **Build the consumer inventory.** From API telemetry, SDK adoption data, code search across internal repos, and partner contracts — with a stated completeness confidence. The inventory answers "who holds this API?" (R2).
3. **Classify the change.** Run Tree 1 on the proposal (R1); additive changes ship through the normal path.
4. **Design the deprecation.** Run Tree 2: replacement first, announced dates (deprecate/warn/remove), migration-rate thresholds for removal (R3).
5. **Wire contract tests.** Record real consumer request patterns (sanitized) as tests; every breaking change must keep them green until the removal date (R4).
6. **Plan the schema path.** For data changes, run Tree 3 with dual-read/dual-write windows and backfill verification (R5).
7. **Execute and measure.** Migration rate, usage decline, consumer complaints — the removal date is met or renegotiated on evidence, never passed silently.
8. **Hand off.** The migration project (if it grows one) goes to `migration-architect`; the compatibility policy stays with the API owners.

**Complete when:**
1. Complete when compatibility policy written and approved
2. Complete when consumer inventory built with completeness confidence stated
3. Complete when every proposed change classified with its path
4. Complete when deprecations have replacement, dates, and migration thresholds
5. Complete when contract tests recorded from real consumer patterns
6. Complete when schema changes have expand-contract windows with backfill verification
7. Complete when removal criteria met or dates renegotiated on evidence
8. Complete when handoff to migration-architect recorded

## Best Practices **(STANDARD)**

- **Additive first, alias before rename, deprecate before remove.** The escalation ladder is also the cost ladder.
- **Record real traffic as contract tests.** The spec says what consumers *should* do; recordings show what they *do*.
- **Set migration-rate thresholds for removal.** A date without a threshold removes the API while consumers still migrate.
- **Announce through every channel.** Changelogs, SDK release notes, partner emails, dashboard banners — one channel is how surprises happen.
- **Track the consumer lag curve.** The tail of consumers determines the real window; mobile and embedded sit in the tail for years.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| Integration broke overnight after an API change | Breaking change shipped as if additive; no classification | Classify changes; add contract tests for the consumer | "Safe by our tests" is not "safe for consumers" |
| Removed field nobody was "supposed" to use | Usage decided by assumption, not telemetry | Rebuild inventory from telemetry; restore the field if cheap | "Nobody uses it" is a query, not a sentence |
| v2 launch, v1 breakage in the same week | Versioning used as permission to break v1 | v1 maintenance mode until consumers migrate; contract tests on v1 | Old versions are the product until released |
| Schema migration broke the analytics pipeline | External readers treated as internal | Expand-contract with dual-read for external consumers | Readers are consumers; data has an API too |
| Deprecation announced, nobody migrated, removal forced | No migration-rate threshold; no replacement path | Provide replacement; threshold-gate the removal; renegotiate the date | Removal dates are commitments renegotiated on evidence |
| Mobile app crashes on new server response | Consumer lag ignored; field removed on server schedule | Mobile-compatible windows (years); additive-only for SDK-facing APIs | The tail of consumers defines the real window |

## Error Recovery **(QUICK)**

- **Accidental breakage:** roll back the change, notify affected consumers, run the postmortem, and add the missing contract test before re-attempting.
- **Removal date arrived, migration incomplete:** renegotiate the date with evidence; extend warn period; never pass silently.
- **Consumer inventory incomplete:** widen announcement channels; extend windows; build telemetry for the unknown tail.
- **Emergency break shipped:** notify, then follow the normal deprecation process for the replacement.

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it provides | What you do with it |
|---|---|---|
| `api-designer` | The API's shape and semantics | The artefact you evolve |
| `distributed-consistency-engineer` | Idempotency and consistency semantics | Preserved across version changes |

| Downstream Skill | What you provide | What it does with it |
|---|---|---|
| `migration-architect` | Deprecation plan and windows | Executes the migration |
| `qa-engineer` | Contract-test patterns | Runs consumer regression packs |
| `documentation-engineer` | Changelog and deprecation notices | Publishes the communication |

## Proactive Triggers **(STANDARD)**

- Usage of a deprecated field drops below the removal threshold → schedule removal.
- A new SDK or integration signs on → add to the consumer inventory immediately.
- A proposal says "nobody uses it" → demand telemetry before discussion continues.
- A schema change is proposed → readers must be identified before the migration is approved.
- An external dependency of yours changes → you are the consumer; run your own contract tests.

## Anti-Patterns **(STANDARD)**

- **Versioning as an excuse** — v2 existing does not break v1's promise.
- **Silent removals** — undocumented deprecation is how trust dies.
- **Spec-only contract tests** — the spec is a hope; recordings are the truth.
- **One-size windows** — server consumers migrate in sprints; mobile consumers in years.
- **Date-only removal criteria** — a date without a migration-rate threshold removes APIs from under migrating consumers.

## State Log **(QUICK)**

Record: consumer inventory version, deprecations in flight with dates and thresholds, migration rates, contract-test coverage, breakage incidents. Review monthly; the migration-rate curves decide every removal date.

## Production Checklist **(STANDARD)**

- [ ] Compatibility policy written
- [ ] Consumer inventory with confidence stated
- [ ] Changes classified per the policy
- [ ] Deprecations: replacement + dates + migration thresholds
- [ ] Contract tests from real traffic patterns
- [ ] Schema expand-contract windows for external readers
- [ ] Removal decisions on evidence
- [ ] Communication channels covered (changelog, SDK notes, partners)

## What Good Looks Like **(QUICK)**

An API that evolves without drama: every change is classified against the policy, deprecations run like campaigns with announced dates and measured migration, contract tests keep real consumer patterns green until removal, data schemas change through expand-contract windows that respect every reader, and the consumer inventory turns "can we break X?" into a five-minute query instead of a two-week argument.

## Verification **(STANDARD)**

- Replay the recorded contract tests against the changed API; consumers' real calls must keep working.
- Query the telemetry for the deprecated surface; the usage curve must support the removal decision.
- Dry-run the schema expand-contract in staging; verify dual-read/dual-write correctness and backfill counts.
- Audit the deprecation announcements against the inventory: every known consumer class was reached.

## Verification Guardrails **(STANDARD)**

- A removal without telemetry support fails review.
- A breaking change without contract tests is unverified.
- A deprecation without dates is an unannounced break waiting for a victim.

## Deliberate Practice **(STANDARD)**

- **Drill 1:** Classify 20 proposed changes against Tree 1; find the three that look additive but are breaking.
- **Drill 2:** Design the deprecation campaign for a field with 10,000 consumers; write the dates, channels and thresholds.
- **Drill 3:** Record five real consumer requests and turn them into contract tests; mutate the API and watch which tests catch it.
- **Drill 4:** Plan the expand-contract migration for a column split with three external readers; sequence the dual-read windows.
- **Drill 5:** Write a compatibility policy for a public API in one page; have someone try to break it with a proposal.

## References **(QUICK)**
- **[VERIFIED]** — golden cases pass (`bash scripts/eval-skill.sh api-evolution-engineer`) and the corpus gates are green at commit time (2026-12-03).

- `references/additional-resources.md` — Expand-contract pattern references, deprecation policy examples, contract-testing guides

## Gotchas **(STANDARD)**

- **Nullability changes are breaking** — making an optional field required breaks every consumer that never sent it. Cost signal: a nullability change breaks $10k+ of consumer integrations overnight.
- **Semantic changes hide in "additive" clothing** — changing units, meaning, or ordering is breaking even when the schema is unchanged. Cost signal: semantic changes in additive clothing cause $25k+ of silent misbehaviour.
- **Backfills read as traffic spikes** — schedule them and throttle; the readers notice. Cost signal: unthrottled backfills spike $5k+ of reader infrastructure per incident.
- **Contract tests recorded once rot** — re-record on a schedule; consumer behaviour drifts. Cost signal: once-recorded contract tests rot into $15k+ of false confidence.
- **The removal date is also a promise to your own team** — missing it silently teaches everyone that dates are decorations. Cost signal: a missed removal date teaches a $50k+ lesson in trust.
