# Metrics and Launch Gates

A gate is a decision rule, not a wish. It names a metric, a threshold, a sample size, a confidence rule, an owner, and what happens if it fails.

## Metric hierarchy

Measure four layers, and never let a lower layer stand in for a higher one.

| Layer | Example | Use |
|---|---|---|
| Task quality | accepted-without-edit rate, exact-match on verified fields | Model and prompt work |
| User outcome | time to resolution, completion rate, override rate | Product decisions |
| Business | cost per resolution, conversion, retention | Investment decisions |
| Harm | policy-violation rate, critical-error count | Launch blockers |

Aggregate accuracy is not in the list on purpose. It hides prevalence, asymmetry and abstention.

## Gate table template

| Gate | Metric | Threshold | Sample | Rule | Owner |
|---|---|---|---|---|---|
| G1 | Accepted-without-edit | ≥ 35% | n=240 | Wilson lower bound ≥ 30% | PM |
| G2 | Critical errors | 0 | n=240 | Zero in eval; ≤1 per 1,000 in canary | Safety |
| G3 | Abstain rate | 8-20% | n=240 | Within band; >25% blocks | PM |
| G4 | p95 latency | ≤ 4s | 1,000 calls | Measured at peak | Eng |
| G5 | Cost per success | ≤ $0.60 | 30 days | Includes retries and review | Finance |
| G6 | Correction capture | ≥ 60% of edits | 2 weeks | Instrumented | Eng |

## Sample size intuition

For a proportion near 50%, the 95% margin of error is roughly `1/√n`. n=100 gives ±10 points; n=400 gives ±5; n=1,000 gives ±3. For a zero-critical-error gate, the rule of three applies: zero failures in n trials is consistent with a rate up to about `3/n` at 95% confidence. Zero failures in 240 cases therefore supports "below ~1.25%", not "zero".

Report the interval, not the point estimate. A gate that says "35% or better" with n=40 is a coin flip presented as a decision.

## Canary design

1. **Shadow** — run on live traffic without showing output; compare to human decisions for two weeks.
2. **Internal** — 50-200 employees, opt-in, full instrumentation.
3. **Canary** — 5-10% of traffic, stop conditions pre-registered.
4. **GA** — expand only if every gate holds at canary volume.

Stop conditions must be numeric and automatic: critical-error count above ceiling, cost per success above cap, override rate above threshold, latency above budget for 24 hours.

## Pre-registration

Write the gate table before the eval run and store it with the decision record. Changing a threshold after seeing results is allowed only with a dated note naming who approved it and why. Otherwise the gate is retro-fitted fiction, and nobody can tell a good launch from a negotiated one.

## Monitoring after launch

- Weekly: accepted-without-edit, override rate, abstain rate, escalation volume.
- Weekly: the worst 50 outputs, read by a human.
- Monthly: cost per successful outcome against the margin line.
- Quarterly: eval-set refresh from production failures; re-baseline the metric definitions.

## Worked gate decision

Eval on 240 real tickets: accepted-without-edit 48% (95% CI 42-54%), zero critical errors (rule of three → <1.25%), abstain 12%, p95 latency 3.1s, cost per success $0.48. All six gates pass, so the decision is a 5% canary with stop conditions at two critical errors per 1,000 and a $0.60 cost ceiling. The gate table, not the enthusiasm in the room, decides.
