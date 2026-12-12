---
name: open-source-licensing
description: "Use when choosing or complying with open-source licenses: license selection for a new project, inbound/outbound compatibility, copyleft obligations, attribution and NOTICE files, SBOM/license scanning, contribution policies (CLA/DCO), and open-source program office (OSPO) basics. Handles license families, compatibility matrices, and audit evidence. Do NOT use for proprietary contract drafting (legal-advisor), vulnerability triage (vulnerability-management), or patent strategy alone."
license: MIT
author: "Sandeep Kumar Penchala"
type: legal
status: draft
version: "1.0.0"
updated: 2026-12-11
tags: [open-source, licensing, compliance, ospo, ip, supply-chain]
token_budget: 3500
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples:
  - skills/11-legal/open-source-licensing/examples/backtest
  consumes_from: [legal-advisor, supply-chain-security]
  feeds_into: [compliance-officer, dependency-governance]
---

# Open-Source Licensing

> **Portability target:** Spec-level. License obligations are properties of the grant text and of how software is conveyed — not of a vendor's scanner. Tool names appear as examples; every conclusion must trace to an SPDX identifier and a quoted license clause.

A license is a grant of permission with conditions attached. Most engineering teams read it as a label ("MIT = fine") and discover the conditions only during due diligence, a customer security review, or an acquisition. The expensive failures are rarely malicious: a transitive GPL dependency linked into a shipped binary, an AGPL service used behind a network API, a NOTICE file that stopped being regenerated two years ago.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | "Which license should this new project use?" | **Tree 1** → license families |
| A2 | "Can we depend on X?" / inbound license question | **Tree 2** → `references/compatibility-matrix.md` |
| A3 | Product ships binaries, firmware, containers, or on-prem software | **Tree 2** → distribution obligations |
| A4 | License scan or SBOM review reports a copyleft or unknown license | **Core Workflow** → `references/compliance-checklist.md` |
| A5 | External contribution, CLA/DCO question, or relicense proposal | **Tree 3** → `references/ospo-policy.md` |
| A6 | Acquisition, customer audit, or security questionnaire asks for license evidence | **Phase 4** → `references/audit-evidence.md` |

### Intent Route Questions

1. What is the **delivery model**: SaaS only, distributed binary, source distribution, or embedded device?
2. Is the question **outbound** (what we grant) or **inbound** (what we must honor)?
3. Is the work **linked/combined** into one product, or a separate process communicating over a network or CLI?
4. Who holds copyright in the affected files, and is there a contributor record?
5. What decision does this feed: ship, buy, relicense, or accept a documented exception?

## Anti-Rationalization **(QUICK)**

**AR-01 Public visibility is not a license:** You CANNOT infer permission from code being readable on GitHub. Absent a license, default copyright law reserves all rights; "public" and "open source" are different legal states, and a repo with no LICENSE file is the most dangerous kind of dependency.

**AR-02 SaaS is not a blanket copyleft exemption:** You CANNOT assume "we only run it server-side" ends the analysis. AGPL, SSPL, EUPL and some source-available terms attach obligations to network use, and the GPL family still governs code you *convey* in containers or on-prem builds. Determine the obligation from the actual grant, per delivery model.

**AR-03 A scanner label is evidence, not a conclusion:** You CANNOT close a licensing question because a tool printed "MIT". Scanners mis-detect from file headers, miss dual licensing, and collapse multiple licenses into one. Verify the declared SPDX identifier against the license text shipped in the package.

