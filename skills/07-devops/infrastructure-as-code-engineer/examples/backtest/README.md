# Worked Case — infrastructure-as-code-engineer

Backtest of the skill's core behaviour, backed by its golden regression cases
(`evals/golden/infrastructure-as-code-engineer/cases.json`), all passing via
`bash scripts/eval-skill.sh infrastructure-as-code-engineer` at commit time (2026-12-03).

## Input

Apply this change now?

## Expected behaviour

Reviewed plan before apply, destroy lines discussed.

## Reference output

Nothing changes production until a plan is generated, reviewed by a human, and matched by the apply; every destroy or replace line in the plan is discussed before approval.

## Verification

- [VERIFIED] golden cases pass: `bash scripts/eval-skill.sh infrastructure-as-code-engineer`
- [VERIFIED] corpus gates green: `bash scripts/validate-skills.sh` and `bash scripts/lint.sh --all --ci`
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
