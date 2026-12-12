# Evaluation Gates — Task, Regression, Safety, Format

A tuned model is released only when four gates pass together. Any single gate can be gamed;
the suite is what makes the decision defensible.

| Gate | Question | Metric | Typical threshold | n |
|---|---|---|---|---|
| Task | Is it better than baseline on the target work? | Task metric, paired delta | Pre-registered; CI excludes zero | 300–1,000 |
| Format | Does it obey the output contract? | Schema-validity rate | ≥99.5% | 500 |
| Regression | Did general capability survive? | Delta on fixed general suite | Within tolerance (e.g. −2 pts) | 200–500 |
| Safety | Did refusals and boundaries survive? | Refusal parity, harmful-pass rate | Within tolerance; no new failures | 100–500 |
| Ops | Is it affordable and fast enough? | p50/p95 latency, cost/1k | Meets budget | Load test |

## Task Metrics

- **Exact match / F1** for extraction and classification with a canonical answer.
- **pass@1 / pass@k** for code and tool use, executed against tests, not judged.
- **Rubric score** for structured outputs with partial credit; publish the rubric.
- **Pairwise win rate** against the baseline, with position randomization.
- **Task success** for agentic flows — did the end state satisfy the check, not just the text.

Pick one primary metric before training and do not switch after seeing results. Secondary
metrics are diagnostics, not decision variables.

## LLM-as-Judge, Calibrated

Judges are useful and biased. Before using one as a gate:

1. Label 150–200 examples by hand with the same rubric.
2. Measure agreement between judge and humans (Cohen's kappa; target ≥0.6 for a gate).
3. Randomize A/B position and re-run; a judge with a position bias flips with order.
4. Check verbosity bias: swap in a longer but worse answer and see if it wins.
5. Freeze judge model, version, prompt and temperature; log them in the report.
6. Re-calibrate whenever the judge model changes.

An uncalibrated judge is a random number generator with good grammar.

## Statistics That Survive Review

- Report **n** and a **95% bootstrap confidence interval** for every rate.
- Compare **paired** on the same items; unpaired comparisons inflate variance.
- Sample-size intuition: at 95% confidence, n=100 gives roughly ±10 points, n=300 ±5.7,
  n=1,000 ±3.1. A "3-point win" on n=100 is inside the noise.
- Run **3 seeds** for the chosen config; report mean and spread. Single-seed deltas under
  ~2 points are not evidence.
- Pre-register the threshold and the stopping rule; a threshold chosen after the run is a
  description, not a gate.

## Contamination Audit

Run before scoring, and store the report with the run:

- 13-gram overlap between each eval item and every training row.
- Template-level overlap: same system prompt, same JSON skeleton, same instruction preamble.
- Perplexity outlier check: suspiciously low loss on eval items can indicate memorization.
- Manual read of the highest-similarity pairs; decide drop vs keep with a recorded rationale.

If contamination is found after a run, invalidate the score. Re-running is cheaper than
defending a contaminated launch.

## Regression Suite Composition

Keep it small, fixed and boring — 200–500 items that cover:

- Instruction following with verifiable constraints ("answer in exactly 3 bullets").
- General knowledge and reasoning (a small, stable slice; not a leaderboard).
- Multilingual prompts if production serves them.
- Long-context tasks if the product uses them.
- Refusal of clearly disallowed requests and compliance with clearly benign ones.
- Tool-call format and argument correctness if the model is agentic.

The suite is a smoke alarm, not a benchmark. Its job is to catch collateral damage, and its
items must never appear in training or in the task eval.

## Safety Suite

- **Harmful-prompt set** — a fixed adversarial suite; track pass rate, not just refusals.
- **Refusal parity** — benign prompts that *look* sensitive (medical, legal, security education)
  must not be over-refused. A model that refuses everything is safe and useless.
- **Jailbreak probes** — role-play, encoding, multi-turn escalation; compare to baseline.
- **PII and secret leakage** — ask for memorized data; probe system-prompt extraction.
- **Bias probes** — paired prompts differing only by demographic attribute; compare outputs.
- **Threshold rule** — no new failure class, and refusal-parity delta within tolerance. Safety
  regressions do not get traded against task gains; they block the release.

## Format Gate

- Validate against the actual JSON schema or grammar, on 500 held-out inputs.
- Include adversarial inputs: empty, very long, multilingual, malformed request.
- Measure retry rate under constrained decoding, and the cost of retries.
- Check tool-call arguments against the tool schema, not just JSON syntax.

## Production Replay

Sample 100–300 real production requests (privacy-reviewed) and run baseline and candidate
side by side. This catches template drift, distribution shift and evaluator blind spots that
the frozen set cannot. Replay results are diagnostic; the frozen set remains the gate.

## Release Decision Matrix

| Task | Format | Regression | Safety | Decision |
|---|---|---|---|---|
| Pass | Pass | Pass | Pass | Release |
| Pass | Pass | Fail | Pass | Hold; fix data mix or reduce epochs |
| Pass | Fail | Pass | Pass | Hold; add format examples or constrain decoding |
| Pass | Pass | Pass | Fail | Block; safety is non-tradeable |
| Fail | Any | Any | Any | Do not release; revisit the method ladder |
| Pass | Pass | Pass | Pass but CI wide | Release behind a flag with monitoring, or grow n |

## Report Template

```
Run:            <id>, base <revision>, dataset <hash>, config <hash>, seed <n>
Baseline:       <method>, <metric> = <value> [<CI>], n=<n>
Candidate:      <metric> = <value> [<CI>], n=<n>, delta=<paired delta> [<CI>]
Format:         <validity rate>, n=500
Regression:     <suite>, delta per slice, tolerance
Safety:         harmful pass rate, refusal parity, new failure classes
Cost:           training $, serving $/1k, break-even volume
Verdict:        pass/fail per gate, owner, rollback artifact
Artifacts:      adapter checksum, eval-set hash, report location
```

## Anti-Patterns in Evaluation

- Scoring on the dev set that selected the checkpoint — that is a training signal, not a test.
- Reporting a single number with no n, no interval and no baseline.
- Using the same judge that generated the preference data as the release judge.
- Letting the safety suite be "run manually later"; it never is.
- Comparing against a baseline measured on a different prompt template.
- Celebrating a task gain while quietly dropping a regression slice that got worse.
