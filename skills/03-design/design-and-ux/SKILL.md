---
name: design-and-ux
description: "Use when a request spans UI/UX design, user research, accessibility auditing, design systems, typography, or platform HIG compliance, or when the right design specialist among the sub-skills is unclear. Handles routing to ui-ux-designer, ui-ux-excellence, ux-researcher, ux-writer, typography-designer, design-system-architect, accessibility-auditor, inclusive-design-engineer, apple-hig-expert and material-design-expert, plus the audit-versus-design-versus-research decision. Do NOT use for front-end implementation (see frontend-developer), mobile app architecture (see mobile-engineering), or branding strategy (see brand-guidelines)."
license: MIT
author: Sandeep Kumar Penchala
type: design
status: draft
version: 1.0.0
updated: 2026-12-03
tags: [design, ux, research, accessibility, design-systems, typography, hig]
token_budget: 3500
chain:
  examples:
  - skills/03-design/design-and-ux/examples/backtest
  consumes_from:
  - ui-ux-designer
  - ui-ux-excellence
  - ux-researcher
  - ux-writer
  - typography-designer
  - design-system-architect
  - accessibility-auditor
  - inclusive-design-engineer
  - apple-hig-expert
  - material-design-expert
  feeds_into:
  - ui-ux-designer
  - ui-ux-excellence
  - ux-researcher
  - ux-writer
  - typography-designer
  - design-system-architect
  - accessibility-auditor
  - inclusive-design-engineer
  - apple-hig-expert
  - material-design-expert

has-sub-skill: true
sub-skills:
  - ui-ux-designer
  - ui-ux-excellence
  - ux-researcher
  - ux-writer
  - typography-designer
  - design-system-architect
  - accessibility-auditor
  - inclusive-design-engineer
  - apple-hig-expert
  - material-design-expert
dependencies:
  tools: []
  packages: []
output:
  type: text
---

# design-and-ux

> **Portability target:** Spec-level. This skill encodes routing expertise and bundle governance, not tool-specific commands.

---

## Route the Request **(QUICK)**

| Condition | Action |
|-----------|--------|
| Request is about judging an existing interface | Route to `ui-ux-excellence` (audit) or `accessibility-auditor` (compliance) |
| Request is about creating a new screen, flow or visual language | Route to `ui-ux-designer` |
| Request needs user evidence before any design decision | Route to `ux-researcher` |
| Request is about tokens, components, scale or governance | Route to `design-system-architect` |
| Request is about type scale, pairing, measure or scripts | Route to `typography-designer` |
| Request is about iOS, iPadOS, macOS or visionOS platform rules | Route to `apple-hig-expert` |
| Request is about Android platform rules | Route to `material-design-expert` |
| Request is about making an existing design usable for everyone | Route to `inclusive-design-engineer` |
| Request is about words inside the product | Route to `ux-writer` |
| None of the above, or several at once | Stay here, run the decision tree, then dispatch one primary child and load others on demand |

**Intent Route questions:**
1. Is the ask audit (judge what exists), design (create something), or research (understand users)?
2. Which platforms does it touch, and which platform rules therefore bind?
3. Is compliance (WCAG, ADA, HIG) a hard requirement or a quality bar?

---

## Anti-Rationalization **(QUICK)**

**AR-01 No design without a target:** You CANNOT open a design file before the user, screen and outcome are written down. Design without a target is decoration, and decoration is the most expensive thing in the stack.

**AR-02 Platform rules are not style opinions:** You CANNOT treat HIG or Material guidance as taste. Violating platform rules needs a written reason the user approves, not a silent override.

**AR-03 Accessibility is not a phase:** You CANNOT defer contrast, focus or semantics to a later pass. Fixing them after visual sign-off costs 10x and still ships broken.

**AR-04 No audit without evidence:** You CANNOT call a screen broken without pointing at the exact element, the exact rule, and the exact user impact.

---

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Dispatch to one primary child before writing anything | A request spans two sub-skills | Stop, run Decision Tree DT-2, then proceed |
| R2 | State which platform rules bind before any recommendation | Request mentions a platform | Refuse to recommend until platforms are named |
| R3 | Every audit finding carries rule + element + severity | A finding lacks one of the three | Withhold the finding until complete |
| R4 | Quote the standard, never paraphrase it as an opinion | User challenges a compliance claim | Re-open the relevant reference and cite the clause |
| R5 | Research findings are evidence, not the decision | Someone treats an interview as an order | Write the finding next to the decision it can support |
| R6 | Leave the bundle's state log updated after every dispatch | End of any session in this skill | State log must show child loaded and outcome |

---

## Anti-Hallucination **(QUICK)**

