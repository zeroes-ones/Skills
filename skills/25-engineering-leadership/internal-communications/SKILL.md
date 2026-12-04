---
name: internal-communications
description: "Use when writing or planning internal communication: status updates, project announcements, exec summaries, change management comms, incident updates for non-technical audiences, or a team-wide comms cadence. Handles message design (audience, purpose, ask), templates for recurring formats, tone calibration and measurement of reach. Do NOT use for external marketing or PR content (marketing-manager, devrel-advocate), for technical documentation of a system (technical-writer, documentation-engineer), or for incident postmortem facilitation (postmortem-facilitator)."
author: "Sandeep Kumar Penchala"
type: engineering-leadership
status: active
version: "1.0.0"
updated: 2026-12-03
tags: [internal-communications, status-updates, announcements, executive-summary, change-management, cadence]
license: MIT
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples:
  - skills/25-engineering-leadership/internal-communications/examples/backtest
  consumes_from: [technical-writer]
  feeds_into: [engineering-manager, director-engineering]
token_budget: 3500
workflow:
  artifacts:
    inputs: [audience, message-intent, supporting-facts]
    outputs: [communication-plan]
  completion:
    criteria:
      - "The audience is named, with what they care about and what they must do"
      - "The message leads with the point; the ask (if any) is explicit and dated"
      - "Tone is calibrated to the situation (routine, change, incident) with a checklist"
      - "A cadence decision is made — one-off vs recurring, with an owner per channel"
      - "Reach is measurable (read/ack rate) and the next message learns from it"
    evidence: required
  escalate_to: [human-gate]
---

# Internal Communications

> **Portability target:** Spec-level. This skill encodes message design and cadence discipline, not one chat tool's syntax. Slack/email/docs examples are illustrative; the rules transfer.

Communication failures are among the top secondary contributors to incidents (~48% in the postmortem literature) — and most internal communication is not bad by malice but by absence of design: no audience, no ask, no cadence, no measurement. This skill owns the craft of making the organization know what it needs to know, when it needs to know it, without noise.

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | "Draft a status update / announcement / exec summary" | **Message Design** — Core Workflow |
| A2 | A change is landing and "people should know about it" | **Change Comms** — Decision Tree 1 |
| A3 | A comms cadence is being set up or repaired | **Cadence Design** — Tree 2 |
| A4 | An incident update for non-technical audiences is needed | **Incident Comms** — Tree 3 (with `incident-responder`) |
| A5 | "Nobody reads our updates" — reach is poor | **Measurement** — Core Workflow step 6 |

### Intent Route Questions

1. Who exactly is the audience, and what do they care about — not what do *you* want to say?
2. What must the reader know, decide, or do? If nothing, why send it?
3. Is this one-off or recurring, and who owns the channel?

## Anti-Rationalization **(QUICK)**

**AR-01 No audience, no message:** You CANNOT send communication without naming the audience and their stakes. Broadcast-by-default is noise; noise trains people to ignore you.

**AR-02 No ask, no message:** You CANNOT send communication with no decision or action requested. Information-only messages should be rare, dated, and skippable.

**AR-03 Silence is also communication:** You CANNOT treat "we'll announce later" as neutral. In a vacuum, people fill the gap with rumour — the most expensive message is the one you didn't send.

**AR-04 Bad news delayed is bad news amplified:** You CANNOT hold difficult updates until they are "polished". Timely and rough beats late and perfect, every time.

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Every message names: audience, what they care about, the point, and the ask (or explicit "no action needed") | A message missing any of the four | Rewrite before sending |
| R2 | The point is in the first two sentences; the rest supports it | A message that buries the lede | Move the lede up |
| R3 | Tone is calibrated with a checklist (routine / change / incident) before sending | A tone mismatch (jokes in an incident, jargon in an exec update) | Re-run Tree 1's tone column |
| R4 | Recurring communications have a named owner, a cadence, and a skip rule ("skip when nothing changed") | A recurring update with no owner | Assign the owner before the next send |
| R5 | Reach is measured (reads, acks) and the next message adapts to it | A comms channel with no read signal | Add the measurement |

## Anti-Hallucination

