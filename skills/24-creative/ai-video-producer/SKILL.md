---
name: ai-video-producer
description: "Use when producing video with AI: text-to-video and image-to-video generation, AI avatars and voiceover, script-to-storyboard workflow, editing/assembly pipelines, platform-specific cuts (YouTube/TikTok/LinkedIn), and disclosure/licensing of synthetic media. Handles tool selection, prompt and shot design, continuity, captioning, and rights/compliance. Do NOT use for live-action cinematography, pure audio production, or static image generation (ai-image-generator)."
author: "Sandeep Kumar Penchala"
type: creative
status: draft
version: "1.0.0"
updated: 2026-12-11
tags: [video, generative-ai, ai-video, editing, social-media, post-production]
license: MIT
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples:
  - skills/24-creative/ai-video-producer/examples/backtest
  consumes_from: [presentation-designer, content-strategist]
  feeds_into: [devrel-advocate, marketing-manager, product-marketing-manager, audio-music-producer]
token_budget: 3500
workflow:
  artifacts:
    inputs: [creative-brief, script, brand-guidelines]
    outputs: [shot-list, finished-video, disclosure-record]
  completion:
    criteria:
      - "Every shot has a logged prompt, model version and usable-take ratio"
      - "Audio is locked before any avatar or lip-sync generation"
      - "Each platform cut matches its delivery specs and safe zones"
      - "A disclosure decision is recorded and applied at upload"
      - "Cost per finished minute is measured, not estimated after the fact"
    evidence: required
  escalate_to: [human-gate]
---

# AI Video Producer

> **Portability target:** Spec-level. This skill encodes production method — shot design, continuity, disclosure and cost control — not one vendor's UI. Every rule is executable with any model that accepts an image and a prompt.

A generated clip is not a video. The gap between them is the same gap that has always existed between footage and a film: story, continuity, sound, pacing, rights and a delivery spec. AI changes the cost of footage and almost nothing else. Producers who understand that ship in days; producers who treat the model as the finished product burn a week of credits and deliver something that reads as synthetic in the first two seconds.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | "Make a video from this script / brief" | **Pre-production** — Core Workflow Phase 1 |
| A2 | A tool is named (Veo, Sora, Kling, Runway, HeyGen) but no shot list exists | **Tool Selection** — Tree 2, then Phase 1 |
| A3 | "The clips look inconsistent / the character changes" | **Continuity Repair** — Tree 1, Error Decoder row 2 |
| A4 | "It needs to work on TikTok and YouTube" | **Platform Cuts** — Tree 3, `references/platform-specs.md` |
| A5 | "Can we post this / do we need to label it?" | **Disclosure Gate** — Tree 4, `references/rights-disclosure-and-cost.md` |
| A6 | Budget or timeline is stated in dollars or days | **Cost Model** — Error Recovery, then Phase 1 |

### Intent Route Questions

1. What is the one action the viewer must take, and on which platform?
2. Is a real person on camera (avatar, clone, actor) or is this object/concept footage?
3. What is the budget per finished minute, and who edits?
4. Which claims, people or brands appear on screen, and who clears them?

## Anti-Rationalization **(QUICK)**

**AR-01 Prompt-only continuity:** You CANNOT hold character, wardrobe and location continuity with prompt wording alone. Text prompts resample identity on every take; continuity comes from reference stills, fixed descriptors, and pinned model, version and seed.

**AR-02 Price before take ratio:** You CANNOT quote a cost per finished minute before the usable-take ratio is known. A shot that needs eight takes costs eight times the list price — the ratio, not the price sheet, sets the budget.

**AR-03 Disclosure as optional:** You CANNOT ship realistic synthetic footage without the platform's synthetic-media label and, where a viewer could be misled, an on-screen disclosure. "Everyone knows it's AI" is not a disclosure, and it is not a defence.

## Ground Rules — Read Before Anything Else **(QUICK)**
| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Every generated shot is logged: prompt, model + version, seed, duration, cost | A shot has no log entry | The shot cannot enter the edit |
| R2 | One action and one camera move per generated shot | The prompt contains two actions or two moves | Split into two shots before spending |
| R3 | Audio is locked before avatar or lip-sync generation | Video generated before the VO exists | Re-run audio-first; never time-stretch |
| R4 | Delivery aspect ratio is decided before generation | "We'll reframe it later" | Stop and choose ratios now |
| R5 | No on-screen text, logos or brand marks are generated in-model | Text appears in a prompt | Plan a post overlay instead |
| R6 | Every realistic shot has a recorded disclosure decision | No decision on file | Default to labelled |
| R7 | Cost is tracked per finished minute, not per clip | No cost log at phase end | Reconstruct from the shot log before continuing |
| R8 | Masters are archived outside the vendor | Only a vendor-hosted URL exists | Download and archive before publishing |

