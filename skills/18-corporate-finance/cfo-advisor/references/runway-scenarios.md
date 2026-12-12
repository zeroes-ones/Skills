# Runway Scenarios

Runway is a rate, not a balance. The output of this method is four numbers, one low point, and one trigger.

## 1. Definitions

```
Net burn (month)      = cash operating outflows - cash receipts
Runway (months)       = current cash / forward committed net burn
Cash low point        = minimum month-end cash across the horizon, and its month
Coverage              = runway months / months to the next funded milestone
```

Use forward committed burn as the headline. Show trailing three-month burn beside it as a cross-check. When the two disagree by more than 15%, the gap is the story: a signed lease, a tax payment, a collections slip, or a one-off inflow.

## 2. The four scenarios

| Scenario | What changes | Purpose |
|---|---|---|
| Base | Plan as approved | The number the company is managed to |
| Upside | Bookings above plan, churn at or below plan | Shows what extra spend the good case can fund |
| Downside | Bookings below plan, churn up, collections slower | The case the board must actually consent to |
| Severe | Downside plus a lost logo or a failed raise | Defines the survival actions and their date |

A scenario is a set of driver deltas, never a percentage haircut applied to revenue. Haircuts preserve the cost structure that the downside is supposed to challenge.

## 3. Driver delta sheet

| Driver | Base | Upside | Downside | Severe |
|---|---|---|---|---|
| New bookings | plan | +20% | −25% | −50% |
| Gross logo churn (per month) | 2.0% | 1.8% | 2.8% | 4.0% |
| Collections (DSO, days) | 45 | 40 | 60 | 75 |
| Hiring | plan | plan + 2 reps | freeze | freeze + 10% opex cut |
| Vendor terms | standard | standard | +15 days | +30 days |
| Capex | plan | plan | defer | cancel |

## 4. The cash bridge

Build every scenario as a bridge, because a bridge is auditable line by line:

```
Opening cash
+ Collections from existing ARR
+ New bookings cash (net of implementation lag)
- Payroll and benefits
- COGS and hosting
- Sales and marketing
- G&A
- Capex
- Debt service
- Taxes and one-offs
= Closing cash
```

If the closing balance does not equal the balance-sheet cash for actual months, the bridge is wrong. Fix the bridge before touching the forecast.

## 5. Trigger design

A trigger converts a scenario into an action without another meeting. It must be observable from data the company already has, and dated.

| Trigger | Threshold | Action | Owner |
|---|---|---|---|
| Bookings miss | < 80% of plan for 2 consecutive months | Freeze non-critical hiring | CRO |
| Churn | Gross logo churn > 3%/mo for 2 months | Segment review, pause expansion spend | CEO |
| Collections | DSO > 60 days | Credit hold on new contracts, escalate AR | CFO |
| Cash | < 12 months runway | Start raise process, run cuts in parallel | CEO/CFO |
| Cash | < 6 months runway | Weekly cash forecast, survival plan | CFO |

Write the trigger, the action, and the owner in the same table. A trigger without an action is an early warning nobody acts on.

## 6. Severe-case discipline

Under 6 months of runway, replace scenario planning with a weekly 13-week direct cash forecast and one question: which obligations are optional before the next inflow? Payroll, tax, and contractual minimums are not optional. Everything else is ranked by reversibility, not by size.

## 7. Common errors

- Trailing burn that excludes a signed commitment, making runway look longer than it is.
- Annual prepayments counted as recurring cash; the deferred obligation is invisible.
- A downside that cuts revenue but keeps the hiring plan.
- Runway quoted to the nearest month with no low point, so a mid-horizon dip goes unseen.
