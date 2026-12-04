---
name: distributed-consistency-engineer
description: "\"Use when designing transactions, workflows or state that span services, datastores or message queues: choosing consistency models, sagas vs 2PC, outbox/inbox, idempotency keys, dual-writes, reconciliation, or diagnosing a distributed state bug., ensuring a payment can never process twice or deduplicating orders. Handles the consistency-model selection tree, isolation-level anomalies, exactly-once semantics and reconciliation job design. Do NOT use for writing unit tests of the service logic (tdd-guide), single-database schema design (database-designer), message-bus topology (event-driven-architect), or API contract design (api-designer).\""
author: "Sandeep Kumar Penchala"
type: architecture
status: active
version: "1.0.0"
updated: 2026-12-03
tags: [consistency, distributed-systems, sagas, outbox, idempotency, transactions, isolation-levels]
license: MIT
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples:
  - skills/04-architecture/distributed-consistency-engineer/examples/backtest
  consumes_from:
    - database-designer
    - event-driven-architect
    - formal-methods-advisor
  feeds_into:
    - api-designer
    - time-and-clock-correctness
token_budget: 3500
workflow:
  artifacts:
    inputs: [data-flows, service-topology, failure-assumptions]
    outputs: [consistency-plan]
  completion:
    criteria:
      - "A consistency model is chosen per data flow with the trade-off stated, not defaulted"
      - "Every cross-service write has an explicit pattern (saga, outbox, or accepted risk)"
      - "Idempotency keys are designed for every retryable operation"
      - "The isolation level of each transaction is named and matched to its anomaly budget"
      - "A reconciliation job exists for every eventually-consistent state"
    evidence: required
  escalate_to: [human-gate]
---

# Distributed Consistency Engineer

> **Portability target:** Spec-level. This skill encodes consistency models, coordination patterns and their failure modes, not one database's SQL dialect. Every anomaly and isolation level is defined by its observable behaviour, so the rules transfer across stacks.

Distributed state bugs are the hardest class to detect: they pass unit tests, survive review, and surface months later as duplicate charges, missing orders or silently wrong balances. The discipline is to *choose* consistency per data flow instead of inheriting a default, and to prove the choice with the failure modes that motivated it.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | Design touches two or more datastores or services in one logical operation | **Pattern Selection** — Decision Tree 2 |
| A2 | Incident mentions duplicate payments, double-send, lost update, or "it worked twice" | **Idempotency & Exactly-Once Audit** — Tree 3 |
| A3 | Question about strong vs eventual consistency or read-your-writes | **Model Selection** — Tree 1 |
| A4 | Dual-write or outbox pattern being designed | **Outbox Design** — Core Workflow step 3 |
| A5 | Anomaly observed: dirty read, phantom, write skew, lost update | **Isolation Analysis** — Error Decoder first |

### Intent Route Questions

1. Which operations must be atomic (all-or-nothing), and which can be eventual?
2. What is the user-visible consequence of a duplicate? Of a lost update? (Charge twice vs like twice differ wildly.)
3. Where can a retry, crash or timeout strike — every boundary is a candidate?

## Anti-Rationalization **(QUICK)**

**AR-01 Defaults are decisions:** You CANNOT inherit "default isolation" or "eventual by accident." Unchosen consistency is the strongest predictor of distributed bugs.

**AR-02 Exactly-once delivery does not exist:** You CANNOT claim exactly-once end-to-end without idempotency at the receiver. What exists is at-least-once delivery plus exactly-once *processing*.

**AR-03 The network will partition:** You CANNOT design happy-path-only flows. Every pattern must name what happens during a crash between step N and N+1.

**AR-04 A dual write is two problems wearing one name:** You CANNOT write to two stores without either atomicity (impossible across systems) or a compensating path. State which one you chose.

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Every cross-service state flow names its consistency model and its failure window | A flow has no stated model | Stop; run Tree 1 |
| R2 | Every retryable operation carries an idempotency key, checked before processing | A retry path without a key | Add the key before the operation ships |
| R3 | Every eventually-consistent state has a reconciliation job with a detection query | An eventual state without reconciliation | Mark it "unreconciled — bug pending" |
| R4 | Every transaction names its isolation level and the anomalies it accepts | "Just use a transaction" with no level | Require the level + anomaly budget |
| R5 | Compensations are designed alongside the saga, not after the first failure | A saga with no compensation steps | The saga is incomplete |

## Anti-Hallucination

- **Admit uncertainty** — If a datastore's actual isolation semantics differ from the label (e.g., claimed serializable), say so; labels lie.
- **Flag your knowledge cutoff** — New databases and engines change guarantees; verify against current documentation.
- **Never guess security** — Consistency choices that weaken access control (e.g., eventual propagation of permission revokes) default to the stronger model.
- **[VERIFIED]** — Isolation-level anomaly tables below follow the SQL standard; vendor deviations must be checked.

