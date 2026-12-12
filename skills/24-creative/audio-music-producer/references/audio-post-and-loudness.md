# Audio Post and Loudness

Loudness is the most measurable thing in audio production and the most commonly guessed. Every delivery target below is a number you can read from a meter on the exported file.

## Measurement basics

- **Integrated loudness (LUFS/LKFS):** energy over the whole program, gated per ITU-R BS.1770-4. This is the number platforms normalize to.
- **Short-term loudness:** 3-second window; use it to find sections that jump.
- **True peak (dBTP):** inter-sample peak after oversampling; lossy codecs can push peaks above the sample peak.
- **Loudness range (LRA):** spread between quiet and loud passages; a podcast usually sits 5-9 LU, an ad 2-5 LU.

Measure with a loudness meter on the final exported file, with the platform's expected channel layout. Measuring the session bus is not measurement of the deliverable.

## Delivery targets

| Destination | Integrated | True peak | Notes |
|---|---|---|---|
| Podcast (Apple, Spotify, most hosts) | −16 LUFS stereo, −19 LUFS mono | ≤ −1 dBTP | Hosts normalize; consistent level across episodes matters more than the exact number |
| YouTube / video platforms | −14 LUFS | ≤ −1 dBTP | Normalized down if hotter |
| Broadcast ad, US | −24 LKFS | ≤ −2 dBTP | ATSC A/85; the CALM Act governs loudness of commercials |
| Broadcast, EU | −23 LUFS | ≤ −1 dBTP | EBU R128 |
| E-learning / in-app | −16 to −18 LUFS | ≤ −1 dBTP | Dialogue-first, low LRA |
| IVR / phone prompts | −16 to −20 LUFS | ≤ −3 dBTP | Band-limited playback; intelligibility over fidelity |
| Cinema / festival | Dialogue anchored, dynamics preserved | ≤ −2 dBTP | Do not limit for streaming loudness |

When a client gives a number that contradicts the platform's published target, ask which one the acceptance test uses. Deliver to the acceptance test and note the discrepancy.

## Master chain for spoken word

1. **High-pass filter** at 80-100 Hz (male) or 100-120 Hz (female) to remove rumble and plosives.
2. **Corrective EQ:** narrow cuts at resonances; a broad 2-4 dB lift around 2-5 kHz for presence, judiciously.
3. **De-ess:** 4-8 kHz, only as much as needed; over-de-essing dulls consonants.
4. **Compression:** 2:1 to 3:1, 3-6 dB gain reduction, 10-30 ms attack, 80-150 ms release.
5. **Noise reduction:** spectral denoise in small amounts; compare against the untreated file every pass.
6. **Loudness normalization:** gain to target, then a true-peak limiter at the ceiling.
7. **Final measurement:** integrated, short-term max, true peak, LRA. Record all four.

## Noise, hum and artifacts

| Symptom | Likely cause | Fix |
|---|---|---|
| Constant low buzz | Ground loop or 50/60 Hz hum | Notch at the fundamental and harmonics; fix the source if possible |
| Broadband hiss | Untreated room or gain staging | Light denoise; accept some noise rather than artifacts |
| "Watery" voice | Over-aggressive spectral repair | Back off 6-10 dB; re-render with less |
| Clicks and pops | Edit points at non-zero crossings | Short crossfades (5-20 ms) at every cut |
| Plosives | Close mic, no pop filter | High-pass plus a short 100 Hz cut on the affected syllable |
| Room change between takes | Different mic distance or position | Match with EQ and room tone; re-record if it is obvious |

## Podcast post workflow

1. Sync multitrack takes (clap or waveform alignment).
2. Cut content and remove filler; keep the edit points off breaths where possible.
3. Level-ride each speaker to a consistent loudness before any bus processing.
4. Apply per-voice EQ and compression; keep the chain identical across episodes.
5. Add music beds and stings; duck under speech.
6. Fill gaps with room tone; crossfade ambience.
7. Normalize the full episode to the target; limit at the ceiling.
8. Measure, export, and archive stems.

## Video and platform variants

- Keep a 48 kHz, 24-bit master; derive 44.1 kHz only for music-only deliverables.
- Export a stereo master and a mono-safe mix; check mono compatibility on every music bed.
- For social cuts, re-check loudness after each trim — a shorter cut with a different music edit changes integrated loudness.
- Re-measure after transcode; AAC and Opus can raise true peak by 0.5-1 dB.

## Delivery report template

```
Program: <name>            Runtime: <mm:ss>
Target: -16 LUFS / -1 dBTP / 48 kHz stereo
Measured: -16.2 LUFS integrated, -1.4 dBTP, LRA 6.3 LU
Chain: HPF 90 Hz, EQ, de-ess, comp 2.5:1, limiter -1.5 dBTP
Files: master.wav, stems/, measurement.pdf
Disclosure: synthetic voice (catalog TTS), platform label applied
```
