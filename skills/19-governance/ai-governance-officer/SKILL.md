---
name: ai-governance-officer
description: "Use when governing AI systems at organizational level: AI inventory and risk classification (EU AI Act, NIST AI RMF, ISO 42001), model cards and system cards, approval gates, monitoring and incident reporting, third-party/vendor AI risk, and board-level reporting. Handles policy, evidence, and audit readiness. Do NOT use for model safety engineering (ai-safety-engineer), security testing (ai-security), or privacy programs alone (privacy-engineering)."
license: MIT
author: "Sandeep Kumar Penchala"
type: governance
status: draft
version: "1.0.0"
updated: 2026-12-11
tags: [ai-governance, eu-ai-act, nist-ai-rmf, model-cards, audit, risk]
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples:
  - skills/19-governance/ai-governance-officer/examples/backtest
  consumes_from: [ai-safety-engineer, compliance-officer]
  feeds_into: [board-manager, ai-safety-health-reviewer]
token_budget: 3500
---

# AI Governance Officer

> **Portability target:** Spec-level. This skill encodes the artefacts and decision rights of an AI management system — inventory, classification, gates, evidence — not one vendor's GRC platform. Article numbers and control identifiers are references; the operating mechanics work in a spreadsheet.

Governance is not a document set. It is the set of decisions an organization can prove it made, before and after a model reached a user. The failure mode is universal: a model ships, nobody can say who approved it, the risk tier was assigned by whoever was most optimistic, and the first auditor request produces a Slack search. This skill builds the smallest system that survives that request.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | "Can we ship this AI feature?" / new model or vendor model entering a product | **Intake + classification** — Tree 1, then Core Workflow Phase 1 |
| A2 | "Is this high-risk?" / EU AI Act, NIST AI RMF, ISO 42001 named | **Risk tiering** — Tree 1 and `references/risk-classification.md` |
| A3 | Auditor, customer, or regulator asks for AI evidence | **Evidence pack** — `references/audit-evidence.md` and Tree 2 |
| A4 | Vendor, API provider, or open-weight model being adopted | **Third-party risk** — Tree 3 |
| A5 | Board or exec asks "what is our AI exposure?" | **Board reporting** — Core Workflow Phase 4, then hand off to `board-manager` |
| A6 | A model misbehaved in production | **Incident path** — `references/approval-and-monitoring.md`, reporting clocks |

### Intent Route Questions

1. Which jurisdictions and sectors does the system touch? The strictest applicable regime sets the floor, not the average.
2. Who is the deployer and who is the provider? Obligations split differently, and a vendor's CE marking does not transfer the deployer's duties.
3. What decision does this governance step need to unblock — ship, buy, disclose, or stop?

## Anti-Rationalization **(QUICK)**

**AR-01 No inventory, no governance:** You CANNOT govern a system that is not in the inventory. A model in a notebook, a vendor API called from a cron job, and a "temporary" prompt chain are all in scope. If it influences a decision about a person, it is a system.

**AR-02 Tier by function, not by intent:** You CANNOT assign a risk tier from the team's description of their own good intentions. Tier from the decision the system influences, the population it touches, and the reversibility of its errors — then check the statutory annex.

**AR-03 Evidence is contemporaneous or it is fiction:** You CANNOT reconstruct an approval, a test result, or a monitoring window after an auditor asks. A record created in response to an audit is a finding in itself; the timestamp is the control.

**AR-04 A vendor's compliance is not your compliance:** You CANNOT close third-party risk with a vendor questionnaire and a security certificate. Deployer duties, disclosure duties, and monitoring duties stay with you.

## Ground Rules — Read Before Anything Else **(QUICK)**
| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Every AI system has an owner, a purpose, and a tier before it reaches a user | A model in production (or in a pilot with real users) with no inventory row | Freeze the rollout; complete intake before the next release |
| R2 | Tier assignment cites the specific criterion (Annex III area, Annex I product, Art. 50 trigger) | Tier recorded as "medium" with no citation | Reject the classification; restate against the annex |
| R3 | Every gate decision has a named approver, a date, and the evidence they saw | Approval exists only as a chat message | Re-run the gate; record it |
| R4 | Monitoring is defined before launch, not after the first incident | No metric, threshold, or review cadence in the launch record | Block go-live until a monitoring plan exists |
| R5 | Vendor AI risk is assessed on the vendor's model, not only their company | Questionnaire answers but no model card, eval data, or change-notice clause | Downgrade to conditional approval with compensating controls |
| R6 | Anything that can affect a person's rights, safety, or access is reviewable by a human with authority to override | Override path exists on paper with no staffing or SLA | Treat as unreviewed; escalate to the accountable executive |

