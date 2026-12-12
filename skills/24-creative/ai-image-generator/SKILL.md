---
name: ai-image-generator
description: "Use when generating or editing images with AI: prompt design and iteration, style and brand consistency, character/object consistency, inpainting and upscaling, asset preparation for slide/deck/web, and licensing/disclosure of synthetic images. Handles model selection, negative prompting, seeds, and review loops. Do NOT use for hand illustration (medical-illustrator), video (ai-video-producer), or brand strategy itself (brand-guidelines)."
license: MIT
author: "Sandeep Kumar Penchala"
type: creative
status: draft
version: "1.0.0"
updated: 2026-12-11
tags: [image-generation, generative-ai, prompting, brand, editing, workflow]
dependencies:
  tools: []
  packages: []
output:
  type: "text"
token_budget: 3500
chain:
  examples:
  - skills/24-creative/ai-image-generator/examples/backtest
  consumes_from: [brand-guidelines, presentation-designer]
  feeds_into: [medical-illustrator, marketing-manager]
---

# AI Image Generator

> **Portability target:** Spec-level. This skill encodes generation discipline — prompt structure, reference conditioning, selection evidence, rights records — not one vendor's interface. Model names appear as examples; every rule is expressible with any text-to-image or image-editing endpoint.

A generated image is a sample from a distribution, not a rendering of your intent. That one fact explains most failures in this domain: the model is not disobedient, it is under-specified, and it will invent a logo, a finger, or a brand colour it was never given. The work here is to narrow the distribution until the output is both on-brand and reproducible — and then to prove, in writing, how it was made.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | "Make me an image of…" with no placement or brief | **Brief Lock** — Core Workflow Phase 1 |
| A2 | The second, third or fifth image of a set drifts from the first | **Consistency** — Decision Tree 2 |
| A3 | "Remove the person", "extend the canvas", "clean up the edge" | **Editing** — Decision Tree 3 |
| A4 | The image is destined for a deck, site, ad or print | **Asset prep** — Phase 4 + `references/asset-prep-and-formats.md` |
| A5 | "Can we legally use this?" or a regulated-industry context | **Rights** — Decision Tree 4 |
| A6 | Style adjectives ("modern", "premium", "cinematic") produced a brand mismatch | **Brand recipe** — `references/brand-consistency.md` |

### Intent Route Questions

1. Where will this appear — exact placement, aspect ratio, and smallest reproduction?
2. What must be literally true (product shape, logo, palette, anatomy) and who signs off?
3. What is the rights class — internal draft, public marketing, regulated claim?

## Anti-Rationalization **(QUICK)**

**AR-01 Provenance or it did not happen:** You CANNOT ship an image whose model, version, prompt, seed and date you cannot reconstruct. A file with no recipe is not an asset; it is a rumour you will have to defend later.

**AR-02 Adjectives are not a brand:** You CANNOT claim brand consistency from words like "warm" or "premium". Consistency is hex values, Kelvin, lens and grain — measurable tokens that survive a model upgrade and a designer change.

**AR-03 The generator does not own your typography:** You CANNOT accept in-image text you must guarantee — product names, prices, legal lines, slide titles. Models draw glyph-like shapes; layout tools draw type. Set every character you are accountable for outside the image.

## Ground Rules — Read Before Anything Else **(QUICK)**
| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Every asset carries a recipe card: model, version, prompt, negative, seed, steps, guidance, size, date | A delivered file has no recipe | Block delivery; regenerate or reconstruct before use |
| R2 | Brand tokens are numbers: hex palette, Kelvin, focal length, grain, aspect ratio | Prompt contains only aesthetic adjectives | Replace each adjective with a token from the brand file |
| R3 | One variable changes per iteration | Two or more prompt blocks changed between rounds | Discard the round; it cannot attribute the change |
| R4 | Consistency blocks are copy-pasted verbatim, never retyped | Descriptor re-typed or paraphrased between shots | Restore the frozen block from the recipe card |
| R5 | Upscale generatively at most 2x, then resample | Requested 4x from a 1024px source | Stop at 2x, resample to target, inspect at 100% |
| R6 | Rights record written at generation time, not at review time | Model or ToS unknown when someone asks | Mark asset `[UNLICENSED]` and quarantine it |

