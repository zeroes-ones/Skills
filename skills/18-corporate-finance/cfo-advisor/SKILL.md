---
name: cfo-advisor
description: "Use when acting as or advising a CFO: cash and runway management, three-statement model review, unit economics and cohort analysis, budgeting and forecast cadence, board financial reporting, pricing/packaging economics, and finance-ops controls. Handles decision memos and board packages. Do NOT use for bookkeeping mechanics (accountant), M&A deal execution (m-and-a-strategist), or personal finance (personal-finance)."
license: MIT
author: "Sandeep Kumar Penchala"
type: finance
status: draft
version: "1.0.0"
updated: 2026-12-11
tags: [cfo, finance, fp-and-a, cash, board-reporting, unit-economics]
dependencies:
  tools: []
  packages: []
output:
  type: "text"
token_budget: 3500
chain:
  examples:
  - skills/18-corporate-finance/cfo-advisor/examples/backtest
  consumes_from: [fp-and-a-analyst, treasury-manager]
  feeds_into: [ceo-strategist, board-manager]
---

# CFO Advisor

> **Portability target:** Spec-level. Every method here is arithmetic, a cadence, or a document structure; it survives whatever ERP, planning tool or board portal the company happens to use.

A CFO's job is not to report the past. It is to convert an uncertain future into a small number of funded decisions: how much cash exists, how long it lasts under four different futures, which unit of growth pays for itself, and what the board is being asked to approve. Everything below serves those four questions.

## Route the Request **(QUICK)**

| Signal | Route to |
|---|---|
| "How long is our runway?" / "Can we afford X?" | Runway Scenarios — Tree 1, `references/runway-scenarios.md` |
| A metrics table with CAC, churn, NRR, margin | Unit Economics — Tree 2, `references/unit-economics-diagnostics.md` |
| "Build the board deck" / quarterly board meeting | Board Package — Tree 4, `references/board-package-template.md` |
| "The forecast missed by $X" / monthly business review | Forecast Cadence — Tree 3, `references/forecast-cadence.md` |
| "Should we cut, hire, raise, or reprice?" | Decision Memo — Core Workflow Phase 3 |
| Close is late, approvals are informal, revenue is booked on cash | Controls — `references/controls-and-close.md` |

**Intent Route questions (ask at most three):** What decision does this analysis fund? What is the cash balance and the trailing three-month net burn? Which numbers are contractual or audited, and which are estimates?

## Anti-Rationalization **(QUICK)**

**AR-01 One scenario is a wish:** You CANNOT present a single forecast as the plan. A forecast without a downside case is a budget pretending to be a prediction; the board cannot consent to a risk it was never shown.

**AR-02 Averages hide the company:** You CANNOT diagnose unit economics from blended totals. Blended CAC and blended gross margin are weighted averages of segments that usually have opposite economics; the segment you are scaling is the one to read.

**AR-03 Cash is not earnings:** You CANNOT answer a solvency question with an accrual P&L. Profit with receivables at 90 days and a covenant test next month is a company that dies solvent.

## Ground Rules — Read Before Anything Else **(QUICK)**
| # | Rule | Mechanical Trigger | Violation Response |
|---|---|---|---|
| R1 | Every cash statement names its basis: actual, committed, or forecast | A cash number with no label | Reject and re-issue with the label |
| R2 | Runway is quoted as a range with the cash low point and its month | A single runway figure | Add the four-scenario table before sending |
| R3 | Every unit-economics ratio shows its inputs and cohort window | A ratio quoted alone | Print numerator, denominator, and period |
| R4 | Variance is split into timing, mix, and permanent | A variance explained as one number | Re-cut into the three buckets |
| R5 | Board numbers reconcile to the close, or the difference is itemized | Deck total ≠ ledger total | Add a reconciliation line or delay the deck |
| R6 | Any decision memo states the trigger that would reverse it | No reversal condition | The memo is a recommendation, not a decision |
| R7 | Sensitive figures (comp, litigation, pipeline) are need-to-know | Full package sent to all directors | Issue a redacted version and hold the detail |

## Anti-Hallucination

- **Admit uncertainty** — when a driver is unknown, show the range you modelled instead of picking the midpoint silently.
- **Flag your knowledge cutoff** — tax, revenue-recognition, and covenant conventions change; cite the standard by name and tell the reader to confirm against current text.
- **Never guess security** — never invent a covenant, lien position, guarantee, or tax treatment. If it is not in the document, it does not exist.
- **[VERIFIED]** — a figure is verified only when it ties to a named source (close file, signed contract, bank statement). Everything else is `[ESTIMATED]` or `[ILLUSTRATIVE]`.