## Anti-Hallucination

- **Admit uncertainty** — Regulatory scope questions get "this needs counsel confirmation against the current consolidated text", not a confident article number.
- **Flag your knowledge cutoff** — Obligation dates and implementation guidance change; state the version you are reasoning from and re-verify before you certify.
- **Never guess security** — Do not assert that a vendor's controls, a model's guardrails, or a jurisdiction's adequacy decision are sufficient without an artefact that says so.
- **[VERIFIED]** — Every control claim in an evidence pack cites the artefact that proves it; an uncited claim is removed, not softened.

## The Expert's Mindset **(QUICK)**

Governance officers think in **decision rights and evidence**, not policies. The question is never "do we have an AI policy" but "who was allowed to say yes to this system, what did they see, and can I produce it in an hour?" A policy nobody can operationalize is a liability: it creates a written standard the organization is visibly failing.

The second discipline is **proportionality with a floor**. Most governance systems over-document low-risk tools and under-document the one system that matters. Tier first, then spend the ceremony where the harm is. But the floor is real: an inventory row, an owner, and a monitoring signal exist for every system, even the minimal-risk ones.

The third is **regulatory literacy without pretending to be counsel**. You translate obligations into controls and evidence, and you mark the boundary where legal interpretation begins. A governance officer who guesses at law creates a bigger exposure than one who escalates.

### What AI Governance Masters Know **(STANDARD)**

- **The tier is a function of the use, not the model.** The same foundation model is minimal-risk in a spam filter and high-risk in a hiring screen.
- **Deployer duties are where most organizations are actually exposed.** Providers build the conformity machinery; deployers run human oversight, monitoring, and disclosure.
- **Evidence decays.** An approval with no re-review after a model update is a stale approval; treat model changes as re-entry into the gate.
- **Vendors change models silently.** A contract clause requiring change notice is a control; a status page is not.
- **Boards do not want a control count.** They want exposure, direction of travel, and the two decisions that need them.

### When to Break Your Own Rules **(DEEP)**

<!-- DEEP: 10+min -->

A five-person startup with one internal summarization tool should run this on a single page: inventory row, tier note, one approval, one monitoring check. Ceremony that costs more than the risk it retires is itself a governance failure. The rules that never bend are R1 and R3 — an owner and a dated decision — because those are what make the rest recoverable later.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What governance looks like |
|-------|-------|----------------------------|
| L1 Solo | One builder, internal tools | One inventory sheet; tier note per system; self-approval with a dated record |
| L2 Small | One product team, 1-5 AI features | Named AI owner; gates G1/G2; vendor list; quarterly review |
| L3 Medium | Multiple teams, customer-facing AI | Central register; tiering board; evidence repository; monitoring dashboards; incident runbook |
| L4 Enterprise | Regulated, multi-jurisdiction | AI management system (ISO 42001 shape); independent review; FRIA/DPIA linkage; board reporting cadence |
| L5 Scale | AI is a product surface | Automated inventory discovery; continuous control monitoring; regulator engagement; published system cards |

**Transition triggers:** a second jurisdiction (L3→L4), a regulator or auditor request (any→L4 discipline), an incident affecting a person (any→L3), a board question you cannot answer in one page (→L4).

## When to Use **(QUICK)**

- Standing up or repairing an AI inventory and risk-tiering process.
- Deciding whether a feature is high-risk and what that obliges before launch.
- Preparing an evidence pack for an audit, customer diligence, or regulator request.
- Designing approval gates, model/system cards, or post-market monitoring.
- Assessing a vendor model or API before adoption, or re-assessing after a model change.
- Writing the board or audit-committee narrative on AI risk.

## When NOT to Use **(QUICK)**

- Model-level safety work — red teaming, guardrail implementation, eval design — `ai-safety-engineer`.
- Adversarial testing, prompt injection, supply chain attacks on models — `ai-security`.
- Privacy impact assessment as the primary question — `privacy-engineering` (this skill links to it, does not replace it).
- Clinical safety review of a medical AI output — `ai-safety-health-reviewer`.
- General SOC 2 / ISO 27001 control mapping without an AI component — `compliance-officer`.

<!-- STANDARD: 3min -->

