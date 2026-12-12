# When to Fine-Tune — The Cost Ladder and the Decision Memo

Fine-tuning is the fourth-cheapest option, not the first. The ladder below is ordered by
time-to-first-evidence, not by sophistication. Each rung rules out a class of causes and
leaves an artifact that the next rung can be compared against.

| Rung | Method | Typical time to evidence | What it can fix | What it cannot fix |
|---|---|---|---|---|
| 1 | Prompt rewrite + output schema | hours | Ambiguous instructions, format drift | Missing knowledge, task skill |
| 2 | Few-shot examples in prompt | 1 day | Style, tone, edge-case coverage | Latency/cost, long-tail consistency |
| 3 | RAG over a curated corpus | 3–10 days | Facts, freshness, citations, long tail | Tone, strict output grammar, cost |
| 4 | Adapter (LoRA/QLoRA) | 1–3 weeks | Format, task skill, domain vocabulary, cost via a smaller model | Reliable factual recall, freshness |
| 5 | Preference tuning (DPO) | +1–2 weeks | Helpfulness, style preference, refusal calibration | Correctness the SFT model lacks |
| 6 | Distillation | 3–8 weeks | Cost/latency at scale, edge deployment | Anything the teacher cannot do |

## Knowledge vs Behavior Diagnostic

The single highest-leverage question. Ask of every failing case: *could a competent human
answer this with the right document in front of them, or do they need a different instinct?*

| Failure looks like | Diagnosis | First move |
|---|---|---|
| "Doesn't know our pricing/SKU/policy" | Knowledge | RAG; measure retrieval recall first |
| "Cites a policy that changed last month" | Freshness | RAG with dated sources |
| "Right content, wrong JSON shape" | Behavior/format | Prompt + schema validation, then adapter |
| "Too verbose, wrong tone, over-apologizes" | Behavior/style | Prompt, few-shot, then DPO |
| "Cannot do the multi-step task at all" | Task skill | Adapter on demonstrations, larger base if needed |
| "Randomly omits required field" | Format + decoding | Constrained decoding first, then data |
| "Answers in English when asked in German" | Behavior/language mix | Data mix audit; multilingual replay |

Fine-tuning on facts produces fluent paraphrase of the training snapshot. It does not
produce retrieval: the model cannot cite what it memorized, cannot say "that changed last
week", and cannot surface the authoritative source. If the product needs any of those, the
knowledge belongs in retrieval no matter how much data you have.

## Signals That Fine-Tuning Is Justified

1. A measured prompt/RAG baseline is stable and still short of a pre-registered bar.
2. Failures are *consistent* — the same class of mistake across examples — not random noise.
3. The output contract is strict (schema, tool-call grammar, fixed sections) and examples are
   cheap to produce.
4. Volume is high enough that a smaller tuned model beats a larger prompted one on cost.
5. Latency or privacy requires a model you host, and the task is narrow enough to fit.
6. You own the data rights, or the labels are clean enough to license.
7. A stronger teacher exists and distillation is permitted by its terms.

## Anti-Signals

- The eval set is smaller than 100 examples or nobody has read it end to end.
- The "dataset" is a raw export with no dedup, no PII scrub and no label review.
- The team cannot state the baseline number, only that it "wasn't good enough".
- The request is to "add knowledge about our product" — retrieval, not weights.
- The base model is deprecated inside the project timeline.
- No one owns refresh after launch.

## Break-Even Arithmetic

```
fixed_cost      = annotation + GPU hours + eval effort + integration
per_req_saving  = baseline_cost_per_request - tuned_cost_per_request
break_even_n    = fixed_cost / per_req_saving
payback_months  = break_even_n / monthly_requests
```

Worked example `[COMPUTED]`: baseline 4k-token prompt on a frontier model at $0.020 per
request; tuned 8B model at $0.003 per request including serving overhead; saving $0.017.
Fixed cost $6,000 (annotation $3,000, GPU/eval $1,500, integration $1,500). Break-even
= 6,000 / 0.017 ≈ 353,000 requests. At 400k requests/month, payback is under one month; at
40k/month it is nine months and needs a stronger justification.

`[ESTIMATED]` A LoRA run on a 7–8B model over 10k examples typically costs $5–$40 of GPU
time; the annotation and evaluation dominate the budget, not the training.

## Decision Memo Template (one page)

```
Problem:            failing cases, with 5 anonymized examples
Baseline:           method, metric, n, score, CI, eval-set hash
Cheapest fix tried: prompt/RAG attempt and its result
Proposed method:    SFT / LoRA / DPO / distillation, and why not the rung below
Success threshold:  metric, minimum delta, CI rule, regression tolerance (pre-registered)
Data:               count after dedup, provenance, rights, label agreement
Cost:               fixed cost, per-request cost, break-even volume, refresh cadence
Risks:              forgetting, safety regression, base deprecation, license
Rollback:           artifact to revert to and who can execute it
```

## Failure Modes This Document Prevents

- **Training to fix retrieval.** The model memorizes a stale snapshot and the knowledge gap
  persists, now harder to debug because outputs look authoritative.
- **Skipping the baseline.** With no control, any result is interpretable as success; the
  team cannot tell whether a prompt change would have been enough.
- **Buying infrastructure before evidence.** A GPU cluster and a training framework are
  procured before anyone has measured the ceiling of prompting.
- **Treating a demo as a decision.** Five cherry-picked outputs convince a stakeholder; the
  frozen eval set would have shown no delta.

## Rules of Thumb

- If one strong prompt and three examples move the metric halfway, the task is prompt-shaped.
- If retrieval recall is below ~80% on failing cases, retrieval is the work.
- If the data is under 200 clean examples, the work is data, not training.
- If the model must answer "what is true today", the work is retrieval plus citations.
- If the only complaint is cost, distillation and quantized serving are the levers.
