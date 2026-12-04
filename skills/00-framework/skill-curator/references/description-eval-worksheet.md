## Description-Eval Worksheet

- Queries: ~20 (8–10 should-trigger, 8–10 near-miss should-not-trigger), realistic phrasing.
- Split: 60% train / 40% validation, fixed across iterations; shuffle once.
- Runs: 3 per query; trigger rate threshold 0.5.
- Rules: fix on train only; validation decides; never add failed-query keywords verbatim; five iterations is usually enough.
