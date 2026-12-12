# Rights, Disclosure and Cost

> Terms change. Every statement below is a method for checking, not a legal conclusion.
> Capture the provider's terms page at generation time and cite the capture date.

## Rights classes

| Class | Audience | What you need before use |
|-------|----------|--------------------------|
| R0 Internal draft | Team only | Nothing beyond the recipe card |
| R1 Internal published | Employees, intranet | Model terms permit internal use; no third-party marks |
| R2 Public marketing | Customers, web, ads | Commercial terms, indemnity status, disclosure |
| R3 Regulated claim | Health, finance, safety | Human-verified illustration; do not generate |
| R4 Third-party likeness | Any | Written consent for the depicted person or property |

## The rights record

File one row per delivered asset:

- Asset ID and file hash
- Model, version and provider
- Date and time of generation
- Terms URL and capture date (archive the page, not just the link)
- Licence class and any commercial restrictions
- Indemnity: yes/no, and the cap if stated
- Whether the output was modified (inpaint, upscale, composite)
- Disclosure applied: where and in what wording
- Approver and approval date

If any field is unknown, mark the asset `[UNLICENSED]` and do not publish it.

## Indemnity and stock alternatives

- Some providers offer contractual indemnity for their commercially licensed models;
  others disclaim it. Indemnity is a contract term, not a copyright fact.
- Copyright in AI-only output is unsettled in several jurisdictions; human authorship is
  generally required for registration. Do not promise ownership you cannot register.
- When indemnity is required and unavailable, the alternatives are: licensed stock,
  commissioned illustration, or a provider whose terms carry indemnity.
- Do not use a model trained on scraped data for a client who has warranted
  non-infringement, unless their counsel has accepted the risk in writing.

## Disclosure

- Embed a machine-readable provenance signal (C2PA or the platform's equivalent) at export.
- Add a human-readable note where the channel expects it: caption, alt text, or a credit
  line. Match the wording to the platform's policy rather than inventing your own.
- In regulated advertising, disclosure may need to precede the claim, not sit in a footnote.
- Never remove provenance metadata to make an asset "look photographic". That is
  misrepresentation, not finishing.

## Cost model

Measure three numbers, not one:

1. **Credits per image** — sticker price of one sample.
2. **Samples per approved asset** — the multiplier nobody budgets for.
3. **Cost per approved asset** = credits per image × samples per approved asset, plus
   review time at the reviewer's loaded rate.

A worked shape: 12 credits per image, 18 samples per approval, 20 minutes of review at a
loaded $90/hour is 216 credits plus $30 of review — and the review usually dominates.

## Cost controls

- Brief before generating: every ambiguity resolved on paper saves a batch.
- Four to eight candidates per direction, scored on three criteria, beats forty unsorted.
- Reuse approved frames as style references instead of re-exploring style per shot.
- Inpaint local defects instead of regenerating the frame.
- Cap generative upscale at 2x; a second pass multiplies both credits and artefact risk.
- Track cost per approved asset weekly; it is the only number that predicts budget.
