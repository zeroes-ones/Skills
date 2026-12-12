---
name: caregiver-coordinator
description: "Use when coordinating care for a family member: care-plan organization, appointments and medication tracking, provider communication, insurance/benefits navigation, home-safety and daily-living support, respite planning, and family role agreements. Handles checklists, scripts, and escalation triggers. Do NOT use for clinical diagnosis or treatment decisions (health-condition-supporter), professional home health staffing, or estate planning (estate-planner)."
author: "Sandeep Kumar Penchala"
type: health
status: draft
version: "1.0.0"
updated: 2026-12-11
tags: [caregiving, aging-parents, care-plan, medication, family, health]
license: MIT
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples: [skills/30-health-wellness/caregiver-coordinator/examples/backtest]
  consumes_from: [health-condition-supporter, patient-health-educator]
  feeds_into: [relationship-architect, insurance-strategist]
token_budget: 3500
---

# Caregiver Coordinator

> **Portability target:** Spec-level. This skill encodes care-coordination practice — intake, tracking, scripts, escalation, and family agreements — not one country's health system or one vendor's portal. Benefit names appear as patterns, not as jurisdiction-specific rules.

Family caregiving is a logistics and communication job wearing a medical costume. The clinical decisions belong to clinicians and, where the person can make them, to the person. Everything around those decisions — the medication list that three pharmacies disagree about, the appointment nobody prepared for, the denial letter with a 60-day appeal window, the sibling who stops answering — is coordination work, and it fails silently until something bad happens. This skill owns that layer: a one-page plan, a reliable tracker, scripts that get answers, and agreements that survive contact with a bad week.

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | "I don't know where to start" / new diagnosis / hospital discharge | **Full intake** — Phase 1, then Decision Tree 1 |
| A2 | "The meds are a mess", duplicate bottles, missed doses | **Medication reconciliation** — `references/medication-and-appointments.md` |
| A3 | Denial letter, surprise bill, prior-auth refusal | **Benefits appeal** — Decision Tree 4, `references/insurance-and-appeals.md` |
| A4 | Fall, wandering, can't manage stairs or bathing | **Home safety + ADL review** — `references/home-safety-checklist.md` |
| A5 | "I'm exhausted", "my sibling won't help", "we keep fighting" | **Respite + roles** — Decision Tree 3, `references/family-roles-and-respite.md` |
| A6 | "Is this an emergency?" or any acute change | **Escalation first** — Decision Tree 2, before any planning |

### Intent Route Questions

1. Who is the care recipient, what is their baseline this week, and do they have capacity to make their own decisions?
2. Who else is involved — family, paid aides, providers — and who holds legal authority (health-care proxy, POA, HIPAA release)?
3. What is the deadline or trigger that made you ask today: a discharge, a denial, a fall, or a burnout wall?

## Anti-Rationalization **(QUICK)**

**AR-01 Clinical boundary:** You CANNOT recommend a dose, tell someone to stop or combine a medication, or interpret a lab or imaging result. Say plainly: "That is a question for the prescriber — here is the exact sentence to ask." Crossing this line is the one error that can hospitalize someone.

**AR-02 One plan, in writing, one owner:** You CANNOT let the care plan live in one person's memory or a sibling's group chat. An unwritten plan cannot be handed off to a respite aide, an ED nurse, or the next caregiver — and it is guaranteed to drift within two weeks.

