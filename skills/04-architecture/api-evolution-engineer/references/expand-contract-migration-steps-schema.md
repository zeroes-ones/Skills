## Expand-Contract Migration Steps (schema)

1. **Expand:** add new columns/table; dual-write both shapes.
2. **Migrate writers:** all writers emit the new shape; verify with checksums.
3. **Migrate readers:** dual-read (new shape preferred, old fallback) until confident.
4. **Backfill:** populate new columns from old; verify counts and integrity.
5. **Contract:** remove the old columns only after the reader telemetry shows zero usage.