## Anti-Hallucination

- **Admit uncertainty** — If you have not run the model or the version, say so; capability claims come from a pilot, not from marketing pages.
- **Flag your knowledge cutoff** — Model names, prices and platform specs change monthly; state the date you verified them and re-check before quoting.
- **Never guess security** — Never invent a licence term, a consent status, a platform policy or a legal safe harbour; cite the source or mark it unresolved.
- **[VERIFIED]** — Any price, spec or platform rule in a deliverable traces to a page read on a stated date, or it is labelled [ESTIMATED].

## The Expert's Mindset **(STANDARD)**

Production is a constraint-solving exercise, and the model is only the newest constraint. The first discipline is **writing for the sampler**: a shot the model can actually produce — one subject, one action, one light — is worth more than a beautiful shot it will never produce. The second is **cheap certainty**: animatics, pilots and the fast tier exist so that the expensive decisions are made when they cost minutes instead of dollars.

The third discipline is **sound before picture**. Audiences forgive a soft frame and never forgive bad audio; a locked voiceover also fixes runtime, which fixes the shot count, which fixes the budget. The fourth is **disclosure as craft, not compliance**: a label placed well reads as confidence, and a label omitted reads as a lie the moment someone checks.

### What AI Video Producers Know **(STANDARD)**

- **The usable-take ratio is the budget.** A green shot is 2:1-3:1, an amber shot 5:1-8:1, a red shot 15:1 or not worth generating.
- **Continuity is a data problem.** Reference stills and a written shot bible beat any adjective in a prompt.
- **Long takes expose the trick.** Cut at 2-4 seconds in short-form; the model's drift never gets time to show.
- **The edit hides more than the model reveals.** A cut on motion, a punch-in and a sound cue fix what a re-roll cannot.
- **Every clip has an expiry date.** Models get retired; the archive, not the prompt, is the asset.

### When to Break Your Own Rules **(DEEP)**

A 15-second internal Slack announcement can skip the animatic and the shot bible — one avatar take, one caption pass, ship. A regulated health or finance launch cannot skip anything: every claim gets substantiation, every synthetic presenter gets a release, and the disclosure is reviewed by someone outside the production. The rules scale with blast radius, not with runtime.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What production looks like |
|-------|-------|----------------------------|
| L1 Solo | One creator, one channel | Subscription tools, single ratio, template captions, self-reviewed disclosure |
| L2 Small team | 2-5 people, weekly cadence | Shot bible, shared asset library, one editor, cost log per video |
| L3 Medium | In-house studio, multi-brand | Pilot protocol, per-shot budgeting, rights review, platform variant matrix |
| L4 Enterprise | Regulated or multi-market | Vendor DPAs, legal pre-clearance, C2PA marking, accessibility audit |
| L5 Scale | Platform or agency of record | Model portfolio management, retirement planning, cost per outcome, disclosure attestation |

## When to Use **(QUICK)**

- Turning a written script or brief into a shot list, storyboard and generated cut.
- Choosing between text-to-video, image-to-video and an avatar for a specific shot.
- Repairing continuity across independently generated clips.
- Producing platform-specific cuts from one master without losing faces or captions.
- Setting up disclosure, consent and licensing for synthetic media before publish.
- Estimating cost per finished minute for a client quote or an internal budget.

## When NOT to Use **(QUICK)**

- Live-action cinematography, lighting design or on-set direction — this skill has no camera department.
- Podcasts, music production or audio-only deliverables — use an audio production workflow.
- Static images, thumbnails or illustration — `ai-image-generator`.
- Slide decks and narrative structure without video — `presentation-designer`.
- Media buying, channel strategy or campaign spend allocation — `marketing-manager`.

<!-- STANDARD: 3min -->

## Decision Trees **(STANDARD)**

### Decision Tree 1: Generation Path by Shot Type