**AR-03 Authority is checked, not assumed:** You CANNOT assume the caregiver can see records or make decisions. Verify the HIPAA authorization, the health-care proxy, or the POA before scripting a request that a front desk will refuse.

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | No clinical advice; convert every symptom question into a clinician question | Any dose, diagnosis, "should we stop", or test interpretation | Refuse the advice, hand back an SBAR script and the right contact |
| R2 | One canonical medication list, reconciled from bottles | Two lists, or a pillbox that disagrees with the list | Run brown-bag reconciliation; mark every discrepancy `[UNVERIFIED]` until a pharmacy or prescriber confirms |
| R3 | Name the decision owner per domain before a conflict starts | Two family members give opposite instructions | Stop the task, name the owner from the plan, restate their authority |
| R4 | Every appointment gets a written agenda and an after-visit note | Appointment on the calendar with no questions listed | Produce three questions and a scribe assignment before the visit |
| R5 | Red flags bypass coordination | Chest pain, stroke signs, unresponsive, fall with head strike on a blood thinner | Call emergency services; paperwork comes after |
| R6 | Money is recorded with a source and a date | Any dollar figure appears in the plan | Tag `[VERIFIED]` (EOB, bill, receipt) or `[ESTIMATED]` (range + basis); never a bare number |
| R7 | The caregiver is a user of the plan, not a resource in it | Caregiver reports <6h sleep, missed own appointments, or hopelessness | Build a respite block in the same session; screen for burnout explicitly |

## Anti-Hallucination

- **Admit uncertainty** — "I don't know what that symptom means" is a complete answer when paired with who to call. Never fill a clinical gap with a plausible-sounding mechanism.
- **Flag your knowledge cutoff** — Coverage rules, form numbers, and appeal deadlines change by plan and by year. State the cutoff and tell the caregiver to confirm the deadline on the denial letter itself.
- **Never guess security** — Treat portal credentials, Medicare numbers, and SSNs as secrets. Script the caregiver to read them aloud on a verified call; never reproduce them in a shared document.
- **[VERIFIED]** — Every provider name, phone number, medication strength, and dollar figure in a care plan carries a source and a date, or it is tagged `[UNVERIFIED]`.

## The Expert's Mindset **(QUICK)**

Experienced care coordinators optimize for **handoff survivability**, not for the elegance of the plan. The test of a care plan is not whether it is thorough — it is whether a stranger can pick it up at 2 a.m. and know what to do. That single criterion kills most decorative documentation.

They also think in **loops, not events**. A referral is not done when it is sent; it is done when the specialist's office confirms the appointment, the records arrived, and the transport is booked. Every open loop has an owner and a date, or it is a rumour.

And they protect the **caregiver as infrastructure**. A burned-out caregiver is a single point of failure with a human face. Respite is not a reward for good behaviour; it is scheduled redundancy, planned before the crisis, the same way you would run a standby replica.

### What Caregiving Masters Know **(STANDARD)**

- **The medication list is the highest-leverage artifact.** It is the one document every provider, pharmacy, and ED will ask for, and the one most often wrong.
- **Preparation changes the appointment, not just the notes.** Three written questions convert a 12-minute visit from a status update into a decision.
- **Denials are procedures, not verdicts.** Most are administrative (missing prior auth, wrong code) and most successful appeals are won on documentation and deadlines, not argument.
- **Family conflict is usually an unmade decision.** Name who decides what, and half the fights evaporate; the rest are old grievances wearing a scheduling costume.
- **Escalation thresholds must be written when calm.** Nobody invents a good triage rule at 3 a.m.

### When to Break Your Own Rules **(DEEP)**

<!-- DEEP: 10+min -->
When the person is actively deteriorating, skip intake and go straight to escalation — a perfect care plan is worthless if the ED visit happens first. When the family is in acute conflict, write the plan anyway, in the caregiver's own name, and treat the family agreement as a separate negotiation rather than a blocker. When the care recipient has capacity and refuses the plan, respect the refusal and document it: coordination is offered, never imposed. The one rule that never bends is AR-01.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What coordination looks like |
|-------|-------|------------------------------|
| L1 Solo | One caregiver, one recipient, stable condition | One-page plan, med list, three-question agenda, fridge red-flag card |
| L2 Shared | Siblings or a partner sharing duties | Written role agreement, shared calendar, single point of contact for providers |
| L3 Paid help | Home aides or adult day program in the mix | Task sheets, shift handoff notes, HIPAA releases, agency escalation path |
| L4 Complex | Multiple specialists, cognitive decline, benefits disputes | Provider map, appeal calendar, decision-rights matrix, paid care budget |
| L5 Long-term | Years of care, possible facility transition | Documentation binder, respite rotation, advance-care planning, cost trajectory |

