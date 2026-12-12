# Business Impact Analysis — Template and Scoring Method

The BIA exists to answer one question per process: **how much does it hurt, and when does it stop being tolerable?** Everything downstream (tiers, RTO, RPO, spend) is a consequence of this table. Do not start a BIA from a template someone else filled in.

## 1. Process Inventory Columns

| Column | Definition | Quality bar |
|---|---|---|
| Process ID | Stable ID (P-001) | Never reused after retirement |
| Process name | Verb phrase: "Capture card payments", "Run monthly payroll" | Understandable to a non-specialist |
| Business owner | Named person accountable for the process | A role title alone is insufficient |
| Output | What the process produces for whom | Customer, regulator, internal |
| Systems | Systems and data stores required | Includes identity, DNS, network |
| People | Roles required, headcount, single points of expertise | Flag every "only X knows" |
| Suppliers | Third parties the process depends on | Include cloud, SaaS, logistics |
| Peak window | When the process must run (month-end, market open) | Drives timing of disruptions |
| Regulatory hook | Clause or contract that constrains downtime | Cite the clause |
| Tier | 0-3 (see `rto-rpo-guide.md`) | Assigned after scoring, not before |

## 2. Impact-at-Duration Scoring

Score each dimension at each elapsed time. Use money or counts, not 1-5 scales — auditors and executives reject ordinal scores because they cannot be defended or aggregated.

| Dimension | Unit | 1 hour | 4 hours | 24 hours | 72 hours | 1 week |
|---|---|---|---|---|---|---|
| Financial | Direct loss / day, SLA credits, overtime | | | | | |
| Operational | Units or orders not processed; backlog growth | | | | | |
| Regulatory | Reportable breach, filing deadline, notification duty | | | | | |
| Customer | Churn risk, contracted penalties, support volume | | | | | |
| Safety | Injury, clinical risk, environmental harm | | | | | |

Rules:
- Record the **basis** of each number (`[VERIFIED]` finance figure, `[ESTIMATED]` model with assumption, `[COMMON-PRACTICE]` benchmark). Unlabeled numbers get challenged and then discounted.
- Backlog is not free recovery: 24 hours of lost throughput usually takes 2-5 days to clear at normal capacity. Score the clearance cost, not just the outage.
- Safety and regulatory dimensions are pass/fail. Any "yes" overrides a low financial score.

## 3. Deriving MTPD

MTPD (maximum tolerable period of disruption) is the elapsed time at which impact becomes unacceptable to the business — not the time at which it becomes technically hard. Read it off the impact table where the curve crosses the stated appetite.

1. Plot the accumulated impact per process against elapsed hours.
2. Ask the business owner: "At which point would you escalate to the board / breach a contract / lose the customer?"
3. Record the answer with its justification and the decision-maker's name.
4. Set RTO = MTPD × 0.5 by default (50% margin) and RPO from the process's data-rebuild cost.

If a process has no clear MTPD, the process is not yet understood well enough to plan for. Say so rather than assigning 24 hours by default.

## 4. Worked Example — B2B SaaS (illustrative)

| Process | 4h impact | 24h impact | MTPD | Tier |
|---|---|---|---|---|
| Card payment capture | $40k failed transactions, support spike | $250k + SLA credits | 4h | 0 |
| Customer SSO login | All users locked out | Churn risk on enterprise accounts | 4h | 0 |
| Invoice generation | Delay only | Month-end close slips | 72h | 2 |
| Marketing site | None | Pipeline impact next quarter | 1 week | 3 |

The tier-0 processes are the two whose impact is immediate and contractual; invoice generation is expensive but patient; the marketing site is a reputational issue with a week of tolerance.

## 5. Common BIA Defects

- **Everything is critical.** If more than ~20% of processes are tier 0-1, the ranking failed; force a distribution.
- **Scores without a method.** "Criticality: High" cannot be audited or defended.
- **Owner by committee.** "IT" is not an owner; a named person is.
- **Dependencies skipped.** A BIA that lists applications but not identity, network and people produces targets the chain cannot meet.
- **No review date.** A BIA older than 12 months or pre-dating a major change is a historical document, not a plan input.
