---
name: agent-observability
description: "Use when operating agents in production: trace and span design, tool-call and trajectory capture, token/cost/latency telemetry, failure taxonomies, eval-linked trace review, alerting, and privacy-safe logging. Handles OTel-style event schemas and sampling. Do NOT use for general service observability (observability-engineer), offline eval suite design alone (agent-eval-pipeline), or billing finance (cost-accounting)."
author: "Sandeep Kumar Penchala"
type: ai-engineering
status: draft
version: "1.0.0"
updated: 2026-12-11
tags: [agent-observability, tracing, telemetry, evals, cost, reliability]
license: MIT
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples:
    - skills/22-ai-engineering/agent-observability/examples/backtest
  consumes_from: [agent-eval-pipeline, observability-engineer]
  feeds_into: [cost-accounting, verification-independence-engineer]
token_budget: 3500
workflow:
  artifacts:
    inputs:
      - agent-run
      - event-contract
    outputs:
      - trace-schema
      - alert-set
  completion:
    criteria:
      - "Every event carries trace, span, parent-span, session and turn identifiers"
      - "Content capture is opt-in per field, and redaction happens at the emitter"
      - "Token, cost and latency are attributed per model call and per tool call"
      - "Each production failure is classified into a named taxonomy bucket"
      - "Every alert has a threshold, a window, a route and a runbook line"
    evidence: required
  iteration:
    max: 3
    on_exhaustion: escalate
  escalate_to:
    - human-gate
---

# Agent Observability

> **Portability target:** Spec-level. This skill encodes the event contract, capture policy, and review loop for agents in production, not one vendor's tracing backend. OTel `gen_ai.*` attribute names appear as conventions; any span store (Tempo, Jaeger, Langfuse, a warehouse table) can implement the same schema.

A service request is observable because success is deterministic: status 200 means the unit of work completed. An agent run has no such guarantee. A trajectory can return 200 OK after eleven tool calls, two retries, and a confidently wrong answer — and the HTTP layer will report it as healthy. Agent observability exists to make the *task* observable: what the agent chose, what it saw, what it cost, and whether the outcome was accepted.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | "We can't tell why the agent did X" | **Event contract** — Core Workflow Phase 1, Tree 1 |
| A2 | Cost spike, budget breach, or "which run burned the tokens?" | **Cost telemetry** — Tree 2, Ground Rules R5 |
| A3 | Latency regression after a model or tool change | **Span timing** — Tree 2, `references/metrics-and-alerting.md` |
| A4 | Fails in production, passes in eval | **Failure taxonomy** — Tree 3, `references/failure-taxonomy.md` |
| A5 | PII, DSAR, or legal review of logs | **Capture policy** — Tree 1, `references/trace-capture-and-privacy.md` |
| A6 | Alerts too noisy, or a real regression missed | **Alert design** — Tree 2, `references/metrics-and-alerting.md` |
| A7 | "Which traces should become eval cases?" | **Eval-linked review** — Tree 4, `references/eval-linked-review.md` |

### Intent Route Questions

1. What decision must this telemetry inform — a fix, a price, a gate, or an audit answer?
2. Which data classes flow through the agent (tenant content, credentials, health/financial records)?
3. What already exists — spans, logs, a warehouse, an eval suite — and what is the sampling budget?

## Anti-Rationalization **(QUICK)**

**AR-01 Logs are not traces:** You CANNOT treat request logs as agent observability. A log line has no parent, so ordering, retries, and nested tool calls are unrecoverable; agent failures live in the trajectory, not the line.

**AR-02 Eval suites do not replace production traces:** You CANNOT substitute an offline suite for observed behaviour. Evals measure the failure modes you imagined; traces record the ones the tools, tenants, and models actually produced — including schema drift and rate limits you never wrote a case for.

