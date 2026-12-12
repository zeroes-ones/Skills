# Sampling and Prioritization

> Loaded when deciding which items to label, how many, and in what order — the highest-leverage cost decision in a labeling programme.

## 1. The four sampling modes

| Mode | What it gives you | What it costs | Use when |
|---|---|---|---|
| Random | Unbiased estimate of the population | Labels rare classes poorly | Baseline, evaluation set, audit |
| Stratified | Guaranteed coverage per slice | Requires slice definitions | Reporting per-segment metrics |
| Uncertainty | Items the model is least sure about | Clustered, redundant picks | Active learning with a calibrated model |
| Diversity | Coverage of the input space | Needs embeddings or clustering | Cold start, drift, new domains |
| Adversarial / hard-negative | Finds the failure boundary | Expensive per item | Safety review, red-teaming the label set |

Most production programmes run a blend: 60-70% uncertainty, 20-30% stratified random (for unbiased evaluation), 10% adversarial.

## 2. Stratification worksheet

| Slice key | Values | Why it matters | Minimum per slice |
|---|---|---|---|
| Language | en, es, … | Tokenisation and guideline drift | 100 or 5% |
| Source / channel | web, app, partner | Metadata leakage risk | 100 |
| Severity / class | low, med, high | Rare class carries the value | 50-100 per class |
| Time bucket | week / month | Drift detection | 30 per bucket |
| Tenant / customer tier | free, paid, enterprise | Fairness and SLA exposure | 100 |

Pick slices the model is *reported* on. A slice nobody reports does not need guaranteed coverage.

## 3. How many labels?

1. **Evaluation set first.** 300-1,000 items, stratified, double-labeled. This set is the ceiling on every claim you will make; under-build it and every later metric is noise.
2. **Training volume by task difficulty.** Simple classification often saturates at 2k-10k items; extraction and long-tail tasks need 10k-50k; generative preference data needs 5k-50k comparisons.
3. **Learning-curve check.** Label 500, 1k, 2k, 4k and plot the metric. If the curve is flat between two points, stop buying that task and buy a different slice.
4. **Budget cap.** Compute `labels = budget / cost_per_accepted_label` before promising a volume; the answer is usually smaller than the stakeholder assumed.

## 4. Batch sizing and sequencing

- **Pilot batch:** 50-100 items, 100% double-labeled, used to measure agreement.
- **Calibration batch:** 200-500 items, 30% double-labeled, first production run.
- **Steady state:** 1k-5k per batch, 10-20% double-labeled, gold embedded at 5-10%.
- **Re-audit batch:** 200 items whenever the guideline or vendor changes.

Sequence matters: never ship a 20k batch before a 200-item calibration batch has produced an agreement number.

## 5. Active learning loop (practical version)

```
1. Train a model on the current labeled set (even if weak).
2. Score the unlabeled pool: p(label | x) per item.
3. Rank by uncertainty: 1 - max p  (or entropy for multi-class).
4. Cluster the top-N by embedding and pick one per cluster  -> diversity.
5. Mix in 20-30% stratified random for unbiased evaluation.
6. Label the batch, add to the store, re-train.
7. Stop when the eval metric moves < 1% for two consecutive rounds.
```

Guardrails:
- Uncertainty sampling on an uncalibrated model selects outliers, not informative items. Check calibration (reliability curve) first.
- Keep a frozen random holdout. Active-learning training sets are biased by construction; only a random holdout measures true performance.
- Log which items were selected and why — the selection policy is part of the dataset's lineage.

## 6. Prioritization matrix

| Situation | First priority | Defer |
|---|---|---|
| Model in production, quality complaint | Adversarial + error-slice items | Broad random expansion |
| Pre-launch, no model | Stratified random baseline | Uncertainty sampling |
| Rare class failure | Class-targeted oversampling | Uniform batches |
| Cost pressure | Uncertainty-only on the top slice | Full-coverage labeling |
| Audit or compliance | Stratified random, documented seed | Any model-driven selection |

## 7. Sampling checklist

- [ ] Slice keys chosen and aligned to reported metrics.
- [ ] Random seed and sampling script recorded.
- [ ] Evaluation set frozen and excluded from training selections.
- [ ] Batch sizes follow pilot → calibration → steady state.
- [ ] Active-learning rounds log selection policy and model version.
- [ ] Rare classes have a floor, not just a proportional share.