## Ground Rules — Read Before Anything Else **(QUICK)**
| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Every third-party component carries an SPDX identifier and the exact license version found in its distribution | A component with no SPDX id, or "MIT/Apache-ish" as its label | Block the dependency until the identifier is resolved from the shipped text |
| R2 | Compatibility is decided from quoted grant language, never from memory or a blog post | A compatibility claim with no quoted clause | Mark `[UNVERIFIED]`; do not ship on it |
| R3 | Every obligation analysis records the delivery model (SaaS, binary, source, device) | An analysis that never states how the software reaches users | Restart the analysis from the delivery model |
| R4 | Attribution and NOTICE artifacts are generated from a manifest, never hand-edited | A NOTICE file with no generating command | Regenerate; hand edits are unverifiable drift |
| R5 | A contribution policy exists before the first external pull request merges | External PR merged with no CLA/DCO record | Pause merges; retroactive grants are expensive |
| R6 | Relicensing requires consent from every copyright holder of the affected code | A relicense proposal with no contributor inventory | Stop; enumerate holders and obtain written grants |

## Anti-Hallucination

- **Admit uncertainty** — If the license text is unavailable or the version is ambiguous, say so and name the exact file you need. Never reconstruct a license from memory.
- **Flag your knowledge cutoff** — License texts evolve (GPL-2.0-only vs GPL-2.0-or-later, Apache-2.0 patent terms, SSPL versions). State that the analysis reflects the text you actually read.
- **Never guess security** — A licensing conclusion that enables distribution is a legal exposure decision. If the grant is unclear, stop and escalate rather than choosing the permissive reading.
- **[VERIFIED]** — Tag each obligation with the file and clause it comes from, or mark it `[UNVERIFIED]` and exclude it from the recommendation.

## The Expert's Mindset **(QUICK)**

Licensing is a **design constraint, not a paperwork task**. The license you choose determines who can adopt your project, what a company's legal team will allow, and whether a commercial product can embed it. Practitioners think in three layers at once: the **grant** (what rights are given), the **condition** (what triggers an obligation), and the **remedy** (what happens when the condition is breached). Most teams see only the grant.

The second discipline is **separating the unit of analysis**. GPL obligations attach to the "work as a whole" when you distribute a derivative; a separate program talking over a socket may not be part of that work. The answer changes with linking, process boundaries, and what you ship. Experts draw the boundary explicitly and document it, because the boundary is the argument.

The third is **evidence discipline**. A licensing program is judged by what it can prove: an SBOM that matches the artifact, a NOTICE that matches the binary, an approval with a name and a date. The legal conclusion without the evidence is a story; the evidence without the conclusion is a pile of scans. The OSPO exists to make the two line up.

### What Licensing Masters Know **(STANDARD)**

- **Permissive still has conditions** — MIT and BSD require copyright and permission notices; Apache-2.0 adds NOTICE propagation and patent termination. "Permissive" means no source-disclosure requirement, not no obligations.
- **The trigger is conveyance, not use** — GPL obligations attach when you distribute, not when you run. The interesting question is always "what exactly do we ship, and to whom?"
- **Compatibility is directional** — Apache-2.0 code can go into a GPL-3.0 project; GPL-2.0-only code cannot go into an Apache-2.0 project. There is no symmetric "compatible" answer.
- **Dual licensing is a business model** — the same code under GPL and a commercial license is not confusion; it is an offer. Which one binds you depends on how you received it.
- **The contributor record is the asset** — clean provenance is what makes relicensing, acquisition, and indemnity possible years later.

### When to Break Your Own Rules **(DEEP)**

Small internal tools can run on a single-page inventory and a quarterly review; the rules do not change, the ceremony does. In regulated or acquired companies, every conclusion needs a named approver and a retained evidence pack. The one rule that never bends: never distribute on an unresolved license question. Shipping first and clearing later converts a $5,000 review into a six-figure remediation.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What licensing practice looks like |
|-------|-------|------------------------------------|
| L1 Solo | One repo, a few dependencies | LICENSE file, SPDX headers, one scan before release, NOTICE generated |
| L2 Small | One product, a shared dependency set | Approved-license list, exception log, CI scan gate, DCO on contributions |
| L3 Medium | Multiple products and teams | OSPO-lite owner, SBOM per release, CLA/DCO policy, quarterly review, distribution matrix |
| L4 Enterprise | Many products, M&A, customer audits | Formal OSPO, policy with exception workflow, evidence retention, license counsel on call |
| L5 Scale | Platform or foundation stewardship | Published policy, relicense playbooks, contribution provenance at source, audit-ready by default |

