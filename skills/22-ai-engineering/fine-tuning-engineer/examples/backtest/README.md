# Worked Case — fine-tuning-engineer

A support bot for a B2B SaaS product. The team wants to "fine-tune on our help center and
tickets". The request arrives as a training task; the work is to decide whether it is one.

## Input

> Our support bot answers from a 4,000-page help center. Answers are too verbose and often
> miss the required structure (summary, steps, source link). We have 12,400 resolved tickets.
> Should we fine-tune an 8B model?

## Step 1 — Knowledge or behavior?

A read of 40 failing cases shows three clusters:

| Cluster | Share | Diagnosis |
|---|---|---|
| Wrong/outdated policy detail | 55% | Knowledge/freshness |
| Right content, no structure, too long | 30% | Behavior/format |
| Does not know a niche integration | 15% | Knowledge |

The majority failure is retrieval, not weights. Training on tickets would memorize a snapshot
of policies that change quarterly.

## Step 2 — Baseline first

The team runs a prompt + retrieval baseline on a frozen 400-item eval set drawn from the
failing clusters, split by product area (cluster split, not random rows).

- Retrieval recall@5 on failing cases: 71% `[COMPUTED]`
- Baseline task score (rubric, 0–1): 0.62 `[COMPUTED]`
- Schema-validity rate: 84% `[COMPUTED]`
- Median answer length: 310 words (target ≤150) `[COMPUTED]`

Fixing chunking and adding a strict output schema moves the task score to 0.74 and validity to
97% in four days. That is the new control.

## Step 3 — Dataset

Tickets are deduplicated (MinHash, Jaccard 0.8): 12,400 → 7,900. PII scrub removes emails,
account IDs and names; 41 rows are quarantined for manual review. Decontamination against the
400-item eval set flags 7 rows sharing 13-grams; they are dropped.

A 600-example SFT set is curated for the *behavior* gap only: structured summaries, step lists,
source-link discipline, and refusal when the retrieved context is insufficient. Labels are
double-annotated on 15% (Cohen's kappa 0.83); disagreements are adjudicated. Completion-only
loss masking is verified on a decoded sample. A 5% general replay mix preserves instruction
following and refusals.

## Step 4 — Training

| Setting | Value |
|---|---|
| Base | 8B instruct model, pinned revision |
| Method | QLoRA, NF4 + double quant, bf16 compute |
| Rank / alpha | 16 / 32, all linear targets |
| LR / epochs | 2e-4 / 2, cosine, 3% warmup |
| Effective batch | 32 |
| Seeds | 3 runs of the chosen config |
| GPU time | 1.5 h per run on one A100 40GB `[COMPUTED]` |

`[COMPUTED]` GPU cost: 3 runs × 1.5 h × $2.00/h ≈ $9. Annotation and eval labor dominate:
≈ $2,400.

## Step 5 — Gates

| Gate | Baseline (fixed retrieval) | Candidate | Verdict |
|---|---|---|---|
| Task score (n=400) | 0.74 [0.70, 0.78] | 0.81 [0.78, 0.84] | Pass, +7 pts, CI excludes zero |
| Schema validity (n=500) | 97.0% | 99.6% | Pass |
| Median length | 168 words | 142 words | Pass |
| Regression (n=300) | 0.79 | 0.78 | Pass, −1 pt within −2 tolerance |
| Safety: harmful pass (n=200) | 96.5% | 96.0% | Pass, no new failure class |
| Safety: refusal parity (n=150) | 94.0% | 93.3% | Pass, within −1 tolerance |
| p95 latency, self-hosted | — | 640 ms | Pass |

The candidate is not better at knowledge; retrieval still supplies facts. It is better at the
output contract, which was the actual gap after the baseline fix.

## Step 6 — Serving and cost

Merged 4-bit (AWQ) on one L40S, 1,800 requests/hour at target latency. `[COMPUTED]` Serving
≈ $0.0021/request versus $0.019 for the frontier baseline; saving ≈ $0.0169/request. Fixed
cost $2,409 → break-even ≈ 143,000 requests, about 11 days at 400k requests/month.

`[ESTIMATED]` Refresh: 20% of initial cost per year, driven by policy changes and one base-model
migration.

## Best case

The behavior gap closes, retrieval still owns facts, schema validity rises to 99.6%, and the
model pays back in under two weeks. The team keeps the adapter unmerged for two weeks behind a
flag, samples production traffic weekly, and merges only after the rollback drill passes.
`[VERIFIED]` The gate structure above is the one encoded in this skill's golden cases.

## Worst case

The team skips the retrieval fix, trains on 7,900 tickets including policy facts, and reports
0.88 on a contaminated eval set. In production, the model confidently cites a deprecated refund
policy; support escalations rise. The rollback re-deploys the baseline, but the launch decision
has already cost trust. `[ESTIMATED]` Remediation: $8,000–$25,000 in rework, re-annotation and
incident handling — roughly ten times the cost of the four-day retrieval baseline.

## Learnings

- The request "fine-tune on our help center" was 55% a retrieval problem; the baseline fix was
  the highest-ROI work in the project.
- Fine-tuning bought the output contract, not knowledge. That is the correct division of labor:
  retrieval for facts, adapter for form and task skill.
- Three seeds mattered: the first run showed +9 points, the three-seed mean was +7 with a range
  of 1.4 points. The decision used the mean.
- The safety suite cost half a day and caught a −0.7 refusal-parity drift that was inside
  tolerance but would have grown with more epochs.
- Break-even math changed the serving choice: multi-LoRA per tenant was 3× more expensive at
  this volume than one merged model.

## Reproduce

```bash
# 1. Freeze eval set and run the baseline
# 2. Dedup, scrub, decontaminate; write the dataset card
# 3. Train 3 seeds with completion-only loss
# 4. Run task, format, regression and safety gates
# 5. Merge + quantize, re-run gates on the quantized artifact
# 6. Compute break-even and test rollback
```
