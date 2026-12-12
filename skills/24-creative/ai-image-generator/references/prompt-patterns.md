# Prompt Patterns — Structure, Negatives, Seeds, Iteration

## The block order

Write prompts as ordered blocks. Early tokens carry more weight; moving a block changes
more than rewording it.

| # | Block | What to write | Example |
|---|-------|---------------|---------|
| 1 | Subject | Who or what, concretely | "a ceramic pour-over coffee brewer, matte sand glaze" |
| 2 | Action / state | What it is doing or how it sits | "resting on a concrete ledge, steam rising" |
| 3 | Environment | Place, time, weather | "empty studio at dawn, north-facing window" |
| 4 | Composition | Framing, angle, subject placement | "three-quarter view, subject left, negative space right" |
| 5 | Light | Quality, direction, colour temperature | "soft diffused daylight, 5200K, gentle falloff" |
| 6 | Lens | Focal length, aperture feel, distance | "85mm equivalent, f/2.8, shallow depth of field" |
| 7 | Style / medium | Photograph, render, gouache, editorial | "editorial product photograph, not a render" |
| 8 | Palette | Named colours or hex anchors | "sand #D8C3A5, slate #4A4E52, off-white #F4F1EC" |
| 9 | Finish | Grain, contrast, imperfection | "fine 35mm grain, low contrast, no gloss" |
| 10 | Negative | What must not appear (if supported) | "text, watermark, logo, extra fingers, plastic sheen" |

## Negative prompting

- Only useful where the endpoint exposes a negative field. Many hosted APIs silently ignore it.
- Where it is unsupported, describe absence positively: "an empty platform" rather than
  "no people". Naming an object increases its probability.
- Keep negatives short and categorical (text, watermark, extra limbs). Long negative lists
  distort lighting and composition.
- Never put a brand name in a negative to suppress a competitor; it tends to summon it.

## Seeds, samplers and reproducibility

A seed fixes the initial noise, not the output. Reproduction requires all of:

1. Same model and model version (including any provider-side revision).
2. Same sampler and scheduler.
3. Same step count and guidance scale.
4. Same resolution and aspect ratio.
5. Same prompt text, including punctuation and block order.
6. Same reference images and reference weights.

If one is unknown, the seed is decoration. Record all six in the recipe card.

## Iteration ladder

Work one rung at a time; stop climbing when the image clears the brief.

| Round | What changes | What you learn |
|-------|--------------|----------------|
| 1 | Subject and composition only, plain style | Whether the idea reads at all |
| 2 | One block: light | Whether the mood is the problem |
| 3 | One block: lens or framing | Whether the crop is the problem |
| 4 | Palette tokens | Whether brand fit is the problem |
| 5 | Finish and grain | Whether it looks generated |

## Prompt anti-patterns

- The paragraph prompt: no block boundaries means no attribution.
- Adjective stacking: "stunning, premium, cinematic, 8k" adds noise, not specification.
- Model-shaped incantations: "masterpiece, best quality" are training artefacts, not controls.
- Reusing a prompt across models: tokenisers and training differ; retune, do not copy.
- Editing the negative list every round: two variables changed, zero lessons learned.