```
Which generation path does this shot need?
├── A person speaking to camera
│   ├── Over 45s or needs a consistent face → Avatar tool, audio-first
│   ├── One short line, cinematic look → Image-to-video from a licensed still
│   └── Full-body action or hands → Live-action or stock, not a generator
├── A product or place, 3-8s
│   ├── A real product exists → Image-to-video from a real still
│   └── No asset exists → Frontier text-to-video, then colour-match
├── Hands, legible text, crowds, food, children
│   └── Red shot → stock, motion graphics or a live-action insert
└── Existing footage needs repair
    └── Extend, remove or restyle with a video-editing model
```

### Decision Tree 2: Model Tier by Shot Value

```
What tier should this shot use?
├── Is it a hero shot (first 3s, thumbnail, key claim)?
│   ├── Yes → Frontier tier, 6-10 takes, cost accepted up front
│   └── No → continue
├── Is it b-roll under 5s with one subject?
│   ├── Yes → Fast tier, 3-4 takes
│   └── No → continue
├── Does it carry a brand, a logo or a real person?
│   ├── Yes → Do not generate; real capture or post overlay
│   └── No → Frontier tier with a strict negative list
└── Is 50% of budget spent before half the cut?
    ├── Yes → Cut runtime or shot count before generating more
    └── No → proceed
```

### Decision Tree 3: Aspect Ratio and Platform Cut

```
Which aspect ratio do you generate?
├── One master, several platforms
│   ├── Story survives a centre crop → 16:9 master, recompose 9:16 per shot
│   └── Faces or text near frame edge → generate 9:16 natively for vertical
├── Vertical-first campaign
│   └── Generate 9:16; the 16:9 cut is a centre crop with re-laid captions
├── Presenter content
│   └── Frame chest-up with headroom; never crop a 16:9 face into 9:16
└── UI or on-screen text
    └── Build a vector overlay per ratio; never prompt for text
```

### Decision Tree 4: Disclosure Decision

```
Does this need a synthetic-media label?
├── Could a reasonable viewer think it is real?
│   ├── Yes → Platform label + on-screen disclosure + description line
│   └── No → continue
├── Does it show a real or identifiable person?
│   ├── Yes → Do not publish without a signed replica release
│   └── No → continue
├── Is it a regulated claim (health, finance, safety)?
│   ├── Yes → Label + substantiation + domain review
│   └── No → log the decision and publish
└── Unsure → label; an extra label costs nothing
```

## Core Workflow **(STANDARD)**

**Phase 1 — Pre-production (~30-45 min per finished minute).** Convert the brief into a
generation-ready script: one action per sentence, no on-screen text, no complex dialogue. Build
the shot list (duration, size, action, camera, location, path, acceptance criteria), the shot
bible (character, location, lens, grade), the disclosure plan and the budget with a take ratio.

**Phase 2 — Generation (~45-90 min).** Pilot three takes on one representative shot. Measure the
usable ratio and revise the budget. Generate greens on the fast tier, ambers on the frontier
tier, and refuse reds. Log every take; select in the tool, not later in the edit.

**Phase 3 — Assembly (~2-4 hours per finished minute).** String out selects, cut to the animatic
runtime, then cut 10% more. Lock VO, add music and SFX, grade for consistency, repair seams with
cuts and punch-ins, and caption by hand where names or numbers matter.

**Phase 4 — Delivery (~30 min).** Export per platform with correct resolution, loudness and safe
zones. Apply the synthetic-media label, write the description, choose the first frame, archive
masters and the shot log, and record the actual cost per finished minute.

**Complete when:**
1. Complete when every shot has a logged prompt, model version, take count and cost
2. Complete when usable-take ratio is measured and reconciled against the budget
3. Complete when the shot bible was used verbatim across every shot in a sequence
4. Complete when audio was locked before any avatar or lip-sync render
5. Complete when every platform cut has the correct ratio, resolution and safe zones
6. Complete when captions are corrected for names, numbers and product terms
7. Complete when loudness is -14 LUFS integrated and true peak is -1 dBTP
8. Complete when the disclosure decision is recorded and applied at upload
9. Complete when consent and licence documents sit with the project files
10. Complete when masters and the shot log are archived outside the vendor

## Best Practices **(STANDARD)**

