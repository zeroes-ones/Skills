# Continuity Strategies — Catalogue by Layer

A strategy is a defined response to a defined failure, with an owner, a cost, a capacity, and a limit. "We would improvise" is not a strategy; it is an unowned decision made under pressure.

## 1. Strategy Catalogue

| Layer | Strategy | Delivers | Typical cost | Lead time | Limit to state |
|---|---|---|---|---|---|
| Technology | Active-active multi-region | Near-zero RTO, seconds RPO | Highest (2× run cost) | Months | Data consistency, split-brain risk |
| Technology | Warm standby (scaled-down replica) | RTO 1-4h at reduced capacity | 30-60% of primary | Weeks | Capacity ceiling, failover testing |
| Technology | Backup and restore | RTO 8-72h, RPO hours | Low | Days | Restore time usually unmeasured |
| Technology | Degraded mode (read-only, queue-only) | Keeps core promise alive | Low-medium | Weeks | What is not served, and for how long |
| People | Cross-training and named deputies | Removes single-expert risk | Training time | Weeks | Depth (2 people ≠ resilience at scale) |
| People | Contractor bench / mutual aid | Surge capacity | Retainer | Days-weeks | Onboarding time, access provisioning |
| People | Remote-work capability tested at load | Site-loss tolerance | Low | Days | Licensing limits, VPN capacity |
| Process | Documented manual workaround | Keeps process alive without systems | Low-medium | Days | Volume ceiling, error rate, control gaps |
| Process | Pre-authorised deferral + backlog plan | Buys time honestly | Low | Days | Regulatory limits, customer tolerance |
| Facility | Alternate site (pre-contracted) | Continued operations | Medium-high | Weeks-months | Seats, network, equipment |
| Supplier | Secondary source qualified | Removes sole-source risk | Medium | Weeks-months | Volume split, quality variance |
| Supplier | Contractual RTO + evidence rights | Makes vendor risk manageable | Contract effort | Days | Enforcement effort, credits ≠ loss |

## 2. Selection Rules

1. **Match the strategy to the failed layer, not to the technology you like.** A perfect failover does not help when the failure is staffing.
2. **Cost the strategy against the loss it prevents.** If a $40k/year warm standby prevents a $500k event with 20% annual likelihood, the expected value is favourable; write the arithmetic down.
3. **Prefer reversible strategies.** A strategy you can test and unwind cheaply gets tested; an irreversible one gets avoided.
4. **State degraded capacity in numbers.** "40% throughput, tier-1 customers only, queue everything else" is operable; "reduced capacity" is not.
5. **Pair every technology strategy with a people strategy.** Failover still needs someone awake, authorised, and able to verify.

## 3. Degraded-Mode Statement Template

> During invocation of **[strategy]**, **[process]** operates at **[X% capacity / Y transactions per hour]** for up to **[duration]**. Served first: **[priority order]**. Deferred: **[list, with the rule for notifying those customers]**. Decision owner for triage: **[name/role]**.

If this statement cannot be filled in, the strategy is not designed yet.

## 4. Manual Workaround Discipline

Manual workarounds are the cheapest continuity strategy and the most likely to fail in practice, because they are exercised by a handful of people and then assumed to scale.

- Name the owner and the trained pool (minimum two people, ideally four).
- Publish the capacity ceiling: orders per day, invoices per hour, tickets per agent.
- State the control compromises (dual approval, logging, reconciliation) so audit can assess them.
- Rehearse at realistic volume, not with three sample records.
- Set an expiry: after N days, the workaround's error and fraud exposure usually exceeds the outage cost.

## 5. Supplier Continuity

Tier suppliers by substitutability, not spend:

| Tier | Test | Required control |
|---|---|---|
| S1 | No substitute within the MTPD | Contracted RTO, annual evidence, tested workaround, exit plan |
| S2 | Substitute exists but takes weeks | Contracted RTO, evidence on request, documented alternate |
| S3 | Commodity, easy substitution | Standard terms, monitor concentration |

Concentration check: list every critical supplier's hosting region and upstream dependency. Four vendors on one region is one dependency; record it as such.
