## Subsetting Algorithm Sketch (dependency-aware)

1. Sample roots (customers) stratified by size class.
2. Walk FKs from roots: orders → items → payments (whole transactions).
3. Verify: zero orphans; fan-out distribution within tolerance; referential constraints re-checkable.
