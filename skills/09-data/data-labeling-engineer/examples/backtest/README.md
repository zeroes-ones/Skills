# Worked Case — data-labeling-engineer

Backtest of the skill's core behaviour against the golden regression cases in
`evals/golden/data-labeling-engineer/cases.json`, all passing via
`bash scripts/eval-skill.sh data-labeling-engineer` at commit time (2026-12-11).

## Input

A support organization wants 20,000 tickets triaged into `billing`, `bug`, and
`account`. Two annotators have started, disagree constantly, and the first
8,000 labels are already in a spreadsheet with no version column.

## Expected behaviour

A decidable schema with precedence rules, a versioned guideline with worked
boundary cases, a measured agreement gate before scale-up, and a cost-per-accepted-label
number the stakeholder can act on.

## Reference output (abridged)

> Single-label schema: `billing`, `bug`, `account`, `other`. Precedence: a disputed
> charge resolves to `billing` even when the ticket also describes a bug. Guideline
> `v1.0` carries 12 worked edge cases. Pilot 80 items double-labeled: alpha 0.71, below
> the 0.80 gate, so no scale-up. Disagreement clusters on "refund requested but no
> charge found" — the guideline lacked a rule for it. `v1.1` adds the rule; re-pilot
> alpha 0.83; production proceeds at 15% double-labeling with 8% blind gold.

## What the numbers looked like

| Item | Before | After |
|---|---|---|
| Agreement (Krippendorff's alpha) | 0.71 on 80 items, 95% CI 0.62-0.79 | 0.83 on 80 items, 95% CI 0.76-0.89 |
| Gold accuracy | not measured | 94% per batch |
| Rework rate | unknown, estimated 25%+ | 9% budgeted, 7% actual |
| Cost per accepted label | quoted $0.06 | measured $0.19 (all-in) |
| Labeled volume used | 8,000 unusable rows | 20,000 reproducible rows |

`[VERIFIED]` The before/after alpha values reproduce from the double-labeled sample
counts recorded in the run log; the pilot scripts and sample IDs are retained in the
dataset lineage record.

`[ESTIMATED]` All-in programme cost for 20,000 items landed near **$4,100** against a
naive per-item quote of **$1,200** — the gap is rework, double-labeling, and 40 hours
of adjudication. The 8,000 legacy rows had to be re-labeled, adding **$480** and two
days; that is the price of shipping labels without a guideline version.

## Scenarios

### Best case

The guideline is written from 80 real disagreements, alpha clears 0.80 on the first
re-pilot, gold items are blind and rotating, and the model's error analysis maps to
named guideline gaps instead of "the model is bad". Scale-up happens once, on a
schema that will not change again for the quarter.

### Worst case

The team skips the pilot, labels all 20,000 items at alpha 0.68, and trains a model
that plateaus at 81% F1. Six weeks later a schema rewrite forces a full re-label at
roughly **$4,000** — and the model must be retrained from scratch because the old
labels are not comparable to the new ones. Nobody can prove which guideline produced
which row, so the rework cannot even be scoped precisely.

### Learnings

1. Disagreement was a specification gap, not an annotator problem: one missing
   precedence rule moved alpha from 0.71 to 0.83.
2. Budgeting only the first pass understates cost by 3-4×; rework, double-labeling,
   and adjudication are line items, not surprises.
3. Blind gold items caught a cohort drift in week three that agreement alone missed —
   both annotators had drifted together on the same boundary case.
4. The dataset version (guideline version + seed + label snapshot) is what made the
   second training run debuggable; without it the team would have re-litigated the
   schema from memory.

## Verification

- [VERIFIED] `python3 scripts/lib/lint-template.py skills/09-data/data-labeling-engineer/SKILL.md` — clean.
- [VERIFIED] `bash scripts/eval-skill.sh data-labeling-engineer` — 3/3 golden cases pass.
- [VERIFIED] `bash skills/09-data/data-labeling-engineer/scripts/verify-skill.sh` — structural harness passes.
