# Dataset Curation — Provenance, Dedup, Decontamination, Splits

The dataset is the product. A 2,000-example set with verified labels, no near-duplicates and
a cluster-held-out split beats 50,000 scraped rows on every axis that matters.

## 1. Provenance and Rights

Record for every source: origin, collection date, consent/lawful basis, license, and whether
it contains third-party content. Check before training, not after:

- **Base-model license** — commercial use, attribution, acceptable-use clauses, output
  restrictions, redistribution of derivatives.
- **Teacher-output terms** — many hosted providers restrict using outputs to train a
  competing model. Read the terms; log the decision and the reviewer.
- **User data** — support transcripts and emails carry PII and possibly special-category data.
  Scrub, minimize, and define retention before the first export.
- **Scraped content** — copyright and site terms; prefer licensed or first-party corpora.
- **Synthetic data** — generated rows inherit the teacher's terms and the generator's biases.

## 2. Deduplication

Near-duplicates inflate eval scores and cause memorization. Run all three levels:

1. **Exact** — normalized hash (lowercase, whitespace-collapsed) per example and per
   completion. Expect 2–10% exact duplicates in raw exports.
2. **Near** — MinHash with 5-gram shingles, Jaccard threshold ~0.8; or SimHash with Hamming
   distance ≤3. Typical reduction on ticket data: 15–35%.
3. **Semantic** — embed and cluster; review clusters where >5 examples share a template.
   Template families are the most common leak path.

Log before/after counts. A dataset card that says "12,400 rows" without the post-dedup count
is not a dataset card.

## 3. Decontamination Against Eval Sets

- Build 13-gram sets from every eval and benchmark file you will report on.
- Flag any training example sharing a 13-gram with an eval item; drop or quarantine.
- Also check *templates*: identical system prompts, JSON skeletons and instruction preambles
  leak task identity even when wording differs.
- Re-run decontamination whenever either side changes; a stale report is not evidence.
- Keep a `contamination-report.json` with thresholds, counts and the dropped IDs.

## 4. PII and Safety Scrub

Pipeline order matters: detect before dedup (so duplicates of PII are all caught), then scrub,
then re-scan.

- Regex layer: emails, phones, national IDs, card-like digit runs, IPs, URLs with tokens.
- NER layer: names, addresses, organizations, dates of birth, medical terms.
- Secret layer: API keys, bearer tokens, connection strings, private keys.
- Manual audit: 100 random rows read by a human; record the residual rate.
- Replace with stable placeholders (`[EMAIL]`, `[PERSON_1]`) rather than deleting, so the
  example keeps its shape; keep a mapping only if the task requires re-identification.
- Re-scan the final file; report counts by category.

## 5. Label Quality

- Write the guideline before annotating; include 10 canonical examples with rationale.
- Double-annotate a 10% sample; compute Cohen's kappa (target ≥0.80, acceptable ≥0.70).
- Adjudicate disagreements and fold the rulings back into the guideline.
- Measure inter-annotator agreement *per label category*; a global 0.85 can hide a 0.4 category.
- Watch for label leakage: the answer present in the input, or the label inferable from the
  template rather than the content.
- Prefer fewer, cleaner examples. 800 verified rows beat 8,000 unverified ones.

## 6. Format and Masking

- Match the **exact chat template** used at inference, including system message and special
  tokens. A template mismatch at training time is a silent quality tax.
- Train on **completion tokens only**; mask the prompt. Verify by decoding one example.
- Handle truncation explicitly: drop, or truncate with a marker. Silent mid-sentence cuts
  teach incomplete answers.
- Sequence packing is fine only when attention is masked across example boundaries; otherwise
  examples bleed into each other.
- Keep a `raw/` and a `rendered/` copy so template changes can be re-rendered without
  re-annotating.

## 7. Splits

| Split | Method | Typical size | Purpose |
|---|---|---|---|
| Train | Remaining clusters | 70–80% | Optimization |
| Dev | Held-out clusters | 10–15% | Early stopping, config choice |
| Test | Held-out clusters, frozen | 10–15% | Final gate; touched once |
| Regression | General/replay set | 5–10% mixed in | Forgetting check |
| Safety | Fixed adversarial suite | 100–500 prompts | Refusal/behavior check |

Split by **cluster, customer or time** — never by random row. A random split on near-duplicate
tickets leaks the same issue into train and test. For temporal tasks, hold out the most recent
period so the eval reflects deployment.

## 8. Distribution Checks

- Length distribution of completions: a mean shift of 2× between train and eval predicts
  verbosity drift.
- Task balance: the dominant task will crowd out the others; cap per-task counts or use
  temperature-based sampling.
- Refusal rate in training data: too many refusals teach over-refusal; too few erode safety.
- Language mix: if production is 30% non-English, training on 2% non-English regresses it.
- Duplicate prompts with contradictory labels: find and resolve before training.

## 9. Size Heuristics

| Task | Clean examples | Method |
|---|---|---|
| Narrow extraction, fixed schema | 150–500 | LoRA r≤8, 1–2 epochs |
| Style/tone adaptation | 300–1,000 | LoRA r=8–16 |
| Domain task skill | 1,000–10,000 | LoRA/QLoRA r=16–32 |
| Multi-task behavior | 10,000–50,000 | SFT with task balancing |
| Preference alignment | 1,000–10,000 pairs | DPO after SFT |

These are starting points, not guarantees. The binding constraint is label quality, not count.

## 10. Dataset Card (minimum fields)

```
name, version, hash
sources[]: origin, date, license, consent basis
counts: raw / after dedup / after scrub / train / dev / test
dedup: method, threshold, removed count
decontamination: eval sets, n-gram size, flagged count
pii: categories, detector versions, residual audit rate
labels: guideline version, annotators, kappa, adjudication notes
template: chat template hash, system prompt, masking rule
splits: method, cluster key, date range
known gaps: languages, task slices, edge cases not covered
```

## Common Defects

- **Template monoculture** — 90% of rows share one instruction preamble; the model learns the
  preamble, not the task.
- **Answer-in-input** — the completion is extractable from the prompt; the model learns to copy.
- **Silent dedup** — a vendor "cleaned" the data but the counts are not reproducible.
- **Eval in train** — the same export supplied both files, and nobody diffed them.
- **Label drift** — guidelines changed mid-project with no version bump; kappa computed across
  incompatible label sets.