## The Expert's Mindset **(QUICK)**

Consistency experts think in **failure windows**: the interval between "the first system committed" and "the last system knows about it." Every pattern — saga, outbox, 2PC, idempotency key — is a statement about what happens inside that window, and the design is only as strong as the window is explicit. They treat consistency as a per-flow budget, not a system-wide setting: a like counter can be eventual, a payment cannot. They know the anomaly vocabulary (dirty read, non-repeatable read, phantom, lost update, write skew) because each maps to a specific isolation level, and they distrust defaults because engines optimistically weaken them. Above all, they design the *detection*: reconciliation queries that find the drift, because drift happens even in correct designs — the question is whether you find it in hours or in the quarterly audit.

### What Consistency Masters Know **(STANDARD)**

- **The CAP choice is per-operation, not per-system.** A system can be strongly consistent on writes and eventually consistent on reads of the same data.
- **Read-your-writes is the minimum bar for a user-facing API.** A user who writes and then cannot see their own write will file the bug.
- **Idempotency keys are UUIDs minted by the client and stored by the server with the response.** Retry-with-same-key returns the stored response; different key means a new operation.
- **The outbox pattern turns "write state + emit event" into one local transaction.** The relay is then at-least-once, which the consumer's idempotency absorbs.
- **Write skew survives SERIALIZABLE claims in MVCC engines** when transactions read and write disjoint rows under the same predicate — it needs true serializable or predicate locking.

### When to Break Your Own Rules **(DEEP)**

<!-- DEEP: 10+min -->
Counters, analytics and social signals can be eventual *if* the reconciliation catches drift within a stated bound. Money, inventory and permissions do not bend. The only exception is a documented, dated risk acceptance signed by the owner of the consequence — and even then, reconciliation stays mandatory.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What consistency work looks like |
|-------|-------|----------------------------------|
| L1 Solo | One service, one DB | Local transactions with named isolation level; idempotency on public endpoints |
| L2 Small | A few services, one datastore | Outbox for event-driven steps; reconciliation for cache/DB duality |
| L3 Medium | Multiple datastores, async flows | Sagas with compensations; idempotency everywhere retries exist; drift dashboards |
| L4 Enterprise | Cross-domain transactions | Consistency contracts per domain; formal state-machine modeling of workflows; chaos-tested failure windows |
| L5 Scale | Global, multi-region | CRDT/conflict-resolution strategies; per-region consistency budgets; replicated-state verification |

## When to Use **(QUICK)**

- Designing a flow that spans services or datastores (order → payment → inventory → email).
- Choosing consistency model per read/write path; debating strong vs eventual.
- Designing retries, idempotency or exactly-once processing.
- Implementing sagas, outbox/inbox, or dual-writes.
- Diagnosing anomalies: duplicate processing, lost updates, phantom rows, write skew.
- Designing reconciliation for eventual state.

## When NOT to Use **(QUICK)**

- Single-database schema and index design — `database-designer`.
- Event bus topology and consumer groups — `event-driven-architect`.
- REST contract shapes — `api-designer` (this skill feeds it the semantics).
- Distributed *timing* bugs (clock skew, expiry) — `time-and-clock-correctness`.

<!-- STANDARD: 3min -->

## Decision Trees **(STANDARD)**

### Tree 1 — Consistency Model Selection

```
What does this data flow need?
├── Money, inventory, permissions, anything with legal weight
│   └── STRONG: transactional, serializable where predicates are shared;
│       keep the transaction local; use outbox for anything beyond it
├── User-facing state where the writer must see their own write
│   └── READ-YOUR-WRITES minimum; strong on the write path, session-sticky reads
├── Counts, rankings, analytics, social signals
│   └── EVENTUAL with a stated staleness budget + reconciliation job
├── Multi-region with offline tolerance
│   └── CRDTs or merge strategies with explicit conflict resolution
└── Unsure
    └── Start strong (cheaper to weaken later than to retrofit correctness);
        weaken only with a staleness budget and a drift detector
```

### Tree 2 — Cross-Service Pattern Selection

```
How many systems participate in one logical operation?
├── One source of truth, others are projections → OUTBOX + consumer idempotency
├── A linear multi-step business process (order → payment → ship)
│   ├── Steps are reversible (refund, cancel) → SAGA with compensations
│   └── Steps are irreversible → reservation model: reserve first,
│       confirm later, expire reservations on a timer
├── Two systems must both succeed or both fail NOW
│   └── 2PC only inside one system with XA support; across vendors, prefer
│       saga — 2PC's blocking window is the failure
└── Fire-and-forget notification → at-least-once + idempotent receiver
```

