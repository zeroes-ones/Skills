## Triage Patterns

- Silent failure (exit 0, no output) outranks loud errors: it misleads every future run.
- Group by skill before reading individually: volume names the repair queue.
- Resolve only after a fix lands; the fix-rate in `stats` is the loop's honesty metric.
- Recurring papercuts for one skill are eval candidates: turn the failure into a golden case.
