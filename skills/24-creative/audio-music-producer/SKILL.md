---
name: audio-music-producer
description: "Use when producing audio with AI: voiceover and TTS selection, voice cloning consent and safety, music generation and editing, sound design, podcast/video audio post, loudness standards, and licensing/disclosure of synthetic audio. Handles script-to-voice direction and quality review. Do NOT use for video editing (ai-video-producer), live sound engineering, or music composition theory alone."
author: "Sandeep Kumar Penchala"
type: creative
status: draft
version: "1.0.0"
updated: 2026-12-11
tags: [audio, music, text-to-speech, voice, generative-audio, sound-design]
license: MIT
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples:
  - skills/24-creative/audio-music-producer/examples/backtest
  consumes_from: [ai-video-producer, content-strategist]
  feeds_into: [presentation-designer, devrel-advocate]
token_budget: 3500
workflow:
  artifacts:
    inputs: [script, creative-brief, rights-context]
    outputs: [voice-track, music-and-sfx-bed, mixed-master, disclosure-record]
  completion:
    criteria:
      - "Every voice, music and SFX asset has a documented rights basis"
      - "Integrated loudness and true peak are measured on the final master"
      - "The master passes a three-device listen test before delivery"
      - "Every proper noun, acronym and number is checked against a pronunciation lexicon"
      - "Synthetic audio is disclosed wherever policy or regulation requires it"
    evidence: required
  escalate_to: [human-gate]
---

# Audio & Music Producer

> **Portability target:** Spec-level. This skill encodes production method — voice direction, consent discipline, loudness targets and rights bookkeeping — not one vendor's UI. Every rule is executable with a microphone, a text editor and any generation model.

Listeners forgive a soft frame; they do not forgive a voice that sounds wrong. Audio carries the credibility of a piece. A mispronounced product name, a loudness jump that forces the listener to reach for the volume, or a synthetic voice that lands in the uncanny valley will undo a good script in seconds. Generation models now produce plausible speech and music in minutes. The producer's job is everything around that: choosing and directing the right voice, proving the right to use it, and delivering a master that holds up on a phone speaker, in a car, and on a conference line.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | A script needs narration, voiceover or TTS, and no voice is chosen | **Voice Path** — Decision Tree 1, then Phase 2 |
| A2 | "Clone my voice", "use the founder's voice", "match this clip" | **Consent Gate** — Tree 1, `references/voice-clone-safety.md` |
| A3 | Need background music, a loop, a jingle or stems | **Music Source** — Tree 2, `references/music-and-sound-design.md` |
| A4 | "It sounds flat / noisy / quiet", or a platform rejected the file | **Post & Loudness** — Tree 3, `references/audio-post-and-loudness.md` |
| A5 | "Is this legal?", "do I have to disclose it?", "what will it cost?" | **Rights & Cost** — Tree 4, `references/rights-disclosure-and-cost.md` |

### Intent Route Questions

1. What is the exact delivery target and its loudness spec — podcast, YouTube, broadcast ad, e-learning module, in-app?
2. Whose voice is it: yours, a licensed performer, a catalog TTS voice, or a clone — and what was signed?
3. What is the budget ceiling per finished minute, and how many regeneration passes will that fund?

## Anti-Rationalization **(QUICK)**

**AR-01 Consent before cloning:** You CANNOT clone, synthesize or "approximate" an identifiable person's voice without written, specific, revocable consent. A lookalike voice model is a likeness claim with extra steps; the absence of a lawsuit is not consent.

**AR-02 Loudness is measured, not heard:** You CANNOT call a master ready because it sounds fine in your editor. Integrated LUFS and true peak are numbers read from a meter on the final file; every platform normalizes, and a hot master gets turned down while a quiet one gets buried.

