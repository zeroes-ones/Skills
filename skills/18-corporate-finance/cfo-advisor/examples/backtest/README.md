# Worked Case — Northwind Analytics, Q3 FY26

> **Illustrative demonstration.** Northwind Analytics is a hypothetical 500-customer B2B software company. Every figure below is arithmetic on the stated inputs, not a market observation. Tags: `[VERIFIED]` = recomputed from the input table; `[ILLUSTRATIVE]` = hypothetical input.

## Inputs (as of 2026-09-30) `[ILLUSTRATIVE]`

| Item | Value |
|---|---|
| Cash on hand | $6,200,000 |
| Trailing 3-month average net burn | $520,000 / month |
| ARR | $8,400,000 |
| Customers | 500 |
| ARPA | $1,400 / month |
| Gross margin | 78% |
| Gross logo churn | 2.0% / month |
| CAC (fully loaded) | $28,000 |
| Annual net new ARR | $2,400,000 |
| New MRR / expansion MRR | $55,000 / $12,000 |
| Churned MRR / contraction MRR | $28,000 / $4,000 |

## Step 1 — Four-scenario runway `[VERIFIED]`

| Scenario | Driver deltas | Net burn | Runway | Cash low point |
|---|---|---|---|---|
| Upside | bookings +20%, churn 1.8%/mo, DSO 40d | $470,000 | 13.2 mo | $480,000 at month 13 |
| Base | plan as approved | $520,000 | 11.9 mo | $480,000 at month 11 |
| Downside | bookings −25%, churn 2.8%/mo, DSO 60d | $645,000 | 9.6 mo | $440,000 at month 9 |
| Severe | bookings −50%, churn 4.0%/mo, DSO 75d, freeze + 10% opex cut in month 3 | $810,000 then $690,000 | 8.6 mo | $440,000 at month 8 |

Arithmetic: `6,200,000 / 520,000 = 11.92`; `6,200,000 / 645,000 = 9.61`; `6,200,000 / 470,000 = 13.19`. Severe: `6,200,000 − 2 × 810,000 = 4,580,000`, then `4,580,000 / 690,000 = 6.64`, total `8.64` months. Without the cost action the severe case lasts `7.65` months — the action buys one month, which is the whole argument for acting before the trigger, not after it. `[VERIFIED]`

## Step 2 — Unit-economics diagnostic `[VERIFIED]`

```
CAC payback = 28,000 / (1,400 × 0.78) = 28,000 / 1,092 = 25.6 months
LTV         = 1,400 × 0.78 / 0.02     = 54,600
LTV / CAC   = 54,600 / 28,000         = 1.95
Burn multiple = 6,240,000 / 2,400,000 = 2.6
Quick ratio   = (55,000 + 12,000) / (28,000 + 4,000) = 2.1
```

| Segment | New logos | CAC | ARPA | Payback | Verdict |
|---|---|---|---|---|---|
| SMB self-serve | 120 | $6,000 | $300 | 25.6 mo | Stop funding until payback improves |
| Mid-market | 30 | $24,000 | $1,200 | 25.6 mo | Shorten the sales cycle |
| Enterprise | 6 | $90,000 | $6,000 | 19.2 mo | Fund |

The blended 25.6-month payback is not a coincidence: two segments sit at exactly that level and the third is better. The conclusion is that the company is not "unprofitable per customer" — it is funding two channels that do not pay back inside the cash horizon, and one that does.

## Step 3 — Board package `[VERIFIED]`

The pack has eight sections: cover memo and ask, scorecard, financials, variance, unit economics, operating review, risks, appendix and reconciliation. The ask page is written first:

1. **Decision requested:** approve initiating a $10,000,000 Series B process now, or approve a $1,800,000 annualized cost reduction.
2. **Options:** raise now (dilution at the current price), cut to extend base runway to 16.8 months (`6,200,000 / 370,000`), or both.
3. **Recommendation:** run the raise and hold the cut as the downside trigger, because cutting first lowers the growth story the raise is priced on.
4. **Consequence of no decision:** at 9.6 months downside runway, the process would start with roughly two quarters of leverage left.

The cost reduction is $1,800,000 annualized — about $150,000 a month, which moves base net burn from $520,000 to $370,000 and runway to `6,200,000 / 370,000 = 16.8` months.

## Best case

The upside case funds to 13.2 months, and enterprise payback at 19.2 months means the incremental S&M dollar returns inside the cash horizon. If the raise closes at plan, the company reaches 18 months of runway with no cut and keeps the hiring plan intact. `[VERIFIED]` on the 13.2 months; the close outcome is `[ILLUSTRATIVE]`.

## Worst case

Severe: bookings halve, churn doubles, collections stretch to 75 days. Runway falls to 8.6 months even with the cost action, the low point is $440,000 in month 8, and the raise would be priced in a position of weakness. This is the case the board is asked to consent to, which is why it appears in the main pack rather than the appendix.

## Learnings

- **Runway is a range or it is not a fact.** Base said 11.9 months; the severe case said 8.6. Presenting only the base number would have hidden a two-quarter gap.
- **The blended metric hid the decision.** At 25.6 months blended, the obvious move looked like "improve CAC everywhere". The segment cut showed that one channel should simply stop being funded.
- **The trigger must precede the action.** The cost action only bought a month once the severe case had already begun; taken at 12 months of runway it would have bought four.
- **The ask is the package.** Sections 2 through 7 exist to support the four lines on page one. Building them first produces a report; building the ask first produces a decision.
- **One reconciliation line prevents a lost meeting.** The board totals tied to the close, so the discussion stayed on the raise rather than on the arithmetic.
