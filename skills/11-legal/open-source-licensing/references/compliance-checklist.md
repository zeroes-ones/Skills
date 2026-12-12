# Compliance Checklist — From Delivery Model to Evidence

Use this after the inventory exists. The checklist is ordered by the question that most often
changes the answer: **how does the software reach the user?**

## Step 0 — Name the delivery model

| Model | What leaves your control | Primary trigger |
|---|---|---|
| SaaS / hosted API | Nothing (no binary) | Network clauses only (AGPL, SSPL, EUPL) |
| Binary / installer | Compiled artifact | Distribution (GPL, LGPL, MPL, notices) |
| Source distribution | Source tree | Distribution + per-file obligations |
| Container image | Image layers, base OS packages | Distribution of everything inside |
| Appliance / device | Firmware or image on hardware | Distribution + GPL-3.0 installation information |
| On-prem software | Artifact installed at customer | Distribution; updates may also count |

Write this down. An obligation analysis without a delivery model is unfalsifiable.

## Step 1 — Attribution and notices

- [ ] `LICENSE` contains the canonical text of the outbound license (unmodified).
- [ ] Every permissive dependency's copyright line and permission text ship with the artifact.
- [ ] Apache-2.0 dependencies' `NOTICE` content is propagated into your NOTICE file.
- [ ] NOTICE is generated from the manifest/SBOM, not hand-edited.
- [ ] The generation command is recorded in the repo (Makefile, script, CI job).
- [ ] A CI check fails when NOTICE is stale relative to the lockfile.
- [ ] Attribution is visible where the product requires it (About screen, docs, distribution).
- [ ] The NOTICE hash is stored with the release artifact.

## Step 2 — Copyleft obligations

For each GPL/AGPL/LGPL/MPL component in a distributed product:

- [ ] The exact license version is recorded (`GPL-2.0-only` ≠ `GPL-2.0-or-later`).
- [ ] The linking/process boundary is documented if a "separate work" claim is made.
- [ ] Corresponding source is available for the whole covered work (GPL/AGPL).
- [ ] A written offer is valid for at least three years (GPL-3.0 §6) and names the exact artifact.
- [ ] Build scripts and installation information are included where GPL-3.0 user products apply.
- [ ] LGPL components allow relinking: object code or a written offer ships with the binary.
- [ ] MPL/EPL modified files are published under the same license.
- [ ] AGPL network users are offered the source (section 13), not just binary recipients.
- [ ] The source offer process has been tested by someone outside engineering.

## Step 3 — Unknowns and exceptions

- [ ] Every `unknown` identifier has an owner and a due date.
- [ ] No `unknown` is older than 30 days.
- [ ] Exceptions record: component, license, use, rationale, approver, expiry.
- [ ] Exceptions are re-reviewed before expiry, not after.
- [ ] Denied licenses fail the build on the default branch.

## Step 4 — Contribution and provenance

- [ ] Contribution policy (CLA or DCO) is published before external PRs are merged.
- [ ] Every external commit has a sign-off or a recorded CLA.
- [ ] Employee contributions have IP assignment covered by employment terms.
- [ ] Vendored code has a recorded upstream URL, version, and retrieval date.
- [ ] Modifications to third-party files are marked ("changes noted" for Apache-2.0).

## Step 5 — Release gate

- [ ] SBOM generated for the artifact (SPDX or CycloneDX).
- [ ] License scan run against the built artifact, not only the source tree.
- [ ] Scan output archived with the release.
- [ ] Policy decision recorded: approved, approved-with-exception, or blocked.
- [ ] NOTICE hash and SBOM hash recorded in the release metadata.

## Per-family quick reference

| Family | Must ship | Must provide on request | Cannot do |
|---|---|---|---|
| MIT/BSD/ISC | Copyright + permission text | — | Sue on patent (no grant) |
| Apache-2.0 | License, NOTICE, change notices | — | Use contributor trademarks |
| MPL-2.0 | MPL text; modified MPL file source | — | Re-license MPL files |
| LGPL-3.0 | LGPL text, notices, relinkable objects | Source of the library | Strip relink ability |
| GPL-2.0/3.0 | License, source or written offer | Corresponding source | Add restrictions |
| AGPL-3.0 | License, source offer to network users | Corresponding source | Hide modifications behind a service |
| SSPL/BUSL/Elastic | Whatever the terms say | Often service source | Call it open source |

## Sign-off block

```
Product:            <name/version>
Delivery model:     <SaaS | binary | source | container | device>
Inventory:          <path/hash>
Unknown count:      <n> (owner: <name>, due: <date>)
Copyleft findings:  <n> (disposition each)
NOTICE hash:        <sha256>
Policy version:     <v>
Approved by:        <name/role/date>
```