**AR-03 Capture-then-redact is a leak:** You CANNOT log raw prompts and tool payloads on the assumption that scrubbing happens later. Retention is decided at write time: everything persisted must already satisfy the policy, because the pipeline is where leaks survive outages.

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Every event carries `trace_id`, `span_id`, `parent_span_id`, `session_id`, `turn_id` | Any event missing one of the five ids | Reject in dev; in prod drop and increment `observability.schema_violation` |
| R2 | Content capture is opt-in per field and per tenant; default is hash plus metadata | A prompt, message, or tool payload field with no policy tag | Block the emitter config change; no tagging, no field |
| R3 | Redaction happens at the emitter, never in the query layer | A redaction rule found in a dashboard, view, or ad-hoc query | Move it to the emitter and re-ingest the affected window |
| R4 | Every span closes with a terminal status (`success`, `error`, `blocked`, `timeout`) | A span with no terminal status | Mark `incomplete`; count as unknown, never as success |
| R5 | Cost is derived from measured token usage per call; unmeasured is `null`, never `0` | A zero-cost span with non-zero tokens | Flag it and exclude from averages until it reports `null` |
| R6 | Failures are retained at 100%; sampling applies to the success path only | An error, timeout, or low-score span missing from the store | Switch to tail-based sampling that keys on outcome |
| R7 | Metric labels carry no ids, prompts, or free text | `session_id`, user id, or message text in a label | Move to span attributes; delete the label |

## Anti-Hallucination

- **Admit uncertainty** — If the trace store cannot answer a question, say "not instrumented" instead of reconstructing the run from the summary you were handed.
- **Flag your knowledge cutoff** — Semantic conventions and SDK attribute names move between versions; state which version your schema assumes rather than presenting it as current.
- **Never guess security** — If you cannot prove a field is free of personal data, treat it as personal data and hash it.
- **[VERIFIED]** — Every metric definition, threshold, and schema field in your output must trace to a named event, a named query, or a reference file in `references/`. Tag the rest `[ESTIMATED]`.

## The Expert's Mindset **(QUICK)**

Agent observability practitioners optimise for one thing: **time from "something is off" to "here is the trajectory that proves it"**. They hold three disciplines. **The trajectory is the unit**, not the request — so the schema is designed around turns and tool calls, and a run is only "done" when an outcome is recorded. **Evidence must be cheap to query**, because an instrument that requires a data engineer to answer a question is an instrument nobody uses at 2am. And **observability is a product with three users** — the on-call engineer, the eval owner, and the person paying the bill — and all three must be able to answer their own question from the same events.

### What Agent Observability Masters Know **(STANDARD)**

- **Status codes measure the transport, not the task** — the outcome field, and the verifier verdict, are the only signals that say the work was right.
- **Sampling is a correctness decision** — a sampler that drops failures has silently lowered your reported failure rate.
- **A taxonomy beats free-text errors** — "tool returned 429" is an event; `F2 tool-error-loop` is a decision you can alert, chart, and test.
- **Prompts are the riskiest bytes in the system** — they carry user content, secrets pasted by users, and system instructions worth stealing; capture them last and deliberately.
- **Every production failure is a candidate eval case** — a trace that fails twice is a test that does not exist yet.
- **Cardinality kills before volume does** — one unbounded label can cost more than ten times the span volume.

### When to Break Your Own Rules **(DEEP)**

A solo builder can keep one JSONL file per run with the six ids and three fields, and skip the span store entirely. A team debugging a single escalated tenant may capture full content for that tenant, under a time-boxed, consenting exception logged in the state log. A regulated environment may forbid content capture outright, in which case the trace carries hashes, sizes, tool names, verdicts, and timings — and the review loop works from verdicts plus offline reproduction. The rules that do not bend: identifiers (R1), redaction at source (R3), and 100% retention of failures (R6).

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What observability looks like |
|-------|-------|-------------------------------|
| L1 Solo | One agent, one operator | Append-only JSONL per run; 3 queries; cost from provider dashboard |
| L2 Small | One team, shared agent | OTel spans to one backend; 3 dashboards; outcome field enforced |
| L3 Medium | Several agents, on-call | Schema registry, tail sampling, failure taxonomy, SLOs by task type |
| L4 Enterprise | Multi-tenant, regulated | Per-tenant capture policy, retention by data class, cost attribution to teams |
| L5 Platform | Many teams, agent platform | Trace-linked eval loop, trace-to-test automation, audit-grade access log |

