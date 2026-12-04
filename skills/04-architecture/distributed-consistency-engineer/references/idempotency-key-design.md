## Idempotency Key Design

- Client mints a UUID per operation attempt; the same logical operation reuses the key across retries.
- Server stores key → response in the same transaction as the effect (or a dedicated store with the same durability).
- Same key replay returns the stored response (200) without reprocessing.
- Key scope: per endpoint + per logical operation; document the scope in the API contract.