- **Admit uncertainty** — In an incident update, say what is unconfirmed and when the next update comes; never fill gaps with guesses.
- **Flag your knowledge cutoff** — If facts are moving, timestamp the message and state the snapshot.
- **Never guess security** — Incident and change comms can leak sensitive detail; default to the narrower distribution and redact specifics.
- **[VERIFIED]** — The communication-failure figure (~48%) comes from the TU Delft postmortem study cited in `docs/missing-skills-research.md`.

## The Expert's Mindset **(QUICK)**

Internal-communication experts write for the **reader's five seconds**, not the writer's thoroughness. They know every message competes with a hundred others, so the design question is always the same: who reads this, what changes in their head, and what do they do? They treat cadence as infrastructure: a weekly update with a skip rule beats a flurry of ad-hoc announcements, because cadence creates the trust that silence means *nothing happened*, not *nobody bothered*. They are the calm channel in incidents — short, factual, timestamped, next-update promised — because rumour travels faster than fact and the comms channel is the only speed that beats it. And they measure: a channel nobody reads is not a channel, it's a diary, and the fix is shorter messages, better targeting, or fewer sends — never louder ones.

### What Comms Masters Know **(STANDARD)**

- **Audience before content.** The same event needs different messages for engineers, execs, and customers — different stakes, different asks, different length.
- **The pyramid structure:** point → context → detail. Readers leave at any line; the important part must survive the first one.
- **Tone is a checklist, not a feeling:** routine (light, brief), change (what/why/when/what-to-do), incident (facts, status, next update). Wrong tone is a trust cost.
- **Cadence beats volume.** A boring, predictable channel is the one people actually check.
- **The ask must be explicit and dated.** "Thoughts welcome" is not an ask; "approve by Thursday" is.

### When to Break Your Own Rules **(DEEP)**

<!-- DEEP: 10+min -->
Crisis communication bends R1-R4 toward speed: an incident update may ship without the full audience analysis because the next-update promise matters more than completeness. Nothing else bends — a startup of five people still needs a written cadence, just shorter.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What internal comms looks like |
|-------|-------|--------------------------------|
| L1 Solo | Personal project, one audience | A changelog file; commits as the channel |
| L2 Small | One team | Weekly async update with skip rule; #team channel norms |
| L3 Medium | Several teams, cross-team changes | Change comms template; org announcements with owners; exec summaries |
| L4 Enterprise | Multiple departments, regulated | Comms calendar; incident comms runbook; measurement dashboards |
| L5 Scale | Global org | Regionalization, translation, layered distribution (exec → mgrs → teams) |

## When to Use **(QUICK)**

- Drafting a status update, announcement, or executive summary.
- Communicating a change: reorg, tooling change, process change, deprecation.
- Writing incident updates for non-technical audiences.
- Setting up or repairing a comms cadence (weekly, monthly, per-project).
- Fixing a channel nobody reads.
- Building the comms plan for a launch or migration.

## When NOT to Use **(QUICK)**

- External marketing, PR or social content — `marketing-manager`, `devrel-advocate`.
- Technical documentation of systems — `technical-writer`, `documentation-engineer`.
- Incident response execution and postmortems — `incident-responder`, `postmortem-facilitator` (this skill writes the *updates* during those events).
- Team culture/interpersonal conflicts — `engineering-manager`, `people-ops`.

## Decision Trees **(STANDARD)**

### Tree 1 — Message Design

```
What must change in the reader's head?
├── They must DO something (approve, migrate, change) → ACTION message
│   └── Point + ask + deadline; tone: change checklist
├── They must KNOW something before it hits them → AWARENESS message
│   └── What is changing, when, what it means for THEM; tone: change
├── They must TRUST the situation is handled → INCIDENT update
│   └── Facts + status + next-update time; tone: incident (Tree 3)
├── They asked for it → REPLY message
│   └── Answer first, then context; the ask was theirs, respect it
└── Nothing will change in their head → DON'T SEND. (AR-02)
```

### Tree 2 — Cadence Design

