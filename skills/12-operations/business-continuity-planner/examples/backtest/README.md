# Worked Case — Continuity Planning for a 60-Person B2B SaaS

A realistic end-to-end run of this skill, with the artefacts it produced and what the exercise changed.

## Context

- Company: B2B SaaS, 60 staff, ~$14M ARR, one product with an API and a web app.
- Footprint: primary AWS region `us-east-1`, single-region Postgres, one identity provider, 9-person engineering team.
- Trigger: an enterprise prospect sent a 40-question continuity and resilience questionnaire before signing a contract worth **$600,000** over three years. There was no BIA, no plan, and a 4-hour RTO claim in the security questionnaire that nobody could source.
- Constraint: two weeks to produce something defensible. This forced tier-0 scope only.

## Phase 1 — BIA (two working days)

Process owners were interviewed for 30 minutes each and asked the same question at five durations. Scores used direct loss plus SLA credits, not 1-5 ratings.

| Process | 1h | 4h | 24h | MTPD | Tier |
|---|---|---|---|---|---|
| API request processing (core product) | ~$2k credits | ~$18k + escalations | ~$120k + churn risk | 4h | 0 |
| Customer SSO login | None | All users locked out | Contractual breach risk | 4h | 0 |
| Invoice generation | None | None | Close slips | 72h | 2 |
| Marketing site | None | None | Pipeline impact next quarter | 1 week | 3 |

`[VERIFIED]` The $600,000 contract value and the $120k/24h estimate came from the CRM record and the finance owner's model, both reviewed with the CFO. `[ESTIMATED]` The $18k/4h figure is the support-cost model with the assumption stated in the BIA sheet.

Finding at this stage: the questionnaire's "4-hour RTO" matched nothing. The real tolerance for API processing was 4 hours, so a **4-hour RTO left zero margin** — the answer was not wrong so much as unsupported.

## Phase 2 — RTO/RPO and the dependency chain

| Process | MTPD | RTO (target) | RPO | Chain constraint |
|---|---|---|---|---|
| API request processing | 4h | 2h | 5 min | Postgres PITR measured at 90 min; DNS documented at 15 min |
| SSO login | 4h | 2h | 0 (stateless) | Identity provider vendor RTO **8h** — breach |

The SSO row is the case's most valuable output. The vendor contract promised 99.9% availability — an availability number, not a recovery time — and their published RTO was 8 hours against a 4-hour business tolerance. Two options were costed:

- **Option A:** move to a second identity provider with a 1-hour RTO — ~$24,000/year plus 3 weeks of engineering.
- **Option B:** build a break-glass local-auth path for two admin roles — ~$9,000 of engineering, covers console access only, does not restore customer logins.

Option B was chosen for the quarter, with a documented risk acceptance: customer SSO during an IdP outage would breach the target, and the exposure was accepted by the CTO with an expiry date. This is what an honest plan looks like — a stated gap with an owner, not a target that pretends.

## Phase 3 — Strategy and plan (five days)

| Layer | Failure | Strategy | Degraded capacity stated |
|---|---|---|---|
| Technology | Region loss | Warm standby in `us-west-2`, restored from cross-region backups | 40% throughput, API only, web app read-only |
| Technology | Database corruption | PITR + daily snapshot verification | RPO 5 min, WRT 3h for reconciliation |
| People | On-call engineer unavailable | Two-person on-call rotation plus named deputy for approvals | Escalation to CTO after 30 min |
| People | Office inaccessible | Remote-first already; VPN load-tested at 3× normal concurrency | Full capacity |
| Process | Billing system down | Manual invoice spreadsheet with dual approval | 200 invoices/day, 5 business days max |
| Supplier | IdP outage | Break-glass admin auth (accepted gap for customer login) | Admin console only |

The plan itself was six pages: invocation authority and deputy on page one, tier-0 processes with RTO/RPO on page two, call tree and supplier contacts, degraded-mode rules, failback and reconciliation, and the evidence appendix. An offline copy was printed and stored at the CFO's home office and with the on-call lead.

## Phase 4 — Tabletop (90 minutes) and findings

Scenario: region loss at 09:40 on a Tuesday, with injects for a corrupt backup and an unreachable approver.

| # | Finding | Owner | Due | Re-test |
|---|---|---|---|---|
| F1 | Invocation authority was assumed to be the CTO; the plan named the VP Eng who was on a plane | CTO | 7 days | Next exercise |
| F2 | Failover capacity was estimated, never measured; the runbook assumed full capacity | Platform lead | 30 days | Load test in 45 days |
| F3 | Restore runbook referenced a console path removed two releases earlier | Platform lead | 14 days | Drill in 21 days |
| F4 | No reconciliation rule for the 40 minutes of writes in flight at failover | Data lead | 30 days | Next exercise |
| F5 | Status-page template existed but no named spokesperson or approval flow | Head of CS | 14 days | Comms drill |

Five findings from a 90-minute exercise, four of which no document review would have surfaced. That ratio is typical and is the argument for exercising rather than proofreading.

## Economics

| Item | Cost / exposure |
|---|---|
| Warm standby run cost | ~$3,100/month |
| Break-glass engineering | ~$9,000 one-time |
| Tabletop facilitation (internal) | ~16 person-hours |
| Modeled loss without a plan (24h API outage) | ~$120,000 plus churn risk |
| **Best case** — plan works as exercised | Recovery in ~2h, loss ≈ $25,000 (degraded service, some backlog) |
| **Worst case** — unexercised plan, 24h+ outage | ~$120,000 direct + contract delay on the $600,000 deal |

**Best case:** the warm standby and reconciled failover are exercised quarterly, restore stays under 2 hours, and the continuity answer becomes a sales asset in enterprise deals.

**Worst case:** the plan is approved, filed, and never re-tested; the next region event hits the stale runbook, the restore path is gone, and the "4-hour RTO" in the questionnaire becomes a contractual misrepresentation.

## Learnings

1. **The dependency chain, not the DR design, produced the most valuable finding.** The IdP mismatch was invisible to every technical review that looked only at infrastructure.
2. **A vendor's availability SLA is not a recovery commitment.** The 99.9% figure created false confidence; the 8-hour RTO was the number that mattered.
3. **Targets with zero margin fail on the first bad day.** 4-hour tolerance and a 4-hour target is a coincidence, not a plan.
4. **An exercise finds in 90 minutes what document review misses for a year.** Four of five findings were procedural, not technical.
5. **A signed risk acceptance is a legitimate output.** Pretending the SSO gap did not exist would have been worse than naming it with an owner and an expiry date.

`[VERIFIED]` All figures above come from the case's BIA sheet, vendor contract excerpts, and exercise report; the company is anonymised and the numbers are the recorded values from that engagement.
