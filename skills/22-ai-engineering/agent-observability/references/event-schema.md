# Event Schema — session, turn, model call, tool call, span

The contract a trace must satisfy before any dashboard or alert is worth building.

## The five event types

| Event | When it is emitted | Carries | Parent |
|---|---|---|---|
| `session.start` | A run begins (one user intent, many turns) | tenant, agent version, model, tool set hash, entry point | none (root) |
| `turn.start` / `turn.end` | One model decision cycle | turn index, outcome, step count, tokens in/out, cost, duration | session |
| `model.call` | Each provider request | provider, model, prompt version, tokens in/out/cached, stop reason, latency, request hash | turn |
| `tool.call` | Each tool invocation | tool name, tool version, arg schema hash, status, latency, result size, retry index | turn |
| `verifier.verdict` | Whenever a check is run | verdict (`pass`/`fail`/`unknown`), criterion id, score, verifier version, independent (bool) | turn or tool |

A run is a tree, not a list. `span_id` + `parent_span_id` is the only structure that survives
parallel tool calls and nested sub-agents; a flat `run_id` cannot represent either.

## Required fields (every event)

| Field | Type | Rule |
|---|---|---|
| `trace_id` | 16-byte hex | Constant for the session; joins to downstream systems |
| `span_id` | 8-byte hex | Unique per event |
| `parent_span_id` | 8-byte hex | Null only for `session.start` |
| `session_id` | string | Business-level run id, stable across retries of the same intent |
| `turn_id` | string | `session_id` + monotonic turn index |
| `event` | enum | One of the five types above |
| `ts_start` / `ts_end` | RFC 3339 UTC | Monotonic-ordered; clock skew is a known hazard |
| `status` | enum | `success`, `error`, `blocked`, `timeout`, `incomplete` |
| `schema_version` | integer | Bumped on any breaking field change |
| `agent_version` | string | Prompt + tool set + model, resolved to one deployable artifact |

## OTel mapping (GenAI conventions)

| Concept | Attribute | Notes |
|---|---|---|
| Model | `gen_ai.request.model` | The requested model, not the resolved one; record both |
| Tokens in | `gen_ai.usage.input_tokens` | Include cached separately |
| Tokens cached | `gen_ai.usage.cached_input_tokens` | Do not fold into input |
| Tokens out | `gen_ai.usage.output_tokens` | Reasoning tokens separate if the provider exposes them |
| Tool | `gen_ai.tool.name` | Plus a project-local `tool.version` |
| Operation | `gen_ai.operation.name` | `chat`, `embeddings`, `execute_tool` |
| Prompt | `gen_ai.prompt.version` | Hash of the rendered template, never the text |

Local namespacing: anything not in the convention goes under `agent.*`
(`agent.failure_bucket`, `agent.step_index`, `agent.tenant_tier`). Never invent a `gen_ai.*`
name for a local concept — convention collisions are unrecoverable once dashboards depend on them.

## Worked example (one tool call)

```json
{
  "trace_id": "4bf92f3577b34da6a3ce929d0e0e4736",
  "span_id": "00f067aa0ba902b7",
  "parent_span_id": "a3ce929d0e0e4736",
  "session_id": "sess_9f21",
  "turn_id": "sess_9f21:t3",
  "event": "tool.call",
  "tool.name": "search_orders",
  "tool.version": "v4",
  "tool.arg_schema_hash": "sha256:8c1d…",
  "tool.arg_size_bytes": 212,
  "status": "success",
  "retry_index": 1,
  "result_size_bytes": 3120,
  "ts_start": "2026-12-11T14:02:11.220Z",
  "ts_end": "2026-12-11T14:02:11.910Z",
  "schema_version": 3
}
```

Note what is absent: the query string, the returned rows, the user id. They exist as hashes and
sizes. That is a deliberate policy choice, not an omission (see `trace-capture-and-privacy.md`).

## Naming and versioning rules

1. **Snake_case attributes, dot-namespaced.** `agent.failure_bucket`, never `failureBucket`.
2. **Enums for anything alerted on.** Free text cannot be grouped reliably.
3. **Hash any field whose value you cannot predict.** Predictable values are safe as enums.
4. **Bump `schema_version` on removal or meaning change**; additive fields do not need a bump.
5. **Dual-write for one release** when renaming: emit both names, migrate readers, then remove.
6. **Record the prompt version, not the prompt.** The prompt lives in version control; the trace
   references it. This is what makes a trace reproducible months later.

## Common schema defects

- `turn_id` regenerated per retry → retries look like new turns and inflate step counts.
- `parent_span_id` copied from the previous sibling → the tree flattens into a chain.
- Timestamps from a local clock without UTC → ordering breaks across hosts.
- Tool name including the tenant or a version string → unbounded label cardinality.
- `status` set at start and never updated → timeouts never close, and "success" is a guess.
