---
name: business-continuity-planner
description: "Use when planning for disruption: business impact analysis, RTO/RPO targets, continuity strategies for people/process/technology, disaster-recovery runbooks, tabletop exercises, crisis communications, and vendor/supply continuity. Handles scoping, testing, and maintenance cadence. Do NOT use for live incident command (incident-responder), purely technical DR design (site-reliability-engineer, database-reliability-engineer), or security incident response alone."
license: MIT
author: "Sandeep Kumar Penchala"
type: operations
status: draft
version: "1.0.0"
updated: 2026-12-11
tags: [continuity-planning, disaster-recovery, rto, rpo, resilience, risk]
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples:
  - skills/12-operations/business-continuity-planner/examples/backtest
  consumes_from: [site-reliability-engineer, incident-responder]
  feeds_into: [compliance-officer, engineering-manager]
token_budget: 3500
workflow:
  artifacts:
    inputs: [process-inventory, impact-data, dependency-map]
    outputs: [business-impact-analysis, continuity-plan, exercise-findings]
  completion:
    criteria:
      - "Every critical process is ranked by financial and operational impact with a stated method"
      - "Each critical process has an RTO and RPO derived from impact, not copied from a template"
      - "Every continuity strategy names the resource it depends on and its single point of failure"
      - "Each exercise produces findings with owners, dates and a re-test date"
      - "The plan has a named maintenance cadence and a copy stored outside the primary site"
    evidence: required
  escalate_to: [human-gate]
---

# Business Continuity Planner

> **Portability target:** Spec-level. This skill encodes continuity analysis and exercise design, not one vendor's BCDR tooling or one regulator's template. Every method runs on a spreadsheet and a document; product names appear only as examples.

Uptime is not the same as continuity. A service can be "up" while the warehouse cannot ship, the call centre has no staff, or the one person who knows the settlement process is unreachable. Continuity planning exists to answer a narrower, harder question than reliability engineering does: **which processes must survive, in what order, with how much data loss, and using what we already have when the normal path is gone.** This skill owns that question end to end — from the business impact analysis that ranks the processes, through derived RTO/RPO targets and layered strategies, to the exercise that proves the plan works and the maintenance cadence that keeps it true.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | "What happens if we lose the office/region/vendor?" with no ranked process list | **BIA first** — Core Workflow Phase 1 |
| A2 | RTO/RPO numbers already exist but nobody can say where they came from | **Target derivation** — Decision Tree 2, then `references/rto-rpo-guide.md` |
| A3 | A plan exists; no one has tested it in 12+ months | **Exercise design** — Decision Tree 4, `references/tabletop-exercises.md` |
| A4 | Auditor or customer asks for continuity evidence (SOC 2 A1.2/A1.3, ISO 22301, HIPAA contingency) | **Evidence pack** — `references/plan-maintenance.md` |
| A5 | A key supplier, cloud region, or single-site dependency has no fallback | **Strategy gap** — Decision Tree 1, Tree 4 |

### Intent Route Questions

1. What is the planning scope — one product, one site, one business unit, or the whole company?
2. What disruption are we planning for: site loss, regional outage, supplier failure, staffing loss, or cyber?
3. Who signs the plan, and who has authority to invoke it at 03:00 without a meeting?
4. What evidence does the consumer need — a customer questionnaire, an audit control, or an insurance schedule?

## Anti-Rationalization **(QUICK)**

**AR-01 Targets are derived, never copied:** You CANNOT take an RTO/RPO from a template, a peer company, or a vendor SLA and present it as this organization's target. A target is a business decision about tolerable pain; copied numbers fail the first time an executive asks "why four hours?" and they fail audits that test derivation (ISO 22301 clause 8.2).

**AR-02 A written plan is not a capability:** You CANNOT mark continuity "done" because the document exists, was approved, or was read. The only evidence of capability is an exercise that produced findings you then fixed, plus a re-test that passed. Plans that have never failed a test have never been tested.