## When to Use **(QUICK)**

- Designing the event schema before the first production deployment, while it is still cheap.
- A production agent behaves plausibly but wrongly, and no artefact shows the trajectory.
- Token spend, latency, or tool error rates moved and nobody can attribute the cause.
- An audit, DSAR, or security review asks what is stored, for how long, and who can read it.
- Turning production failures into regression cases instead of anecdotes.
- Choosing sampling and retention policy that keeps failures without keeping everything.

## When NOT to Use **(QUICK)**

- General service metrics, SLOs, and distributed tracing for ordinary request/response services — `observability-engineer`.
- Building the offline eval suite, judge calibration, or CI gates for prompts — `agent-eval-pipeline`.
- Pricing, showback, or allocating spend to cost centres for finance — `cost-accounting`.
- Reducing a single context payload's token cost — `context-optimizer`; per-request token economics — `token-efficiency`.
- Deciding how many agents or which topology to run — `multi-agent-orchestration`.

<!-- STANDARD: 3min -->

## Decision Trees **(STANDARD)**

### Decision Tree 1: What should the trace actually record?

```
What must be reconstructable from this trace?
├── "Why did it choose this tool?" → decision summary + tool name + args shape
│   ├── Args may contain user data → hash + schema + length, never values
│   └── Args are system-derived → values, with a per-field size cap
├── "Why was it slow?" → timings only, no content
│   └── Separate spans: queue wait │ model time │ tool time │ retry backoff
├── "Why did it cost this much?" → token counts per model call
│   └── input │ output │ cached separately; cost is derived downstream
└── "Was the answer right?" → outcome + verifier verdict
    ├── Tenant opted into content → store redacted content + verdict
    └── No consent → store verdict + score + hash, nothing else
```

### Decision Tree 2: Which signal gets an alert?

```
What is the failure the alert must catch?
├── Task success dropped → burn-rate on success SLO
│   ├── Page at 2x budget consumption in 1h
│   └── Ticket at 1x over 24h
├── Cost per successful task climbing → ratio alert vs 7-day median
│   └── Ticket first; page only on 2x median sustained 2h
├── Latency regression → p95 turn latency vs same-hour baseline
│   └── Warn at +20%, page at +50% for 30min
├── Tool or provider outage → error rate per tool name, sustained 5min
│   └── Page; attach the failing tool's span exemplar
└── Instrumentation gap → trace coverage under 95% of runs
    └── Ticket, never page — you cannot alert on what you cannot see
```

### Decision Tree 3: Why did this run fail?

```
Run failed. Which bucket does it land in?
├── Terminal status = timeout → deadline budget split
│   ├── Model span dominant → prompt too large or model degraded (F7)
│   └── Tool span dominant → dependency slow or retry storm (F2)
├── Terminal status = error → tool contract failure
│   ├── Schema/param mismatch → F1 tool-schema-mismatch
│   └── Repeated identical call → F2 tool-error-loop
├── Completed, wrong answer → trajectory shape review
│   ├── Repeating plan without progress → F4 planner-drift
│   ├── Cited a tool it never called → F5 hallucinated-tool
│   └── Retrieved stale or wrong record → F9 stale-retrieval
└── Blocked before action → guardrail block (F6)
    └── Expected policy outcome: count as blocked, never as failure
```

### Decision Tree 4: What do I do with this trace?