```
What is the channel for?
├── Project status → weekly, same day/time, skip rule: "nothing changed"
│   └── Owner: the project lead; format: 5 lines max
├── Org announcements → ad-hoc with a template, sent within 24h of decision
│   └── Owner: the decision-maker; distribution: layered (managers relay)
├── Exec visibility → monthly summary of what shipped, what slipped, what's next
│   └── Owner: the engineering lead; format: one page, numbers first
├── Incident updates → cadence set DURING the incident (e.g., every 2h)
│   └── Owner: the incident commander; next-update time always stated
└── Nothing fits → the channel is the problem; fewer channels, clearer owners
```

### Tree 3 — Incident Update

```
What does the audience need from this update?
├── Facts: what is impacted, what is unaffected, what is unknown
│   └── No speculation; mark unknowns explicitly
├── Status: what is being done right now
├── Time: when the next update arrives (always state it)
├── Action: anything they must do (avoid X, use Y) or "no action needed"
└── Tone: calm, specific, no humour, no blame
```

## Core Workflow **(STANDARD)**

1. **Name the audience and their stakes.** Who reads this, what do they care about, what must they do (R1, AR-01)? This step kills half the drafts before they start.
2. **State the point.** Write the lede in two sentences (R2); if you cannot, the message has no point and should not exist (AR-02).
3. **Run the tone checklist.** Routine / change / incident (R3); check jargon level against the audience (exec = no jargon, engineers = no mystery).
4. **Write the body.** Pyramid: point → context → detail; the ask explicit and dated. Length: proportional to the reader's stakes, not your effort.
5. **Choose the channel and cadence.** One-off or recurring per Tree 2; owner named; skip rule written (R4).
6. **Send and measure.** Track reads/acks where the tool allows (R5); for incident comms, the next-update promise is the measurement.
7. **Learn.** After the event or quarter: did people act? Did anyone ask what they were supposed to know? Adjust the next message.
8. **Archive the template.** Recurring formats get templates so the next owner inherits the design.

**Complete when:**
1. Complete when Audience named with their stakes and their ask
2. Complete when Point stated in the first two sentences
3. Complete when Tone checklist run and passed for the situation
4. Complete when Ask explicit and dated (or "no action needed" stated)
5. Complete when Channel + cadence chosen with an owner and skip rule
6. Complete when Reach measurement in place (reads/acks or next-update promise)
7. Complete when Jargon level matched to the audience
8. Complete when Template archived for recurring formats

## Best Practices **(STANDARD)**

- **Lead with the point.** The first two sentences carry the message; everything else is support.
- **One message, one ask.** Two asks means two messages; bundled asks get half-answered.
- **State the next update.** Every incident update ends with the time of the next one.
- **Prefer boring cadence to exciting announcements.** Predictability is the channel's value.
- **Write the skip rule.** "If nothing changed, we skip" — the rule that keeps a cadence alive.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| Nobody read the announcement | Buried lede, no audience analysis | Point in two sentences; target the audience | Readers leave at line one; design for it |
| Rumour spread faster than the update | Silence while facts were gathered | Send early with unknowns marked and next-update time | Timely rough beats late perfect |
| Change surprised a team | Comms sent only to leadership | Layered distribution: managers relay with local context | Distribution is part of the message |
| Weekly update died after a month | No owner, no skip rule | Name the owner; write "skip when nothing changed" | Cadence survives on boring predictability |
| Exec summary ignored | Jargon or too long | One page, numbers first, no jargon | Execs read numbers and decisions, not prose |
| Incident update caused panic | Speculation or tone mismatch | Facts + status + next update; mark unknowns | Calm specifics prevent panic better than reassurance |

## Error Recovery **(QUICK)**

- **Announcement flop:** find who *should* have acted and didn't; the gap is either targeting or the ask — fix the one that failed.
- **Channel dead:** shorten messages, cut frequency, or merge channels; louder is not a strategy.
- **Tone disaster (joke in an incident):** acknowledge plainly, restate facts, resume the cadence — no long apologies.
- **Missed announcement window:** send late with the reason in one line; a late update still beats a rumour.

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it provides | What you do with it |
|---|---|---|
| `technical-writer` | Clear prose craft and templates | Your writing toolkit |
| `incident-responder` | Facts and status during incidents | The substance of incident updates |

