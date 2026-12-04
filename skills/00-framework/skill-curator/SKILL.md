---
name: skill-curator
description: "Use when operating the skill corpus itself: deciding promotion, tiering, consolidation, or retirement of skills; fixing triggering accuracy (description optimization with train/validation evals); enforcing recall budgets and token budgets across the library; triaging papercut queues and staleness reports. Handles the measure→triage→fix→gate loop over skill-health.py, routing evals, golden cases, and blind ablation. Do NOT use for writing a single skill (writing-great-skills, dynamic-skill-creator), for vetting a skill's security (skill-security-reviewer), or for one-off agent tasks (using-agent-skills)."
author: "Sandeep Kumar Penchala"
type: framework
status: active
version: "1.0.0"
updated: 2026-12-03
tags: [curation, skill-operations, promotion, retirement, routing-evals, tiers, library-governance]
license: MIT
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples:
  - skills/00-framework/skill-curator/examples/backtest
  consumes_from: [skill-levels, writing-great-skills, skill-security-reviewer, papercut-filer]
  feeds_into: [cross-agent-skills-packaging]
token_budget: 3500
workflow:
  artifacts:
    inputs: [corpus-metrics, papercut-queue, eval-results]
    outputs: [curation-decisions]
  completion:
    criteria:
      - "Every decision is backed by a measured signal, not an opinion"
      - "Promotion requires green golden cases and an approved security verdict"
      - "Triggering fixes are validated on a held-out query set, not the training set"
      - "Retirement records the reason and reroutes dependents before removal"
    evidence: required
  escalate_to: [human-gate]
---

# Skill Curator

> **Portability target:** Spec-level. This skill encodes library-operations discipline — promotion, tiering, recall budgets, retirement — not one repo's toolchain. The measured-gates principle transfers; tool names appear as this repository's implementations.

A skill library rots in specific, measurable ways: descriptions drift and steal each other's triggers, skills go stale silently at every release transition, near-duplicates split routing, and unused skills sit in every session's prompt at a real token cost. Research measures the stakes: curated corpora beat raw crawls (+7.5pp on SkillsBench for a curated 96k-skill corpus), retrieval ceilings are set by corpus quality, and agents update stale skills at only 29.9–69.7% accuracy when left unmanaged. The curator is the operating role that makes the corpus an asset instead of a pile: measure first, change second, and let gates — not vibes — decide promotion, demotion, and retirement.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | A skill's golden cases are red | **Decision Tree 1** — repair, never promote |
| A2 | Two skills' descriptions overlap heavily or names near-collide | **Decision Tree 2** — consolidate or re-scope |
| A3 | A description under-triggers or false-triggers in routing evals | **Core Workflow** Phase 2 — description optimization loop |
| A4 | A papercut queue for one skill is long and open | **Core Workflow** Phase 1 — triage the queue first |
| A5 | A skill is stale (age, dead references, silent drift) | **Decision Tree 3** — refresh or retire |

### Intent Route Questions

1. Which signal is failing: triggering, behavior (golden), usage, staleness, or security? The fix differs per signal.
2. What tier should this skill hold — and what does promotion require?
3. Who consumes the skill downstream? Retirement must reroute dependents first.

## Anti-Rationalization **(QUICK)**

**AR-01 Opinions are not curation:** You CANNOT promote, demote, or retire on taste. Every decision cites a measured signal (golden result, trigger rate, usage count, staleness age).

**AR-02 "More skills is better" is false:** You CANNOT add a skill that overlaps an existing one. Recall degrades as metadata competes for attention; every addition has a prompt cost.

**AR-03 Training-set wins are not improvements:** You CANNOT tune a description against the same queries that found the problem. Held-out validation decides.

**AR-04 Retirement is not deletion:** You CANNOT remove a skill without recording why and rerouting its chain dependents.

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Measure before changing: run the relevant gate, record the number | A change proposed with no measurement | Refuse; run the gate first |
| R2 | Promotion requires green golden cases plus an approved security verdict | A promotion without both | Block and state the missing gate |
| R3 | Description changes are validated on held-out queries | Tuning on the training set only | Require the validation pass before merge |
| R4 | Retirement records reason, dependents, and rerouting plan | A delete with no record | Revert the delete and write the record |
| R5 | Tiers are explicit; a skill is always-on, core, or domain | Tier unstated | State the tier before further edits |

