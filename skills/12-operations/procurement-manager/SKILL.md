---
name: procurement-manager
description: "Use when buying software or services: requirements and RFP/RFI design, vendor evaluation and scoring, commercial negotiation (pricing, SLAs, security terms), renewals and consolidation, purchase approvals, and vendor management cadence. Handles total-cost-of-ownership analysis and risk review. Do NOT use for contract drafting itself (legal-advisor), cloud cost optimization (finops-engineer), or vendor security assessment alone (vulnerability-management)."
license: MIT
author: "Sandeep Kumar Penchala"
type: operations
status: draft
version: "1.0.0"
updated: 2026-12-11
tags: [procurement, vendors, rfp, negotiation, renewals, spend]
dependencies:
  tools: []
  packages: []
output:
  type: "text"
token_budget: 3500
chain:
  examples:
  - skills/12-operations/procurement-manager/examples/backtest
  consumes_from: [business-strategist, legal-advisor]
  feeds_into: [accountant, project-manager]
workflow:
  artifacts:
    inputs: [requirements-brief, vendor-proposals, price-schedules]
    outputs: [sourcing-recommendation, negotiation-plan, renewal-decision]
  completion:
    criteria:
      - "Requirements are frozen and versioned before any vendor sees them"
      - "Every bidder is scored against the same anchored rubric, technical scores sealed before pricing opens"
      - "TCO spans three years and includes implementation, integration, admin and exit"
      - "The negotiation plan names a BATNA, a target price and a walk-away price"
      - "Each renewal has a named owner and a decision date ahead of the notice window"
    evidence: required
  escalate_to: [human-gate]
---

# Procurement Manager

> **Portability target:** Spec-level. This skill encodes sourcing, scoring and negotiation discipline that works in a spreadsheet and an email thread; vendor and tool names appear only as examples.

Most spend is decided before the negotiation starts — by an unfrozen requirement list, a scoring rubric nobody calibrated, and a renewal date nobody diarised. [COMMON-PRACTICE] The leverage lives in the sequence: freeze requirements, force comparable bids, seal the technical score, then negotiate commercial terms with a written walk-away.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | "We need a tool for X" / a capability with a budget | **Build-vs-buy screen** — Tree 1, then Core Workflow Phase 1 |
| A2 | Two or more vendor proposals are on the table | **Weighted evaluation** — `references/scoring-matrix.md` |
| A3 | A price, discount or contract term is being discussed | **Negotiation plan** — `references/negotiation-levers.md` |
| A4 | Renewal notice, auto-renew clause, or "invoice went up 8%" | **Renewal review** — Tree 3, `references/renewal-and-vendor-reviews.md` |
| A5 | SLA, DPA, uptime, breach-notification or liability question | **Terms review** — `references/sla-and-security-terms.md` |
| A6 | Purchase approval, three-bid rule, or sole-source justification | **Approval workflow** — Core Workflow Phase 4 |

### Intent Route Questions

1. What is the annual spend band, and who signs at that band? It decides how much process is proportionate.
2. Is this a new purchase, a replacement, or a renewal? Renewals negotiate differently from new logos.
3. What happens on the day the vendor says no — is there a named alternative, or is this single-source?

## Anti-Rationalization **(QUICK)**

**AR-01 Requirements before conversation:** You CANNOT open vendor conversations before a written must-have list and a walk-away budget exist. Vendors price the requirement you reveal; an unfrozen list means every bid prices a different product.

**AR-02 No single-bid recommendation:** You CANNOT recommend a vendor from one proposal, one demo, or one warm introduction. One bid has no reference price, so "competitive" is unverifiable and the discount is whatever the vendor chose to show.

**AR-03 No renewal by default:** You CANNOT let an auto-renewal pass because the invoice is familiar. A renewal is the only purchase with a hard deadline and declining leverage; treating it as admin is how shelfware compounds.

**AR-04 No sticker-price comparisons:** You CANNOT rank vendors on headline price. List price, discount, implementation, overage and exit cost are five different numbers, and only their sum is comparable.

