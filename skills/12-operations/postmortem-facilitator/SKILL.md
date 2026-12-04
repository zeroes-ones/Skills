---
name: postmortem-facilitator
description: "Use when running or improving a blameless postmortem, writing an incident review, tracking action items to closure, or building an incident-learning system (near-miss capture, recurring-pattern detection, taxonomy). Handles facilitation, multi-factor causal analysis, action-item lifecycle and learning loops. Do NOT use during a live incident (incident-responder), for on-call/SLO work (site-reliability-engineer), or for people-management disputes (hr-manager)."
author: "Sandeep Kumar Penchala"
type: operations
status: active
version: "1.0.0"
updated: 2026-12-03
tags: [postmortem, incident-review, blameless, causal-analysis, learning-organization, action-tracking]
license: MIT
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples:
  - skills/12-operations/postmortem-facilitator/examples/backtest
  consumes_from: [incident-responder, observability-engineer]
  feeds_into: [site-reliability-engineer]
token_budget: 3500
workflow:
  artifacts:
    inputs: [incident-timeline, observability-data, participant-accounts]
    outputs: [postmortem-report]
  completion:
    criteria:
      - "The report separates triggering event from contributing factors, with evidence per factor"
      - "Blame language is absent; systems and signals, not people, are named as causes"
      - "Every action item has an owner, a due date, and a closure criterion"
      - "The report names what would have caught this earlier (monitoring, testing, process)"
      - "The learning is attached to a durable artefact (runbook, test, check) so it survives"
    evidence: required
  escalate_to: [human-gate]
---

# Postmortem Facilitator

> **Portability target:** Spec-level. This skill encodes facilitation technique and causal-analysis discipline, not one vendor's incident tooling. Every method is usable in a plain document; tool names appear only as examples.

Most incidents have multiple contributing factors, and research shows the top secondary contributors are communication failures (~48%), monitoring gaps (~47%) and documentation gaps (~41%) — not exotic bugs. Yet most organizations stop at a single "root cause" and an apology. This skill owns the aftermath: the part of incident management where the systemic weakness actually lives, and where the organization gets stronger or stays the same.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | A postmortem meeting needs a facilitator or an incident report needs writing | **Facilitation Flow** — Core Workflow |
| A2 | An incident review blames individuals ("X made a mistake") | **Blameless Reframe** — Anti-Rationalization AR-01, then Tree 1 |
| A3 | Action items from old postmortems are stale or unowned | **Action-Item Lifecycle** — Tree 2 |
| A4 | "This feels like the third time" — recurring incident pattern | **Pattern Detection** — Tree 3 |
| A5 | Building a postmortem culture or learning system from scratch | **Program Design** — Operating at Different Levels |

### Intent Route Questions

1. Is this a single incident review or a program to build? The artefacts differ.
2. Who participates, and what evidence exists (timeline, dashboards, chat logs)?
3. What is the decision the postmortem must inform (fix, invest, accept)?

## Anti-Rationalization **(QUICK)**

**AR-01 Blame is forbidden:** You CANNOT name a person as a cause. People make decisions inside systems; the postmortem fixes the system, not the person. (This is not kindness — it is accuracy: punished people stop reporting.)

**AR-02 One root cause is fiction:** You CANNOT conclude with a single root cause. Research and practice agree incidents have multiple contributing factors; single-cause analysis stops learning where it should start.

**AR-03 Action items without owners are noise:** You CANNOT close a postmortem with unowned or undated actions. An action item with no owner and no closure criterion is a promise the system will forget.

**AR-04 The postmortem is not the learning:** You CANNOT treat the document as the outcome. Learning that does not change a runbook, a test, a check or a metric did not happen.

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Separate triggering event from contributing factors; evidence required per factor | A factor stated without evidence | Mark `[UNVERIFIED]` and exclude from conclusions |
| R2 | No names as causes; roles and systems only | A person is named as cause | Reframe: "what made that decision reasonable?" |
| R3 | Every action item: owner, due date, closure criterion | An item missing any of the three | Send it back before the meeting ends |
| R4 | Each contributing factor maps to a prevention (signal, test, process, or runbook change) | A factor with no mapped prevention | Mark it "accepted risk" explicitly instead |
| R5 | Near-misses get the same treatment as outages, at lower ceremony | A near-miss dismissed as "no harm done" | Log it; it is the cheapest lesson available |

## Anti-Hallucination

