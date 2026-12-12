# Tabletop Exercises — Design, Injects, and After-Action Review

An exercise is an experiment with a learning objective. If you already know the answer, you are rehearsing, not testing.

## 1. Design in Seven Steps

1. **State the objective as a question.** "Can we invoke the plan and restore payment capture within 2 hours?" Not "test the BCP".
2. **Choose the type** (walkthrough / tabletop / functional drill / full simulation) from the objective, not from the calendar.
3. **Fix the scope**: which processes, which tier, which participants, which systems are in scope.
4. **Write 3-5 injects** that escalate and force decisions, including at least one the plan does not cover.
5. **Assign roles**: facilitator, participants, evaluator/scribe, and a safety officer who can stop the exercise.
6. **Set the rules**: no-fault, real decisions only (no "we would call X and they'd fix it" hand-waving), timeboxed.
7. **Schedule the hot wash immediately after** — 20 minutes, before people disperse.

## 2. Inject Library

| Inject | Tests | Example wording |
|---|---|---|
| Site loss | Invocation authority, alternate site | "The primary office is inaccessible; badge access is denied indefinitely." |
| Key person absent | Deputies, cross-training | "The only person who can approve the wire is on a flight, unreachable for 6 hours." |
| Supplier failure | Contracted RTO, workaround | "Your payment processor reports a regional outage with no ETA." |
| Data corruption | RPO, restore decision | "Backups from last night are corrupt; the previous good copy is 26 hours old." |
| Capacity collapse | Degraded-mode triage | "Failover works but at 35% throughput; the queue is growing 400 orders/min." |
| Regulatory clock | Notification duties | "You have 72 hours to notify the regulator; counsel is unavailable." |
| Communications | Crisis comms, spokesperson | "A customer has posted about the outage; a journalist is calling." |
| Partial recovery | Failback, reconciliation | "Primary is back, but 6 hours of transactions exist only in the secondary." |

Pick injects that create **decision friction**, not just bad news. The valuable moment is when two legitimate priorities conflict.

## 3. Facilitation Script (120 minutes)

| Time | Segment | Output |
|---|---|---|
| 0-10 | Framing: objective, no-fault rule, scope, roles | Shared objective on the board |
| 10-25 | Situation: first inject, initial response | Who invokes, who is called, in what order |
| 25-55 | Escalation: injects 2-4, decisions and trade-offs | Decision log with timestamps and rationale |
| 55-75 | Resource and supplier friction: inject 5 | Workarounds chosen, capacity stated |
| 75-95 | Recovery and re-entry: failback, backlog, comms | Reconciliation owner and rule |
| 95-110 | Hot wash: what surprised us, what we would change | Raw findings list |
| 110-120 | Assign owners and dates for top findings | Named actions on the record |

Facilitator rules: never let a participant say "the system would just fail over" without a time and a capacity; write every time estimate on the board as it is spoken, because the gap between estimates and measured values is the finding.

## 4. After-Action Report Template

- **Objective and scope** (one paragraph)
- **Scenario and injects** (as delivered, plus deviations)
- **Timeline of decisions** (timestamp, decision, decision-maker, information available)
- **Findings** — each with evidence, severity, owner, due date, re-test date
- **What worked** (protect it; do not only list failures)
- **Measured vs target** — invocation time, restore time, decision latency, comms time
- **Plan changes required** (specific section references, not "update the plan")
- **Distribution and classification** (exercise reports leak architecture; restrict)

## 5. Exercise Quality Checks

- Was there at least one finding? Zero findings means the exercise was too easy or the culture punishes discovery.
- Did a key person's absence get simulated? If not, the call tree is untested.
- Were all time estimates challenged against measurements? Unchallenged estimates become false targets.
- Did any inject fall outside the plan? If not, the plan was not stressed.
- Is every finding owned, dated, and scheduled for re-test? Ungoverned findings are trivia.

## 6. Maturity Cadence

| Programme maturity | Cadence | Typical scope |
|---|---|---|
| Starting | 1 tabletop/year | Tier-0 processes only |
| Developing | 2/year + 1 functional drill | Tier-0 all, tier-1 sample |
| Established | Quarterly, rotating objectives | Tier-0/1, supplier injects, comms |
| Advanced | Quarterly + annual full simulation with observers | End-to-end, including failback |
