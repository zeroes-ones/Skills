# Editing and Upscaling — Masks, Denoise, Outpaint, Limits

## Choose the smallest intervention

Regeneration discards selection work; editing preserves it. Order of preference:

1. **Retouch** — colour, contrast, dust. No generative call.
2. **Inpaint** — a local defect inside the frame.
3. **Outpaint** — the frame is right but the canvas is too small.
4. **Regenerate** — the composition or subject is wrong.
5. **Re-approach** — the model cannot express the requirement; composite or commission.

## Inpainting geometry

- Mask 10-20% larger than the defect. A tight mask leaves a visible halo where the model
  had no context to blend.
- Include surrounding pixels with matching light and texture; the mask edge is where seams
  are born.
- Feather the mask edge by a few pixels; hard edges produce a cut-out look.
- For an object removal, mask the object plus its shadow and its contact shadow.

## Denoise bands

| Goal | Denoise strength | Notes |
|------|------------------|-------|
| Repair a small artefact | 0.35-0.45 | Keeps original texture |
| Fix a hand or small object | 0.45-0.60 | Needs good context in mask |
| Replace an object | 0.65-0.80 | Prompt the replacement explicitly |
| Replace a region entirely | 0.80-0.95 | Treat as generation inside a frame |
| Full restyle | 1.00 | Not an edit; regenerate |

Denoise below 0.35 usually changes nothing; above 0.95 usually changes everything,
including the surrounding composition.

## Outpainting

- Extend in steps of 25-30% of the current dimension. Larger jumps drift the palette and
  the grain.
- Prompt the extension with the same light and lens block as the original, plus the new
  content only.
- After each step, compare a strip of overlap pixels against the original for colour shift.
- For slide backgrounds, outpaint to the exact aspect ratio rather than generating wide and
  cropping; cropping loses the composition you approved.

## Upscaling

Two families, different risks:

| Method | What it does | Risk | Use for |
|--------|--------------|------|---------|
| Resample (Lanczos, bicubic) | Interpolates pixels | Softness, no invented detail | Safe enlargement, print prep |
| Generative upscale | Synthesises plausible detail | Invents texture, text, faces | 2x recovery of a slightly small source |

Rules:

1. Cap generative upscale at 2x per pass. Beyond that, artefacts compound.
2. After generative upscale, resample down to the target size; this hides synthesis seams.
3. Inspect at 100% specifically for: invented lettering, duplicated fingers, fake logos,
   repeated texture tiles, plastic skin.
4. Never upscale an image that already contains type you must guarantee — the type will
   change.
5. For print, verify at final physical size, not on screen at fit-to-window.

## Review checklist after any edit

- [ ] Seam invisible at 100% and at fit-to-window
- [ ] Light direction unchanged across the mask boundary
- [ ] Grain matches outside the edited region
- [ ] No new invented objects at the mask edge
- [ ] Palette still matches the brand anchor