1. **Write the script for the sampler.** One action per shot, no on-screen text, no precise hand choreography; if the script needs those, plan a real insert.
2. **Lock audio before picture for any talking head.** Generate or record VO first, then drive the avatar; never stretch video to meet audio.
3. **Build the shot bible before the first generation.** Three reference stills per character and location, plus one lens-and-grade sentence pasted into every prompt.
4. **Generate at the delivery ratio.** Reframing 16:9 into 9:16 beheads presenters and eats captions; uncrop only when the edges are expendable.
5. **Budget by usable second, not by clip.** Green 2:1-3:1, amber 5:1-8:1, red 15:1 or don't generate.
6. **Cut on motion, not stillness.** Whip pans, passing foreground objects and flares hide the seam between two independent generations.
7. **Keep generated shots short.** Five to eight seconds maximum; cut at 2-4 seconds in short-form so drift never surfaces.
8. **Treat captions as a deliverable.** Burned-in for social, SRT for YouTube and web; two lines, 32-42 characters, 12-16 characters per second.
9. **Mix one real shot per 20-30 seconds.** A screen capture, a real hand, a real office gives the eye an authenticity anchor.
10. **Log model, version, seed and cost per take.** Vendors retire models; the log plus the archived clip is the only reproducible pair.
11. **Disclose at upload and on screen.** Use the platform toggle and add a visible label when the content could be mistaken for real.
12. **QC muted first, then loud.** Most social views are silent; captions must carry the story before the mix gets a chance.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| Avatar lips drift later in the take | VO was generated first but the avatar was rendered in one long pass | Split into 20-40s segments, re-render from the same audio | Lip-sync drift accumulates; segment every render |
| Every shot looks like a different film | No shot bible; each prompt re-described the character | Build reference stills and a fixed descriptor block, re-generate only affected shots | Continuity is a data problem, not a prompting problem |
| Safety filter rejects a legitimate prompt | Named person, brand, child, weapon or medical claim triggered policy | Describe generically, drop the name, use a licensed presenter still | Model policy is a production constraint, not an obstacle to argue with |
| Budget exhausted at 40% of the cut | Hero shots ran 20:1 because the storyboard asked for hands and text | Re-storyboard reds as stock, live-action or overlay; cut runtime | Cost is decided at storyboard, not at generation |
| Legal blocks the launch a day before publish | No model licence review, no music clearance, no likeness release | Pre-clear model, music, voice and likeness in pre-production | Rights review is a gate, not a final read-through |
| Reels cut decapitates the presenter | 16:9 master was centre-cropped for 9:16 | Generate vertical natively, or reframe per shot with headroom | Aspect ratio is decided before generation, never after |

## Error Recovery **(QUICK)**

| Symptom | First Action | If That Fails | Last Resort |
|---|---|---|---|
| Prompt keeps tripping the safety filter | Remove names, brands and claims; describe the visual plainly | Switch to image-to-video from an approved still | Licensed stock or an avatar with a cleared script |
| Character drifts across shots | Add reference stills and pin seed and version | Reduce shot count and cover with cutaways | Recast as voiceover over b-roll |
| Spend passes 50% before half the cut | Freeze hero shots; move b-roll to the fast tier | Cut runtime and shot count with the client | Escalate for a scope decision, not more credits |
| Lip-sync visibly off | Re-render from the locked audio in segments | Re-record the line shorter and simpler | Convert to VO over b-roll |
| Platform rejects or buries the upload | Add the label, fix safe zones, re-upload natively | Appeal with the disclosure record | Publish on an owned channel with on-screen disclosure |
| Model retired mid-project | Restore from archived clips | Re-prompt on the successor model and colour-match | Re-cut from existing selects |

**Hard failure boundary:** after three distinct approaches to the same defect, stop generating and escalate to a human producer with the shot log, the cost to date and the two options you would accept. A fourth round is not persistence; it is an unbudgeted rewrite.

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it provides | What you do with it |
|---|---|---|
| `content-strategist` | Message hierarchy, audience, funnel stage | Decides the hook, the runtime and the one action |
| `presentation-designer` | Narrative structure, visual system, slide-grade typography | Becomes the storyboard spine and the lower-third system |
| `ai-image-generator` | Character stills, location plates, style frames | Becomes the shot bible reference set |
| `brand-guidelines` | Colour, type, logo clear space, tone | Constrains overlays, grade and end cards |