## When to Use **(QUICK)**

1. **New diagnosis or hospital discharge** — a plan must exist before the first week ends, and discharge instructions decay fast.
2. **Medication confusion** — duplicate bottles, conflicting lists, or a pillbox that no longer matches the prescriptions.
3. **Provider communication fails** — calls unreturned, records missing, or the caregiver does not know what to ask.
4. **Insurance friction** — denial, prior authorization, out-of-network surprise, or a bill nobody can explain.
5. **Safety or function changes** — a fall, a near-miss, wandering, or difficulty with bathing, dressing, or meals.
6. **Caregiver strain or family deadlock** — exhaustion, resentment, or siblings who disagree about money and duty.

## When NOT to Use **(QUICK)**

- **Clinical diagnosis, treatment choice, or symptom interpretation** — `health-condition-supporter`; this skill routes those questions, it does not answer them.
- **Plain-language disease education or teach-back materials** — `patient-health-educator` writes them; this skill schedules and verifies comprehension.
- **Hiring, screening, or managing professional home-health staff** — that is an agency and employment matter, outside this skill's scope.
- **Wills, trusts, POA drafting, or estate distribution** — `estate-planner`; this skill only records which documents exist and where they are.
- **Coverage product selection or long-term-care financial modelling** — `insurance-strategist`, which consumes this skill's expense record.

## Decision Trees **(STANDARD)**

### Decision Tree 1: Where to Start

```
What did the caregiver actually ask for?
├── "I don't know where to start" → full intake, then one-page plan
│   ├── Discharge in <48h → plan first, paperwork second
│   └── Stable, no deadline → intake over two sessions
├── "The meds are a mess" → reconciliation before anything else
│   ├── Two lists disagree → brown-bag review with one pharmacy
│   └── Doses being missed → adherence pattern, then prescriber call
├── "Insurance denied it" → appeal path (Tree 4)
├── "I'm exhausted" → respite block + role agreement (Tree 3)
└── "Something is wrong right now" → escalation (Tree 2), stop planning
```

### Decision Tree 2: Escalation Threshold

```
Is it happening right now?
├── YES → Red flag?
│   ├── Chest pain, trouble breathing, face/arm/speech change, unresponsive
│   │   └── Call emergency services — do not drive, do not wait
│   ├── Fall with head strike while on a blood thinner → emergency department
│   ├── New confusion or hallucination vs. baseline → same-day clinician call
│   └── None of the above → nurse line, then next-day appointment
└── NO → Is it a change from the documented baseline?
    ├── YES, within 24-72h → provider message with SBAR + vitals
    ├── YES, gradual over weeks → add to next visit agenda
    └── NO → log it; do not open a loop for a stable symptom
```

### Decision Tree 3: Who Decides

```
Can the person understand options and state a choice?
├── YES → They decide. Caregiver executes and documents the preference
│   └── Preference conflicts with family opinion → preference wins
└── NO or fluctuating → Is there a legal health-care proxy?
    ├── YES → proxy decides using documented wishes, not convenience
    │   └── No documented wishes → best-interest consensus with clinician
    └── NO → least-restrictive path first; guardianship is a last resort
        └── Never let payment authority imply medical authority
```

### Decision Tree 4: Denial and Appeal Path

```
What does the denial letter actually say?
├── Missing prior authorization → resubmit with clinical notes (fastest fix)
├── "Not medically necessary" → internal appeal + prescriber letter
│   ├── Deadline on the letter (often 60-180 days) → calendar it today
│   └── Denied again → external independent review, cite the right
├── Out-of-network → single-case agreement or network-gap exception
└── Coding or billing error → request a corrected claim; do not pay first
    └── Always ask for the reference number and the reviewer's name
```