**AR-03 A synthetic tell is a defect:** You CANNOT ship a voice track you have not listened to end-to-end at 1× speed, on a phone speaker. Mispronounced names, misplaced breaths and flat emphasis are the three things a listener notices first, and none of them show up in a waveform.

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Every asset carries a rights basis before it enters the edit | Asset has no license, consent or public-domain field | Block delivery; tag `[UNVERIFIED-RIGHTS]` |
| R2 | Target loudness and true-peak ceiling are declared before mixing | Brief has no delivery spec | Stop and obtain the spec; never guess a platform's number |
| R3 | Pronunciation lexicon is built before the full render | A proper noun, acronym, unit or number is not in the lexicon | Render a 30-second pronunciation pass first |
| R4 | Consent is written, purpose-limited, term-limited and revocable | A clone request rests on a verbal or implied OK | Refuse; issue the consent form in `references/voice-clone-safety.md` |
| R5 | Synthetic audio is disclosed wherever policy or law requires | Upload target has an AI-content policy, or the piece is a deepfake | Add the platform label and a plain-language description line |
| R6 | Script is version-locked before generation | Script text changes after the first full render | Freeze a hash; regenerate only from the locked version |
| R7 | Delivery includes master, stems, measurement report and asset register | Only one mixed file is offered | Return the package as incomplete |

## Anti-Hallucination

- **Admit uncertainty** — If you cannot identify a track's license or a voice's provenance, say so and hold the asset out of the master.
- **Flag your knowledge cutoff** — Platform loudness targets, model pricing and AI-labeling rules change; state the date of the spec you are applying and re-check it before delivery.
- **Never guess security** — Never invent an indemnity clause, a consent scope or a rights holder. Route legal questions to a qualified human.
- **[VERIFIED]** — Every specification, price and platform rule cited in a deliverable must trace to a reference file or a fresh check; tag the rest `[UNVERIFIED]`.

## The Expert's Mindset **(QUICK)**

Audio producers think in three timelines at once: the sentence, the scene and the asset's lifetime. At the sentence level, every line has a shape — a rise, a landing, a breath — and a synthetic read that ignores the shape is immediately detectable. At the scene level, dialogue, music and effects compete for the same limited spectrum, and the mix is a negotiation over who owns each frequency band. At the asset level, a voice or a track is a legal object with a license attached, and that license outlives the campaign.

**What separates a producer from a prompt operator is the reference standard.** A prompt operator judges output by "does it sound good?" A producer judges it against a named benchmark: a human read of the same script, a commercial track in the same genre, a broadcast master at the target loudness. The comparison converts taste into a measurable gap.

**The cheapest fix is upstream.** A script written for the ear — short clauses, one idea per sentence, numbers spelled for pronunciation — costs nothing and removes half the defects that would otherwise be fixed with editing. The second-cheapest fix is the pronunciation pass. The most expensive fix is discovering a rights problem after publication.

### What Audio Masters Know **(STANDARD)**

- **Intelligibility beats fidelity:** a 128 kbps mono file that is easy to follow beats a 24-bit master that is not; listeners trade quality for comprehension without noticing.
- **The phone speaker is the real reference monitor:** most audiences hear the piece on a 12 mm driver with no low end; if the mix only works on headphones, it does not work.
- **Loudness normalization is a fact, not a preference:** every major platform turns loud material down; mastering hot only costs you dynamic range and buys nothing.
- **A voice is a brand asset with a contract:** the same voice across 100 assets is worth more than a better voice used once, and worth less than zero if the license lapses.
- **Silence is a tool:** the pause before a claim and the half-second after a punchline do more work than any EQ move.

### When to Break Your Own Rules **(DEEP)**

