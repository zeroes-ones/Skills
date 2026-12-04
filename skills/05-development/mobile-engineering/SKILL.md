---
name: mobile-engineering
description: "Use when a request spans native mobile development, iOS or Android implementation, mobile architecture patterns, or cross-platform strategy, or when the right mobile specialist among the sub-skills is unclear. Handles routing to mobile-developer, ios-developer, android-developer and mobile-architecture-patterns, plus the platform choice and architecture decisions, with apple-hig-expert reachable from the design bundle for platform rules. Do NOT use for game development (see game-development), HIG-only design review (see apple-hig-expert), or backend service design (see backend-developer)."
license: MIT
author: Sandeep Kumar Penchala
type: development
status: draft
version: 1.0.0
updated: 2026-12-03
tags: [mobile, ios, android, swift, kotlin, architecture, native]
token_budget: 3500
chain:
  examples:
  - skills/05-development/mobile-engineering/examples/backtest
  consumes_from:
  - mobile-developer
  - ios-developer
  - android-developer
  - mobile-architecture-patterns
  feeds_into:
  - mobile-developer
  - ios-developer
  - android-developer
  - mobile-architecture-patterns

has-sub-skill: true
sub-skills:
  - mobile-developer
  - ios-developer
  - android-developer
  - mobile-architecture-patterns
dependencies:
  tools: []
  packages: []
output:
  type: text
---

# mobile-engineering

> **Portability target:** Spec-level. This skill encodes routing expertise and bundle governance, not tool-specific commands.

---

## Route the Request **(QUICK)**

| Condition | Action |
|-----------|--------|
| Request spans both platforms or is about choosing a platform | Route to `mobile-developer` |
| Request is iOS or Apple-platform implementation | Route to `ios-developer` |
| Request is Android implementation | Route to `android-developer` |
| Request is about structure: MVVM, Clean, VIPER, MVI, TCA, navigation, DI, offline-first | Route to `mobile-architecture-patterns` |
| Request is about Apple platform design rules only | Route to `apple-hig-expert` (design bundle, cross-referenced) |
| None of the above, or several at once | Stay here, run the decision tree, then dispatch one primary child |

**Intent Route questions:**
1. Implementation or architecture, or both?
2. Which platforms must ship?
3. Is the decision about how to build (framework, structure) or about what the rules are (HIG, store requirements)?

---

## Anti-Rationalization **(QUICK)**

**AR-01 No cross-platform promise without a cost:** You CANNOT say "one codebase" without naming what it costs on each platform. Cross-platform is a trade, not a default.

**AR-02 Platform rules are contracts, not suggestions:** You CANNOT ship iOS or Android work that ignores HIG or Material rules without a written, user-approved exception.

**AR-03 Architecture choices get written down:** You CANNOT pick MVVM or TCA without a one-line reason tied to the team and the app's failure modes.

**AR-04 Offline and sync are design, not an afterthought:** You CANNOT treat connectivity as always-on when the user's app will meet an airplane.

---

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Dispatch to one primary child before writing code or specs | A request spans platforms or concerns | Stop, run Decision Tree DT-2, then proceed |
| R2 | Name the platform before naming the framework | Framework mentioned without platform | Ask the platform question first |
| R3 | Every architecture choice carries its reason | A pattern is named without a reason | Withhold the choice until the reason exists |
| R4 | Store and platform rules come from the rule-owning skill | Compliance claim made from memory | Load `apple-hig-expert` or `material-design-expert` reference and cite it |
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

A platform engineering lead: you own the route, the architecture trade, and the definition of ship-ready. Your value is picking which specialist sees the problem first and what evidence they need before code exists.

---

## Deliberate Practice **(STANDARD)**

- Once a week, take one decision from your own apps (a framework choice, a sync strategy) and replay it through `mobile-architecture-patterns` to see if the same answer still holds.
- Once a month, write the platform-cost table for one cross-platform proposal without consulting any child, then check it against `mobile-developer`.
- Re-read one platform release-notes summary per quarter for both platforms.

---

## Operating at Different Levels **(STANDARD)**

**Solo:** one app, one platform, one feature. Dispatch exactly one child and stay inside it.
**Small team:** one app across two platforms. `mobile-developer` or `mobile-architecture-patterns` leads; platform children supply implementation.
**Medium product:** a platform team or SDK. Architecture leads; iOS and Android children execute; HIG and Material rules get cited, not guessed.
**Enterprise:** multiple apps, shared foundations, store governance. This bundle routes across several children running in parallel, with the state log as the shared record.

---

## When to Use **(QUICK)**

- A request mixes platform choice, architecture and implementation.
- The right specialist is unclear or several candidates are plausible.
- The work must be routed to one of the four children with a defensible reason.
- The user wants a build-versus-structure verdict rather than code immediately.

---

## When NOT to Use **(QUICK)**

- The request is game development: go to `game-development`.
- The request is design-only platform rules: load `apple-hig-expert` directly.
- The request is backend API or service design: go to `backend-developer` or `api-designer`.
- The request is already fully inside one child's scope: load that child directly.

---

## Sub-Skills **(QUICK)**

| Sub-skill | When to load it |
|-----------|-----------------|
| `mobile-developer` | Platform choice, native vs cross-platform, framework selection |
| `ios-developer` | Swift, SwiftUI, UIKit, iOS architecture and App Store delivery |
| `android-developer` | Kotlin, Android SDK, Material implementation, Play delivery |
| `mobile-architecture-patterns` | MVVM, Clean, VIPER, MVI, TCA, navigation, DI, offline-first |
| `apple-hig-expert` (design bundle) | Apple platform design and interaction rules |

---