## Anti-Hallucination

- **Admit uncertainty** — If you cannot identify the model version behind a file, say so and mark the asset as unverifiable rather than guessing a plausible name.
- **Flag your knowledge cutoff** — Model names, credit prices and commercial terms change quarterly; state the date of the terms you are citing and tell the user to re-verify before publishing.
- **Never guess security** — Never assert that a model's outputs are indemnified, copyright-clean, or safe for a regulated claim without the provider's written terms in hand.
- **[VERIFIED]** — Any figure in a rights record (credit cost, licence scope, indemnity cap) must trace to a captured terms page or invoice, tagged at the moment of capture.

## The Expert's Mindset **(QUICK)**

Practitioners who get reliable output treat generation as **sampling with a hypothesis**, not as commissioning. They decide what must be true before they type, they change one thing at a time so the next sample answers a question, and they stop when the image clears the brief rather than when it stops being interesting.

**Selection is the craft.** Anyone can produce twenty images; the skill is the rejection log — which frame failed, on which criterion, and what that implies for the next prompt. A practitioner who cannot say *why* frame 3 lost is not iterating, they are gambling.

### What AI Image Masters Know **(STANDARD)**

- **Token order is weight.** Subject and composition early; finish and texture late. Moving a block changes the image more than rewording it.
- **Seeds reproduce recipes, not images.** Same seed with a changed sampler, step count, resolution or model version gives a different picture. Pin the whole recipe — model, version, sampler, steps, guidance, size — or pin nothing.
- **Negative prompts are a model capability, not a universal lever.** Where they are unsupported, describe the desired absence positively ("empty street at dawn"), because "no cars" summons cars.
- **The cheapest fix is usually local.** Inpainting a hand costs one call; regenerating the frame costs the selection work you already did.
- **Cost per approved asset is the real number.** Twenty samples to ship one image is a 20x multiplier on every published asset.

### When to Break Your Own Rules **(DEEP)**

<!-- DEEP: 10+min -->
Exploration is allowed to be sloppy: when the goal is to discover a direction, drop the recipe card, vary wildly, and accept unreproducible frames as mood material — then rebuild the winner as a proper recipe before it enters production. Regulated work breaks the other way: anatomy, dosages, devices and clinical scenes are never generated, only illustrated by a human and verified against source.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What image practice looks like |
|-------|-------|-------------------------------|
| L1 Solo | One person, ad-hoc assets | Prompt, eyeball, export; recipe kept in a note |
| L2 Small | One brand, recurring sets | Frozen brand recipe; 3-5 approved seeds; one reviewer |
| L3 Medium | Multiple campaigns and placements | Placement matrix; per-set consistency sheets; rights log per asset |
| L4 Enterprise | Brand system, legal review | Approved-model list; indemnity review; C2PA provenance; asset DAM with metadata |
| L5 Scale | Multi-brand, multi-market | Generated-asset registry; automated disclosure; drift audits per model upgrade |

## When to Use **(QUICK)**

- Producing hero, editorial, social or product imagery from a written brief.
- Building a consistent set — a character across scenes, one product across channels, a deck's visual system.
- Repairing a near-miss image: stray object, bad hand, wrong crop, canvas too tight.
- Preparing a generated asset for a slide, web page, ad or print placement.
- Answering the rights and disclosure question for a synthetic image before publication.

## When NOT to Use **(QUICK)**

- Clinical or anatomical illustration where accuracy is a safety claim — `medical-illustrator` (human-verified, source-checked).
- Motion, video or animated sequences — `ai-video-producer`.
- Brand strategy, naming, palette definition or identity design — `brand-guidelines` owns the tokens this skill consumes.
- Deck narrative, slide hierarchy or layout — `presentation-designer` owns the frame this skill fills.
- Photography of a real, specific person or a real product you do not have rights to depict.

<!-- STANDARD: 3min -->

## Decision Trees **(STANDARD)**

### Decision Tree 1: What Must the Output Be True To?

