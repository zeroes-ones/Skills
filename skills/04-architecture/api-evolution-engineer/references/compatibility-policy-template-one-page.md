## Compatibility Policy Template (one page)

- Additive by default: new fields/endpoints/parameters with defaults.
- Breaking changes require: consumer inventory + telemetry + deprecation window (announce → warn → remove) + contract tests.
- Windows per consumer class: server weeks-months; mobile/embedded years.
- Removal criteria: migration-rate threshold, not date alone.
- Emergency path: security/legal only; break + notify + postmortem.
