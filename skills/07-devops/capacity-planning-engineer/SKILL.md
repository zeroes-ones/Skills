---
name: capacity-planning-engineer
description: "Use when a system must be sized for expected load, autoscaling policy must be designed or audited, a capacity drill or saturation test is needed, or an incident points at resource exhaustion., sizing pods and instances for peak traffic such as Black Friday. Handles demand forecasting, headroom policy, queueing-theory sizing, autoscaling failure modes, load-shed thresholds and capacity drills. Do NOT use for latency profiling (performance-engineer), chaos testing design (chaos-engineer), or cloud cost attribution (finops-engineer)."
author: "Sandeep Kumar Penchala"
type: devops
status: active
version: "1.0.0"
updated: 2026-12-03
tags: [capacity, scaling, sre, autoscaling, load-modeling, queueing-theory, headroom]
license: MIT
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples:
  - skills/07-devops/capacity-planning-engineer/examples/backtest
  consumes_from: [performance-engineer, observability-engineer]
  feeds_into: [site-reliability-engineer, chaos-engineer]
token_budget: 3500
workflow:
  artifacts:
    inputs: [load-model, saturation-signals, current-capacity]
    outputs: [capacity-plan]
  completion:
    criteria:
      - "The load model is derived from measured traffic, not a guess, with the source named"
      - "Every tier has a stated headroom policy with a number, a trigger and an owner"
      - "Autoscaling policy is designed against its failure modes (flapping, cold-start stampede, lag)"
      - "Load-shed thresholds are set ahead of saturation and tested"
      - "A capacity drill procedure exists with pass criteria and a rollback plan"
    evidence: required
  escalate_to: [human-gate]
---

# Capacity Planning Engineer

> **Portability target:** Spec-level. This skill encodes sizing math, headroom policy and drill design, not one cloud vendor's console commands. Every formula is arithmetic you can recompute with a calculator; vendor-specific knobs are named only as examples.

Capacity is the question "what load breaks it, and what do we do before that?" — a different artefact from latency work. Research consistently ranks capacity among the leading root causes of production incidents, and capacity-driven outages form a distinct archetype: they are *predictable* failures, which means every one of them is a planning failure first.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | Autoscaling config present (`HPA`, `ASG`, `ReplicaSet` policies) or incident text mentions scale-out lag | **Autoscaling Audit** — Decision Tree 2 first |
| A2 | Launch, migration or traffic forecast with "how many servers / pods / cores?" asked | **Sizing Model** — Decision Tree 1, then Core Workflow |
| A3 | Incident mentions saturation, queue buildup, OOM-kill, connection exhaustion | **Saturation Review** — Tree 1 with Tree 3 for thresholds |
| A4 | "We should run a load/capacity test" | **Drill Design** — Core Workflow step 4 |
| A5 | Capacity budget or headroom question ("how much spare do we have?") | **Headroom Policy** — Rule R3 |

### Intent Route Questions

1. Is the question about *sizing* (how much to buy), *headroom* (how much spare to keep), or *survival* (what sheds first)?
2. Is the load known (measured) or assumed (forecast)? Everything downstream differs.
3. Does the system scale horizontally (add units) or vertically (add resources), or is it fixed?

## Anti-Rationalization **(QUICK)**

**AR-01 Guessing is forbidden:** You CANNOT size from "10× current traffic" without a measurement or a named assumption. Capacity models built on round multipliers are fiction; every input needs a source.

**AR-02 Autoscaling is not capacity planning:** You CANNOT answer a capacity question with "it autoscales." Autoscaling is a lagging, quota-limited mechanism with its own failure modes; the policy itself is what you are designing.

**AR-03 Headroom is a policy, not a feeling:** You CANNOT leave headroom unspecified. Unstated headroom becomes zero exactly when it is needed, because everyone spent it.

