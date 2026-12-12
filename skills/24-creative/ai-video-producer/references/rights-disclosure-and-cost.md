# Rights, Disclosure and Cost

Two numbers decide whether an AI video project is viable: the legal exposure per publish, and the
cost per finished minute. Both are set before generation starts.

## Disclosure decision matrix

| Content | Realistic? | Required action |
|---|---|---|
| Synthetic person saying something they did not say | Yes | Platform synthetic-media label + on-screen disclosure + written consent |
| AI b-roll of a place or object | Yes | Platform label; disclose in the description |
| Clearly stylised animation or illustration | No | Label if the platform asks; no on-screen warning needed |
| Real footage with AI-generated voiceover | Audio only | Disclose the synthetic voice where the audience could be misled |
| Avatar presenter reading a script | Yes | Label + state "AI presenter" in the first 5 seconds |
| Synthetic depiction of a real, identifiable person | Yes | Do not publish without a signed digital-replica release |
| Health, finance or safety claims | Either | Label + substantiation + review by the relevant domain owner |

When in doubt, label. An unnecessary label costs a little novelty; a missing label costs trust,
reach, and in some jurisdictions a regulatory finding.

## Regulatory and platform landscape

- **Platform toggles** — YouTube asks about altered or synthetic content for realistic material;
  TikTok, Meta and others require an AI-generated label. Tick the toggle; a description line is
  not a substitute.
- **EU AI Act Article 50** — transparency obligations for deepfakes and synthetic media apply from
  2 August 2026. Machine-readable marking is expected where feasible.
- **US right of publicity** — using a likeness, voice, or identifiable persona requires consent;
  several states now cover digital replicas explicitly.
- **US Copyright Office** — purely AI-generated material is not copyrightable for lack of human
  authorship; human arrangement and editing can be protected. Do not promise a client exclusive
  ownership of raw model output.
- **SAG-AFTRA and performer agreements** — digital replicas of union performers require the
  applicable agreement and separate consent, even for a 3-second clip.
- **FTC endorsement rules** — a synthetic testimonial is still an endorsement; it must reflect a
  real experience and be disclosed.

Treat this as a map, not legal advice. Route anything with a real person, a regulated claim, or a
celebrity likeness to counsel before generation, not after.

## Consent checklist for likeness and voice

- Written release naming the project, the media, the territory and the duration.
- Explicit clause covering synthetic generation, alteration and reuse.
- Right to withdraw and a defined takedown path.
- Minors: guardian consent plus jurisdiction-specific rules.
- Deceased persons: estate consent and publicity rights.
- Store the release with the project files, not in someone's inbox.

## Asset licensing

| Asset | What to check |
|---|---|
| Generated footage | Commercial-use grant, output ownership, training-data indemnity |
| AI music | Commercial licence, Content ID registration, duration of grant |
| Stock footage | Web vs broadcast vs paid-media rights; AI-training exclusions |
| Fonts | Desktop vs web vs broadcast vs embedding licence |
| Voice clone | Consent scope, model retention, deletion on request |
| Real locations / brands | Property release, trademark clearance, no implied endorsement |

## Cost model

```
generation cost per finished minute
  = seconds generated x price per second
  + re-roll multiplier (usable-take ratio)
  + voice / avatar / music
  + editing hours x rate
  + revisions and platform variants
```

Worked example, 60-second B2B explainer [ESTIMATED]:

| Line | Calculation | Cost |
|---|---|---|
| Generated seconds | 60s finished x 4:1 ratio | 240s |
| Generation | 240s x $0.40/s | $96 |
| Avatar segment | 40s x $1.50/min equivalent | $1 |
| Voiceover | 900 characters x $0.20/1k | $0.18 |
| Music | One track licence | $30 |
| Editing | 4 hours x $75/h | $300 |
| Revisions | 2 rounds x 1.5h | $225 |
| **Total** | | **$652** |
| **Per finished minute** | $652 x 1 | **$652/min** |

## Benchmarks per finished minute

| Production style | All-in band | What drives it |
|---|---|---|
| Solo creator, subscription tools | $20-$60/min | Your time is unpriced |
| AI-assisted agency explainer | $150-$800/min | Editing and revisions dominate |
| Avatar-led training video | $100-$400/min | Script and compliance review dominate |
| Hybrid AI + live-action | $800-$3,000/min | Crew day rate plus post |
| Traditional live-action corporate | $1,000-$5,000/min | Crew, locations, talent, post |

The AI discount is real but it lives in production, not in post. A project that saves $2,000 of
shoot budget and adds 6 hours of editing has saved nothing at a $75/hour rate.

## Budget control levers, in order of impact

1. Cut runtime — every second costs generation, editing and review.
2. Cut shot count — fewer, longer-held shots beat 40 micro-cuts.
3. Downgrade b-roll to the fast tier; keep the frontier tier for hero shots only.
4. Fix in the edit before re-rolling: a cut, a punch-in, or a sound cue is nearly free.
5. Lock the script before generation; every script change re-opens the shot list.
6. Reuse the shot bible and existing b-roll library across a series.

Source: vendor pricing pages and public rate cards, read 2026-12-11 [ESTIMATED].