```
Is this trace worth keeping or converting?
├── New failure signature → freeze as a golden eval case
│   └── Freeze tool outputs too, or the case will not reproduce
├── Known signature, rising frequency → fix the threshold or the tool, not the case
├── Success but expensive → cost regression case with the token budget attached
└── Flaky / environment-dependent → capture context first; do not promote yet
```

## Core Workflow **(STANDARD)**

### Phase 1: Contract (~45 min)

1. **Do:** List the events a run emits — `session.start`, `turn.start`, `model.call`, `tool.call`, `verifier.verdict`, `turn.end`, `session.end` — and the field set each carries.
2. **Verify:** Every field has an owner, a type, and a capture policy (`always`, `hashed`, `opt-in`, `never`).
3. **Output:** `trace-schema` v1 with the six identifiers and a per-field policy table.

### Phase 2: Instrument and redact (~2–4 h)

1. **Do:** Emit spans at three seams only — the agent loop boundary, the model client, the tool wrapper. Redact (hash, mask, drop) inside the emitter before serialisation.
2. **Verify:** Replay one run and diff span count against the expected plan; grep the store for a canary string and confirm zero hits.
3. **Output:** Instrumented agent, redaction rules at source, coverage metric per run.

### Phase 3: Metrics, taxonomy, alerts (~2 h)

1. **Do:** Derive the four families — tokens/cost per call, latency percentiles per span type, tool error rate per tool, outcome and verdict rate per task type. Map known errors to the taxonomy.
2. **Verify:** Each alert names a threshold, a window, a route, and a runbook line; each has fired once in a staging fault injection.
3. **Output:** `alert-set`, dashboards for fleet, cost, quality, tool health.

### Phase 4: Close the loop (~60 min/week)

1. **Do:** Review the week's failure signatures, promote new ones to eval cases, retire traces older than retention, confirm cost-per-success trend.
2. **Verify:** Each promoted case fails before the fix and passes after; retention job has deleted at least one expired partition.
3. **Output:** Updated eval suite, taxonomy deltas, retention attestation.

**Complete when:**
1. Complete when every event carries the five identifiers and a terminal status
2. Complete when every content field has a capture policy and the default is hashed
3. Complete when a canary scan of the store returns zero raw PII hits
4. Complete when token, cost and latency are attributed per model call and per tool call
5. Complete when every known production failure maps to a named taxonomy bucket
6. Complete when every alert has a threshold, window, route and runbook line, and has fired in staging
7. Complete when sampling retains 100% of failures and a defined fraction of successes
8. Complete when retention duration is declared per data class and enforced by a job
9. Complete when at least one production trace has been promoted to a golden eval case

## Best Practices **(STANDARD)**

1. **Instrument three seams, not thirty.** Agent loop, model client, tool wrapper. Every additional emitter is a schema you must maintain and a place content can leak.
2. **Record the outcome before the cost.** A trace that says how much it spent but not whether it worked cannot answer the only question that matters.
3. **Put retries in the span, not in a counter.** A retry is a child span with the same tool name; then "three retries then success" is visible instead of inferred.
4. **Derive cost, never log it from the provider.** Provider invoices aggregate and arrive late; token counts per call are the audit trail.
5. **Keep cached tokens as their own field.** Merging cached and uncached input tokens makes cost regressions invisible and price changes unattributable.
6. **Sample on outcome, at the tail.** Head sampling decides before the run knows whether it failed; decide after the terminal status is known.
7. **Cap content per field, not per trace.** One 40KB tool result can dwarf the rest of the run; a per-field byte cap keeps the schema honest.
8. **Classify at write time, review at read time.** Tag the failure bucket when the span closes; reviewers should never re-derive a taxonomy by hand.
9. **Give every dashboard a decision.** A panel that cannot change an action is decoration; delete it or attach the action.
10. **Alert on ratios and rates, never raw counts.** Counts rise with traffic and with success; ratios are the only comparable signal across weeks.
11. **Treat the trace store as production data.** Same access control, same retention policy, same audit trail as the primary database.
12. **Version the schema and record the version on every event.** Six months later, a field's meaning is unknowable without it.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| Traces show 200 OK while users report wrong answers | Spans recorded transport status, no task outcome | Add `turn.outcome` and verifier verdict per run | Success is a task property, not an HTTP code |
| Cost per session jumped 10x with flat token counts | Cost logged from list price, retries and cached tokens unrecorded | Log input/output/cached tokens per model call; derive cost | Attribution must be per call, not per session |
| PII found in the trace store during a DSAR | Redaction lived in dashboards and query views | Move redaction to the emitter, re-ingest the window | Retention is decided when bytes are written |
| Alert fires nightly, closes before anyone wakes | Absolute-count threshold on a batch job | Ratio over rolling window, route by severity | Alert on the signal's shape, not its count |
| Failure spike cannot be explained — traces missing | Head sampler dropped the failing runs | Tail sampling: keep 100% of errors, slow, expensive | Sampling that ignores outcome falsifies the failure rate |

