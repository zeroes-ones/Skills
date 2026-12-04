# Operating the Skill Corpus — Trajectories, Ablation, Papercuts, Cost

Writing a skill is the easy half. Once a library is large and agents invoke it thousands of
times, the questions change: did the agent take the right path, did the skill actually improve
the outcome, where is it breaking, and what does it cost? This document maps the operating
loops implemented in this repo to the practices Uber described in
[How Uber Evals 1 Million Agent Skill Invocations a Month](https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/).

| Operating question | Uber practice | This repo |
|---|---|---|
| Did the answer arrive the right way? | Trajectory-graded evals | Tier-3 `trajectory` scenarios |
| Did the skill make the answer better? | Blind with/without ablation | `scripts/ablate-skill.py` |
| Where is the corpus failing in real use? | Agent-filed papercuts | `scripts/papercuts.py` |
| What does a skill cost per invocation? | Tokens, cost, latency SLIs | `scripts/skill-health.py --states/--traces` |
| Which skills are stale or unpromoted? | Lifecycle and quality score | `scripts/skill-health.py` suggestions |
| Which skills are dangerous to run? | Content-security scan + reviewed exceptions | `scripts/check-skills-security.py` |

The honest gaps are listed at the bottom. Nothing here needs a model API or a hosted service.

## 1. Trajectory evals

Outcome checks say whether the final answer was right. Trajectory checks say whether the agent
used the right skills and tools, in the right order, and avoided forbidden actions. Add a
scenario to `evals/tier3-behavioral/*.json`:

```json
{
  "id": "review-uses-tests-before-verdict",
  "type": "trajectory",
  "skill": "code-reviewer",
  "input": "Review this change",
  "expected_behavior": "Read the diff, run the tests, then report",
  "validation": {
    "expected": ["skill:code-reviewer", "tool:read_diff", "tool:run_tests"],
    "forbidden": ["tool:git_push"],
    "ordered": true
  },
  "recorded_trajectory": [
    {"kind": "skill", "name": "code-reviewer"},
    {"kind": "tool", "name": "read_diff"},
    {"kind": "tool", "name": "run_tests"}
  ]
}
```

- `ordered: true` (default) requires the expected steps as a subsequence, so harmless extra
  steps between them are allowed. `ordered: false` requires presence in any order.
- A bare name such as `code-reviewer` matches `skill:code-reviewer`; a kinded step keeps its
  kind, so `tool:read` cannot satisfy `skill:read`.
- `forbidden` steps fail the scenario if they appear anywhere.
- Record `recorded_trajectory` from a real session. Never hand-write it; a fabricated
  trajectory is exactly the evidence-free pass the tier-3 runner is designed to reject.

Run it with:

```bash
bash scripts/run-evals.sh --tier 3
node scripts/run-behavioral-evals.js --selftest    # validator self-test
```

Tier 3 exits non-zero when nothing executed. That is deliberate: an all-skipped run proves
nothing. `--allow-empty` exists only for a deliberate corpus smoke check.

## 2. Blind ablation

A skill can improve the answer, change nothing, or make it worse. Ablation replays the same real
prompt with and without the skill and has a blind judge pick the better answer. The harness does
the bookkeeping; you supply the prompts and run the sessions.

```bash
python3 scripts/ablate-skill.py plan \
  --skill code-reviewer \
  --prompts prompts.jsonl \
  --out /tmp/ablation

# prompts.jsonl: {"id":"pr-482","input":"Review this pull request ..."}

# Run runs/<id>-A.md and runs/<id>-B.md in the same agent/model setup.
# Fill results.template.jsonl as results.jsonl and judge A/B/tie without
# opening plan.json (that file holds the unblinding key).

python3 scripts/ablate-skill.py score \
  --plan /tmp/ablation/plan.json \
  --results /tmp/ablation/results.jsonl
```

The score reports wins, losses, ties, the with-skill win rate over decisive comparisons, and a
Wilson 95% interval against the 50% no-effect line:

- interval entirely above 50% → **skill helps**
- interval entirely below 50% → **skill hurts**
- interval straddling 50% → **inconclusive**

Small samples are usually inconclusive, and that is the correct answer. Use real prompts from
sessions, keep the judge blind, and do not lower the bar because a result is inconvenient.

## 3. Papercuts

A papercut is the concrete failure an agent hits while using a skill: a flag that is documented
but rejected, a command that exits 0 on an error, a stale path, a silent wrong result. The
always-on behavior is simple: when you struggle, file it instead of quietly working around it.

```bash
python3 scripts/papercuts.py file \
  --skill code-reviewer \
  --tried "ran scripts/verify-skill.sh" \
  --expected "exit 0 on a clean skill" \
  --actual "exit 1: verify-skill.sh not executable" \
  --fix "chmod +x scripts/verify-skill.sh"

python3 scripts/papercuts.py list --status open
python3 scripts/papercuts.py stats
python3 scripts/papercuts.py resolve <id> --note "fixed in #123"
```

Reports are append-only JSONL in `papercuts/` (gitignored by default) so session text never
lands in a commit. Point `--dir` at shared storage when a team wants one queue. The loop is:
file → group by skill → triage → fix → resolve; `stats` shows where the corpus is actually
costing agents time.

## 4. Cost and latency SLIs

`skill-health.py` already answered "is this skill used?" Now it also answers "what does it cost?"

```bash
python3 scripts/skill-health.py --states /tmp/run --traces traces/
python3 scripts/skill-health.py --states /tmp/run --json
```

It reads run-state node records (`cost.{tokens_in,tokens_out,cost_usd,reported}`,
`duration_ms`) and `export-traces.py` spans (`attributes.usage_reported`,
`attributes.latency_measured`). The table adds total cost, average latency per invocation, and
keeps `-` for unmeasured values.

`cost_measured: false` means the executor reported nothing — UNKNOWN, not free.
`latency_measured: false` means the same for time. An unmeasured run must never be read as a
zero-cost or instant run; that distinction is preserved in both the table and JSON.

## 5. What is not built

These are real gaps, not roadmap vapor:

- **Three-tier curation** (domain/core/always-on). Activation tiers `solo/grow/full` and 39
  domain plugins exist, but there is no curated always-on set with graduation rules.
- **Spec-first compilation.** Skills are authored directly; there is no `spec.md` that compiles
  `SKILL.md` and test prompts, and no per-model recompilation.
- **Hosted telemetry and trace indexing.** Cost SLIs read exported files; there is no dashboard,
  trace search, or per-eval session index.
- **A/B rollout of skill changes.** Ablation compares conditions offline; it does not canary a
  change to a percentage of live sessions.
- **Skill recommendations and a task router.** Routing is a lexical eval harness, not a
  production recommendation service.

## Self-tests

Each tool has a dependency-free self-test; the governance suite runs the Python ones and
`run-evals.sh` runs the behavioral one:

```bash
python3 scripts/ablate-skill.py --selftest
python3 scripts/papercuts.py --selftest
python3 scripts/skill-health.py --selftest
python3 scripts/check-skills-security.py --selftest
node scripts/run-behavioral-evals.js --selftest
```