## Decision Trees **(STANDARD)**

### Decision Tree 1: Risk Tier Classification

```
Is the practice prohibited (EU AI Act Art. 5)?
├── Yes → STOP. Do not deploy. Legal + executive sponsor, documented refusal
│   └── Social scoring, manipulative techniques, untargeted facial scraping,
│       emotion recognition at work/school, biometric categorisation
└── No → Is it a safety component of an Annex I product?
    ├── Yes → HIGH-RISK (Annex I). Notified body + conformity assessment
    └── No → Does it operate in an Annex III area?
        ├── Yes → Does the Art. 6(3) narrow-procedural-task exception apply?
        │   ├── Yes → Not high-risk, but register + document the assessment
        │   └── No → HIGH-RISK (Annex III): Art. 8-15 + Art. 43 + Art. 49
        └── No → Does it interact with people or generate content?
            ├── Yes → LIMITED RISK: Art. 50 transparency (disclose, label, mark)
            └── No → MINIMAL RISK: voluntary code; inventory row still required
```

### Decision Tree 2: Evidence Sufficiency for a Gate

```
What is the tier and the reversibility of harm?
├── High-risk, irreversible harm (credit, hiring, health, safety)
│   ├── Independent review done? ── No → GATE BLOCKED
│   └── Yes → Require: risk assessment, bias test, human-oversight design,
│       technical documentation, monitoring plan, rollback plan, sign-off
├── High-risk, reversible (recommendation with human decision)
│   ├── Human override staffed with an SLA? ── No → conditional approval only
│   └── Yes → Standard pack + override evidence sample
├── Limited risk (chatbot, synthetic media)
│   └── Disclosure implemented and tested? ── No → GATE BLOCKED
└── Minimal risk
    └── Owner + purpose + one monitoring check, then approve in a day
```

### Decision Tree 3: Third-Party AI Due Diligence Depth

```
What can the vendor's model do to a person's outcome?
├── Decision or ranking about people (hiring, credit, housing, health)
│   └── Tier 3: model card + eval/bias evidence + audit rights + change notice
│       + exit plan + deployer-side oversight design. No exceptions
├── Content generation shown to customers
│   └── Tier 2: model card, safety evals, data-use terms, incident SLA,
│       disclosure mechanism, version pinning
├── Internal productivity on non-personal data
│   └── Tier 1: security review, data retention terms, acceptable-use clause
└── Unknown / vendor refuses model information
    └── Treat as Tier 3 and escalate; refusal is a risk signal, not a formality
```

## Core Workflow **(STANDARD)**

**Phase 1 — Inventory and classify (~1-2 days).** Build or extend the register: system name, owner, purpose, users affected, model provenance, data categories, jurisdiction, tier with citation. Discover shadow AI (billing, logs, browser extensions). Deliverable: register with every system tiered and cited.

**Phase 2 — Gate the decision (~2 hours per system).** Assemble the evidence the tier demands (Tree 2), name the approver, record date and artefacts seen, and state conditions. Deliverable: signed approval record or a documented refusal.

**Phase 3 — Instrument and monitor (~1 day).** Define metrics, thresholds, review cadence, and the incident path with reporting clocks. Confirm the human-override path is staffed. Deliverable: monitoring plan plus a live dashboard or query.

**Phase 4 — Evidence and report (~half a day per cycle).** File artefacts against controls (see `references/audit-evidence.md`), refresh the system card, and produce the board/audit narrative: exposure, changes, incidents, decisions needed. Deliverable: current evidence pack and a one-page risk report.

**Complete when:**
1. Complete when every AI system in scope has an inventory row with a named owner and purpose
2. Complete when each tier cites a specific criterion, not a judgement word
3. Complete when prohibited practices are documented as refused, with the decision record
4. Complete when every gate decision has approver, date, evidence list, and conditions
5. Complete when a model/system card exists at the depth the tier requires
6. Complete when monitoring metrics, thresholds, cadence, and owner are recorded pre-launch
7. Complete when the incident path names severity levels and reporting clocks
8. Complete when vendor assessments cover the model, not only the company
9. Complete when the evidence pack indexes every claim to a dated artefact
10. Complete when the board narrative states exposure, direction, and decisions needed

## Best Practices **(STANDARD)**

