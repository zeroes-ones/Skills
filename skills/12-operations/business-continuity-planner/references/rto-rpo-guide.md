# RTO / RPO Guide — Derivation, Tiers, and the Dependency Chain

## 1. Definitions That Survive an Audit

| Term | Definition | Owner |
|---|---|---|
| MTPD | Maximum tolerable period of disruption — the business's pain threshold | Business owner |
| RTO | Recovery time objective — the committed time to restore the process after invocation | Service owner |
| RPO | Recovery point objective — the maximum data loss measured in time | Data owner |
| WRT | Work recovery time — time after restore to reconcile data and clear backlog | Process owner |
| MBCO | Minimum business continuity objective — the reduced service level acceptable during disruption | Executive sponsor |

Two relationships matter more than the individual numbers:
- **RTO + WRT ≤ MTPD.** If reconciliation is not in the budget, the target is missed even when the restore succeeds.
- **RTO is a promise with margin.** Setting RTO equal to MTPD leaves zero tolerance for a bad day, a wrong runbook, or a vendor delay.

## 2. Tier Model

| Tier | Definition | Typical RTO | Typical RPO | Strategy class |
|---|---|---|---|---|
| 0 | Obligation or safety; failure is not an option at any duration | 15-60 min | Seconds to 5 min | Active-active, synchronous replication |
| 1 | Revenue-critical; impact compounds hourly | 1-4 h | ≤ 15 min | Hot/warm standby, tested failover |
| 2 | Business-critical; impact is significant but tolerable for a day | 8-24 h | 1-24 h | Warm standby or fast restore |
| 3 | Deferrable; workaround or delay acceptable | 72 h - 1 week | 24 h | Backup/restore, manual workaround |

Tier is a business decision; RTO is an engineering commitment made to satisfy it. Never invert the order.

## 3. Derivation Worksheet

For each process:

1. Record MTPD and the decision-maker who stated it.
2. Set provisional RTO = MTPD × 0.5 (tighter for tier 0, where margin comes from redundancy rather than time).
3. Set RPO from the cost of rebuilding lost data: if re-entry costs more than the data is worth, RPO can be longer.
4. Walk the dependency chain (section 4). Record the slowest link.
5. Set final RTO = max(provisional RTO, chain floor) and, if that exceeds MTPD, escalate as a risk decision.
6. Record measured recovery time from the last exercise beside the target — the gap is the remediation backlog.

## 4. Dependency Chain Test

A target is only real when every upstream link can meet it.

```
Process RTO (2h)
├── Application tier           → measured restore 45 min      OK
├── Primary database           → PITR restore 90 min          OK
├── Identity provider          → vendor RTO 8h                BREACH
├── DNS / edge                → 15 min (documented)           OK
├── Secrets / key management   → break-glass path 30 min       OK
├── Network / VPN              → 1h                            OK
└── People (2 approvers)       → both in one region, no deputy BREACH
```

Two breaches mean the process target is fiction until either the dependency improves or a workaround (local break-glass auth, pre-authorised approver, static credentials in a sealed process) is written, tested and owned.

## 5. Targets Versus SLAs

- A **vendor SLA** is a credit mechanism, not a recovery capability; credits rarely cover your loss.
- A **contractual RTO** negotiated into the agreement is a commitment you can plan against; request the vendor's last exercise summary as evidence.
- An **internal SLO** measures steady-state service; it says nothing about recovery from region loss.
- Never inherit a vendor's number as your target. Use it as the chain constraint in section 4.

## 6. Validation Checklist

- [ ] Every tier-0/1 process has MTPD, RTO, RPO and WRT recorded
- [ ] Each number has a named decision-maker and a date
- [ ] The dependency chain was walked within the last 12 months
- [ ] Measured recovery time exists for each tier-0/1 process
- [ ] Any target above MTPD has a signed risk acceptance
- [ ] RTO + WRT is compared against MTPD, not RTO alone