## Error Recovery **(QUICK)**

| Symptom | First Action | If That Fails | Last Resort |
|---|---|---|---|
| Emitter breaks the agent | Buffer locally, drop spans on overflow, never raise into the loop | Switch to async batch export with a bounded queue | Disable the emitter; log a single summary line per run |
| Schema change breaks dashboards | Write dual fields for one release, read the new one | Backfill derived metrics from raw spans | Freeze schema; revert dashboards to the last known query |
| Store ingest lag over 10 min | Raise sampling threshold for successes temporarily | Route failures to a side channel with guaranteed delivery | Keep local JSONL for affected hosts and backfill |
| Retention job fails silently | Check partition count and oldest timestamp weekly | Run manual deletion with a written attestation | Move the store to a shorter TTL until the job is fixed |
| Alert storm during provider incident | Suppress by provider tag, keep one aggregate alert | Route to incident channel, mute paging | Disable non-SLO alerts for the incident window |

**Hard failure boundary:** after three failed recovery attempts on the same telemetry pipeline, stop tuning and escalate to the platform owner with the evidence: which spans are missing, since when, and which decisions are now blind. Do not keep reporting metrics you cannot trust.

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it provides | What you do with it |
|---|---|---|
| `agent-eval-pipeline` | Eval scenarios, judge rubrics, pass criteria | Borrow the criteria to define the verdict field; feed failures back as cases |
| `observability-engineer` | Backend choice, instrumentation standards, alert routing | Reuse the transport and on-call path; add agent-specific spans on top |
| `multi-agent-orchestration` | Topology and handoff structure | Model supervisor and worker spans as a parent/child tree |
| `agent-memory-architect` | Memory read/write phases | Instrument retrieval as a span with hit/miss and staleness |

| Downstream Skill | What you provide | What it will do with it |
|---|---|---|
| `cost-accounting` | Per-call token counts, cost per successful task, run ids | Attribute spend, set budgets, gate cost regressions |
| `verification-independence-engineer` | Trace-linked verdicts and producer/verifier split | Check whether the verifier is actually independent |
| `agent-eval-pipeline` | New failure signatures and frozen traces | Turn them into regression cases and CI gates |
| `incident-responder` | Timeline of the failing trajectory, blast radius by task type | Run the incident with evidence instead of guesswork |
| `skill-curator` | Which skills are invoked, error rates per skill | Retire or repair underperforming skills |

## Proactive Triggers **(STANDARD)**

- A new agent reaches staging → require the event contract and outcome field before the first deploy.
- Token spend rises more than 30% week over week with flat traffic → break it down by task type and tool.
- A tool's error rate crosses 5% → check the wrapper's retry policy before blaming the provider.
- A run reports success with no verifier verdict → flag it; unverified success is the most expensive kind.
- A retry appears three times for the same tool in one turn → treat as F2 and open a schema investigation.
- Any prompt or tool output field appears in a metric label → block the change at review.
- A DSAR or audit request arrives → confirm retention and access logs before answering.
- Two weeks pass without a trace promoted to eval → the review loop has stalled.