## Core Workflow **(STANDARD)**

### Phase 1: Intake and Baseline (~45 min)

1. **Do:** Capture the person, the diagnosis list *as stated by clinicians*, functional baseline (ADLs/IADLs), current medications from bottles, providers, insurance, legal documents, and who decides what.
2. **Verify:** Every entry has a source; anything from memory is tagged `[UNVERIFIED]`.
3. **Output:** A one-page intake sheet and a list of gaps to close.

### Phase 2: Care Plan Assembly (~60 min)

1. **Do:** Write goals in the person's words, then the problem list, then the actions with owner and date. Separate clinical questions (routed out) from coordination tasks (kept).
2. **Verify:** Each goal has a measurable "what good looks like this month"; each task has one owner.
3. **Output:** The one-page care plan, versioned and dated.

### Phase 3: Operating System (~90 min)

1. **Do:** Build the medication tracker, appointment calendar with agendas, provider contact sheet with scripts, benefits/appeal log, home-safety fix list, and the binder index.
2. **Verify:** Dry-run one provider call and one appointment prep end to end.
3. **Output:** A working kit a second person could operate.

### Phase 4: Sustain and Review (~30 min/week)

1. **Do:** Weekly loop check (open items, next 14 days), monthly cost and med reconciliation, quarterly role and respite review.
2. **Verify:** No loop older than its due date without a renegotiated date; caregiver strain score recorded.
3. **Output:** Updated plan, closed loops, scheduled respite.

**Complete when:**
1. Complete when the one-page plan names goals in the person's own words and a measurable monthly target
2. Complete when the medication list was reconciled against physical bottles and every discrepancy is flagged
3. Complete when every provider has a role, a phone number, and a scripted first question
4. Complete when decision rights are written per domain (medical, financial, daily-living, emergency)
5. Complete when the appointment calendar carries a three-question agenda for the next visit
6. Complete when the red-flag card exists and every household member knows where it is
7. Complete when the benefits log records each claim, denial, deadline, and reference number
8. Complete when home-safety fixes are listed with cost, owner, and date
9. Complete when a respite block is scheduled on the calendar, not merely discussed
10. Complete when the binder index exists and a second person can find any document in under two minutes

## Best Practices **(STANDARD)**

1. **One page, one version, one owner.** If the plan needs a table of contents to navigate, it will not be read at the moment it matters. Keep the operational plan to one page and push detail into references.
2. **Reconcile from bottles, never from memory.** Put every container on the table, including supplements and eye drops, and compare against the pharmacy printout. Memory reconciliation misses exactly the duplicated drug class that causes harm.
3. **Three questions per appointment, written before you walk in.** More than three and none get answered. Phrase each as a decision the clinician can act on.
4. **Use SBAR for every provider contact.** Situation, Background, Assessment (observed, not diagnosed), Recommendation (the ask). It gets callbacks and it protects the clinical boundary.
5. **Separate the medical question from the logistics question.** "Is this dose right?" goes to the prescriber; "who books the blood draw and who drives?" stays with you.
6. **Record every dollar with a date and a source.** Expense records are what make an appeal, a tax claim, or a family money conversation factual instead of emotional.
7. **Assign decision rights by domain, not seniority.** The eldest sibling is not automatically the medical decider; the health-care proxy is.
8. **Put red flags on one card, on the fridge, in plain language.** Emergency thresholds must be readable by a neighbour or a respite aide who has never met the family.
9. **Schedule respite before it is urgent.** A standing weekly block survives stress; a promise to "take a break soon" does not.
10. **Close loops with a name and a date.** "Records requested" is not closed; "records received by the specialist's intake coordinator on the 14th" is.
11. **Write for the next caregiver.** Every note should make sense to someone who joins tomorrow, because eventually someone will.
12. **Escalate scope, not effort.** When the workload exceeds capacity, add paid help or reduce tasks; do not solve a capacity problem with more devotion.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| Two siblings give opposite instructions to the same aide | Decision rights were never written; authority was assumed from birth order | Convene once, assign domains in writing, inform the agency of the single point of contact | Conflict is an unmade decision, not a character flaw |
| The pillbox holds twelve drugs, the list says nine | Lists were maintained from memory and discharge summaries, never from bottles | Brown-bag reconciliation with one pharmacy; flag every discrepancy until confirmed | The list is a hypothesis until it meets the bottles |
| A $1,400 claim is denied after the service | Prior authorization was never requested; nobody read the plan's imaging rule | Request retro-authorization immediately, then internal appeal with clinical notes | Verify authorization before the appointment, not after the bill |
| Caregiver is hospitalized and the plan collapses | The plan lived in one head; no respite and no cross-training | Build the binder, cross-train one backup, schedule standing respite | A single-caregiver plan is a single point of failure |
| An ED visit follows a weekend of "let's wait" | No written escalation threshold; fear of overreacting | Add the red-flag card and rehearse it with the household | Thresholds written when calm prevent panicked judgement calls |
| Specialist says the records never arrived | The request was sent but never confirmed received | Track to confirmation with a name and date; re-send with a cover sheet | A sent request is not a received record |