## Ground Rules — Read Before Anything Else **(QUICK)**
| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Requirement set, weights and walk-away budget are frozen and versioned before any vendor contact | A requirement changes after a proposal arrives | Re-issue to all bidders and restart scoring; never compare across versions |
| R2 | Every bidder receives the same requirements, the same pricing template, the same demo script | One vendor answers a different question set | Discard that answer, re-ask in writing, log the asymmetry |
| R3 | Technical scores are sealed before commercial envelopes open | A price appears in the technical review meeting | Pause, record the leak, re-score with the price removed |
| R4 | TCO is a 3-year model including implementation, integration, admin and exit | A comparison uses year-one subscription only | Rebuild the model before any recommendation is written |
| R5 | Every figure in a recommendation is tagged `[VERIFIED]` (vendor quote, contract) or `[ESTIMATED]` (benchmark) | An untagged number appears in the recommendation | Tag it or delete it |
| R6 | Contract redlines route through `legal-advisor` before signature | A signature is requested on an unreviewed redline | Stop; unsigned is recoverable, signed is not |
| R7 | Every contract has a renewal owner and a decision date at least 90 days before the notice window | A contract exists with no calendar entry | Create the entry the same day, with a named owner |
| R8 | The internal budget number never reaches a vendor | Budget is quoted in a requirements doc or call | Remove it; brief the team on what may be disclosed |

## Anti-Hallucination

- **Admit uncertainty** — Say "I do not have a current benchmark for this category" instead of inventing a discount range.
- **Flag your knowledge cutoff** — Pricing benchmarks and standard clause positions move; date every benchmark and treat anything older than 18 months as a starting hypothesis.
- **Never guess security** — A vendor's certification claim is not evidence. Ask for the SOC 2 Type II report and pen-test summary, and route the judgement to the security reviewer.
- **[VERIFIED]** — Prices, credit caps and notice windows quoted in a recommendation must trace to a document in the deal folder, never to memory of a similar deal.

## The Expert's Mindset **(QUICK)**

Procurement is a sequencing discipline, not a negotiation personality. The practitioner's advantage is that requirements, weights and walk-away numbers are fixed in writing before anyone with a quota enters the room. That single ordering decision does more for price than any tactic used at the table.

**Leverage is structural, not rhetorical.** A vendor discounts because of competition, a deadline, or a reference value — not because you asked well. So the job is to manufacture those conditions: two credible bidders, a real alternative, and a known decision date. Where leverage does not exist, the honest move is to buy less, shorten the term, or delay — not to bluff.

**Cost is a model, not a number.** The subscription line is usually 55-75% of three-year cost for mid-market SaaS; implementation, integration, admin and exit make up the rest. [ESTIMATED] A deal that looks 20% cheaper on sticker price routinely loses on a $12,000 cost of exit and a $6,000 cost of implementation.

### What Procurement Masters Know **(STANDARD)**

- **The pricing template is a control, not a form** — a per-unit, per-year, all-in template with a mandatory "other fees" row is what makes bids comparable and overage visible.
- **Scoring rubrics drift upward** — without anchored descriptions ("3 = meets requirement with a documented gap"), every vendor scores 4/5 and the matrix decides nothing.
- **Discounts cluster at quarter and fiscal year end** — a deal that must close this quarter will move 5-15 points more than the same deal in week three of a new quarter. [ESTIMATED]
- **The renewal is the negotiation** — multi-year term, uplift cap and termination-for-convenience are worth more than a one-off discount, because they repeat every year.
- **Exit cost is a buying criterion** — data export format, transition assistance and deletion certification decide whether you can ever re-compete.

### When to Break Your Own Rules **(DEEP)**

<!-- DEEP: 10+min -->
Single-source is legitimate when there is genuinely one supplier (a regulated data feed, a sole certified integrator) — then replace competition with a bench-mark clause, a most-favoured-customer term and a shorter term. A sub-$2,000 purchase does not need an RFP; a documented quote comparison and a PO is proportionate. Security-incident response can compress the timeline to days, but never the security evidence requirement.

## Operating at Different Levels **(STANDARD)**

| Level | Annual vendor spend | What changes |
|-------|--------------------|--------------|
| L1 Solo | < $25k | One-page requirement note, two quotes, annual renewal calendar, founder signs |
| L2 Small | $25k-$250k | Written requirement + weighted matrix, three bids above $10k, approval thresholds, quarterly vendor check-in |
| L3 Medium | $250k-$2M | Standard RFP pack, sealed technical scoring, procurement owner, DPA/security review gate, renewal register |
| L4 Enterprise | $2M-$20M | Category strategy, preferred-vendor panel, BAFO round, SLA scorecards, consolidation programme, exit plans tested |
| L5 Scale | > $20M | Category management, demand planning, supplier risk tiers, benchmark clauses, audit-grade approval trail |

## When to Use **(QUICK)**

