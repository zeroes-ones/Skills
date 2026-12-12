# Versioning and Cost

> Loaded when a dataset must be reproducible, a budget must be justified, or a training run needs to name its labels.

## 1. The four things a dataset version must pin

| Component | Example | Why |
|---|---|---|
| Label snapshot | `labels/2026-12-11T14-02Z.parquet` | Immutable store of every accepted label |
| Guideline version | `guideline-v1.4` | The instruction in force when labels were produced |
| Sampling manifest | `seed=42, strata=lang×severity, batch=cal-07` | How items were chosen |
| Code version | `labelpipe@sha256:ab12…` | The dedupe, redaction, and export logic |

Miss any one and you have a dataset you can describe but not rebuild.

## 2. Lineage record (write one per release)

```json
{
  "dataset": "support-triage",
  "version": "v7",
  "created": "2026-12-11T14:02:00Z",
  "guideline": "guideline-v1.4",
  "sampling": {"mode": "stratified+uncertainty", "seed": 42, "manifest": "cal-07"},
  "source_items": {"table": "tickets", "snapshot": "2026-12-01"},
  "label_store": {"path": "s3://labels/support-triage/2026-12-11.parquet", "rows": 48213},
  "counts": {"accepted": 48213, "rejected": 1904, "rework_rate": 0.038},
  "agreement": {"alpha": 0.83, "n_double": 4821, "ci": [0.81, 0.85]},
  "gold": {"set": "gold-v3", "accuracy": 0.94, "n": 240},
  "cost_usd": 6120.0,
  "privacy": {"pii_redacted": true, "reviewer": "privacy-eng"}
}
```

Store it next to the dataset, not in a wiki. The model registry should reference `v7`, never a file path.

## 3. Versioning rules

- **Labels are append-only.** A correction creates a new row with a reason code and supersedes the old one; never edit in place.
- **Dataset versions are immutable.** Re-running sampling produces `v8`, even if nothing else changed.
- **Guideline bumps invalidate comparability.** Labels from v1.3 and v1.4 can be pooled for training only if the change was additive and documented; never pool across a definitional change.
- **Training runs pin a version.** If a model cannot name its dataset version, it is not reproducible and its metrics are anecdotal.
- **Diffs are reviewable.** A dataset diff should answer: how many labels changed, which guideline clause caused it, and which slices moved.

## 4. Cost model

```
total_cost = (items × cost_per_item × (1 + rework_rate))
           + (items × gold_rate × cost_per_item)
           + (items × double_rate × cost_per_item)
           + adjudication_hours × hourly_rate
           + tooling_and_storage
```

Worked example `[ESTIMATED]` for 20,000 items, simple classification:

| Line | Calculation | Cost |
|---|---|---|
| Base labeling | 20,000 × $0.06 | $1,200 |
| Rework (12%) | 20,000 × 0.12 × $0.06 | $144 |
| Double-label (15%) | 20,000 × 0.15 × $0.06 | $180 |
| Gold (8%) | 20,000 × 0.08 × $0.06 | $96 |
| Adjudication | 40 h × $45 | $1,800 |
| Tooling | 1 month | $300 |
| **Total** | | **$3,720** |

Cost per accepted label = $3,720 / 17,600 accepted ≈ **$0.21**. The naive quote was $0.06 — a 3.5× understatement that most budgets miss.

## 5. Cost levers, in order of impact

1. **Reduce the task.** A 3-class schema at 0.85 alpha can often replace a 9-class one at 0.65.
2. **Pre-label with a model.** 30-50% time reduction on mature tasks; verify reviewers override rather than confirm.
3. **Active learning.** 40-60% fewer labels at equal quality, when calibration holds.
4. **Programmatic labeling.** Heuristics plus agreement analysis can cover 40-70% of a well-structured task.
5. **Tiered QA.** 100% double-labeling only for safety-critical slices; 10% elsewhere.
6. **Shrink the evaluation set honestly.** 500 well-sampled items beat 5,000 convenience items, and cost less.

## 6. Budget template

```markdown
## Labeling budget — <task>
Volume planned: <n> accepted labels        Deadline: <date>
Cost per item (quote): $<x>                Expected rework: <r>%
Double-label rate: <d>%                    Gold rate: <g>%
Adjudication hours: <h> × $<rate>
Tooling: $<t>/month × <months>

Subtotal: $<...>
Contingency (15%): $<...>
Total: $<...>
Cost per accepted label: $<...>
Break-even: metric must improve by <delta> to justify this spend.
```

The break-even line is the one stakeholders read. Express it in the metric they already track.

## 7. Reproducibility audit (run quarterly)

- [ ] Every production model names a dataset version.
- [ ] Every dataset version resolves to a guideline version, seed, and label snapshot.
- [ ] Label corrections are append-only with reason codes.
- [ ] Cost per accepted label is computed from actuals, not the quote.
- [ ] Rework rate is tracked and budgeted, not discovered.
- [ ] A stranger can rebuild `vN` from the record and get the same row count.
- [ ] Privacy review is recorded for every external delivery.
