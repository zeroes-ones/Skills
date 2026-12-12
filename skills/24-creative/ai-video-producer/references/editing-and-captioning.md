# Editing and Captioning

The edit is where generated clips become a video. Plan on 2-4 hours of assembly per finished
minute for anything client-facing; the generation is fast, the taste is slow.

## Assembly order

1. **Selects** — watch every take once, mark in/out, name files `shot##_take##_v#`. Never edit
   from an unlabelled folder.
2. **String-out** — lay selects in story order at intended duration with no transitions. Judge
   the story, not the polish.
3. **Rough cut** — trim to the animatic's runtime, then cut 10% more. First assemblies are
   always long.
4. **Sound** — VO, then music, then SFX. Sound fixes more perceived quality than another
   generation pass.
5. **Grade** — one LUT or grade for the whole piece so independently generated clips share a
   look. Match grain and black levels, not just colour.
6. **Captions** — burned-in for social, sidecar SRT for YouTube and web.
7. **QC and export** — muted watch, then loud watch, then platform upload.

## Cut rhythm by format

| Format | Average shot length | Cut trigger |
|---|---|---|
| TikTok / Reels / Shorts | 1.5-3s | Every sentence, every beat drop |
| YouTube explainer | 4-7s | Every clause; cut before the eye wanders |
| Product demo | 5-8s | On each UI state change |
| LinkedIn | 3-5s | Every claim, with a text card on the claim |
| Training / internal | 8-15s | On each concept boundary |

Long AI takes expose drift, so err shorter than you would with real footage. A 5-second clip cut
at 3.5 seconds hides the last frame's morph.

## Hiding AI seams

- **Cut on motion** — a pan, a passing hand, a flare, a door closing.
- **Speed ramp** — 105-115% on a drifting shot reads as intentional energy.
- **Punch-in** — a 10-15% scale-up reframes away from a warped edge.
- **Mask and replace** — patch a bad hand or logo with a clean plate from another take.
- **Add grain and halation** — generated footage is often too clean; a light grain pass unifies.
- **Sound covers everything** — a well-placed whoosh or room tone buys 8 frames of tolerance.

## Sound targets

- Integrated loudness: -14 LUFS for YouTube, TikTok, Reels and LinkedIn; -16 LUFS for podcast and
  internal training.
- True peak: -1 dBTP, never 0.
- Music bed: -18 to -24 LUFS under voice; duck 4-6 dB on every VO phrase.
- VO: high-pass at 80-100 Hz, de-ess, compress 2:1-3:1, normalize to -16 LUFS before the mix.
- Every cut needs a sound or a deliberate silence; silence reads as a dropout otherwise.

## Caption specification

| Property | Value |
|---|---|
| Lines on screen | 1-2, never 3 |
| Characters per line | 32-42 |
| Reading speed | 12-16 characters per second |
| Minimum duration | 1.0s per caption |
| Position | Inside title-safe area, above platform UI |
| Style | High contrast, 2-4px stroke or solid box, no thin weights |
| Accuracy | Proper nouns, product names and numbers corrected by hand |

Auto-captions are a first draft. Correct brand names, acronyms, and every number; a wrong price
or dose in a caption is a defect, not a typo.

## Audio-first rule for talking heads

Generate or record the VO first, then drive the avatar or lip-sync tool from that file. If the
avatar is generated first, you will either re-render it or time-stretch audio, and both sound
wrong. Split long scripts into 20-40 second segments: drift accumulates across a single long take.

## QC pass

- Watch muted: do captions carry the message alone?
- Watch at 1x with sound: is any cut audible as a click or a jump?
- Check the first 1.5 seconds: is there a reason to keep watching?
- Check the last 3 seconds: is there a next action (subscribe, visit, reply)?
- Check safe zones on a phone, not a desktop preview.
- Check lip-sync against a clap or a plosive; drift over 80ms is visible.
- Check for generated text, logos, watermarks, and extra fingers at every cut point.

## Export

H.264, 1080p or 4K, 16-20 Mbps for 1080p, AAC 320 kbps, Rec.709. Keep a high-bitrate master
outside the editor and outside the vendor; re-export per platform rather than uploading one file
everywhere.