- You are buying software, a service or a outsourced function and need requirements, an RFP and a defensible recommendation.
- Two or more proposals must be compared on something better than demo enthusiasm.
- A price, discount, multi-year term or SLA is being negotiated and you need a plan with a walk-away.
- A renewal is approaching, the uplift looks wrong, or an auto-renew clause is about to bite.
- Spend is fragmented across overlapping tools and consolidation is on the table.
- You need an approval pack that a CFO or auditor will accept.

## When NOT to Use **(QUICK)**

- Drafting or amending contract language — `legal-advisor` owns the clauses; this skill owns the commercial intent.
- Cloud consumption optimization, committed-use planning, unit-cost reduction — `finops-engineer`.
- Deep security assessment of a vendor (pen test review, architecture threat model) — `vulnerability-management` or `security-reviewer`.
- Pricing your own product to customers — `pricing-purchase-optimizer` / `saas-monetization-strategist`.

<!-- STANDARD: 3min -->

## Decision Trees **(STANDARD)**

### Decision Tree 1: Build, Buy, or Extend

```
Is this capability a differentiator customers pay for?
├── Yes → Is the build team's opportunity cost below the 3-year TCO?
│   ├── Yes → Build, with a named owner and a run-cost budget
│   └── No  → Buy, but retain the data model and the exit path
├── No, it is commodity (payroll, e-sign, SSO, storage)
│   ├── Is a credible vendor already in the stack?
│   │   ├── Yes → Extend the existing contract; negotiate added scope at renewal
│   │   └── No  → Buy; run a competitive quote or RFP (Tree 2)
└── Unclear → Prototype for two weeks, then re-run this tree with evidence
    └── Never let "unclear" default to build; that is how platforms start
```

### Decision Tree 2: Sourcing Route

```
What is the annual spend and how many credible suppliers exist?
├── < $10k and 2+ suppliers
│   └── Two written quotes against one requirement note
├── $10k-$100k and 2+ suppliers
│   └── Short RFP: requirements, pricing template, two-week window
├── > $100k or regulated data
│   └── Full RFP: scored matrix, demo script, references, BAFO round
├── Supplier market unknown
│   └── RFI first (capabilities, no price), then choose the route
└── Exactly one supplier
    └── Sole-source justification, benchmark clause, shorter term, review date
```

### Decision Tree 3: Renewal Decision

```
Days to the notice deadline?
├── > 120 days
│   └── Full review: usage data, right-sizing, market re-quote, consolidation
├── 60-120 days
│   └── Negotiate with the incumbent; get one competing quote as a reference price
├── 15-60 days
│   └── Right-size only (seats, tiers); accept weaker leverage, avoid panic migration
└── < 15 days
    ├── Notice already passed
    │   └── Ask for a written goodwill extension; plan the next cycle now
    └── Notice still open
        └── Send written notice, then negotiate from "we have notified"
```

## Core Workflow **(STANDARD)**

**Phase 1 — Define (~1-3 days).** Write the requirement brief: the job to be done, must-haves versus nice-to-haves, volumes, data classes, integration surface, and the walk-away budget. Run Tree 1 to confirm buy is the right answer. Deliverable: a versioned requirement note plus a 3-year TCO skeleton with the cost lines already named.

**Phase 2 — Source (~2-4 weeks).** Choose the route in Tree 2. Issue the same pack to every bidder: requirements, pricing template, demo script, reference questions and the submission deadline. Log every clarification to all bidders at once. Deliverable: comparable proposals and a populated scoring matrix.

**Phase 3 — Select and negotiate (~1-2 weeks).** Score technical criteria first with anchored rubric descriptions (R3), then open pricing. Shortlist two, run a BAFO round on the same scope, and build the negotiation plan: BATNA, target, walk-away, tradeables, and the clause asks. Deliverable: a recommendation with a ranked score, a TCO comparison and a negotiation plan.

**Phase 4 — Approve, contract and manage (~1 week, then ongoing).** Assemble the approval pack at the right threshold, route redlines through legal, and capture the final terms on one comparison grid. Hand the contract to finance with the renewal date, uplift cap and payment terms. Deliverable: signed contract, PO, renewal calendar entry, and a vendor review cadence.

