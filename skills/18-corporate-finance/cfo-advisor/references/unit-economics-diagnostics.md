# Unit Economics Diagnostics

Every ratio here is two decisions and a period. Quote all three or do not quote the ratio.

## 1. The formulas

```
Gross margin %      = (Revenue - COGS) / Revenue
CAC                 = fully loaded S&M spend in period / new customers won in period
CAC payback (mo)    = CAC / (ARPA per month x gross margin %)
LTV                 = ARPA per month x gross margin % / monthly churn rate
LTV / CAC           = LTV / CAC
NRR (annual)        = (cohort revenue at t12 inclusive of expansion - contraction - churn)
                      / cohort revenue at t0
Burn multiple       = net burn / net new ARR
Quick ratio         = (new MRR + expansion MRR) / (churned MRR + contraction MRR)
Magic number        = net new ARR in quarter / prior quarter S&M spend
Rule of 40          = revenue growth % + free cash flow margin %
```

Fully loaded S&M includes salaries, commissions, tooling, events, and allocated overhead. A CAC that excludes commission is a CAC that makes the sales team look efficient.

## 2. Thresholds, with the caveat attached

| Metric | Healthy | Investigate | Broken |
|---|---|---|---|
| Gross margin (software) | ≥ 75% | 65-75% | < 65% |
| CAC payback | ≤ 12-18 months | 18-24 months | > 24 months |
| LTV / CAC | ≥ 3.0 | 2.0-3.0 | < 2.0 |
| NRR (annual) | ≥ 110% | 100-110% | < 100% |
| Burn multiple | ≤ 1.5 | 1.5-2.5 | > 2.5 |
| Quick ratio | ≥ 4 | 2-4 | < 2 |

These are software conventions, not laws. A services business with 40% margin and 6-month payback is healthy; a hardware business at 30% margin can still be excellent if working capital is managed. State the convention you are applying and why it fits this business.

## 3. Worked diagnostic

Inputs `[COMPUTED]` from a stated metrics table:

| Input | Value |
|---|---|
| ARR | $8,400,000 |
| Customers | 500 |
| ARPA / month | $1,400 |
| Gross margin | 78% |
| Gross logo churn / month | 2.0% |
| NRR (annual) | 104% |
| CAC | $28,000 |
| Annual net burn | $6,240,000 |
| Annual net new ARR | $2,400,000 |
| New MRR / expansion MRR | $55,000 / $12,000 |
| Churned MRR / contraction MRR | $28,000 / $4,000 |

Results:

```
CAC payback = 28,000 / (1,400 x 0.78) = 28,000 / 1,092 = 25.6 months
LTV         = 1,400 x 0.78 / 0.02     = 54,600
LTV / CAC   = 54,600 / 28,000         = 1.95
Burn multiple = 6,240,000 / 2,400,000 = 2.6
Quick ratio   = (55,000 + 12,000) / (28,000 + 4,000) = 67,000 / 32,000 = 2.1
```

Reading: payback is beyond two years, LTV/CAC is below 2, and burn multiple says growth is bought above its worth. The binding constraint is payback, and the fast test is whether CAC or ARPA is the outlier. At a 78% margin, a 25.6-month payback implies CAC is roughly 2x the level that would produce a 12-month payback for the same ARPA.

## 4. The segment cut

A blended ratio is a weighted average of segments, and segments routinely have opposite economics. Always cut by at least one of: plan tier, customer size, acquisition channel, or vintage.

| Segment | New logos | CAC | ARPA | Payback | Verdict |
|---|---|---|---|---|---|
| SMB self-serve | 120 | $6,000 | $300 | 25.6 mo | Fix or reprice |
| Mid-market | 30 | $24,000 | $1,200 | 25.6 mo | Fix sales cycle |
| Enterprise | 6 | $90,000 | $6,000 | 19.2 mo | Fund |

The blended figure is a coincidence. The decision is to stop funding the self-serve channel until payback improves, and to expand enterprise coverage.

## 5. Cohort analysis

Cut by signup quarter, not by calendar month, because monthly cohorts are too small to read. For each cohort track: logos, MRR at month 0, MRR at month 12, logo retention, revenue retention, and cumulative gross margin against cumulative CAC.

The question a cohort answers is not "is churn 2%?" but "does the cohort that signed in Q1 2025 cover its acquisition cost by month 24?" If it does not, growth adds cash consumption per customer, and the correct response is a pricing or packaging change, not more sales capacity.

## 6. Common errors

- CAC computed over a different period than the bookings it purchased (quarterly spend against monthly wins).
- ARPA calculated on new business only, ignoring expansion, so payback looks worse than the cohort reality.
- LTV using revenue churn instead of logo churn or vice versa; state which, and be consistent.
- Burn multiple computed on gross new ARR instead of net new ARR; the gross version flatters.
- Quick ratio with expansion counted as new; both are inflows, but the split tells you where growth comes from.
