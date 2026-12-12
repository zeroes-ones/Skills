# Metrics and Alerting

Metrics are derived from spans, never logged independently — a metric that disagrees with its
spans is a second source of truth, and the second one is always wrong.

## The four metric families

| Family | Metric | Definition | Healthy shape |
|---|---|---|---|
| Task | `task.success_rate` | `turn.outcome = success` ÷ all completed turns | Stable within ±2 pts week over week |
| Task | `task.cost_per_success` | total cost ÷ successful tasks | Flat or falling as volume grows |
| Task | `task.blocked_rate` | guardrail blocks ÷ turns | Low and explained; a spike means a prompt or policy change |
| Model | `tokens.input` / `tokens.output` / `tokens.cached` | Sum per model call | Cached share rising over time |
| Model | `model.latency.p95` | Per-call duration | Within 20% of the same-hour baseline |
| Tool | `tool.error_rate` | Non-success tool calls ÷ calls, per tool | Under 2% steady state |
| Tool | `tool.retry_rate` | `retry_index > 0` ÷ calls | Under 5%; higher means schema or dependency issues |
| Shape | `trajectory.steps_per_turn` | Steps ÷ turns | Stable; a rising trend precedes cost regressions |

Latency must be split: queue wait, model time, tool time, retry backoff. A p95 that doubles with an
unchanged model span is a dependency problem, and a single blended number hides it.

## Derivation queries (shape, not vendor SQL)

```sql
-- cost per successful task, by task type, 7-day window
SELECT task_type,
       SUM(tokens_in * price_in + tokens_out * price_out
           + tokens_cached * price_cached) / NULLIF(SUM(outcome = 'success'), 0) AS cost_per_success
FROM spans
WHERE event IN ('model.call') AND ts_start >= now() - INTERVAL '7 days'
GROUP BY task_type;

-- tool error rate with retry pressure
SELECT tool_name,
       AVG(CASE WHEN status <> 'success' THEN 1 ELSE 0 END) AS error_rate,
       AVG(CASE WHEN retry_index > 0 THEN 1 ELSE 0 END)    AS retry_rate
FROM spans
WHERE event = 'tool.call' AND ts_start >= now() - INTERVAL '1 hour'
GROUP BY tool_name
HAVING COUNT(*) > 50;          -- suppress low-volume noise

-- trace coverage: runs with an outcome, over runs started
SELECT COUNT(DISTINCT CASE WHEN event = 'turn.end' THEN session_id END)::float
     / NULLIF(COUNT(DISTINCT CASE WHEN event = 'session.start' THEN session_id END), 0)
FROM spans WHERE ts_start >= now() - INTERVAL '1 day';
```

Always publish the denominator. "Cost rose 40%" is unreadable without "per 1,000 successful tasks".

## Alert design rules

1. **Alert on ratios and rates**, never raw counts — counts move with traffic and disguise regressions.
2. **Every alert names four things**: threshold, window, route (page vs ticket), and the one-line
   runbook action.
3. **Burn rate over static thresholds** for success and latency: page when the error budget is being
   consumed 2x faster than allowed over 1 hour; ticket at 1x over 24 hours.
4. **Ratio-vs-baseline for cost**: `cost_per_success > 1.5 x` the 7-day median for 2 hours is a
   ticket; `> 2x` sustained is a page.
5. **Per-tool alerts, aggregated pages** — one alert per tool for diagnosis, one page for the incident.
6. **Instrumentation gaps are tickets, not pages** — you cannot page a human about missing data and
   expect them to fix the emitter at 3am.
7. **Test each alert against an injected fault** in staging; an untested threshold is a hypothesis.

## Suggested starting thresholds

| Signal | Ticket | Page | Window |
|---|---|---|---|
| `task.success_rate` | −3 pts vs 7-day median | burn rate ≥ 2x budget | 1h / 6h |
| `task.cost_per_success` | 1.5x median | 2x median | 2h / 6h |
| `model.latency.p95` | +20% vs same-hour baseline | +50% | 30m / 30m |
| `tool.error_rate` (per tool) | > 5% | > 15% or provider 5xx | 30m / 5m |
| `tool.retry_rate` | > 10% | — | 1h |
| `trajectory.steps_per_turn` | +30% vs median | — | 24h |
| trace coverage | < 95% | — | 1h |

These are starting points. A threshold that has never fired is untested; a threshold that fires
weekly and is always closed without action should be deleted, not tuned.

## Dashboards that earn their place

| Dashboard | Audience | Panels (max 6) | Decision it supports |
|---|---|---|---|
| Fleet health | On-call | success rate, burn rate, p95 latency, open incidents | Is the system degraded now? |
| Cost | Owner / finance | cost per success, tokens per task, top task types by spend | Where is spend going? |
| Quality | Eval owner | failure buckets, verdict pass rate, new signatures | What should become a test? |
| Tool health | Tool owners | error rate, retry rate, latency per tool | Which integration is failing? |

Each panel names the action it enables. A panel with no action is deleted in the next review.

## What to alert on that teams forget

- **Verdict absence**: turns with an outcome but no verifier verdict — unverified success.
- **Sampler drift**: retained share far from the declared policy (a config change nobody noticed).
- **Schema violation rate**: events dropped for missing ids — silent blindness.
- **Prompt version skew**: one version dominating traffic after a rollout that was meant to be 5%.
