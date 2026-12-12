# Brand Consistency — Tokens, Character Sheets, Set Drift

## Convert taste into tokens

Every adjective in a brand guideline has a measurable equivalent. Build the conversion
table once, store it with the brand file, and prompt from the table.

| Adjective | Token to prompt | How to verify |
|-----------|-----------------|---------------|
| "Premium" | Low saturation, deep neutrals, soft falloff, 85mm, fine grain | Picker against hex; grain at 100% |
| "Warm" | 4800-5200K, amber highlights, sand palette | White-balance read of a neutral area |
| "Modern" | Orthogonal composition, generous negative space, no ornament | Measure subject-to-frame ratio |
| "Playful" | Higher saturation, 35mm, slight wide distortion | Palette delta vs primary hex |
| "Clinical" | 5600K, neutral grey, high key, minimal shadow | Grey-card check; shadow density |

## The brand token sheet

Freeze these before generating anything:

- Palette: 4-6 hex values, with which one dominates and which is the accent.
- Light: Kelvin range, direction, hardness, falloff.
- Lens: focal length range, aperture feel, camera height.
- Composition: subject placement, negative-space rule per aspect ratio.
- Finish: grain amount, contrast curve, gloss level.
- Forbidden: colours, props, textures and visual clichés the brand rejects.

## Character and product sheets

Identity consistency comes from a reference, not from prose.

1. Generate a neutral sheet first: front, three-quarter, profile, neutral background,
   even light, no stylisation.
2. Approve one frame as the canonical identity reference.
3. Freeze a 40-60 word descriptor block covering age range, build, hair, wardrobe,
   distinguishing features and material.
4. On every subsequent shot, copy-paste that block and attach the sheet as an identity
   reference at high weight.
5. Vary only the scene block: environment, action, light direction.

For products, the sheet is a real photograph of the actual product, and the prompt
describes lighting and setting only. Never ask the model to invent a product's shape.

## Set-level consistency audit

Run this after every set, before delivery:

- [ ] All frames share the same palette anchor (sample 3 pixels per frame)
- [ ] Light direction is consistent unless deliberately varied
- [ ] Subject scale is consistent across frames at the same distance
- [ ] Negative space is on the same side for a row of slides
- [ ] Grain and contrast match when frames sit adjacent
- [ ] No frame contains invented type or a fabricated logo

## Drift causes, ranked

1. Descriptor retyped or paraphrased between shots.
2. Model or version changed mid-set.
3. Aspect ratio changed mid-set, altering composition.
4. Reference image weight lowered "to get more variety".
5. Brand token paraphrased ("sand" instead of `#D8C3A5`).

Any of these produces a set that passes image-by-image review and fails as a layout.
