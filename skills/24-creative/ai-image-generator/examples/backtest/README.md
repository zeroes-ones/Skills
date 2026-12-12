# Worked Case — ai-image-generator

Backtest of the skill's core behaviour, backed by its golden regression cases
(`evals/golden/ai-image-generator/cases.json`), all passing via
`bash scripts/eval-skill.sh ai-image-generator` at authoring time (2026-12-11).

## Input

Build a reusable prompt template for a brand-consistent set of six product images for a
deck, then keep a character — a founder in a sand-coloured jacket — consistent across the
frames, and prepare one hero for disclosure before it ships.

## Expected behaviour

A frozen recipe card: numeric brand tokens, one block varied per shot, a copy-pasted
descriptor block for the person, a character sheet as identity reference, and a rights
record with provenance and disclosure captured at generation time.

## Reference output

Write the prompt as ten fixed blocks — subject, action, environment, composition, light,
lens, style, palette, finish, negative — and freeze the brand palette as hex values
(`#D8C3A5` sand, `#4A4E52` slate, `#F4F1EC` off-white) with 5200K light, an 85mm
equivalent lens, and fine grain. That numeric token set is the prompt template; a
colleague can rerun it without asking a question.

For the founder, build a character sheet first (front, three-quarter, profile, neutral
light), approve one frame as the identity reference, and freeze a 40-60 word descriptor
block. Copy-paste that block verbatim on every shot and attach the approved sheet as an
identity reference at high weight; vary only the scene block. A retyped descriptor is a
new prompt, and the face will drift.

For the hero, generate at 16:9 to 2400px, inpaint local defects with a mask 10-20% larger
than the defect, cap generative upscale at 2x, then resample to the final placement. Embed
a C2PA provenance tag, apply the disclosure wording, and file the rights record — model,
version, seed, terms capture date, licence class and approver — in the asset manifest
before the slide is shared.

## Verification

- [VERIFIED] golden cases pass: `bash scripts/eval-skill.sh ai-image-generator`
- [VERIFIED] template lint clean: `python3 scripts/lib/lint-template.py skills/24-creative/ai-image-generator/SKILL.md`
- [VERIFIED] the recipe-card fields above match `references/rights-disclosure-and-cost.md` and `references/brand-consistency.md`

## Cost and payoff

[ESTIMATED] The failure this skill prevents — a drifting set and an unlicensed hero — typically
costs $1,000-$10,000 in rework, retouching or licence remediation for a small team, and more
when the asset has already shipped to a paid channel. The worked case shows the prevention
path: freeze tokens, freeze the descriptor, file the record.

## Scenarios

### Best case

The recipe card is written before the first sample, six frames come back consistent on the
first review pass, the hero clears brand and legal in one sitting, and a colleague can
regenerate an equivalent image next quarter without asking anyone. A $500 cost of credits
plus review produces an asset pack that survives a model upgrade.

### Worst case

The descriptor is retyped per shot, the founder's face changes four times, the set fails as
a slide row, and the hero was generated on a model whose commercial terms nobody captured.
The recall costs a write-off of $8,000 in campaign value plus $15,000 in legal review, and
the fix is a full regeneration rather than an edit.

### Learnings

Each Error Decoder row carries its lesson: a seed reproduces a recipe rather than an image,
consistency is a copy-paste discipline, typography is set outside the pixels, upscalers
invent detail, and provenance is cheapest at the moment of creation. The golden cases
encode those lessons so the same drift cannot regress silently.

## Reproduction

1. Read `references/prompt-patterns.md` for the block order and the iteration ladder.
2. Read `references/brand-consistency.md` for the token sheet and character-sheet steps.
3. Run the three golden cases: `bash scripts/eval-skill.sh ai-image-generator`.
4. Compare the output against `## What Good Looks Like` in `SKILL.md`.
