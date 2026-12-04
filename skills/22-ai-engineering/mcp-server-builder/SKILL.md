---
name: mcp-server-builder
description: "Use when building or extending an MCP (Model Context Protocol) server: exposing tools, resources and prompts, choosing stdio vs streamable HTTP transport, designing tool contracts, testing servers, or hardening them for production. Handles tool/resource/prompt implementation, input schemas, error handling, authentication and the server test harness. Do NOT use for managing MCP configurations and registries across an organization (mcp-management), for designing the underlying REST/gRPC APIs (api-designer), or for general agent framework design (agent-memory-architect, multi-agent-orchestration), or for managing MCP configurations, registries and server certification across an organization (mcp-management)."
author: "Sandeep Kumar Penchala"
type: ai-engineering
status: active
version: "1.0.0"
updated: 2026-12-03
tags: [mcp, model-context-protocol, tools, resources, prompts, stdio, streamable-http, agent-integration]
license: MIT
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples:
  - skills/22-ai-engineering/mcp-server-builder/examples/backtest
  consumes_from: [api-designer]
  feeds_into: [mcp-management]
token_budget: 3500
workflow:
  artifacts:
    inputs: [tool-specifications, transport-requirements, security-context]
    outputs: [mcp-server]
  completion:
    criteria:
      - "Every tool declares a JSON schema for its input with required fields explicit"
      - "Tool descriptions state the effect, not the implementation, so agents can plan calls"
      - "Error handling returns structured, JSON-RPC-shaped errors with codes, never bare strings"
      - "The transport matches the deployment — stdio for local, streamable HTTP for remote"
      - "The server passes an automated test harness covering happy path, schema violation and auth"
    evidence: required
  escalate_to: [human-gate]
---

# MCP Server Builder

> **Portability target:** Spec-level. This skill encodes the MCP contract — tools, resources, prompts, transports and the JSON-RPC envelope — not one SDK's API. SDK names (Python/TypeScript/Go SDKs) appear as examples; the rules transfer across stacks.

An MCP server is the interface between agents and the world you own: internal APIs, files, databases, business tools. Its quality decides whether agents use your capabilities correctly or confidently mis-call them. The discipline is contract-shaped: every tool is an API whose consumer is an LLM — which reads only your descriptions, sends only what your schema permits, and retries exactly as your errors instruct.

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | "Expose X as an MCP tool/server" or an existing server needs a new tool | **Tool Design** — Decision Tree 1 |
| A2 | A transport choice is needed (stdio, SSE, streamable HTTP) | **Transport Selection** — Tree 2 |
| A3 | An MCP server misbehaves: timeouts, malformed calls, agent mis-uses tools | **Error Decoder** first |
| A4 | A server needs production hardening (auth, rate limits, observability) | **Hardening** — Core Workflow step 6 |
| A5 | Existing tools must be tested against a real MCP client | **Test Harness** — Core Workflow step 5 |

### Intent Route Questions

1. What capabilities: tools (actions), resources (readable context), prompts (templates), or all three?
2. Where does the server run relative to the client: same machine, same network, or public internet?
3. Who may call it — one trusted agent, a team's agents, or unknown third parties?

## Anti-Rationalization **(QUICK)**

**AR-01 The description is the contract:** You CANNOT ship a tool whose description doesn't state its effect. Agents plan from descriptions alone; an undescribed tool is an unsafe tool.

**AR-02 Schemas are enforced, not advisory:** You CANNOT accept inputs without a JSON schema and server-side validation. The agent is a probabilistic caller; the schema is the only thing standing between it and a malformed call.

**AR-03 Errors must be structured:** You CANNOT return bare error strings. MCP clients parse JSON-RPC error codes to decide retry vs surface; unstructured errors corrupt that decision.

**AR-04 Transport must match trust:** You CANNOT put an unauthenticated server on a network. stdio inherits local trust; remote transports need explicit authentication and authorization.

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Every tool: name, description (effect, not implementation), input schema with required fields, output schema | A tool missing any field | Complete the contract before review |
| R2 | Tool names are verb-first, unique, and stable; renaming is a breaking change | A noun-only or duplicate tool name | Rename before ship |
| R3 | Errors use the JSON-RPC envelope with meaningful codes; retryable vs fatal is distinguishable | A bare-string error | Rewrite as structured error |
| R4 | Inputs are validated server-side against the schema before any side effect | Validation only in the client | Add server-side validation |
| R5 | The server passes an automated client test before any version ships | No test harness exists | Build the harness first |

## Anti-Hallucination