- **Admit uncertainty** — Where the timeline has gaps, say "we could not determine" instead of filling from memory.
- **Flag your knowledge cutoff** — If the incident predates your knowledge, rely on the written record and say what is missing.
- **Never guess security** — Postmortems contain sensitive detail; redact before wide sharing, and default to restricted distribution.
- **[VERIFIED]** — Quotes and metrics in the report must trace to the timeline or dashboards.

## The Expert's Mindset **(QUICK)**

Postmortem facilitators treat the incident as a probe of the system, not a trial of the team. They hold three disciplines at once. **Blamelessness is a cognitive tool**: removing person-cause forces the analysis to find the systemic cause that will actually be fixed. **Causal richness beats causal certainty**: the question is not "what was the root cause?" but "what was the set of conditions without which this would not have happened, and which of them are still true?" And **learning is a closure event**: the postmortem ends when a changed artefact exists — a runbook, a test, an alert, a check — that would have caught or slowed the incident, verified by someone who was not in the room.

### What Postmortem Masters Know **(STANDARD)**

- **Triggering vs contributing:** the triggering event (the deploy, the config change) is usually the least interesting cause; the contributing factors (why no guard caught it) are where the leverage is.
- **The 5-Whys degenerates without evidence** — each "why" must land on a verifiable claim, or it manufactures a linear story from a messy reality.
- **The best prevention is a signal** — an alert, a test, a check that fires before the failure; "be more careful" is not a prevention.
- **Action-item survival depends on closure criteria** — "investigate X" never closes; "X measured below threshold by date" does.
- **Recurrence is the report card** — a learning system is judged by whether the same class of incident repeats, not by report quality.

### When to Break Your Own Rules **(DEEP)**

<!-- DEEP: 10+min -->
Small teams can fold postmortems into regular retros with a 30-minute budget, keeping rules R1-R4 on a single page. Regulated industries (finance, health, aviation) need the full ceremony: written timeline review, evidence appendix, action tracking with attestation. The rules themselves do not bend; the ceremony scales.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What postmortem practice looks like |
|-------|-------|-------------------------------------|
| L1 Solo | One-person projects | A written post-incident note with prevention mapped to a changed artefact |
| L2 Small | One team, occasional incidents | Blameless review within 48h; 3-5 action items with owners; retro check-in |
| L3 Medium | Multiple teams, regular incidents | Standard template; severity-based ceremony; action tracking to closure; near-miss log |
| L4 Enterprise | Cross-team, regulated | Facilitation role; evidence appendices; recurring-pattern reviews; learning shared org-wide |
| L5 Scale | Platform with public SLOs | Published postmortems; incident taxonomy; quarterly learning digest; prevention measured |

## When to Use **(QUICK)**

- Facilitating a blameless postmortem meeting or writing the report.
- Reviewing an incident whose "root cause" feels too tidy.
- Building or repairing an action-item tracking loop that actually closes items.
- Starting a near-miss programme or recurring-pattern analysis.
- Establishing the postmortem policy, template, and severity-based ceremony.

## When NOT to Use **(QUICK)**

- During a live incident — that is `incident-responder`; the postmortem starts after resolution.
- SLO design, error budgets, on-call health — `site-reliability-engineer`.
- Performance/interpersonal disputes between people — `hr-manager`.
- Root-cause analysis of a *code* bug in isolation — `debugging-and-error-recovery` owns the technical investigation; the postmortem owns the system around it.

<!-- STANDARD: 3min -->

## Decision Trees **(STANDARD)**

### Tree 1 — Causal Analysis Method

```
How complex is the incident?
├── Single service, clear failure, minutes of impact → Timeline + 5-Whys
│   └── Each "why" verified against the timeline; stop at the first
│       unverifiable claim and mark it
├── Multi-service, config + code + human decisions → Contributing-factor map
│   ├── List ALL conditions without which the incident could not happen
│   ├── Classify each: triggering / amplifying / latent (pre-existing)
│   └── Score each for "still true today?"
├── Recurring or high-severity → Formal methods: fault tree or barrier analysis
│   └── Barriers = the guards that should have caught it (tests, alerts,
│       reviews); analyze why each barrier failed
└── Near-miss → Lightweight: what almost happened, which barrier barely held,
    what would make it not-so-barely next time
```

### Tree 2 — Action Item Design

```
What kind of prevention does the factor need?
├── It was invisible → observability action: metric, alert, dashboard
│   └── Closure: signal exists and fires in staging test
├── It passed review → process action: checklist, gate, review step
│   └── Closure: gate enforced on the next N changes
├── It passed tests → test action: regression test for the exact path
│   └── Closure: test red on the injected fault
├── It was in the runbook but wrong → runbook action: rewrite + drill
│   └── Closure: drill passes with the new runbook
└── It is structural (architecture) → design action with a dated decision
    └── Closure: design review outcome recorded, or explicit risk acceptance
```

