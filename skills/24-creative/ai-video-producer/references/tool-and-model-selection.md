# Tool and Model Selection

Pick the tool from the shot, not the other way round. A model that wins a demo reel is often the
wrong choice for a 40-shot explainer, because selection is driven by controllability, take ratio
and price per usable second — not by peak beauty on one hero frame.

## Capability classes (2026)

| Class | Representative tools | Strong at | Weak at |
|---|---|---|---|
| Frontier text/image-to-video | Veo 3.x, Sora 2, Kling 2.x, Runway Gen-4.x | 5-10s cinematic shots, camera moves, native ambience on some models | Long takes, exact brand assets, legible text, repeated characters |
| Fast / low-cost generation | Veo Fast tier, Kling standard, Pika, Luma Ray | B-roll volume, iteration, animatic fills | Fine detail, hands, faces at distance, motion coherence |
| Avatar / talking head | HeyGen, Synthesia, Hedra, D-ID | Presenter-led explainers, training, localization with the same face | Full-body action, profile angles, emotional range, hands |
| Generative video editing | Runway Aleph, Premiere/Resolve generative extend and fill | Extending a shot, removing an object, restyling existing footage | Frame-accurate work, multi-object scenes, long clips |
| Open weights / self-hosted | Wan 2.x, LTX-family | Data residency, brand-sensitive content, unlimited re-rolls on owned GPUs | Ops burden, quality gap at small budgets, no support |
| Voice | ElevenLabs, OpenAI TTS, Cartesia | VO, multilingual, consented cloning | Emotional arc over 3+ minutes, perfect pronunciation of jargon |
| Assembly | Descript, CapCut, Premiere Pro, DaVinci Resolve | Text-based editing, captions, grade, sound | Nothing — this is where the video is actually made |

## Price bands per deliverable

Marked [ESTIMATED] because vendor list prices move monthly; re-check before quoting a client.
Verified against public pricing pages on 2026-12-11.

| Item | Band | Notes |
|---|---|---|
| Frontier generation, 1080p | $0.30-$0.80 per generated second | 4K and audio add 1.5-3x |
| Fast generation tier | $0.10-$0.25 per generated second | Use for b-roll and iteration |
| Avatar video via API | $0.50-$2.00 per finished minute | SaaS seats $24-$120/month |
| Voiceover | $0.10-$0.30 per 1,000 characters | Cloning tiers $5-$330/month |
| Upscale / restore | $0.05-$0.20 per second | Budget it for every AI clip you finish |
| Human editor | $50-$150 per hour | Dominates the all-in cost of most projects |

## Selection procedure

1. List the shots and tag each one: talking head, product b-roll, stylized concept, UI/text,
   hands or assembly, crowd, landscape, archive restyle.
2. Score each shot's generability: green (single subject, single action), amber (two subjects or
   fast motion), red (hands, text, children, crowds, precise brand assets).
3. Route greens to the cheap tier, ambers to the frontier tier, reds to live-action, motion
   graphics, or stock. Do not pay frontier prices to discover a shot is red.
4. Run a **pilot**: three takes on one representative shot before committing to the batch. The
   pilot's usable-take ratio is your budget multiplier.
5. Pin model + version + seed per shot. Vendors retire models without notice; a prompt alone is
   not reproducible.
6. Re-test quarterly. A tool that lost on faces last quarter may win now, and last quarter's
   price sheet is fiction.

## Decision matrix by shot type

| Shot | First choice | Fallback | Avoid |
|---|---|---|---|
| Presenter to camera, 30-90s | Avatar tool + consented voice clone | Image-to-video from a licensed presenter still | Text-to-video of a "person talking" |
| Product b-roll, 3-5s | Fast image-to-video from a real product still | Frontier text-to-video | Pure text prompts for a specific product |
| Concept / metaphor shot | Frontier text-to-video | Stock footage | Avatar tools |
| Screen recording / UI | Real capture + motion graphics | Generative extend around a real capture | Generated UI, always wrong |
| Hands assembling / using | Live-action insert | Stock | Any generator — hands are the tell |
| Crowd or street scene | Stock or real b-roll | Frontier wide shot, faces small | Generated close-ups of strangers |

## Procurement questions

- Does the licence grant commercial use, and who owns the output?
- Is there indemnity, and does it survive a claim about training data?
- What is the retention policy on prompts and uploads? Are they used for training?
- Which model versions are pinned, and how much notice precedes retirement?
- Is there an enterprise data-processing agreement and a regional processing option?
- What is the per-second price at your actual volume, including failed generations?

Source: vendor pricing and terms pages, read 2026-12-11 [ESTIMATED]; re-verify before any quote.
