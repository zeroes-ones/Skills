# Rights, Disclosure and Cost

Audio rights fail quietly. A track that plays fine in the edit becomes a claim after publication, and a voice that sounded like a good idea becomes a likeness dispute. The producer's defence is a register with dates and a disclosure decision made before upload.

## License tiers you will meet

| Tier | Typical terms | What it permits | What it forbids |
|---|---|---|---|
| Personal / free | No commercial use | Practice, private projects | Ads, client work, monetized channels |
| Creator subscription | Commercial use while subscribed | Most online content | Broadcast, paid ads, resale |
| Professional / business | Commercial + client work | Agency deliverables, paid media | Resale as a standalone asset |
| Broadcast / buyout | Named media, term, territory | TV, radio, OOH within scope | Uses outside the named media |
| Generated output | Platform terms govern | Depends on tier and model | Often excludes logos, voice likeness, trademark |

Check three fields on every license: **media**, **term** and **territory**. A license that covers "online" may exclude paid amplification; a one-year term may expire mid-campaign.

## Asset register schema

```
asset_id | type (voice/music/sfx) | source | license or consent id
         | media | territory | term_start | term_end | owner | file_location
```

Rules:
1. No asset enters the edit without a register row.
2. Every row has an expiry date, even if it is "perpetual".
3. The register travels with the project, not with one person's laptop.
4. Quarterly audit: list every asset expiring in the next 90 days.

## Disclosure of synthetic audio

Disclosure obligations come from three places, and the strictest one wins:

- **Platform policy:** major video and social platforms require labels for realistic synthetic media; podcast hosts increasingly offer or require AI flags.
- **Advertising and endorsement rules:** an audience must not be misled about who is speaking or endorsing.
- **Regulation:** the EU AI Act's transparency obligations for synthetic media apply from August 2026; other jurisdictions have their own labeling rules.

Practical disclosure checklist:

1. Label at upload where the platform offers an AI or altered-content flag.
2. Add a plain-language line in the description: "Narration in this episode is synthesized from a licensed voice model."
3. Keep the vendor's terms and the model ID on file.
4. Never present a synthetic voice as a named human performer.
5. If a clone is used, confirm the subject approves the disclosure wording.

Disclosure does not replace consent. A label tells the audience; the consent form tells the person.

## Cost model per finished minute

```
cost_per_minute =
  (voice_render_cost + regeneration_ratio × voice_render_cost)
  + music_or_sfx_license_allocated
  + (editor_hours × hourly_rate) / finished_minutes
  + review_hours × hourly_rate
  + platform_or_delivery_fees
```

Worked example for a 10-minute podcast:

| Line item | Amount |
|---|---|
| TTS render (9,000 chars at $15/1M chars) | ~$0.14 |
| Regeneration ratio 1.8× | ~$0.25 |
| Music license, allocated across 4 episodes | $75 |
| Edit + mix, 3.5 hours at $60/h | $210 |
| Review and QA, 1 hour | $60 |
| **Total** | **~$345** |
| **Per finished minute** | **~$35** |

Human-voice comparison: a 10-minute script at 150 wpm is ~1,500 words; a session plus pickups and editing typically lands at $250-$600 for the voice alone, before post.

## Where cost actually goes

- **Regeneration ratio** dominates TTS cost when the script is unstable. Lock the script.
- **Editing hours** dominate everything else. A clean script and a good voice cut editing time by a third.
- **Rights** are a fixed cost that becomes unbounded if discovered late.
- **Variants** (platform cuts, languages) are cheap from stems and expensive from a bounced master.

## Red flags in a quote or a license

- "Royalty-free" with no written terms.
- A license that names no term or territory.
- A generated track with no commercial tier confirmation.
- A voice clone offered without a consent process.
- A vendor that will not state its data retention policy for uploaded voice audio.
- A price per minute that excludes editing, review and delivery.

## Records to keep for two years

Signed consents; license PDFs and receipts; model IDs and versions; loudness measurement reports; disclosure text as published; the asset register at delivery. These are the documents that answer a claim, a client audit or a platform review.