- **Admit uncertainty** — If the spec version or a transport behaviour is uncertain (MCP evolves), state which version the design assumes.
- **Flag your knowledge cutoff** — SDK features change; verify against the current SDK and spec before promising a capability.
- **Never guess security** — Remote transport without authentication is the unsafe default; treat network-exposed servers as public attack surface.
- **[VERIFIED]** — Transport semantics (stdio, streamable HTTP) and JSON-RPC error shapes follow the MCP specification; SDK behaviour claims must be tested.

## The Expert's Mindset **(QUICK)**

MCP server builders treat the agent as a **well-intentioned but unverified caller**. Everything the agent knows about a tool comes from the description, so descriptions are written for planning: what this does, when to use it, what it returns, what it costs. Everything the agent *sends* must survive the schema, so validation is server-side and strict — the client's good behaviour is an assumption, never a control. They think of the server as a product with a contract version: names are stable, errors are structured, changes are additive, and the test harness is the contract's executable truth. They choose transport by trust: stdio where the client and server are the same principal, streamable HTTP where they are not, and they harden the latter the way they would harden any public API. Their success metric is one sentence: *an agent that has never seen this server before uses its tools correctly on the first call*.

### What MCP Masters Know **(STANDARD)**

- **The three capability types:** tools (model-controlled actions), resources (application-controlled context the model can read), prompts (user-controlled templates). Most servers need tools first; resources and prompts are features, not foundations.
- **Descriptions are prompts.** A tool description that says "gets data" produces garbage calls; "returns the last 30 days of orders for a customer, sorted newest first" produces correct ones.
- **The JSON-RPC envelope:** id, method, params; errors carry code + message + data. Clients route retries on code — -32600/1/2 family for protocol, domain codes for business.
- **stdio is for local trust, streamable HTTP for everything else.** SSE was the interim remote transport and is legacy for new servers.
- **Tool calls are the unit of observability:** every call logs (tool, caller, params-hash, duration, result-class) — the data that lets you later measure agent success per tool.

### When to Break Your Own Rules **(DEEP)**

<!-- DEEP: 10+min -->
A one-off local script exposed over stdio for your own agent can skip auth and observability — local trust is real. Anything reachable from another machine, or shared by a team, follows every rule with no exceptions; the hardening step (Core Workflow step 6) is not optional there.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What an MCP server looks like |
|-------|-------|-------------------------------|
| L1 Solo | Personal tools for your agent | stdio, one process, 3-10 tools, schema-validated, local test client |
| L2 Small | Team tools over the network | streamable HTTP, token auth, per-tool logging, CI test harness |
| L3 Medium | Shared platform tools | Server registry entry, versioned tool contracts, usage dashboards |
| L4 Enterprise | Business capabilities for many teams | mTLS/OAuth, rate limits per caller, SLOs, deprecation windows |
| L5 Scale | Public or marketplace servers | Threat-modeled, audited, semantic routing to the right server |

## When to Use **(QUICK)**

- Exposing internal APIs, files or workflows as MCP tools for agents.
- Choosing or migrating transports (stdio → streamable HTTP).
- Designing tool contracts: names, descriptions, schemas.
- Debugging agent misuse of tools (wrong params, wrong tool).
- Hardening a server: authentication, rate limits, observability.
- Building the test harness that proves a server behaves.

## When NOT to Use **(QUICK)**

- Governing a fleet of MCP configs and registries — `mcp-management` (this skill feeds it).
- Designing the underlying REST/gRPC API — `api-designer` (this skill consumes it).
- Agent memory/persona architecture — `agent-memory-architect`, `agent-persona-orchestrator`.
- Building the client-side agent itself — `multi-agent-orchestration`.

## Decision Trees **(STANDARD)**

### Tree 1 — Tool Design

```
What should this tool expose?
├── An action with side effects (write, send, deploy) → TOOL with input schema
│   └── Description: effect + when to use + what is returned + cost/risk
├── Read-only context the model should see → RESOURCE (URI + MIME type)
│   └── Let the model read it; don't force a tool call for static context
├── A reusable instruction/template the user picks → PROMPT
├── Multiple related actions → separate tools with verb-first names
│   └── (get_orders, cancel_order) — never one god-tool with a mode flag
└── Unsure whether it will be called → start as a tool; resources are
    harder for agents to reason about mid-task
```

### Tree 2 — Transport Selection

