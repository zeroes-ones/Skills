# PEFT and Preference Tuning — LoRA, QLoRA, DPO, Distillation

## LoRA Mechanics

LoRA freezes the base weights and learns a low-rank update: `W' = W + (alpha / r) * B @ A`,
where `A` is `r x d_in` and `B` is `d_out x r`. Only `A` and `B` train.

- **Rank `r`** controls capacity. 8–16 for style/format, 16–32 for task skill, 32–64 for
  multi-task or large distribution shift. Increasing rank on noisy data buys overfitting.
- **Alpha** is the effective learning-rate multiplier. A common default is `alpha = 2r`
  (r=16 → alpha=32); `alpha = r` is more conservative. Changing alpha without changing LR
  is a silent hyperparameter change.
- **Target modules.** Attention-only (`q_proj`, `v_proj`) is cheapest; including `k_proj`,
  `o_proj` and the MLP (`gate_proj`, `up_proj`, `down_proj`) is the modern default and
  usually worth the extra parameters. Print the trainable-parameter count before training.
- **Dropout** 0.05 is a reasonable regularizer on small sets; 0 on large sets.
- **Merging** is `W + scale * B @ A`; merge only at release, and keep the adapter as the
  source of truth.

## QLoRA

- Base weights quantized to **NF4** (4-bit normal float), **double quantization** of the
  quantization constants, compute in **bf16**.
- **Paged optimizers** absorb memory spikes; gradient checkpointing trades compute for memory.
- QLoRA lets a 7–8B model train on a single 24GB card and a 70B on multi-GPU, at some
  throughput cost. Quality is close to 16-bit LoRA when the adapter rank and data are the same.
- Do **not** evaluate a QLoRA adapter only against a 4-bit base if production serves 16-bit, or
  vice versa. Quantization error belongs in the eval, not in the surprise.

## Hyperparameter Starting Points

| Parameter | LoRA (16-bit) | QLoRA | Full fine-tune |
|---|---|---|---|
| Learning rate | 1e-4 – 2e-4 | 2e-4 | 1e-5 – 2e-5 |
| Epochs | 1–3 | 1–3 | 1–2 |
| Batch (effective) | 16–64 | 16–64 | 32–128 |
| Warmup | 3–5% | 3–5% | 3–5% |
| Weight decay | 0.0–0.01 | 0.0–0.01 | 0.01–0.1 |
| Max seq length | task-dependent | task-dependent | task-dependent |
| Gradient clip | 1.0 | 1.0 | 1.0 |

Change one axis at a time. A sweep of 6–8 runs (2 LRs × 2 ranks × 2 epochs) is usually enough;
a 50-run grid on a 2,000-row dataset mostly measures noise.

## Loss Masking and Packing

- Labels for prompt tokens are set to `-100` so they contribute no loss.
- Verify with one decoded batch: the first non-masked token must be the first completion token.
- With packing, use sequence IDs and a block-diagonal attention mask; otherwise tokens from
  different examples attend to each other.
- Pad on the right for causal models; left padding at inference must match training.

## Training Failure Signatures

| Signature | Likely cause | Fix |
|---|---|---|
| Loss → ~0 in epoch 1 | LR too high, data too repetitive, set too small | Lower LR, dedup, early-stop |
| Loss plateaus above target | Underfitting: rank too low, LR too low, task too hard | Raise rank moderately, check masking, add data |
| Eval loss rises while train falls | Overfitting | Fewer epochs, dropout, replay mix, more data |
| Outputs repeat the prompt | Prompt tokens included in loss | Fix masking/collator |
| Outputs ignore the system message | System message absent from training template | Re-render data with the inference template |
| NaN / loss spike | bf16 instability, bad row, LR spike | Clip, skip bad batches, lower LR, fp32 master weights |

## DPO (Direct Preference Optimization)

DPO trains on triples `(prompt, chosen, rejected)` and increases the log-probability margin
between chosen and rejected relative to a frozen reference model. `beta` controls how far the
policy may drift: lower beta (0.05) allows more drift, higher beta (0.5) stays closer.

- **Start at beta 0.1**, one epoch, LR 5e-7 – 5e-6 (much lower than SFT).
- **Always keep a frozen reference model** at the SFT checkpoint; without it the objective is
  undefined and the model degenerates.
- **Pair construction matters more than volume.** Pairs should differ on the property you care
  about (correctness, helpfulness, tone), not on length or formatting trivia.
- **Length bias.** If chosen answers are systematically longer, DPO learns verbosity. Length-match
  pairs, or measure output length before/after and reject runs that inflate it >15%.
- **Annotator agreement.** Compute agreement on the preference task; pairs with weak margins are
  noise. Prefer clear-margin pairs from a rubric over ambiguous head-to-head votes.
- **Watch KL to reference.** A large KL with small eval gains means the model is drifting for
  nothing; reduce beta or stop earlier.
- **Forgetting.** DPO can erode reasoning and refusal behavior; run the same regression and
  safety suites as SFT.

## PPO and Alternatives

- **PPO** needs a reward model, a policy, a reference and a value model — four models in memory,
  more instability, and an explicit KL leash. Use it only when you have a validated reward model
  and the operational maturity to tune it.
- **ORPO** folds preference optimization into SFT without a reference model — simpler, good when
  data is limited.
- **KTO** works from binary good/bad labels rather than pairs — useful when pairs are expensive.
- **RLAIF** substitutes a judge for human preference; validate the judge against human labels
  before trusting it as a reward signal.

## Distillation

Two families, often combined:

1. **Data distillation (off-policy).** Generate teacher outputs on your prompt distribution,
   filter with a verifier or rejection sampling, then SFT the student on accepted traces.
   - Sample diverse prompts, not just easy ones; include the failure region.
   - Filter aggressively: schema validity, unit tests, exact-match where possible, a judge with
     human-calibrated agreement.
   - Dedup and decontaminate the generated set exactly as you would human data.
   - Log teacher model, version, prompt template and decoding parameters.
2. **Logit distillation (on-policy or offline).** Match the student's token distribution to the
   teacher's with a temperature-scaled KL term. Requires the same tokenizer; otherwise map
   vocabularies or fall back to data distillation.

Distillation is a data-generation problem first and a training problem second. A 30% rejection
rate with a strict verifier beats a 90% acceptance rate with a loose one.

## Reference Configuration Sketch

```yaml
base_model: <pinned revision>
method: qlora
quantization: {load_in_4bit: true, quant_type: nf4, double_quant: true, compute_dtype: bf16}
lora: {r: 16, alpha: 32, dropout: 0.05, target_modules: [q_proj, k_proj, v_proj, o_proj, gate_proj, up_proj, down_proj]}
train:
  epochs: 2
  lr: 2.0e-4
  scheduler: cosine
  warmup_ratio: 0.03
  effective_batch: 32
  max_seq_len: 4096
  completion_only_loss: true
  packing: true
  seed: 17
data:
  train: <dataset-hash>
  replay_mix: 0.05
eval:
  task: <frozen-set-hash>
  gates: [task, regression, safety, format]
```

## Pre-Flight Checks

- Trainable parameters printed and plausible (usually 0.1–2% of base).
- One batch decoded and read by a human.
- LR finder or a 50-step smoke run before the full run.
- Checkpointing and resume verified; a preempted GPU should not restart from zero.
- Run manifest written before the first step, not reconstructed afterward.