<!-- DEEP: 10+min -->
Deliberate rule-breaks have names attached. A lo-fi, telephone-band voice can beat a clean studio read for a gritty documentary — but only after the clean version is cut and compared, never as a default. A master can exceed the platform loudness target for a theatrical trailer that will never stream. A voice clone can proceed before full paperwork only in a same-day newsroom context, and then only with the subject on record approving the final cut. Outside those named contexts, the rules hold: the exception is a decision, not a habit.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What audio production looks like |
|-------|-------|----------------------------------|
| L1 Solo | One creator, one show or channel | A fixed TTS voice, one loudness preset, a spreadsheet of licenses |
| L2 Small | 2-5 people, weekly cadence | Template script format, shared pronunciation lexicon, one music subscription, peer listen pass |
| L3 Medium | A team, multiple shows, brand clients | Asset register with expiry dates, per-format loudness presets, rotating voice roster, QA checklist |
| L4 Enterprise | Regulated or agency work | Consent management, union/performers' agreements, disclosure workflow, indemnified music tiers |
| L5 Scale | Syndicated network or platform | Automated loudness QC in the pipeline, voice-model versioning, rights audits, incident playbook |

## When to Use **(QUICK)**

- A script needs a voice and the choice between human, catalog TTS and a clone is unresolved.
- Someone asks to clone or imitate a voice, including a founder's, a customer's or a celebrity's.
- Background music, a loop, a jingle or stems must be sourced, generated and cleared.
- A podcast or video cut needs cleanup, noise reduction, ducking and loudness normalization.
- A platform, client or regulator asks how the audio was made and whether it is disclosed.
- Cost per finished minute must be estimated or brought down without losing intelligibility.

## When NOT to Use **(QUICK)**

- Cutting picture, captions or platform-specific video versions — `ai-video-producer` owns that timeline; this skill hands it a finished audio master.
- Live sound reinforcement, monitor mixing, venue acoustics or front-of-house work — that is live engineering, not production.
- Composition theory, harmony, counterpoint or orchestration as an end in itself — this skill sources and edits music, it does not teach writing it.
- Pure mastering of an already-finished human-recorded album — use a mastering engineer; this skill's loudness discipline is a subset.
- Voice acting coaching or performance training for a human performer — that is a craft discipline, not a generation workflow.

<!-- STANDARD: 3min -->

## Decision Trees **(STANDARD)**

### Decision Tree 1: Voice Path

```
Who is speaking, and what rights exist?
├── The speaker is identifiable and has signed consent
│   ├── High volume, low budget, tolerant of slight flatness → catalog TTS
│   │   └── Add a custom lexicon; pick one voice and never rotate it casually
│   ├── Emotional performance, one-off, brand-critical → human VO session
│   │   └── $250-$600 per session; get the release signed before the session
│   └── Same voice across 100+ assets → licensed voice clone
│       └── Consent + model version + retention terms on file
├── The speaker is a third party with no signed release
│   └── STOP: no clone, no "soundalike", no prompt describing their voice
└── The speaker is fictional
    ├── Recurring character → original synthetic voice, tagged synthetic
    └── One line → catalog TTS, no model training
```

### Decision Tree 2: Music and Sound Source

```
What does the edit actually need?
├── A bed under speech → loopable, midrange-light track
│   ├── Subscription library (cleared) → fastest, keep the license PDF
│   └── Generated → confirm the commercial tier and stem availability
├── A brand hook or sonic logo → human composer or generated + heavy edit
│   └── Own it outright; a licensed hook that lapses is a brand risk
├── A specific effect (door, whoosh, UI click)
│   ├── Exists in a library → use the library; it is cheaper than generating
│   └── Must be unique → generate, then layer noise sweep + tonal body
└── Ambience or room tone
    ├── Record 60 seconds of the actual room → best match
    └── Library loop → crossfade 2-3 s at every seam, never a hard cut
```

### Decision Tree 3: Loudness and Delivery Target

```
Where will this be heard?
├── Podcast (Apple, Spotify, most hosts)
│   └── −16 LUFS stereo / −19 mono, TP ≤ −1 dBTP
├── YouTube or social video
│   └── −14 LUFS integrated, TP ≤ −1 dBTP
├── Broadcast ad
│   ├── US → −24 LKFS per ATSC A/85
│   └── EU → −23 LUFS per EBU R128
├── E-learning, in-app, IVR → −16 to −18 LUFS, dialogue-first, low LRA
└── Cinema or festival → preserve dynamics, anchor dialogue, no loudness limiting
```

