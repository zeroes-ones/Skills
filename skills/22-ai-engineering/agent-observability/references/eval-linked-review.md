# Eval-Linked Trace Review

The review loop is where observability stops being a cost centre. Its output is not a report; it is
a smaller set of tests that encode what production actually does.

## The weekly loop (60 minutes)

| Minute | Step | Artefact |
|---|---|---|
| 0–10 | Pull the week's failure buckets, ranked by count and by cost | Bucket table with deltas |
| 10–25 | Read one trace per bucket, oldest first | A one-line cause statement per bucket |
| 25–40 | Pick candidates: new signature, rising signature, expensive success | Candidate list, max 5 |
| 40–55 | Freeze each candidate as a case (inputs + tool outputs + verdict) | Case files in the eval repo |
| 55–60 | Assign owners; note what was deliberately not promoted | Updated state log |

The loop fails in two predictable ways: it reviews too many traces (the meeting becomes reading
club) and it promotes nothing (the same failure is read again next week). Cap at five candidates.

## Selection criteria: which traces become cases

| Criterion | Promote? | Why |
|---|---|---|
| New failure signature, reproducible | **Yes** | Cheapest possible regression test |
| Rising frequency of a known signature | **No — fix the cause** | A test would only re-prove the known bug |
| Success with cost in the p99 | **Yes** | Cost regression case with a token budget |
| Failure caused by an external outage | **No** | Environmental; encode as a degraded-mode case only if a fallback exists |
| Failure with non-deterministic tool output | **Only after freezing** | Without a frozen tool response it will flake |
| Guardrail block, correctly applied | **No** | Expected behaviour; assert the policy id instead if it matters |

## Freezing a trace into a case

1. **Capture the exact inputs** — user message plus the relevant retrieved context, hashed and
   redacted per the capture policy.
2. **Freeze tool outputs** — record the tool result for each call in order. A case that calls a live
   API is a flaky case.
3. **Record the environment** — agent version, prompt version, model, tool versions. A case that
   passes on a different model is testing a different system.
4. **State the expected behaviour** — the verdict and the criterion, not the exact wording. Exact
   strings turn every phrasing change into a failure.
5. **Prove it is red then green** — run it against the failing version, confirm failure, apply the
   fix, confirm pass. A case that was never red proves nothing.
6. **Attach the trace id** — the case and the production evidence must stay linked.

## Deduplication by signature

Two traces are the same case when they share: failure bucket, terminal tool, and the first divergent
step's shape. Hash those three into a `signature`. Promotion is one case per signature, not one per
trace — otherwise a thousand-instance bug becomes a thousand near-identical tests.

```
signature = sha256(bucket || terminal_tool || first_divergence_shape)
```

Keep a counter per signature. Frequency is the prioritisation input; the signature is the identity.

## Where traces improve the suite beyond new cases

- **Calibrating judges** — sample verdicts weekly and compare to human review; a verifier whose
  agreement drops is a failing component (F10), not a noisy test.
- **Pruning dead cases** — a case whose signature has not appeared in 90 days and which no code
  change can break is a candidate for retirement. Suites rot upward.
- **Setting thresholds** — p95 latency and cost per success come from traces; evals alone cannot
  tell you what normal looks like.
- **Detecting drift** — a slow rise in steps-per-turn or tokens-per-task shows up in traces weeks
  before it shows up as a failed eval.

## Anti-patterns in the loop

- **Promoting a failure you cannot reproduce** — it enters the suite as a permanent flake and
  teaches the team to ignore red.
- **Promoting the symptom** — "the answer contained the wrong number" without the tool output means
  the case tests nothing stable.
- **Reviewing with no bucket counts** — the loudest trace, not the most common one, gets the work.
- **No expiry** — cases accumulate; after a year half the suite tests prompts that no longer exist.
- **Reviewing alone** — the on-call sees failure shape, the eval owner sees coverage; the loop needs
  both perspectives in the same 60 minutes.

## Loop health metrics

| Metric | Healthy | Degraded |
|---|---|---|
| Cases promoted per month | 2–5 | 0 for 6 weeks, or 40 (nobody is deduplicating) |
| Red-before-green rate of promoted cases | 100% | Anything below — the case was written after the fix |
| `F0 unclassified` share | < 5% | Rising — the taxonomy is stale |
| Median time from first trace of a signature to a case | < 2 weeks | Months, or never |
| Suite size year over year | Flat or slightly up | Doubling — pruning is not happening |