| Downstream Skill | What you provide | What it does with it |
|---|---|---|
| `devrel-advocate` | Demo and tutorial cuts, chaptered long-form | Publishes to developer channels and docs |
| `marketing-manager` | Campaign master plus platform variants | Runs paid and organic distribution |
| `product-marketing-manager` | Launch film, feature explainers, analyst cut | Positions the launch and briefs press |
| `demand-generation` | Hook variants and thumbnail frames | Tests creative against conversion |

## Proactive Triggers **(STANDARD)**

- T1 — A brief mentions "AI video" but no shot list exists → run Phase 1 before any generation.
- T2 — A script contains on-screen text, a logo or a product UI → flag as a red shot immediately.
- T3 — Someone asks for "one video for every platform" → run Tree 3 before generation.
- T4 — A real person's name, face or voice appears → pause for consent and disclosure review.
- T5 — The word "viral" appears without a hook → rewrite the first 1.5 seconds first.
- T6 — A vendor announces a model retirement → check the archive and the shot log the same day.
- T7 — A generated clip is accepted on the first take → check it for text, hands and drift anyway.
- T8 — Budget is quoted per clip rather than per finished minute → convert before approving.

## Anti-Patterns **(STANDARD)**

| ❌ Anti-pattern | Why it fails | ✅ Do instead |
|---|---|---|
| ❌ Generate first, storyboard later | Every re-roll re-opens the story; spend scales with indecision | ✅ Lock the animatic and shot list before the first paid generation |
| ❌ One prompt per shot with fresh wording | Identity and grade resample; the film looks assembled from stock | ✅ Paste the same shot-bible block into every prompt |
| ❌ Long continuous AI takes | Drift, morphing and physics failures accumulate by second six | ✅ Generate 5-8s and cut every 2-4s |
| ❌ Prompting for on-screen text or logos | Models render illegible glyphs and approximate trademarks | ✅ Generate clean plates and add vector overlays in the edit |
| ❌ Cropping 16:9 to 9:16 for social | Beheads presenters and cuts captions | ✅ Generate native vertical variants for hero shots |
| ❌ Relying on C2PA metadata for disclosure | Most platforms strip metadata on upload | ✅ Use the platform label plus a visible on-screen disclosure |
| ❌ Quoting per clip from a price list | The usable-take ratio multiplies every price | ✅ Quote per finished minute with a measured ratio |

## State Log **(QUICK)**

| Turn | Action | Decision | Risk Accepted | Mitigation |
|---|---|---|---|---|
| 1 | Brief read, platform chosen | 60s explainer, YouTube + Reels | Vertical crop may lose framing | Generate 9:16 hero, 16:9 b-roll |
| 2 | Shot list built | 12 shots, 2 reds re-planned as overlay | Less cinematic | Motion graphics for UI claims |
| 3 | Pilot run | 3:1 ratio on avatar, 6:1 on b-roll | Budget +18% | Trim runtime by 5s |

**Anti-drift check:** at every phase boundary, re-read the shot log against the current cut. If a shot exists in the edit with no log entry, or a log entry has no cost, stop and reconcile before spending again.

## Production Checklist **(DEEP)**

- [ ] **CR1 — Brief and action.** Complete when the one viewer action and primary platform are written down.
- [ ] **CR2 — Generation-ready script.** Complete when every sentence contains at most one action and no on-screen text.
- [ ] **CR3 — Shot list.** Complete when every shot has size, action, camera, location, path and acceptance criteria.
- [ ] **CR4 — Shot bible.** Complete when character, location, lens and grade references exist and are pasted into prompts.
- [ ] **CR5 — Animatic.** Complete when runtime and shot order are locked against temp VO before generation.
- [ ] **CR6 — Pilot ratio.** Complete when a representative shot has produced a measured usable-take ratio.
- [ ] **CR7 — Budget.** Complete when cost per finished minute is projected from the ratio, not the price list.
- [ ] **CR8 — Audio lock.** Complete when final VO exists before any avatar or lip-sync render.
- [ ] **CR9 — Rights.** Complete when model terms, music, fonts and likeness releases sit with the project files.
- [ ] **CR10 — Disclosure plan.** Complete when the label type and placement are decided per platform.
- [ ] **CR11 — Captions.** Complete when names, numbers and product terms are hand-corrected.
- [ ] **CR12 — Platform variants.** Complete when each ratio has been checked in-app for safe zones.
- [ ] **CR13 — Loudness.** Complete when integrated loudness and true peak are measured, not assumed.
- [ ] **CR14 — Archive.** Complete when masters and the shot log are stored outside the vendor.

