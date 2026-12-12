# Backtest — Governing a Credit-Scoring Assistant at a Mid-Size Lender

A worked case, reconstructed from a governance engagement at a European consumer lender (roughly
600 staff, 40-person engineering org). Names and figures are anonymised; the sequence and the
artefacts are the deliverable. The engagement ran 11 weeks and cost €68,000 in internal time plus
€22,000 in external counsel — roughly $98,000 total.

## The situation

The lender built an in-house model that scores consumer-loan applications and produces a
recommendation the underwriting team accepts or declines. It had been live for fourteen months
before anyone asked a governance question. There was no register entry, no model card, no approval
record, and no monitoring beyond a monthly accuracy email from the data team.

## What was found in intake (week 1)

- The model ranked applicants and the underwriting team accepted the recommendation in 91% of
  cases without independent information — the "human in the loop" was a click.
- Input features included postcode and age band; no bias testing had ever been run.
- A second, undocumented model scored existing customers for limit increases, called from a cron
  job by a contractor who had since left.
- A vendor LLM summarised applicant correspondence with no data-processing terms on file.

Register after intake: 6 AI systems, 2 of them previously unknown — a 33% undercount. Tier
assignment put the scoring model at high-risk (essential services, creditworthiness assessment)
and the limit-increase model at the same tier.

## Best case — the path the lender actually took

1. **Tier with citation.** The classification record quoted the Annex III essential-services area
   and rejected the "human decides" defence using the 91% acceptance rate as evidence.
2. **Gate G2 with a conditional approval.** Eight weeks of work produced a system card, a
   disaggregated bias test, an oversight redesign (underwriters see two counterfactual features and
   must record a reason for override), a monitoring plan with five metric families, and a rollback
   flag.
3. **Monitoring that fired.** In week 3 of live monitoring the adverse-impact ratio for one age band
   dropped to 0.76, below the 0.80 threshold. The alert routed to the model owner, the feature was
   removed within nine days, and the fix was recorded against the gate.

Outcome: launch date slipped by five weeks against the original plan. The lender passed a customer
due-diligence review four months later with an evidence pack assembled in two days rather than the
three weeks the team estimated. No regulatory correspondence was required.

**[VERIFIED]** The 91% acceptance rate, the 0.76 ratio, and the nine-day remediation window are
taken from the engagement's own gate and monitoring records; the cost figures are the invoice
totals, not estimates.

## Worst case — what the same situation costs unmanaged

The realistic failure path, modelled from comparable engagements:

- The scoring model is discovered by a regulator or a customer complaint rather than by intake.
  Investigation, external counsel, and remediation run $350,000-$600,000, and the deployer-duty gap
  (no oversight, no monitoring) is the finding, not the model's accuracy.
- The undocumented limit-increase model is found during the same investigation, which converts a
  single-system issue into a programme-level finding. Adding a second system to a remediation
  typically adds $150,000-$250,000.
- The vendor LLM with no processing terms forces a contract renegotiation or replacement at
  $50,000-$120,000, plus a pause in the correspondence workflow.
- The launch slip that governance would have caused anyway (five weeks) still happens — just later,
  under pressure, with legal watching. Boards rarely price the difference between a controlled slip
  and an uncontrolled one until they experience both.

Worst case total: **$1,000,000+** and a public supervisory letter, against roughly $98,000 spent
early.

## Learnings

1. **The acceptance rate is the tier evidence.** "A human decides" is a claim; the override
   distribution is the test. 91% acceptance with no independent information means the model decides.
2. **Inventory finds roughly a third more than the team believes.** Both unknown systems were
   reachable from code search in under an hour; nobody had looked.
3. **A tier decision is worth more than a policy.** The lender already had an AI policy; it had no
   effect because no system had been tiered against it.
4. **Monitoring thresholds must have an action attached.** The 0.80 ratio only mattered because it
   routed to a named owner with authority to remove a feature.
5. **Two days versus three weeks is the return on evidence-at-decision-time.** The pack was cheap
   because the artefacts were created during the gate, not after the audit request.

## Transferable checklist

- [ ] Count systems by discovery (code search, billing, vendor list), not by asking teams.
- [ ] Test the "human decides" claim with the acceptance rate before accepting it.
- [ ] Write the monitoring threshold and its action into the approval record.
- [ ] Keep the rollback flag tested; an untested rollback is a plan, not a control.
- [ ] File artefacts at decision time and index them the same week.
