# Platform Specs

Specs below are [ESTIMATED] against platform help pages read 2026-12-11. UI chrome moves
quarterly, so measure safe zones in the app before a campaign, not from this table.

## Delivery matrix

| Platform / placement | Aspect | Resolution | Duration | Notes |
|---|---|---|---|---|
| YouTube in-stream | 16:9 | 1920x1080 (4K optional) | 8-15 min typical | 24/25/30/60 fps; loudness -14 LUFS |
| YouTube Shorts | 9:16 | 1080x1920 | up to 3 min | Same channel; separate hook discipline |
| TikTok | 9:16 | 1080x1920 | 15s-10 min | 21-34s is the reliable completion window |
| Instagram Reels | 9:16 | 1080x1920 | up to 3 min | 15-30s for reach; 4:5 for feed |
| Instagram feed video | 4:5 or 1:1 | 1080x1350 / 1080x1080 | up to 60 min | 4:5 occupies the most feed height |
| LinkedIn native | 1:1, 4:5, or 16:9 | 1080x1080 / 1080x1350 | 30s-10 min | 30-90s performs best; upload natively |
| X / Twitter | 16:9 or 1:1 | 1280x720 / 1080x1080 | up to 2:20 | Captions burned in; autoplay is muted |
| Web hero / landing page | 16:9 | 1920x1080 | 15-45s loop | Muted autoplay; design for no sound |
| Internal training | 16:9 | 1920x1080 | 3-12 min | Chapters and SRT required |

## Safe zones (9:16)

Approximate, in a 1080x1920 frame:

- Top: 120-160px reserved for status and platform header.
- Bottom: 400-520px reserved for caption, handle and CTA chrome.
- Right: 100-140px reserved for the action rail (like, comment, share).
- Keep faces and captions inside the centre 1080x1300 region.

Do not place a call to action in the bottom 25%: the platform's own UI will cover it.

## Aspect-ratio strategy

| Situation | Approach |
|---|---|
| One idea, several platforms | Generate at the widest ratio, then recompose vertically — never blind-crop |
| Vertical-first campaign | Generate 9:16 natively; wider cuts are centre crops with re-laid captions |
| Presenter content | Frame with headroom at chest-up; a 9:16 crop from 16:9 loses the face otherwise |
| Text or UI on screen | Rebuild as an overlay per ratio; generated text is never legible |
| Hero shot too wide for 9:16 | Generate a vertical variant of that shot only; do not reframe the whole film |

Uncropping (generative outpainting) is acceptable when the new edges are sky, wall, or floor.
It is not acceptable when the edges must contain a face, hands, or a logo.

## Hook and retention

- The first 1.5 seconds decide the scroll. Open on motion or a face, not a logo.
- Put the payoff in the first 3 seconds for short-form; explain it later.
- Cut before the viewer's attention does: 2-3s short-form, 5-7s long-form.
- End on a next action, not a fade. A fade is a stop signal.
- Native upload beats a link on every platform that ranks video; links suppress reach.

## Captions by platform

| Platform | Format | Notes |
|---|---|---|
| TikTok | Burned-in | Auto-captions exist but styling is limited; burn for control |
| Reels | Burned-in | Keep inside centre safe area; avoid the bottom 25% |
| Shorts | Burned-in | Two lines max at 9:16 |
| YouTube | SRT + optional burned | SRT is indexable and editable; required for accessibility |
| LinkedIn | Burned-in | Most viewing is muted in-feed |
| Web | SRT with a toggle | WCAG 1.2.2 requires captions for prerecorded audio |

## Thumbnail and first frame

The first frame is the thumbnail on muted autoplay platforms. Design it: a face, a product, or a
legible three-to-five word promise. Never let frame one be a title card, a logo, or black.
