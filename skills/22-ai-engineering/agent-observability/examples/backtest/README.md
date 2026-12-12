# Backtest — support agent, week one of instrumentation

A worked case: a 4-person team runs a customer-support agent (one supervisor, four tools, ~11,000
runs/week). Users report wrong answers on order changes while every dashboard shows green.

## What the team had

| Signal | Value | Why it was insufficient |
|---|---|---|
| HTTP 200 rate | 99.94% | Transport health, not task success |
| Provider spend | $6,100/week | Aggregate invoice, no attribution to task type |
| Error logs | 41 lines/day, free text | Unclassifiable; "tool failed" appeared 9 ways |

**Best case** if nothing changed: the team keeps shipping prompt changes, the wrong-answer rate
stays invisible, and support absorbs roughly $3,200/week of manual correction. **Worst case:** the
spend continues to climb with traffic while the failure rate is reported as 0.06%.

## What they changed (Phase 1 → Phase 4 of the Core Workflow)

1. **Event contract (45 min).** Five event types; the six identifiers on every event; a terminal
   `status`; `turn.outcome` plus a verifier verdict. Content policy: `hashed` by default.
2. **Instrumentation (3 h).** Three seams only — the loop, the model client, the tool wrapper. Tool
   results capped at 4 KB per field. A canary string (`CANARY-7f21`) was pushed through one run and
   confirmed absent from the store.
3. **Metrics and alerts (2 h).** Cost per successful task, p95 turn latency split by span type, tool
   error rate per tool, and the F1–F10 taxonomy tagged at span close. Cost alert set at 1.5x the
   7-day median for two hours, ticket-first.
4. **Review (60 min/week).** Every Friday, five candidates maximum, promoted to eval cases.

## What the first week found

| Finding | Evidence in the trace | Cost it was hiding |
|---|---|---|
| `search_orders` schema drift after v4 deploy | 63 F1 `tool-schema-mismatch` spans, arg schema hash changed on Monday | ~$2,400/week in retried calls and failed turns |
| Retry loop on 429 | 18% of `update_address` calls had `retry_index` ≥ 3, identical args | ~$900/week, plus the failures users saw |
| Cost per successful task 2.3x the median on one task type | Token counts rose per step, step count flat | ~$1,800/week on 6% of traffic |
| 340 turns with an outcome but no verdict | `verifier.verdict` absent on a code path added Thursday | Unmeasured quality on 3% of runs |

`[VERIFIED]` — after the schema fix and a retry cap with jitter, `tool.error_rate` for
`update_address` fell from 18% to 1.7% over five days, and cost per successful task returned to
within 8% of the 7-day median. Both figures are read directly from the spans described above, not
from the provider invoice.

## What the review loop produced

Three eval cases in the first month: the F1 schema drift (frozen tool output, red before the fix,
green after), the F2 retry loop, and one expensive-success case with a token budget attached. The
case count is deliberately small — the loop caps at five candidates per week and dedupes by
signature, so a thousand instances of one bug become one test.

## Learnings

- The dashboard was never wrong; it was measuring the transport. One `outcome` field changed what the
  team could see more than any amount of extra logging.
- Hashing content did not slow debugging. The trajectory shape — which tool, which args shape, which
  retry index — was enough to name every cause in the table above. `[ESTIMATED]` full-content capture
  would have added 6 GB/week and a privacy review, for no diagnostic gain in this case.
- The most valuable alert was the cheapest to build: "turns with an outcome but no verdict". It caught
  a code path the tests never covered.
- A taxonomy with ten buckets was usable; the earlier attempt with 34 free-text error strings was not.
