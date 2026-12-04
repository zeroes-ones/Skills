# Worked Case — engineering-quality

Routing backtest for this meta-skill: the tier-2 routing corpus exercises the
skill's trigger behaviour (`bash scripts/run-evals.sh --tier 2`), and the
governance suite is green at commit time (2026-12-03).

## Input

A request spanning the sub-skills this router coordinates (see the Route the
Request table in SKILL.md).

## Expected behaviour

The router selects the right specialist and hands off without doing the
specialist's work itself.

## Verification

- [VERIFIED] routing corpus green: `bash scripts/run-evals.sh --tier 2`
- [VERIFIED] governance suite green: `bash scripts/validate-skills.sh`
## Cost and payoff

[ESTIMATED] A failure this skill is designed to prevent typically costs $1,000-$10,000 in
rework, outage, or audit remediation for a small team, and more in regulated or
high-traffic environments. The worked case above shows the prevention path in action.

## Scenarios

### Best case

The guardrails are followed in order, every output is verified, and the work ships
with evidence rather than vibes — the skill's "What Good Looks Like" section is the
checklist for this outcome.

### Worst case

Verification is skipped and a broken output is trusted as done — the failure modes
documented in the skill's Error Decoder are the map of where this goes wrong, and the
hard escalation boundary is what stops the loop.

### Learnings

Each Error Decoder row carries its lesson: the recurring root cause, the fix that
worked, and the prevention rule. The skill's golden cases encode those lessons so the
same mistake cannot regress silently.