### Decision Tree 4: Disclosure and Release Gate

```
Is any voice in the piece synthetic or cloned?
├── Cloned from a real person → written consent + platform AI label +
│   plain-language description line + asset-register entry
├── Catalog TTS → apply the platform label if its policy requires one;
│   never present it as a human performer
└── Human performer only → signed release; music and SFX licenses filed
    └── Still log the chain: script → session → master → delivery
```

## Core Workflow **(STANDARD)**

**Phase 1 — Brief, spec and rights (~20 min).** Write down the delivery target, target LUFS, true-peak ceiling, runtime, voice path and budget per finished minute. Open the asset register and create a row for every voice, track and effect you expect to use, with its license or consent status.

**Phase 2 — Script, lexicon and voice (~60 min).** Rewrite for the ear: one idea per sentence, numbers and units spelled the way they are spoken, acronyms expanded on first use. Build the pronunciation lexicon, then render a 30-second pass. Listen at 1× on a phone speaker, fix direction notes (pace, emphasis, pauses), then render the full take. Log the model, version and voice ID.

**Phase 3 — Music, SFX and edit (~90 min).** Choose the music source via Tree 2 and confirm the license tier covers the intended use. Cut the voice first, then build the bed around it: duck music 6-12 dB under speech with a 200-300 ms release, place effects on frame-accurate edit points, and fill every gap with room tone. Crossfade ambience loops at 2-3 seconds.

**Phase 4 — Mix, master and verify (~45 min).** High-pass the voice around 80-100 Hz, compress gently (2:1-3:1, 3-6 dB gain reduction), de-ess if needed. Measure integrated LUFS and true peak on the final file, adjust gain to target, then limit to the ceiling. Run the three-device listen test, complete the disclosure record, and package master, stems, measurement report and register.

**Complete when:**
1. Complete when the delivery spec names target LUFS, true peak and sample rate.
2. Complete when every asset row has a rights basis and an expiry or term.
3. Complete when the pronunciation lexicon covers every proper noun, acronym and unit in the script.
4. Complete when the voice track has been heard end-to-end at 1× on a phone speaker.
5. Complete when music is ducked under speech and no seam is audible at an ambience loop.
6. Complete when integrated LUFS and true peak are measured on the delivered file, not the session.
7. Complete when the master passes phone speaker, earbud and laptop listen tests.
8. Complete when the disclosure record states whether any voice is synthetic and why.
9. Complete when cost per finished minute is computed from actual renders, licenses and hours.
10. Complete when the package contains master, stems, measurement report and asset register.

## Best Practices **(STANDARD)**

1. **Lock the script before the first full render.** Every post-render edit multiplies cost: a changed sentence usually means a changed paragraph because prosody is context-dependent.
2. **Build the pronunciation lexicon first, not last.** One shared file of names, acronyms and units removes the single most common re-render cause across every project.
3. **Pick one voice per brand and version it.** Rotating voices to chase quality resets listener recognition; a versioned voice with a documented change is a decision, not drift.
4. **Write for breath.** Sentences longer than about 25 words force unnatural breath placement in TTS and awkward pickups in human sessions.
5. **Direct in beats, not adjectives.** "Slower on the second clause, drop pitch on 'free'" works; "make it warmer" does not survive a render.
6. **Cut voice before music.** A bed written against an unfinished voice forces the voice to be re-cut; the voice is the spine.
7. **Duck, don't lower.** Sidechained ducking preserves the music's energy between phrases; a flat level cut makes the bed disappear.
8. **Measure loudness on the delivered file.** Export settings, codecs and platform transcodes can move true peak by 0.5-1 dB.
9. **Keep stems for every delivery.** Stems are the only cheap path to a re-cut, a new language version or a platform variant six months later.
10. **Log the model and the version with the asset.** A voice or track that cannot be reproduced cannot be repaired, re-licensed or defended.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| A product name is mispronounced in the final master | No pronunciation lexicon; TTS guessed from spelling | Add a phonetic override and re-render only the affected lines | Proper nouns are the highest-risk tokens in any script |
| Listener says the podcast is "quiet" in a car | Master delivered at −20 LUFS to a −16 target | Measure integrated LUFS, gain to target, re-limit to −1 dBTP | Loudness is a spec, and cars are the harshest test room |
| Voice sounds robotic on long sentences | Script written for reading, not speaking; no breath points | Split sentences, add punctuation-driven pauses, re-render | Prosody is written into the script, not added afterward |
| Music swells over the punchline | Bed level set by ear in one section | Sidechain duck 6-12 dB with slow release across the whole piece | The mix must be checked at every section, not the first minute |
| Platform flags the upload as synthetic | No disclosure recorded and no label applied | Apply the platform AI label and add a description line | Disclosure is a delivery step, not an afterthought |