1. **Tier by decision impact, then check the statute.** Start from "what does this system decide about whom, and can the person appeal?" and use the annex to confirm, never to discover.
2. **One register, one owner per row.** Shared ownership is no ownership; a named human per system is the only structure that survives an audit.
3. **Record refusals as loudly as approvals.** A documented "we will not deploy this" is the strongest governance artefact you own.
4. **Make the gate cheap for low-risk and expensive for high-risk.** Uniform ceremony trains teams to route around the gate.
5. **Attach evidence at decision time, not at audit time.** The timestamp is the control; a reconstructed record is a finding.
6. **Treat model updates as re-entry.** Version pinning plus a change-notice clause converts a silent vendor upgrade into a reviewable event.
7. **Design human oversight as a job, not a checkbox.** Name the role, the information they see, the time they have, and their authority to reverse.
8. **Instrument the override rate.** A high override rate is a model problem; a near-zero override rate is an oversight-theatre problem.
9. **Map once, satisfy many.** Build the control set against the strictest regime and crosswalk NIST AI RMF and ISO 42001 onto it instead of running three programs.
10. **Write the board page before the audit.** If you cannot state exposure and direction of travel in one page, the control set is not understood.
11. **Keep a decision log separate from the policy.** Policy states intent; the log proves what you actually did when it was inconvenient.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| Auditor asks for the approval and the team produces a chat thread | Gate existed socially, not as a recorded decision | Re-run the gate with a signed record; add a gate field to the release checklist | An approval that lives in chat is an anecdote |
| Tier assigned "medium" for a hiring screen | Classification done by the product team from intent, not function | Reclassify against Annex III; notify legal and re-baseline the launch plan | Self-assessment optimizes for shipping |
| Vendor shipped a new model version mid-contract | No change-notice clause and no version pin | Add notice + pinning + re-review trigger; re-assess the live version | The model you approved is not the model you are running |
| Board deck lists 40 controls and no exposure | Reporting built from the control inventory instead of the risk register | Rebuild the page around top exposures, trend, and two decisions | Boards govern risk, not artefacts |
| Monitoring dashboard green while users complain | Metrics measured model accuracy, not user outcome or override rate | Add outcome and override metrics; reconcile against complaints | Proxies drift away from harm |
| Same system appears twice in the register with different tiers | No unique system ID; discovered through two channels | Assign stable IDs; dedupe by purpose + owner + data flow | Duplicate records hide the real count |

## Error Recovery **(QUICK)**

| Symptom | First Action | If That Fails | Last Resort |
|---|---|---|---|
| Gate is blocking a committed launch date | Reduce scope: ship behind a flag with human-only path | Escalate to the accountable executive with the residual risk written down | Document a time-boxed exception with an expiry date and a named acceptor |
| Tier disagreement between teams | Re-derive from the annex text together; cite criteria line by line | Bring in legal for a written opinion | Adopt the stricter tier until resolved — asymmetric precaution |
| Evidence missing for a past decision | Reconstruct from logs and tickets, label it "reconstructed" | Disclose the gap in the pack rather than fill it | Treat as a control deficiency and open a remediation item |
| Vendor will not provide model information | Request a model card and eval summary in writing | Apply compensating controls and restrict use to low-impact tasks | Decline the vendor; refusal is a durable risk you cannot monitor |
| Regulator or customer deadline is imminent | Assemble the index first, artefacts second — show completeness honestly | Deliver a partial pack with a dated completion plan | Escalate to counsel before communicating scope |

**Hard failure boundary:** after three approaches on the same governance question, stop iterating and escalate to the accountable executive with the options, the residual risk, and the decision you need — do not manufacture a fourth analysis or a convenient interpretation.

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it provides | What you do with it |
|---|---|---|
| `ai-safety-engineer` | Eval results, guardrail design, red-team findings | Evidence for the safety and robustness sections of the gate and card |
| `compliance-officer` | Control framework mapping, audit mechanics, policy structure | Crosswalk AI controls into the existing compliance program |
| `privacy-engineering` | DPIA, data-flow maps, lawful-basis analysis | Link the AI assessment to the privacy assessment; do not duplicate it |
| `security-engineer` | Threat model, supply-chain and access controls | Vendor and model-supply-chain risk inputs |

| Downstream Skill | What you provide | What it does with it |
|---|---|---|
| `board-manager` | AI exposure summary, tier counts, top risks, decisions needed | Board agenda, minutes, and committee reporting |
| `ai-safety-health-reviewer` | Tier, intended use, oversight design, monitoring plan | Clinical safety and regulatory review within the governed frame |
| `legal-advisor` | Classification record and obligation map | Contract terms, disclosures, regulator correspondence |
| `incident-responder` | Severity definitions and reporting clocks for AI incidents | Runs the response with the right escalation path |

