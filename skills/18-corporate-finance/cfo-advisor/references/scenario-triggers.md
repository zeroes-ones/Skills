# Scenario Triggers and Decision Rules

## Trigger table

| Signal | Threshold | Action |
|---|---|---|
| Runway | falls below 9 months | start fundraising process |
| Net burn | >15% over plan for 2 months | freeze non-critical hiring |
| Net revenue retention | <100% for 2 quarters | shift spend from acquisition to retention |
| Gross margin | falls 5+ points | reprice or re-scope the offer |
| Covenant headroom | <20% | pre-negotiate a waiver |
| Top-10 customer concentration | >40% of revenue | diversify or contractually protect |

## Rules

- Every trigger has one owner and one pre-agreed action; a trigger with no owner is a dashboard decoration.
- Model the downside first; the upside case is the least informative branch.
- [COMPUTED] Months of runway = (cash + committed inflows) / (committed outflows per month).
- Revisit triggers monthly; a threshold that never fires is either mis-set or hiding a problem.
