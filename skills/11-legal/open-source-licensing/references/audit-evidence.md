# Audit Evidence — What Diligence Actually Asks For

An auditor, customer security team, or acquirer is not asking "are you compliant?" They are asking
"show me, for this artifact, that you knew what was in it and honored the terms." The evidence
pack is the answer, and it must be reproducible without an engineer on the call.

## The pack, by release

| # | Artifact | Format | Proves |
|---|---|---|---|
| 1 | SBOM | SPDX 2.3 JSON or CycloneDX 1.5 JSON | What the artifact contains |
| 2 | License inventory | CSV with SPDX ids, direct/transitive, modified flag | You resolved each component |
| 3 | Scan output | Raw tool report + tool version + ruleset version | The gate ran and what it saw |
| 4 | Policy decision | approved / approved-with-exception / blocked | A human decided |
| 5 | NOTICE | Generated file + SHA-256 | Attribution matches the artifact |
| 6 | Source offer | URL or written offer text with validity window | Copyleft obligations are satisfiable |
| 7 | Exception log | Register extract for this release | Accepted risks are owned and dated |
| 8 | Contribution record | CLA/DCO evidence for external commits | Provenance is intact |
| 9 | Build provenance | Attestation or signed build log | The SBOM describes *this* build |

Store the pack keyed by release version, not by date. An auditor asks "release 4.2.1", not
"last quarter".

## Reproducibility test

The pack passes when a reviewer who has never met the team can:

1. Take the shipped artifact and regenerate the SBOM.
2. Diff the regenerated SBOM against the stored one and explain every delta.
3. Recompute the NOTICE hash and match it to the release metadata.
4. Find the approval for every non-Green component in that SBOM.
5. Confirm the source offer is reachable and names the same version.
6. Identify the policy version in force at build time.

If any step requires asking an engineer, the pack is incomplete.

## SBOM notes

- Generate from the **built artifact** (container image, installed tree), then reconcile with the
  source manifest. Differences are findings, not noise.
- Include license fields per component; an SBOM without licenses answers the wrong question.
- Record the SBOM format version and the generator version.
- Keep the SBOM immutable once attached to a release; corrections get a new release.
- Never hand-edit an SBOM. Regenerate.

## Evidence for copyleft distributions

| Obligation | Acceptable evidence |
|---|---|
| Corresponding source | Tarball or repository tag, hash recorded, build instructions included |
| Written offer (GPL-3.0 §6) | Dated offer text naming the artifact, valid ≥3 years |
| Installation information | Documented scripts/keys for user products |
| LGPL relinking | Object files or offer, plus the relink instructions |
| AGPL network offer | Reachable source-download endpoint for network users |
| MPL/EPL modified files | Published file diff or repository path |

## Common gaps that fail diligence

- SBOM generated from `package-lock.json` while the container ships a different base image.
- NOTICE regenerated at release but not committed; the next build silently reverts it.
- Exception log entries with no expiry or no approver name.
- Source offer page that 404s or offers the wrong version.
- CLA records kept in a vendor tool no one exported before the acquisition.
- Scan output without the tool version — unreproducible and therefore unpersuasive.
- "We use only permissive licenses" asserted in a questionnaire with no SBOM behind it.

## Questionnaire answer pattern

For each question, answer in three parts: **claim**, **evidence pointer**, **scope limit**.

```
Q: Do you ship any GPL/AGPL code?
A: No GPL or AGPL component is present in release 4.2.1 as shipped.
   Evidence: SBOM sha256:…, scan report sha256:…, exception log (0 entries).
   Scope: applies to the container image; build-time-only tools are listed separately.
```

The scope limit is what makes the answer defensible. An unqualified "no" is the answer that turns
into a finding when a transitive component is discovered.

## Retention

- Keep release evidence for the life of the product plus the contractual/statutory period
  (commonly 3-7 years; legal sets the number).
- Keep **contributor consent records** indefinitely — they are the asset that makes relicensing
  and acquisition clean.
- Keep superseded policies with effective dates; an auditor needs the policy that was in force.
- Store hashes, not just files, so tampering and drift are detectable.

## Evidence pack index (copy into each release)

```
release:        <product>-<version>
built_at:       <ISO-8601>
policy_version: <v>
sbom:           sbom.spdx.json         sha256:<hash>
inventory:      inventory.csv          sha256:<hash>
scan:           scan-report.json       tool:<name@version> ruleset:<version>
notice:         NOTICE                  sha256:<hash>
decision:       approved | exception   approver:<name> date:<ISO-8601>
source_offer:   <url or offer id>
exceptions:     <n>  (ids: ...)
provenance:     <attestation id>
```