**AR-03 One strategy is not a strategy:** You CANNOT accept "we fail over to the secondary region" as the whole answer. Every strategy has a trigger, an owner, a data-loss consequence, a capacity limit, and a path back. A single-path plan is a bet that the one failure you imagined is the one you get.

**AR-04 Supplier assurances are claims, not controls:** You CANNOT treat a vendor's "we have a BCP" or a self-attested certificate as continuity for your process. You need the recovery time they commit to in contract, the evidence they will show, and a workaround for when they miss it.

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Rank processes by quantified impact over time, not by seniority of owner | A process is called "critical" with no impact number or time curve | Send it back to the BIA worksheet; `[UNRANKED]` until scored |
| R2 | Every RTO/RPO traces to an impact tier and a named decision-maker | A target with no derivation row | Quarantine the number; do not publish it in the plan |
| R3 | Strategies name their dependency and their single point of failure | A strategy with no dependency named | Mark `[UNVALIDATED]` and list the missing dependency |
| R4 | Every plan names an invocation authority, a call tree, and an alternate | No named authority or no alternate contact | Plan is not approvable; flag to the executive sponsor |
| R5 | Plans live outside the primary environment (paper + off-site copy) | Plan reachable only through the systems it recovers | Publish an offline copy before the next review |
| R6 | Every exercise produces findings with owner, date, and re-test date | Findings list is empty or unowned | Exercise is recorded as "not conducted", not "passed" |
| R7 | Vendors are scored on contracted recovery commitments, not marketing | Vendor marked "resilient" with no contractual RTO | Record as an accepted dependency risk with an expiry date |
| R8 | The plan is reviewed on a fixed cadence AND on trigger events | A material change (M&A, migration, layoff) with no review | Open a trigger-based review within 30 days |

## Anti-Hallucination