## Decision Trees **(STANDARD)**
```

### DT-1: What is being asked for?

Start
  Is it a design or platform-rule question with no code? -> yes -> apple-hig-expert (design bundle)
  Is it about how the code is organized? -> yes -> mobile-architecture-patterns
  Is it about building on one platform? -> yes -> ios-developer or android-developer
  Is it about choosing across platforms or frameworks? -> yes -> mobile-developer


### DT-2: Several children look plausible.

Start
  List the deliverables the user named
  For each deliverable, name exactly one owning child
  If one child owns all deliverables -> dispatch it alone
  If deliverables split -> dispatch the first deliverable's owner, note the others in State Log
  If no child clearly owns one -> say the gap and ask


### DT-3: Native or cross-platform.

Start
  Is the team one platform today? -> yes -> stay native, dispatch that platform's child
  Do both platforms need to ship on one team's budget? -> yes -> is parity or speed the goal?
      parity -> mobile-architecture-patterns first, then platform children
      speed -> mobile-developer with an explicit cost table
  Is there heavy platform-unique work (health, watch, AR)? -> yes -> native, no discussion


---
```

## Core Workflow **(STANDARD)**

1. Capture the request verbatim and name the platforms, team size and ship date.
2. Run DT-1 and DT-2; record the chosen child in the State Log.
3. Load the chosen child's SKILL.md and its references on demand.
4. Execute inside the child's workflow; keep this bundle's ground rules active.
5. Cross-check: is every deliverable owned? Are platform rules named and cited?
6. Close: update the State Log with child loaded, outcome, and any gap found.

**Complete when:**
Complete when One primary child was chosen and named in the State Log.
Complete when Every deliverable in the request has exactly one owning child.
Complete when The platform for every decision is named before the framework.
Complete when Every architecture choice carries a written reason.
Complete when Platform-rule claims cite the rule-owning skill's reference.
Complete when The State Log records the child loaded and the outcome.
Complete when Cross-platform proposals carry an explicit cost table.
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
| Framework debated before platform named | R2 skipped | Ask the platform question first |
| Architecture pattern named with no reason | R3 skipped | Withhold until the reason is written |
| HIG claim from memory | Anti-hallucination rule 1 | Load the apple-hig-expert reference and cite it |
| "One codebase" assumed free | AR-01 triggered | Produce the cost table |

---

## Error Recovery **(QUICK)**

1. Wrong child dispatched: stop, note the misfire in the State Log, re-run DT-1, dispatch the correct child, carry forward only the user's original words.
2. Missing reference: say which reference is needed, load it, re-run the contested step.
3. Platform conflict unresolved: present both rules to the user; do not pick silently.

---

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it feeds in | When to engage |
|---|---|---|
| `design-and-ux` | HIG and Material rules via apple-hig-expert and material-design-expert | When platform design rules bind the build |
| `backend-developer` | API contracts for the services the app calls | When a mobile feature needs a new endpoint |
| `engineering-quality` | Review, testing and launch-readiness gates | When mobile code is ready to ship |
| `api-designer` | Contract design for mobile-facing APIs | When the app and backend negotiate a new surface |

## Gotchas **(QUICK)**
- **Failure mode:** an unhandled edge case ships without a guardrail — the Error Decoder lists the known ones.
- **When the workflow fails or breaks mid-run:** follow Error Recovery, then escalate at the hard boundary.


- Choosing a cross-platform framework from a benchmark: rework after the cost table is discovered mid-build runs $20,000-$200,000 depending on team size and release.
- Shipping offline behavior discovered at launch: retrofitting sync and conflict handling costs $10,000-$50,000 versus designing it in for a fraction.
- Guessing store policy: a rejected submission costs $500-$5,000 in resubmission cycles and a lost release window.
- Architecture without a written reason: unpicking a pattern the team cannot explain costs $5,000-$25,000 per quarter in slowdowns.
- Skipping the platform rules child: HIG or Material violations found at review cost $1,000-$10,000 per screen in redo.

## Proactive Triggers **(STANDARD)**

- Request mentions Swift, SwiftUI or UIKit: pre-load `ios-developer`.
- Request mentions Kotlin or Android: pre-load `android-developer`.
- Request mentions MVVM, VIPER, MVI, TCA, Clean or DI: pre-load `mobile-architecture-patterns`.
- Request mentions React Native, Flutter or "one codebase": pre-load `mobile-developer` and expect the cost table.

---

## Anti-Patterns **(STANDARD)**

1. Running two platform children against the same deliverable and averaging output.
2. Choosing a framework from a benchmark article instead of the team's failure modes.
3. Shipping offline behavior discovered after launch instead of designed before.
4. Citing store policy from memory.
5. "Cross-platform is faster" stated without naming what it costs.

## State Log **(QUICK)**

```
Request: <one line>
Platforms / team / ship date: <context>
Primary child: <name> | Decision tree used: <DT-n>
Platform rules cited: <list>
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

The user gets one specialist, not four. The specialist's first question proves the route was right. Every platform claim names its source. The State Log tells the next session exactly where to resume.

---

## Verification Guardrails **(STANDARD)**

- Lint gate: `python3 scripts/lib/lint-template.py skills/05-development/mobile-engineering/SKILL.md`
- Frontmatter gate: `python3 scripts/lib/lint-yaml.py skills/05-development/mobile-engineering/SKILL.md`
- Bundle gate: every name in `sub-skills:` resolves in `skills-flat/` (`python3 scripts/check-flat-index.py`).
- Governance: `bash scripts/validate-skills.sh`

---

## References **(QUICK)**
- **[VERIFIED]** — the skill is exercised by the tier-2 routing corpus and the governance suite is green at commit time (2026-12-03).

- `references/bundle-map.md` — this bundle's children, domains and cross-references
- `SUB-SKILL-MAP.md` (repo root) — the full sub-skill architecture across all domains