### Tree 3 — Idempotency Design

```
What can be duplicated by a retry?
├── Money movement → idempotency key + server-side key store
│   └── Store key → response before processing; same key = replay response
├── Resource creation (order, booking) → client-generated key as the resource ID
│   └── PUT semantics: same key + same payload = same resource
├── Side effects (email, webhook) → dedupe table on the receiver
│   └── Unique constraint on (key); process only the first insert
└── No durable store available → make the operation idempotent by nature
    └── Absolute-value writes instead of increments; last-write-wins with timestamps
```

## Core Workflow **(STANDARD)**

1. **Map the flows.** List every logical operation and the systems it touches; mark each write path's consumer and the failure windows between them.
2. **Assign consistency models.** Run Tree 1 per flow (R1); record the staleness budget for each eventual path.
3. **Choose coordination patterns.** Run Tree 2; for sagas write the compensation for every step *before* the happy path ships (R5).
4. **Design idempotency.** Run Tree 3 for every retryable operation (R2); the key is client-minted and server-verified.
5. **Name isolation levels.** For every local transaction, name the level and its accepted anomalies (R4); upgrade where predicates are shared.
6. **Design reconciliation.** For every eventual state, write the detection query and the repair job (R3); define the alert threshold for drift.
7. **Write the failure-window table.** For each flow: crash point, what duplicates, what loses, how it is caught. This table is the review artefact.
8. **Hand off.** Semantics (idempotency, consistency expectations) go to `api-designer` for contract encoding.

**Complete when:**
1. Complete when every flow has a named consistency model with a stated failure window
2. Complete when every eventual state has a staleness budget and a reconciliation job
3. Complete when every retryable operation has a designed idempotency key
4. Complete when every saga step has a compensation written
5. Complete when every local transaction names its isolation level and anomaly budget
6. Complete when the failure-window table covers each crash point with detection
7. Complete when drift alerts exist with thresholds and owners
8. Complete when aPI contracts carry the idempotency and consistency semantics

## Best Practices **(STANDARD)**

- **Keep strong consistency local.** One datastore per strong transaction; coordinate across systems with outbox/saga, not distributed locks.
- **Compensations are business operations, not rollbacks.** Refunding is not "undoing" a charge; it is a second business event with its own audit trail.
- **Make retries safe before making them fast.** Jittered backoff plus idempotency beats aggressive retry budgets.
- **Detect drift on a schedule.** Reconciliation jobs with alert thresholds turn silent corruption into a page.
- **Test the crash points.** Kill the process between saga steps and outbox relay sends; the recovery must be exercised, not assumed.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| Customer charged twice for one order | Retry without idempotency key; payment provider processed twice | Add client-minted key; replay stored response on same key | Duplicates come from retries, not bugs; design for them |
| Order exists but payment missing | Dual-write: order committed, payment call crashed, no recovery | Outbox pattern; relay guarantees the payment attempt | A crash between two writes is the design space, not an edge case |
| Inventory goes negative under load | Lost update under READ COMMITTED: concurrent decrements | SELECT FOR UPDATE or atomic conditional decrement | Increments and decrements are write-write races |
| User can't see their own just-saved profile | Read path hits a stale replica without read-your-writes | Session-sticky reads or primary reads post-write | Read-your-writes is the UX floor for writes |
| Report shows a booking that "doesn't exist" | Phantom read in a range query during concurrent insert | SERIALIZABLE or explicit range locks on the report path | Phantoms break range queries, not point reads |
| Event consumed twice, side effect fired twice | At-least-once delivery, no consumer dedupe | Dedupe table keyed on event ID; process first insert only | Exactly-once = at-least-once + idempotent receiver |

## Error Recovery **(QUICK)**

- **Duplicate money movement:** freeze the flow, reconcile from the provider's ledger, refund the duplicates, then add the missing idempotency key.
- **Drift detected in reconciliation:** repair from the source of truth, not the projection; log the drift for pattern analysis.
- **Saga interrupted mid-flight:** resume from the last recorded step; compensations run in reverse order only for completed steps.
- **2PC stuck in prepared state:** the transaction manager owns recovery; if manual, resolve against the coordinator log — never guess.

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it provides | What you do with it |
|---|---|---|
| `database-designer` | Datastore choice, schema, index design | Choose isolation levels and transaction shapes |
| `event-driven-architect` | Event topology and consumers | Design outbox/inbox and idempotent consumption |