## Anti-Hallucination

- **Admit uncertainty** — If a routing failure is model nondeterminism rather than a description defect, say so and run the query multiple times before concluding.
- **Flag your knowledge cutoff** — Triggering behavior varies by model family; state which model the evals measured.
- **Never guess security** — Promotion gates include a security verdict; if it is missing, do not substitute your own guess.
- **[VERIFIED]** — Every quoted rate (trigger rate, rank-1, pass count) must come from a run recorded in this session.

## The Expert's Mindset **(QUICK)**

Curators treat the corpus like a fleet with a budget: every skill costs ambient tokens in every session, so the unit of value is not "has a skill" but "triggers correctly, behaves as written, and earns its prompt cost". They distrust their own judgment on descriptions — the model's behavior on held-out queries is the only authority — and they prefer consolidation to addition because the research on recall ceilings says the same. Their favorite artifact is the retirement record: a library that never removes anything is a museum, not a tool.

### What Curators Know **(STANDARD)**

- **Every description is a claim on every session.** A bad description taxes the whole corpus twice: it fails to trigger, and it occupies the always-loaded listing.
- **Trigger evals need a fixed train/validation split** (~60/40, ~20 queries, 3 runs each, 0.5 threshold) or the description overfits the test set.
- **Coexistence is a measured property.** A new description that steals another skill's triggers is a regression, not a win.
- **Staleness is silent.** Age dates are a proxy; real drift shows up as dead references, failing golden cases, and papercuts with no fixer.
- **Usage without golden cases is a promotion request, not a defect.** "Needs-evals" is the most actionable row in the health table.

### When to Break Your Own Rules **(DEEP)**

<!-- DEEP: 10+min -->
In a live fire — a broken skill is blocking production — patch first and gate after, with the patch recorded so the gates can run retroactively. And when the library is tiny (a handful of skills), the recall-budget rules relax; the discipline of tiers and gates still does not.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What curation looks like |
|-------|-------|--------------------------|
| L1 Solo | A dozen personal skills | Golden cases before stable; retire what you stop using |
| L2 Small | A team repo | Owner per skill; promotion requires the team's reviewer |
| L3 Medium | A maintained library | Routing ratchet, freshness gate, papercut triage cadence |
| L4 Enterprise | Thousands of skills | Tiers (domain/core/always-on), recall budgets, version pinning |
| L5 Scale | Cross-org marketplaces | Curation pipeline, deprecation policy, incident response |

## When to Use **(QUICK)**

**Use this skill when:**

1. **Promoting, demoting, or retiring skills** — lifecycle decisions need gates, not votes.
2. **A skill mis-triggers or under-triggers** — the description optimization loop.
3. **Two skills overlap** — consolidation or re-scoping before routing gets worse.
4. **Reviewing the health table** — turning `skill-health.py` suggestions into work items.
5. **Triaging the papercut queue** — the queue is the corpus's own bug tracker.

## When NOT to Use **(QUICK)**

**Do NOT use this skill when:**

1. **Writing or improving one skill's content** — Use `writing-great-skills` or `dynamic-skill-creator`.
2. **Vetting a skill for security** — Use `skill-security-reviewer`.
3. **Executing a task with skills** — Use `using-agent-skills`.
4. **Packaging and shipping** — Hand the decision to `cross-agent-skills-packaging`.

## Decision Trees **(STANDARD)**

### Decision Tree 1: Promotion, repair, or retire?

```
Golden cases green?
├─ NO  → REPAIR — fix the skill, re-run golden, do not promote
└─ YES → Security verdict approved?
    ├─ NO  → Hold promotion; route to skill-security-reviewer
    └─ YES → Used and routed?
        ├─ YES → KEEP (or PROMOTE tier) — record the evidence
        └─ NO  → Triggering coverage missing? Add routing evals first
```

### Decision Tree 2: Consolidate or re-scope?

