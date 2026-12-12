# Model Cards and System Cards — Templates and Review

A model card documents a model; a system card documents a deployed system. Governance needs both,
because a model is not a product and a product is not a model. The card's job is not marketing and
not completeness — it is to let a reviewer who was not in the room decide whether this thing is fit
for a stated purpose, and to let a future incident responder understand what it was.

## Model card — required fields

| Field | What it must contain | Failure if vague |
|---|---|---|
| Model identity | Name, version, date, provider, licence, architecture family | Version ambiguity makes every later claim untraceable |
| Intended use | The stated purpose, the users, and the deployment context | Broad "general purpose" statements void the limitations |
| Out-of-scope use | Explicit exclusions, ideally the near-misses you expect | Reviewers assume capability the model does not have |
| Training data | Sources, collection window, curation, known gaps, whether personal data | Hidden provenance blocks bias analysis |
| Evaluation | Datasets, metrics, disaggregation, sample sizes, dates, evaluator | Aggregate accuracy hides subgroup failure |
| Limitations | Known failure modes, languages and domains not covered | Omitted limitations become incidents |
| Ethical and legal considerations | Sensitive uses, rights impact, licensing constraints | Legal exposure discovered post-launch |
| Quantitative analysis | Disaggregated performance by relevant group and condition | One number cannot support a tier decision |
| Caveats and recommendations | What must be true for the model to be used safely | The card stops being an operating document |

For generative models add: context window and token limits, tool-use and retrieval behaviour,
refusal and safety behaviour, known jailbreak classes, provenance of outputs, and evaluation of
confabulation on the intended domain.

## System card — required fields

1. **Purpose and decision.** What decision the system informs, who makes the final decision, and
   what changes if the system is wrong.
2. **Architecture and dependencies.** Models used (with versions), retrieval sources, tool calls,
   vendor dependencies, and every point where an external model can change without your release.
3. **Data flows.** Inputs, personal data categories, retention, cross-border movement, and the link
   to the DPIA.
4. **Risk tier and rationale.** The classification with its citation, plus the exceptions considered.
5. **Control set.** Guardrails, human oversight, access control, logging, and the monitoring plan
   with thresholds.
6. **Evaluation summary.** Task performance, safety evals, bias testing, red-team results, and the
   acceptance thresholds that were agreed.
7. **Known limitations and residual risk.** What remains after controls, and who accepted it.
8. **Incident and change history.** Version timeline, incidents, and what changed as a result.
9. **Ownership.** Product owner, technical owner, governance approver, review date.

## Minimum viable card (small teams)

If the full template is disproportionate, ship these seven lines and nothing less:

- What it does, for whom, in what context.
- What it must never be used for.
- Which model and version, and how you are notified of a vendor change.
- What you measured, on what data, disaggregated by the groups that matter.
- What it gets wrong, and how you know.
- What a human does with the output, and how they can reverse it.
- Who owns it and when it is next reviewed.

## Worked example — condensed system card

```
System: S-014 Candidate Screening Assistant            Tier: High-risk (Annex III, employment)
Owner: Talent Acquisition Platform Lead                 Approver: AI Governance Board, 2026-02-03

Purpose: Rank inbound applications for a graduate engineering role and summarise CVs for
recruiters. The recruiter makes the decision; the system never auto-rejects.
Model: vendor-embed-v3 (pinned), hosted LLM summariser (pinned snapshot), in-house ranker v1.2.
Data: application text; no special-category data requested; retention 12 months.
Evaluation: NDCG@10 0.71 overall; recall parity within 0.04 across gender; no coverage claim for
  candidates with non-Latin-script names — known limitation, mitigation: manual review sample 10%.
Oversight: every shortlist reviewed by a recruiter; rejection reasons recorded; override rate
  reported weekly (target band 8-25%; outside band triggers review).
Monitoring: rank drift PSI > 0.2, override rate, candidate complaint rate, adverse-impact ratio.
Residual risk: adverse-impact ratio may breach 0.80 for one subgroup; accepted by CHRO with a
  90-day review and a documented remediation plan.
```

Note what makes this usable: pinned versions, a named decision-maker, a limitation with a
mitigation, a numeric threshold, and a named risk acceptor.

## Review questions (ask these, not "is the card complete?")

1. Could a new engineer deploy the wrong version from this card alone? If yes, versioning is weak.
2. Is every evaluation number dated and tied to a data snapshot? Undated metrics are folklore.
3. Are disaggregated results reported for the groups the tier decision depends on?
4. Does the limitations section name failures the team has actually observed?
5. Does the oversight section describe information and authority, or just a role title?
6. Is there a threshold that would trigger a rollback, and who can pull it?
7. Does the residual-risk section name a human who accepted it and a review date?

## Anti-patterns

- **Marketing card.** Strengths only, no limitations, no disaggregation. Reviewers cannot decide.
- **Stale card.** Card describes v2.1, production runs v2.3. Treat as a control failure.
- **Model-only governance.** A perfect model card with no system card cannot answer "who can reverse
  a decision about a person?"
- **Metrics without thresholds.** Reporting accuracy with no acceptance bar makes the number
  decorative.
- **Card written by the vendor only.** Deployer context (oversight, population, decision) is yours.