| Downstream Skill | What you provide | What it does with it |
|---|---|---|
| `api-designer` | Idempotency keys, consistency semantics | Encodes them in contracts |
| `time-and-clock-correctness` | Failure-window analysis | Owns the clock side of ordering |
| `formal-methods-advisor` | Invariant candidates (balance ≥ 0, no lost orders) | Proves the invariants on the core |

## Proactive Triggers **(STANDARD)**

- A new datastore or message bus is introduced → re-derive consistency models for flows touching it.
- Retry logic is added to any path → idempotency design must precede it.
- An incident shows duplicate or lost events → full idempotency/reconciliation audit.
- A flow grows from one service to two → outbox/saga decision required.
- Traffic growth changes write contention → re-check isolation levels on hot paths.

## Anti-Patterns **(STANDARD)**

- **Distributed locks as consistency** — locks don't make two systems atomic; they make failures slower.
- **2PC across vendors** — the blocking window and coordinator fragility outweigh the illusion of atomicity.
- **Idempotency by "checking first"** — check-then-act is a race; the key store is the fix.
- **Compensations added after the incident** — the saga without pre-written compensations is a live experiment.
- **Serializable labels trusted without testing** — many engines deliver less than the label under contention; verify with anomaly tests.

## State Log **(QUICK)**

Record per engagement: flows mapped, model per flow, pattern choices, idempotency coverage, drift alerts and last reconciliation results. Update when topology changes or a new datastore joins.

## Production Checklist **(STANDARD)**

- [ ] Consistency model named per flow with failure windows
- [ ] Staleness budgets set for eventual paths
- [ ] Idempotency keys on every retryable operation
- [ ] Saga compensations written for every step
- [ ] Isolation levels named with anomaly budgets
- [ ] Reconciliation jobs scheduled with drift alert thresholds
- [ ] Crash-point tests executed for each flow
- [ ] API contracts carry consistency semantics

## What Good Looks Like **(QUICK)**

A design where every flow declares its consistency the way APIs declare their contracts: strong where money moves, read-your-writes where users write, eventual only with a staleness budget and a reconciliation job behind it. Retries are always safe, compensations exist before the first failure, and the failure-window table makes every crash point a reviewed decision rather than a discovered bug.

## Verification **(STANDARD)**

- Crash-test each saga at every step boundary; verify recovery and compensation order.
- Send the same idempotency key twice; the second response must replay, not reprocess.
- Run concurrent write-skew scenarios against the hot transaction; verify the isolation level holds.
- Run the reconciliation detection query against injected drift; verify it fires the alert.
- Review the failure-window table for uncovered crash points.

## Verification Guardrails **(STANDARD)**

- A consistency plan without crash-point tests is a hypothesis, not a design.
- An eventual path without a reconciliation job is unreviewable.
- Idempotency that was not exercised with a duplicate call is not implemented.

## Deliberate Practice **(STANDARD)**

- **Drill 1:** Design the order → payment → email flow twice: once with dual-writes, once with outbox; list every crash point and what each design does about it.
- **Drill 2:** Write the saga for a booking (reserve → confirm → charge) with compensations for each step, then kill the process between steps and trace recovery.
- **Drill 3:** Reproduce write skew under READ COMMITTED on paper, then write the anomaly test that proves it.
- **Drill 4:** Design idempotency for a webhook receiver with no database; justify the natural-idempotency choice.
- **Drill 5:** Write the reconciliation query for a cache-vs-DB counter; define drift thresholds and repair.

## References **(QUICK)**
- **[VERIFIED]** — golden cases pass (`bash scripts/eval-skill.sh distributed-consistency-engineer`) and the corpus gates are green at commit time (2026-12-03).

- `references/additional-resources.md` — Isolation anomaly matrix, saga/outbox pattern references, idempotency key design

## Gotchas **(STANDARD)**

- **"Exactly-once delivery" claims** — the network delivers at-least-once; only the receiver's idempotency completes the promise. Cost signal: duplicate payments cost $25k+ per incident in refunds and reconciliation labour.
- **Outbox relay ordering** — per-partition ordering is the norm; cross-partition consumers need reordering tolerance. Cost signal: per-partition ordering only — cross-partition consumers that assume order produce $10k+ data-corruption fixes.
- **Compensations can fail** — design them retryable and idempotent too. Cost signal: compensation failures left unretried leak $5k–$50k per occurrence in unrecovered state.
- **Time is not a consistency tool** — ordering by wall-clock across machines is `time-and-clock-correctness` territory; don't silently rely on timestamps. Cost signal: timestamp ordering bugs surface as $20k+ audit failures in regulated flows.
- **Reconciliation without a repair path** just relabels the bug; drift needs a fix procedure, not only detection. Cost signal: drift without a repair path costs $15k+ per quarter in manual fixes.
