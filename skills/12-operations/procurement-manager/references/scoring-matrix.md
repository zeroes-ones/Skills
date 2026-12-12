# Scoring Matrix

A weighted matrix exists to make a decision **auditable**, not to make it objective. The value is in the anchors: without them, every vendor scores 4/5 and the matrix launders a preference.

## 1. Default criteria and weights (software purchase)

| Criterion | Weight | What evidence counts |
|---|---|---|
| Functional fit to must-haves | 25% | Scripted demo against F-IDs, documented gaps |
| Total cost of ownership (3-year) | 20% | Completed pricing template, computed |
| Security and compliance | 15% | SOC 2 Type II report, pen-test summary, DPA acceptance |
| Integration and data portability | 15% | Named connectors, export format, API docs |
| Implementation risk | 10% | Named team, reference-checked timeline, dependencies |
| Support and SLA quality | 10% | Response targets, credit terms, escalation path |
| Vendor viability | 5% | Funding, customer base, roadmap, ownership changes |

Adjust weights to the purchase, but keep them summing to 100% and disclose them in the RFP. A security-heavy purchase (patient data, payments) moves security to 25% and functional fit down; a commodity tool moves TCO to 30%.

## 2. Anchored levels (use these words, not "poor/good/excellent")

| Level | Definition | Evidence standard |
|---|---|---|
| 1 | Requirement not met | Vendor confirms gap in writing |
| 2 | Partially met, material gap | Gap documented, workaround needs internal effort |
| 3 | Meets requirement, minor gap | Demo shows the flow end-to-end with our data shape |
| 4 | Meets with a strength | Reference customer confirms production use |
| 5 | Exceeds, differentiated | Documented capability no other bidder showed |

Score only on evidence. "They said yes in the demo" is a 2 until it appears in the proposal or a reference call.

## 3. Normalization (so units are comparable)

- Qualitative criteria: score / 5 × weight.
- Price: invert it — `(lowest 3-year TCO / vendor TCO) × weight`. This gives the cheapest bid the full weight and penalises the rest proportionally.
- Never average raw scores across criteria with different weights; always compute the weighted total per vendor.
- Round only at the end; keep two decimals in the working sheet.

## 4. Worked example

Weights: fit 25, TCO 20, security 15, integration 15, implementation 10, support 10, viability 5.

| Criterion | Vendor A | Vendor B | Vendor C |
|---|---|---|---|
| Fit (score/5 × weight) | 4 → 20.0 | 3 → 15.0 | 5 → 25.0 |
| TCO ($120k / $98k / $150k; lowest $98k) | 16.3 | 20.0 | 13.1 |
| Security | 4 → 12.0 | 5 → 15.0 | 3 → 9.0 |
| Integration | 3 → 9.0 | 3 → 9.0 | 4 → 12.0 |
| Implementation | 3 → 6.0 | 4 → 8.0 | 2 → 4.0 |
| Support | 4 → 8.0 | 3 → 6.0 | 3 → 6.0 |
| Viability | 4 → 4.0 | 5 → 5.0 | 3 → 3.0 |
| **Total** | **75.3** | **78.0** | **72.1** |

Vendor B wins on cost and security despite losing functional fit — which is exactly the kind of trade the matrix exists to expose. Write that sentence into the recommendation.

## 5. Consensus process

1. Each evaluator scores independently before discussion; record the spread.
2. Discuss only rows with a spread of 2 or more; ask for evidence, not opinion.
3. Re-score once, after evidence. Do not iterate to convergence — convergence is a sign of social pressure.
4. Record the final score, the evidence reference and any dissent in the decision log.
5. Seal the technical sheet with a date before pricing is opened.

## 6. Tie-break rules (decide before you need them)

- Security evidence beats functional elegance: a failing security gate is disqualifying, not weighted.
- Between equal totals, prefer the exit: better export format, shorter term, clearer deletion terms.
- Between equal exits, prefer the reference of similar size over the larger logo.
- Never tie-break on price alone; that discards the analysis you just paid for.

## 7. Sanity checks before publishing a recommendation

- Does the ranking change if any single weight moves by 5 points? If yes, say so.
- Is the gap between first and second larger than the model's error (roughly 5-10%)? If not, the winner is a preference.
- Did any criterion score 5 without a document behind it? Downgrade it.
