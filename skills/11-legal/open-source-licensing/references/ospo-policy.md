# OSPO Policy Template — Tiers, Exceptions, Contributions

An open-source program office is a **decision system**, not a legal review queue. This template is
written to be adopted by a 20-person startup and still hold at 2,000 engineers; scale the ceremony,
not the rules.

## 1. Purpose and scope

The policy governs (a) code the organization **consumes**, (b) code the organization
**distributes**, and (c) code employees **contribute upstream**. It applies to every repository
that ships to a customer or runs in production, including container base images and vendored
drops.

Out of scope: marketing use of open-source names, sponsorship decisions, and foundation membership
(handled separately).

## 2. Roles

| Role | Owns | Does not own |
|---|---|---|
| OSPO owner | Policy, exception log, audit pack, training | Product deadlines |
| License reviewer | Component-level analysis, compatibility calls | Contract negotiation |
| Engineering owner | Inventory accuracy, remediation work | Policy exceptions |
| Counsel | Novel combinations, disputes, litigation risk | Routine approvals |
| Release manager | Gate enforcement per release | Policy content |

One named human must own the exception log. Shared ownership means no ownership.

## 3. Approved-license tiers

| Tier | Licenses | Rule |
|---|---|---|
| **Green** | MIT, BSD-2/3-Clause, ISC, Apache-2.0, MPL-2.0, CC0, Unlicense | Auto-approved with attribution obligations met |
| **Yellow** | LGPL-2.1/3.0, EPL-2.0, CDDL, MPL with modification | Approved for defined uses; review the linkage boundary |
| **Red** | GPL-2.0/3.0, AGPL-3.0, SSPL, BUSL, Elastic-2.0, Commons-Clause | Denied by default; exception required before use |
| **Unknown** | No SPDX id, conflicting files, stripped headers | Blocked; resolve the identifier first |

Rules that make the tiers real:
- Deny by default for anything not in Green.
- The scanner's label is an input; the reviewer confirms against the shipped text.
- Red does not mean "never" — it means "a named human accepted a documented risk".

## 4. Exception workflow

An exception request must contain all seven fields; incomplete requests are returned, not
interpreted.

1. **Component** — name, version, SPDX id, upstream URL.
2. **Use** — linked, vendored, subprocess, container base, build tool only.
3. **Delivery model** — SaaS, binary, source, container, device.
4. **Why** — what breaks if this is denied (concrete alternative and its cost).
5. **Risk** — the specific obligation and what would breach it.
6. **Mitigation** — isolation, source-offer process, replacement plan, or accepted exposure.
7. **Expiry** — a date, not "until further notice".

Approval authority: OSPO owner for Yellow, OSPO owner + counsel for Red, executive owner for a
Red component in a shipped product. Log every decision in the exception register.

## 5. Outbound license selection

Default to the most permissive license that still protects the intended business model:

| Intent | Default |
|---|---|
| Maximum adoption, infrastructure | Apache-2.0 |
| Maximum adoption, simplicity | MIT |
| Library others embed | Apache-2.0 or MIT |
| Derivatives must stay open | GPL-3.0-only or AGPL-3.0-only |
| Open core with paid features | AGPL core + commercial (dual license) |
| Source-available commercial | BUSL/Elastic — labeled source-available, never "open source" |

A license change requires: contributor inventory, written grants, a public rationale, and a dated
effective version. Never relicense a release retroactively.

## 6. Contribution policy — CLA vs DCO

| | DCO | CLA |
|---|---|---|
| Mechanism | `Signed-off-by` certifying the right to contribute | Signed agreement granting copyright or broad license |
| Friction | Low | Higher; some contributors refuse |
| Enables relicense / dual license | No (needs every author) | Yes, if the CLA grants it |
| Best for | Permissive community projects | Projects with commercial optionality |
| Failure mode | Cannot relicense later without hunting authors | Contributor drop-off and legal review load |

Choose DCO unless you can name the concrete future need a CLA enables. If you choose a CLA, state
the relicense right explicitly — a CLA that does not grant it provides no optionality.

## 7. Employee participation

- Contributions to upstream projects require manager approval when they touch work time or
  company IP.
- Never contribute code copied from a customer or a proprietary repository.
- Never accept a license term personally on behalf of the company.
- Disclose conflicts (maintainer roles, paid advisory) to the OSPO.

## 8. Review cadence and metrics

| Cadence | Activity |
|---|---|
| Per release | License gate, SBOM, NOTICE hash, exception check |
| Monthly | Unknown bucket review; exception expiry review |
| Quarterly | Policy review; top denied licenses; remediation burndown |
| Annually | Full audit simulation; policy version bump; training refresh |

Useful metrics: unknown components (target 0), mean age of unknowns, exceptions past expiry
(target 0), releases with SBOM (target 100%), time to clear a Yellow review, and relicense
readiness (percentage of code with recorded contributor consent).

## 9. Policy anti-patterns

- A Green/Yellow/Red list with no owner and no exception log — it is decoration.
- A CLA adopted "because Google does" with no relicense right — cost without benefit.
- Exceptions with no expiry — they become permanent policy by accident.
- Scanning only the source tree — the shipped artifact is the legal object.
- Calling source-available code "open source" in customer-facing material.
