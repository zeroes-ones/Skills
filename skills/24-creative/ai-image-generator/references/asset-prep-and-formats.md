# Asset Prep and Formats — Placement Matrix, Export, Colour, Metadata

## Placement matrix

Decide the placement before generating; the aspect ratio is a creative constraint, not a
post-processing step.

| Placement | Aspect | Target pixels | Format | Notes |
|-----------|--------|---------------|--------|-------|
| Slide (16:9) | 16:9 | 1920×1080 or 2560×1440 | PNG or WebP | Keep right or left third copy-safe |
| Web hero | 16:9 to 21:9 | 2400px wide | WebP (JPEG fallback) | Art-direction crop at mobile width |
| Blog inline | 3:2 or 16:9 | 1600px wide | WebP | Lazy-loaded; keep under 200KB |
| Social square | 1:1 | 1080×1080 | JPEG q90 | Safe zone inside 80% |
| Social landscape | 1.91:1 | 1200×627 | JPEG q90 | Text legibility at thumbnail |
| Story / vertical | 9:16 | 1080×1920 | JPEG q90 | Keep top and bottom 15% clear |
| Email header | 2:1 or 3:1 | 1200px wide | JPEG q85 | Assume images blocked; alt text matters |
| Print A4 / Letter | 1:1.414 | 300 DPI at trim | TIFF or PDF | CMYK conversion is lossy |
| Presentation cover | 16:9 | 3840×2160 | PNG | Downsample for the deck file |

## Format selection

- **PNG** — lossless, supports alpha. Use for text-adjacent plates, UI, transparent cut-outs.
- **WebP** — best size/quality for web. Use as default for photographic web assets.
- **AVIF** — smaller still, but check encoder and browser support in the target stack.
- **JPEG q85-92** — safe universal fallback. Below q80, gradients band.
- **TIFF** — print handoff with no recompression.
- **SVG** — never for generated raster output; it is not a vector format.

## Colour space

1. Generate and review in sRGB. Most models output sRGB; treating it as anything else
   shifts the palette.
2. If the brand is Display P3, convert deliberately and re-check the palette hex values
   after conversion — they will not be identical numbers.
3. For print, accept that RGB to CMYK is a lossy re-interpretation: saturated oranges and
   greens will move. Proof before promising a match.
4. Never quote a hex value from a CMYK file as a brand token.

## Metadata and provenance

Embed at export time, not later:

- Digital source type: trained algorithmic media (IPTC / C2PA field).
- Creator tool and model identifier.
- Generation date.
- Rights record reference (the recipe card ID).
- Disclosure text where the platform requires it.

Strip GPS and personal EXIF from any source photograph used as a reference.

## Export checklist

- [ ] Pixel dimensions match the placement exactly, no browser-side scaling
- [ ] Aspect ratio matches the generated frame — no crop damage
- [ ] Colour space is sRGB unless a documented exception applies
- [ ] File size within the channel's budget
- [ ] Alpha channel only where the placement needs it
- [ ] Metadata embedded and verified with a metadata reader
- [ ] Filename encodes asset ID, placement and version
- [ ] Smallest reproduction checked for legibility and artefact visibility
