# Cost and Packaging

AI features fail on unit economics more often than on quality. The number that matters is cost per **successful outcome** — one task the user accepts — not cost per token, per call, or per thousand requests.

## Cost model

```
cost per successful outcome =
  (input tokens × price_in
   + output tokens × price_out
   + retries × average call cost
   + retrieval / tool calls
   + review minutes × loaded reviewer rate
   + infrastructure share)
  ÷ success rate
```

The division at the end is the step teams skip. A model that succeeds 60% of the time costs 1.67× a model that succeeds 100% at the same per-call price.

## Worked example

| Component | Value | Cost per attempt |
|---|---|---|
| Input, 2,400 tokens at $0.60/M | — | $0.0014 |
| Output, 400 tokens at $2.40/M | — | $0.0010 |
| Retrieval call | 1 | $0.0020 |
| Retry allowance | 0.4 attempts | $0.0018 |
| Subtotal per attempt | — | ~$0.006 |
| Success rate | 48% accepted without edit | ÷ 0.48 |
| Cost per success (model only) | — | ~$0.013 |
| Review, 1.1 min at $0.42/min | every suggestion | $0.46 |
| **Cost per successful outcome** | — | **~$0.47** |

The model is 3% of the cost. Review is 97%. Teams that optimise prompt tokens while ignoring review minutes are optimising the wrong line — which is why the HITL placement decision is a cost decision first.

## Margin targets

| Product shape | Gross margin target | Note |
|---|---|---|
| Seat-based SaaS with AI assist | 75-85% | AI cost is a small add-on to existing price |
| AI-native workflow tool | 60-75% | Inference is a real COGS line |
| Usage-heavy agent or generation | 50-65% | Price must track consumption |
| Regulated / human-reviewed service | 35-55% | Review labour dominates |

Below these, the feature either needs a price change, a scope change, or a cheaper serving path. Discounting into negative margin to win adoption is a decision to buy revenue; make it explicit and time-boxed.

## Pricing models

| Model | Fits | Risk |
|---|---|---|
| Seat / flat | Predictable usage, assist-style features | Power users subsidised by the rest |
| Credits | Bursty or variable consumption | Users ration, adoption stalls |
| Per successful outcome | Value is countable and verifiable | Definition disputes; gaming |
| Hybrid (seat + cap + overage) | Most B2B AI | Complexity in billing and messaging |

Whichever you choose, publish the cap and the degrade behaviour. "Unlimited" is a promise that a single tenant can break.

## Cost controls to ship with the feature

- Per-user and per-tenant rate limits, enforced in code and visible in the UI.
- A maximum action value (no single automated action above a set dollar or count limit).
- Caching for repeated inputs; routing to a smaller model when the task tolerates it.
- Context budgets: cap retrieved tokens rather than letting them grow with document size.
- Retry ceilings with a fallback, so a degraded dependency cannot multiply spend.
- A cost dashboard per feature, reviewed monthly against the margin line.

## The pricing conversation

Bring three numbers to any pricing review: cost per successful outcome, value per successful outcome (time saved or revenue enabled), and the ratio. Anything below roughly 3:1 leaves no room for support, reliability work and discounting. Above 10:1, you are probably under-charging and should test a higher tier before optimising cost further.

## Failure modes

- Forecasting from token price alone, with no retries or review minutes.
- Launching a flat price against variable usage, then discovering the top 5% of tenants consume 60% of inference.
- Treating model cost as COGS but review labour as "operations", hiding half the unit cost.
- Cutting quality to reduce cost below the point where success rate falls faster than price — the cost per success rises while the CFO sees a smaller bill.
