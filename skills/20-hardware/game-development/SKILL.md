---
name: game-development
description: "Use when a request spans game engineering layers, game UI, networking, gameplay systems, or genre-specific design, or when the right game specialist among the sub-skills is unclear. Handles routing to game-developer, game-engine-architect, gameplay-programmer, game-networking-developer, game-ui-designer, casual-game-developer and educational-game-developer, plus the engine-versus-gameplay-versus-UI decision and the genre decision. Do NOT use for non-game mobile development (see mobile-engineering), general UX design (see design-and-ux), or backend services unrelated to game traffic (see backend-developer)."
license: MIT
author: Sandeep Kumar Penchala
type: hardware
status: draft
version: 1.0.0
updated: 2026-12-03
tags: [games, game-engines, gameplay, game-ui, networking, casual, educational]
token_budget: 3500
chain:
  examples:
  - skills/20-hardware/game-development/examples/backtest
  consumes_from:
  - game-developer
  - game-engine-architect
  - gameplay-programmer
  - game-networking-developer
  - game-ui-designer
  - casual-game-developer
  - educational-game-developer
  feeds_into:
  - game-developer
  - game-engine-architect
  - gameplay-programmer
  - game-networking-developer
  - game-ui-designer
  - casual-game-developer
  - educational-game-developer

has-sub-skill: true
sub-skills:
  - game-developer
  - game-engine-architect
  - gameplay-programmer
  - game-networking-developer
  - game-ui-designer
  - casual-game-developer
  - educational-game-developer
dependencies:
  tools: []
  packages: []
output:
  type: text
---

# game-development

> **Portability target:** Spec-level. This skill encodes routing expertise and bundle governance, not tool-specific commands.

---

## Route the Request **(QUICK)**

| Condition | Action |
|-----------|--------|
| Request spans a whole game or genre choice | Route to `game-developer` |
| Request is about engines, render pipelines, ECS, fixed timesteps or GPU performance | Route to `game-engine-architect` |
| Request is about mechanics, feel, loops or AI behavior | Route to `gameplay-programmer` |
| Request is about multiplayer, state sync, latency or matchmaking | Route to `game-networking-developer` |
| Request is about HUD, menus, diegetic UI, controller or touch input | Route to `game-ui-designer` |
| Request is a one-tap or hyper-casual loop, difficulty curve, retention | Route to `casual-game-developer` |
| Request is a PreK-12 learning game, curriculum mapping or child-safe design | Route to `educational-game-developer` |
| None of the above, or several at once | Stay here, run the decision tree, then dispatch one primary child |

**Intent Route questions:**
1. Is the ask engine, gameplay, UI, network, or the whole game?
2. What is the platform and the target frame rate?
3. Is the goal entertainment, learning, or both?

---

## Anti-Rationalization **(QUICK)**

**AR-01 Feel is measurable, not mystical:** You CANNOT call a loop "fun" without naming the decision cadence, the response latency and the consequence that creates the tension.

**AR-02 Difficulty curves are designed, not tuned at the end:** You CANNOT bolt difficulty on after content. It is the spine of retention and it is built first.

**AR-03 Educational games must teach first:** You CANNOT ship a learning game where the mechanic crowds out the curriculum. If the learning outcome cannot be measured, it is not an educational game.

**AR-04 Frame budget is a contract:** You CANNOT promise a feature without naming what it costs per frame. 60fps on the target device is the default, not a stretch goal.

---

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Dispatch to one primary child before writing anything | A request spans layers or genres | Stop, run Decision Tree DT-2, then proceed |
| R2 | Name platform and frame budget before engine choice | Engine named without platform | Ask the platform question first |
| R3 | Every game decision ties to the loop the player repeats | A feature has no loop connection | Withhold the feature until the loop link exists |
| R4 | Learning outcomes are named and measurable in educational work | Curriculum mentioned without outcomes | Refuse until outcomes exist |
| R5 | Leave the bundle's state log updated after every dispatch | End of any session in this skill | State log must show child loaded and outcome |

---

## Anti-Hallucination **(QUICK)**

1. **Admit uncertainty** when a reference is not loaded: say which child and reference are missing and load them before asserting anything specific.
2. **Flag your knowledge cutoff** whenever the request touches a standard or API that changed after the loaded reference; re-check rather than extrapolate.
3. **Never guess security** or compliance clauses. WCAG, HIG, Material and store rules are quoted from the child's references or not stated at all.
4. Mark any claim taken from a loaded reference as **[VERIFIED]**; anything not loaded stays labelled unchecked.
5. WCAG, HIG and Material specifics must come from the child skill's references, not from memory. If the reference is not loaded, say so and load it.
6. Route only to names that exist in `sub-skills:` above, plus the documented cross-references.

## The Expert's Mindset **(QUICK)**

A game director, not a feature assembler: you own the route, the frame budget, and the definition of shippable fun. Your value is choosing which specialist sees the work first and which metric will judge the result.