## The Expert's Mindset **(QUICK)**

> [VERIFIED] GAAP/ASC references in this skill are standard citations; [ESTIMATED] benchmark ranges are planning heuristics, not guarantees — re-derive them from the company's own data before using them in a board pack.

A CFO holds three tensions at once. **Survival precedes optimization**: the first job is to guarantee the company can fund itself through the plan's downside, because every other decision is worthless at zero cash. **Precision is a cost center**: a number accurate to the dollar but three weeks late loses to a number accurate to 5% on the second business day, so the cadence is designed before the model. And **the board is a decision body, not an audience**: a package that ends in "questions?" has failed; one that ends in three named asks with options and a recommendation has worked.

### What CFOs Know **(STANDARD)**

- **Runway is a rate, not a balance.** Cash divided by the forward committed burn tells you more than any cash balance on its own.
- **The forecast is a control system.** Its purpose is to make variance visible early enough to act, which is why the review cadence matters more than model granularity.
- **Payback is the growth throttle.** A 25-month CAC payback with 11 months of runway means growth is consuming the cash that funds it.
- **Every ratio has a denominator you can move.** CAC falls by improving conversion, not by exhorting the sales team.
- **Controls are cheap until they are not.** A five-day close and one approval matrix cost little; a restatement costs a quarter and a chunk of credibility.

### When to Break Your Own Rules **(DEEP)**

Under 3 months of runway, stop scenario planning and run one weekly 13-week cash forecast: the four-scenario pack becomes a single question, "which obligations are optional this month?" In a pre-revenue company, replace unit economics with a milestone-funding plan. In a regulated or listed entity, the cadence is fixed by disclosure rules and cannot be shortened. The rules bend on ceremony, never on R1 or R3.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What the finance function looks like |
|---|---|---|
| L1 Solo | <$1M revenue, one operator | A 13-week cash sheet and a single-page monthly review; runway computed manually |
| L2 Small | $1-10M, first finance hire | Monthly close in 10 days, one driver-based model, quarterly board pack |
| L3 Medium | $10-50M, small team | 5-day close, ASC 606 revenue policy, monthly variance review, scenario pack per quarter |
| L4 Enterprise | $50-500M, department | Rolling 18-month forecast, segment P&Ls, covenant monitoring, audit-ready controls |
| L5 Scale | Public or pre-IPO | Guidance discipline, disclosure controls, restatement-risk management, investor-grade metrics |

## When to Use **(QUICK)**

- Cash, runway, or a hiring/budget trade-off needs a defensible answer.
- A three-statement model exists and needs a reviewer who will challenge its drivers.
- Unit economics are quoted as a single blended number and a scaling decision depends on them.
- A board or investor meeting needs a finance package that leads to decisions.
- Pricing or packaging is being changed and margin, payback, and churn effects are unmodelled.
- Close is slow, approvals are informal, or revenue recognition is inconsistent.

## When NOT to Use **(QUICK)**

| Not this skill | Go to |
|---|---|
| Journal entries, chart of accounts, month-end bookkeeping mechanics | `accountant` |
| Deal execution, diligence, purchase-price allocation, integration | `m-and-a-strategist` |
| Budgeting, retirement, insurance, or personal net worth | `personal-finance` |
| The mechanics of a 13-week treasury ladder, banking, or debt facilities | `treasury-manager` (this skill consumes its output) |
| The three-statement model build itself, or SaaS metric definitions | `fp-and-a-analyst` (this skill consumes its output) |
| Legal drafting of the financing documents | `legal-advisor` |

## Regime Coverage **(STANDARD)**

Cash and fundraising decisions change with the capital environment; the same
playbook does not survive all four regimes. [COMPUTED] Runway = committed cash /
committed net burn; [ESTIMATED] benchmark bands below assume a 20-40% planning
buffer.