**AR-04 Peak is not average:** You CANNOT size to average utilization. Systems fail at peaks, and peaks are correlated across services during incidents.

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Every capacity number carries a source: measurement, formula, or named assumption | A number appears without provenance | Mark `[UNVERIFIED]`, refuse to use it in the model |
| R2 | Headroom is stated as a policy: target %, floor %, and what happens when floor is crossed | Headroom mentioned without numbers | Stop; write the policy before continuing |
| R3 | Autoscaling policy must be designed against its failure modes: flapping, lag, cold-start, quota exhaustion | Scaling policy proposed without failure analysis | Return to Decision Tree 2 |
| R4 | Load-shed thresholds are decided before saturation, in units the load balancer understands | "We'll shed if it gets bad" appears | Demand concrete thresholds per tier |
| R5 | Every capacity plan includes a drill: what gets tested, pass criteria, rollback | Plan without a drill | Mark the plan incomplete |
| R6 | Cost is an explicit column, not an afterthought | Sizing without cost | Add cost/latency trade-off table |

## Anti-Hallucination

- **Admit uncertainty** — If traffic data is missing, say "we need N days of percentiles before sizing" instead of inventing a baseline.
- **Flag your knowledge cutoff** — Cloud quotas and instance families change; verify current limits before quoting them as constants.
- **Never guess security** — A capacity change that alters resource limits can change isolation guarantees; default to the safer interpretation.
- **[VERIFIED]** — Queueing formulas below are standard Erlang/Little's-law results; vendor quota numbers must be checked live.

## The Expert's Mindset **(QUICK)**

World-class capacity engineers think in **saturation curves, not utilization percentages**. Utilization is a lagging average that hides bursts; the real question is *how close is the queue to growing without bound*. They know the three numbers that matter for any service: arrival rate, service rate, and the queue's behavior at the knee. They treat autoscaling as a control loop with lag and noise — and therefore something to *test*, not trust. They design the shed order before the incident, because during saturation nobody makes good triage decisions. And they keep cost as a first-class column, because capacity is the single largest infrastructure cost lever and the easiest one to waste.

### What Capacity Masters Know **(STANDARD)**

- **Little's law as reflex:** L = λW. If queue length or latency is rising while throughput is flat, you are at or past the knee — this is the single most useful diagnostic equation.
- **The M/M/c knee:** utilization ρ = λ/(c·μ). As ρ → 1, queueing delay grows toward infinity; 80% utilization on a single-server queue means average delay is already 4× the service time. Multi-server queues degrade more gently but still nonlinearly.
- **Percentiles, not averages:** p99 latency and p99.9 traffic bursts are what break autoscalers and connections pools. Average hides the burst that kills you.
- **Cold-start is a capacity cost:** a freshly started instance serves zero traffic for its warm-up window; a stampede of cold starts is worse than the original saturation.
- **Correlated peaks:** during incidents, every service peaks at once; per-service headroom that assumes independent peaks is fantasy.

### When to Break Your Own Rules **(DEEP)**

<!-- DEEP: 10+min -->
Startups below real scale can run on R1-R6 with spreadsheet rigor and a single load test. Enterprises with regulatory capacity obligations (payments, health) must add *proven* capacity: model + drill + change-management record for every resize. The rules bend only in one direction: a documented exception with an owner and an expiry, never a silent omission.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What capacity work looks like |
|-------|-------|-------------------------------|
| L1 Solo | One service, one deploy | Load model from logs; single headroom number; manual resize runbook |
| L2 Small | A few services, one team | Shared sizing spreadsheet; autoscaling policy per service; quarterly drill |
| L3 Medium | Platform with traffic peaks | Per-tier models; policy-as-code; saturation dashboards; pre-peak drills |
| L4 Enterprise | Fleet with correlated peaks | Capacity SREs own models; forecast integration; automatic load-shed; capacity on-call |
| L5 Scale | Global, multi-region | Demand forecasting pipelines; regional overflow; cost-optimized headroom with CFO reporting |

## When to Use **(QUICK)**

- Sizing a new service or a migration: "how much hardware for X rps / users / growth?"
- Designing or auditing autoscaling policy, including its failure modes.
- An incident shows saturation: OOM-kills, connection exhaustion, queue buildup, scale-out lag.
- Setting load-shed and overload-shedding thresholds before a known peak (launch, sale, event).
- Planning a capacity drill or proving headroom before a launch gate.