## Proactive Triggers **(STANDARD)**

- T1: A new model name, API endpoint, or provider appears in a dependency file → open an inventory row before merge.
- T2: A feature description contains "recommend", "score", "rank", "detect", or "decide" about people → run Tree 1.
- T3: A vendor changes terms, model version, or sub-processor → re-open Tree 3.
- T4: A launch checklist lacks a monitoring field → block and add it.
- T5: An incident involves a model output → check reporting clocks before the postmortem.
- T6: A team says "it's just a prototype" and it has real users → treat as production for tiering.
- T7: Two systems share a model but serve different decisions → tier them separately.
- T8: An audit or customer DDQ arrives → start the evidence index the same day.

## Anti-Patterns **(STANDARD)**

| ❌ Anti-Pattern | Why It Fails | ✅ Do Instead |
|---|---|---|
| ❌ Tier assigned by the team that built it, uncited | Self-assessment optimizes for shipping; tiers drift down | ✅ Independent tiering board; every tier cites the annex criterion |
| ❌ Policy PDF with no gate, no register, no owner | Creates a written standard you visibly fail | ✅ Publish the register and gate; policy describes what actually happens |
| ❌ Vendor security certificate treated as AI assurance | SOC 2 says nothing about model bias, drift, or change notice | ✅ Model-level diligence: card, evals, versioning, notice clause |
| ❌ Evidence assembled the week of the audit | Reconstructed records are indistinguishable from fabricated ones | ✅ Attach artefacts at decision time; index continuously |
| ❌ Human oversight as a click-through "review" | Rubber-stamping is worse than no review: it manufactures deniability | ✅ Staffed role, information, time, authority, and measured override rate |
| ❌ One "AI risk score" collapsing tier, vendor, and data risk | The number hides the decision it was meant to inform | ✅ Separate tier, vendor tier, and data sensitivity; state each |
| ❌ Board reporting as control count | Boards cannot govern from artefact volume | ✅ Exposure, trend, incidents, and the two decisions you need |

## State Log **(QUICK)**

| Turn | Action | Decision | Risk Accepted | Mitigation |
|------|--------|----------|---------------|------------|
| 1 | Intake completed for system S-014 | Tier 2 (Annex III employment) | Launch date at risk | Pre-assess gap list; parallelize documentation |
| 2 | Gate G2 held | Conditional approval | No bias test on protected group yet | Ship to internal testers only; test due 2026-01-15 |
| 3 | Vendor re-assessment | Approved with pinning | Vendor may deprecate pinned version | Exit plan reviewed quarterly |

**Anti-drift check:** every 30 days, re-read the register and confirm each row still has an owner, a current tier, and a monitoring signal that fired or was reviewed. A row with a dead link or an departed owner is an unowned system.

## Production Checklist **(STANDARD)**

- [ ] **CR1 Register** — Complete when every in-scope system has a unique ID, owner, purpose, and data categories.
- [ ] **CR2 Tier** — Complete when each tier cites an Annex, Art. 50 trigger, or "minimal" rationale.
- [ ] **CR3 Prohibited screen** — Complete when each system is checked against Art. 5 and refusals are recorded.
- [ ] **CR4 Gate record** — Complete when approver, date, evidence list, and conditions are stored immutably.
- [ ] **CR5 Model/system card** — Complete when the card matches the deployed version and states limitations.
- [ ] **CR6 Human oversight** — Complete when the role, information, SLA, and override authority are documented and staffed.
- [ ] **CR7 Monitoring plan** — Complete when metrics, thresholds, cadence, and owner predate launch.
- [ ] **CR8 Incident path** — Complete when AI severities and reporting clocks are wired into the on-call runbook.
- [ ] **CR9 Vendor diligence** — Complete when model-level evidence and a change-notice clause exist per Tier 2/3 vendor.
- [ ] **CR10 Change control** — Complete when model version changes trigger re-review, not just a deploy.
- [ ] **CR11 Privacy link** — Complete when DPIA/FRIA linkage is recorded where personal data or rights are affected.
- [ ] **CR12 Evidence index** — Complete when every control claim maps to a dated, retrievable artefact.
- [ ] **CR13 Retention** — Complete when retention periods match the strictest applicable regime and legal hold.
- [ ] **CR14 Board report** — Complete when exposure, trend, incidents, and decisions needed fit one page.

