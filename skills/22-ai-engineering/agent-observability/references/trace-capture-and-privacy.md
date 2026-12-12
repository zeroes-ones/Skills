# Trace Capture and Privacy

Capture policy is the part of observability that becomes a legal artefact. Decide it once, encode
it in the emitter, and never let a dashboard own it.

## The four capture tiers

| Tier | What is stored | Use when | Residual risk |
|---|---|---|---|
| **Metadata** | ids, timings, token counts, status, tool names | Default for all production traffic | Very low; still reveals usage patterns |
| **Hashed** | metadata + `sha256` of prompts, args, results + byte sizes | Debugging shape without content | Low; low-entropy values can be guessed (hash a salt too) |
| **Redacted content** | content with PII/secret patterns masked before serialisation | A tenant has opted in and a debugging window is open | Medium; regex redaction misses free-form identifiers |
| **Raw content** | everything as sent | Local development only, never a shared store | High; treat as a breach waiting for a retention failure |

The default is **Hashed**. Teams that start at Raw never move back, because every incident creates
pressure to "just enable it for a day".

## Redaction at the emitter

Redaction runs inside the process that holds the data, before serialisation, for every tier:

1. **Detect** — schema-aware first (which field is it?), pattern-based second (email, phone, card,
   national id, API key prefixes), entropy-based third (high-entropy strings near `key`/`token`).
2. **Transform** — drop the field, mask it (`****1234`), or hash it with a per-tenant salt.
3. **Record the decision** — `agent.redaction.applied: ["email", "card"]` and the count. A redaction
   that leaves no trace cannot be audited.
4. **Fail closed** — if the redactor throws, drop the field and increment a counter. Never fall
   through to writing the raw value.

Redaction in the query layer (a SQL view, a dashboard filter, a log-scrubbing lambda) is not
redaction: the bytes were persisted, backups copied them, and a role with table access can read
them.

## Retention tiers by data class

| Data class | Raw spans | Aggregates | Failure exemplars | Notes |
|---|---|---|---|---|
| Metadata | 30 days | 13 months | 12 months | Roll up to per-turn aggregates on expiry |
| Hashed | 30 days | 13 months | 12 months | Hash stays useful for dedupe after expiry |
| Redacted content | 7–14 days | 13 months | 90 days | Shortest window that still covers a debugging cycle |
| Raw content | 0 days in shared stores | none | none | Local only; never in the production pipeline |

Retention is honoured by a job that deletes partitions, not by a policy document. A store whose
oldest partition is older than its declared retention is a finding, not a rounding error.

## Access control

- Trace-store access mirrors primary-database access: same identity provider, same group, same
  review cadence.
- Content-tier reads require a named role and are themselves logged (`read.event: traces.content`).
- Cross-tenant queries are impossible by construction — partition by tenant, not by filter.
- Break-glass access is time-boxed, logged, and reviewed weekly. It is not a group membership.
- Deletion requests (DSAR) must reach the trace store, including derived aggregates where the
  identifier survives. Test one deletion end to end per quarter.

## What leaks in practice

- **Tool arguments** — a customer pasted an API key into a chat; it becomes a tool arg.
- **Tool results** — a search returns a full record including fields the agent never needed.
- **Model prompts** — retrieved documents and memory contents are inlined into the prompt.
- **Error messages** — provider errors echo the request body on 400-class failures.
- **Span names** — an agent that names its span after the user query leaks it into an index.
- **Metric labels** — the same value, copied into a label, now has no retention limit at all.

## Checklist before enabling content capture

- [ ] Data class assigned and recorded in the schema registry
- [ ] Tenant consent recorded, with an expiry date
- [ ] Redactor tested against a canary set of PII shapes, with a failing case per shape
- [ ] Retention shorter than the debugging window, enforced by the deletion job
- [ ] Read role named, logged, and reviewed
- [ ] Deletion path tested for this data class
- [ ] Kill switch exists and is documented in the runbook