## Anti-Patterns **(STANDARD)**

| ❌ Anti-Pattern | ✅ Do This Instead |
|---|---|
| ❌ Log the full prompt "for debugging", redact later | ✅ Hash the prompt by default; enable content per tenant, per field, time-boxed |
| ❌ Treat `status: 200` as a successful task | ✅ Record `turn.outcome` plus verifier verdict; success requires both |
| ❌ Head-sample everything at 10% to save storage | ✅ Tail-sample: 100% of failures and expensive runs, 5–10% of successes |
| ❌ One dashboard with 40 panels and no owner | ✅ Four dashboards (fleet, cost, quality, tools), each with a named decision |
| ❌ Alert on token spend per hour | ✅ Alert on cost per successful task versus its own 7-day baseline |
| ❌ Store free-text error strings and grep them | ✅ Assign a taxonomy bucket at write time and chart the buckets |

## State Log **(QUICK)**

| Turn | Action | Decision | Risk Accepted | Mitigation |
|------|--------|----------|---------------|-----------|
| 1 | Mapped events and seams | Three emitters only | A tool called outside the wrapper is invisible | Lint the codebase for direct provider SDK use |
| 2 | Chose capture policy | Hash content by default | Debugging needs a re-run | Time-boxed opt-in per tenant |
| 3 | Set sampling | Tail-based, failures at 100% | Storage cost above head sampling | Retention tiers by data class |
| 4 | Set alerts | Ratios with burn rate | Slower detection of hard outages | Separate provider-outage alert |

**Anti-Drift Check:** Before each response, verify: does every metric named have a query that produces it; does every captured field have a policy; is any threshold stated without a window; is any claim about the trace store unverified.

## Production Checklist **(STANDARD)**

- [ ] **CR1: Event contract** — Complete when every event type has a field table with types and capture policies
- [ ] **CR2: Identifiers** — Complete when all events carry trace, span, parent, session and turn ids (R1)
- [ ] **CR3: Terminal status** — Complete when every span closes with success, error, blocked, or timeout (R4)
- [ ] **CR4: Outcome and verdict** — Complete when each run records a task outcome and, where one exists, a verifier verdict
- [ ] **CR5: Redaction at source** — Complete when a canary scan of the store returns zero raw PII hits (R3)
- [ ] **CR6: Capture policy** — Complete when content fields are opt-in and the default is hashed (R2)
- [ ] **CR7: Token accounting** — Complete when input, output and cached tokens are recorded per model call (R5)
- [ ] **CR8: Latency split** — Complete when queue, model, tool and retry time are separate spans
- [ ] **CR9: Failure taxonomy** — Complete when each known error class maps to a named bucket at write time
- [ ] **CR10: Sampling policy** — Complete when failures are retained at 100% and success sampling is declared (R6)
- [ ] **CR11: Alert set** — Complete when every alert has threshold, window, route and runbook line, tested in staging
- [ ] **CR12: Cardinality** — Complete when no label contains an id or free text (R7)
- [ ] **CR13: Retention** — Complete when each data class has a duration enforced by a job, attested this quarter
- [ ] **CR14: Access control** — Complete when trace-store access matches primary-database access and is logged
- [ ] **CR15: Review loop** — Complete when a weekly review exists and at least one trace was promoted to eval this month

## What Good Looks Like **(QUICK)**

An engineer gets a report of a wrong answer, opens the trace, and within a minute can see: the turn's outcome and verdict, the tool calls in order with their args shape and durations, the model calls with token counts, and the failure bucket. No prompt bodies are visible — the tenant did not opt in — but the trajectory shape is enough to name the cause. Cost per successful task is a chart with a baseline, not a number someone remembers.