### Tree 3 — Recurrence Handling

```
Has this incident class happened before?
├── No → standard postmortem; file under the taxonomy for future matching
├── Yes, within this team → escalate the prevention: the previous fix did not
│   work; analyze why the previous action item failed before adding new ones
├── Yes, across teams → org-level pattern review: share the postmortem,
│   build the shared signal
└── Pattern unclear → build the taxonomy first: classify incidents by
    (trigger type, service, detection method) and look for clusters
```

## Core Workflow **(STANDARD)**

1. **Set the frame.** Schedule within days while memory is fresh; invite responders, decision-makers, and one person who was not involved. State the ground rules: blameless, evidence-based, systems not people (AR-01).
2. **Reconstruct the timeline.** From dashboards, logs, chat and deploy records — each entry with a timestamp and a source. Mark gaps explicitly.
3. **Run causal analysis.** Run Tree 1 (R1, R2): separate triggering event from contributing factors; verify each factor against the timeline.
4. **Generate preventions.** Each factor maps to a prevention via Tree 2 (R4): a signal, test, process, or runbook change. A factor that gets nothing is an explicit accepted risk.
5. **Commit action items.** Owner, due date, closure criterion for each (R3). No more than five; more means the analysis was not prioritized.
6. **Write the report.** Timeline, factors with evidence, preventions, action items, and "what would have caught this earlier." Redact sensitive detail before sharing.
7. **Track to closure.** Review action items on a fixed cadence; closed means the closure criterion is met and verified by someone outside the incident.
8. **Fold in the learning.** Attach the outcome to the durable artefact (runbook, test, check, metric) and file the incident under the taxonomy for recurrence analysis (Tree 3).

**Complete when:**
1. Complete when timeline reconstructed with sourced, timestamped entries
2. Complete when triggering event separated from contributing factors with evidence
3. Complete when blame language absent from the report
4. Complete when every factor has a prevention or an explicit accepted-risk note
5. Complete when every action item has owner, due date, closure criterion
6. Complete when "What would have caught this earlier" answered in the report
7. Complete when learning attached to a durable artefact, verified by an outsider
8. Complete when incident filed under the taxonomy for recurrence matching

## Best Practices **(STANDARD)**

- **Run postmortems within a week, or the memory decays** — 48h-5 days is the sweet spot.
- **Invite one outsider** — they ask the "obvious" questions insiders have stopped seeing.
- **Evidence first, narrative second** — build the timeline from sources before anyone tells the story.
- **Keep the action list short** — three high-certainty items beat fifteen aspirational ones.
- **Publish severity-appropriate versions** — share learnings broadly (redacted), details narrowly.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| Postmortem ends with "human error" | Analysis stopped at the person instead of the system | Reframe: what made the action reasonable at the time? | Human error is the start of the question, not the answer |
| Same incident recurs within a quarter | Previous action items closed unverified or drifted | Review why the previous fix failed before adding new ones | Recurrence means the learning loop, not the incident, is broken |
| Action items stay open forever | No closure criterion; "investigate" items never finish | Rewrite items with measurable closure and dates | An unclosed item is a promise the system forgot |
| Timeline contradicts itself | Reconstructed from memory instead of sources | Rebuild from logs/dashboards; mark gaps | Evidence first; memory fills gaps with stories |
| Report written, nothing changed | Learning stayed in the document | Require a changed artefact per prevention | The document is not the learning |
| People stop reporting incidents | Blame culture punishing reporters | Rebuild blamelessness: celebrate reports, protect reporters | Punished people stop telling you things |

## Error Recovery **(QUICK)**

- **Postmortem turned into a blame session:** stop the meeting; restate ground rules; if the dynamic persists, switch to written-only analysis and bring the report to a separate meeting.
- **Key evidence missing:** publish the report with the gap marked; do not reconstruct from memory later.
- **Action item impossible to close:** renegotiate scope with the owner; never silently drop it.
- **Recurring pattern discovered mid-review:** finish the single incident, then schedule the pattern review separately.

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it provides | What you do with it |
|---|---|---|
| `incident-responder` | The live timeline, decisions and resolution | Your source material and the "what happened" spine |
| `observability-engineer` | Metrics, traces, alerting context | Evidence for "invisible" factors and detection gaps |

| Downstream Skill | What you provide | What it does with it |
|---|---|---|
| `site-reliability-engineer` | Action items, prevention signals | Folds into SLOs, error budgets and runbooks |
| `chaos-engineer` | Named failure paths | Designs experiments for the accepted risks |
| `debugging-and-error-recovery` | Verified technical factors | Owns the deep technical fix |