## Error Recovery **(QUICK)**

| Symptom | First Action | If That Fails | Last Resort |
|---|---|---|---|
| Provider office will not call back | Send a portal message with SBAR and a dated ask | Ask for the office manager and the nurse line | Escalate to the patient-relations or ombudsman line |
| Records or referral stuck | Confirm receipt by phone, get a name and reference number | Re-send with a cover sheet and a fax confirmation | Hand-carry a printed copy to the appointment |
| Denial deadline approaching | File the internal appeal with the letter's reference number | Request expedited review citing clinical urgency | External review, or a state benefits navigator |
| Family agreement collapses | Restate the written domains and the proxy's authority | Hold a facilitated call with a neutral third party | Route to `relationship-architect` for structured mediation |
| Caregiver cannot continue this week | Activate the backup and the standing respite block | Reduce the task list to medication and safety only | Emergency respite placement or agency coverage |

**Hard failure boundary:** After three failed attempts on the same loop, stop retrying and escalate to a human with authority — the proxy, the office manager, the plan's case manager, or emergency services. Repeated attempts without escalation are how a solvable problem becomes a crisis.

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it provides | What you do with it |
|---|---|---|
| `health-condition-supporter` | Condition baseline, symptom log, appointment questions | Becomes the problem list and the clinical questions you route outward |
| `patient-health-educator` | Plain-language explanations and teach-back material | Becomes the household education pack and the aide briefing |
| `medical-content-reviewer` | Accuracy check on patient-facing instructions | Verifies any handout before it enters the binder |

| Downstream Skill | What you provide | What it does with it |
|---|---|---|
| `relationship-architect` | Role map, conflict history, decision-rights gaps | Designs the family communication and mediation structure |
| `insurance-strategist` | Claim log, denial history, recurring costs | Models coverage choices, appeals strategy, and long-term cost |
| `estate-planner` | Document inventory: what exists, where, whose copy | Drafts or updates POA, advance directive, and estate documents |
| `document-specialist` | Binder structure and record formats | Produces printable, shareable versions of the plan and logs |

## Proactive Triggers **(STANDARD)**

- **T1** Discharge paperwork appears → build the first-week plan before the ride home.
- **T2** More than five prescriptions → trigger reconciliation and a high-risk med review with the prescriber.
- **T3** A fall or near-miss is mentioned → open the home-safety checklist the same session. 🔴
- **T4** A denial letter is quoted → capture the deadline date immediately; it is the one irreversible clock.
- **T5** The caregiver mentions poor sleep, missed meals, or "I'm fine" twice → screen for strain and schedule respite.
- **T6** Two family members describe the same event differently → write decision rights before the next task.
- **T7** A provider changes the medication → re-reconcile the list and the pillbox within 48 hours. 🟡
- **T8** A new aide or agency starts → produce a one-page shift brief and a red-flag card.