## When NOT to Use **(QUICK)**

- Latency profiling or optimization of hot paths — that is `performance-engineer`.
- Designing chaos experiments to validate the plan — that is `chaos-engineer` (this skill hands off to it).
- Cloud spend attribution and rightsizing for cost alone — that is `finops-engineer`.
- Storage capacity for databases specifically — consult `database-designer` for data-growth models.

<!-- STANDARD: 3min -->

## Decision Trees **(STANDARD)**

### Tree 1 — Sizing Method

```
What do you know about the load?
├── Measured production traffic exists
│   └── Build empirical model: λ from logs (p50/p99), μ from service time
│       → size c so that ρ ≤ 0.6 (single) or ≤ 0.7 (pooled), validate with drill
├── Only forecast exists (new service, new region)
│   └── State assumption: "λ = N users × r req/s per user, peak factor P"
│       → mark every input [VERIFIED] or [UNVERIFIED], size with 2× uncertainty band
└── Nothing exists
    └── REFUSE to give a number. Deliver the measurement plan: what to log,
        what to load-test, what the first milestone is.
```

### Tree 2 — Autoscaling Policy Design

```
Which failure mode dominates the tier?
├── Stateless, fast warm-up (<10s), predictable load → simple target-based scaling
│   └── Set target utilization ≤ 0.7, cooldown ≥ warm-up, min ≥ 2 for failover
├── Stateful or slow warm-up (caches, connection pools, JIT) → cap scale-IN
│   └── Min instances, pre-warm on schedule, scale-out earlier than scale-in
├── Bursty load (events, queues) → lag is the enemy
│   └── Queue-depth metric instead of CPU; scale on work backlog, not utilization
└── Hard quota ceilings (IPs, licenses, DB connections) → scale-in protection
    └── Hard max with alert at 80% of max; never let autoscaling hit the ceiling
```

### Tree 3 — Shed Order (decide before the incident)

```
When saturation hits and cannot be out-scaled, what sheds first?
├── Read path or write path?
│   ├── Shed non-critical reads (search, recommendations) first
│   └── Protect writes with queues; writes are data, reads are convenience
├── Which tenants/users? (multi-tenant → see multi-tenancy-engineering)
│   ├── Free tier sheds before paid; anonymous before authenticated
│   └── Never shed paying-critical paths without explicit product approval
└── What does "shed" mean mechanically?
    ├── 429 with Retry-After (graceful, client-honoring)
    ├── Degraded response (cached/stale) instead of failure
    └── Hard 503 only as the last resort — it converts your overload into retry storms
```

## Core Workflow **(STANDARD)**

1. **Measure the load.** Pull λ (requests/sec, p50/p90/p99) and μ (service time) from the last 4-8 weeks; capture the peak day and the incident-day peaks separately. Name the data source for every number (R1).
2. **Build the model.** Compute required capacity per tier with queueing math: c ≥ λ/(μ·ρ_target) for the target utilization, plus headroom. Record the model in the capacity plan artefact.
3. **Set the headroom policy.** State target % and floor % per tier, the alert at floor, and the named owner who acts (R2).
4. **Design or audit the autoscaling policy.** Run Tree 2; write the policy with min/max, cooldowns, and the scale-in protection for stateful tiers (R3).
5. **Set shed thresholds.** Run Tree 3; write thresholds in the units the gateway/balancer understands, and wire the alert that fires *before* the threshold (R4).
6. **Plan the drill.** Define the test: ramp shape, target overshoot, what a pass looks like, and the rollback. Schedule it against a real peak where possible (R5).
7. **Record cost.** Add the cost/latency trade-off table: current spend, proposed spend, what each increment buys (R6).
8. **Hand off.** Send the drill results to `chaos-engineer` for fault-injection validation and the plan to `site-reliability-engineer` for SLO integration.

