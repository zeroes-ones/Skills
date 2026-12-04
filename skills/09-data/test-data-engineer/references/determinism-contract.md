## Determinism Contract

seed + generator version + template version → identical dataset. Test: regenerate twice, byte-compare (or semantic-compare for unordered stores). Fixtures immutable at runtime; tests clone-then-mutate.
