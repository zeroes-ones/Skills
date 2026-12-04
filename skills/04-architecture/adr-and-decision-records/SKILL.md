---
name: adr-and-decision-records
description: "Use when capturing, managing or recovering architecture decisions: ADR lifecycle, decision content with context and consequences, superseding decisions, decision archaeology, or linking decisions to code and incidents. Handles the ADR format, the when-to-record test, and the review workflow. Do NOT use for making the architecture decisions themselves (system-architect, codebase-design), for technical documentation in general (documentation-engineer), or for postmortems (postmortem-facilitator)."
author: "Sandeep Kumar Penchala"
type: architecture
status: active
version: "1.0.0"
updated: 2026-12-03
tags: [adr, architecture-decisions, decision-records, rationale, archaeology, documentation]
license: MIT
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples:
  - skills/04-architecture/adr-and-decision-records/examples/backtest
  consumes_from: [system-architect]
  feeds_into: [documentation-engineer]
token_budget: 3500
workflow:
  artifacts:
    inputs: [decision-context, proposal, rejected-alternatives]
    outputs: [adr-registry]
  completion:
    criteria:
      - "Every significant decision is recorded with context, options considered and consequences"
      - "The ADR format is consistent with a defined template and status lifecycle"
      - "Supersession is explicit — new ADRs reference and retire old ones"
      - "Decisions are discoverable by search and linked to code where possible"
      - "The record explains why, so future readers can re-derive the trade-off"
    evidence: required
  escalate_to: [human-gate]
---

# ADR and Decision Records

> **Portability target:** Spec-level. This skill encodes the record-keeping discipline for decisions, not one wiki tool. The format and lifecycle transfer; tool names appear as examples.

Documentation gaps contribute to ~41% of incidents, and the most expensive form is *lost rationale*: a team inherits a system whose "why" died with its authors, and either re-litigates settled decisions or changes them unsafely. An ADR (Architecture Decision Record) is the cheapest fix in the discipline — a short, dated, immutable record of a decision, its context, its alternatives and its consequences. This skill owns the record and its lifecycle: when to write, what to write, how to supersede, and how to make the archive actually answer "why is it like this?" years later.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | A significant architecture decision was just made with no record | **Record It** — Core Workflow |
| A2 | "Why does this system do X?" cannot be answered from the repo | **Decision Archaeology** — Decision Tree 3 |
| A3 | A decision is being reversed or replaced | **Supersession** — Tree 2 |
| A4 | An ADR convention or template is being set up | **Convention Design** — Tree 1 |
| A5 | A change conflicts with an old ADR | **Status Review** — Core Workflow step 6 |

### Intent Route Questions

1. What was decided, by whom, and what were the real alternatives?
2. Where will future readers look for this — repo, wiki, docs site?
3. Does the decision have consequences that will outlive the team?

## Anti-Rationalization **(QUICK)**

**AR-01 Unrecorded decisions are borrowed time:** You CANNOT skip the record because "everyone agrees." Agreement is the moment the rationale is cheapest to capture and fastest to lose.

**AR-02 A decision without alternatives is an anecdote:** You CANNOT record only the winner. The rejected options are the content that prevents re-litigation.

**AR-03 Supersession is explicit:** You CANNOT silently change a recorded decision. A new ADR supersedes the old one with a reference, or the archive starts lying.

**AR-04 The record must survive the tool:** You CANNOT store decisions only in chat, tickets or someone's memory. The record lives in version control next to the code it governs.

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Every significant decision gets an ADR: context, decision, alternatives, consequences | A significant decision made with no record | Draft the ADR before the change ships |
| R2 | ADRs are dated and immutable; changes happen by supersession, never by edit | An ADR edited in place | Revert to supersession |
| R3 | Every ADR names at least one rejected alternative with its real trade-off | A record with no alternatives | It is incomplete |
| R4 | ADRs live in version control with the code they govern | A decision recorded only in chat/wiki | Move it into the repo |
| R5 | Status is explicit per ADR: proposed / accepted / superseded (by which) | A decision whose status is unclear | Assign the status |

## Anti-Hallucination

- **Admit uncertainty** — If the original rationale is being reconstructed after the fact, label the reconstruction as such; archaeology is honest about its gaps.
- **Flag your knowledge cutoff** — You may not know why a decision was made; say what the record shows and what it does not.
- **Never guess security** — Decisions touching security defaults must record the safer interpretation when the original is ambiguous.
- **[VERIFIED]** — The documentation-contribution figure (41.1%) comes from the TU Delft postmortem study cited in `docs/missing-skills-research.md`.