**Complete when:**
1. Complete when the load model exists with a named data source for every input
2. Complete when every tier has a computed capacity number and a stated utilization target
3. Complete when headroom policy has target %, floor %, alert, and owner
4. Complete when autoscaling policy covers min, max, cooldown, and scale-in protection
5. Complete when shed order is written with thresholds in balancer units
6. Complete when the drill has a ramp shape, pass criteria, and rollback
7. Complete when cost column shows current vs proposed spend per tier
8. Complete when the plan is reviewed and the handoffs to chaos/SRE are recorded

## Best Practices **(STANDARD)**

- **Model in requests-per-second, not "servers."** Hardware is the answer, not the question; re-derive hardware when λ or μ changes.
- **Use p99.9 for safety margins.** Plan so that p99.9 traffic + 50% growth still fits under the shed threshold.
- **Keep 2× uncertainty bands on forecasts until measured.** New-service forecasts are guesses with confidence intervals; show the band.
- **Test scale-in as much as scale-out.** The dangerous direction is usually down: cold caches, drained pools, flapping.
- **Wire alerts at 70% of the shed threshold.** You want the page before the degradation, with time to act.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| Latency spikes every launch while "CPU looks fine" | Queueing at a hidden serialization point (connection pool, lock, single queue) | Find the queue: track in-flight vs completed; size to queue not CPU | Utilization averages hide queues; measure queue length directly |
| Autoscaler flaps between min and max | Cooldown shorter than warm-up, or oscillation around threshold | Set cooldown ≥ warm-up time; widen hysteresis band | Flapping burns capacity and confuses monitoring |
| Sudden outage when a campaign started, no alarm before | Peak correlated across tiers; headroom consumed silently | Recompute peaks jointly; alert at 70% of shed threshold | Correlated peaks are the norm, not the exception |
| Scale-out didn't save the incident | Cold-start stampede: new instances warmed while traffic flooded | Pre-warm before peaks; scale on queue depth ahead of load | New capacity that isn't warm is not capacity |
| Cloud bill doubled, utilization unchanged | Rightsizing ignored; headroom applied uniformly | Per-tier headroom with cost column; rightsize low-risk tiers | Uniform headroom is a tax; spend it only where risk lives |
| OOM-kills cascade across pods at 60% CPU | Memory not in the model; CPU-based scaling | Model memory as a first-class resource; scale on memory pressure | Every resource is a queue; CPU is only one of them |

## Error Recovery **(QUICK)**

- **Under-sized after launch:** do not tune blind. Add a measurement milestone: 2 weeks of p99 data, then re-run the model with measured λ, μ.
- **Flapping detected:** freeze autoscaling at the safe count, fix cooldown/hysteresis, re-enable with a watch window.
- **Shed triggered unexpectedly:** treat as incident: record what shed, who was affected, and re-check the threshold against the model before restoring.
- **Forecast was wrong:** keep the mistake in the model history; compare forecast vs actual quarterly and publish the error rate.

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it provides | What you do with it |
|---|---|---|
| `performance-engineer` | Latency profiles, saturation points per tier | Turn "where it breaks" into sizing numbers |
| `observability-engineer` | Traffic metrics, alerting foundation | Source λ/μ data; wire headroom alerts |

| Downstream Skill | What you provide | What it does with it |
|---|---|---|
| `site-reliability-engineer` | Capacity plan + headroom policy | Folds into SLOs, error budgets, on-call |
| `chaos-engineer` | Sizing assumptions + drill design | Validates the plan by fault injection |
| `finops-engineer` | Cost trade-off table | Tracks and optimizes spend |

## Proactive Triggers **(STANDARD)**

- A new service or feature launches → run the sizing model before deploy.
- A known peak approaches (sale, holiday, event) → run the drill, review shed order.
- Growth forecast changes by >30% → re-run the model, not just the spreadsheet cell.
- An incident report contains saturation words (OOM, queue, connection) → audit the capacity plan.
- A new dependency with a hard quota (DB, third-party API) → update ceiling alerts.

## Anti-Patterns **(STANDARD)**