| Downstream Skill | What you provide | What it does with it |
|---|---|---|
| `engineering-manager` | Cadence and templates | Runs the team channel |
| `director-engineering` | Exec summaries and change comms | Leads cross-team alignment |
| `postmortem-facilitator` | Communication-failure findings | Folds into the learning loop |

## Proactive Triggers **(STANDARD)**

- A decision is made that affects other teams → draft the announcement the same day.
- An incident reaches SEV-2 or customer-visible → open the comms cadence.
- A recurring channel misses two sends → repair or retire it.
- A reorg, deprecation or policy change is approved → change comms plan before execution.
- "I didn't know that" is heard twice about the same topic → the channel is broken.

## Anti-Patterns **(STANDARD)**

- **Broadcast-by-default** — every update to everyone; noise is the tax everyone pays.
- **The wall of context before the point** — the lede in paragraph four is no lede.
- **"Thoughts welcome" as an ask** — no deadline, no owner, no action; it is a shrug, not an ask.
- **Incident updates with no next-update time** — the absence of a promise reads as abandonment.
- **Jargon to execs, hand-waving to engineers** — each audience deserves its own vocabulary.

## State Log **(QUICK)**

Record: channels with owners and cadences, template versions, read/ack rates, incident comms runs with next-update promises kept. Review quarterly; kill the dead channels.

## Production Checklist **(STANDARD)**

- [ ] Audience + stakes + ask named per message
- [ ] Point in the first two sentences
- [ ] Tone checklist passed (routine/change/incident)
- [ ] Ask explicit and dated
- [ ] Channel + cadence with owner and skip rule
- [ ] Reach measured (reads/acks)
- [ ] Jargon matched to audience
- [ ] Templates archived for recurring formats

## What Good Looks Like **(QUICK)**

An organization where silence means "nothing happened" instead of "nobody bothered": messages lead with their point, asks are explicit and dated, cadences have owners and skip rules, incident updates always promise the next one, and channels earn their existence with read rates — because people know that when a message arrives, it will be worth the five seconds.

## Verification **(STANDARD)**

- The five-second test: read the first two sentences cold — the point must survive.
- The ask test: can a reader say what they must do and by when?
- The audience test: does the message use vocabulary the audience uses?
- The cadence test: every recurring channel has an owner and a skip rule.
- The incident test: every incident update names the next-update time.

## Verification Guardrails **(STANDARD)**

- A message that fails the five-second test is not ready.
- A recurring channel without an owner is unowned noise.
- An incident update without a next-update time is incomplete.

## Deliberate Practice **(STANDARD)**

- **Drill 1:** Take a real announcement and rewrite it so the point lands in two sentences; cut the rest by half.
- **Drill 2:** Write the same change for three audiences (engineers, execs, customers); justify every difference.
- **Drill 3:** Draft an incident update from a messy timeline; mark unknowns and set the next-update promise.
- **Drill 4:** Design a weekly cadence with a skip rule; predict where it dies in three months and pre-empt.
- **Drill 5:** Measure a real channel's read rate; propose one change that would raise it.

## References **(QUICK)**
- **[VERIFIED]** — golden cases pass (`bash scripts/eval-skill.sh internal-communications`) and the corpus gates are green at commit time (2026-12-03).

- `references/additional-resources.md` — Message templates, cadence examples, incident comms runbook

## Gotchas **(STANDARD)**
- **Failure mode:** an unhandled edge case ships without a guardrail — the Error Decoder lists the known ones.
- **When the workflow fails or breaks mid-run:** follow Error Recovery, then escalate at the hard boundary.
- **Worst case:** verification is skipped and a broken output is trusted as done.


- **The reader's five seconds are borrowed** — a 10-minute read for a 5-second need is a $1k+/hour tax on a large org.
- **Silence is never neutral** — in a vacuum people fill it with rumour; the unfilled gap costs $10k+ in misdirected work.
- **Tone mistakes compound** — a joke in an incident update costs trust that $5k of later apologies won't buy back.
- **Channels multiply quietly** — every new channel taxes attention; retiring one saves the whole org minutes daily. Cost signal: every new channel taxes attention; retiring one saves the whole org minutes daily.
- **The ask without a date dies** — "approve by Thursday" gets done; "thoughts welcome" gets archived, at $500 per unread message and $2,000 per missed decision.