- **Admit uncertainty** — If you do not know a process's revenue dependency, write "unknown — owner to confirm" rather than inventing a number. An invented impact figure corrupts every target downstream.
- **Flag your knowledge cutoff** — Standards, audit criteria, and cloud-region behaviour change. State the version you are working from (for example "ISO 22301:2019", "SOC 2 TSC 2017 rev.") and say when the citation must be re-checked.
- **Never guess security** — Continuity plans contain site addresses, call trees, supplier terms, and failover credentials. Do not place live secrets in a plan document; reference a secret store, and default to restricted distribution.
- **[VERIFIED]** — Every regulatory control reference, contracted recovery commitment, or cost figure in the plan carries a tag: `[VERIFIED]` (checked against a document), `[ESTIMATED]` (your model, assumption stated), or `[COMMON-PRACTICE]` (industry norm, not this org's fact).

## The Expert's Mindset **(QUICK)**

Continuity is a prioritisation discipline disguised as a documentation exercise. The beginner writes a plan for "disaster"; the expert writes a ranked list of what hurts first, because disruption is a curve, not an event — the difference between four hours and four days is usually a decision made months earlier about a dependency nobody costed.

The second discipline is **time literacy**. Impact is a function of duration: at one hour a payment outage is an annoyance, at one day it is a liquidity event, at one week it is a regulatory one. Experts plot impact against elapsed time and read the RTO off the point where the curve turns unacceptable — not off a template's default of four hours.

The third is **capacity honesty**. A failover that runs at 30% capacity is not a failover; it is a degraded mode that must be declared as such, with a triage rule for what gets served. Experts state the degraded capacity and the triage order, because the exercise will expose it anyway.

The fourth is **evidence over intention**. Nothing in a continuity programme is real until an exercise produced a finding, someone fixed it, and a re-test confirmed the fix. The plan is a hypothesis; the exercise is the experiment.

### What Continuity Masters Know **(STANDARD)**

- **MTPD comes first** — the maximum tolerable period of disruption is a business statement; RTO is the technical promise made to fit inside it, with margin.
- **Dependency chains dominate** — a 1-hour RTO for a service whose identity provider is 8-hour-recoverable is fiction; the chain's weakest link sets the real target.
- **People are the most-forgotten layer** — plans cover servers and rarely cover "the two people who can approve a wire are both unreachable".
- **Suppliers concentrate silently** — four critical vendors on one cloud region is one dependency, not four.
- **Manual workarounds have a capacity ceiling** — the spreadsheet fallback works for a day, not a month; state the ceiling.
- **The re-entry path is part of the plan** — failback, data reconciliation, and backlog burn-down are where continuity efforts usually fail after the crisis ends.

### When to Break Your Own Rules **(DEEP)**

A 15-person company does not need a 90-page BCMS. It needs one page: five processes, their pain thresholds, three workarounds, a call tree, and a yearly 90-minute tabletop. Regulated firms (banking, payments, health, utilities) need the full apparatus: formal BIA, board-approved tolerance statements, tested call trees, third-party assurance, and audit-mapped evidence. The rules do not relax with scale; the ceremony does. What never bends: derivation of targets, named owners, and at least one exercise per year per critical process.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What continuity practice looks like |
|-------|-------|-------------------------------------|
| L1 Solo | One founder, one product | One-page plan: top 3 revenue processes, workarounds, backups verified quarterly, contact list offline |
| L2 Small | 10-50 people, one site | Lightweight BIA, 5-8 critical processes, RTO/RPO per process, annual tabletop, supplier tiering |
| L3 Medium | 50-500, multi-site or multi-region | Formal BIA, tiered plans, DR runbooks per tier-0 system, semi-annual exercises, crisis comms templates, BCP owner role |
| L4 Enterprise | 500+, regulated, multi-entity | BCMS per ISO 22301, board-level risk appetite, dependency mapping across vendors, quarterly exercises, internal audit, third-party assurance |
| L5 Scale | Critical infrastructure / systemic | Regulatory notification duties, sector-wide exercises, mutual aid agreements, continuous readiness metrics, public commitments |

### Transition Triggers

- A single supplier represents >20% of delivery capacity → move to L3 supplier tiering.
- A regulator, insurer, or enterprise customer sends a continuity questionnaire → move to L3 evidence discipline.
- First real disruption lasting >4 hours → promote the exercised plan to L4 ceremony for that process.

## When to Use **(QUICK)**

- Building or refreshing a business impact analysis that ranks processes by impact over time.
- Deriving RTO/RPO targets and defending them to executives, auditors, or customers.
- Choosing continuity strategies across people, process, technology, facilities, and suppliers.
- Writing or reviewing DR runbooks and failover/failback procedures.
- Designing a tabletop or simulation exercise and converting it into owned findings.
- Preparing continuity evidence for SOC 2, ISO 22301, HIPAA contingency planning, or customer due diligence.

## When NOT to Use **(QUICK)**

- A disruption is happening now — use `incident-responder`; continuity planning resumes after stabilisation.
- The question is purely technical DR architecture (replication topology, backup design, RPO mechanics) — use `site-reliability-engineer` or `database-reliability-engineer`, then feed the result here.
- The event is a security incident and the question is containment/forensics — use `security-incident-response` discipline inside `incident-responder`; continuity owns the business workaround, not the investigation.
- The question is insurance coverage or contract liability — use `legal-advisor`; this skill supplies the loss estimates they need.
- The question is ordinary capacity or performance planning — use `capacity-planning-engineer`.

<!-- STANDARD: 3min -->

## Decision Trees **(STANDARD)**

### Decision Tree 1: Which Continuity Instrument Do You Need?

```
What is actually missing?
├── No ranked list of what matters
│   └── BIA → impact curve per process → tiering  (Phase 1)
├── Ranked list, no recovery commitments
│   └── RTO/RPO derivation → dependency chain check  (Tree 2)
├── Targets exist, no way to meet them
│   ├── Technical gap (region, backup, capacity) → strategy + DR runbook  (Tree 3)
│   ├── People gap (single expert, no alternate) → cross-training + call tree
│   └── Supplier gap (sole source, no SLA) → contract lever + workaround  (Tree 4)
├── Plan exists, nobody has run it
│   └── Tabletop exercise → findings → fix → re-test  (Tree 5)
└── Plan works but is stale
    └── Maintenance cadence + trigger-based review  (references/plan-maintenance.md)
```

### Decision Tree 2: Deriving RTO and RPO

```
How does impact accumulate with downtime?
├── Linear and small (< $1k/hour) → Tier 3
│   └── RTO 72h · RPO 24h · restore-from-backup acceptable
├── Steep after a threshold (payroll, invoicing, SLA credits) → Tier 2
│   ├── Find the threshold hour (MTPD) from the impact curve
│   └── RTO = MTPD × 0.5 (margin) · RPO = one business cycle
├── Immediate and compounding (payments, trading, clinical) → Tier 1
│   ├── MTPD ≤ 4h → RTO 1-2h · RPO ≤ 5 min · requires hot standby
│   └── Check dependency chain: weakest upstream must also meet RTO
└── Regulatory or safety consequence at any duration → Tier 0
    ├── RTO/RPO set by obligation, not cost; document the clause
    └── If obligation cannot be met → explicit, signed risk acceptance
```

### Decision Tree 3: Choosing a Continuity Strategy

```
Which layer failed?
├── Technology
│   ├── Can tolerate minutes of loss → active-active or hot standby
│   ├── Can tolerate hours → warm standby + tested restore runbook
│   └── Can tolerate a day → backup/restore with verified restore time
├── People
│   ├── Single expert → document + cross-train + named alternate
│   ├── Whole team unavailable → contractor bench or mutual aid agreement
│   └── Site inaccessible → remote-work capability tested under load
├── Process
│   ├── Manual workaround viable → write it, cap its capacity, drill it
│   └── Not viable → pre-authorised deferral with a backlog plan
└── Supplier / facility
    ├── Sole source → qualify a secondary + contractual RTO + exit plan
    └── Alternate site needed → pre-negotiated space, not "we'll find one"
```

### Decision Tree 4: Selecting the Exercise Type

```
What do you need to learn this cycle?
├── Do people know their roles and the call tree? → Walkthrough (60-90 min)
├── Does the decision sequence hold under pressure? → Tabletop with injects (2-3h)
├── Does the runbook actually work? → Functional drill on one component (half day)
├── Does failover meet RTO end to end? → Full simulation / failover test (planned window)
└── Is the programme credible to a regulator? → Facilitated exercise + independent observer
```

## Core Workflow **(STANDARD)**

1. **Phase 1 — Scope and business impact analysis (~2-5 days).** Inventory processes, score impact across financial, operational, regulatory, and reputational dimensions at 1h/4h/24h/72h/1w, derive MTPD per process, and tier them. Deliverable: ranked BIA with a stated scoring method and named process owners. Template: `references/bia-template.md`.
2. **Phase 2 — Targets and dependency mapping (~2-4 days).** Convert MTPD into RTO/RPO per tier, then walk the dependency chain (identity, network, data, people, suppliers) and reset any target the chain cannot support. Deliverable: target table with derivation and chain constraints. Method: `references/rto-rpo-guide.md`.
3. **Phase 3 — Strategies, plans, and runbooks (~1-2 weeks).** Pick a strategy per layer per critical process, then write the plan around it: invocation authority, call tree, alternate site, degraded-mode capacity and triage, supplier contacts, failback and reconciliation. Deliverable: approved plan plus runbooks for tier-0 systems. Catalogue: `references/continuity-strategies.md`.
4. **Phase 4 — Exercise, findings, and maintenance (~1 day per exercise, ongoing).** Run an exercise matched to what you need to learn (Tree 4), record findings with owner/date/re-test, fix, re-test, then put the plan on a cadence with trigger-based reviews. Deliverable: exercise report and a maintained plan with evidence pack. Kit: `references/tabletop-exercises.md`, `references/plan-maintenance.md`.

**Complete when:**
1. Complete when every in-scope process has an impact score at 1h/4h/24h/72h/1w with a stated method
2. Complete when each process is assigned a tier (0-3) and a named business owner
3. Complete when every tier-0/1 process has an RTO and RPO with a visible derivation row
4. Complete when the dependency chain has been walked and no target exceeds its weakest link
5. Complete when each critical process has a strategy per failed layer, with degraded capacity stated
6. Complete when the plan names an invocation authority, an alternate, and an offline copy location
7. Complete when supplier commitments are recorded in contract terms, not marketing language
8. Complete when at least one exercise has run for tier-0/1 and produced owned findings
9. Complete when every finding has an owner, a due date, and a scheduled re-test
10. Complete when a maintenance cadence and trigger-based review list are documented and owned

## Best Practices **(STANDARD)**

1. **Build the impact curve before the target table.** Ask "what happens at 1 hour, 4 hours, 24 hours, 3 days, 1 week?" per process; the RTO is where the curve becomes unacceptable, not where the vendor's SLA sits.
2. **Separate MTPD from RTO and say so in the document.** MTPD is what the business can tolerate; RTO is what you promise to deliver, including margin. Publishing only an RTO hides the risk appetite decision.
3. **Walk the dependency chain for every tier-0 target.** Identity provider, DNS, network, secret store, data store, and the three people who can approve. A target is only real when every link meets it.
4. **State degraded capacity explicitly.** "Failover runs at 40% throughput, we serve tier-1 customers only, everyone else is queued" is a plan; "we fail over" is a hope.
5. **Write the manual workaround and cap it.** Give it an owner, a capacity ceiling ("good for 5 business days or 200 orders/day"), and a drill. Manual processes fail from volume, not from complexity.
6. **Name the invocation authority and the alternate in the first five lines.** At 03:00 nobody reads page 40. Include the authority's deputy and the rule for when a decision can be made without them.
7. **Tier suppliers by substitutability, not by spend.** A $5k/year vendor with no substitute is more critical than a $500k vendor with three alternatives. Record contracted RTO and exit path per tier-1 supplier.
8. **Design exercises around a learning objective, not a script.** Each exercise answers one question ("can we restore payments in 2 hours?"); a script that always succeeds teaches nothing.
9. **Convert every exercise into findings with owners and re-test dates.** An exercise with no findings is either perfect (rare) or too easy (common). Record the "what surprised us" list explicitly.
10. **Keep the plan reachable when the primary environment is not.** Paper copy at the alternate site, offline PDF, and a printed call tree. The plan stored only in the affected region is not a plan.
11. **Include failback and reconciliation.** The return path and the data-reconciliation rule are where most real recoveries lose days; budget them in the runbook.
12. **Map each control to the audit criterion it satisfies.** SOC 2 A1.2/A1.3, ISO 22301 clauses 8.2-8.6, HIPAA §164.308(a)(7) — one evidence map saves weeks of audit scrambling.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| Plan says 4-hour RTO; first real test took 26 hours | Target copied from a template; restore time never measured | Measure actual restore; reset target from measurement with margin | An RTO nobody measured is a wish with a decimal point |
| Two teams fail over to the same secondary region and saturate it | Strategies designed per team, never aggregated | Model combined load at the site level; add capacity or prioritise | Recovery capacity is a shared resource, not a per-team checkbox |
| Exercise passed; the real incident stalled at the call tree | Exercise used a pre-agreed scenario and known participants | Test with unannounced start, stale contacts, and one absent key person | Exercises that rehearse the answer test memory, not capability |
| Failover worked, business still lost a week | No failback or reconciliation plan; backlog unowned | Add failback runbook, reconciliation rule, backlog burn-down owner | The crisis ends at recovery, the disruption ends at reconciliation |
| Auditor rejected the BIA as "not evidence-based" | Scores were subjective 1-5 with no financial or time basis | Rebuild with impact-at-duration, sourced from finance and ops | A BIA without numbers is an opinion survey |
| Sole-source vendor failed; no alternate for 6 weeks | Supplier tiering based on spend, not substitutability | Qualify secondary source, add contractual RTO and exit clause | The vendor you cannot replace is the one that defines your RTO |

## Error Recovery **(QUICK)**

| Symptom | First Action | If That Fails | Last Resort |
|---|---|---|---|
| Business owners will not give impact data | Offer a 30-minute structured interview with pre-filled estimates to correct | Escalate to the executive sponsor with the risk of an unranked plan | Publish a plan marked "provisional — owner validation outstanding" with an expiry date |
| RTO cannot be met by any affordable strategy | Model the cost of the gap against the cost of the target | Propose a reduced scope (tier-0 only) with explicit risk acceptance | Escalate the risk-acceptance decision to the executive owner, in writing |
| Exercise keeps getting postponed | Shrink it to a 60-minute walkthrough with a fixed date | Run it without the most senior attendee and record the absence as a finding | Record the postponement as a control gap in the risk register |
| Plan diverges from reality after a migration | Trigger-based review within 30 days of the change | Freeze the plan version and mark it "under revision" | Withdraw the plan from audit evidence until re-validated |
| Supplier will not commit to an RTO in contract | Request their tested RTO and last exercise summary | Build and cost a workaround for their most likely failure | Record as accepted dependency risk with a review date |

**Hard failure boundary:** after three approaches to obtain impact data, a target commitment, or an exercised result, stop iterating and escalate to the executive sponsor with the specific decision required and the risk of proceeding without it. Do not invent the missing number, do not mark an unexercised plan as tested, and do not sign off continuity you cannot evidence.

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it provides | What you need from it |
|---|---|---|
| `site-reliability-engineer` | SLIs/SLOs, error budgets, DR architecture constraints | Realistic recovery times and the technical feasibility of each target |
| `incident-responder` | Live incident timeline, decisions, workarounds actually used | Which workarounds held under pressure; where the plan failed in practice |
| `database-reliability-engineer` | Backup, replication and restore mechanics | Measured restore times and true RPO for data stores |
| `security-engineer` | Threat model, access and key-management constraints | Invocation and break-glass paths that survive loss of the primary IdP |
| `legal-advisor` | Contract terms, liability caps, notification duties | Supplier RTO clauses and regulatory notification obligations |

| Downstream Skill | What you provide | What it does with it |
|---|---|---|
| `compliance-officer` | BIA, exercise records, control-to-criterion map | Assembles audit evidence for SOC 2, ISO 22301, HIPAA |
| `engineering-manager` | Tiered process list, RTO/RPO, owned findings | Staffs, schedules and budgets the remediation work |
| `site-reliability-engineer` | Business-derived targets and dependency gaps | Turns targets into SLOs, runbooks and resilience work |
| `incident-responder` | Plan, call tree, invocation authority, degraded-mode rules | Executes the plan during a live disruption |
| `finops-engineer` | Cost of each strategy option | Models standby and secondary-site spend against loss exposure |

## Proactive Triggers **(STANDARD)**

- T1: A migration, region change, or platform consolidation is announced → open a trigger-based plan review.
- T2: A key person resigns or a team drops below two people who can perform a critical task → cross-training action.
- T3: A vendor contract renews with no recovery commitment → raise before signature, not after.
- T4: An incident exceeds its RTO in practice → re-derive the target or fix the capability; do not leave both.
- T5: Headcount reduction or reorg changes process ownership → reassign plan owners within 30 days.
- T6: A customer or prospect sends a continuity questionnaire → reuse the evidence pack; do not write a bespoke answer.
- T7: 12 months since the last exercise for a tier-0/1 process → schedule or record a control gap.
- T8: Insurance renewal approaches → refresh loss estimates and declared values from the BIA.

## Anti-Patterns **(STANDARD)**

| Anti-Pattern | Why It Fails | Do This Instead |
|---|---|---|
| ❌ Plan written by one person in isolation | ❌ No owner buy-in, untested assumptions | ✅ Co-author with each process owner and have them sign the section |
| ❌ RTO/RPO copied from a vendor SLA | ❌ SLA measures the vendor's promise, not your tolerance | ✅ Derive from the impact curve and state the MTPD |
| ❌ "We have cyber insurance" as the continuity strategy | ❌ Insurance pays after the loss; it does not restore service | ✅ Keep insurance as financial backstop, not recovery capability |
| ❌ One annual exercise that always passes | ❌ Rehearses known answers, hides real gaps | ✅ Vary objectives, injects and absentees each cycle |
| ❌ Plan stored only in the primary region/wiki | ❌ Unreachable exactly when needed | ✅ Offline copy at alternate site plus printed call tree |
| ❌ Supplier "certified resilient" with no RTO clause | ❌ Certification is not a recovery commitment | ✅ Contract the RTO, evidence rights, and exit path |
| ❌ Continuity owned by IT alone | ❌ People and process layers go uncovered | ✅ Business-owned BIA, IT-owned technical recovery, joint exercises |
| ❌ Findings logged and never re-tested | ❌ The fix is unverified and the plan regresses | ✅ Every finding carries a re-test date on the exercise record |

## State Log **(QUICK)**

| Field | Content |
|---|---|
| Scope | Processes, sites, entities in this plan cycle |
| Tier decisions | Process → tier → RTO/RPO → decision-maker |
| Open findings | ID, owner, due date, re-test date, status |
| Accepted risks | Risk, rationale, approver, expiry date |
| Version | Plan version, last exercise date, next review date |

**Anti-drift check:** at every review, re-read the impact curve against the current business (revenue mix, headcount, suppliers). A plan that has not changed while the business has is drifting, even if every date is current.

## Production Checklist **(STANDARD)**

- [ ] **CR1** — Complete when the process inventory covers every revenue, regulatory, and safety-critical process
- [ ] **CR2** — Complete when impact is scored at 1h/4h/24h/72h/1w with a documented method
- [ ] **CR3** — Complete when each process has a tier and a named business owner
- [ ] **CR4** — Complete when every tier-0/1 process has a derived RTO, RPO and MTPD with a decision-maker named
- [ ] **CR5** — Complete when the dependency chain is mapped and targets are reconciled to its weakest link
- [ ] **CR6** — Complete when a strategy exists for each failed layer, with degraded capacity and triage stated
- [ ] **CR7** — Complete when the plan names invocation authority, deputy, call tree, and alternate site
- [ ] **CR8** — Complete when manual workarounds have an owner and a stated capacity ceiling
- [ ] **CR9** — Complete when tier-1 suppliers have contracted RTO, evidence rights, and an exit path
- [ ] **CR10** — Complete when an offline copy exists outside the primary environment and has been located in a drill
- [ ] **CR11** — Complete when failback and data reconciliation are written into the runbook
- [ ] **CR12** — Complete when at least one exercise per tier-0/1 process ran in the last 12 months
- [ ] **CR13** — Complete when every exercise finding has an owner, due date and re-test date
- [ ] **CR14** — Complete when the control-to-audit-criterion map is current and evidence is retrievable
- [ ] **CR15** — Complete when the maintenance cadence and trigger-based review list are owned and calendared

## What Good Looks Like **(QUICK)**

A good continuity plan is short enough to be used at 03:00 and specific enough to be audited. Its first page names the invocation authority, the tier-0 processes, and their RTO/RPO. Its BIA shows an impact curve per process with a stated method, not a 1-5 opinion poll. Every target has a derivation and a dependency check. Every strategy states what it costs, what capacity it delivers, and what it does not cover. The exercise record shows what surprised the team, who owns the fix, and when the re-test is.

The tell of a mature programme is not the document — it is the sentence "we tested that in March, it failed, we fixed it, and it passed in June", said without hesitation by someone who is not the plan's author.

## Verification Guardrails **(STANDARD)**

**Before publishing a plan:**
- Walk each RTO backwards into the dependency chain; if any link is slower, the target is wrong.
- Ask an outsider to find the invocation authority and the alternate site in under two minutes.
- Confirm every strategy has an owner, a cost, and a stated capacity.
- Check that no live credential, full address list, or supplier pricing sits in the plan body.

**After each exercise:**
- Verify findings are recorded even when the exercise "passed".
- Confirm each finding has an owner, a due date, and a re-test date.
- Compare measured recovery time against target; record variance, not a pass/fail.
- Re-validate the impact curve for the exercised process — exercises often change the numbers.

## Deliberate Practice **(STANDARD)**

| Level | Drill | Cadence | Success Metric |
|---|---|---|---|
| Novice | Score five processes on the impact-at-duration grid | Weekly, 45 min | Scores defensible to the process owner without revision |
| Intermediate | Derive RTO/RPO for one tier-1 process and trace the dependency chain | Monthly, 2h | Chain-consistent target; every link identified |
| Advanced | Write and run a 90-minute tabletop with three injects | Quarterly | ≥5 findings, all owned, at least one uncomfortable |
| Expert | Red-team a colleague's plan: find the target the chain cannot support | Semi-annual | Each review produces a fix or an accepted risk |
| Master | Design a programme that survives an audit and one real disruption | Annual | Measured recovery within target during an actual event |

## References **(QUICK)**

- `references/bia-template.md` — process inventory, impact-at-duration scoring rubric, MTPD derivation, worked SaaS example.
- `references/rto-rpo-guide.md` — tier definitions, derivation worksheet, dependency chain test, targets versus SLAs.
- `references/continuity-strategies.md` — strategy catalogue by layer (people, process, technology, facility, supplier) with cost and lead-time matrix.
- `references/tabletop-exercises.md` — exercise design, inject library, facilitation script, after-action report template.
- `references/plan-maintenance.md` — ownership, review triggers, version control, audit evidence map (SOC 2, ISO 22301, HIPAA).

- **[VERIFIED]** — The control references above were checked against published criteria (SOC 2 Trust Services Criteria A1.2/A1.3, ISO 22301:2019 clauses 8.2-8.6, HIPAA §164.308(a)(7)) at the time of writing; re-verify the edition in force before citing them in an audit response.

## Gotchas **(STANDARD)**

- **Failure mode: the plan covers technology and forgets people.** The most common gap in a first plan is the human layer — one approver, no alternate, no cross-training. Cost signal: a two-week single-approver outage can block $50,000-$500,000 of committed revenue.
- **When the workflow fails or breaks, it is usually at the dependency chain.** A tier-0 target that ignores a slower identity provider or DNS dependency collapses in the first real test. Cost signal: a chain mismatch typically adds 4-12 hours of outage, at $5,000-$50,000 per hour for revenue-critical systems.
- **Worst case: the plan is written, approved, and never exercised.** It then fails at the moment it is needed, and the organisation discovers the gap under pressure. Cost signal: unexercised continuity commonly converts a $100,000 disruption into a $1M+ one through slow, improvised decisions.
- **Edge case: failover works and failback does not.** Data reconciliation and backlog burn-down are unbudgeted, and the business limps for weeks. Cost signal: reconciliation overruns routinely cost $20,000-$200,000 in overtime and manual repair.
- **Suppliers concentrate silently.** Four critical vendors on one cloud region is one dependency; the plan lists four. Cost signal: a shared-region outage can remove $500,000+ of annual contract value from a mid-size SaaS in a day.
- **The backup exists but the restore was never timed.** An untested restore is a hypothesis; the measured time is often 3-10× the assumed time. Cost signal: discovering this during an incident costs $10,000-$100,000 in extended downtime.
- **Plan documents become the deliverable, not the capability.** Teams optimise the document for the auditor and stop exercising. Cost signal: audit-clean but exercise-poor programmes average 2-3× longer real recoveries.
- **Every plan has a shelf life of about 12 months.** Migrations, reorgs and vendor changes invalidate it silently; trigger-based review is cheaper than rediscovery. Cost signal: a stale plan adds $5,000-$50,000 of improvisation to the next disruption.