## The Expert's Mindset **(QUICK)**

ADR practitioners write for the engineer who arrives three years from now, angry and confused. That reader needs four things: what was decided, *why it looked right at the time* (context), what was rejected and why, and what the decision costs going forward (consequences). The discipline's power is the context — decisions are rational inside their constraints, and without the constraints every old decision looks stupid. They treat the archive as a conversation across time: supersession is how decisions argue with their successors, and the status field is how readers know who won. They measure the practice by one test: a new engineer can answer "why is it like this?" for the system's five most surprising properties by reading five records. If they cannot, the archive is decoration.

### What ADR Masters Know **(STANDARD)**

- **The when-to-record test:** would a future engineer reasonably ask "why?" about this, and would guessing wrong be expensive? If yes, record it.
- **Alternatives are the payload.** "We chose X over Y" without Y's real trade-off is the #1 cause of re-litigation.
- **Consequences are the price tag.** Every decision has negative consequences; recording them makes future changes honest about what they trade away.
- **Supersession, not revision.** Editing history is how archives rot; a superseding ADR with "supersedes ADR-014" keeps the trail.
- **Location beats format.** The records must be where the code is; a beautiful template in an abandoned wiki loses to a plain file in the repo.

### When to Break Your Own Rules **(DEEP)**

<!-- DEEP: 10+min -->
Trivial, reversible decisions (variable names, test structure) skip the ADR — the when-to-record test filters them out. High-stakes regulated contexts bend the rules *up*: mandatory ADRs with review gates before implementation. The format bends freely; the lifecycle (dated, immutable, superseding) never does.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What decision records look like |
|-------|-------|---------------------------------|
| L1 Solo | Personal projects | A decisions.md section per surprising choice; dated entries |
| L2 Small | One team, one repo | `docs/adr/` with numbered files; record on merge; supersession by PR |
| L3 Medium | Multiple teams, shared platform | ADR registry with statuses; review step for significant decisions |
| L4 Enterprise | Regulated/audited | Mandatory ADRs with approval gates; decisions linked to requirements and incidents |
| L5 Scale | Platform with history | Decision archaeology tooling; ADRs linked to code via annotations; search across repos |

## When to Use **(QUICK)**

- A significant architecture or design decision was made and needs a record.
- Setting up the ADR convention: template, location, lifecycle.
- A decision is being reversed, replaced or questioned.
- Recovering "why is it like this?" from an inherited codebase.
- Reviewing whether old decisions still hold before a change.
- Auditing decision-making for compliance or onboarding.

## When NOT to Use **(QUICK)**

- Making the decisions themselves — `system-architect`, `codebase-design`.
- General technical documentation — `documentation-engineer` (this skill feeds it the decision layer).
- Incident analysis and learning — `postmortem-facilitator`.
- Design proposals in flight (RFCs) — those are upstream inputs to ADRs, not ADRs.

<!-- STANDARD: 3min -->

## Decision Trees **(STANDARD)**

### Tree 1 — When to Record

```
Does this decision pass the when-to-record test?
├── Would a future engineer reasonably ask "why?" → yes, record
│   └── And: guessing wrong would cost real time or money
├── The decision constrains future work (technology, boundaries, data
│   model, protocols) → record even if small
├── The decision was controversial or re-litigated → record, with the
│   alternatives documented fully
├── The decision is reversible with low cost → skip the ADR; a code
│   comment suffices
└── Unsure → record. The cost of an extra record is minutes; the cost
    of a missing one is re-litigation
```

### Tree 2 — Supersession

```
How does the new decision relate to the old one?
├── Replaces it entirely → new ADR, status supersedes, links old ID
│   └── Old ADR status: superseded by ADR-XXX; never edited
├── Replaces part of it → new ADR for the changed part; old ADR gets a
│   status note pointing to the new one
├── Extends/refines it → addendum ADR referencing the original
├── The old ADR was wrong or context changed → new ADR records the new
│   context explicitly ("the reason ADR-012 chose X no longer holds
│   because...")
└── Conflict between old ADRs → record the resolution as a decision
```

### Tree 3 — Decision Archaeology