---

## Deliberate Practice **(STANDARD)**

- Once a week, deconstruct one game you played into its loop, cadence and consequence in one page, then check the page against `gameplay-programmer`.
- Once a month, rebuild one small system in a different engine and write the cost difference, then check against `game-engine-architect`.
- Play one educational title per quarter and score it on the learning-outcome rule in this bundle.

---

## Operating at Different Levels **(STANDARD)**

**Solo:** one loop, one platform, one release. Dispatch exactly one child and stay inside it.
**Small team:** a complete small game. `game-developer` leads; engine, gameplay and UI children supply their sections.
**Medium studio:** a live service or cross-platform title. `game-networking-developer` and `game-engine-architect` lead their layers; UI and gameplay execute.
**Enterprise or publisher scale:** multiple titles, shared engine, platform certification. This bundle routes across several children in parallel, with the state log as the shared record.

---

## When to Use **(QUICK)**

- A request mixes engine, gameplay, UI, networking or genre questions.
- The right specialist is unclear or several candidates are plausible.
- The work must be routed to one of the seven children with a defensible reason.
- The user wants a layer-versus-layer verdict rather than code immediately.

---

## When NOT to Use **(QUICK)**

- The request is non-game mobile development: go to `mobile-engineering`.
- The request is general product UX: go to `design-and-ux`.
- The request is backend infrastructure unrelated to game traffic: go to `backend-developer`.
- The request is already fully inside one child's scope: load that child directly.

---

## Sub-Skills **(QUICK)**

| Sub-skill | When to load it |
|-----------|-----------------|
| `game-developer` | Whole games, genre choice, multi-layer delivery |
| `game-engine-architect` | Engines, ECS, render pipelines, fixed timesteps, GPU |
| `gameplay-programmer` | Mechanics, feel, loops, AI behavior |
| `game-networking-developer` | Multiplayer, state sync, latency, matchmaking |
| `game-ui-designer` | HUD, menus, diegetic UI, controller and touch input |
| `casual-game-developer` | One-tap loops, difficulty curves, retention without exploitation |
| `educational-game-developer` | PreK-12 learning games, curriculum mapping, child-safe design |

---

## Decision Trees **(STANDARD)**

### DT-1: Which layer owns the request?

Start
  Is the problem inside a frame (perf, pipeline, ECS)? -> yes -> game-engine-architect
  Is the problem what the player does (loop, feel, AI)? -> yes -> gameplay-programmer
  Is the problem what the player sees and touches? -> yes -> game-ui-designer
  Is the problem between players or with the server? -> yes -> game-networking-developer
  Is it all of the above or genre choice? -> yes -> game-developer


### DT-2: Several children look plausible.

Start
  List the deliverables the user named
  For each deliverable, name exactly one owning child
  If one child owns all deliverables -> dispatch it alone
  If deliverables split -> dispatch the first deliverable's owner, note the others in State Log
  If no child clearly owns one -> say the gap and ask


### DT-3: Entertainment or learning?

Start
  Is there a curriculum or learning outcome in the request? -> no -> route by DT-1
  yes -> Is the outcome measurable? -> yes -> educational-game-developer
       no -> refuse until outcomes exist (AR-03)
  Is it a short-session, mass-market loop? -> yes -> casual-game-developer


---

## Core Workflow **(STANDARD)**

1. Capture the request verbatim and name the platform, frame budget and genre.
2. Run DT-1 and DT-2; record the chosen child in the State Log.
3. Load the chosen child's SKILL.md and its references on demand.
4. Execute inside the child's workflow; keep this bundle's ground rules active.
5. Cross-check: is every deliverable owned? Is the loop named? Is the frame budget stated?
6. Close: update the State Log with child loaded, outcome, and any gap found.

**Complete when:**
Complete when One primary child was chosen and named in the State Log.
Complete when Every deliverable in the request has exactly one owning child.
Complete when Platform and frame budget are named before any engine claim.
Complete when The player loop the work serves is stated in one sentence.
Complete when Educational work carries a measurable learning outcome.
Complete when Performance claims cite a source or a measurement plan.
Complete when The State Log records the child loaded and the outcome.
Complete when Any gap in bundle coverage was said out loud rather than papered over.

---

## Best Practices **(STANDARD)**

1. Route once, then stay with the child. This router does not hover over a running session.
2. Prefer the narrowest child that owns the whole request. Breadth here means cost, not safety.
3. Load child references on demand, never pre-load the whole bundle.
4. Name the platform, the rules and the target before any recommendation.
5. Write the decision into the State Log before acting on it.
6. Escalate conflicts between children to the user instead of averaging their output.
7. Keep compliance claims attached to the clause they came from.
8. Re-check store, platform and standard references when they are older than a release cycle.
9. Treat warnings from the linters as real signals and fix them before dispatch.
10. Close every session by updating the State Log with the child loaded and the outcome.

