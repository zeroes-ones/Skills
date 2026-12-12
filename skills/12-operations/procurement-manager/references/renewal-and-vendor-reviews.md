# Renewal and Vendor Reviews

A renewal is a procurement event with a deadline. Treat it as accounts payable and you pay list price for usage you no longer need.

## 1. Renewal register (one row per contract, owned by a named person)

| Field | Example | Why it matters |
|---|---|---|
| Vendor and product | Acme Analytics, Enterprise tier | Identity for the review |
| Contract end date | 2027-03-31 | Anchor for every other date |
| Notice window | 60 days before end (2027-01-30) | The only hard deadline |
| Auto-renew term | 12 months | Cost of missing the window |
| Annual value | $48,000 | Approval threshold and review depth |
| Uplift clause | CPI+3%, capped 8% | Predicts the invoice |
| Seats / units purchased | 120 seats | Right-sizing baseline |
| Seats / units used (90-day peak) | 78 seats | The shelfware number |
| Owner | Named person, not a team | Accountability |
| Review date | 120 days before end | When work starts |
| Exit cost | $0, 30-day export | Whether re-competing is realistic |
| Data class | PII, financial | Security review cadence |

## 2. Timeline

| Days before end | Action | Output |
|---|---|---|
| 150 | Pull usage data, invoice history, support tickets | Fact base |
| 120 | Kick-off: right-size, consolidate, or re-compete | Decision on route |
| 90 | Market check: one competing quote or benchmark | Reference price |
| 75 | Negotiation plan: BATNA, target, walk-away | Written plan |
| 60 | Notice deadline; send notice if exit is possible | Written notice |
| 45 | Negotiate with incumbent using the reference price | Term sheet |
| 30 | Legal review, approval, signature | Signed contract |
| 0 | Renewal effective; new register entry | Calendar updated |

## 3. Auto-renew traps

- **The window, not the end date** — a 12-month auto-renew with a 90-day notice window means the real decision date is nine months before the date on the invoice.
- **Evergreen clauses with price escalation** — renewal at the vendor's then-current list price; check whether "then-current" is capped.
- **Notice by certified mail only** — an email notice is invalid; read the notice method clause before relying on it.
- **Bundled renewals** — the auto-renew covers a product bundle, one component of which you stopped using; cancelling the component is often not possible mid-term.
- **True-up clauses** — usage above the tier is billed retroactively at renewal; check peak, not average.
- **Multi-year with annual uplift** — the uplift is applied on each anniversary, so year three is the expensive one.
- **"Non-cancellable"** — no termination for convenience, no refund on prepaid fees. Price the optionality accordingly.

## 4. Right-sizing worksheet

| Question | Data source | Decision |
|---|---|---|
| How many seats were active in the last 90 days? | SSO / product admin export | Drop below peak, keep a 10% buffer |
| Which modules were used at all? | Product analytics | Remove unused modules; check tier rules |
| What is the API / record volume vs the tier limit? | Vendor usage report | Move down a tier only if peak fits |
| What did support actually cost vs the tier price? | Invoice + ticket log | Downgrade support if P1s are rare |
| What would a 20% seat reduction save over the term? | Price schedule | Use as the opening ask |

## 5. Consolidation test

Ask these before renewing a second tool in the same category:

1. Do the two products serve different jobs, or different teams doing the same job?
2. What is the migration cost in internal hours, and does it amortise inside 12 months?
3. Does the surviving vendor price the added seats below the combined current cost?
4. Is the displaced vendor's data exportable in a usable format?
5. What capability is lost, and who depends on it?

If migration cost divided by annual saving exceeds 18 months, consolidation is a strategy, not a saving.

## 6. Quarterly business review (QBR) agenda, 45 minutes

1. Usage and adoption against the contracted units (5 min).
2. SLA performance and open tickets, with credit position (10 min).
3. Roadmap items you depend on, and their dates (10 min).
4. Open issues, escalations and owners (10 min).
5. Commercial: upcoming dates, uplift, renewal position (5 min).
6. Actions with owners and dates (5 min).

## 7. Vendor scorecard (score quarterly, 1-5)

| Dimension | Evidence | Weight |
|---|---|---|
| Reliability | Uptime vs SLA, incident count | 25% |
| Support quality | Response and resolution vs targets | 20% |
| Delivery | Milestones met, change requests | 15% |
| Commercial behaviour | Uplift within cap, negotiation conduct | 15% |
| Security posture | Open findings, evidence currency | 15% |
| Roadmap alignment | Shipped items you depend on | 10% |

A score below 3 for two consecutive quarters triggers a re-compete review, not a conversation.

## 8. Exit plan (one page per critical vendor)

- Data: what is exported, in what format, by when, at what cost.
- Dependency: which internal systems and teams rely on the vendor.
- Alternative: the named alternative and the effort to switch, in weeks.
- Trigger: the conditions that start the exit (price, breach, roadmap abandonment, acquisition).
- Owner and review date.

Test the export annually. An untested exit plan is a document, not a capability.