```
What must the output be true to?
├── Only a described scene → text-to-image
│   └── Free prompt; treat it as exploration, not production
├── A specific object, person or product → reference-conditioned
│   ├── Structure matters (pose, edges, layout) → structural control
│   │   └── Pose / depth / edge map derived from a real photo
│   └── Identity matters (face, logo, material) → identity reference
│       └── High reference weight, short prompt, seed fixed
├── An existing image that is 80% right → edit, not regenerate
│   └── Decision Tree 3 chooses inpaint vs outpaint vs retouch
└── A set that must read as one system → build the system first
    └── Palette, light and lens locked before image #1
```

### Decision Tree 2: What Has to Stay Identical?

```
What has to stay identical across the set?
├── Subject identity (character, presenter, product)
│   ├── Build a sheet first: front, 3/4, profile, neutral light
│   ├── Freeze a 40-60 word descriptor block — copy-paste only
│   └── Attach the approved sheet as an identity reference every shot
├── Visual style (colour, light, texture)
│   ├── Convert adjectives to numbers: hex, Kelvin, lens, grain
│   └── Reuse one approved frame as a style reference, not a new prompt
├── Copy-safe layout
│   └── Fix aspect ratio and negative-space rule per placement first
└── All three → it is a system: one recipe, one varied block per shot
```

### Decision Tree 3: Edit, Extend, Regenerate or Upscale?

```
What is wrong with the current image?
├── Local defect (hand, stray object, fake logo) → inpaint
│   ├── Mask 10-20% larger than the defect, include context pixels
│   └── Denoise 0.45-0.70 to repair, 0.75-0.95 to replace
├── Frame is right, canvas too small → outpaint
│   └── Extend in <=25-30% steps so grain and light do not drift
├── Global error (pose, composition, wrong product) → regenerate
│   └── Editing a wrong composition buys artefacts, not time
└── Resolution too low → generative upscale to 2x, then resample
    └── Inspect at 100% for invented detail and fabricated text
```

### Decision Tree 4: Which Model and Which Rights Class?

```
Who sees this, and what happens if the rights are wrong?
├── Internal draft / exploration → fastest model, no indemnity needed
├── Public marketing with brand liability
│   ├── Prefer a model with explicit commercial terms and indemnity
│   └── Capture model, version, date and ToS snapshot per asset
├── Regulated or clinical claim → do not generate
│   └── Route to medical-illustrator with a source pack
└── Rights unclear → treat as unusable
    └── Replace with licensed stock or commissioned work
```

## Core Workflow **(STANDARD)**

**Phase 1 — Brief lock (~10 min).** Answer five questions in writing: placement and aspect ratio; what must be literally true; what must be absent; who signs off; which rights class applies. Deliverable: a one-paragraph brief plus a placement list with target pixel sizes.

**Phase 2 — Recipe and reference setup (~15 min).** Write the prompt in fixed blocks (subject, action, environment, composition, light, lens, style, palette, finish, negative). Freeze brand tokens from the brand file. Build or attach the reference sheet. Choose a seed deliberately. Deliverable: a recipe card that a colleague could rerun without you.

**Phase 3 — Generate and select (~20 min).** Produce 4-8 candidates per direction, not 40. Score each against the brief on three axes — literal truth, brand fit, usable composition. Change one block per round and keep the rejection reason. Deliverable: selected frame(s) plus a rejection log.

**Phase 4 — Edit, export, disclose (~15 min).** Inpaint residual defects, upscale at most 2x, resample to each placement, export the right format and colour space, embed provenance and disclosure, and file the rights record. Deliverable: an asset pack with a manifest.

**Complete when:**
1. Complete when the brief names placement, aspect ratio, literal truths and the approver
2. Complete when the recipe card records model, version, prompt, negative, seed, steps, guidance and size
3. Complete when brand tokens are numeric (hex, Kelvin, lens, grain) rather than adjectives
4. Complete when every consistency block is copy-pasted from one frozen source
5. Complete when each iteration changed exactly one variable, with the change logged
6. Complete when the selected frame clears literal truth, brand fit and composition on one pass
7. Complete when residual defects were inpainted rather than regenerated by default
8. Complete when the upscale path stayed at or below 2x generative and was inspected at 100%
9. Complete when exports match each placement's format, colour space and pixel size
10. Complete when the rights record, provenance tag and disclosure are filed with the asset

## Best Practices **(STANDARD)**