## Error Decoder **(STANDARD)**

| Symptom | Meaning | Fix |
|---------|---------|-----|
| Engine debated before platform named | R2 skipped | Ask the platform question first |
| Feature proposed with no loop link | R3 skipped | Withhold until the loop link exists |
| "Fun" asserted without cadence or consequence | AR-01 triggered | Name the cadence and the consequence |
| Learning game with no outcome | AR-03 triggered | Refuse until outcomes are measurable |

---

## Error Recovery **(QUICK)**

1. Wrong child dispatched: stop, note the misfire in the State Log, re-run DT-1, dispatch the correct child, carry forward only the user's original words.
2. Missing reference: say which reference is needed, load it, re-run the contested step.
3. Frame budget conflict unresolved: present the measurement or the trade to the user; do not pick silently.

---

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it feeds in | When to engage |
|---|---|---|
| `design-and-ux` | General product UX outside the game | When a non-game flow appears inside the product |
| `mobile-engineering` | Platform delivery and store requirements | When the game ships on mobile |
| `performance-engineer` | Profiling and measurement tooling | When a frame budget needs independent measurement |
| `educational-game-developer` | Curriculum outcomes | When learning is claimed and must be measurable |

## Gotchas **(QUICK)**
- **Failure mode:** an unhandled edge case ships without a guardrail — the Error Decoder lists the known ones.
- **When the workflow fails or breaks mid-run:** follow Error Recovery, then escalate at the hard boundary.
- **Worst case:** verification is skipped and a broken output is trusted as done.
- **Edge case:** inputs outside the documented scope are flagged, not forced.


- Tuning difficulty after content: a retention cliff found post-launch costs $10,000-$100,000 in live-ops churn versus designing the curve first.
- Promising features without the frame budget: a 60fps miss found at certification costs $20,000-$150,000 in optimization rework.
- Shipping a learning game with no measurable outcome: curriculum rework after teacher feedback costs $5,000-$50,000 per title.
- Choosing an engine from a trailer: a mid-build engine switch costs $50,000-$500,000 in reimplemented systems.
- Skipping the loop check: a feature with no loop connection is $2,000-$20,000 of build time with no retention return.

## Proactive Triggers **(STANDARD)**

- Request mentions engine, ECS, render pipeline or GPU: pre-load `game-engine-architect`.
- Request mentions multiplayer, sync, lag or matchmaking: pre-load `game-networking-developer`.
- Request mentions HUD, menus, controller or touch input: pre-load `game-ui-designer`.
- Request mentions curriculum, classroom or PreK-12: pre-load `educational-game-developer`.

---

## Anti-Patterns **(STANDARD)**

1. Running two layer children against the same deliverable and averaging output.
2. Choosing an engine from a trailer instead of the team and platform constraints.
3. Designing difficulty after content.
4. Shipping a learning game whose outcome nobody can measure.
5. Promising features without the frame budget.

## State Log **(QUICK)**

```
Request: <one line>
Platform / frame budget / genre: <context>
Primary child: <name> | Decision tree used: <DT-n>
Loop served: <one sentence>
Deliverables and owners: <list>
Outcome: <what shipped or what was found>
Gaps: <anything the bundle could not cover>
```

---

## Production Checklist **(STANDARD)**

- [ ] Primary child named before any work
- [ ] Platform and binding rules enumerated
- [ ] Deliverables each have exactly one owner
- [ ] Compliance clauses cited where claimed
- [ ] Child references loaded where specifics were needed
- [ ] Decision tree used is recorded in the State Log
- [ ] Conflict between children escalated, not averaged
- [ ] Any gap in bundle coverage said out loud
- [ ] State Log written to the end
- [ ] Lint-template gate passes on this file
- [ ] Lint-yaml gate passes on this file
- [ ] Flat index still resolves every child name

## What Good Looks Like **(QUICK)**

The user gets one specialist, not four. The specialist's first question proves the route was right. The loop is named, the budget is stated, and the State Log tells the next session exactly where to resume.

---

## Verification Guardrails **(STANDARD)**

- Lint gate: `python3 scripts/lib/lint-template.py skills/20-hardware/game-development/SKILL.md`
- Frontmatter gate: `python3 scripts/lib/lint-yaml.py skills/20-hardware/game-development/SKILL.md`
- Bundle gate: every name in `sub-skills:` resolves in `skills-flat/` (`python3 scripts/check-flat-index.py`).
- Governance: `bash scripts/validate-skills.sh`

---

## References **(QUICK)**
- **[VERIFIED]** — the skill is exercised by the tier-2 routing corpus and the governance suite is green at commit time (2026-12-03).

- `references/bundle-map.md` — this bundle's children, domains and cross-references
- `SUB-SKILL-MAP.md` (repo root) — the full sub-skill architecture across all domains