```
Two skills overlap in description keywords and claimed territory?
├─ YES → Do their outputs differ meaningfully?
│   ├─ NO  → CONSOLIDATE into one; update chains; retire the loser with a record
│   └─ YES → RE-SCOPE both descriptions; add negative-scope clauses; validate on held-out queries
└─ NO  → Distinct → keep both; ensure descriptions name their boundaries
```

### Decision Tree 3: Refresh or retire?

```
Is the skill stale (dead references, failing golden, zero usage, aged out)?
├─ YES → Does a dependent chain still need its capability?
│   ├─ YES → REFRESH: update content, renew updated:, re-run gates
│   └─ NO  → RETIRE: record reason, reroute dependents, remove from tier manifests
└─ NO  → KEEP — re-check at the next freshness pass
```

## Core Workflow **(STANDARD)**

### Phase 1: Measure the corpus (~15 min)
1. **Do:** Run `python3 scripts/skill-health.py --enforce` (golden), `bash scripts/run-evals.sh --tier 2` (routing ratchet), and `python3 scripts/papercuts.py stats` (friction).
2. **Verify:** Record the numbers and the failing rows; every row is a candidate.
3. **Output:** A triage list ordered by signal severity.

### Phase 2: Fix triggering accuracy (~20 min)
1. **Do:** For each mis-triggering skill, review its trigger queries; split train/validation; revise the description against train failures only.
2. **Verify:** Re-run the queries ≥3× each; the validation set decides. Re-run the routing ratchet.
3. **Output:** Description diff plus the before/after trigger rates.

### Phase 3: Apply the lifecycle decision (~10 min)
1. **Do:** For each triage item, apply Tree 1–3; edit content, chains, tiers, or the retirement record as decided.
2. **Verify:** Golden cases green; chain symmetry intact (`validate_chains.py`); no dangling dependents.
3. **Output:** Decision log entries: promote / repair / consolidate / retire, each with evidence.

### Phase 4: Re-gate the whole corpus (~10 min)
1. **Do:** Run the governance suite, golden evals, flat-index check, and the routing ratchet once more.
2. **Verify:** Every gate green before the batch is called done.
3. **Output:** A green gate record plus the updated counts.

**Complete when:**
1. Complete when every decision cites a measured signal with the number recorded
2. Complete when promotions hold green golden cases and an approved security verdict
3. Complete when description fixes are validated on held-out queries
4. Complete when consolidation edits update both skills' chains symmetrically
5. Complete when retirement records the reason and reroutes dependents
6. Complete when the routing ratchet floor still holds after the batch
7. Complete when tier manifests reflect the decisions
8. Complete when the final gate run is green and the counts are recorded

## Best Practices **(STANDARD)**

1. **Treat the health table as the backlog.** `skill-health.py` turns every skill into one of keep/promote/repair/needs-evals/refresh/review; work the failing rows first.
2. **Fix triggering with a held-out set.** ~20 queries (8–10 should-trigger, 8–10 near-miss), 3 runs each, fixed 60/40 split; the validation set, not the train set, decides.
3. **Add negative scope before keywords.** "Do NOT use for X" narrows false triggers better than adding more positive keywords, which steals neighbors' queries.
4. **Consolidate over adding.** Near-duplicates split routing and double the ambient cost; the recall ceiling research says the same.
5. **Gate every promotion.** Golden green + security verdict + routing coverage; a skill promoted without all three is a liability with a badge.
6. **Retire with records.** Reason, dependents, rerouting, date; retirement without a record is the kind of silent loss the freshness gate exists to prevent.
7. **Use the ratchet as the regression floor.** The routing floor never lowers without a deliberate, dated diff.
8. **Triage papercuts by volume.** The skill with the most open reports is the repair priority; resolve only when a fix lands.
9. **Watch description length as a budget.** Hosts truncate listings (Claude Code at 1,536 chars; Codex at 2% of context); keep the trigger phrase in the first sentence.
10. **Re-measure after every batch.** Curation changes routing; the post-batch gate run is part of the work, not a courtesy.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|----------|-----------|-----|--------|
| Description beats trigger evals on train, fails on validation | Overfitted to the training queries | Rewrite without training-set keywords; re-run validation | Only the held-out set counts |
| Routing rank-1 drops after adding a skill | The new description steals a neighbor's triggers | Narrow the new description; add negative scope | Coexistence is a measured property |
| Golden red after an unrelated change | The skill went stale silently | Repair content; re-run golden; refresh `updated:` | Drift is silent; gates are the alarm |
| Two skills share most description keywords | Near-duplicate territory | Consolidate or re-scope with boundary clauses | Duplicates tax routing and ambient tokens |
| `skill-health` suggests review for half the corpus | No golden cases, no routing coverage | Convert the top-used skills to needs-evals first | Coverage is built highest-value first |