- **"It autoscales"** as an answer to a sizing question — the policy has failure modes; design them.
- **Sizing to average utilization** — peaks correlated across tiers cause the outage.
- **Shed order decided during the incident** — triage under fire is how free users get 503s while nothing critical is protected.
- **Uniform headroom for everything** — a cost tax with no risk benefit.
- **Testing only scale-out** — scale-in is where caches, pools and state bite back.

## State Log **(QUICK)**

Record per engagement: date, load numbers used (λ/μ source), model result, drill date and outcome, deviations. Revisit when λ changes by >30% or a drill fails.

## Production Checklist **(STANDARD)**

- [ ] Load model inputs each carry a source tag
- [ ] Utilization targets set per tier (≤0.6 single, ≤0.7 pooled)
- [ ] Headroom policy: target %, floor %, alert, owner
- [ ] Autoscaling: min/max/cooldown + scale-in protection where stateful
- [ ] Shed order written in balancer units, alerts at 70% of threshold
- [ ] Drill run with pass criteria and recorded outcome
- [ ] Cost column current vs proposed
- [ ] Handoffs to chaos/SRE recorded

## What Good Looks Like **(QUICK)**

A capacity plan that a new engineer can execute six months later: every number traced to a measurement or a named assumption; a headroom policy with an owner; an autoscaling policy that survived its failure-mode review; a shed order that was tested, not just written; and a drill result attached to the plan with a date.

## Verification **(STANDARD)**

- Recompute the model: plug λ, μ, ρ_target back in; the tier counts must come out.
- Load-test at 1.2× modeled peak: p99 latency must stay inside SLO and shed must not trigger.
- Trigger the shed threshold in a test environment: the balancer must shed in the designed order.
- Review the autoscaling policy against Tree 2: every failure mode answered.
- Check cost column arithmetic: current vs proposed totals.

## Verification Guardrails **(STANDARD)**

- A plan with no drill result attached is a draft, not a plan.
- Any number without a source tag fails verification (R1).
- If the model cannot be recomputed from the plan alone, the plan is incomplete.

## Deliberate Practice **(STANDARD)**

- **Drill 1:** Rebuild the model for a well-known service (e.g., your web tier) from its public traffic numbers; compare with the running config.
- **Drill 2:** Write the shed order for a three-tier app; then simulate a 2× peak and decide in 30 seconds what sheds.
- **Drill 3:** Design autoscaling for a cache tier with 10-minute warm-up; find the two failure modes and the fixes.
- **Drill 4:** Compute the M/M/1 delay at ρ = 0.5, 0.8, 0.95 and explain why 80% is not "safe" in words a PM understands.
- **Drill 5:** Run a real capacity drill end to end, including rollback; write the one-page result.

## References **(QUICK)**
- **[VERIFIED]** — golden cases pass (`bash scripts/eval-skill.sh capacity-planning-engineer`) and the corpus gates are green at commit time (2026-12-03).

- `references/additional-resources.md` — Queueing-theory derivations, vendor quota lists, drill templates

## Gotchas **(STANDARD)**

- **Utilization is not saturation.** 60% CPU with a serialized queue can be a red system. Cost signal: a saturated queue behind flat CPU graphs is a $50k–$250k/hour outage in revenue-tier services.
- **Vertical scaling has a cliff.** Doubling a too-small box is not the same as doubling units; the knee moves, not disappears. Cost signal: missing the knee means $10k–$50k in emergency resizing and lost traffic.
- **Autoscaling min = failover floor.** min=1 means a redeploy or zone loss is an outage. Cost signal: min=1 turns every redeploy into a $5k+ availability hit.
- **Cooldowns measured in the wrong unit** (seconds of policy loop vs minutes of warm-up) produce flapping. Cost signal: flapping burns $1k–$10k/day in wasted compute and on-call noise.
- **Peak forecasts without peak factors** (e.g., "10k users" without "3× peak multiplier") are guesses wearing math clothes. Cost signal: an unpriced peak factor is a $50k+ launch-day surprise.
