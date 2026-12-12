# Audit Evidence — Taxonomy, Index, Pack

An evidence pack is judged on three things: can the auditor find the artefact, does it predate the
question, and does it actually support the claim attached to it. Everything else is presentation.

## Evidence taxonomy

| Class | Examples | Strength | Failure mode |
|---|---|---|---|
| System-generated | Logs, monitoring exports, CI results, model registry versions | Strong: independent of narrative | Retention shorter than the audit window |
| Transactional | Gate tickets, signed approvals, vendor correspondence | Strong: timestamped and attributed | Stored in a tool nobody can export from |
| Documentary | Model card, system card, risk assessment, DPIA/FRIA | Medium: authored, can be edited later | Undated or silently revised |
| Attestation | Signed policy acknowledgement, training completion | Medium: proves awareness, not practice | Treated as proof of behaviour |
| Narrative | Interview notes, slide decks, meeting minutes | Weak alone | Used as the primary source |

Prefer system-generated and transactional evidence. When only narrative exists, say so and pair it
with a corroborating artefact.

## Control-to-evidence matrix (template)

| Control ID | Control statement | Test procedure | Evidence | Owner | Frequency |
|---|---|---|---|---|---|
| AI-RM-01 | Every AI system is registered before use | Sample 10 systems from procurement and repo scan; confirm a register row | Register export, sample rows | Governance | Quarterly |
| AI-RM-02 | Tier assigned with citation | Sample 5 high-risk rows; confirm citation and approver | Classification records | Governance | Quarterly |
| AI-DG-01 | Training/eval data documented | Inspect dataset documentation per system | Data sheets | ML lead | Per release |
| AI-OV-01 | Human oversight staffed and measured | Inspect role definition, staffing, override metric | Oversight design, dashboard | Product | Monthly |
| AI-MO-01 | Monitoring live before launch | Compare plan date to launch date | Monitoring plan, deploy log | SRE/ML | Per release |
| AI-IN-01 | Incidents reported within clock | Sample incidents; compare awareness to report timestamp | Incident records | Governance | Per incident |
| AI-TP-01 | Vendor model risk assessed | Sample Tier 2/3 vendors; confirm model-level evidence | Vendor file | Procurement | Annual |

Each row needs one test an auditor can re-perform in under an hour. "Review the process" is not a
test.

## Evidence pack — index structure

```
00_cover/            scope, period, systems covered, preparer, date, version
01_register/         system inventory export (as-of date) + tier rationale
02_governance/       policy, roles, decision rights, board minutes
03_per_system/       one folder per system:
   ├── classification-record
   ├── gate-records (G0-G3)
   ├── model-and-system-card
   ├── risk-assessment + DPIA/FRIA link
   ├── evaluation and bias results (dated, with data snapshot)
   ├── oversight design + override metrics
   └── monitoring plan + periodic reports
04_vendors/          diligence files, contracts with change-notice clauses
05_incidents/        incident records, notifications, corrective actions
06_training/         AI literacy and role-based training completion
07_internal_audit/   findings, nonconformities, corrective actions, management review
```

The index itself is an artefact: a table of contents mapping each control ID to file paths and
as-of dates. An auditor who has to ask "where is X" has already found a weakness.

## Pack assembly — sequence that works

1. **Fix scope in writing.** Which systems, which period, which framework. Scope creep during an
   audit looks like concealment.
2. **Export the register as of the period end.** Note the export timestamp.
3. **Build the index before collecting files.** Gaps become visible early and honestly.
4. **Attach artefacts, not summaries.** If a summary is needed, put it in front of the artefact.
5. **Mark gaps explicitly.** "Not available: bias test for S-009, remediation due 2026-03-01" is a
   credible statement; a fabricated substitute is a terminal finding.
6. **Freeze the pack.** Hash it or lock the folder; record who has access.
7. **Walk one control end-to-end yourself** before the auditor does.

## Sampling discipline

- Sample across tiers, not only the well-governed systems.
- Include at least one system that was rejected, deferred, or retired — it proves the gate can say no.
- Include one vendor-supplied model and one internally built model.
- If a sample fails, expand the sample in that population rather than explaining the exception.

## Interview preparation

- Brief the system owner on the facts, not on a script; rehearsed answers collapse on follow-ups.
- Each owner should be able to state: purpose, tier, who approved it, what monitoring is live, and
  what the known limitations are — in two minutes, without slides.
- Coach the honest answer: "we did not have that control in Q1; here is the gap and the plan" beats
  an improvised claim that unravels.
- Never let someone answer outside their scope; route to the accountable owner.

## Readiness checklist

- [ ] Register export is current and includes retired and rejected systems
- [ ] Every high-risk system has a complete per-system folder
- [ ] Approval records name approvers and list evidence by version
- [ ] Evaluation results are dated and tied to a data snapshot
- [ ] Monitoring evidence covers the audit period, not just the last month
- [ ] Vendor files include model-level evidence and change-notice clauses
- [ ] Incident log reconciles with the reporting clock
- [ ] Internal audit findings have owners and closure evidence
- [ ] Retention meets the strictest applicable regime
- [ ] Access to the pack is logged and limited
- [ ] Gaps are listed with remediation dates
- [ ] One control has been walked end-to-end by someone outside the team

## Common audit findings

- **Control exists, evidence does not.** The process is real but undocumented; treated as a gap.
- **Evidence postdates the decision.** Documents edited after the fact destroy credibility.
- **Tier rationale is a judgement word.** "Medium risk" with no criterion fails the test.
- **Monitoring defined after launch.** The plan's date is later than the deploy log.
- **Vendor assurance substituted for deployer duty.** No oversight or monitoring evidence for a
  vendor-provided high-risk system.
- **Scope excludes shadow AI.** The register omits models called from scripts and automations.
