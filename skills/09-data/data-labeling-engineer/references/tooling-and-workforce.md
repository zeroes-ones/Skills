# Tooling and Workforce

> Loaded when choosing an annotation tool, comparing crowd vs vendor vs in-house, or writing a quality clause into a contract.

## 1. Workforce options compared

| Option | Cost per item (planning range) | Speed | Best for | Main risk |
|---|---|---|---|---|
| Founder / PM labels | "Free" but opportunity cost | Slow | First 100 items, defining the task | No independence; blind spots |
| Internal generalists | Salary time, ~$0.50-$2.00 effective | Medium | Domain context, sensitive data | Priority conflicts, fatigue |
| Managed vendor | $0.05-$1.00 simple; $1-$5 expert | Fast at volume | Scale, SLA, audit trail | Quality drift after onboarding |
| Crowd marketplace | $0.01-$0.10 | Very fast | Simple, high-volume, well-specified | Carelessness, adversarial workers |
| Domain experts (contract) | $2-$25 per item | Slow | Clinical, legal, safety labels | Scarcity, cost |
| Model pre-label + human review | 30-50% less human time | Fast | Mature tasks with a decent model | Confirmation bias, rubber-stamping |

Rates are `[ESTIMATED]` planning ranges; always replace with a live quote before committing a budget.

## 2. Selection matrix

| Requirement | Crowd | Vendor | In-house | Expert |
|---|---|---|---|---|
| 100k+ items in weeks | ✅ | ✅ | ❌ | ❌ |
| PHI/PII without redaction | ❌ | Depends on BAA | ✅ | Depends |
| Domain judgment (medical, legal) | ❌ | Only with named experts | Sometimes | ✅ |
| Iterating the guideline daily | ❌ | Slow | ✅ | Slow |
| Audit trail and SLA | Weak | ✅ | Build it | Build it |
| Lowest cost per accepted label | Sometimes | Often | No | No |

## 3. Tool capabilities that actually matter

- **Schema support:** multi-label, spans, hierarchy, and per-label hotkeys.
- **Gold injection:** server-side scoring with hidden answers; not a visible "test mode".
- **Agreement reporting:** per-item, per-annotator, per-batch, with export.
- **Adjudication UI:** side-by-side labels with a resolution field and reason code.
- **Pre-label ingestion:** model predictions as editable drafts, with override tracked.
- **Skip / flag semantics:** a first-class "can't tell" path, distinct from `other`.
- **Audit log:** who changed which label, when, and from what.
- **Export lineage:** batch ID, guideline version, annotator ID in the export itself.
- **Access control:** row-level, so a vendor sees only its assigned batch.
- **API/webhook:** enough to automate batch creation from your item pipeline.

Tool choice is reversible; schema and guideline choices are not. Do not let a tool's opinionated UI dictate the schema.

## 4. Throughput planning

| Task | Items per annotator-hour | Notes |
|---|---|---|
| Binary classification, clear | 200-500 | UI hotkeys dominate |
| Multi-class, 6-10 labels | 100-250 | Reading time dominates |
| Short-text span extraction | 40-120 | Boundary decisions cost time |
| Long-document review | 5-20 | Context switching dominates |
| Expert clinical/legal judgment | 2-10 | Guideline lookup dominates |

Plan with the *measured* rate from a calibration batch, then apply a 0.7 learning-curve factor for week one and a 0.85 fatigue factor after four hours of a single task.

## 5. Contract and SLA clauses

1. **Quality is measured, not promised.** Define IAA on a blind double-labeled sample and gold accuracy per batch, with numeric floors (e.g. alpha ≥ 0.80, gold ≥ 92%).
2. **Rework is priced.** State that rejected labels are re-done at no cost, or priced explicitly; otherwise "per task" pricing hides the rework.
3. **Audit rights.** You may inject gold items and run a monthly blind audit without notice.
4. **Data handling.** Named sub-processors, deletion timeline, no training on your data, breach notification window.
5. **Turnover disclosure.** Cohort changes require re-calibration; a silent annotator swap is a quality event.
6. **Guideline change protocol.** Who approves a version bump, and how already-labeled batches are handled.
7. **Exit.** Export format must include annotator ID, guideline version, and timestamps — not a flattened CSV.

## 6. Onboarding an annotator cohort

- Calibration session on 20 known items with discussion, not scoring.
- Blind gold pass: 50 items, target ≥ 90%; below that, re-train before production.
- First production batch at 30% double-label, reviewed daily.
- Weekly agreement review for the first month; monthly after that.
- Named QA contact on your side and theirs; a shared incident channel for quality events.

## 7. Red flags

- A vendor quote with no agreement metric and no audit clause.
- "We have 50,000 trained annotators" without naming the domain.
- Per-task pricing with no rework definition.
- Refusal to accept blind gold injection.
- A UI that does not export annotator ID.
- A pilot where the vendor supplies both the items and the labels — you cannot audit that.

## 8. Tooling checklist

- [ ] Schema (multi-label, spans, hierarchy) is supported natively.
- [ ] Gold items can be injected and scored server-side.
- [ ] Agreement and gold reports export per batch and per annotator.
- [ ] Adjudication has a resolution field and a reason code.
- [ ] Exports carry batch ID, guideline version, annotator ID, timestamps.
- [ ] Access control limits each cohort to its assigned batch.
- [ ] Contract states IAA floors, rework pricing, audit rights, and deletion terms.
