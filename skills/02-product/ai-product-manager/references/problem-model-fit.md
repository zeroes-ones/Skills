# Problem-Model Fit

Fit is not "the model can do this." Fit is "this model, on this population, at this cost, produces a decision the user is better off making." Three numbers decide it: the baseline, the prevalence-adjusted error profile, and the price of being wrong.

## The baseline comes first

Measure what already works before any model runs. A rule engine, a saved search, a template, or a human with a checklist often clears the user's bar for 70-90% of cases. The AI feature is only the residual — and often the residual is not worth the machinery.

| Baseline option | Typical coverage | Cost to build | Use when |
|---|---|---|---|
| Static template | 40-60% | Days | The task is structured and repetitive |
| Rules / decision table | 60-85% | Weeks | Domain experts can state the logic |
| Keyword or vector search | 50-80% | Days | The answer already exists in documents |
| Human queue | 100% (slow) | Headcount | Volume is low or error cost is high |

Write the baseline's number down with its sample and date. Every later "the model is better" claim is measured against it on the identical set.

## Prevalence changes the story

Precision depends on how common the positive class is. Recalls quoted from balanced benchmarks rarely survive contact with a 2% base rate.

Worked example, 1,000 items, 2% prevalence (20 positives), recall 90%, false-positive rate 40%:

- True positives: 0.90 × 20 = 18
- False positives: 0.40 × 980 = 392
- Precision: 18 / 410 ≈ **4.4%**

The same model "with 90% recall" is wrong about 19 times out of 20 when it flags something. Either the user tolerates that (a triage queue with cheap review) or the feature is unusable at this prevalence. Run this arithmetic before the demo, not after the launch.

## The fit brief (one page)

1. **User job** — the sentence the user would say, not the capability name.
2. **Decision taken** — what they do after seeing the output.
3. **Wrong-answer cost** — money, time, safety, or trust; be specific.
4. **Baseline** — what it achieves today, measured on how many cases.
5. **Residual** — the share of cases the baseline fails, and whether it is worth serving.
6. **Reversibility** — can the user undo the action in one step?
7. **Risk tier** — cosmetic, user-visible, financial/eligibility, or regulated.
8. **Kill criteria** — the measurement that would end the project, written before the spike.

## Kill criteria that survive politics

Pre-register at least two: one on quality, one on economics. Examples: "kill if accepted-without-edit is below 30% on the 240-case set" and "kill if cost per successful outcome exceeds $0.60 at 30-day volume." A kill criterion written after the results is a rationalisation, not a criterion.

## Signals that fit is real

- The baseline fails on a coherent, nameable subset — not random noise.
- The error cost is asymmetric and the product can exploit the cheap side (abstain, flag, draft-only).
- Users already do the work manually, so the value is time, not behaviour change.
- The output can be verified cheaply by a deterministic check or a fast human glance.
- Volume is high enough that per-item savings beat the fixed build cost.

## Signals that fit is fictional

- The only evidence is a curated prompt set or a vendor demo.
- The user cannot state what they would do differently.
- Correctness requires information the model does not have and cannot retrieve.
- A wrong answer is irreversible and undetectable by the person acting on it.
- Unit cost is unknown, or known only per token.
