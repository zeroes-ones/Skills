# Failure Taxonomy

A taxonomy exists so that "the agent failed" becomes a bucket you can count, alert, and test.
Ten buckets cover most production agent failures; a bucket that stays empty for a quarter is a
candidate for removal, and an "other" bucket above 5% means the taxonomy is incomplete.

| ID | Bucket | Signature in the trace | First diagnostic step |
|---|---|---|---|
| **F1** | `tool-schema-mismatch` | Tool returns 400/422; arg schema hash changed in the last deploy | Diff the tool's schema against the prompt's tool description |
| **F2** | `tool-error-loop` | Three or more identical tool calls with identical args; same error each time | Check retry policy and whether the error is retryable at all |
| **F3** | `tool-timeout` | Tool span duration at the deadline; child spans cut off | Separate dependency latency from wrapper timeout configuration |
| **F4** | `planner-drift` | Steps rise without new information; plan repeats; no tool returns new data | Look for a loop in the trajectory; check the stop condition |
| **F5** | `hallucinated-tool` | Output cites a tool or field that does not exist in the tool set | Compare the cited name to the registered tool list hash |
| **F6** | `guardrail-block` | `status = blocked`; policy id on the span | Confirm the block was correct; if so, this is not a failure |
| **F7** | `deadline-exhausted` | Turn ends `timeout`; model spans dominate the budget | Check prompt size and model latency against baseline |
| **F8** | `cost-blowout` | Token count above the task type's p99; retries or context growth | Attribute tokens per step; find the step that inflated context |
| **F9** | `stale-retrieval` | Retrieval span hit with a document older than its freshness bound | Check memory write path and index refresh lag |
| **F10** | `verifier-false-negative` | Verifier says fail, human review says the answer was correct | Audit the verifier's criteria against the accepted answer |

## Classification rules

1. **Classify at write time**, in the emitter or a post-span hook. Reviewers must not re-derive the
   bucket by reading raw spans.
2. **One bucket per span, many spans per bucket.** A run can carry F2 and F8; the terminal bucket is
   the one that ended the run, and the contributing buckets are recorded alongside it.
3. **Precedence when ambiguous**: `blocked` > `timeout` > tool error > planner > quality. The first
   terminal cause wins, because that is what an operator must fix first.
4. **Unknown is a bucket.** `F0 unclassified` with the raw error and a hash. Track its share weekly;
   above 5% the taxonomy needs a new bucket.
5. **Never classify on the model's own self-report.** "I could not complete the task because…" is
   evidence of a symptom, not a cause.

## Signals that distinguish the near-misses

| Pair that looks alike | Distinguishing signal |
|---|---|
| F2 retry loop vs F3 timeout | Retry loop: identical error returned fast. Timeout: span runs to the deadline. |
| F4 planner drift vs F8 cost blowout | Drift: steps rise, tokens per step flat. Blowout: steps flat, tokens per step rise. |
| F1 schema mismatch vs F5 hallucinated tool | F1: the tool exists, the args are wrong. F5: the tool does not exist. |
| F6 guardrail block vs F10 verifier false negative | F6: policy stopped the action. F10: the action happened and was judged wrong. |
| F7 deadline vs F3 tool timeout | F7: the turn's budget expires; no single tool span is at its own deadline. |

## What each bucket implies for the fix

- **F1** → tool schema and prompt must be versioned together; add a contract test.
- **F2** → retries need jitter, a cap, and a non-retryable class; the wrapper owns this.
- **F3** → the deadline must be split per dependency, not one global timeout.
- **F4** → add a progress signal (new information per step) and a stop rule.
- **F5** → generate the tool list from the registry at render time; never hand-write it.
- **F6** → usually correct behaviour; instrument the policy id so a false block is provable.
- **F7** → context budget and model selection, not a larger timeout.
- **F8** → per-step token attribution; cap context growth per turn.
- **F9** → freshness bound on writes and a staleness field on reads.
- **F10** → verifier criteria need their own eval; a verifier is a component, not an oracle.

## Taxonomy hygiene

- Keep the bucket list under a dozen; a long list is not read.
- Version the taxonomy and store the version on each classified span.
- Review buckets monthly: rename, merge, or retire with a note in the state log.
- Attach one real trace id per bucket as the canonical example — reviewers learn from examples far
  faster than from definitions.
- Never let a bucket name encode a fix ("add-retry") — buckets describe the failure, not the remedy.