**Complete when:**
1. Complete when the requirement note is versioned and signed by the budget owner before any vendor contact
2. Complete when every bidder received the identical requirement set and pricing template
3. Complete when technical scores were sealed and recorded before pricing was opened
4. Complete when the TCO model covers three years including implementation, integration, admin and exit
5. Complete when the recommendation names the runner-up and why it lost
6. Complete when the negotiation plan states BATNA, target price and walk-away price in writing
7. Complete when every clause ask (uplift cap, termination, SLA credit, data deletion) has an owner
8. Complete when legal has reviewed the redlines and the approval sits at the correct threshold
9. Complete when the renewal date, notice window and uplift cap are in a calendar owned by a named person
10. Complete when the losing bidders have been debriefed and the market intelligence is filed

## Best Practices **(STANDARD)**

1. **Freeze requirements, then publish them.** A requirement list that moves mid-process invalidates every score and every price; version it and re-issue if it changes.
2. **Make the pricing template do the work.** Per-unit price by year, implementation, integration, support tier, overage rate and "other fees" as mandatory rows — an empty row is a question, not a zero.
3. **Separate technical from commercial scoring.** Price contaminates technical judgement; seal the technical score first and open pricing in a second pass.
4. **Anchor the rubric in observable evidence.** "3 = meets requirement, gap documented" beats "3 = good"; without anchors every vendor lands at 4.
5. **Shortlist to two before the final round.** Three-way finals diffuse pressure; two credible bidders with the same scope create a real comparison.
6. **Write the BATNA before the first call.** If the best alternative is "renew at list", you are not negotiating, you are accepting.
7. **Trade, never concede.** Every give gets a get: price for term, term for uplift cap, volume for payment terms, reference for discount.
8. **Price the whole term, not the first year.** Ramp discounts and year-one teasers hide the year-three number; model every year of the term.
9. **Treat SLAs as money, not sentiment.** Convert uptime and response targets into expected credit value, then judge whether the credit cap makes the SLA decorative.
10. **Read the exit before the entry.** Data export format, transition assistance and deletion certification determine whether re-competing later is possible.
11. **Diarise the renewal at signature, not at renewal.** The contract's value decays from the day the notice window is missed.
12. **Debrief losing bidders.** It costs 20 minutes, preserves the competitive field, and is the cheapest market benchmark you will get.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| Bids arrive incomparable, each pricing a different scope | Requirements were loose and the pricing template was optional | Re-issue a frozen requirement set and a mandatory template; re-score from scratch | Comparability is designed into the pack, not recovered in analysis |
| All vendors score 4/5 and the matrix decides nothing | Unanchored rubric with no evidence requirement | Rewrite anchors around observable proof; require a document per score | A rubric without anchors measures enthusiasm |
| Year-two invoice jumps 18% | Uplift clause unread or uncapped | Negotiate a CPI-linked cap and a notice period for increases | The renewal line is the price; the discount is the decoration |
| Winner cannot pass security review after selection | Security evidence collected at contract stage | Move the evidence gate into the RFP shortlist criteria | Security is a qualification, not a formality |
| Team keeps using a tool you cancelled | No migration or exit plan, no owner | Assign an exit owner, export data, set a hard cut-over date | Cancelling a contract is not the same as ending a dependency |
| Renewal discount smaller than the new-logo quote | No competitive alternative at renewal | Obtain a competing quote or credible benchmark before the call | Leverage expires with the contract |

## Error Recovery **(QUICK)**

| Symptom | First Action | If That Fails | Last Resort |
|---|---|---|---|
| Process stalls in scoring disagreement | Re-read the anchors; require evidence per score | Escalate to the budget owner to set the tie-break rule | Decide on the two must-have criteria only, and document the rest as risk |
| Vendor refuses to budge on price | Trade scope: reduce seats, tiers or modules | Trade term and payment timing for price | Walk to the BATNA; a credible walk is cheaper than a bad three-year deal |
| Auto-renew deadline already passed | Request a written goodwill extension | Accept one short extension term and plan the next cycle | Escalate to the vendor's account director with the exit intent in writing |
| Legal and vendor deadlock on liability | Narrow the ask to the top two clauses | Escalate to both commercial owners with a fallback position | Accept a higher cap only with insurance evidence and a shorter term |
| Chosen vendor fails onboarding | Hold the runner-up in reserve for 30 days | Re-open with the runner-up on the same scope | Delay the project rather than sign an unvetted fallback |

