# Model-Behavior Spec

The behavior spec is the contract between product and engineering. It describes what the system does on the happy path, what it refuses, what it does when unsure, and what the user can do about it. A prompt is an implementation detail; the spec is the requirement.

## Spec skeleton

```
1. Purpose and user job
2. Input contract        — what the system accepts, what it rejects, size limits
3. Output contract       — schema, required fields, allowed values, citations
4. Competence boundary   — the segments where it must abstain
5. Confidence policy     — what language is allowed at which evidence level
6. Failure behavior      — abstain, low confidence, tool error, timeout
7. Correction path       — how a user fixes an output, and where the fix goes
8. Fallback ladder       — model → smaller model → rules → human → explicit refusal
9. Non-goals             — what this feature explicitly will not do
10. Eval definition      — dataset, metric, threshold, owner
```

## Input contract

State the accepted types, the maximum length, the required context, and the rejection rule. Example: "Accepts a ticket body plus account tier. Rejects attachments, free-text PII fields, and tickets older than 90 days, returning a typed error the UI renders as a request for more context."

Rejections must be explicit and typed. Silent truncation is how a feature ends up answering a different question than the user asked.

## Output contract

Every field has a type, a nullability rule and a consumer. If the UI shows a claim, the output must carry the evidence for it or the UI must not show the claim as fact.

| Field | Type | Rule |
|---|---|---|
| `answer` | string | ≤ 400 chars; no policy claims without `sources` |
| `sources` | array | ≥1 id when `answer` asserts a fact; empty otherwise |
| `confidence` | enum | `high` / `medium` / `low` / `abstain` — never a raw percentage unless calibrated |
| `abstain_reason` | enum | `no_source`, `out_of_scope`, `ambiguous_input`, `policy_restricted` |
| `suggested_action` | enum or null | Only values the product supports |

## Competence boundary

Name the segments where the model must not answer. Typical boundaries: legal or medical advice, pricing exceptions, anything requiring an account state the system cannot read, languages outside the eval set, and inputs shorter than a minimum context.

The boundary is a product decision with a legal dimension, so it needs an owner and a review date. "The model seems fine on those" is not a boundary.

## Confidence policy

Confidence is a UI promise, not a model output. Define three tiers and the language each permits:

- **High** — verified retrieval or deterministic check passed: "According to policy X, …"
- **Medium** — model inference over retrieved context: "This looks like …, based on …"
- **Low / abstain** — no supporting evidence: "I can't confirm this; here is where to check."

Never display a numeric confidence unless a calibration run showed predicted probabilities match observed accuracy within a stated tolerance. Uncalibrated "87% confident" is a false precision claim and the fastest way to lose trust.

## Failure behavior

Enumerate each failure and its user-visible result: model timeout, tool error, empty retrieval, ambiguous input, policy block, rate limit. Each needs a screen, a message, and a next action. A spinner that becomes a generic error is a spec defect.

## Correction path

The correction must capture the corrected value, not just disapproval. Minimum viable: editable output, one-click accept, and a stored `{input, model_output, corrected_output, segment}` record that flows into the eval set. A thumbs-down with no text is telemetry theatre.

## Non-goals

Write three to five. Non-goals prevent scope drift and give reviewers something to reject. Example: "Does not decide refunds; does not quote prices; does not speak to compliance obligations; does not operate on accounts in collections."

## Spec review checklist

- Every output field has a consumer and a rule.
- Every failure state has a designed screen.
- Every abstain reason maps to a fallback.
- The competence boundary names segments, not vibes.
- The eval definition cites a dataset version and an owner.
- A reviewer outside the team can implement from the spec without asking a question.