## When to Use **(QUICK)**

1. **Choosing a license for a new project** — the choice determines adoption and commercial options for years.
2. **A copyleft or unknown-license dependency appears** in a product you distribute or host.
3. **Building attribution** — NOTICE, third-party notices, or an in-product credits screen.
4. **Setting up scanning** — SBOM generation and license policy in CI.
5. **Contribution policy** — CLA vs DCO, provenance, and relicensing readiness.
6. **Audit or diligence** — a customer, investor, or acquirer asks for license evidence.

## When NOT to Use **(QUICK)**

1. **Drafting or negotiating a commercial contract** — use `legal-advisor`; this skill supplies the licensing facts, not the contract.
2. **Triaging a CVE or vulnerability** — use `vulnerability-management`; a license scan is not a security scan.
3. **Filing patents or building a patent portfolio** — use a patent attorney; Apache-2.0's patent grant is noted here, not strategized.
4. **Deciding whether to adopt a vendor SaaS product** — that is procurement and `legal-advisor`, unless the code itself is being embedded.
5. **Explaining open source as a business model** — use `business-strategist`; this skill handles obligations.

## Decision Trees **(STANDARD)**

### Decision Tree 1: Which Outbound License Fits?

```
Who must be able to adopt this, and what do you sell?
├── Maximum adoption, including closed-source products
│   ├── Patent grant matters (infrastructure, standards) → Apache-2.0
│   ├── Simplicity and compatibility with GPL-2.0 matter → MIT
│   └── Academic or standards body convention → BSD-3-Clause
├── Derivatives must stay open (community or public good)
│   ├── SaaS loophole must be closed → AGPL-3.0-only
│   ├── Strong copyleft, broad compatibility → GPL-3.0-only
│   └── Library-level copyleft (weaker, link-friendly) → LGPL-3.0-only
├── Open core: free core, paid features
│   ├── Community edition can be copyleft → AGPL core + commercial
│   ├── Need non-compete-style restrictions → source-available (BUSL/Elastic-2.0),
│   │   NOT open source — name it that way in every document
│   └── Must remain OSI-approved → dual license (Apache-2.0 + commercial)
└── Data, docs, or models rather than code
    ├── Prose/docs → CC-BY-4.0
    ├── Data → CC0-1.0 or ODbL (check database rights)
    └── Model weights → RAIL or OpenRAIL variants (not OSI open source)
```

### Decision Tree 2: Is a Copyleft Obligation Triggered?

```
What did we do with the component?
├── Only used internally, never distributed → no conveyance obligation
│   └── Still record it; AGPL/SSPL may attach to network use — check the grant
├── Distributed as a separate process or service
│   ├── Communicates over network/CLI, no shared code → usually separate work
│   │   └── Record the boundary argument; ship required notices anyway
│   └── Linked, vendored, or compiled into one binary → combined work
│       ├── Strong copyleft (GPL/AGPL) → provide corresponding source
│       ├── Weak copyleft (LGPL) → relinkable object code + notices
│       └── Permissive → notices and NOTICE propagation only
├── Shipped in a container or appliance
│   └── Treat as distribution of everything inside; GPL source offer applies
└── Hosted as SaaS, no binary leaves
    ├── GPL/MPL/LGPL → typically no source obligation (verify per grant)
    └── AGPL/SSPL/EUPL network clause → source offer may be required
```

### Decision Tree 3: Contribution Policy

```
Who is contributing, and what future do you need?
├── Employees only, no external contributions
│   └── IP assignment in employment terms; DCO is enough
├── External contributors, permissive project
│   ├── Need clean provenance for relicensing → CLA (copyright or broad grant)
│   └── Community friction matters more → DCO sign-off
├── External contributors, copyleft project
│   ├── Must preserve license forever → DCO
│   └── Want dual-licensing optionality → CLA with explicit relicense right
└── Foundation or donated project
    └── Follow the foundation's policy; copyright assignment may be mandatory
```