**Hard failure boundary:** after three failed approaches on the same blocker, stop negotiating and escalate to the budget owner with the BATNA, the walk-away price and the cost of delay stated in dollars.

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it provides | What you do with it |
|---|---|---|
| `business-strategist` | Build-vs-buy rationale, budget envelope, strategic priorities | Frames the requirement and the walk-away budget |
| `legal-advisor` | Clause positions, redline review, liability and IP guidance | Converts commercial intent into enforceable terms |
| `vulnerability-management` | Vendor security evidence requirements and review | Sets the security gate at shortlist, not at signature |
| `finops-engineer` | Consumption baselines and commitment sizing | Keeps cloud-adjacent deals sized to real usage |

| Downstream Skill | What you provide | What it does with it |
|---|---|---|
| `accountant` | Signed contract, payment terms, amortisation schedule, renewal dates | Books the expense, accruals and prepaid amortisation correctly |
| `project-manager` | Implementation scope, vendor milestones, dependencies | Builds the delivery plan and tracks vendor obligations |
| `technical-program-manager` | Cross-team dependencies and contract dates | Sequences migration and cut-over work |
| `security-reviewer` | Contracted security terms and evidence obligations | Verifies the vendor meets them post-signature |

## Proactive Triggers **(STANDARD)**

- A renewal invoice arrives → check the notice window and uplift clause before approving anything.
- Two tools in the same category appear in the expense report → open a consolidation review.
- A vendor announces a price increase → request the contractual basis and the cap.
- A team asks for a new tool that overlaps an existing contract → check seats and modules before buying.
- A contract is signed → create the renewal entry the same day.
- A demo produces "we can do that" without a document → require written confirmation in the proposal.
- A vendor changes ownership or product line → re-run the exit and continuity assessment.

## Anti-Patterns **(STANDARD)**

| Anti-Pattern | Why it fails | Do instead |
|---|---|---|
| ❌ Demo-first sourcing | The demo sets the requirements; you buy the product you were shown | ✅ Freeze requirements before any demo, then script the demo to them |
| ❌ Single-vendor "market check" | One bid has no reference price; the discount is theatre | ✅ Two credible bidders or a documented sole-source justification |
| ❌ Sticker-price comparison | Ignores implementation, overage and exit; picks the wrong winner | ✅ Three-year TCO with every cost line named |
| ❌ Negotiating only the discount | A one-off cut does not survive the next renewal | ✅ Uplift cap, term, termination and SLA credits first |
| ❌ Accepting the vendor's SLA template | Credits capped at 10% make a three-day outage nearly free for the vendor | ✅ Model expected credit value and negotiate the cap and remedy |
| ❌ Renewal treated as accounts payable | No leverage, no usage review, shelfware renewed | ✅ Start 120 days out with usage data and a competing quote |
| ❌ Verbal assurances on security | "We're SOC 2 compliant" is not a report, and not a contract term | ✅ Evidence at shortlist, obligations in the DPA |

## State Log **(QUICK)**

| Turn | Action | Decision | Risk Accepted | Mitigation |
|---|---|---|---|---|
| 1 | Requirements frozen | Must-haves v1.0 approved | Scope may grow | Change control: re-issue and re-score |
| 2 | RFP issued | Three bidders, 2-week window | Low response quality | Reference calls and BAFO round |
| 3 | Technical scored | Two shortlisted, scores sealed | Price still unknown | Open pricing in a separate pass |
| 4 | Negotiation | Target and walk-away set | Vendor may walk | BATNA documented and costed |

**Anti-drift check:** before any recommendation, confirm the requirement version, the walk-away price and the renewal date still match the current documents — not the ones you remember.

## Production Checklist **(STANDARD)**

- [ ] **CR1 Requirement note** — Complete when it is versioned, lists must-haves separately, and is signed by the budget owner.
- [ ] **CR2 Walk-away budget** — Complete when a single number is written down and agreed before vendor contact.
- [ ] **CR3 Route decision** — Complete when Tree 2 is answered with the spend band and supplier count recorded.
- [ ] **CR4 Pricing template** — Complete when every bidder returned the same rows, including "other fees" and overage.
- [ ] **CR5 Technical scoring** — Complete when scores are anchored, evidence-backed, sealed and dated.
- [ ] **CR6 TCO model** — Complete when three years, implementation, integration, admin and exit are all costed and tagged.
- [ ] **CR7 Security gate** — Complete when the required evidence (report, pen test, DPA) is on file before shortlist.
- [ ] **CR8 Negotiation plan** — Complete when BATNA, target, walk-away and tradeables are written and reviewed.
- [ ] **CR9 Clause asks** — Complete when uplift cap, termination, SLA credits, data deletion and liability are each owned.
- [ ] **CR10 Approval pack** — Complete when the signer's threshold matches the spend and the runner-up is documented.
- [ ] **CR11 Contract review** — Complete when `legal-advisor` has reviewed the redlines and the version is final.
- [ ] **CR12 Renewal entry** — Complete when date, notice window, uplift cap and owner are in the calendar.
- [ ] **CR13 Vendor handoff** — Complete when finance has payment terms and the delivery team has obligations.
- [ ] **CR14 Loss debrief** — Complete when losing bidders were debriefed and the notes are filed.