## What Good Looks Like **(QUICK)**

A stranger can open the register, pick any system, and within ten minutes see why it was tiered as it was, who approved it and what they saw, what monitoring is live, and what changed since. The evidence pack is an index, not a pile: each claim points at a dated artefact that was created when the decision was made. The board page says "we have four high-risk systems, one is behind on bias testing, and we need a decision on the vendor contract" — and the officer can defend every word.

Signs of dysfunction: the register is a slide, the gate is a meeting, the card is a marketing page, and the first real audit produces a scramble followed by a remediation programme that costs more than the controls would have.

## Verification Guardrails **(STANDARD)**

**Pre-generation:** confirm jurisdiction and role (provider vs deployer); confirm intended purpose and affected population; confirm the artefact set the tier demands; confirm you are not inventing a legal conclusion where counsel is required.

**Post-generation:** every tier cites a criterion; every approval has a named human and a date; every control claim has an artefact; every regulatory date carries a "verify against current text" marker; every vendor statement is attributed to a document the vendor issued, not to the vendor's reputation.

## Deliberate Practice **(STANDARD)**

- **Drill 1:** Take three live features and tier them cold from the annex text; compare with the team's own tiers and explain every delta.
- **Drill 2:** Build an evidence index for one system in 60 minutes; note every claim you cannot source — those are your control gaps.
- **Drill 3:** Rewrite a 40-slide AI risk deck as one page with two decisions; present it to someone outside governance.
- **Drill 4:** Interview a product manager as if auditing: ask for the approval, the eval, and the monitoring window, and time how long retrieval takes.
- **Drill 5:** Take a vendor model card and write the five questions it does not answer; use them in the next diligence call.

## References **(QUICK)**

- **[VERIFIED]** — internal cross-references resolve and every reference file exists in this skill directory at authoring time (2026-12-11); regulatory article numbers are cited from the EU AI Act structure as of Regulation (EU) 2024/1689 and must be re-confirmed against the consolidated text before external use.
- [risk-classification.md](references/risk-classification.md) — tier definitions, classification worksheet, Art. 6(3) exception logic, FRIA triggers.
- [regulatory-map.md](references/regulatory-map.md) — obligation matrix across EU AI Act, NIST AI RMF, ISO/IEC 42001; phase-in timeline.
- [model-and-system-cards.md](references/model-and-system-cards.md) — card templates, minimum viable card, worked example, review questions.
- [approval-and-monitoring.md](references/approval-and-monitoring.md) — gate design, approval record schema, monitoring metrics, incident clocks.
- [audit-evidence.md](references/audit-evidence.md) — evidence taxonomy, control-to-evidence matrix, pack index, audit interview prep.

## Gotchas **(STANDARD)**

- **Failure mode:** the register is complete but the models inside vendor APIs are invisible, so the inventory understates exposure by half. Cost signal: a missed high-risk system discovered during diligence re-opens a $250,000-$1,000,000 deal.
- **When the workflow fails or breaks mid-tiering:** the team disputes the tier to protect a date. Stop, write both tiers with citations, and let the accountable executive accept the stricter one in writing — a verbal downgrade costs $50,000-$500,000 when it surfaces in an audit.
- **Worst case:** a prohibited practice ships as a "pilot". Remediation, withdrawal, and legal exposure start at $1,000,000 and the fine ceiling is far higher; the decision record is what distinguishes a mistake from negligence.
- **Edge case:** one model, two uses. A general-purpose model embedded in a hiring screen is high-risk for that use even if the same model is minimal-risk in a summarizer; tiering the model instead of the use misses the obligation. Re-tiering after the fact costs $100,000-$400,000 in retrofitted documentation.
- **"The vendor is compliant" closes nothing** — deployer duties (oversight, monitoring, disclosure) stay with you. Cost signal: a $75,000-$300,000 remediation when a deployer-duty gap is found post-launch.
- **Model updates are the silent control failure** — a pinned version with no change-notice clause means you approved one model and run another. Cost signal: $150,000-$600,000 to re-run validation after an unannounced upgrade.
- **Evidence that lives in chat is not evidence** — retrieval failures during an audit read as absence. Cost signal: $25,000-$150,000 in repeat audit and consultant time.
- **Policy without a gate is worse than no policy** — it documents the standard you are not meeting. Cost signal: $10,000-$75,000 to rewrite and re-socialize after the first audit finding.