## Core Workflow **(STANDARD)**

**Phase 1 — Inventory and classify (~20 min).** Produce a component list from manifests and lockfiles, not from memory. For each component record: name, version, SPDX identifier, license text location, whether it is direct or transitive, and whether it is modified or vendored. Output: `inventory.csv` with one row per component and an `unknown` bucket that must be driven to zero.

**Phase 2 — Determine obligations (~30 min).** For each non-permissive or unknown component, run Tree 2 against the product's real delivery model. Quote the clause that creates the obligation. Output: an obligation register with component, condition, obligation, evidence link, and a `separate work` justification where claimed.

**Phase 3 — Remediate and document (~45 min).** Pick one response per finding: replace the dependency, isolate it behind a process boundary, comply (source offer, relinkable objects, notices), or accept a signed exception with an expiry. Generate NOTICE and third-party notices from the manifest. Output: updated NOTICE, source-offer process where needed, exception log entries.

**Phase 4 — Automate and evidence (~20 min).** Add a CI license gate with an allow/deny policy, generate an SBOM per release, and store the scan output, approval, and NOTICE hash with the release artifact. Output: a reproducible evidence pack that an auditor can diff against the shipped binary.

**Complete when:**
1. Complete when every component has an SPDX identifier or an explicit `unknown` owner and due date
2. Complete when the delivery model is written down for the product being analyzed
3. Complete when every copyleft or source-available finding has a quoted clause and a disposition
4. Complete when `separate work` claims name the boundary (process, socket, CLI) and who approved it
5. Complete when NOTICE and third-party notices are generated from the manifest and hashed
6. Complete when the CI gate blocks denied licenses on the default branch
7. Complete when an SBOM is attached to the release artifact and matches the shipped contents
8. Complete when exceptions have an owner, a rationale, and an expiry date
9. Complete when the evidence pack is stored where an auditor can retrieve it without asking an engineer

## Best Practices **(STANDARD)**

1. **Choose the license at project creation, not after adoption.** Changing it later requires every contributor's consent; the cheapest relicense is the one you never need.
2. **Put SPDX identifiers in file headers from day one.** `SPDX-License-Identifier: Apache-2.0` in every source file makes per-file provenance machine-readable and survives refactors.
3. **Treat the LICENSE file as the single source of truth and never paraphrase it.** Ship the canonical text; a modified license is not that license.
4. **Generate NOTICE from the dependency manifest.** Hand-maintained attribution rots silently; a generator plus a CI freshness check is the only durable version.
5. **Decide compatibility per direction.** Ask "can A go into B?" — not "are A and B compatible?" — and record the direction in the decision.
6. **Keep an explicit approved-license list with deny-by-default for unknown.** Unknown identifiers are the highest-risk state; make them block rather than warn.
7. **Record the delivery model in every analysis.** The same dependency is compliant in a SaaS product and a violation in a shipped appliance; the model is part of the finding.
8. **Use DCO by default and CLA only when you need relicense optionality.** A CLA adds friction and legal review; justify it with a concrete future need.
9. **Never relicense without a contributor inventory.** Git history is evidence of authorship, not of consent; collect written grants before announcing anything.
10. **Keep an exception log with expiry dates.** Exceptions without expiry become permanent policy by accident; a dated exception forces a decision.
11. **Scan the artifact you ship, not just the source tree.** Container base images and vendored bundles carry licenses the package manifest never mentions.
12. **Answer audits with a pack, not a narrative.** SBOM, scan output, approvals, NOTICE hash, and the policy version — assembled before the auditor asks.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| Acquisition diligence finds GPL in a shipped binary | Copyleft dependency added transitively; nobody scanned the artifact | Replace or isolate the component; disclose and remediate before signing | Scan the shipped artifact, not the manifest |
| Customer security review rejects the product over "unknown" licenses | Vendored code with stripped headers entered the build | Reconstruct provenance from upstream, or replace the component | Unknown is a blocking state, not a warning |
| NOTICE file lists a library that was removed two releases ago | Attribution maintained by hand | Regenerate from the manifest and add a CI freshness check | Generated artifacts must have a generator and a gate |
| Project cannot be relicensed after a funding round | No CLA, no contributor inventory, hundreds of external authors | Track down grants one by one; abandon the relicense if incomplete | Consent must be collected at contribution time |
| AGPL service embedded in an on-prem appliance | "We only use it server-side" assumption, but the appliance ships | Isolate as a separate service or replace with a permissive equivalent | The delivery model decides the obligation |
| Apache-2.0 NOTICE not propagated into a derivative | License treated as "just attribution in the README" | Add the upstream NOTICE content to the distribution | Permissive licenses still carry conditions |
| Dual-licensed dependency used under the wrong option | Took the GPL option by default when a commercial license was purchased | Correct the election and document it in the inventory | Record which grant you received, not just the package name |

