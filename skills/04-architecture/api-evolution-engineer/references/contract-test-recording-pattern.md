## Contract Test Recording Pattern

1. Capture real requests from logs (sanitize PII).
2. Replay against the evolving API; failures = breakage candidates.
3. Re-record on a schedule (consumer behaviour drifts).
4. Version the recordings with the API version they represent.
