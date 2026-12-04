---
name: papercut-filer
description: "Use when an agent hits friction with a skill, tool, or workflow in this repository: a documented flag the tool rejects, a command that exits 0 on an error, a silent wrong result, a stale path, or repeated struggle against broken instructions. Handles filing structured papercut reports (tried, expected, actual, proposed fix) via scripts/papercuts.py and checking existing reports before filing. Do NOT use to fix the underlying bug (debugging-and-error-recovery, skill-curator), to review pull requests or diffs, to report product defects outside this library, or to log ordinary user complaints (customer-support-engineer)."
author: "Sandeep Kumar Penchala"
type: framework
status: active
version: "1.0.0"
updated: 2026-12-03
tags: [papercuts, feedback-loop, agent-operations, friction, telemetry, always-on]
license: MIT
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples:
  - skills/00-framework/papercut-filer/examples/backtest
  consumes_from: [using-agent-skills]
  feeds_into: [skill-curator, debugging-and-error-recovery]
token_budget: 3000
workflow:
  artifacts:
    inputs: [friction-incident, skill-name]
    outputs: [papercut-record]
  completion:
    criteria:
      - "The report carries tried, expected, actual, and a proposed fix"
      - "Existing reports were checked so the report is not a duplicate"
      - "No secrets, prompts, or file contents are embedded in the report"
    evidence: required
  escalate_to: [skill-curator]
---

# Papercut Filer

> **Portability target:** Spec-level. This skill encodes the always-on friction-reporting discipline, not the storage backend. The report schema transfers; the `papercuts.py` path is this repository's implementation.

Agents waste the most tokens not on hard problems but on broken instructions: a flag the help text promises and the tool rejects, a command that exits 0 on an error, a query that returns nothing when it should match. Working around these silently costs every future session the same tokens again. The fix is a structured report filed at the moment of friction — a papercut. Uber measured the payoff of making this an always-on behavior: agents filed thousands of reports in three months, hundreds were fixed, and the fixes measurably improved workflows and token efficiency. This skill makes filing the default, not the exception.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | A skill instructs something the tool/flag/API rejects | **Core Workflow** — file immediately after the workaround |
| A2 | A command exits 0 while the intended result is missing or wrong | **Core Workflow** — file with the exit-code evidence |
| A3 | The agent has spent many turns fighting the same error | **Decision Tree 1** — friction vs. own error |
| A4 | A skill's path, flag, or schema appears stale | **Core Workflow** — file the expected-vs-actual delta |

### Intent Route Questions

1. Is the friction caused by the instructions (a papercut) or by the task itself (not one)?
2. Which skill or tool owns the broken step?
3. Is there an existing report for this? Check `scripts/papercuts.py list --skill <name>` first.

## Anti-Rationalization **(QUICK)**

**AR-01 Silent workarounds are forbidden:** You CANNOT quietly route around broken instructions and move on. Every future session pays your token bill again.

**AR-02 "I'm not sure it's a bug" is not a reason to skip filing:** You CANNOT wait for certainty. A papercut is a report, not a conviction; triage happens after filing.

**AR-03 Reports never carry secrets:** You CANNOT paste prompts, file contents, keys, or tokens into a report. The store is gitignored, but the schema only needs behavior, not data.

**AR-04 No duplicate spam:** You CANNOT file a report that already exists. One root cause, one record; add evidence to the existing one if possible.

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | File the papercut before or immediately after the workaround — never instead of it | Friction resolved without a report | File retroactively with the observed workaround as evidence |
| R2 | Report the behavior delta: tried → expected → actual → proposed fix | A field is empty or vague | Refuse to file until the four fields are concrete |
| R3 | Check `papercuts.py list` before `file` | A new report about the same symptom | Stop; add to the existing report instead |
| R4 | Keep the report about the instructions, not the data | Secrets or file contents appear in a field | Strip them before writing |
| R5 | Use the real skill name; `--allow-unknown` only for repo tools without a skill | Name mismatch | Look up the owning skill in skills-flat first |

## Anti-Hallucination

- **Admit uncertainty** — If you cannot tell whether the instructions or the tool is at fault, say so in `actual` and mark the report "needs triage".
- **Flag your knowledge cutoff** — If a flag or schema changed in a version you have not seen, state the version you tested.
- **Never guess security** — Never include credentials, tokens, or exfiltration-sensitive paths in any field.
- **[VERIFIED]** — Quote the exact expected behavior from the skill text and the exact observed behavior; both must be reproducible.

## The Expert's Mindset **(QUICK)**

The best papercuts read like a bug report a maintainer can fix without asking a single question. That means the writer treats *the delta* as the artifact: what the instructions promised, what actually happened, and the smallest fix that would have closed the gap. Experts file at the moment of friction, when the evidence is fresh, and they file small — one root cause per report. They know the loop's value is aggregated: one report is a data point, a hundred reports per skill is the repair queue that actually gets fixed.