## Error Recovery **(QUICK)**

| Symptom | First Action | If That Fails | Last Resort |
|---|---|---|---|
| Voice render is unusable and the deadline is today | Switch to a different voice in the same model family | Fall back to a human pickup session | Deliver a scratch read, label it, and schedule the fix |
| Loudness cannot hit target without pumping | Rebalance the mix; reduce compression on the bus | Re-mix from stems with a limiter only at the end | Deliver at target with reduced dynamics and document the trade |
| A license turns out to be narrower than assumed | Pull the asset and substitute a cleared alternative | Re-license at the correct tier | Re-cut the section with original or public-domain audio |
| Clone consent is incomplete on delivery day | Hold the piece; do not publish | Escalate to whoever owns the relationship | Replace the cloned voice with a catalog voice |
| Client rejects the voice after full production | Get specific notes; compare against a reference read | Re-render with a second voice and A/B | Refund the voice line and re-scope |

**Hard failure boundary:** after three distinct approaches to the same defect, stop and escalate to a human owner. Do not keep re-rendering the same script with the same model and hope for a different result; that is a spend loop, not a fix.

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it provides | What you do with it |
|---|---|---|
| `ai-video-producer` | Locked picture, shot timings, platform cut list | Build the audio to picture; return a master per cut with matching loudness |
| `content-strategist` | Script, audience, channel plan, tone | Convert the script to spoken form and set the voice and pace to the audience |
| `presentation-designer` | Slide deck and speaker notes | Produce narration and a bed that do not fight the room's PA system |
| `product-marketing-manager` | Positioning, claims, legal constraints | Keep the read compliant and the emphasis on approved claims |
| `ux-writer` | Microcopy and prompt wording | Voice the prompts consistently and keep IVR pacing intelligible |

| Downstream Skill | What you provide | What it does with it |
|---|---|---|
| `presentation-designer` | Narration track, music bed, loudness report | Times slides to the voice and checks playback in the venue |
| `devrel-advocate` | Episode masters, clips, transcripts, disclosure record | Publishes across podcast and video channels with correct labels |
| `ai-video-producer` | Stems and a mixed master per platform | Muxes audio into picture and applies platform loudness |
| `localization-engineer` | Script, lexicon and voice spec | Re-records or re-synthesizes in other languages without re-cutting |
| `accessibility-auditor` | Transcript and audio-description source | Validates captions and described audio against the master |

## Proactive Triggers **(STANDARD)**

- **T1:** A script contains a product name, acronym or number not in a lexicon → build the pronunciation pass before any full render.
- **T2:** Someone says "clone" or "match this voice" → run the consent gate before discussing tools.
- **T3:** A deliverable targets two platforms → declare two loudness specs; do not master once and hope.
- **T4:** A track has no license file → treat it as unusable until the file exists.
- **T5:** A voice render exceeds three takes → the script or the voice choice is wrong, not the seed.
- **T6:** A piece is longer than 10 minutes → budget chapter markers, music variation and a listen-break check.
- **T7:** A client asks for "broadcast quality" → ask for the actual spec sheet; the phrase has no measurable meaning.
- **T8:** Output will be published where AI labels exist → add the disclosure step to the delivery checklist now, not at upload.

