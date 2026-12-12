# Human-in-the-Loop UX

Human-in-the-loop is an economic decision, not a moral one. Put a person where expected error cost exceeds the cost of review — and design the review so it stays honest.

## Placement patterns

| Pattern | When | Failure risk |
|---|---|---|
| Human decides, AI advises | High error cost, low volume, regulated | Reviewer defers to the model ("automation bias") |
| Human approves before action | Error detectable in under a minute | Rubber-stamping at high volume |
| Human audits after action (sampled) | Errors surface late but are recoverable | Audit sample too small to detect drift |
| No human, monitored | Reversible, low cost per error | Silent failure with no reporting channel |

## Review economics

Compute before designing the queue:

```
expected unreviewed cost per item = P(error) × cost(error)
review cost per item            = minutes × loaded rate
review is justified when          expected cost × detection_gain > review cost
```

Example: 15% error rate, $40 average error cost, 1.2 minutes at $0.70/minute review cost. Unreviewed expected cost is $6.00 per item; review costs $0.84. Review wins — if reviewers detect 80% of errors, the expected saving is $4.80 per item. At a 2% error rate the same maths gives $0.80 expected cost, and 100% review no longer pays.

## Keeping review honest

- **Sample, don't sweep.** 5-10% random audit plus 100% of high-risk segments usually beats 100% of everything.
- **Vary order and hide model identity.** Reviewers who know a draft came from the model approve more of it.
- **Score agreement, not volume.** Track reviewer-to-reviewer agreement; a collapsing agreement score means the queue is theatre.
- **Rotate.** Fatigue sets in within about two weeks; rotate reviewers or shrink the queue.
- **Feed disagreements back.** Every reviewer override is a labelled example for the next eval set.

## Confidence presentation

Users calibrate trust from the interface, not the model card. Three rules:

1. **Match language to evidence.** "We found in policy X" requires retrieval; "this looks like" is inference; "I can't confirm" is abstention.
2. **Never fake precision.** A percentage implies calibration. Show it only if a calibration run demonstrated it.
3. **Make abstention actionable.** "I can't confirm this — here is the policy page and the escalation button" beats a blank state.

## Correction design

| Element | Minimum | Better |
|---|---|---|
| Edit | Free-text overwrite | Structured field edit with diff |
| Accept | One click | One click plus reason on reject |
| Capture | Store corrected text | Store input, output, correction, segment, reviewer |
| Feedback | Thumbs up/down | Reason codes tied to failure taxonomy |
| Loop | Monthly review | Weekly triage into eval set |

## Escalation paths

Define three: automatic (low confidence or restricted segment), user-initiated ("talk to a person"), and reviewer-initiated (cannot verify). Each needs a queue, an SLA, and a visible status. An escalation with no SLA is an abandonment with extra steps.

## Anti-patterns in trust UX

- A single confidence score across every task type, regardless of stakes.
- "AI-generated" labels that appear once and never again.
- Review screens that pre-select approve.
- Undo windows shorter than the user's ability to notice the error.
- Correction buttons that discard the correction.
- Hiding the abstain rate from the team that owns the feature.