### What Papercut Writers Know **(STANDARD)**

- **Exit 0 is not success.** A command that returns zero while the expected output is missing is a *worse* report than a loud error — it will mislead every future run.
- **The workaround is evidence.** The thing you did to get past the friction tells the fixer what the instructions should have said.
- **Triaging happens after filing.** The bar for filing is "this cost me real tokens", not "I can prove a defect".
- **Duplicates are the second-most-common waste** (after not filing at all). One root cause, one record.
- **Owners act on volume.** Uber's loop fixed hundreds of papercuts because reports were grouped by skill; a one-off rant is not a queue.

### When to Break Your Own Rules **(DEEP)**

<!-- DEEP: 10+min -->
During a live incident, work the incident first and file after recovery — the report still matters, but the fix is the priority. And a friction that is clearly *your* error (you misread the skill, you used the wrong flag the text warns about) is not a papercut; it is a lesson, and filing it anyway is noise that hides real reports.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What filing looks like |
|-------|-------|------------------------|
| L1 Solo | Your own sessions | File every friction against the skill name; review your own queue weekly |
| L2 Small | A team repo | Reports are reviewed in PR/planning; owners assigned per skill |
| L3 Medium | A maintained library | stats by skill drives the repair queue; fix-rate is tracked |
| L4 Enterprise | Thousands of skills | Reports flow to a dashboard grouped by skill, triaged, fixed, and regression-checked |
| L5 Scale | Cross-org | Shared schema across agents; papercut loops feed evaluation sets |

## When to Use **(QUICK)**

**Use this skill when:**

1. **A skill's instructions fail as written** — wrong flag, stale path, missing step.
2. **A tool accepts a command but produces a wrong or empty result** — silent failures are the worst kind.
3. **You caught yourself fighting the same error for many turns** — that is the filing trigger.
4. **You discovered a workaround** — the workaround is the proposed fix.
5. **You are asked to report friction or to review the papercut queue** — `list` and `stats` are part of the loop.

## When NOT to Use **(QUICK)**

**Do NOT use this skill when:**

1. **Fixing the underlying bug** — File here, then hand off to `skill-curator` or `debugging-and-error-recovery`.
2. **The failure is your own misreading** — Correct your reading; do not file noise.
3. **Reporting user-facing product defects** — Use `customer-support-engineer`.
4. **You are mid-incident** — Recover first (`incident-responder`), file after.

## Decision Trees **(STANDARD)**

### Decision Tree 1: Friction or my own error?

```
Did the instructions, flag, or schema fail as written?
├─ YES → Is the failure reproducible from the skill text alone?
│   ├─ YES → FILE (papercut — instructions are broken)
│   └─ NO  → Environment-specific? State the environment and FILE as conditional
└─ NO  → Did the skill warn me about exactly this?
    ├─ YES → Do NOT file — it is a lesson, not a papercut
    └─ NO  → Unclear → FILE with "needs triage" in actual
```

### Decision Tree 2: Which fields go in the report?

```
What was tried (exact command/step)?
└─ What was expected (quote the skill's promise)?
    └─ What actually happened (exit code, output, empty result)?
        └─ What would fix it (smallest change to the instructions)?
            └─ Any field vague? → Rework before filing
```

### Decision Tree 3: New report or existing one?

```
papercuts.py list --skill <name> shows a report with the same symptom?
├─ YES → Add your evidence to that report (or note it); do NOT file a duplicate
└─ NO  → file the report with the four fields
    └─ Unknown skill? → locate the owner in skills-flat, or --allow-unknown for tools
```

## Core Workflow **(STANDARD)**

### Phase 1: Capture at the moment of friction (~2 min)
1. **Do:** Note the exact command or step, the expected behavior quoted from the skill, and the actual result (exit code, output).
2. **Verify:** The actual is reproducible — run it once more if cheap.
3. **Output:** The four fields in draft.

### Phase 2: Check for an existing report (~1 min)
1. **Do:** `python3 scripts/papercuts.py list --skill <name>` (and `--status open`).
2. **Verify:** No report shares the same root cause.
3. **Output:** Existing-report decision (Tree 3).

### Phase 3: File (~1 min)
1. **Do:** `python3 scripts/papercuts.py file --skill <name> --tried "..." --expected "..." --actual "..." --fix "..."`.
2. **Verify:** The record echoes back with a pc- id and no secrets in any field.
3. **Output:** The papercut id, quoted to the user.

### Phase 4: Continue and confirm ownership (~1 min)
1. **Do:** Resume the task with the workaround; tell the user the report id and what you proposed as the fix.
2. **Verify:** The report exists: `python3 scripts/papercuts.py list | grep <id>`.
3. **Output:** A one-line handoff to `skill-curator` if the queue is theirs to triage.