**Signs of Excellence:** every alert has fired in staging before production; the failure taxonomy has fewer than a dozen buckets and no "other" above 5%; a new failure signature becomes a green test within a week; the store's oldest partition matches the declared retention to the day.

**Signs of Dysfunction:** traces that show requests but never outcomes; a dashboard nobody can name an owner for; prompt text in labels; sampling that cannot explain a failure spike; a "temporary" full-content capture that is two years old.

## Verification Guardrails **(STANDARD)**

### Pre-Generation

- [ ] Every proposed field has a capture policy and a data class
- [ ] Every metric has a named source span and a query
- [ ] Every alert has a threshold, a window, and an owner
- [ ] The sampling plan keeps all failures

### Post-Generation

- [ ] Replay one real run: span count and tree match the plan
- [ ] Canary string scan across the store returns zero hits
- [ ] Every metric in the dashboard resolves to a query, and the query runs
- [ ] Every alert has fired once against an injected fault
- [ ] Retention and access rules are stated as durations and roles, not intentions

## Deliberate Practice **(STANDARD)**

| Level | Drill | Time | Success metric |
|---|---|---|---|
| Novice | Write the event schema for one agent and tag every field's policy | 45 min | Zero fields without a policy |
| Intermediate | Reconstruct a failed run from spans alone, without logs or chat | 30 min | Correct failure bucket and trigger span |
| Advanced | Design tail sampling that keeps 100% of failures under a 5% budget | 1 h | Failure recall 100%, storage cost stated |
| Expert | Build the trace-to-eval promotion loop and prove a case fails before the fix | 1 week | One new red-then-green case |

## References **(QUICK)**

- `references/event-schema.md` — the session/turn/model/tool/span event contract, with field tables and naming
- `references/trace-capture-and-privacy.md` — capture policy, redaction at source, retention tiers, access control
- `references/metrics-and-alerting.md` — token/cost/latency metrics, derived queries, thresholds and burn-rate alerting
- `references/failure-taxonomy.md` — F1–F10 buckets, detection signals, and the first diagnostic step per bucket
- `references/eval-linked-review.md` — the weekly review loop, trace-to-case promotion, deduplication by signature
- **[VERIFIED]** — this skill's golden cases pass and both linters (`lint-template.py`, `lint-workflow.py`) are clean at commit time, 2026-12-11.
- **[COMMON-PRACTICE]** — threshold values and retention windows are starting points drawn from operating agent systems, not a measured benchmark; calibrate against your own baseline.

## Gotchas **(STANDARD)**

- **Failure mode: the trace looks complete but every span is a sibling.** A missing `parent_span_id` flattens the tree, so parallelism and retries are indistinguishable; expect a $1,500 cost in engineering time to rediscover that during an incident. Verify by asserting the expected depth on one replay.
- **When the workflow fails or breaks, the emitter is usually the culprit.** A synchronous exporter inside the agent loop turns a telemetry outage into a product outage; the async rewrite you skipped carries a $2,400 cost, paid during peak traffic instead.
- **Worst case: content capture shipped by default.** A single tenant's prompt bodies in a shared store trigger notification, re-ingest, and legal review — commonly a $4,000 cost, and the trust does not come back at any price.
- **Edge case: the retried tool call is the failure.** Three identical calls with the same args look like success in aggregate counters; a retry counter hides a $900 loss per month in wasted calls and the schema bug behind them.
- **Sampling quietly falsifies the failure rate.** A 10% head sample that drops failures reports a rate up to ten times too low; a re-instrumentation with a $3,000 cost follows once someone notices.
- **Cost logged from list price drifts on every price change.** Cached and batch discounts make the logged number wrong by 20–60%; deriving from tokens removes an $800 cost per month of reconciliation.
- **Labels are forever.** An id added to a label in a hurry is a $5,000 cost in metric-backend overage long before anyone reviews the change.