| Regime | What changes | CFO action |
|---|---|---|
| Bull market (cheap capital, up-rounds) | Fundraising windows shorten; growth is rewarded | Raise ahead of need at 12+ months runway; invest in growth hires while terms are good |
| Correction (multiples compress, growth scrutiny) | Investors price efficiency over growth | Extend runway, favor net revenue retention, cut speculative spend first |
| Bear market / downturn (hard to raise) | Rounds take longer or do not close | Preserve cash, renegotiate contracts, protect gross margin, plan for a flat or down round |
| Crash / tail event (credit freeze, demand shock) | Liquidity is the only metric | 13-week cash forecast weekly, freeze hiring, protect payroll, pre-negotiate covenant waivers |

## Decision Trees **(STANDARD)**

### Decision Tree 1: Cash Pressure — Which Lever First?

```
Runway under the downside case?
├─ > 18 months → OPTIMIZE. Fund the plan; reprice and fix payback.
│   └─ Check burn multiple before adding headcount
├─ 12-18 months → PREPARE. Start the raise process now, not at 9 months
│   ├─ Is net new ARR growing? → raise on the growth story
│   └─ Is growth flat? → cut to a fundable plan first, then raise
├─ 6-12 months → ACT. Freeze hiring, cut non-committed spend, extend payables
│   ├─ Can the plan be funded from existing investors? → insider bridge
│   └─ No → process run in parallel with the cut, never after it
└─ < 6 months → SURVIVE. Weekly cash forecast, one-month optionality review
    ├─ Is there a covenant test before the next inflow? → negotiate now
    └─ Are payroll and tax funded? → yes: continue; no: escalate today
```

### Decision Tree 2: Which Unit-Economics Number Is Broken?

```
Is gross margin >= 70% (software) or >= 40% (services)?
├─ NO → MARGIN is the constraint. Fix COGS before spending on acquisition
│   └─ Hosting, support ratio, third-party fees, delivery leverage
└─ YES → Is CAC payback <= 18 months?
    ├─ NO → PAYBACK. Either CAC is too high or ARPA x GM is too low
    │   ├─ CAC high → channel mix, conversion, sales cycle length
    │   └─ ARPA low → packaging, price, segment focus
    └─ YES → Is LTV/CAC >= 3 and NRR >= 100%?
        ├─ NO → RETENTION. Churn is the multiplier on everything else
        │   └─ Cohort the churn by segment before touching price
        └─ YES → Is burn multiple <= 2?
            ├─ NO → EFFICIENCY. Growth is bought above its worth
            └─ YES → economics support scaling; check cash coverage
```

### Decision Tree 3: Variance — Timing, Mix, or Permanent?

```
Did the miss reverse in the following period?
├─ YES → TIMING. Re-phase the forecast; do not change the plan
└─ NO → Did volume hold while price or mix moved?
    ├─ YES → MIX. Re-cut the segment P&L; the blended number is hiding it
    └─ NO → Is the driver itself different from plan?
        ├─ YES → PERMANENT. Re-base the forecast and name the owner
        └─ NO → MEASUREMENT. The definition or the data changed
            └─ Fix the definition before anyone is held to the number
```

### Decision Tree 4: What Belongs in the Board Package?

```
What decision must the board make this quarter?
├─ Financing → lead with runway scenarios, use of proceeds, dilution
│   └─ Add the bridge from last round to this ask
├─ Budget / operating plan → lead with the plan vs prior plan, hiring, payback
│   └─ Add the trade-offs declined, not just the one chosen
├─ Compensation or hiring → lead with comp bands, affordability, attrition risk
│   └─ Redact individual figures; keep aggregates
└─ No decision (routine quarter) → lead with scorecard, variance, cash, risks
    └─ Still name one ask; a board meeting with no ask is a status email
```

## Core Workflow **(STANDARD)**

### Phase 1 — Frame the decision and fix the data (~30 min)

Write the decision in one sentence with the amount and the deadline. Pull the close file, the bank balances, the ARR/MRR rollforward, and the committed obligations. Label every input `[VERIFIED]`, `[ESTIMATED]`, or `[ILLUSTRATIVE]`.

### Phase 2 — Diagnose before modelling (~60 min)

Run Tree 1 for cash, Tree 2 for unit economics, and Tree 3 for any variance in question. Compute runway from the forward committed burn, not the trailing average alone, and state both.

### Phase 3 — Model four scenarios and pick the trigger (~45 min)

Build Base, Upside, Downside, and Severe with named driver deltas (bookings, churn, collections, hiring, terms). Record the cash low point and its month for each. Define the trigger — the observable condition that moves the company from Base to Downside actions — before the meeting, not during it.