## Anti-Patterns **(STANDARD)**

| ❌ Anti-Pattern | Why it fails | ✅ Do Instead |
|---|---|---|
| ❌ Cloning a voice "just for a mockup" | A mockup leaks, and the model persists after the project | ✅ Use a catalog voice for mockups; clone only with signed consent |
| ❌ Mastering by ear and shipping | Platform normalization makes the guess invisible until a listener complains | ✅ Measure LUFS and true peak on the delivered file |
| ❌ One render, no listen-through | Synthetic tells cluster in the middle of long takes | ✅ Listen at 1× on a phone speaker before approving |
| ❌ Music chosen after the voice is cut | The bed fights the prosody and the voice gets re-cut | ✅ Cut voice, then score the bed to the voice |
| ❌ Loudness pushed hot "to sound professional" | Normalization turns it down and the limiter has already flattened it | ✅ Master to the platform target with headroom for codecs |
| ❌ A single mixed file as the deliverable | Any future cut, language or platform variant costs a full remix | ✅ Deliver master plus stems plus register |

## State Log **(QUICK)**

| Turn | Action | Decision | Risk Accepted | Mitigation |
|------|--------|----------|---------------|------------|
| 1 | Declared delivery spec | Target −16 LUFS, TP −1 dBTP, 48 kHz | None | Spec recorded in the brief |
| 2 | Chose voice path | Catalog TTS + custom lexicon | Slight flatness on emotional lines | Human pickup budget reserved |
| 3 | Approved master | Measured −16.2 LUFS, −1.4 dBTP | Codec overshoot | Re-measured after transcode |

**Anti-drift check:** every 15 minutes of editing, re-read the delivery spec and the rights register. If either has drifted from the brief, stop and reconcile before continuing.

## Production Checklist **(STANDARD)**

- [ ] **CR1 Delivery spec:** target LUFS, true peak, sample rate and channel count are written down — Complete when they appear in the brief and the master matches.
- [ ] **CR2 Rights register:** every voice, track and effect has a license, consent or public-domain note — Complete when no row is blank.
- [ ] **CR3 Consent scope:** clone consent is written, purpose-limited, term-limited and revocable — Complete when the signed form is on file.
- [ ] **CR4 Pronunciation lexicon:** every proper noun, acronym and unit is listed with a phonetic form — Complete when the lexicon is reviewed by someone who knows the product.
- [ ] **CR5 Script lock:** the script has a version hash before the full render — Complete when the hash is recorded next to the voice asset.
- [ ] **CR6 Voice direction:** pace, emphasis and pause notes exist per section — Complete when the render matches the notes on a second listen.
- [ ] **CR7 Listen-through:** the full track was heard at 1× on a phone speaker — Complete when the reviewer signs off line by line.
- [ ] **CR8 Music license:** the tier covers the intended channel, term and territory — Complete when the license PDF is filed.
- [ ] **CR9 Ducking:** music sits 6-12 dB under speech with a slow release — Complete when no word is masked anywhere in the piece.
- [ ] **CR10 Room tone and seams:** every gap is filled and every loop crossfaded — Complete when no seam is audible on headphones.
- [ ] **CR11 Loudness measurement:** integrated LUFS and true peak read from the final file — Complete when the numbers are in the report.
- [ ] **CR12 Three-device test:** phone speaker, earbuds and laptop — Complete when all three pass intelligibility.
- [ ] **CR13 Disclosure record:** synthetic status and label decision documented — Complete when the record is attached to the delivery.
- [ ] **CR14 Cost per finished minute:** computed from renders, licenses and hours — Complete when the number is within the agreed budget.

## What Good Looks Like **(QUICK)**

A finished piece where the voice sounds like a person with a point of view, every name is pronounced the way the company pronounces it, the music supports rather than competes, and the master lands at the target loudness without pumping. The delivery package lets someone else re-cut, re-license or re-version the piece without calling you: stems, a measurement report, a lexicon and a register with dates.

