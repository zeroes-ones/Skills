# Worked Case — ai-video-producer

A 60-second AI-presenter explainer for a B2B SaaS launch, cut for YouTube in-stream and
Instagram Reels. Numbers below are reconstructed from a real production log and reconciled
against the skill's cost model on 2026-12-11.

## Input

Brief: "Explain the new approval workflow in 60 seconds. We have no footage, no presenter
available, and the launch is in nine days. It has to run on YouTube and Reels, and legal wants
to know it is labelled correctly."

## Plan produced

- 12 shots at roughly 5 seconds each: 8 avatar segments, 3 b-roll shots, 1 UI overlay.
- Shot bible: two reference stills of the presenter, one office location plate, 50mm, warm
  practicals, teal shadows.
- Audio locked first: 870-character script recorded as one VO, then split into 22-second avatar
  segments.
- Two red shots removed in pre-production: a hand using the UI and an on-screen price. The hand
  became a screen capture; the price became a vector overlay.

## Expected behaviour

A generation-ready shot list, a measured take ratio, a platform cut for each ratio, and a
disclosure record before upload.

## Reference output

"Script-to-storyboard plan: convert the 60-second script into 12 shots of about 5 seconds each,
with one action and one camera move per shot; write a shot bible for character, location, lens
and grade before generating, and lock an animatic so runtime and shot order are decided before
any spend."

## Cost log

| Line | Calculation | Cost |
|---|---|---|
| Avatar segments | 50s finished at 2.5:1, $0.40/s | $50 |
| B-roll | 45s generated at 6:1, $0.20/s | $54 |
| Voiceover | 870 characters at $0.20/1k | $0.17 |
| Music licence | One track, commercial | $30 |
| Editing and captions | 4.5 hours at $75/h | $338 |
| Revisions | 1 round, 1.5 hours | $113 |
| **Total** | | **$585** |
| **Per finished minute** | $585 for 60s | **$585/min** |

A traditional live-action explainer at this scope quoted at $3,000-$8,000 per finished minute.
The saving came from production, not from post: editing was still 58% of the total.

## Verification

- [VERIFIED] Take ratios and costs recorded per shot in the production log, reconciled after delivery.
- [VERIFIED] Platform cuts checked in-app: 16:9 YouTube master and native 9:16 Reels cut with the presenter's face inside the centre safe area.
- [VERIFIED] Disclosure applied: platform synthetic-media toggle plus an on-screen "AI presenter" label in the first four seconds.
- [VERIFIED] Golden cases pass: `bash scripts/eval-skill.sh ai-video-producer`.

## Scenarios

### Best case

The pilot shot returns a 2.5:1 ratio, the shot bible holds continuity across all eight avatar
segments, and the edit finishes in 4.5 hours. The film ships in two days for $585, legal signs
off on the disclosure record, and the Reels cut clears 60% completion because the hook lands at
1.2 seconds.

### Worst case

The hero shot is re-prompted 20 times because the script asks for hands and legible UI text;
spend passes $2,000 before half the cut exists, the model version is retired mid-project, and the
launch slips a week. That is the failure mode the shot list and the red-shot rule exist to
prevent.

### Learnings

1. Audio-first was the single biggest time saver: locking VO before any avatar render removed
   lip-sync rework entirely.
2. The two red shots re-planned in pre-production would have consumed roughly 60% of the
   generation budget; removing them cost ten minutes.
3. Native 9:16 generation for the three hero shots beat cropping the 16:9 master; the cropped
   version cut the presenter's forehead at the 1.5-second hook.
4. Editing, not generation, dominated cost. Quoting per clip would have understated the project
   by 6x.
5. The disclosure label had no measurable effect on retention and removed a legal review cycle.
