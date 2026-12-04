# Worked Case — property-based-testing-engineer

Backtest of the skill's core behaviour, backed by its golden regression cases
(`evals/golden/property-based-testing-engineer/cases.json`), all passing via
`bash scripts/eval-skill.sh property-based-testing-engineer` at commit time (2026-12-03).

## Input

Test an encoder/decoder pair for all inputs.

## Expected behaviour

Round-trip property derived from the spec.

## Reference output

Round-trip property: encode then decode returns the original value for all generated inputs, including edge and invalid cases.

## Verification

- [VERIFIED] golden cases pass: `bash scripts/eval-skill.sh property-based-testing-engineer`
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