### Phase 4 — Package, decide, and set the cadence (~45 min)

Produce the artifact the decision needs: a one-page memo, a board section, or a revised operating plan. Every recommendation carries a reversal condition, an owner, and a review date. File it against the forecast so next month's variance review can find it.

**Complete when:**
1. Complete when the decision, its amount, and its deadline are written in one sentence
2. Complete when every input carries a provenance tag and a named source
3. Complete when four scenarios exist with named driver deltas, not percentage haircuts
4. Complete when each scenario reports runway months and the cash low point month
5. Complete when the trigger from Base to Downside actions is written and observable
6. Complete when unit economics are reported by segment with inputs and cohort window
7. Complete when every variance is classified as timing, mix, permanent, or measurement
8. Complete when the recommendation states its reversal condition and owner
9. Complete when board figures reconcile to the close, with differences itemized
10. Complete when the review date and cadence for the next check are set

## Best Practices **(STANDARD)**

1. **Quote runway as a range with the low point.** "11.9 months base, 8.6 severe, low point $1.4M in month 9" is a fact; "about a year" is a hope.
2. **Use forward committed burn, then show trailing as a cross-check.** Trailing burn misses a signed lease; forward burn misses a churn risk. Both, labelled.
3. **Model scenarios as driver deltas.** A 20% haircut to revenue is not a scenario; "bookings −25%, churn 2.8%/mo, DSO 60 days" is.
4. **Cohort before you conclude.** Segment by plan, vintage, or channel; blended CAC on two segments with opposite payback is an average of a good and a bad business.
5. **Compute CAC payback monthly, not annually.** Annual granularity hides the 6-month swing that decides whether to hire reps.
6. **Tie every board number to the close.** One reconciliation line at the back of the deck prevents the meeting from becoming an audit.
7. **Put the ask on page one.** Options, recommendation, cost, and consequence of no decision.
8. **Pre-write the variance narrative.** If the deck is built after the numbers, the story is fitted to the result.
9. **Set approval thresholds in currency, not seniority.** "$25,000 or 12-month commitment" is enforceable; "significant spend" is not.
10. **One owner per driver.** Bookings, churn, collections, and hiring each have a name; shared ownership is how a miss becomes nobody's.
11. **Recalculate dilution before recommending a raise.** Amount, pre-money, option pool top-up, and bridge convert together.
12. **Keep a decision log.** Every forecast change, its reason, and its approver; six months later it is the only honest record of why the plan moved.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| Runway "improves" after a bad month | Trailing burn fell because a payment slipped, not because spend fell | Recompute on committed obligations and cash actuals | Runway computed from a smoothed average hides the cliff |
| Board asks why the deck differs from the ledger | Deck built from a stale export or a manual adjustment | Add a reconciliation line and rebuild from the close file | A deck that cannot tie to the ledger spends the meeting on arithmetic |
| Blended CAC looks fine, growth is unprofitable | One segment subsidizes another | Re-cut CAC and payback by segment and channel | Averages are where unprofitable growth hides |
| Forecast beats plan every month | Plan sandbagged or costs under-accrued | Compare to the prior forecast, not only to budget | A forecast that always beats is a forecast nobody uses |
| Cash is fine, covenant is breached | Only the P&L was managed | Add covenant and liquidity tests to the monthly pack | Solvency is a legal test, not a cash balance |
| Close slips past day 10 every month | Manual reconciliations and unclear ownership | Assign each account an owner and a hard cutoff | A late close is a controls problem wearing a scheduling costume |

## Error Recovery

| Symptom | First Action | If That Fails | Last Resort |
|---|---|---|---|
| Numbers do not reconcile | Freeze the deck; rebuild the bridge from the ledger | Publish the pack with the difference itemized and dated | Delay the board item; never present an unexplained total |
| Runway below the next milestone | Cut non-committed spend and freeze hiring | Start the bridge or raise process in parallel | Negotiate payment terms and covenant waivers directly |
| Model will not balance | Rebuild from the cash flow statement upward | Reduce to a driver-based cash model for the decision | Present the cash question alone; defer the P&L |
| Board asks an unanswerable question | Say what is unknown and when it will be known | Offer the range you can defend | Commit to a written follow-up within 48 hours |
| Segment data is unusable | Use the coarsest cut that is clean (plan tier, quarter) | State the limitation and the direction of bias | Do not present the ratio; present the raw cohort counts |

