1. Inventory every file; label the four payload channels: frontmatter, body, bundled files, documentation examples.
2. Adversarially read instructions; quote anything that hides actions, disables safeguards, or triggers on hidden input.
3. Hidden-character pass: zero-width, Unicode tags (consecutive runs > 10 are critical), bidi overrides.
4. Network and credential pass: URLs, `curl`, `requests`, `fetch`, redirects, hardcoded keys.
5. `allowed-tools` review against the deployment host's semantics.
6. Sandbox run (no network) per script; compare output to stated purpose.
7. Verdict: block / conditional / approve, each with evidence and provenance (version, hash, reviewer).