## Error Recovery **(QUICK)**

| Symptom | First Action | If That Fails | Last Resort |
|----------|-------------|--------------|------------|
| Ratchet floor fails after an edit | Revert the edit, re-run to confirm the floor | Diff the descriptions against the last green run | Restore the last green description |
| Chain symmetry breaks after consolidation | Add the symmetric edge to the neighbor's frontmatter | Run `validate_chains.py` for the exact pair | Revert the consolidation |
| Retirement breaks a consumer | Re-route the consumer's `consumes_from` to the replacement | Keep the skill as deprecated shim until consumers move | Escalate the decision to human-gate |
| Validation queries are too easy/hard | Replace with near-miss negatives and varied phrasing | Re-label the query set | Borrow queries from real sessions |

**Hard failure boundary:** After 3 failed attempts to make a gate green, revert the batch and escalate with the evidence. Do not ship over a red gate.

## Cross-Skill Coordination **(STANDARD)**

### Upstream (What This Skill Needs)

| Upstream Skill | Artifact Needed | What You'll Use It For |
|---------------|----------------|----------------------|
| `skill-levels` | The competency taxonomy for the corpus | Assigning tiers and promotion criteria |
| `writing-great-skills` | Authoring quality standards | Judging content quality during triage |
| `skill-security-reviewer` | Security verdicts per skill | The promotion gate |
| `papercut-filer` | The open papercut queue | Prioritizing repairs by real friction |

### Downstream (What This Skill Produces)

| Downstream Skill | Deliverable | What They'll Do With It |
|-----------------|------------|------------------------|
| `cross-agent-skills-packaging` | Vetted, tiered, green-gated skill set | Ships only the curated artifacts |

## Proactive Triggers **(STANDARD)**

- **A promotion candidate lacks a security verdict** → Block before it ships. 🔴
- **Two descriptions begin competing for the same query** → Flag for consolidation. 🟡
- **The ratchet floor would need lowering** → Flag as a deliberate, dated decision only. 🔴
- **One skill accumulates open papercuts** → Surface as the repair priority. 🟠
- **A tier manifest drifts from the health table** → Flag before distribution. 🟡
- **`updated:` dates cluster around a mass edit** → Check whether content actually changed. 🟠

## Anti-Patterns **(STANDARD)**

| ❌ Anti-Pattern | ✅ Do This Instead |
|----------------|-------------------|
| ❌ Promoting because "it looks great" | ✅ Promote only with golden + security + routing evidence recorded |
| ❌ Tuning the description until the training queries pass | ✅ Fix on train, decide on the held-out validation set |
| ❌ Adding a skill that duplicates an existing one | ✅ Consolidate or re-scope; every addition costs every session |
| ❌ Deleting a stale skill with no record | ✅ Retire with reason, dependents, rerouting, date |
| ❌ Lowering the routing floor to make a batch green | ✅ Revert the offending change; the floor is a regression contract |
| ❌ Ignoring the papercut queue because it is not code | ✅ Triage by volume; the queue is the corpus's bug tracker |

## State Log **(QUICK)**

| Turn | Action | Decision | Risk Accepted | Mitigation |
|------|--------|----------|---------------|-----------|
| 1 | Health table run | Triage: 3 repair, 1 promote | None | — |
| 2 | Description revision on train failures | Held for validation | Overfit risk | Validation set decides |
| 3 | Consolidation of near-duplicates | One skill retired with record | Routing shift | Ratchet re-run |

**Anti-Drift Check:** Before each response, verify:
1. Did the last action match the triage plan?
2. Are we still curating the corpus, not rewriting a favorite skill?
3. Has new evidence (a red gate) invalidated the last decision?

