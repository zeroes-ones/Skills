# Quality and Agreement

> Loaded when designing gold sets, choosing an agreement metric, running adjudication, or diagnosing a quality drop.

## 1. Quality controls, cheapest first

| Control | Cost | Catches | Misses |
|---|---|---|---|
| Clear guideline + precedence | Low | Most boundary disagreement | Carelessness, fatigue |
| Gold items (blind, 5-10%) | Low | Drift, carelessness, gaming | Disagreement on genuinely ambiguous items |
| Double-labeling sample (10-20%) | Medium | Systematic ambiguity, cohort differences | Rare-item errors below the sample rate |
| Expert audit of agreed labels | High | Correlated errors (everyone wrong the same way) | Nothing, if the expert is independent |
| Adjudication of every dispute | High | Definitional gaps, precedence failures | Throughput problems |

Layer them: guideline → gold → double-label → expert audit. Each layer assumes the previous one is in place.

## 2. Agreement metrics and when they apply

| Metric | Raters | Scale | Chance correction | Use when |
|---|---|---|---|---|
| Percent agreement | 2+ | Any | None | Quick sanity check only; inflates on skewed classes |
| Cohen's kappa | Exactly 2 | Nominal | Yes | Two annotators, single-label |
| Fleiss' kappa | 3+ | Nominal | Yes | Multiple annotators, same items, varying assignment |
| Krippendorff's alpha | 2+ | Nominal/ordinal/interval | Yes | Missing data, multiple raters, ordinal scales |
| ICC | 2+ | Continuous | N/A | Numeric ratings (severity scores) |
| Jaccard / span F1 | 2+ | Span sets | N/A | NER and extraction boundaries |

Report alpha for anything multi-rater or with missing labels; report kappa only when the design is exactly two raters.

## 3. Thresholds (use as gates, not as goals)

| Alpha | Interpretation | Action |
|---|---|---|
| < 0.60 | Task not reliably labelable as written | Stop; rewrite definition or split the task |
| 0.60-0.70 | Weak; substantial ambiguity | Add precedence rules, re-pilot |
| 0.70-0.80 | Tentative; acceptable for exploratory work only | Do not gate production on it |
| 0.80-0.90 | Good; standard production floor | Proceed; monitor per batch |
| > 0.90 | Strong | Proceed; drop double-label rate to save cost |

For safety-critical or regulated labels, set the floor at 0.85 and add expert audit of *agreed* labels — high agreement can mean shared misunderstanding.

## 4. Gold-set construction

- Draw from the production distribution, not from a convenient file.
- Size: 100-300 items. Smaller sets have confidence intervals too wide to act on.
- Include 20-30% adversarial or boundary items.
- Keep answers out of the annotator UI; score server-side.
- Rotate 25% per quarter so memorisation decays.
- Version the gold set alongside the guideline; a guideline change invalidates it.
- Score per batch, per annotator, and per slice — aggregate gold accuracy hides cohort differences.

## 5. Adjudication workflow

```
Disagreement detected
├── Same label, different confidence -> no action, log only
├── Different labels, precedence rule applies -> apply rule, log as resolved-by-rule
└── Different labels, no rule applies
    ├── Reviewer decides using the guideline's intent -> log the reasoning
    ├── If the decision was hard for the reviewer:
    │   ├── Add the case to the guideline as a worked example
    │   ├── Bump guideline version
    │   └── Add the case to the gold set
    └── If the case recurs across batches -> it is a schema gap, escalate to Phase 2
```

Every adjudication produces one of three artefacts: a resolved label, a guideline clause, or a gold item. An adjudication that produces none is a conversation.

## 6. Reading a disagreement report

- **Cluster by item type, not by annotator.** If disagreement concentrates in one item class, it is a definition problem.
- **Check for systematic offset.** One annotator consistently stricter suggests a calibration gap, not incompetence.
- **Check class skew.** Kappa collapses on heavily skewed classes; report the confusion matrix alongside it.
- **Check sample size.** A kappa on 30 items has a confidence interval wide enough to contain both "broken" and "fine".
- **Check temporal drift.** Agreement computed across months mixes guideline versions; segment by version.

## 7. QA dashboard fields

| Field | Definition | Alert |
|---|---|---|
| Gold accuracy | Correct gold items / gold items served | < 90% per batch |
| IAA (alpha) | Krippendorff's alpha on double-labeled sample | < 0.80 production, < 0.85 safety |
| Dispute rate | Double-labeled items with disagreement / double-labeled | > 20% |
| Adjudication SLA | Median hours from dispute to resolution | > 72h |
| Cost per accepted label | Total spend / QA-passing labels | > 110% of plan |
| Rework rate | Rejected or re-labeled / total | > 15% |

## 8. Quality checklist

- [ ] Agreement metric matches the design (2 raters vs many, nominal vs ordinal).
- [ ] Sample size and confidence interval reported with every score.
- [ ] Gold set sampled from production and rotated.
- [ ] Adjudication has an owner and an SLA.
- [ ] Disagreements convert into guideline clauses or gold items.
- [ ] Expert audit of agreed labels exists for high-stakes tasks.