1. **Prompt in blocks, in a fixed order.** Subject and composition early, finish and grain late; reordering blocks changes the image more than rewording them.
2. **Change one variable per iteration.** Two changes in one round produce a picture you cannot attribute and a lesson you cannot reuse.
3. **Write absence positively where negatives are unsupported.** "Empty street at dawn" beats "no cars" on models that ignore negative prompts.
4. **Freeze the brand as numbers.** Hex palette, Kelvin range, focal length, grain amount and aspect ratio convert taste into a specification that survives a model swap.
5. **Build the character sheet before the first scene.** Front, three-quarter and profile at neutral light gives you an identity reference that no prompt alone can reproduce.
6. **Copy-paste the descriptor block; never paraphrase.** A retyped sentence is a new prompt, and the model treats it as one.
7. **Hold the seed only when you need attribution.** Fix it to isolate one change; release it when you are exploring, and record which mode you were in.
8. **Generate at the final aspect ratio.** Cropping a 1:1 into a 16:9 hero throws away resolution and composition you paid for.
9. **Never let the model set type you must guarantee.** Generate the plate without lettering; add product names, prices and legal lines in the layout tool.
10. **Prefer the local edit for the local defect.** Inpaint the hand; do not discard a frame that already passed selection.
11. **Cap generative upscale at 2x, then resample.** Beyond that the model invents micro-detail and fake text that survives review until print.
12. **Track cost per approved asset, not cost per image.** Ten credits per image and one in twenty approvals is a 200-credit asset; budget against that number.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| The same seed produced a different image a week later | Provider silently updated the model or sampler defaults | Pin the version string; archive the recipe and a reference copy of the output | A seed reproduces a full recipe, never an image |
| The character's jacket changes colour between shots | The descriptor block was paraphrased per prompt | Restore the frozen block; attach the approved sheet as identity reference | Consistency is a copy-paste discipline, not memory |
| Hands, labels and signage are garbled | The model was asked to render glyphs it cannot guarantee | Generate without type; set copy in layout; inpaint only the hand | Never delegate typography you are accountable for |
| The upscaled hero looks plastic and has invented detail | 4x generative upscale from a 1024px source | Redo at 2x, resample, inspect at 100%, reshoot if print | Upscalers hallucinate; the 100% view is the review |
| Legal asked for the licence a month after publish | No rights record captured at generation time | Quarantine the asset; reconstruct from provider history or replace it | Provenance is cheapest at the moment of creation |
| The set passes individually but fails as a slide row | Each image was briefed alone, with no shared tokens | Rebuild the set from one recipe, varying only the scene block | A set is a system; consistency is designed, not sampled |

## Error Recovery **(QUICK)**

| Symptom | First Action | If That Fails | Last Resort |
|---|---|---|---|
| Output ignores a required element | Move that element to the first clause; restate it concretely | Add a reference image that shows it | Recommend a different approach (composite or commission) |
| Style drifts across a set | Re-anchor on the approved frame as a style reference | Rebuild from the frozen recipe with the same seed | Regenerate the set; ship fewer, consistent images |
| Edits leave visible seams | Enlarge the mask, include more context, lower denoise | Fall back to a full regenerate of that region | Replace the asset rather than ship a seam |
| Rights or licence unclear mid-project | Stop publication; mark `[UNLICENSED]` | Switch to an indemnified model or licensed stock | Pull the asset and escalate to legal |
| Cost per approved asset exceeds budget | Cut candidate count; tighten the brief | Reduce set size and reuse approved frames | Escalate to the budget owner with the measured number |

**Hard failure boundary:** after three failed approaches on the same direction, stop generating and escalate — to the brand owner for a token decision, to legal for a rights decision, or to a human illustrator when the requirement is accuracy. Further sampling at that point spends credits to avoid a conversation.

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it provides | What you do with it |
|---|---|---|
| `brand-guidelines` | Palette hex values, type rules, logo usage, tone | Convert to numeric prompt tokens and a locked recipe |
| `presentation-designer` | Slide grid, aspect ratio, copy-safe zones | Generate to the exact frame and negative space, not a generic hero |
| `marketing-manager` | Campaign brief, channel matrix, approval path | Set rights class and placement list before Phase 2 |
| `medical-illustrator` | Anatomical source packs and verification standards | Consume only for non-clinical support imagery; route clinical work back |

