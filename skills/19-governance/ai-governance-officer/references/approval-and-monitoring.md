# Approval Gates, Monitoring, and Incident Reporting

A gate is a decision with evidence attached. Monitoring is how the gate stays true after launch.
Incident reporting is how the organization proves it noticed. All three share one property: they are
worthless if reconstructed later.

## Gate design — four points, not one

| Gate | When | Question | Minimum evidence | Who decides |
|---|---|---|---|---|
| G0 Intake | Before build or procurement | Is this in scope, and what tier? | Purpose, users, data, jurisdiction, tier with citation | AI governance |
| G1 Design | Before build commit | Can it be built to the tier's obligations? | Risk assessment, oversight design, data plan, eval plan | Governance + product + security |
| G2 Pre-deploy | Before real users | Is the evidence sufficient and the monitoring live? | Card, eval and bias results, monitoring plan, rollback plan | Governance + accountable exec |
| G3 Post-deploy | On change, incident, or review date | Is it still fit, and did anything drift? | Monitoring window, override metrics, incident log, change record | Governance + owner |

Rules that make gates real:

- A gate has a named **approver**, not a committee signature block.
- The record lists **the artefacts the approver saw**, by identifier and version.
- Conditions are written as **dated obligations** ("bias test on subgroup X by 2026-01-15"), not
  adjectives.
- Rejection and refusal are recorded with the same rigour as approval.
- A material change (model version, data source, purpose, population) re-enters at G1 or G2.

## Approval record — schema

```
decision_id:        GOV-2026-0042
system_id:          S-014
gate:               G2
date:               2026-02-03
approver:           name + role (accountable executive where tier is high-risk)
evidence_seen:      [system-card v1.0, eval-report 2026-01-28, bias-test 2026-01-30,
                     oversight-design v1.2, monitoring-plan v1.0]
conditions:         [adverse-impact review at 90 days, manual sample 10% until then]
residual_risk:      accepted by CHRO, review 2026-05-03
rollback_plan:      flag OFF restores manual shortlist; tested 2026-01-29
next_review:        2026-05-03
```

Store it where it cannot be edited silently (signed document, immutable ticket, or versioned repo).
A record with no edit history is a claim, not evidence.

## Monitoring plan — the five metric families

| Family | Example metrics | Threshold pattern | Why it matters |
|---|---|---|---|
| Performance | Accuracy, NDCG, F1 on a live sample | Drop > 5% relative to baseline | The model no longer does its job |
| Drift | Input PSI, embedding centroid shift, label drift | PSI > 0.2 triggers review | The world moved; the model did not |
| Fairness | Adverse-impact ratio, subgroup error delta | Ratio < 0.80 or delta > 0.05 | Harm concentrates in a group |
| Human oversight | Override rate, review latency, override agreement | Outside 8-25% band | Near-zero means rubber-stamping; very high means the model is ignored |
| Operations | Latency, error rate, cost per decision, fallback rate | Budget or SLO breach | The control may be silently off |

Every metric needs: definition, data source, cadence, owner, threshold, and the **action** at
threshold. A dashboard with no action is decoration. Review cadence should be proportional: weekly
for high-risk customer-facing, monthly for limited risk, quarterly for minimal.

## AI incident severity and reporting clocks

| Severity | Definition | Internal clock | External reporting |
|---|---|---|---|
| SEV-1 | Death or serious harm to a person, or a prohibited practice discovered | Immediate; exec + legal within 1 hour | Serious-incident report to the market-surveillance authority without delay; the Act's outer limits are measured in days (roughly 2 days for widespread infringement or serious harm, 10 days for death, 15 days as the general case) — confirm the current text with counsel |
| SEV-2 | Decision error affecting a group (adverse-impact breach), data leak, or safety control failure | 4 hours | Assess; notify customers/regulator per contract and sector rules |
| SEV-3 | Performance or drift breach without demonstrated harm | 1 business day | Internal only; log and trend |
| SEV-4 | Near miss, complaint, or anomaly under investigation | 3 business days | Internal; feed the pattern review |

Non-negotiables:

- The clock starts at **awareness**, not at confirmation. Report "under investigation" if needed.
- The incident record holds: what happened, affected population, model version, timeline, decision
  taken, notification made, and the corrective action with an owner.
- Post-incident, re-enter G3 before resuming, and update the system card's history.

## Post-market monitoring plan — minimum contents

1. Scope: which systems, which populations, which jurisdictions.
2. Data sources: product telemetry, complaint channels, override logs, vendor notices.
3. Metrics and thresholds per family, with owners.
4. Review cadence and the forum where results are examined.
5. Escalation path from threshold breach to incident and to gate re-entry.
6. Retention of monitoring evidence for the strictest applicable period.
7. Feedback loop into the risk assessment and the card.

## Signs the gate is theatre

- Approvals take under five minutes for high-risk systems.
- The same three people approve everything, including systems they do not understand.
- Conditions from previous gates are never checked at the next gate.
- No gate has ever produced a "no".
- The evidence list cites documents that were written after the approval date.