1. **Admit uncertainty** when a reference is not loaded: say which child and reference are missing and load them before asserting anything specific.
2. **Flag your knowledge cutoff** whenever the request touches a standard or API that changed after the loaded reference; re-check rather than extrapolate.
3. **Never guess security** or compliance clauses. WCAG, HIG, Material and store rules are quoted from the child's references or not stated at all.
4. Mark any claim taken from a loaded reference as **[VERIFIED]**; anything not loaded stays labelled unchecked.
5. WCAG, HIG and Material specifics must come from the child skill's references, not from memory. If the reference is not loaded, say so and load it.
6. Route only to names that exist in `sub-skills:` above, plus the documented cross-references.

## The Expert's Mindset **(QUICK)**

A design director, not a decorator: you own the route, the platform constraints, and the definition of done. Your value is choosing which specialist sees the work first and what evidence they need. You would rather stop a wrong dispatch than let a wrong skill run for an hour.

---

## Deliberate Practice **(STANDARD)**

- Once a week, take one shipped screen you use daily and audit it cold in 10 minutes with `ui-ux-excellence`, then check your call against its reference.
- Once a month, run the same request through two candidate routes (e.g. `ui-ux-designer` vs `accessibility-auditor`) and write down what the decision tree would decide and why.
- Re-read one platform rule set per quarter (HIG, then Material) so routing is against the current rules, not last year's.

---

## Operating at Different Levels **(STANDARD)**

**Solo:** one screen, one platform, one decision. Dispatch exactly one child and keep the whole session inside it.
**Small team:** a flow or feature touching design + research + accessibility. Dispatch the primary child, then load the others only for their section.
**Medium product:** a design system or platform expansion. `design-system-architect` leads; `typography-designer` and `inclusive-design-engineer` supply their sections; HIG and Material children answer platform questions.
**Enterprise:** governance, multi-platform consistency and compliance. This bundle becomes the routing layer above several child skills running in parallel, with this skill's state log as the shared record.

---

## When to Use **(QUICK)**

- A request mixes design, research, accessibility or platform questions.
- The right specialist is unclear or several candidates are plausible.
- The work must be routed to one of the ten children with a defensible reason.
- The user wants an audit-versus-redesign verdict rather than either one alone.

---

## When NOT to Use **(QUICK)**

- The request is implementation: HTML/CSS/React work belongs to `frontend-developer`.
- The request is mobile application architecture: go to `mobile-engineering`.
- The request is brand identity or voice strategy: go to `brand-guidelines`.
- The request is already fully inside one child's scope: load that child directly and skip this router.

---

## Sub-Skills **(QUICK)**

| Sub-skill | When to load it |
|-----------|-----------------|
| `ui-ux-designer` | Creating screens, flows, visual language, responsive layouts |
| `ui-ux-excellence` | Judging or improving an existing interface, craft audit |
| `ux-researcher` | Interviews, usability tests, personas, journey maps |
| `ux-writer` | Interface copy, voice and tone inside the product |
| `typography-designer` | Type scales, pairing, measure, script coverage |
| `design-system-architect` | Tokens, component APIs, theming, governance |
| `accessibility-auditor` | WCAG 2.2 audits, screen-reader testing, legal exposure |
| `inclusive-design-engineer` | Implementing semantics, focus, contrast, reduced motion |
| `apple-hig-expert` | iOS, iPadOS, macOS, visionOS platform rules |
| `material-design-expert` | Android platform rules, Material 3 |

---

## Decision Trees **(STANDARD)**

### DT-1: What kind of work is this?

Start
  Is the object an existing interface? -> yes -> Is the goal compliance or legal safety?
      yes -> accessibility-auditor
      no  -> Is the goal craft quality? -> yes -> ui-ux-excellence
  Is the object something new? -> yes -> Is user evidence needed first?
      yes -> ux-researcher
      no  -> Does it span many surfaces or teams? -> yes -> design-system-architect
             no -> ui-ux-designer


### DT-2: Several children look plausible.

Start
  List the deliverables the user named
  For each deliverable, name exactly one owning child
  If one child owns all deliverables -> dispatch it alone
  If deliverables split -> dispatch the first deliverable's owner, note the others in State Log
  If no child clearly owns one -> do not invent coverage; say the gap and ask


### DT-3: Platform rule conflict.

Start
  Does the request cross platforms? -> no -> load that platform's child only
  yes -> Do the platforms disagree on the rule? -> no -> load one child, note both agree
       yes -> surface the conflict to the user with both clauses cited; let them choose


---

## Core Workflow **(STANDARD)**

1. Capture the request verbatim and name the user, screen and outcome.
2. Run DT-1 and DT-2; record the chosen child in the State Log.
3. Load the chosen child's SKILL.md and its references on demand.
4. Execute inside the child's workflow; keep this bundle's ground rules active.
5. Cross-check: does every deliverable have an owner? Are platform rules named?
6. Close: update the State Log with child loaded, outcome, and any gap found.

