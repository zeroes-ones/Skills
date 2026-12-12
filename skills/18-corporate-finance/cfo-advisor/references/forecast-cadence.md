# Forecast Cadence

The forecast is a control system: its job is to make variance visible while there is still time to act. Cadence is therefore a design decision, not an administrative one.

## 1. The four rhythms

| Rhythm | Timing | Inputs | Output | Owner |
|---|---|---|---|---|
| Annual plan | 6-8 weeks before fiscal year | Strategy, hiring plan, pipeline, pricing | Approved budget and headcount plan | CFO |
| Quarterly re-forecast | Week 2 after quarter close | Actuals, pipeline, churn, hiring | Revised full-year landing | CFO + FP&A |
| Monthly business review | Business day 7-10 | Close, scorecard, variance | Actions and forecast adjustment | CFO + department leads |
| Weekly cash | Every Monday | Bank, AR, AP, payroll | 13-week direct cash forecast | Treasury/controller |

A company that only runs the annual plan is steering with last year's map. A company that re-forecasts weekly has substituted activity for signal.

## 2. The monthly business review agenda (45 minutes)

1. **Scorecard against plan** (5 min) — four to six metrics, no discussion of green items.
2. **Variance walk** (15 min) — the three largest misses, each classified.
3. **Cash and runway** (5 min) — actual versus forecast, low point, any trigger crossed.
4. **Pipeline and bookings coverage** (5 min) — coverage ratio, slipped deals, concentration.
5. **Hiring and spend commitments** (10 min) — offers out, start dates, unbudgeted commitments.
6. **Decisions and owners** (5 min) — named actions with dates.

Anything that cannot be decided in the meeting goes to a written follow-up with a date.

## 3. Variance classification

Every material variance gets exactly one label. The label determines the response:

| Label | Test | Response |
|---|---|---|
| Timing | The amount reverses in a later period | Re-phase the forecast; do not change the plan |
| Mix | Total volume held; price, product, or segment shifted | Re-cut the segment P&L; revisit pricing and packaging |
| Permanent | The driver itself changed | Re-base the forecast; name the owner and the action |
| Measurement | Definition or data changed | Fix the definition; never hold anyone to a changed metric |

A variance explained as "we missed" has not been classified, and the next month will produce the same explanation.

## 4. Re-forecast rules

- Re-forecast only when a trigger is crossed or a permanent variance exceeds 5% of the annual plan. Otherwise, hold the forecast and let the variance accumulate.
- Every re-forecast is versioned and dated, with the reason written down. Six months later this is the only honest record of why the plan moved.
- A re-forecast never changes a metric definition. If the definition must change, that is a separate, labeled decision.
- Never re-forecast in the same week as the close. You will be fitting the forecast to the noise.

## 5. Measuring the forecast itself

```
MAPE (mean absolute percentage error) = mean(|actual - forecast| / actual)
Bias = mean((actual - forecast) / forecast)
```

Track MAPE by line: bookings, churn, hiring, collections. A forecast with high bias in one direction is sandbagged or over-committed; one with high MAPE and no bias is noisy and needs better drivers, not more review.

Publish forecast accuracy quarterly. It is the only metric that tells you whether to trust the plan you are managing to.

## 6. The annual plan

- Build from drivers, not from last year plus a percentage.
- Include the hiring plan by role and start month; headcount is the largest committed cost.
- Set the plan at a level the company can fund through the downside case, not the base case.
- Keep one page of assumptions; a plan whose assumptions are not written cannot be re-forecast coherently.
- Require each department to name the two things it will not do. A plan with no explicit exclusions is a wish list.

## 7. Cadence failure modes

- Close slips past day 10, so the review slips, so the actions slip. Fix the close first.
- The review becomes a presentation rather than a decision meeting. Cap attendance and require pre-reads.
- The forecast is rebuilt every month from scratch, so no variance is ever comparable.
- Nobody owns a driver, so every miss is explained by "the market".