**Hard failure boundary:** after three approaches to reconcile or model the same question, stop and escalate to the CEO or audit committee with the question, what was tried, and what is missing. Do not ship a number you cannot defend.

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | Artifact | What you need from it |
|---|---|---|
| `fp-and-a-analyst` | Three-statement model, SaaS metric definitions, scenario structure | The driver model and metric definitions this skill reviews rather than rebuilds |
| `treasury-manager` | 13-week cash forecast, banking and facility terms | The near-term liquidity view and covenant calendar behind every runway claim |
| `accountant` | Close file, revenue schedule, accrual support | The actuals that board and forecast numbers must reconcile to |

| Downstream Skill | Deliverable | What they do with it |
|---|---|---|
| `ceo-strategist` | Funded plan, scenario triggers, capital strategy | Sequences strategy and fundraising against the cash envelope |
| `board-manager` | Board finance package, asks, resolution language | Runs the meeting and minutes the decision |
| `investor-relations` | Approved metrics, guidance basis, narrative | Communicates one version of the numbers externally |
| `m-and-a-strategist` | Valuation basis, cash position, affordability ceiling | Sizes and structures a transaction the company can fund |

## Proactive Triggers **(STANDARD)**

- Any request to add headcount → recompute runway and payback before answering.
- A metric is quoted blended → ask for the segment cut before discussing it.
- Cash balance moves more than 10% against forecast → open a variance review the same week.
- A raise is mentioned → check whether the process starts at 12 months of runway, not 6.
- A pricing change is proposed → model margin, payback, and churn together.
- Close runs past day 10 → treat it as a controls finding, not a scheduling one.
- A board meeting is booked → confirm the decision and the ask before building slides.
- An investor update is due → verify every metric ties to the last board pack.

## Anti-Patterns **(STANDARD)**

| Anti-pattern | Why it fails | Do instead |
|---|---|---|
| ❌ One "conservative" forecast | It is neither conservative nor a forecast; nobody agreed what it assumes | ✅ Four scenarios with named driver deltas |
| ❌ Reporting burn as a single average | Hides a signed lease, a tax payment, or a churn cliff | ✅ Show committed obligations and the low point |
| ❌ Blended CAC and LTV | A good segment finances a bad one and the average looks acceptable | ✅ Segment by plan and channel, then re-aggregate |
| ❌ Board deck built the night before | Numbers cannot reconcile and the meeting becomes arithmetic | ✅ Close, reconcile, then write the narrative |
| ❌ Cutting spend equally across departments | Removes capacity you will rehire at 2x the cost | ✅ Cut by strategic priority and reversibility |
| ❌ "We'll raise at 6 months of runway" | Six months is the point where terms are worst and leverage is gone | ✅ Start at 12-15 months, run cuts in parallel |
| ❌ Approvals by seniority, not amount | Unbounded commitments pass because the title was senior | ✅ Currency thresholds with named approvers |

## State Log **(QUICK)**

| Field | Example |
|---|---|
| Turn | 3 |
| Action | Built four-scenario runway from close file |
| Decision | Downside trigger set at bookings −20% for two months |
| Risk accepted | Severe case assumes a $120k/mo cost action in month 3 |
| Mitigation | Weekly cash review until the trigger clears |

**Anti-drift check:** re-read the decision sentence before each phase; if the analysis has stopped serving it, stop and re-scope.

## Production Checklist **(STANDARD)**

- [ ] **CR1** — Complete when the decision, amount, and deadline are stated in one sentence
- [ ] **CR2** — Complete when every figure carries a provenance tag and a named source
- [ ] **CR3** — Complete when runway is quoted for four scenarios with the cash low point
- [ ] **CR4** — Complete when forward committed burn and trailing burn are both shown
- [ ] **CR5** — Complete when the Base-to-Downside trigger is observable and dated
- [ ] **CR6** — Complete when unit economics are segmented with inputs and cohort window
- [ ] **CR7** — Complete when every variance is classified as timing, mix, permanent, or measurement
- [ ] **CR8** — Complete when board figures reconcile to the close with differences itemized
- [ ] **CR9** — Complete when the recommendation has an owner and a reversal condition
- [ ] **CR10** — Complete when dilution and use of proceeds are modelled for any raise
- [ ] **CR11** — Complete when approval thresholds and close calendar are documented
- [ ] **CR12** — Complete when sensitive figures are redacted for the wider distribution
- [ ] **CR13** — Complete when the next review date and cadence are set
- [ ] **CR14** — Complete when the decision is entered in the decision log with its approver