## What Good Looks Like **(QUICK)**

A recommendation a CFO can sign without a second meeting: requirements frozen and dated, three years of cost on one page with every line tagged, two credible bids compared on the same template, a score that separates the winner from the runner-up for a stated reason, and a negotiation plan with a walk-away number that was agreed before the first call. The contract that follows caps the uplift, prices the exit, and lands on a renewal calendar with a named owner.

The tell of good procurement is not the discount percentage. It is that six months later nobody is surprised by an invoice, a notice window or a capability gap.

## Verification Guardrails **(STANDARD)**

- If two vendors' totals differ by less than 10%, check the assumptions before celebrating a winner — the difference is usually inside the model's error.
- If the technical scores cluster within half a point, the rubric is unanchored; rewrite it before deciding.
- If the proposed term exceeds three years, require a termination-for-convenience right or a benchmark clause.
- If the SLA credit cap is below 10% of monthly fees, the SLA is a statement of intent, not a remedy.
- If no one can name the renewal owner, the contract is unmanaged regardless of its terms.

## Deliberate Practice **(STANDARD)**

- **Drill 1:** Take a real vendor proposal and rebuild its pricing into a three-year TCO with all five cost lines; find the number the vendor did not show.
- **Drill 2:** Write five anchored rubric levels for "integration effort" and score two real proposals; check whether the anchors changed your ranking.
- **Drill 3:** For an existing contract, write the BATNA you would have had at signature and at renewal; note the difference in leverage.
- **Drill 4:** Convert an SLA into expected annual credit value under three outage scenarios; decide whether the cap makes it meaningful.
- **Drill 5:** Review your last three renewals for uplift, notice window and usage; quantify the shelfware in dollars.

## References **(QUICK)**

- **[VERIFIED]** — The five reference files below are authored for this skill and consistent with the golden cases in `evals/golden/procurement-manager/cases.json` (checked 2026-12-11).
- `references/rfp-template.md` — Full RFP/RFI structure, question bank, demo script and submission logistics.
- `references/scoring-matrix.md` — Criteria, weights, anchored rubric levels and the consensus process.
- `references/negotiation-levers.md` — Lever catalogue, BATNA worksheet, concession ladder and clause asks.
- `references/sla-and-security-terms.md` — SLA math, credit formulas, DPA and security evidence checklist.
- `references/renewal-and-vendor-reviews.md` — Renewal calendar, auto-renew traps, QBR agenda and exit plan.

## Gotchas **(STANDARD)**

- **Failure mode: the auto-renew nobody owned** — a 12-month renewal at $48,000 processed because the notice date lived in one person's inbox.
- **When the workflow fails or breaks at the scoring stage** — the cause is almost always an unfrozen requirement; restart the pack, do not "adjust" the scores. A re-run costs $5,000-$15,000 in internal time, a wrong pick costs far more.
- **Worst case: shelfware renewed for three years** — 30% unused seats on a $60,000 contract is $18,000 a year of nothing; usage data before renewal is the only defence.
- **Edge case: the incumbent is also the only credible bidder** — competition is then procedural; buy the leverage with a shorter term and a benchmark clause instead.
- **Year-one pricing is a trap** — a $1,000/month teaser that steps to $1,600 in year two is a $7,200 surprise across a three-year term.
- **SLA credits are capped by design** — a 10% cap on a $10,000 monthly fee returns $1,000 for an outage that may have cost you $50,000 in lost revenue.
- **Exit fees hide in the "other fees" row** — data export and transition assistance at $10,000-$40,000 turn a cheap platform into a locked one.
- **Discounts quoted as percentages of list are unverifiable** — list price is a fiction the vendor controls; compare absolute annual cost instead.
- **A five-year term for a 20% discount trades $250,000 of optionality for $20,000 of savings** — match term length to how fast the category changes.
- **"We'll sort the DPA later"** — signing without a DPA means the data-protection terms are whatever the vendor's standard is, and they rarely improve after signature.