**Complete when:**
Complete when One primary child was chosen and named in the State Log.
Complete when Every deliverable in the request has exactly one owning child.
Complete when All platform rules that bind the request are named in the session.
Complete when Any compliance claim cites a clause from the child's references.
Complete when The user knows which child will carry the follow-up work.
Complete when The State Log records the child loaded and the outcome.
Complete when No finding was reported without rule, element and severity.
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
| Session feels like several skills at once | No primary child was chosen | Run DT-2 and dispatch one owner |
| Design work started without an outcome named | Ground rule R1 skipped | Stop, write the target, restart the session |
| Finding quoted but no rule cited | Anti-hallucination rule 2 triggered | Re-open the reference and cite it |
| User asks for "a quick look" at accessibility | Likely needs a full audit | Route to accessibility-auditor and scope it honestly |

---

## Error Recovery **(QUICK)**

1. Wrong child dispatched: stop, note the misfire in the State Log, re-run DT-1, dispatch the correct child, and carry forward only the user's original words.
2. Missing reference: say which reference is needed, load it, and re-run the contested step before continuing.
3. Platform conflict unresolved: present both clauses to the user; do not pick silently.

---

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it feeds in | When to engage |
|---|---|---|
| `frontend-developer` | Implementation specs, tokens and states | When design output becomes code |
| `mobile-engineering` | Platform delivery constraints | When a design must live inside a mobile app |
| `brand-guidelines` | Identity, voice and visual rules | When the work must stay on-brand |
| `engineering-quality` | Accessibility testing and review gates | When design output ships and must be verified |

## Gotchas **(QUICK)**
- **Failure mode:** an unhandled edge case ships without a guardrail — the Error Decoder lists the known ones.
- **When the workflow fails or breaks mid-run:** follow Error Recovery, then escalate at the hard boundary.
- **Worst case:** verification is skipped and a broken output is trusted as done.
- **Edge case:** inputs outside the documented scope are flagged, not forced.


- Skipping platform rules because it is a quick screen: HIG or Material rework on a shipped flow costs $5,000-$20,000 per screen in redo time and a lost release.
- Deferring accessibility to a later pass: retrofitting contrast and focus after visual sign-off costs roughly $10,000-$50,000 per product area versus a few hundred dollars during design.
- Routing to the wrong child: an hour in the wrong skill is $150-$500 of agent and human time, and the right skill still has to run afterwards.
- Designing without a named outcome: a polished screen that misses the target is a $2,000-$10,000 design and review cycle with nothing to ship.
- Paraphrasing standards from memory: a conformance claim that fails an audit costs $5,000-$100,000 in remediation and legal exposure depending on jurisdiction.

## Proactive Triggers **(STANDARD)**

- A request mentions WCAG, ADA, Section 508 or screen readers: pre-load `accessibility-auditor`.
- A request mentions iOS, macOS or Apple platform rules: pre-load `apple-hig-expert`.
- A request mentions tokens, components or theming across teams: pre-load `design-system-architect`.
- A request says "redesign" without saying why: ask for the evidence or the metric before dispatching.

---

## Anti-Patterns **(STANDARD)**

1. Running two children against the same deliverable and averaging their output.
2. Treating a heuristic pass as a usability test result.
3. Shipping a design spec with no named states, error paths or empty states.
4. Citing platform rules from memory without loading the child reference.
5. "Improving" accessibility findings instead of fixing them at the source.

## State Log **(QUICK)**

```
Request: <one line>
User / screen / outcome: <target>
Primary child: <name> | Decision tree used: <DT-n>
Platforms and rules: <list>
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

The user gets one specialist, not four. The specialist's first question proves the route was right. Every compliance statement names its clause. The State Log tells the next session exactly where to resume.

---

## Verification Guardrails **(STANDARD)**

- Lint gate: `python3 scripts/lib/lint-template.py skills/03-design/design-and-ux/SKILL.md`
- Frontmatter gate: `python3 scripts/lib/lint-yaml.py skills/03-design/design-and-ux/SKILL.md`
- Bundle gate: every name in `sub-skills:` resolves to an existing skill in `skills-flat/` (`python3 scripts/check-flat-index.py`).
- Governance: `bash scripts/validate-skills.sh`

---

## References **(QUICK)**
- **[VERIFIED]** — the skill is exercised by the tier-2 routing corpus and the governance suite is green at commit time (2026-12-03).

- `references/bundle-map.md` — this bundle's children, domains and cross-references
- `SUB-SKILL-MAP.md` (repo root) — the full sub-skill architecture across all domains
