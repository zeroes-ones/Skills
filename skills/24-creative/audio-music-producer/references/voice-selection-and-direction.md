# Voice Selection and Direction

Voice quality is not a single axis. A voice can be timbrally beautiful and still be wrong for a script because its pace, its accent or its prosodic habits fight the material. Audition against a fixed passage, not against a demo reel.

## Audition matrix

Score every candidate 1-5 on each axis, using the same 60-second passage that contains a proper noun, a number, a question and an emotional shift.

| Axis | What to test | Fail signal |
|---|---|---|
| Timbre | Does it fit the brand's age, warmth and authority? | Sounds like a different company |
| Pace | Natural rate at 1× | Rushes clauses; cannot slow down |
| Prosody control | Emphasis and pause instructions obeyed | Flat, or over-emoted on every line |
| Pronunciation | Names, acronyms, units, foreign words | Guesses from spelling |
| Breath and pauses | Plausible breath placement | Breaths mid-clause or absent entirely |
| Sibilance | "S" and "sh" at normal level | Harsh, whistling esses |
| Emotional range | Warm, neutral, urgent, wry | One register only |
| Language coverage | Accent and dialect match the audience | Mismatch the audience notices in 2 s |
| Lexicon support | Custom pronunciation dictionary | No override mechanism |
| Latency | Real-time factor for your workflow | Longer to render than to edit |
| Cost | Per 1,000 characters at your volume | Blows the per-minute budget |
| Rights | Commercial use on your tier | Personal-use only |

## Direction vocabulary

Vague direction produces random variation. Use instructions that map to acoustic changes.

- **Pace:** "about 150 words per minute", "slow the second clause by 20%".
- **Pitch:** "drop the final word of each sentence", "lift the question ending".
- **Emphasis:** "stress 'free' and de-stress 'plan'".
- **Pause:** "400 ms before the claim, 200 ms after".
- **Energy:** "conversational, not announced" (translate to a level and a rate, not a mood).
- **Articulation:** "crisp consonants, do not clip word endings".

For SSML-capable engines, express these as `<break>`, `<emphasis>`, `<prosody rate>` and a phoneme tag for names. For engines without SSML, encode them in punctuation and sentence length — shorter sentences read faster, commas create micro-pauses, periods create full stops.

## The pronunciation lexicon

Build one file per brand or product line. Each entry:

```
term: "Kubernetes"
spoken: "koo-ber-NET-eez"
context: always
source: product marketing, 2026-11-04
```

Rules:
1. Every proper noun, acronym, unit symbol, currency and number format gets an entry.
2. Numbers are written as they should be spoken: "1,200" → "twelve hundred" or "one thousand two hundred", decided per brand.
3. Acronyms are expanded on first use in the script; the lexicon covers the expanded form too.
4. The lexicon is reviewed by someone who owns the product name, not by the editor.
5. The lexicon ships with the project; it is the cheapest onboarding document you will ever write.

## Script adaptation for speech

- One idea per sentence; split anything over ~25 words.
- Avoid parenthetical asides; they force unnatural intonation.
- Replace visual punctuation (dashes, slashes, bullet fragments) with spoken connectors.
- Put the stressed word at the end of the clause where the language allows it.
- Read the script aloud before rendering; every place you stumble is a place the model will stumble.

## Quality review protocol

1. Listen at 1×, on a phone speaker, with the script in hand. Mark every deviation.
2. Listen again on earbuds for sibilance, plosives and breath artifacts.
3. Blind A/B against a human read of the same 20 seconds.
4. Check the first 5 seconds and the last 5 seconds separately — they carry the most weight.
5. Approve line by line; a single bad sentence justifies a partial re-render, not a full one.