**Signs of excellence:** a listener cannot tell where the edit points are; a colleague can name the voice as "ours" after two episodes; the platform accepts the file with no loudness warning. **Signs of dysfunction:** re-renders outnumber listens, licenses are discovered after publication, and every platform cut is a fresh mix.

## Verification Guardrails **(STANDARD)**

**Pre-generation:**
- Confirm the voice path and the rights basis before a single character is rendered.
- Confirm the delivery spec exists and names a loudness target.
- Confirm the lexicon covers the script's risky tokens.

**Post-generation:**
- Measure integrated LUFS and true peak on the exported file, not the session.
- Diff the render against the script: no dropped sentences, no duplicated lines.
- Run a blind A/B against a human reference read for the same script.
- Verify the disclosure record exists and matches what will be published.

## Deliberate Practice **(STANDARD)**

| Drill | What to do | Success signal |
|-------|-----------|----------------|
| 1 | Take a 90-second script and cut it to 60 without losing meaning | Every sentence still lands on one breath |
| 2 | Build a 20-entry pronunciation lexicon for one product line | A colleague pronounces all 20 correctly from the file alone |
| 3 | Master the same clip to three targets: −16, −14, −24 LUFS | All three measure within 0.5 LU of target |
| 4 | A/B a TTS read against a human read blind | You can name the specific tells, not just a preference |
| 5 | Re-cut a finished piece from stems only, no re-render | The new cut is indistinguishable in level and tone |

## References **(QUICK)**

- [voice-selection-and-direction.md](references/voice-selection-and-direction.md) — voice audition matrix, direction vocabulary, pronunciation workflow
- [voice-clone-safety.md](references/voice-clone-safety.md) — consent form fields, verification protocol, prohibited uses, takedown path
- [music-and-sound-design.md](references/music-and-sound-design.md) — prompt structure, stems, layering, ducking and ambience technique
- [audio-post-and-loudness.md](references/audio-post-and-loudness.md) — loudness targets by platform, measurement method, master chain
- [rights-disclosure-and-cost.md](references/rights-disclosure-and-cost.md) — license tiers, disclosure rules, cost-per-minute model

- **[VERIFIED]** — loudness targets in `references/audio-post-and-loudness.md` follow ITU-R BS.1770-4 measurement and the published platform figures as of 2026-12.
- **[VERIFIED]** — golden cases pass (`bash scripts/eval-skill.sh audio-music-producer`) at commit time.

## Gotchas **(STANDARD)**

- **Failure mode — the "temporary" clone:** a voice model built for a mockup survives the project and becomes a standing likeness risk. Cost signal: a takedown or re-negotiation runs $5,000-$50,000 in legal and rework.
- **When the workflow fails or breaks mid-run:** stop rendering, re-read the delivery spec and the consent scope, and fix the upstream defect before spending another render budget. Cost signal: unplanned re-renders add $500-$2,000 per project.
- **Worst case — rights discovered late:** a track or voice turns out to be unlicensed after publication, forcing a re-cut of a whole series. Cost signal: $3,000-$15,000 per affected episode plus reputational damage.
- **Edge case — the same word, two pronunciations:** a brand name is pronounced one way by the founder and another by the product team. Cost signal: a pronunciation re-cut is $500-$1,500 and a lost launch window is worse.
- **Over-denoising is a one-way door:** spectral repair that removes too much cannot be undone from a bounced file. Cost signal: re-recording the source costs $800-$2,500.
- **Hot masters lose twice:** the limiter flattens the dynamics and the platform turns the level down anyway. Cost signal: a rejected broadcast master re-delivery is $1,000-$3,000.
- **Stems are cheap until they are missing:** a platform variant six months later costs a full remix without them. Cost signal: $1,200-$4,000 per unplanned variant.
- **Disclosure added at upload is disclosure forgotten:** the description line, label and register entry must ship with the file. Cost signal: a platform takedown and appeal costs $500-$2,500 in time.
