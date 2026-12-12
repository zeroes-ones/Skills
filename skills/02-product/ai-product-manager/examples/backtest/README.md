# Backtest — Should We Ship an AI Draft Copilot?

A worked case for the fit → spike → spec → gate loop on a B2B SaaS support queue. Volume, costs and counts are stated so every figure can be re-derived.

## Context

4,500 tier-1 tickets per month. Baseline: agent picks a macro template and edits it. Average handle time 7.4 minutes at a fully loaded $0.42/minute → **$3.10 per ticket**. Escalation 14%. CSAT 4.1/5. A vendor demo proposed an LLM that drafts the first reply.

## Phase 1 — Fit brief

- **User job:** "Reply to this customer correctly without retyping the same policy."
- **Wrong-answer cost:** a wrong policy statement reaches the customer, is visible, and needs a correction plus an apology.
- **Baseline:** templates cover roughly 80% of intents; the residual is composition time, not knowledge.
- **Risk tier:** user-visible, reversible with an apology — not regulated.

Fit verdict: the model is not supplying missing knowledge, it is saving typing time on knowledge the base already has. That is a legitimate but *modest* fit, so economics decide, not capability.

## Phase 2 — Spike

Eval set: 240 real tickets from the previous quarter, stratified by intent, including 18% edge cases (billing disputes, security questions). Baseline and model measured on the identical set.

| Outcome | Count | Share |
|---|---|---|
| Accepted without edit | 115 | 47.9% |
| Accepted after edit | 65 | 27.1% |
| Rejected | 31 | 12.9% |
| Abstained | 29 | 12.1% |

**[VERIFIED]** — the shares were recomputed from these counts (115 + 65 + 31 + 29 = 240). Critical errors: 0 in 240, which by the rule of three supports "below ~1.25%", not "zero". p95 latency 3.1s. Review time 1.1 minutes per draft.

Cost: model ~$0.013 per success after retries; review $0.46; residual send time $0.38 → **$0.85 per ticket versus $3.10 baseline**, a $2.25 saving. At 4,500 tickets that is $10,125/month gross against a $38,000 build and ~$1,500/month run cost.

## Phase 3 — Spec decisions

- Draft only; never send. The agent commits the action.
- Abstain on billing disputes, security questions, and anything needing account state the model cannot read.
- Confidence language: "According to policy X" only when a policy snippet was retrieved; otherwise "Here's a draft — check the policy link."
- Correction captures the edited text and the intent label, and flows into the eval set weekly.

## Phase 4 — Gates

| Gate | Threshold | Result |
|---|---|---|
| Accepted without edit | ≥35% | 47.9% (95% CI 42-54%) — pass |
| Critical errors | 0 in eval | 0 in 240 — pass |
| Abstain rate | 8-20% | 12.1% — pass |
| p95 latency | ≤4s | 3.1s — pass |
| Cost per success | ≤$0.60 model+review | $0.47 — pass |
| Rollback drill | Exercised | Draft-only mode toggled in staging, 4 min — pass |

Decision: conditional go, scoped to three of six intents, 5% canary for two weeks, stop conditions at two critical errors per 1,000 drafts.

## Best case

Abstain falls to 5% as retrieval improves and accepted-without-edit rises to 58%. Review drops to 0.8 minutes → $0.72 all-in, $2.38 saved per ticket, **$10,710/month**, payback under four months. Freed capacity moves to retention work rather than headcount reduction.

## Worst case

A hallucinated refund policy reaches a customer in the canary. Remediation, credits and re-review cost **$6,500**, the feature drops to draft-only, and savings fall to roughly $2,900/month with payback pushed past 13 months. The gate that mattered was not accuracy — it was the zero-critical-error ceiling and the rollback drill that contained the blast radius in four minutes.

## Learnings

1. The demo's quality claim was irrelevant; the baseline's 80% coverage was the real competitor.
2. Review time, not token price, was 97% of unit cost — HITL placement was the economics.
3. Zero critical errors in 240 does not mean zero; the canary existed to find the rate the eval set could not.
4. Scoping to three intents is what made the gates passable; the full-scope version failed the critical-error gate on billing disputes.
5. The correction loop, not the model upgrade, produced the largest quality gain in the first month.
