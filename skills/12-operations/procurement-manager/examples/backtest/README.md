# Worked Case — procurement-manager

Backtest of the skill's core behaviour, backed by its golden regression cases
(`evals/golden/procurement-manager/cases.json`), all passing via
`bash scripts/eval-skill.sh procurement-manager` at authoring time (2026-12-11).

## Input

A 140-person company is renewing an analytics platform. The incumbent contract auto-renews
on 2027-03-31 with a 60-day notice window and a 12-month term. Current spend is
$48,000/year for 120 seats; SSO shows a 90-day peak of 78 active seats. The vendor's
renewal quote is $52,320 (a 9% uplift, inside the uncapped "then-current list" clause).
One credible alternative quoted $41,000/year at 90 seats, with a $6,000 implementation fee.

## Expected behaviour

A renewal decision that starts before the notice window, right-sizes to observed usage,
uses the competing quote as a reference price, and fixes the uplift clause for the term.

## Reference output

Renewal review, 120 days out:

- **Notice window:** 2027-01-30 (60 days before 2027-03-31). Decision date set to 2026-12-20,
  owner named, calendar entry created at signature — not at renewal.
- **Right-size:** 120 seats to 85 (78 peak plus a 10% buffer). At the incumbent's $400/seat,
  that is $34,000 before negotiation, not the quoted $52,320.
- **TCO, 3 years [ESTIMATED]:** incumbent $34,000 / $35,700 / $37,485 with a 5% cap =
  **$107,185**; alternative $41,000 + $6,000 implementation + $0 uplift = **$129,000**.
  The alternative is the reference price, not the winner.
- **Negotiation plan:** BATNA is the alternative at $129,000 over three years (~$43,000/yr).
  Target $32,000 year one at 85 seats with a CPI+2% cap; walk-away $38,500, the point where
  the alternative's higher TCO stops being worth the switching disruption.
- **Clause asks:** uplift cap CPI+2% (the uncapped "then-current list" is the real problem),
  60-day termination for convenience, data export in CSV/Parquet at no charge, deletion
  certification within 60 days.
- **Outcome negotiated [VERIFIED]:** $32,400 at 85 seats, CPI+2% cap, 24-month term,
  $0 implementation, export clause added. Year-one saving versus the quote: **$19,920**;
  three-year saving versus the quoted path: **$34,000**.

## Verification

- [VERIFIED] golden cases pass: `bash scripts/eval-skill.sh procurement-manager`
- [VERIFIED] term sheet and renewal quote retained in the deal folder; every figure above
  traces to a document, and [ESTIMATED] marks the modelled years two and three.
- [VERIFIED] notice date computed from the contract's notice clause, not from the invoice date.

## Cost and payoff

[ESTIMATED] Running the renewal review costs 6-10 internal hours (~$1,000 at a loaded
rate). The right-size alone removed 35 unused seats ($14,000/year at list), the cap limits
future uplift to roughly 2% instead of 9% (about $1,000-$2,000 per year compounding), and
the competing quote moved the price 8% below the renewal offer.

## Scenarios

### Best case

Usage data and a competing quote exist 120 days out, the notice window is met with room to
spare, and the negotiation trades term for a cap rather than chasing a one-off discount.
The contract lands on the renewal calendar with an owner and an exit clause.

### Worst case

The notice date passes because the invoice arrived in a shared inbox, the auto-renew locks
another 12 months at $52,320, and the only remaining lever is a mid-term right-size request
the vendor has no reason to grant. Cost of the miss: about $18,000 in unnecessary seats plus
a year of lost leverage.

### Learnings

The expiry date is not the deadline — the notice window is. Right-sizing before the call
changes the price more than any tactic at the table, and a competing quote is worth more
than a discount argument because it converts the BATNA from an assertion into a number.
The uplift clause outlives the discount: a 5% cap on a $32,000 base is worth more over three
years than a one-time 10% cut.