```
The system surprises you; how do you recover the why?
├── ADRs exist in the repo → read them; check statuses for supersession
├── No ADRs, but git history is rich → mine commit messages, PR
│   discussions, blame the surprising lines
├── Tickets/wiki exist → extract, but label the reconstruction as such
│   ("reconstructed 2026-12, original rationale unavailable")
├── The original authors are reachable → interview, then write the ADR
│   now while the memory exists
└── Nothing exists → write an ADR marked "post-hoc reconstruction" with
    the gaps stated; better a labeled gap than a confident guess
```

## Core Workflow **(STANDARD)**

1. **Set the convention.** Choose location (docs/adr/ in the repo), numbering (ADR-001 sequential), template fields, and the status set (R4). One page, version-controlled.
2. **Capture at decision time.** When a significant decision is made (Tree 1, R1), draft the ADR in the same change that implements it — rationale is cheapest to capture while the debate is warm.
3. **Write the full record.** Context (what forces existed), Decision (what was chosen), Alternatives (at least one rejected with its real trade-off — R3), Consequences (positive and negative, priced where possible).
4. **Review with the decision.** The ADR is reviewed alongside the code; the reviewer checks the alternatives are honestly stated, not strawmen.
5. **Maintain the lifecycle.** Status moves: proposed → accepted; changes arrive as supersession, never edits (R2, R5).
6. **Review on conflict.** When a change collides with an old ADR (Core Workflow trigger), check its status and context before proceeding — the old decision may be right under its own constraints.
7. **Link where possible.** Annotate code with ADR references for the surprising parts; link ADRs to the incidents or requirements that triggered them.
8. **Hand off.** The registry and conventions go to `documentation-engineer` for integration into the docs site; the discipline stays with the team.

**Complete when:**
1. Complete when convention set: location, numbering, template, statuses
2. Complete when every significant recent decision has an ADR in the same change
3. Complete when each record has context, decision, alternatives, consequences
4. Complete when at least one honest rejected alternative per record
5. Complete when supersession trail intact — no edits-in-place
6. Complete when statuses current and explicit
7. Complete when records discoverable from the code they govern
8. Complete when handoff to documentation-engineer recorded

## Best Practices **(STANDARD)**

- **Write the ADR in the change that implements the decision.** The context is alive; six months later it is archaeology.
- **One decision per ADR.** Bundled decisions produce entangled records that cannot be superseded cleanly.
- **State the negative consequences.** "We chose the monolith; we accept slower parallel delivery in the core team" — the price tag makes future decisions honest.
- **Keep records short.** A page is the norm; the reader is angry and in a hurry.
- **Supersede, never rewrite.** The archive's value is the trail, not the latest opinion.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| Team re-litigates a settled decision every quarter | Alternatives and trade-offs never recorded | Write/repair the ADR with honest alternatives | The alternatives are the anti-re-litigation payload |
| Old ADR contradicts current reality | Edited in place, or never superseded | Supersede with a new ADR; restore the trail | An archive that lies is worse than no archive |
| "Why is it like this?" unanswerable for every surprising property | Decisions lived in chat and memory | Run archaeology (Tree 3); write the records now | Rationale has a half-life; capture it at decision time |
| New engineer "improves" a deliberate hack into a bug | The hack's ADR missing or unlinked | Annotate the code with the ADR reference | Surprising code needs a pointer to its reason |
| ADR written, never read | Discoverability absent (wiki orphans, no links) | Link ADRs to code, PRs, incidents; searchable location | A record nobody finds is a record that doesn't exist |
| Decision reversed without a record | Silent change; supersession skipped | Write the superseding ADR; state the changed context | Reversals are decisions too |

## Error Recovery **(QUICK)**

- **ADR archive corrupted by edits-in-place:** restore from git history; re-apply changes as supersession.
- **Missing rationale for a critical system:** run archaeology; label reconstructions honestly; interview authors while reachable.
- **Conflicting ADRs discovered:** record the resolution; link both originals in the resolving ADR.

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it provides | What you do with it |
|---|---|---|
| `system-architect` | The decisions and their alternatives | Your raw material |
| `postmortem-facilitator` | Incident-driven decision triggers | Linked records for why things changed |

| Downstream Skill | What you provide | What it does with it |
|---|---|---|
| `documentation-engineer` | The ADR registry | Integrates into the docs system |
| `codebase-design` | Rationale for existing structure | Grounds future design changes |
| `migration-architect` | Supersession trail | Understands what a migration is trading away |

