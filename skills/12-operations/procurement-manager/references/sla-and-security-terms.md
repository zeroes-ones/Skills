# SLA and Security Terms

Two clauses decide whether a vendor contract protects you: the service-credit regime (does the SLA cost the vendor anything?) and the data terms (can you leave, and can they lose your data?). Everything else is preference.

## 1. SLA anatomy

| Element | What to check | Red flag |
|---|---|---|
| Uptime definition | Which endpoints, which measurement source | "Core services" undefined, vendor-reported only |
| Measurement window | Monthly, rolling, per-region | Annual average hides monthly outages |
| Exclusions | Maintenance, force majeure, customer-caused | Scheduled maintenance uncapped |
| Support hours and severity | 24×7 vs business hours, P1 definition | P1 defined as "total outage for all customers" |
| Response vs resolution | Time to acknowledge vs time to fix | Targets only on response |
| Credit formula | % of monthly fee per unit of downtime | Credit is a fixed $500 voucher |
| Credit cap | 10%, 25%, 100% of monthly fee | "Sole and exclusive remedy" with 10% cap |
| Claim process | Automatic vs customer must file within N days | 7-day claim window nobody tracks |
| Termination trigger | Repeated misses allow exit | No exit right regardless of performance |

## 2. Uptime to downtime arithmetic

| Promised uptime | Allowed downtime per month | Per year |
|---|---|---|
| 99.0% | 7h 18m | 3.65 days |
| 99.5% | 3h 39m | 1.83 days |
| 99.9% | 43m 50s | 8h 46m |
| 99.95% | 21m 55s | 4h 23m |
| 99.99% | 4m 23s | 52m 36s |

A "99.9%" promise is more than eight hours a year. On a business-critical system, 99.9% is a business-hours outage budget, not a reliability statement.

## 3. Expected credit value (do this before signing)

Formula: `expected annual credit = monthly fee × credit % per unit outage × expected outage units × 12`, then cap it.

| Scenario | Monthly fee | Credit rate | Outage | Credit before cap | Cap 10% | Cap 25% |
|---|---|---|---|---|---|---|
| One 4-hour outage | $10,000 | 10% per 4h | 4h | $1,000 | $1,000 | $1,000 |
| Three 4-hour outages | $10,000 | 10% per 4h | 12h | $3,000 | $1,000 | $2,500 |
| Full-day outage | $10,000 | 10% per 4h | 24h | $6,000 | $1,000 | $2,500 |

If the credit is capped at 10% and capped again at "sole remedy", the vendor's maximum exposure to a month-long outage is one month's fee. Compare that to your own revenue exposure before accepting it.

## 4. Support severity table to require

| Severity | Definition | Response | Workaround | Update cadence |
|---|---|---|---|---|
| P1 | Production down or data loss for any customer | 30 min, 24×7 | 4 hours | Every 2 hours |
| P2 | Major function degraded, no workaround | 2 hours, business hours | 1 business day | Daily |
| P3 | Minor function impaired, workaround exists | 1 business day | 5 business days | Weekly |
| P4 | Question or cosmetic | 2 business days | Next release | On request |

## 5. Security and data-protection checklist

- [ ] SOC 2 Type II report, current period, no qualified opinion, scope covers the service you are buying.
- [ ] Pen-test summary from the last 12 months, with remediation status for critical findings.
- [ ] DPA signed, with processing purposes, retention periods and sub-processor list.
- [ ] Breach notification window stated (72 hours is the GDPR floor, not a target).
- [ ] Data residency and cross-border transfer mechanism stated.
- [ ] Encryption at rest and in transit, with key management described.
- [ ] Access controls: SSO, MFA, role model, audit log retention and export.
- [ ] Sub-processor change notice period and objection right.
- [ ] Deletion and return: export format, timeline, deletion certification.
- [ ] Insurance: cyber liability coverage and certificate on request.
- [ ] Security contact and escalation path for incidents.

## 6. Liability, IP and continuity

- Liability cap: 12 months of fees is the common floor; insist on carve-outs for data breach, IP infringement and wilful misconduct.
- Indemnity: vendor defends IP claims; you defend your own data and content.
- IP: your data and configurations remain yours; confirm no licence over your data beyond service delivery.
- Escrow: source-code escrow for on-prem or single-vendor critical systems, with release triggers (insolvency, end of support).
- Assignment: termination right if the vendor is acquired by a competitor or ceases the product line.
- Continuity: transition assistance period (typically 90-180 days) at published rates, not "to be agreed".

## 7. Review sequence

1. Commercial owner marks the must-have terms from sections 1-6.
2. `legal-advisor` reviews the redlines against the must-have list.
3. Security reviewer validates the evidence; do not accept a vendor's own summary.
4. Any term you concede is recorded with a reason and an owner, and revisited at renewal.