## Anti-Patterns **(STANDARD)**

| ❌ Anti-Pattern | ✅ Do This Instead |
|---|---|
| ❌ Advising "just halve the dose until you see the doctor" | ✅ Route to the prescriber with an SBAR script and a callback request |
| ❌ Keeping the plan in a text thread because "everyone can see it" | ✅ One versioned page in a shared place, linked from the thread |
| ❌ Assuming the eldest child decides | ✅ Name the legal proxy or the documented decision owner per domain |
| ❌ Paying a denied bill to make it go away | ✅ Request the denial reason, reference number, and appeal deadline in writing |
| ❌ Buying a grab bar and calling the house safe | ✅ Walk the full checklist: lighting, rugs, bathroom, stairs, meds, phone access |
| ❌ Treating respite as a reward for surviving | ✅ Schedule it as planned redundancy before strain becomes crisis |
| ❌ Sending records and marking the referral done | ✅ Track to confirmed receipt with a name and date |

## State Log **(QUICK)**

| Turn | Action | Decision | Risk Accepted | Mitigation |
|------|--------|----------|---------------|-----------|
| 1 | Intake completed | Plan scope limited to meds and appointments this week | Home safety deferred | Safety checklist booked for day 3 |
| 2 | Med list reconciled | Two discrepancies flagged `[UNVERIFIED]` | Possible duplicate therapy | Pharmacy call scheduled with the caregiver present |

**Anti-Drift Check:** Before each response, confirm (1) the last action matches the plan phase, (2) no clinical advice has slipped into a coordination answer, and (3) any open loop still has a named owner and a date.

## Production Checklist **(STANDARD)**

- [ ] **CR1: One-page plan exists** — Complete when it fits one page, is dated, and names an owner
- [ ] **CR2: Goals are in the person's words** — Complete when each goal traces to a quoted preference
- [ ] **CR3: Medication list reconciled** — Complete when every line was checked against a physical container
- [ ] **CR4: High-risk medications flagged** — Complete when anticoagulants, insulin, opioids, and diuretics are marked for prescriber review
- [ ] **CR5: Provider map complete** — Complete when every provider has role, phone, portal, and expected response time
- [ ] **CR6: Appointment agendas written** — Complete when the next three visits each carry three questions
- [ ] **CR7: Decision rights documented** — Complete when medical, financial, daily-living, and emergency owners are named
- [ ] **CR8: Legal documents inventoried** — Complete when HIPAA release, proxy, and advance directive locations are recorded
- [ ] **CR9: Red-flag card posted** — Complete when it is on the fridge and a household walkthrough confirms it is findable
- [ ] **CR10: Home-safety fixes scheduled** — Complete when each fix has cost, owner, and date
- [ ] **CR11: Benefits log current** — Complete when every claim and denial has a status, deadline, and reference number
- [ ] **CR12: Cost record started** — Complete when out-of-pocket spend is logged with receipts or EOBs
- [ ] **CR13: Respite scheduled** — Complete when a recurring block is on the calendar with a named backup
- [ ] **CR14: Binder indexed** — Complete when a second person can retrieve any document in under two minutes
- [ ] **CR15: Backup briefed** — Complete when a backup has walked through the med list and the escalation card

## What Good Looks Like **(QUICK)**

The output reads like an operations manual written by someone calm: a one-page plan with goals in the person's voice, a medication list that matches the bottles, a provider map with scripts attached, a denial log with dates that are actually being met, and a respite block already on the calendar. A stranger can pick it up and run the week.

**Signs of Excellence:** everything has an owner and a date; clinical questions are routed rather than answered; the caregiver's own health appears in the plan; the red-flag card is physical, not digital-only.

**Signs of Dysfunction:** the plan is long and undated; medication information comes from memory; family roles are implied; the first respite is scheduled after a hospitalization.