## Proactive Triggers **(STANDARD)**

- A significant decision is made → draft the ADR in the same change.
- A change collides with an old ADR → status review before proceeding.
- A new engineer asks "why is it like this?" twice → the archive has gaps; fill them.
- A decision is reversed → supersession record, same day.
- Onboarding takes longer than a sprint → the decision archive is the missing map; invest in it.

## Anti-Patterns **(STANDARD)**

- **Decisions in chat** — the record evaporates with the scrollback.
- **Edits instead of supersession** — history rewritten, trail destroyed.
- **Strawman alternatives** ("we chose Kafka over carrier pigeons") — dishonest alternatives are decoration.
- **ADR as ceremony** — 40-field templates that take an afternoon produce records nobody writes.
- **The wiki graveyard** — beautifully formatted records no engineer ever opens because the code lives elsewhere.

## State Log **(QUICK)**

Record: registry location, numbering state, template version, supersession count per quarter, archaeology gaps found. Review annually; the test is the five-surprising-properties check.

## Production Checklist **(STANDARD)**

- [ ] Convention documented (location, numbering, template, statuses)
- [ ] ADRs in version control with the code
- [ ] Recent significant decisions recorded
- [ ] Honest alternatives in every record
- [ ] Supersession trail intact
- [ ] Statuses current
- [ ] Code annotations link surprising parts to ADRs
- [ ] Five-surprising-properties test passed

## What Good Looks Like **(QUICK)**

An archive that answers questions across time: a new engineer can explain the system's five most surprising properties by reading five short records, each with the context that made the decision rational, the alternatives that lost and why, and the consequences that remain on the balance sheet. Decisions change through supersession with a visible trail, and no one re-litigates a settled choice because the record already argues with them.

## Verification **(STANDARD)**

- Run the five-surprising-properties test: pick five properties, read five ADRs, confirm they answer.
- Audit the archive: any edits-in-place? Any missing statuses? Any record without alternatives?
- Check discoverability: can a new engineer find the ADR for a given surprising code path in under two minutes?
- Verify the supersession graph: every superseded ADR names its successor and vice versa.

## Verification Guardrails **(STANDARD)**

- A record without a rejected alternative fails review.
- An ADR edited after acceptance fails the immutability audit.
- A decision that cannot be found by search is treated as unrecorded.

## Deliberate Practice **(STANDARD)**

- **Drill 1:** Write an ADR for a real decision made last month; include the alternatives the team actually discussed.
- **Drill 2:** Supersede a real ADR: write the new context, the changed trade-off, and the status update.
- **Drill 3:** Run archaeology on a surprising property of a codebase you know; label every reconstruction honestly.
- **Drill 4:** Write the one-page convention for a team's ADR practice, including the when-to-record test.
- **Drill 5:** Take five ADRs from an open-source project; reconstruct the decisions' consequences on its current state.

## References **(QUICK)**
- **[VERIFIED]** — golden cases pass (`bash scripts/eval-skill.sh adr-and-decision-records`) and the corpus gates are green at commit time (2026-12-03).

- `references/additional-resources.md` — ADR templates, numbering conventions, archaeology case studies

## Gotchas **(STANDARD)**
- **Failure mode:** an unhandled edge case ships without a guardrail — the Error Decoder lists the known ones.
- **When the workflow fails or breaks mid-run:** follow Error Recovery, then escalate at the hard boundary.
- **Worst case:** verification is skipped and a broken output is trusted as done.


- **The context field is the anti-"stupid" device** — old decisions look stupid without their constraints; the context is the archive's most important sentence. Cost signal: the missing context is the sentence that saves $50k+ of re-litigation.
- **Consequences outlive the decision** — the negative consequences recorded today are the change budget tomorrow. Cost signal: consequences recorded today are the $25k+ change budget tomorrow.
- **ADR numbering and repo moves** — move the records with the code; an archive in the old repo is an archive lost. Cost signal: records left in a moved repo cost $10k+ per archaeology dig.
- **Post-hoc ADRs without labels read as contemporaneous** — label reconstructions; honesty compounds. Cost signal: unlabelled reconstructions compound $20k+ of confident wrongness.
- **Too many ADRs is a smell too** — if the test filters nothing, the test is broken; revisit Tree 1. Cost signal: a test that filters nothing lets $5k+ of decisions go unrecorded per quarter.