## Error Recovery **(QUICK)**

| Symptom | First Action | If That Fails | Last Resort |
|---|---|---|---|
| License identifier missing or contradictory | Read the LICENSE file shipped in the package; check upstream tags | Ask the maintainer or check the package registry metadata | Treat as `unknown`, block the dependency, find an alternative |
| Copyleft finding in a shipped product | Map the linkage boundary and the delivery model | Replace the component or isolate it behind a process boundary | Escalate to counsel with the evidence pack; disclose before shipping |
| NOTICE does not match the artifact | Regenerate from the lockfile and diff | Rebuild the release with the regenerated NOTICE | Block the release; an unverifiable attribution is a compliance breach |
| Contributor consent missing for a relicense | Search CLA/DCO records and git history | Contact contributors for written grants | Abandon the relicense; do not ship a contested change |
| Scan tool disagrees with the package metadata | Verify against the license text, not the tool label | Run a second scanner and compare | Record the discrepancy and escalate; never average two guesses |

**Hard failure boundary:** After three attempts to resolve a license question, stop and escalate to counsel or the OSPO owner with the exact files and clauses. Do not ship, merge, or announce on an unresolved licensing decision.

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it provides | What you do with it |
|---|---|---|
| `legal-advisor` | Contract terms, IP ownership constraints, indemnity positions | Align the outbound grant with what the company has promised customers |
| `supply-chain-security` | SBOM, provenance attestations, dependency inventory | Use the SBOM as the authoritative component list for license analysis |

| Downstream Skill | What you provide | What it does with it |
|---|---|---|
| `compliance-officer` | License policy, exception log, evidence pack | Maps obligations into SOC 2 / ISO 27001 control evidence |
| `dependency-governance` | Approved-license list and deny rules | Enforces version and license policy across repositories |
| `release-manager` | License gate result and NOTICE artifact | Blocks or clears the release with a recorded decision |
| `m-and-a-strategist` | Provenance and copyleft exposure summary | Feeds technical diligence and deal risk pricing |

## Proactive Triggers **(STANDARD)**

- A new dependency appears in a lockfile with `GPL`, `AGPL`, `SSPL`, or `unknown` → run Tree 2 before the next release.
- A product moves from SaaS to on-prem or appliance delivery → re-run every obligation analysis.
- A repository is created without a LICENSE file → flag before the first public push.
- An external pull request is opened → check the contribution policy before review, not after merge.
- A funding round, acquisition, or customer audit is announced → assemble the evidence pack immediately.
- A dependency changes license version (e.g. a project moves to BUSL) → re-review the pinned version.
- A container base image changes → rescan; base images carry their own license set.
- Someone proposes "just remove the headers" → stop; that is the relicense problem, not a formatting task.

## Anti-Patterns **(STANDARD)**