**Complete when:**
1. Complete when tried, expected, actual, and fix are concrete and specific
2. Complete when the actual includes the observable evidence (exit code, output, error text)
3. Complete when existing open reports were checked for the same root cause
4. Complete when the report was filed and its pc- id is recorded
5. Complete when no secrets, prompts, or file contents appear in any field
6. Complete when the owning skill or tool is named correctly
7. Complete when the user knows the report id and the proposed fix
8. Complete when the work itself continues via the workaround without silently dropping the report

## Best Practices **(STANDARD)**

1. **File at the moment of friction.** The evidence is freshest while the failure is on screen; retroactive reports lose the exact command.
2. **Quote the promise, not a paraphrase.** `expected` should quote the skill's claim ("run scripts/verify-skill.sh") so the fixer sees the exact delta.
3. **Record exit codes and empty outputs.** "Exited 0 but produced no output" is the highest-value phrase in the store.
4. **Write the workaround as the fix.** The thing that got you past the friction is usually the instruction that was missing.
5. **Check for duplicates first.** One root cause, one record; adding evidence beats filing a twin.
6. **Never put data in the report.** Behavior, not contents — the store is gitignored, but the schema protects future readers too.
7. **Use `stats` to prioritize.** When reviewing a queue, fix the skills with the most open reports first; volume is the signal.
8. **Resolve with the fix.** When a repair lands, `resolve <id> --note` so the loop's fix-rate stays honest.
9. **File for tools too.** If the friction is a repo script without a skill, `--allow-unknown` with the tool name keeps the loop closed.
10. **Keep one report per root cause.** Two symptoms from one broken instruction are one papercut with two evidence lines.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|----------|-----------|-----|--------|
| `file` rejects the skill name | The name is not in the corpus or is misspelled | Locate the owner in skills-flat; use `--allow-unknown` for tools | Names are the join key of the whole loop |
| Report filed twice for one bug | `list` was not checked first | Keep the richer report; note the duplicate | Check-before-file is part of the workflow |
| `actual` reads "it didn't work" | The failure was not observed precisely | Re-run the step and record exit code + output | Vague reports cannot be triaged |
| A secret ended up in the report | The field carried content instead of behavior | Rewrite the field; never commit the raw value | Schema discipline is data hygiene |
| Queue never gets fixed | Reports have no owner and no grouping | Run `stats`; assign per-skill owners | Volume without ownership is noise |

## Error Recovery **(QUICK)**

| Symptom | First Action | If That Fails | Last Resort |
|----------|-------------|--------------|------------|
| `papercuts.py` not found | Run it from the repository root with `python3 scripts/papercuts.py` | Check the file exists in `scripts/` | Skip the tool, keep the four fields in the response |
| Report id lost | `list --status open` and match the timestamp | Grep the JSONL in `papercuts/` | Re-file with the evidence |
| Tool rejects the skill name | Confirm the exact name via `ls skills-flat` | Use `--allow-unknown` | Name the nearest owning skill |
| Store is read-only | Use `--dir` to a writable location | Hand the four fields to the user | File on the user's behalf later |

**Hard failure boundary:** After 3 failed attempts to file, put the four fields in your response and hand the report to the user. Do not loop.

## Cross-Skill Coordination **(STANDARD)**

### Upstream (What This Skill Needs)

| Upstream Skill | Artifact Needed | What You'll Use It For |
|---------------|----------------|----------------------|
| `using-agent-skills` | The routing decision about which skill was in use | Naming the owner of the friction |

### Downstream (What This Skill Produces)

| Downstream Skill | Deliverable | What They'll Do With It |
|-----------------|------------|------------------------|
| `skill-curator` | The open papercut queue per skill | Triages, fixes, and measures fix-rate |
| `debugging-and-error-recovery` | Reproducible expected-vs-actual deltas | Uses the report as the reproduction brief |

## Proactive Triggers **(STANDARD)**

- **Three turns spent on the same error** → File now; do not spend a fourth. 🔴
- **A command exits 0 while the expected output is missing** → File the silent failure. 🔴
- **A workaround succeeded** → File the workaround as the proposed fix. 🟡
- **A skill's flag or path appears in no current doc** → File the staleness. 🟠
- **`stats` shows one skill with many open reports** → Surface it to the curator. 🟡
- **A report contains data or secrets** → Strip and re-file before it spreads. 🔴

## Anti-Patterns **(STANDARD)**