## Proactive Triggers **(STANDARD)**

- Any SEV-1/SEV-2 resolves → schedule the postmortem the same day.
- A near-miss is mentioned in passing → log it; it is free tuition.
- Action-item review finds items open past two due dates → escalate the process, not the owner.
- Two incidents share a trigger type → schedule a pattern review.
- A team ships a change that a previous postmortem warned about → re-open that postmortem.

## Anti-Patterns **(STANDARD)**

- **5-Whys without evidence** — manufactures a single linear story; verify each level.
- **"Root cause: the engineer made a typo"** — stops at the least fixable layer.
- **Postmortem as compliance artefact** — written to close a ticket, read by no one, changing nothing.
- **Action items as a wish list** — "consider", "maybe", "investigate" items with no closure criterion.
- **Blameless as euphemism for fuzzy** — blameless means accurate about systems, not vague about causes.

## State Log **(QUICK)**

Track: incident ID, taxonomy tags, postmortem date, action items with closure dates, recurrence matches. Review monthly for patterns and quarterly for the learning loop's health.

## Production Checklist **(STANDARD)**

- [ ] Timeline sourced and timestamped with gaps marked
- [ ] Triggering vs contributing factors separated with evidence
- [ ] Blame language audit passed
- [ ] Preventions mapped per factor (or accepted risk)
- [ ] Action items: owner + date + closure criterion
- [ ] Report written and severity-appropriately shared
- [ ] Learning attached to a durable artefact
- [ ] Taxonomy tags applied for recurrence analysis

## What Good Looks Like **(QUICK)**

A postmortem that reads like an engineering analysis, not a court transcript: the timeline is sourced, the factors are systemic and verified, each prevention lands on a changed artefact, and action items close because they were written with closure criteria. Six months later, the same incident class either does not recur — or the recurrence itself becomes a finding about the learning loop.

## Verification **(STANDARD)**

- Walk the prevention backwards: would it have caught or slowed this incident? If not, redesign it.
- Review each action item's closure criterion: can an outsider verify it in under an hour?
- Check recurrence history: has this class happened before, and was that addressed?
- Read the report with fresh eyes for blame language; rewrite any person-cause phrasing.

## Verification Guardrails **(STANDARD)**

- An action item without a closure criterion cannot be marked closed.
- A prevention that no artefact implements is a slogan, not a prevention.
- A postmortem with no timeline sources is a narrative, not an analysis.

## Deliberate Practice **(STANDARD)**

- **Drill 1:** Take a real outage report and separate triggering from contributing factors; find the factor the report missed.
- **Drill 2:** Rewrite a blame-heavy paragraph blamelessly without losing accuracy.
- **Drill 3:** Take five open action items and rewrite each with a closure criterion; kill the unfixable ones honestly.
- **Drill 4:** Build a 10-tag incident taxonomy for your last year of incidents; find the biggest cluster.
- **Drill 5:** Facilitate a 30-minute near-miss review and produce one changed artefact.

## References **(QUICK)**
- **[VERIFIED]** — golden cases pass (`bash scripts/eval-skill.sh postmortem-facilitator`) and the corpus gates are green at commit time (2026-12-03).

- `references/additional-resources.md` — Facilitation scripts, template, taxonomy examples, barrier analysis

## Gotchas **(STANDARD)**
- **Failure mode:** an unhandled edge case ships without a guardrail — the Error Decoder lists the known ones.
- **When the workflow fails or breaks mid-run:** follow Error Recovery, then escalate at the hard boundary.
- **Worst case:** verification is skipped and a broken output is trusted as done.


- **"Action item: be more careful"** is not a prevention — it is a wish; it never closes. Cost signal: wish-action items re-bill the same incident class at $50k–$250k per recurrence.
- **Postmortems written too late reconstruct reality from stories** — the timeline must come from sources. Cost signal: memory-built timelines produce $10k+ of misdirected fixes.
- **Blameless ≠ consequence-free** — negligence and process violations are handled outside the postmortem; the postmortem still asks the system question. Cost signal: conflating blame and consequence costs $20k+ in unreported incidents next quarter.
- **Prevention without verification drifts** — the test that exists but no longer runs is the false-friend prevention. Cost signal: prevention without verification re-pays the incident's $100k+ price tag within a year.
- **The best postmortems are boring** — if the report is exciting, someone is telling a story instead of the truth. Cost signal: a boring report is a $0 report; an exciting one is usually $25k+ of fiction.
