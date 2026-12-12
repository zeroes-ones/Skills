# Serving and Cost — Adapters, Merged Weights, and Break-Even

Fine-tuning is only cheaper if the serving shape matches the traffic. The same adapter can cost
$0.001 or $0.05 per request depending on how it is hosted.

## Serving Shapes

| Shape | How it works | Best for | Watch out for |
|---|---|---|---|
| Hosted fine-tune API | Provider trains and hosts; you pass a model ID | Low ops capacity, spiky traffic | Per-token premium, lock-in, limited base choice, data terms |
| Dedicated endpoint | One model per endpoint, autoscaled | Steady high volume, isolation | Idle capacity cost, cold starts |
| Merged + quantized, self-hosted | Adapter merged into base, AWQ/GPTQ/GGUF | Latency-critical, edge, single tenant | Quality drop from quantization; retrain means redeploy |
| Multi-LoRA serving | Shared base, adapters loaded per request (vLLM/S-LoRA) | Many tasks/tenants, bursty variants | Adapter load latency, memory per adapter, routing complexity |
| Edge/on-device | Quantized model shipped in the app | Offline, privacy | Size, RAM, thermal limits, update delivery |

## Adapter Size Arithmetic

Adapter parameters ≈ `r * (d_in + d_out)` per targeted matrix. For a 7–8B model with `d=4096`
and all seven linear targets, `r=16`, that is roughly 30–60M parameters — 60–120 MB in fp16,
15–30 MB in 4-bit. `[COMPUTED]` A single fp16 adapter is typically 20–200 MB; 100 tenants at
100 MB each is 10 GB of adapter memory, which is why multi-LoRA servers page adapters in and out.

Rule of thumb: if adapter memory exceeds ~10% of the base model's memory, per-tenant adapters
stop being cheap and task consolidation becomes the better design.

## Quantization After Merge

- **AWQ / GPTQ** 4-bit for GPU serving; **GGUF** for CPU/edge; **int8** for a safer middle ground.
- Quantize *after* merging, and re-run the task and format gates on the quantized artifact.
- `[ESTIMATED]` 4-bit quantization typically costs 0–2 points on narrow tasks and more on
  reasoning-heavy ones; measure, do not assume.
- Keep a 16-bit reference artifact for debugging and for the next merge.

## Cost Model

```
training_cost   = gpu_hours * price_per_hour + annotation + eval_effort
serving_cost    = (gpu_hours_per_1k * price_per_hour) + storage + egress
per_request     = serving_cost / requests + retry_rate * cost_per_retry
break_even_n    = training_cost / (baseline_per_request - tuned_per_request)
payback_months  = break_even_n / monthly_requests
```

Worked example `[COMPUTED]`:
- Baseline: frontier API at $0.020/request, 4k input + 500 output tokens.
- Tuned: 8B on one L40S at $0.90/hr, 1,800 requests/hr at ~0.5s each with batching → $0.0005
  compute per request; add $0.0015 for overhead → $0.002/request.
- Saving: $0.018/request.
- Training: $4,200 (annotation $2,400, GPU $600, eval/integration $1,200).
- Break-even: 4,200 / 0.018 ≈ 233,000 requests.
- At 500k requests/month, payback is ~2 weeks. At 30k/month, ~8 months — marginal.

`[ESTIMATED]` Hosted fine-tuning typically carries a 1.5–3× per-token premium over the base
model, so it wins on ops time, not on unit cost, until volume is large.

## Latency Budget

Break the budget down before choosing a shape:

- Time to first token (TTFT): prefill-bound; long prompts and RAG context dominate.
- Inter-token latency: decode-bound; batch size and quantization matter.
- Adapter switch: multi-LoRA adds routing and possibly a load step; cache hot adapters.
- Cold start: merged models load in seconds to minutes; serverless endpoints can add tens of
  seconds. Keep a warm floor for latency-sensitive products.

If the product has a 300ms p95 budget, a merged 4-bit model on a warm GPU is the safe shape; a
cold serverless adapter endpoint is not.

## Monitoring After Launch

Track, per model version:

- Task success rate on a sampled production set (weekly, human or judge-calibrated).
- Format-validity rate and retry rate — the earliest signal of template drift.
- Refusal rate on benign traffic — over-refusal creeps in after tuning.
- p50/p95 latency and cost per successful task (not per token).
- Input distribution drift: new intents, languages, lengths.
- Adapter/model version in every log line so regressions are attributable.

## Refresh Cadence

| Trigger | Action |
|---|---|
| Task success drops >3 points over 2 weeks | Investigate drift; consider refresh |
| New intents exceed 10% of traffic | Add data, re-tune |
| Base model deprecation announced | Plan migration; budget a re-tune |
| Prompt/template change | Re-render data and re-run parity checks |
| Safety incident or new policy | Update safety data and re-gate |

`[ESTIMATED]` A model with no refresh owner typically degrades enough to matter within 2–3
quarters; budget 15–25% of the initial cost per year for refresh.

## Rollback and Versioning

- Adapters are immutable artifacts: `base@revision + adapter@sha256 + config@hash`.
- Keep the previous two versions servable; rollback is a routing change, not a retrain.
- Test the rollback path once per release cycle — an untested rollback is a plan, not a control.
- Log the artifact identity with every response for attribution.

## Licensing Constraints on Serving

- Base-model licenses may restrict commercial use, require attribution, or impose acceptable-use
  terms that propagate to your service.
- Teacher-output terms may restrict training a competing model; distillation into a served model
  is exactly that.
- Quantized/merged derivatives inherit the base license; check redistribution clauses for edge
  deployment.
- Record the license review next to the model card; "we checked" without a name and date is not
  evidence.

## Cost Anti-Patterns

- Comparing tuned-small vs prompted-large on tokens instead of cost per *successful task*.
- Ignoring retry rate: a 12% schema-failure rate can erase the per-request saving.
- Provisioning a dedicated endpoint for bursty traffic and paying for idle GPUs.
- Forgetting annotation and eval labor in the break-even — they are usually the largest term.
- Assuming a one-time training cost when the product needs quarterly refreshes.