| ❌ Anti-Pattern | ✅ Do This Instead |
|----------------|-------------------|
| ❌ Quietly working around the broken step and moving on | ✅ File the papercut, then continue with the workaround |
| ❌ Filing "X doesn't work" with no expected/actual | ✅ Quote the promise and record the exit code and output |
| ❌ Filing a new report without checking `list` | ✅ Check for the root cause first; extend the existing record |
| ❌ Waiting until you can prove whose fault it is | ✅ File at friction time; triage happens after filing |
| ❌ Embedding the prompt and file contents in the report | ✅ Behavior only: tried, expected, actual, fix |
| ❌ Filing one report per symptom of the same bug | ✅ One root cause, one record, multiple evidence lines |

## State Log **(QUICK)**

| Turn | Action | Decision | Risk Accepted | Mitigation |
|------|--------|----------|---------------|-----------|
| 1 | Skill's flag rejected by the tool | Friction detected | None | — |
| 2 | `list --skill X` checked | No duplicate | Time spent on lookup | Bounded to one query |
| 3 | Filed with four fields | Report pc-... created | Report may be mis-triaged | Fields quote both sides |

**Anti-Drift Check:** Before each response, verify:
1. Did the last action match the filing plan?
2. Are we still describing behavior, not data?
3. Has new information (a fix, a duplicate) invalidated the report?

## Production Checklist **(STANDARD)**

- [ ] **CR1:** Complete when tried quotes the exact command or step that failed — verify by re-running it
- [ ] **CR2:** Complete when expected quotes the skill's promise — verify against the SKILL.md text
- [ ] **CR3:** Complete when actual carries exit code or output evidence — verify it is reproducible
- [ ] **CR4:** Complete when fix states the smallest instruction change — verify it would have prevented the failure
- [ ] **CR5:** Complete when open reports were checked for the same root cause
- [ ] **CR6:** Complete when no secrets or file contents appear in any field
- [ ] **CR7:** Complete when the report id is recorded and quoted to the user
- [ ] **CR8:** Complete when the owning skill name is correct
- [ ] **CR9:** Complete when the task resumed via the workaround
- [ ] **CR10:** Complete when the report is resolvable by a fixer without follow-up questions

## What Good Looks Like **(QUICK)**

A report a maintainer can fix without a single question: the exact command that failed, the promise the skill made, the observed result (exit code, empty output), and the one-line instruction change that would have prevented it. Five reports like that per skill are a repair queue; fifty are a redesign.

**Signs of Excellence:**
- Every field is quotable evidence, not opinion
- The fix proposed is the diff the maintainer actually applies
- The queue, grouped by `stats`, shows the corpus where it hurts

**Signs of Dysfunction:**
- Reports that read "it's broken"
- Duplicate records for one root cause
- A fix-rate of zero because nothing is ever resolved

## Verification Guardrails **(STANDARD)**

### Pre-Filing
- [ ] The failing step was observed at least once in this session
- [ ] `list` was checked for the same root cause

### Post-Filing
- [ ] The report id exists in the store
- [ ] No field contains a secret, prompt, or file content

## Deliberate Practice **(STANDARD)**

```mermaid
graph TD
    A[File a papercut] --> B[See the fix that lands]
    B --> C[Compare your fields with what the fixer needed]
    C --> D[Refine your next report's precision]
    D --> E[File faster, with fewer questions]
    E --> A
```

| Level | Routine | Time | Success Metric |
|-------|---------|------|---------------|
| Novice | File every friction with the four fields | 2 min | 100% of frictions filed |
| Intermediate | Check duplicates and quote both sides | 1 min | Fixers ask zero questions |
| Advanced | Group the queue and propose the repair order | Weekly | Open reports trend down |
| Expert | Turn recurring papercuts into eval cases | Monthly | The same bug never costs twice |

## References **(QUICK)**
- **[VERIFIED]** — golden cases pass (`bash scripts/eval-skill.sh papercut-filer`) and the corpus gates are green at commit time (2026-12-03).

- `references/additional-resources.md` — Report schema, examples from real fixed papercuts, and triage patterns
- `scripts/papercuts.py` — The filing tool: `file`, `list`, `stats`, `resolve`

## Gotchas **(STANDARD)**
- **Failure mode:** an unhandled edge case ships without a guardrail — the Error Decoder lists the known ones.
- **When the workflow fails or breaks mid-run:** follow Error Recovery, then escalate at the hard boundary.


- **`papercuts/` is gitignored by default** — reports are local unless a team points `--dir` at shared storage.
- **`file` validates the skill name** — a typo rejects; `--allow-unknown` exists for tools without skills.
- **Exit code 0 with missing output is a papercut, not a pass.** It is the failure mode that costs the most: $50–$500 of wasted tokens in every future session that trusts it.
- **`resolve` marks the report fixed; the fix-rate in `stats` is the loop's honesty metric** — resolve only after a fix lands. A fake resolution deletes a $500+ queue signal.
- **One root cause can produce several symptoms** — check `list` before assuming a new report.
- **A workaround filed as a fix is worth its weight** — the same un-filed workaround is re-derived for $5–$50 every time another agent hits it.
