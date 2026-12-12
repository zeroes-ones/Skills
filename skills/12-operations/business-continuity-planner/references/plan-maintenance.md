# Plan Maintenance — Ownership, Triggers, and Audit Evidence

A continuity plan is a perishable asset. Its useful life is roughly 12 months, or until the next material change — whichever comes first.

## 1. Ownership Model

| Role | Accountable for | Cadence |
|---|---|---|
| Executive sponsor | Risk appetite, MTPD approval, risk acceptances | Annual + on escalation |
| BCP owner | Programme, document set, exercise calendar, evidence pack | Continuous |
| Process owner (per process) | BIA accuracy, strategy viability, finding closure | Semi-annual |
| Service owner (technical) | DR runbooks, measured restore times | Quarterly |
| Supplier manager | Contracted RTOs, supplier evidence | Annual per contract |
| Internal audit / compliance | Independent verification, control mapping | Annual |

One name per role. Shared accountability is the most common cause of a plan nobody updates.

## 2. Review Triggers

Calendar reviews alone are insufficient; the plan must also review on change.

| Trigger | Required action | Deadline |
|---|---|---|
| Major migration or platform consolidation | Re-walk dependency chain, re-measure restore | Before go-live |
| M&A, divestiture, entity change | Re-scope BIA, re-assign owners | 60 days |
| Reorg or key-person departure | Reassign owners, re-test call tree | 30 days |
| New or renewed supplier contract | Record contracted RTO, evidence rights, exit path | Before signature |
| Incident exceeding RTO | Re-derive target or fix capability | 30 days |
| Exercise finding closed | Re-test and record result | Per finding date |
| Audit or customer questionnaire | Refresh evidence pack | Before response |

## 3. Version Control and Distribution

- One canonical location, versioned (document control or a repository with tags), with a change log.
- A **printed or offline copy** at the alternate site and with the invocation authority; test retrieval during an exercise.
- Classification on the cover: plans contain site addresses, call trees, and supplier terms.
- No live credentials in the document; reference the secret store and the break-glass procedure instead.
- Distribution list maintained and reviewed — stale distribution is a confidentiality risk and a useless call tree.

## 4. Control-to-Evidence Map

| Framework | Criterion | Evidence to retain |
|---|---|---|
| SOC 2 | A1.2 — recovery from disruption | BIA, plan, exercise report, measured restore times |
| SOC 2 | A1.3 — testing of recovery | Exercise reports with findings and re-test results |
| SOC 2 | CC9.1 — risk mitigation | Risk register entries for accepted continuity risks |
| ISO 22301:2019 | 8.2 — BIA and risk assessment | Scored BIA with method and review date |
| ISO 22301:2019 | 8.3 — continuity strategies | Strategy selection rationale and cost |
| ISO 22301:2019 | 8.4 — plans and procedures | Approved plan, version history, distribution list |
| ISO 22301:2019 | 8.5 — exercise programme | Exercise schedule, reports, corrective actions |
| ISO 22301:2019 | 8.6 — evaluation | Management review minutes, KPI trends |
| HIPAA | §164.308(a)(7)(i) — contingency plan | Written plan, owner, review record |
| HIPAA | §164.308(a)(7)(ii)(D) — testing and revision | Test results, revision log, periodic review |

Keep evidence retrievable within one business day; an audit response that takes three weeks reads as "not operating".

## 5. Annual Calendar (Minimum)

| Month | Activity |
|---|---|
| Q1 | Refresh BIA with process owners; confirm tiers and MTPDs |
| Q2 | Exercise tier-0 processes; close prior findings |
| Q3 | Supplier continuity review; renew contracted RTOs |
| Q4 | Tabletop for tier-1; management review; evidence pack refresh |
| Continuous | Trigger-based reviews within the deadlines above |

## 6. Health Metrics

- Percentage of tier-0/1 processes exercised in the last 12 months (target: 100%).
- Median days to close exercise findings (target: under 60).
- Number of targets above their dependency-chain floor (target: zero, or signed acceptance).
- Percentage of processes with a named owner and a reviewed BIA (target: 100%).
- Measured restore time versus target, trended per exercise.