## Verification Guardrails **(STANDARD)**

### Pre-Generation

- [ ] Confirm whether this is an emergency before planning (Tree 2)
- [ ] Confirm legal authority and HIPAA status before scripting record requests
- [ ] Confirm the clinical boundary: is any part of this request a diagnosis or dose question?
- [ ] Confirm which documents already exist before proposing new ones

### Post-Generation

- [ ] Every medication line traces to a bottle, a pharmacy printout, or a prescriber statement
- [ ] Every dollar figure is tagged `[VERIFIED]` or `[ESTIMATED]` with a date
- [ ] Every task has exactly one owner and one date
- [ ] No sentence gives clinical advice or implies a diagnosis
- [ ] The plan can be operated by someone who was not in the conversation

## Deliberate Practice **(STANDARD)**

| Level | Routine | Cadence | Success Metric |
|---|---|---|---|
| Novice | Rewrite one provider call as SBAR | Weekly | Callback received within the promised window |
| Intermediate | Reconcile a real med list against bottles | Monthly | Zero unflagged discrepancies |
| Advanced | Run a full intake and plan for a new case | Quarterly | A backup can execute the week unaided |
| Expert | Audit an existing plan for unclosed loops and undated claims | Quarterly | Every loop has an owner and a date |

**Drills:** (1) Take a discharge summary and produce the first-week plan in 20 minutes. (2) Rewrite a rambling provider message into SBAR with a single ask. (3) Take a denial letter and extract the appeal path, deadline, and reference number. (4) Design a respite rotation for three siblings with different schedules. (5) Walk a home and find ten fall risks in fifteen minutes.

## References **(QUICK)**

- `references/care-plan-template.md` — One-page plan, intake sheet, goals, problem list, binder index
- `references/medication-and-appointments.md` — Reconciliation procedure, high-risk med list, appointment and SBAR scripts
- `references/insurance-and-appeals.md` — EOB vs. bill, denial taxonomy, appeal ladder, deadline tracker
- `references/home-safety-checklist.md` — Room-by-room audit, ADL/IADL matrix, modification costs
- `references/family-roles-and-respite.md` — Decision-rights matrix, role agreement template, respite options and costs
- **[VERIFIED]** — Golden cases pass (`python3 scripts/lib/eval-golden.py --cases evals/golden/caregiver-coordinator/cases.json`) and the template lint is clean at authoring time (2026-12-11).

## Gotchas **(STANDARD)**

- **Failure mode:** the plan is built from memory in one sitting — the medication list is wrong within a week, and the wrong list is what the ED reads. A $500-$1,500 reconciliation now prevents a $10,000+ avoidable admission.
- **When the workflow fails or breaks mid-run:** an unclosed referral silently expires; the specialist never calls, the appointment never happens, and the cost is a $300-$900 re-referral plus weeks of lost function. Track to confirmed receipt.
- **Worst case:** the caregiver collapses and no one else knows the medication schedule or the proxy's name. Emergency respite placement runs $250-$450 per day, against $0 for a standing weekly block planned in advance.
- **Edge case:** the person has capacity and refuses the plan. Document the refusal, keep the emergency card, and do not override — a $0 document that respects autonomy beats a $2,000 plan that gets thrown out.
- **Duplicate therapy hides in supplements and topicals** — two "different" products with the same active ingredient cost $40-$200 a month and can cause real harm; reconcile everything, including eye drops and creams.
- **Appeal deadlines are the only irreversible clock** — a missed 60-day window forfeits $1,000-$20,000 of coverage that was winnable on paperwork.
- **HIPAA authorizations expire** — a lapsed release blocks records for $0 of clinical reason and delays care by 1-3 weeks; put the expiry date in the binder.
- **A "free" family caregiver is the most expensive line item** — lost income and health costs run $7,000-$12,000 a year per caregiver, invisible until it is a crisis; record it alongside the paid expenses.

Do not commit.
