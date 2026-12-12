# Backtest — 10-minute podcast episode, TTS intro, generated bed

A worked replay of a real production run, with the decisions, the measurements and the money. Use it to calibrate what "done" sounds like and what each shortcut costs.

## Brief

- **Deliverable:** one 10:12 podcast episode for a B2B developer audience, plus a 60-second social clip.
- **Constraints:** host unavailable for re-records; a 40-second intro had to be synthesized; no composer budget.
- **Delivery spec:** −16 LUFS integrated stereo, −1 dBTP true peak, 48 kHz, MP3 192 kbps for the feed and WAV master for the archive.
- **Budget:** $400 all-in, including editing time.

## What was produced

| Element | Choice | Why |
|---|---|---|
| Intro voice | Catalog TTS, one fixed voice | 40 seconds of narration; a human session could not be scheduled and the clone path had no consent on file |
| Music bed | Generated, 92 BPM ambient, stems exported | No composer budget; stems let the pad be ducked without losing the pulse |
| SFX | Library transitions and a room-tone bed | Library was cheaper than generating a one-off sting |
| Post | High-pass 90 Hz, de-ess, 2.5:1 compression, limiter | Standard spoken-word chain |

## Measurements

| Metric | Target | Measured | Verdict |
|---|---|---|---|
| Integrated loudness | −16.0 LUFS | −16.2 LUFS | Pass |
| True peak | ≤ −1.0 dBTP | −1.4 dBTP | Pass |
| Loudness range | 5-9 LU | 6.3 LU | Pass |
| Re-measure after MP3 transcode | ≤ −1.0 dBTP | −1.1 dBTP | Pass |
| Intro intelligibility at −20 dB SNR | All words understood | 100% (3 listeners) | Pass |

**[VERIFIED]** — the numbers above were read from the loudness meter on the exported MP3, not the session bus; the transcode re-measure caught a 0.3 dB true-peak rise that the WAV did not show.

## Costs

| Line item | Amount |
|---|---|
| TTS render (5,400 characters) | $0.08 |
| Regeneration passes (2.2×) | $0.18 |
| Generated music, commercial tier, one month | $30 |
| SFX library, existing subscription | $0 |
| Edit and mix, 3.5 h at $60/h | $210 |
| Review and QA, 1 h | $60 |
| Delivery and hosting allocation | $15 |
| **Total** | **$315** |
| **Cost per finished minute** | **$30.88** |

The human-voice alternative was quoted at $350 for the intro alone, which would have put the episode at ~$47 per finished minute and required a schedule change.

## Decisions that paid off

1. **Lexicon first.** Six product names and two acronyms were added before rendering; the first full take was usable, and the regeneration ratio stayed at 2.2× instead of the usual 3-4×.
2. **Stems, not a stereo bed.** Ducking the pad layer by 8 dB kept the percussion present without masking consonants; a flat level cut would have made the music disappear.
3. **Measure after transcode.** The WAV passed at −1.4 dBTP; the MP3 came back at −1.1 dBTP. A second limiter pass at −1.5 dBTP kept the feed file legal.

## Best case

The script is stable, the lexicon is complete and the voice is a known quantity. First full render is usable, one partial pickup fixes two sentences, and the episode lands at target on the first measurement. Under those conditions the run took 4.5 hours and $315, with a $30.88 cost per finished minute.

## Worst case

The script keeps changing after the first render (regeneration ratio 4×+), the chosen voice mispronounces two product names that were never in the lexicon, and the music bed has no stems, so it must be replaced rather than ducked. That run re-rendered the intro four times and re-cut the first three minutes — roughly $780 and 9 hours for the same 10 minutes, with a real risk of missing the publish date.

## Learnings

- **The lexicon is the highest-leverage 20 minutes in the project.** Every name you add removes a full re-render, and re-renders are what blow the budget.
- **Stems are a budget decision, not a convenience.** Without stems, a masking problem becomes a re-license, not a 10-second automation move.
- **Measure the file you ship.** Codec overshoot is invisible in the session and common enough to plan for.
- **Disclosure belongs in the delivery checklist.** The intro was TTS, so the episode description carried a one-line synthetic-voice note and the host applied the platform's AI flag before publishing.
- **A clone would have been the wrong call here.** The host was unavailable for verification, so there was no consent path that could complete in time; a catalog voice plus a disclosed note kept the episode legal and on schedule.