| Downstream Skill | What you provide | What it does with it |
|---|---|---|
| `medical-illustrator` | Generated reference plates and mood frames | Uses them as non-clinical scaffolding, never as anatomical truth |
| `marketing-manager` | Asset pack with manifest, disclosure and rights record | Publishes per channel with provenance intact |
| `presentation-designer` | Frame-exact images at placement resolution | Places them without crop damage or upscale blur |
| `brand-guidelines` | Drift evidence from generated output | Tightens or extends the token set |

## Proactive Triggers **(QUICK)**

- T1: A request names a style but no placement → ask for the placement before generating.
- T2: A second image in a series is requested → load the recipe card and frozen blocks first.
- T3: "Just one more variation" appears a fourth time → show cost per approved asset.
- T4: The word "premium", "modern" or "cinematic" appears without hex values → route to the brand file.
- T5: An image contains legible type → flag that type must be reset in layout.
- T6: The output is destined for a regulated claim → stop and route to `medical-illustrator`.
- T7: A model vendor announces a version change → re-verify the frozen recipe and archived outputs.
- T8: Someone asks "where did this come from?" → the recipe card and rights record are the answer, or the asset is not ready.

## Anti-Patterns **(STANDARD)**

| Anti-Pattern | Why it fails | Do instead |
|---|---|---|
| Prompt as poetry — one flowing paragraph of adjectives | ❌ No block to change, so no attribution; ✅ write blocks in fixed order and vary one at a time |
| Seed worship — "the seed gives me the same image" | ❌ It only repeats with identical model, sampler, steps, guidance and size; ✅ pin the whole recipe and archive a copy |
| Consistency by memory — retyping the character each time | ❌ Paraphrase moves tokens and the face drifts; ✅ copy-paste a frozen block and attach the sheet |
| In-image typography — trusting the model with the product name | ❌ Glyphs are drawn, not spelled; ✅ generate a clean plate and set type in layout |
| 4x upscale as a rescue | ❌ Invents texture and fake labels that pass small review; ✅ cap at 2x, resample, inspect at 100% |
| Rights deferred to launch week | ❌ Terms and model versions move; ✅ capture the record at generation or mark the asset unlicensed |
| Volume as quality — forty candidates, one usable | ❌ Cost per approved asset explodes; ✅ four to eight briefed candidates per direction |

## State Log **(QUICK)**

| Turn | Action | Decision | Risk Accepted | Mitigation |
|------|--------|----------|---------------|------------|
| 1 | Brief locked | 16:9 hero, 2400px | Copy zone unknown | Confirm grid with `presentation-designer` |
| 2 | Recipe card written | Model vX, seed 41882 | Vendor may update model | Archive output + recipe |
| 3 | 6 candidates generated | Frame 4 selected | Hand defect at right edge | Inpaint in Phase 4 |
| 4 | Exported + disclosed | WebP + PNG, C2PA tag | Print not validated | Flag CMYK conversion as out of scope |

**Anti-drift check:** every five turns, re-read the frozen blocks and confirm no descriptor was retyped, no brand token was paraphrased, and the seed and model version still match the recipe card.

## Production Checklist **(STANDARD)**

- [ ] CR1 Complete when the brief states placement, aspect ratio and approver
- [ ] CR2 Complete when the recipe card carries model, version, prompt, negative, seed, steps, guidance and size
- [ ] CR3 Complete when brand tokens are hex and numeric, sourced from the brand file
- [ ] CR4 Complete when the consistency block is copy-pasted from one frozen source
- [ ] CR5 Complete when the reference sheet exists and is attached to every shot in the set
- [ ] CR6 Complete when each iteration logged exactly one changed variable
- [ ] CR7 Complete when the selected frame passes literal truth, brand fit and composition
- [ ] CR8 Complete when residual defects were inpainted with context, not regenerated
- [ ] CR9 Complete when upscale stayed at or below 2x and was inspected at 100%
- [ ] CR10 Complete when exports match each placement's pixel size and colour space
- [ ] CR11 Complete when no guaranteed text lives inside the generated pixels
- [ ] CR12 Complete when provenance metadata and platform disclosure are embedded
- [ ] CR13 Complete when the rights record cites the terms captured at generation time
- [ ] CR14 Complete when the asset manifest links file, recipe, rights record and approver

