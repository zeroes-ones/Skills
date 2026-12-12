# Music and Sound Design

Music in produced audio has one job: carry the listener through the piece without competing with the voice. Everything else — genre, instrumentation, cool factor — is subordinate to that.

## Choosing the source

| Source | Best for | Watch out for |
|---|---|---|
| Subscription library | Fast turnaround, predictable licensing | Tracks everyone else uses; check exclusivity terms |
| Generated music | Unique beds, quick variations, stem control | Tier restrictions; reproducibility across versions |
| Human composer | Brand hooks, sonic logos, emotional precision | Cost and timeline; get full ownership in writing |
| Public domain / CC0 | Budget projects, archival texture | Provenance checks; "free" does not mean cleared |

## Prompt structure for generated music

A usable prompt has six parts, in this order:

```
genre + era → instrumentation → tempo (BPM) → mood → structure → mix intent
```

Example: "understated corporate ambient, 2010s, felt piano and soft synth pad, 92 BPM, calm and optimistic, intro / bed / lift at 0:40 / resolve, no drums, leave 200 Hz-2 kHz clear for speech."

Add negatives explicitly: no vocals, no heavy kick, no risers, no sudden dynamic jumps. A generated track that sounds great solo is often unusable under a voice because it owns the midrange.

## Stems and editability

Prefer any source that gives you stems: drums, bass, harmony, melody, vocals. Stems let you:

- remove the element that masks speech (usually a pad or a busy arpeggio),
- extend a 30-second cue to 45 seconds without a musical seam,
- create a 6-second social cut from the same material,
- duck only the harmonic layer instead of the whole track.

If a tool cannot export stems, treat it as a sketch tool, not a production source.

## Editing to picture and to voice

- Place the first musical downbeat on the first frame of the section, not on the first word.
- Give the voice 0.3-0.5 seconds of air before the bed enters.
- Cut music on a beat or a phrase boundary; never mid-note unless the cut is intentional.
- Resolve the final cue; an unresolved ending reads as a mistake.
- When the piece changes energy, change the music at the same moment, not two seconds later.

## SFX layering

Most believable effects are two or three layers:

| Layer | Role | Example |
|---|---|---|
| Body | The weight of the event | Low thump for a door close |
| Texture | The material | Wood creak, metal latch |
| Tail | The space | Short room reverb, 200-400 ms |

Rules:
1. Match the room. An effect recorded in a large hall will not sit in a small office scene.
2. Vary repeated effects; identical copies are the fastest way to sound synthetic.
3. Keep effects 6-10 dB below dialogue unless the effect is the point.
4. Use a high-pass on effects that overlap speech to protect intelligibility.

## Ambience and room tone

- Record 60 seconds of every real room you edit; it is the glue between takes.
- Loop ambience with a 2-3 second crossfade at a zero crossing.
- Match the noise floor across takes; a drop to digital silence is more noticeable than hiss.
- Never use pure silence under dialogue; it reads as a dropout.

## Ducking

- Sidechain the music to the voice: 6-12 dB of gain reduction, 10-30 ms attack, 200-300 ms release.
- Duck the harmonic layer, not the rhythm, where stems allow.
- Check the last 20 seconds separately; ducking automation is often forgotten there.
- If the bed is still audible over consonants at −18 dB, the arrangement is too busy, not the level too high.

## Loudness and music

Music is mastered hotter than speech in isolation. Do not normalize a track before placing it; place it at the level the mix needs, then measure the whole program at the end. Loudness targets apply to the finished program, not to each element.