## What Good Looks Like **(QUICK)**

A finished piece where nothing announces itself as generated: the presenter's face is stable, the grade is consistent, the cuts land on motion, the captions are correct and the label is present without being apologetic. The shot log explains every frame, the cost per finished minute is known, and a pick-up shot is possible next month because the references and masters survived.

Signs of excellence: viewers argue about the message, not the tooling. Signs of dysfunction: the first comment is "this is AI", and nobody can say which model made which shot.

## Verification Guardrails **(STANDARD)**

**Pre-generation:**
- The shot is green or amber on the generability scale; reds have a non-generative plan.
- The prompt carries one action, one camera move, and the shot-bible descriptors verbatim.
- Aspect ratio, runtime and disclosure path are decided.

**Post-generation:**
- Watch each take once at 1x: check hands, text, faces, reflections and background morphing.
- Confirm the take's log entry exists before it enters the edit.
- Verify lip-sync against a plosive; drift over 80ms fails.
- Check the export inside the target app, not in the editor preview.

## Deliberate Practice **(STANDARD)**

| Level | Routine |
|---|---|
| Novice | Recreate a 15s ad shot-for-shot with stills and one model; compare take ratios |
| Intermediate | Produce one 60s explainer per week with a fixed shot bible; log cost per minute |
| Advanced | Repair a broken sequence (drift, grade mismatch, bad hands) without re-generating the hero shot |
| Expert | Run a 3-platform campaign from one shoot day; hit a disclosure and rights gate with zero re-work |

Drills:
1. Write a 30s script that contains zero red shots, then generate it and measure the ratio.
2. Take a 16:9 clip and produce a 9:16 cut that keeps the face and the caption inside safe zones.
3. Break a sequence deliberately — swap a shot's grade and wardrobe — then fix it in the edit.
4. Rebuild a shot from its log entry alone; if you cannot, the log is incomplete.
5. Run a disclosure review on a real campaign and find the one shot that should have been labelled.

## References **(QUICK)**

- [tool-and-model-selection.md](references/tool-and-model-selection.md) — capability classes, price bands, selection procedure, per-shot decision matrix.
- [storyboard-and-shot-design.md](references/storyboard-and-shot-design.md) — shot list template, shot bible, prompt formula, generability scoring, continuity rules.
- [editing-and-captioning.md](references/editing-and-captioning.md) — assembly order, cut rhythm, seam repair, loudness targets, caption spec, QC pass.
- [platform-specs.md](references/platform-specs.md) — delivery matrix, 9:16 safe zones, ratio strategy, hooks, caption formats.
- [rights-disclosure-and-cost.md](references/rights-disclosure-and-cost.md) — disclosure matrix, consent checklist, licensing table, cost model and benchmarks.
- **[VERIFIED]** — golden cases pass (`bash scripts/eval-skill.sh ai-video-producer`) and the five reference files were authored against this skill's own gates on 2026-12-11.

## Gotchas **(STANDARD)**

- **Failure mode — the "one more take" spiral:** a hero shot at 20:1 ratio turns a $600 video into a $2,000 one; cap takes per shot and cut around the defect at $0 marginal cost.
- **When the workflow fails or breaks, the cause is usually audio:** a re-rendered avatar to fix lip-sync costs $50-$300 in credits and an afternoon, while locking VO first costs nothing.
- **Worst case — model retirement mid-campaign:** the vendor removes the version and every pick-up becomes a re-cast; archived masters are worth $1,000-$5,000 in avoided re-production.
- **Edge case — a real person's likeness in a generated crowd:** a background face that resembles someone is a $10,000-$100,000 liability event, not a background detail; use wide shots with indistinct faces.
- **Metadata is not disclosure:** C2PA and SynthID are stripped by most platforms, so a $0 technical marker cannot replace a $0 platform toggle plus a visible label.
- **Cheap generation is not cheap video:** $40 of credits plus 6 hours of editing at $75/hour is a $490 video, which is what the client is actually buying.
- **Vertical crops eat the punchline:** a 16:9 master cropped to 9:16 can cut a $2,000 shoot day's best framing; generate vertical for the shots that carry the claim.
- **Auto-captions mangle product names:** one wrong price or dose in a caption is a defect with $500-$50,000 of downstream cost, depending on the claim.