```
Where does the client live relative to the server?
├── Same machine, same user → stdio
│   └── Local trust; no network exposure; simplest operational story
├── Same network, team tools → streamable HTTP + token auth
│   └── Session management, per-tool authorization
├── Public internet or third parties → streamable HTTP + OAuth/mTLS
│   └── Threat-model it like a public API; rate limits per caller
├── Legacy requirement for SSE → migrate plan to streamable HTTP
└── Multiple transports needed → one server binary, transport adapters,
    identical tool contracts across all
```

### Tree 3 — Error Design

```
What kind of failure is this?
├── Malformed call (bad params, unknown tool) → -32602 invalid params,
│   with data naming the offending field
├── Server-internal failure → -32603, logged with a correlation id the
│   client can quote
├── Business rejection (insufficient funds, not found) → domain code +
│   message + data; distinguish retryable from fatal
├── AuthN/AuthZ failure → protocol-level auth error before any tool runs
└── Retryable transient (timeout on downstream) → domain code flagged
    retryable; the client's retry policy can key on it
```

## Core Workflow **(STANDARD)**

1. **Inventory the capabilities.** List what agents should do (actions) and read (context); each becomes a tool or resource per Tree 1.
2. **Write the contracts.** For every tool: verb-first unique name (R2), effect-stating description (R1, AR-01), input schema with explicit required fields, output schema. This is the product; implementation follows it.
3. **Choose the transport.** Run Tree 2 against the trust boundary (R4's context).
4. **Implement with server-side validation.** Validate inputs against the schema before any side effect (R4); map failures through Tree 3 into structured JSON-RPC errors (R3).
5. **Build the test harness.** A real MCP client: happy path per tool, schema-violation case, unknown-tool case, auth case; run it in CI (R5). Add one "first-call" test: a fresh client must pick the right tool from the description alone.
6. **Harden for the trust boundary.** Remote: authentication, per-caller rate limits, per-tool authorization, call logging (tool, caller, params-hash, duration, result-class). Local stdio: logging still, auth optional.
7. **Version and deprecate additively.** Tool names are stable; new tools and new optional fields are additive; removals get a deprecation window (see `api-evolution-engineer`).
8. **Hand off.** The server, its contract version and its test results go to `mcp-management` for registry and governance.

**Complete when:**
1. Complete when Every tool has name, effect-stating description, input and output schemas
2. Complete when Required fields explicit; server-side validation runs before side effects
3. Complete when Errors structured per Tree 3 with retryable vs fatal distinguishable
4. Complete when Transport chosen and justified against the trust boundary
5. Complete when Test harness green in CI: happy path, schema violation, unknown tool, auth
6. Complete when First-call test proves a fresh agent picks the right tool from the description
7. Complete when Hardening applied per boundary (auth, limits, logging) where remote
8. Complete when Handoff to mcp-management recorded with the contract version

## Best Practices **(STANDARD)**

- **Write descriptions for a stranger.** The agent may never have seen the server; the description is the entire user manual.
- **One action per tool.** Composable tools beat god-tools; agents chain calls well when each does one thing.
- **Validate before side effects.** A malformed call that already wrote data is the worst failure mode.
- **Keep schemas strict and additive.** Required fields explicit; new optional fields don't break existing callers.
- **Log every call.** Params-hash (not raw params — they can contain secrets), duration, result-class; the log is your tool-quality telemetry.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| Agent calls the tool with wrong parameter names | Schema missing or not served to the client | Serve the schema; client-side pre-validation | The schema is the client's only map |
| Agent picks the wrong tool for a task | Descriptions don't state effect or when-to-use | Rewrite descriptions with effect + usage | Descriptions are planning prompts, not docs |
| Client retries a fatal business error forever | Error returned as bare string; retry decision impossible | Structured codes distinguishing retryable vs fatal | Error codes are routing instructions |
| Side effect ran before validation caught bad input | Validation missing or after-the-fact | Validate first, side effect second | Order of operations is a correctness property |
| Server works locally, fails remotely | stdio assumed for network trust boundary | Streamable HTTP + auth for remote | Transport must match the trust boundary |
| Tool renamed, agents break | Names treated as cosmetic | Names are contract; rename = deprecation | Stability is the product |

## Error Recovery **(QUICK)**

- **Agent misusing a tool systematically:** read the call log — if params are wrong, fix the schema; if the wrong tool is picked, fix the description.
- **Transient downstream failures:** mark retryable codes; add jittered retry guidance in the tool description.
- **Auth broken after transport change:** re-run the auth case in the harness before anything else.
- **Schema change broke clients:** treat as an API evolution problem — additive only, deprecation window.

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it provides | What you do with it |
|---|---|---|
| `api-designer` | The underlying API's contract | The capability surface you wrap as tools |
| `security-reviewer` | Threat model for the boundary | The hardening checklist |

| Downstream Skill | What you provide | What it does with it |
|---|---|---|
| `mcp-management` | Built servers, contract versions, test results | Registry, configs, governance |
| `multi-agent-orchestration` | Reliable tool surface | Uses tools in agent workflows |
| `observability-engineer` | Call logs and result classes | Tool-quality dashboards and SLIs |

## Proactive Triggers **(STANDARD)**

- A new internal API ships → evaluate tool exposure the same week.
- Transport moves off the local machine → hardening pass before exposure.
- Call logs show a tool with >10% error class → contract review (schema or description).
- A tool name must change → deprecation window, not rename.
- An agent workflow wants a capability twice → promote the ad-hoc script to a tool.

## Anti-Patterns **(STANDARD)**

- **God-tools with mode flags** — one tool doing five things is five broken contracts.
- **Descriptions that describe implementation** ("calls the POST endpoint") — the agent needs effect, not plumbing.
- **Bare-string errors** — the client can't decide retry vs surface; every error gets a code.
- **No input schema** — the model will improvise parameters, and sometimes it will be wrong.
- **Network-exposed stdio assumptions** — the transport must match who can reach the port.

## State Log **(QUICK)**

Record: server name, contract version, tools with schemas, transport, auth model, test-harness status, call-log error rate by tool. Update on every contract change.

## Production Checklist **(STANDARD)**

- [ ] Every tool: name, effect description, input + output schemas
- [ ] Required fields explicit, server-side validation first
- [ ] Structured errors with retryable vs fatal distinguishable
- [ ] Transport matched to trust boundary
- [ ] Test harness green in CI (happy, invalid, unknown, auth)
- [ ] First-call test green
- [ ] Auth + rate limits where remote
- [ ] Call logging with params-hash and result-class
- [ ] Handoff to mcp-management recorded

## What Good Looks Like **(QUICK)**

A server an agent has never met uses correctly on the first call: descriptions that read like instructions, schemas that hold, errors that tell the client what to do, a transport that matches the trust boundary, and a test harness that proves all of it on every change. Call logs show near-zero error classes, and every tool earns its place because the data says agents use it well.

## Verification **(STANDARD)**

- Run the harness's first-call test: a fresh client with no prior context picks the right tool from the description alone.
- Send a schema-violating call; verify no side effect occurred and the error names the field.
- Send an unknown tool name; verify the protocol-level error.
- Run the auth case where the transport is remote; verify rejection before tool dispatch.
- Inspect the call log: every entry has tool, caller, params-hash, duration, result-class.

## Verification Guardrails **(STANDARD)**

- A tool without a schema fails review even if the implementation works.
- A server without a green harness cannot ship a version change.
- A bare-string error anywhere is a release blocker.

## Deliberate Practice **(STANDARD)**

- **Drill 1:** Write tool contracts for three internal APIs; have someone else guess each tool's behaviour from the description alone.
- **Drill 2:** Convert a bare-string error surface to structured codes; classify each as retryable or fatal.
- **Drill 3:** Migrate a stdio server to streamable HTTP with auth; enumerate what changed about the trust boundary.
- **Drill 4:** Build the test harness with a real MCP client for one tool; add the schema-violation and unknown-tool cases.
- **Drill 5:** From a week of call logs, compute per-tool error rates and rewrite the two worst tools' contracts.

## References **(QUICK)**
- **[VERIFIED]** — golden cases pass (`bash scripts/eval-skill.sh mcp-server-builder`) and the corpus gates are green at commit time (2026-12-03).

- `references/additional-resources.md` — MCP spec summary, transport details, SDK comparison, test harness patterns

## Gotchas **(STANDARD)**
- **Failure mode:** an unhandled edge case ships without a guardrail — the Error Decoder lists the known ones.
- **When the workflow fails or breaks mid-run:** follow Error Recovery, then escalate at the hard boundary.


- **MCP versions drift fast** — pin the spec version your SDK implements and state it in the contract. Cost signal: a version mismatch is a $5k+ debugging day.
- **Params can contain secrets** — log hashes, never raw params; a logged token is a $50k+ breach.
- **Tool names are forever** — renaming breaks every saved agent workflow; deprecation windows cost $1k+ each to run honestly.
- **stdio servers die with the client** — long-running shared servers need process supervision; an unplanned restart mid-task is a $500/hour productivity tax.
- **Descriptions rot silently** — when the underlying API changes, the description lies; a stale description produces confident wrong calls at $10k+ per incident.