## Production Checklist **(STANDARD)**

- [ ] **CR1:** Complete when the health table was run and its numbers recorded
- [ ] **CR2:** Complete when every decision cites a measured signal
- [ ] **CR3:** Complete when promotions hold green golden cases
- [ ] **CR4:** Complete when promotions hold an approved security verdict
- [ ] **CR5:** Complete when description fixes are validated on held-out queries
- [ ] **CR6:** Complete when consolidation edits keep chain symmetry intact
- [ ] **CR7:** Complete when retirement records reason, dependents, and rerouting
- [ ] **CR8:** Complete when tier manifests reflect the decisions
- [ ] **CR9:** Complete when the routing ratchet floor still holds
- [ ] **CR10:** Complete when the final governance run is green
- [ ] **CR11:** Complete when papercut resolutions match landed fixes
- [ ] **CR12:** Complete when the batch's before/after counts are recorded

## What Good Looks Like **(QUICK)**

A curation batch reads like an audit: measured before-state, one decision per failing signal with its evidence, held-out validation for every description change, and a green post-batch gate run. The corpus after curation is smaller or better-scoped — never merely larger.

**Signs of Excellence:**
- Every lifecycle decision is reversible from its record
- The ratchet floor is untouched unless deliberately, datedly raised
- Promotion lists show golden + security + routing evidence per skill

**Signs of Dysfunction:**
- Skills promoted by taste
- A corpus that only ever grows
- Description changes validated on the same queries that motivated them

## Verification Guardrails **(STANDARD)**

### Pre-Change
- [ ] The relevant gate was run and its number recorded
- [ ] The train/validation split exists for any description change

### Post-Change
- [ ] Golden cases, chain symmetry, and the routing ratchet are all green
- [ ] Every decision has a record with evidence

## Deliberate Practice **(STANDARD)**

```mermaid
graph TD
    A[Run the gates] --> B[Triage by signal]
    B --> C[Apply one lifecycle decision]
    C --> D[Re-run the gates]
    D --> E[Compare before/after and record]
    E --> B
```

| Level | Routine | Time | Success Metric |
|-------|---------|------|---------------|
| Novice | Run the health table and fix one repair row | 30 min | Golden back to green |
| Intermediate | One description optimization with held-out validation | 1 hr | Validation pass rate improves |
| Advanced | A full curation batch with consolidation | Half day | Ratchet holds; corpus shrinks or sharpens |
| Expert | Design the tier policy and recall budgets | Monthly | Recall measured stable as the library grows |

## References **(QUICK)**
- **[VERIFIED]** — golden cases pass (`bash scripts/eval-skill.sh skill-curator`) and the corpus gates are green at commit time (2026-12-03).

- `references/additional-resources.md` — Tier policy template, description-eval worksheet, retirement record template
- `scripts/skill-health.py` — corpus SLIs and promotion/demotion suggestions
- `docs/skill-operations.md` — the full operating loop this skill drives
- `docs/skills-landscape-2026-12.md` — the ecosystem research behind the recall and curation rules

## Gotchas **(STANDARD)**
- **Failure mode:** an unhandled edge case ships without a guardrail — the Error Decoder lists the known ones.
- **When the workflow fails or breaks mid-run:** follow Error Recovery, then escalate at the hard boundary.
- **Worst case:** verification is skipped and a broken output is trusted as done.


- **Routing evals are per-model.** A description that triggers on one model may not on another; re-measure on the models you ship for.
- **The ratchet floor is a regression contract, not a target.** Raising it is a deliberate act that shows up in the diff; silently lowering it hides $500–$5,000 of misrouting per missed query cohort.
- **`skill-health --enforce` only fails on red golden cases** — the rest of the table is a report; the curator turns it into work.
- **Ambient description cost is every session's tax.** Curating one description helps every future prompt; an overlong description costs $10–$100 per month in ambient tokens across a team.
- **Consolidation changes routing numbers** — expect the ratchet to move and check it before celebrating.
- **A green library can still be stale** — freshness is a date check; drift shows up in references, golden cases, and papercuts first, and each missed drift is a $50–$500 repair later.