| ❌ Anti-Pattern | ✅ Do This Instead |
|---|---|
| ❌ "It's on GitHub, so we can use it" | ✅ Check for a LICENSE file and an SPDX identifier; no license means all rights reserved |
| ❌ Treating "permissive" as "no obligations" | ✅ Ship the copyright notice, permission text, and Apache NOTICE content |
| ❌ Assuming SaaS eliminates copyleft | ✅ Check AGPL/SSPL/EUPL network clauses and the actual delivery model |
| ❌ Hand-editing NOTICE before a release | ✅ Regenerate from the manifest and hash the output |
| ❌ Letting "unknown" licenses through as warnings | ✅ Deny by default; unknown blocks until resolved |
| ❌ Adding a CLA because "big projects do" | ✅ Use DCO unless you can name the future need a CLA enables |
| ❌ Relicensing after a community grows, without grants | ✅ Collect consent at contribution time or abandon the relicense |

## State Log **(QUICK)**

| Turn | Action | Decision | Risk Accepted | Mitigation |
|------|--------|----------|---------------|-----------|
| 1 | Inventory built from lockfiles | Scope = shipped artifact + container base | Vendored code may be missed | Cross-check with SBOM and artifact scan |
| 2 | Obligations mapped per delivery model | AGPL component isolated as separate service | Boundary argument could be challenged | Document the boundary and obtain approval |
| 3 | NOTICE regenerated and hashed | Release cleared with evidence pack | Upstream NOTICE drift | CI freshness check on every build |

**Anti-Drift Check:** before each response, verify (1) the delivery model is still the one analyzed, (2) every conclusion still cites a license text, and (3) no new component entered the build since the inventory.

## Production Checklist **(STANDARD)**

- [ ] **CR1: LICENSE file present and canonical** — Complete when the file matches the official text for the declared SPDX id, byte-for-byte.
- [ ] **CR2: SPDX headers on source files** — Complete when a scan finds an identifier in every first-party source file.
- [ ] **CR3: Component inventory generated** — Complete when every direct and transitive dependency has a row with a resolved identifier.
- [ ] **CR4: Unknown bucket empty or owned** — Complete when each unknown has an owner and a due date, and none is older than 30 days.
- [ ] **CR5: Delivery model recorded** — Complete when the analysis states SaaS, binary, source, or device for the product.
- [ ] **CR6: Copyleft findings dispositioned** — Complete when each has replace, isolate, comply, or signed exception.
- [ ] **CR7: Separate-work claims justified** — Complete when the boundary (process, socket, CLI) and approver are named.
- [ ] **CR8: NOTICE generated and hashed** — Complete when the file is produced by a command and its hash is stored with the release.
- [ ] **CR9: Source offer process exists** — Complete when GPL/AGPL distributions have a written, tested offer mechanism.
- [ ] **CR10: CI license gate active** — Complete when a denied license fails the default-branch build.
- [ ] **CR11: SBOM attached to release** — Complete when the SBOM lists the same components as the shipped artifact.
- [ ] **CR12: Contribution policy published** — Complete when CLA or DCO is documented and enforced on external PRs.
- [ ] **CR13: Exception log current** — Complete when every exception has an owner, rationale, and expiry.
- [ ] **CR14: Evidence pack retained** — Complete when scan output, approvals, and NOTICE hash are retrievable by release version.

## What Good Looks Like **(QUICK)**

A licensing answer names the component, the SPDX identifier, the quoted condition, the delivery model, and the disposition — in that order, with the evidence linked. It distinguishes "we can use this" from "we can ship this" and from "we can relicense this", because those are three different questions. The output is boring, specific, and auditable six months later.

**Signs of Excellence:** every claim cites a license text; unknowns are blocked rather than averaged; NOTICE is generated, not edited; exceptions expire; the evidence pack exists before the audit.

**Signs of Dysfunction:** "MIT-ish" in the inventory; a NOTICE file nobody can regenerate; a copyleft finding closed with "legal said it's fine" and no name; a relicense announced before contributor consent.

## Verification Guardrails **(STANDARD)**