## What Good Looks Like **(QUICK)**

A good outcome is boring in the best way: the image clears the brief on the first review, the set looks like one system across every placement, and the recipe card lets a different person regenerate something equivalent without asking a question. Nobody debates whether it "feels premium", because "premium" was already converted into a palette, a lens and a light.

**Signs of excellence:** one variable per round; a rejection log with reasons; type set outside the image; a rights record filed before anyone asks; cost per approved asset tracked and falling. **Signs of dysfunction:** forty candidates and no criteria; a character whose face changes with the scene; a hero that looks sharp until it is printed; a licence question answered from memory.

## Verification Guardrails **(DEEP)**

**Before generating:** confirm the placement and aspect ratio; confirm the brand tokens are numeric and current; confirm the rights class matches the audience; confirm no guaranteed text is expected inside the pixels; confirm the model version is pinned.

**After generating:** open the file at 100% and look for invented text, extra fingers and fake logos; compare the palette against the brand hex values with a picker rather than by eye; check the smallest reproduction size for legibility; verify the exported file's dimensions and colour space against the placement; confirm the recipe card and rights record are filed and linked.

## Deliberate Practice **(STANDARD)**

- **Drill 1:** Take one approved image and write the recipe card from scratch; have a colleague rerun it and compare.
- **Drill 2:** Convert five brand adjectives into numeric tokens; test whether a stranger's output matches the brand file.
- **Drill 3:** Build a three-shot character set using only a frozen block and one sheet; measure face drift.
- **Drill 4:** Repair a defective image three ways — inpaint, outpaint, regenerate — and compare cost and quality.
- **Drill 5:** Take a 4x upscale and find the invented detail at 100%; write the review rule that would have caught it.

| Level | Routine |
|---|---|
| Novice | One prompt per day, one variable changed, recipe written |
| Intermediate | Weekly set with a frozen recipe; rejection log reviewed |
| Advanced | Monthly model comparison at equal recipe; drift audit on archived assets |
| Expert | Teaches the recipe discipline; owns the approval and rights records |

## References **(QUICK)**

- `references/prompt-patterns.md` — block order, negative-prompt behaviour, seed and sampler mechanics, iteration ladder
- `references/brand-consistency.md` — token conversion, character sheets, style references, set-level drift audits
- `references/editing-and-upscaling.md` — mask geometry, denoise bands, outpainting steps, upscale limits
- `references/asset-prep-and-formats.md` — placement matrix, export formats, colour space, metadata embedding
- `references/rights-disclosure-and-cost.md` — licence classes, indemnity, disclosure text, cost-per-approved-asset model
- **[VERIFIED]** — golden cases pass (`bash scripts/eval-skill.sh ai-image-generator`) and template lint is clean at authoring time (2026-12-11).

## Gotchas **(STANDARD)**

- **Failure mode:** a model version bump silently invalidates every frozen seed. [ESTIMATED] Re-deriving a 12-image set costs roughly $1,200 in review and rework time plus $500 cost in credits.
- **When the workflow fails or breaks mid-set:** do not patch the remaining images individually — re-anchor on the approved frame as a style reference, then regenerate the set from the frozen recipe.
- **Worst case:** an unlicensed hero ships, gets noticed, and forces a recall — [ESTIMATED] $15,000 in legal review and $8,000 in pulled inventory, against a $500 cost of capturing the terms up front.
- **Edge case:** generated text looks correct at 1200px and turns to nonsense in print — always inspect at 100% and treat any in-image type as a defect.
- **Descriptor drift is invisible until side-by-side.** [ESTIMATED] A retyped character block adds $2,500 of designer time per campaign in retouching.
- **Negative prompts are not portable.** [ESTIMATED] A prompt tuned on one model and moved to another re-bills $1,800 in regeneration cost.
- **Volume feels productive and is not.** [ESTIMATED] Forty candidates per asset at $0.04 each is $1.60 cost, but the $4,000 of review time is the real line item.
