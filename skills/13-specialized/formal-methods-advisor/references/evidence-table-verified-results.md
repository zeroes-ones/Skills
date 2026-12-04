## Evidence Table (verified results)

| Project | Technique | Result | Cost signal |
|---|---|---|---|
| seL4 | Isabelle/HOL proof of C kernel | 74% of recreated memory-safety defects detected; no deviation from spec under stated assumptions | ~23 proof lines/LOC; 20-25 person-years for ~9k lines |
| SPARK (embedded) | Auto-discharge of VCs | 98.76% of 152,927 verification conditions automatic | High but tooling-assisted |
| CompCert | Machine-checked compiler | Csmith found no miscompilations in proven middle-end | Multi-year research project |
| Industry norm | — | — | 10-100× cost overhead vs testing |