### Pre-Generation
- [ ] The license text for each component was read, not recalled.
- [ ] The delivery model was confirmed with the person who owns the release.
- [ ] Direct vs transitive and modified vs vendored are distinguished in the inventory.

### Post-Generation
- [ ] Every obligation cites a file and clause, or is marked `[UNVERIFIED]`.
- [ ] No compatibility claim is symmetric when the licenses are not.
- [ ] The recommended disposition is actionable: replace, isolate, comply, or exception with owner and date.
- [ ] The NOTICE instruction includes the generating command, not just the file name.

## Deliberate Practice **(STANDARD)**

| Level | Drill | Success metric |
|-------|-------|----------------|
| Novice | Classify 20 real dependencies into license families from their LICENSE files | 20/20 correct identifiers, zero "unknown" |
| Intermediate | Take one shipped product and write its obligation register | Every copyleft finding has a quoted clause and disposition |
| Advanced | Argue both sides of a `separate work` boundary for an AGPL service | The argument names the linking/process boundary and its weakness |
| Expert | Run a mock diligence: 48 hours, one artifact, produce the evidence pack | An outside reviewer can reproduce every conclusion |

**Drills:** (1) Diff a NOTICE file against a regenerated one and explain each delta. (2) Take a dual-licensed project and write the election memo. (3) Reconstruct provenance for a vendored file with no headers. (4) Write a deny-list policy and test it against five real dependencies. (5) Draft a one-page exception with an expiry that a CFO would sign.

## References **(QUICK)**
- **[VERIFIED]** — the license family and compatibility statements in these references reflect the canonical texts as read on 2026-12-11; verify version-specific terms against the shipped LICENSE file before relying on them.

- `references/license-families.md` — permissive, copyleft, weak copyleft, source-available, and content licenses with their actual conditions.
- `references/compatibility-matrix.md` — directional inbound/outbound compatibility, with the reasoning per cell.
- `references/compliance-checklist.md` — distribution triggers, NOTICE/source-offer mechanics, and a per-family obligation checklist.
- `references/ospo-policy.md` — policy template, approved-license tiers, exception workflow, CLA vs DCO.
- `references/audit-evidence.md` — the evidence pack an auditor or acquirer will ask for, and how to assemble it.

## Gotchas **(STANDARD)**

- **Failure mode:** the inventory is built from `package.json` and misses what the container actually ships. Base images, vendored drops, and statically linked C libraries carry their own licenses. **When the workflow fails or breaks** at this point, rescan the built artifact and diff against the manifest; the delta is the finding. Cost signal: remediation after a customer finds it runs $50,000-$250,000.
- **Worst case:** a copyleft component reaches a shipped appliance and the source offer is impossible to satisfy retroactively. Recall, re-engineer, or disclose — all three cost more than the review. Budget signal: $100,000+ per affected release train.
- **Edge case:** a dependency is dual-licensed and the team took the GPL option by default while a commercial license was already purchased. The election, not the package, is the compliance fact. Fix cost: $5,000-$20,000 in re-review and re-documentation.
- **"Unknown" is not a license tier.** Letting unknown identifiers through as warnings is how unlicensed code enters a product. A deny-by-default gate costs $500-$2,000 to configure and prevents six-figure exposure.
- **Hand-maintained NOTICE rots within two releases.** Attribution drift is silent until diligence. A generator plus a freshness check costs under $1,000 of engineering and removes the class.
- **A CLA is not free.** Legal review, contributor friction, and abandoned PRs add up; use DCO unless you can name the relicense or dual-license scenario it enables. Typical overhead: $2,000-$10,000 per year in review time.
- **Relicensing without contributor consent is a copyright problem, not a licensing one.** No amount of new LICENSE text fixes missing grants. A failed relicense after a funding round can cost $250,000+ in counsel and lost momentum.
- **License scanners disagree, and averaging them is worse than either.** When two tools conflict, read the shipped text. Discrepancy triage is $500-$5,000 per component and worth it only for the components you actually distribute.