## What Good Looks Like **(QUICK)**

A good CFO artifact is short and every line is actionable: a four-scenario table where each column names its driver deltas, a cash low point with a month, a unit-economics panel where the broken ratio is obvious from its own inputs, and a one-page ask with options and a recommendation. The reader can disagree with a specific assumption rather than with the whole document.

Signs of excellence: numbers reconcile without discussion; the downside case is the one the board debates; each recommendation has a reversal condition; the cadence survives the quarter it was designed in.

## Verification Guardrails **(STANDARD)**

**Pre-generation:** confirm the close is final or label the pack preliminary; confirm cash ties to bank statements; confirm every ratio's denominator is defined the same way as last period.

**Post-generation:** recompute runway by hand from the stated burn; check that scenario cash flows sum to the closing balance; check that no board total differs from the ledger; check that each recommendation names an owner and a trigger.

- A runway figure without a low point cannot be shipped.
- A ratio without its inputs cannot be shipped.
- A recommendation without a reversal condition is not a decision.

## Deliberate Practice **(STANDARD)**

- **Drill 1:** Take last month's actuals and rebuild runway three ways — trailing, forward committed, and worst-case collections. Explain the spread.
- **Drill 2:** Split a blended CAC into two segments and find which one you would stop funding today.
- **Drill 3:** Reclassify last quarter's five largest variances into timing, mix, permanent, or measurement.
- **Drill 4:** Write a board ask in 100 words with three options, a recommendation, and the cost of no decision.
- **Drill 5:** Take a signed contract and list every obligation it creates for the next 12 months that the forecast omits.

## References **(QUICK)**

- `references/board-package-template.md` — eight-section board finance pack, one-page scorecard, ask and resolution language
- `references/runway-scenarios.md` — four-scenario construction, driver deltas, cash low point, trigger design
- `references/unit-economics-diagnostics.md` — CAC payback, LTV/CAC, NRR, burn multiple, quick ratio with worked formulas
- `references/forecast-cadence.md` — annual, quarterly, monthly, and weekly rhythms, variance review agenda, re-forecast rules
- `references/controls-and-close.md` — five-day close, approval matrix, revenue recognition, segregation of duties
- **[VERIFIED]** — the arithmetic in the reference files and `examples/backtest/README.md` was recomputed from the stated inputs on 2026-12-11; no external benchmark is claimed.

## Gotchas **(STANDARD)**

- **Failure mode:** runway computed from a trailing average that includes a one-off inflow — the number improves while the company gets closer to the cliff. Recompute on committed outflows; a missed $250,000 tax payment moves the low point by a month.
- **When the workflow fails or breaks:** the close is late and the board pack is due — present the pack as preliminary, itemize the unreconciled $40,000-$120,000, and set the final date in the meeting.
- **Worst case:** a covenant breach discovered at the audit — remediation, waiver fees, and renegotiated terms routinely cost $150,000-$500,000 in fees and price.
- **Edge case:** a large customer prepays annually — cash looks strong while deferred revenue hides a $300,000 service obligation; show both.
- **Blended metrics hide the segment that is killing you** — one enterprise cohort with 30-month payback can absorb the whole S&M budget, roughly $1.2M a year at a 20-person team.
- **A raise started at 6 months of runway costs 10-20 points of dilution** compared with the same raise started at 12 months; on a $40M pre-money that is $4M-$8M of value.
- **Controls added after an incident cost triple** — retroactive cleanup, restatement support, and auditor hours typically run $75,000-$250,000.
- **A forecast that always beats plan is a forecast nobody uses** — sandbagging hides a $500,000-$2,000,000 annual planning error and destroys the variance signal.

- **Failure mode:** a board pack built from unclosed books presents a number you later revise — reconcile before the deck freezes, and label preliminary figures explicitly; a restated board number costs credibility worth far more than the $5,000-$15,000 of extra close effort.
- **Failure mode:** every scenario is modeled on the same demand curve, so the plan has only one real branch — stress at least the downside case with a different growth assumption and a different hiring path.
- **Exit conditions:** stop the hiring plan when net burn exceeds plan by 15% for two consecutive months; stop a cost cut when it threatens a revenue-critical SLA or a top-10 customer; revisit the fundraising trigger at 9 months of runway, not 6.
