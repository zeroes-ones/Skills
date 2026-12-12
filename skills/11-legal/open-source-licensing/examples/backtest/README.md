# Worked Backtest — Copyleft in a Shipped Appliance

A 60-person B2B SaaS company ("Fieldnote") sells a web app plus an on-prem appliance image for
customers who cannot send data to the cloud. The web app is `AGPL-3.0-only` (open core), the
appliance is the same code shipped in a container. A new PDF-export feature was built in a hurry
by a contractor.

## What the inventory found

| Component | Version | SPDX id | Path | Delivery |
|---|---|---|---|---|
| `pdf-forge` | 3.4.1 | `GPL-2.0-only` [VERIFIED from shipped LICENSE] | vendored in `vendor/pdf-forge/`, compiled into the export service | appliance + web |
| `chart-kit` | 8.2.0 | `MIT` [VERIFIED] | npm dependency | appliance + web |
| `notify-lib` | 1.9.3 | `Apache-2.0` [VERIFIED] | npm dependency, carries a `NOTICE` | appliance + web |
| `legacy-codec` | 0.9.0 | `unknown` — headers stripped [VERIFIED absence] | static library in appliance build | appliance only |
| `base-image` | `debian:12-slim` | mixed (GPL/LGPL per package) | container base | appliance only |

Two findings dominated: `pdf-forge` (GPL-2.0-only) compiled into a service that is part of the
shipped appliance, and `legacy-codec` with no identifiable license.

## The analysis that mattered

**Finding 1 — `pdf-forge` in the appliance.** The service is compiled into the same image and
loaded in-process by the export worker. Under the combination test this is a combined work, so
distributing the appliance triggers GPL-2.0-only source obligations for the covered work. The team
first argued "it's a separate microservice". The process boundary was real in production but the
build linked the library into the worker binary — the argument failed on the artifact, not on the
architecture diagram.

**Finding 2 — `legacy-codec` unknown.** No LICENSE file, stripped headers, no upstream URL. Under
policy, unknown is a blocking state. A `$5,000` provenance investigation (contractor interview,
package hash search, upstream archaeology) failed to identify a grant. It was replaced with an
MIT-licensed decoder; engineering cost `$12,000` and two weeks.

**Finding 3 — `notify-lib` NOTICE.** Apache-2.0 was on the approved list, but its NOTICE content
had never been propagated. The appliance's NOTICE file was hand-maintained and missing two other
components as well.

## What was done

1. `pdf-forge` was replaced with an Apache-2.0 renderer over three sprints (`$38,000` engineering).
   The alternative — publishing the appliance's corresponding source — was rejected by product
   because the appliance embeds customer-specific configuration and the source offer would have
   exposed internal service code beyond the GPL-covered work.
2. `legacy-codec` was replaced; the appliance was rebuilt and re-scanned.
3. NOTICE was regenerated from the SBOM with `make notice`; the `notify-lib` NOTICE block and all
   transitive attributions were added. CI now fails when `make notice` produces a diff.
4. A license gate was added: Green auto-pass, Yellow requires OSPO review, Red and unknown fail
   the build. The `pdf-forge` incident is now a regression test fixture.
5. The exception log was seeded with a dated exception for the Debian base image's GPL utilities
   (build tooling only, not distributed as part of the covered work).

## Best case

The scan catches `pdf-forge` at the pull-request stage, before the feature ships. Cost: one
afternoon of review plus a `$1,000` license consultation, and the team chooses an Apache-2.0
renderer from the start. No customer is ever exposed, and the appliance source-offer question
never arises.

## Worst case

The feature ships to 40 appliance customers, one of whom is acquired by a company that runs
diligence. The acquirer's counsel finds GPL-2.0-only code compiled into a distributed binary with
no source offer. Remediation, disclosure, and deal delay are estimated at `$250,000+`, and the
company must either publish corresponding source for the export worker or recall and rebuild every
appliance in the field. The contractor who wrote the feature is long gone, so the boundary
argument cannot be reconstructed from memory.

## Cost and outcome

| Item | Cost |
|---|---|
| Replacement engineering (`pdf-forge`) | `$38,000` |
| Unknown-provenance investigation and replacement | `$17,000` |
| NOTICE regeneration and CI gate | `$3,500` |
| Delayed appliance release | 6 weeks |
| Customer-visible incident | none |

## Learnings

- **The artifact decides, not the architecture diagram.** A process boundary that exists in
  production but not in the build is not a boundary. Scan what you ship.
- **`unknown` is the most expensive license.** It has no owner, no terms, and no defensible answer
  in a questionnaire; resolve or replace it before it reaches a release.
- **NOTICE is a generated artifact.** The moment it is hand-maintained, it is already wrong; the
  only durable fix is a generator plus a CI freshness check.
- **Open-core products have a second audience.** A company that ships AGPL outbound can still
  violate inbound GPL-2.0-only; outbound strategy does not exempt you from inbound obligations.
- **A `$3,500` gate would have prevented a `$55,000` remediation.** The cheapest licensing work is
  the check that runs before merge, not the audit that runs after distribution.
