---
name: test-data-engineer
description: "Use when building test data infrastructure: synthetic data generation that preserves production shape, anonymization with re-identification resistance, referential integrity across environments, seed data versioning, data subsetting, or PII-safe fixtures. Handles distribution-faithful synthesis, subsetting strategies and privacy-safe pipelines. Do NOT use for production data pipelines (data-engineer), database schema design (database-designer), or property-test generators (property-based-testing-engineer)."
author: "Sandeep Kumar Penchala"
type: data
status: active
version: "1.0.0"
updated: 2026-12-03
tags: [test-data, synthetic-data, anonymization, subsetting, fixtures, pii, determinism]
license: MIT
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples:
  - skills/09-data/test-data-engineer/examples/backtest
  consumes_from: [gdpr-privacy, database-designer, data-labeling-engineer]
  feeds_into: [qa-engineer]
token_budget: 3500
workflow:
  artifacts:
    inputs: [production-schema, data-classification, test-requirements]
    outputs: [test-data-plan]
  completion:
    criteria:
      - "Generation strategy is chosen per data class (synthetic, subsetted, masked) with rationale"
      - "Synthetic data preserves the production distributions the tests need, stated explicitly"
      - "PII classification is complete; no raw PII reaches non-production environments"
      - "Referential integrity holds across generated and subsetted entities"
      - "Fixture versioning and determinism rules are defined (seeded, reproducible)"
    evidence: required
  escalate_to: [human-gate]
---

# Test Data Engineer

> **Portability target:** Spec-level. This skill encodes generation and masking strategy, not one vendor's TDM product. The rules transfer across stacks; tool names appear as examples.

Shared, mutable test data is one of the primary causes of the clustered flaky-test failures measured in the literature (75% of flaky failures cluster, driven by unstable dependencies) — and privacy regulation makes the old shortcut (copy production) untenable. Test data is therefore an engineering artefact with three requirements at once: *shaped like production* (so tests are meaningful), *private by construction* (so environments are legal), and *deterministic* (so failures reproduce). This skill owns all three.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | Tests need fixtures; "just copy prod" is proposed | **Privacy Gate** — Decision Tree 1, then Tree 3 |
| A2 | Synthetic data needed that behaves like production | **Distribution-Faithful Synthesis** — Tree 2 |
| A3 | A huge production DB needs a test-sized subset | **Subsetting** — Core Workflow step 4 |
| A4 | Tests fail intermittently on shared data | **Determinism Repair** — Core Workflow step 5 |
| A5 | PII appeared in a test environment | **Incident** — Error Decoder first |

### Intent Route Questions

1. Which tests consume the data: unit, integration, performance, ML training, demos?
2. What matters about the production data: distributions, referential shape, volume, or edge cases?
3. Which fields are PII/personal data, and who classified them?

## Anti-Rationalization **(QUICK)**

**AR-01 Production copies are forbidden:** You CANNOT copy production data into test environments. It is a privacy incident with a timestamp, and the law does not care that it was convenient.

**AR-02 Random data is not realistic data:** You CANNOT generate uniform random values and call it production-shaped. Tests pass on data production never produces — the worst kind of false confidence.

**AR-03 Shared mutable fixtures are flake generators:** You CANNOT let tests mutate shared data. Flakiness research says shared mutable state is the primary cause; determinism is a design property, not a wish.

**AR-04 Anonymization is not deletion:** You CANNOT treat masked data as safe without a re-identification analysis. Pseudonymized data is still personal data under GDPR; the linkage risk is the question.

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | No raw PII crosses into non-production environments — by construction of the pipeline, not by checklist | "We'll anonymize later" appears | Stop; the pipeline must scrub at extraction |
| R2 | Every generated dataset states which production properties it preserves (distribution, cardinality, referential shape) and which it does not | A dataset with no stated properties | Require the property list before use |
| R3 | Fixtures are versioned and seeded; a given seed reproduces the same dataset | A test data change with no version | Add version + seed to the fixture contract |
| R4 | Subsets preserve referential integrity: every child row keeps its parent | A subset with orphans | Re-extract with dependency-aware sampling |
| R5 | Re-identification risk is assessed for every masked/pseudonymized dataset (k-anonymity, uniqueness of quasi-identifiers) | Masking without risk assessment | Treat the dataset as raw PII until assessed |

## Anti-Hallucination

- **Admit uncertainty** — Re-identification risk depends on auxiliary data you may not know exists; state the assumption.
- **Flag your knowledge cutoff** — Privacy thresholds and guidance evolve; verify current regulatory expectations.
- **Never guess security** — When a field's PII status is unclear, treat it as personal data.
- **[VERIFIED]** — GDPR pseudonymization-is-still-personal-data is the regulation's own text; flake-clustering figures come from the EASE '25 study cited in `docs/missing-skills-research.md`.

## The Expert's Mindset **(QUICK)**

Test-data engineers think in **distributions and dependencies**, not rows. The question is never "can I generate 10,000 rows?" — it is "will the tests see the same failure surface as production?" They know production data's dangerous features live in its *shape*: the power-law distribution of order sizes, the empty fields, the orphaned legacy rows, the encoding surprises. So they capture properties first (distribution, cardinality, referential constraints, edge classes) and generate against those, verifying with a distribution-difference test. Privacy is a pipeline property: scrubbing happens at extraction, in the pipeline, before anything lands in a non-production environment — because any manual step is skipped exactly once, and once is enough for an incident. Determinism is non-negotiable: every dataset is versioned and seeded, so a failing test reproduces the same data tomorrow.

### What Test-Data Masters Know **(STANDARD)**

- **The property list is the contract.** "Same distributions as production for orders.created_at and amounts; cardinality preserved; orphan ratio preserved" — tests consume the contract, not the bytes.
- **Synthesis beats masking for distributions.** Masking preserves values but distorts shapes; synthesis regenerates the shape from measured parameters.
- **Dependency-aware subsetting is the hard part.** Walk foreign keys from sampled roots; keep whole transactions together; orphans are a design bug.
- **Quasi-identifiers are the leak.** Name+DOB+postcode re-identifies most people; masking names while keeping the rest is theatrical security.
- **Seeded determinism is testability.** Seed → same data, every run, every machine; version → tests pin the version they expect.

### When to Break Your Own Rules **(DEEP)**

<!-- DEEP: 10+min -->
Demos and screenshots can use hand-written illustrative data (clearly fake, no production resemblance needed). Performance tests bend the rules *up*: they need production-faithful distributions at production volume, which usually means subset-then-scale with the property list including tail behaviour. No context allows raw production data in a test environment.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What test data looks like |
|-------|-------|---------------------------|
| L1 Solo | Personal projects | Seeded fixtures in the repo; no real data ever |
| L2 Small | One team, one app | Synthetic generator script + versioned fixtures; scrub-at-extraction if any prod reference |
| L3 Medium | Shared services, growing prod data | TDM pipeline: extract → mask/synthesize → subset → provision; per-test-class datasets |
| L4 Enterprise | Regulated data (health, finance) | Formal data classification; DP-style synthesis where needed; re-identification assessments |
| L5 Scale | Platform with ML + perf needs | Data contracts per consumer; distribution verification gates; catalogued datasets |

## When to Use **(QUICK)**

- Building fixtures or generators for tests that must behave like production.
- Replacing "copy prod" with a legal, shaped pipeline.
- Subsetting a large production database for test/dev use.
- Repairing flaky tests whose cause is shared mutable data.
- Anonymizing data for demos, training, or external sharing.
- Defining data contracts between test data and test suites.

## When NOT to Use **(QUICK)**

- Production data pipelines and warehousing — `data-engineer`.
- Database schema/index design — `database-designer` (this skill consumes its schema).
- Property-test generator design (shrinking, oracles) — `property-based-testing-engineer`.
- ML feature pipelines — `machine-learning-engineer` (check the library for the ML skill set).

<!-- STANDARD: 3min -->

## Decision Trees **(STANDARD)**

### Tree 1 — Strategy Selection

```
What does the consumer need from the data?
├── Realistic values, right distributions, no privacy issue → SYNTHESIZE
│   └── Fit generators to measured production parameters
├── Realistic *relationships* across entities → SYNTHESIZE with dependency
│   └── Generate parents first; children reference generated parents
├── Production-faithful quirks (legacy rows, encodings, orphans) → MASK
│   └── Scrub PII at extraction; keep the shape; assess re-identification (R5)
├── Full referential shape at test scale → SUBSET production, dependency-aware
└── Volume/performance → SUBSET then SCALE (duplicate with jitter)
```

### Tree 2 — Distribution-Faithful Synthesis

```
Which properties must be preserved?
├── Numeric distributions → fit (log-normal for amounts/latencies, power-law
│   for popularity); verify with a distribution-difference test
├── Categorical ratios (status, country, tier) → sample from measured weights
├── Temporal patterns (order times, seasonality) → preserve hour-of-day and
│   day-of-week mixtures, not uniform
├── Missing/empty values → preserve the null ratio per field
├── Referential cardinality (orders per customer) → generate from the
│   measured fan-out distribution
└── Text/identifiers → context-aware generators (locale-realistic names,
    addresses, phone formats) — never "asdf" for anything format-validated
```

### Tree 3 — Anonymization Depth

```
How sensitive, and who consumes it?
├── Internal dev/test, low sensitivity → pseudonymize (token-mapped IDs) +
│   assess quasi-identifier risk (R5)
├── External/demo/training → synthesize or aggregate; no production-derived
│   personal data at all
├── High sensitivity (health, finance) → formal de-identification or
│   differentially-private synthesis with a documented method
└── Unsure → treat as high sensitivity; the cheap direction is the safe one
```

## Core Workflow **(STANDARD)**

1. **Classify the data.** Map every field: PII, quasi-identifier, sensitive attribute, benign (R1). Classification is the pipeline's first stage, not an afterthought.
2. **Define the property list.** For each consumer (unit, integration, perf, ML), state which production properties the data must preserve and which it may ignore (R2). This is the contract.
3. **Choose the strategy.** Run Tree 1 per consumer; mask where quirks matter, synthesize where distributions matter, subset where shape matters.
4. **Build the pipeline.** Extract → scrub at extraction (mask/synthesize) → dependency-aware subset → provision to the environment. No raw PII leaves the source (R1, R4).
5. **Enforce determinism.** Version every dataset; seed every generator; fixtures are immutable at runtime — tests clone, never mutate shared state (R3).
6. **Assess privacy.** For masked/pseudonymized data, run the re-identification analysis: k-anonymity on quasi-identifier combos, uniqueness checks (R5).
7. **Verify the shape.** Distribution-difference tests between the generated data and the production reference; referential integrity checks (no orphans, fan-outs within range).
8. **Hand off.** Data contracts and provisioned datasets go to `qa-engineer`; any privacy finding goes to `gdpr-privacy`.

**Complete when:**
1. Complete when field-level classification written (PII / quasi-identifier / benign)
2. Complete when property list per consumer written as the data contract
3. Complete when strategy chosen per consumer with rationale
4. Complete when pipeline scrubs PII at extraction — by construction
5. Complete when datasets versioned and seeded; determinism verified by re-run
6. Complete when subsets preserve referential integrity (no orphans)
7. Complete when re-identification assessment done for masked data
8. Complete when distribution-verification tests run and recorded

## Best Practices **(STANDARD)**

- **Scrub at the source, in code.** A manual anonymization step is an incident waiting for a busy Friday.
- **Capture the property list before generating** — it turns "realistic" from a feeling into a test.
- **Preserve null ratios and edge classes** — tests that never see the empty field will never find the empty-field bug.
- **Clone-then-mutate at runtime.** Immutable base fixtures plus per-test mutations give determinism without duplication.
- **Verify distributions, don't eyeball them.** A KS-test or histogram comparison beats "looks realistic".

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| PII found in staging | Manual anonymization step skipped, or new field added post-scrub | Scrub at extraction by construction; re-classify on schema change | Privacy must be a pipeline property, not a checklist |
| Tests pass in test, fail in prod | Uniform random data; distributions not preserved | Fit generators to measured parameters; verify shape | Tests on unreal data produce unreal confidence |
| Flaky tests on shared fixtures | Tests mutate shared data; no determinism | Immutable base + per-test clones; seeded generators | Determinism is a design property of the data |
| Subset with orphaned rows breaks FK tests | Naive row sampling ignored dependencies | Dependency-aware subsetting from sampled roots | Referential integrity is the shape that matters |
| "Anonymized" dataset re-identified by a journalist | Quasi-identifiers left intact | Assess quasi-identifier uniqueness; k-anonymity checks | Masking names is not anonymization |
| Demo data breaks format validation | Placeholder text in validated fields | Context-aware generators for formatted fields | Validators reject fantasy; generators must speak the format |

## Error Recovery **(QUICK)**

- **PII incident in an environment:** contain (revoke access, quarantine the data), notify per policy, then rebuild the pipeline with scrub-at-extraction.
- **Flaky suite traced to shared data:** freeze the fixtures, clone-then-mutate, and remove the shared write path.
- **Distribution mismatch discovered:** re-fit generators from fresh production samples; add the verification test that would have caught it.
- **Subset with orphans:** re-extract with dependency-aware sampling; validate integrity before provisioning next time.

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it provides | What you do with it |
|---|---|---|
| `gdpr-privacy` | PII classification and legal requirements | Your privacy rules and risk thresholds |
| `database-designer` | Schema, FKs, cardinalities | The shape your subsetting must preserve |

| Downstream Skill | What you provide | What it does with it |
|---|---|---|
| `qa-engineer` | Versioned, shaped, deterministic datasets | Builds reliable regression and integration suites |
| `performance-engineer` | Production-faithful load data | Feeds load tests and benchmarks |
| `test-adequacy-engineer` | Deterministic fixtures | Mutation runs reproduce reliably |

## Proactive Triggers **(STANDARD)**

- Schema change adds a field → re-classify; the pipeline's scrub stage must know about it.
- A test flakes twice on data → determinism audit before the third failure.
- A new environment (perf, demo, ML) → define its property list before provisioning.
- Regulation or contract adds data obligations → re-run the classification and risk assessments.
- "Let's just use prod data" is heard → stop and reroute here; it is the incident's prologue.

## Anti-Patterns **(STANDARD)**

- **"Copy prod, we'll clean it later"** — the later never comes; scrub at extraction.
- **Uniform random generators** — every distribution is wrong; tests learn nothing real.
- **Shared mutable fixtures** — the flake factory.
- **Masking names, keeping everything else** — quasi-identifiers leak; k-anonymity is the measure.
- **One dataset for every consumer** — perf tests and unit tests need different shapes; one size fits none.

## State Log **(QUICK)**

Record: classification version, property lists per consumer, dataset versions and seeds, subset parameters, risk assessment dates and results. Update on every schema change and every new consumer.

## Production Checklist **(STANDARD)**

- [ ] Field classification complete (PII / quasi-identifier / benign)
- [ ] Property lists written per consumer
- [ ] Pipeline scrubs at extraction, in code
- [ ] Datasets versioned + seeded, determinism verified
- [ ] Subsets dependency-aware with integrity validation
- [ ] Re-identification assessment done for masked data
- [ ] Distribution-verification tests in CI
- [ ] Schema-change trigger re-runs classification

## What Good Looks Like **(QUICK)**

A test-data pipeline where "realistic" is a verified contract, not a hope: every dataset states the production properties it preserves and proves it with a test; privacy is built in at extraction so a PII incident is structurally impossible; fixtures are immutable, versioned and seeded so a failing test reproduces everywhere; and a schema change automatically re-runs classification before anyone provisions data.

## Verification **(STANDARD)**

- Re-run a generator twice with the same seed; the datasets must be identical.
- Run the distribution-difference test on generated vs production reference; record the p-value.
- Validate subset referential integrity: zero orphans, fan-out within range.
- Attempt to re-identify the masked data from the quasi-identifier combos; record k.
- Verify the pipeline output contains no field classified as raw PII.

## Verification Guardrails **(STANDARD)**

- A dataset without a property list cannot be provisioned.
- A masked dataset without a re-identification assessment is treated as raw PII.
- A fixture whose regeneration differs by seed is not deterministic and fails review.

## Deliberate Practice **(STANDARD)**

- **Drill 1:** Fit a generator to a real field's distribution (e.g., order amounts) and verify with a KS test; compare against uniform random.
- **Drill 2:** Subset a 1M-row schema by hand on paper (roots, children, transactions) and find the three places orphans appear.
- **Drill 3:** Take a "masked" demo dataset and re-identify a row using only quasi-identifiers; compute k.
- **Drill 4:** Design the property list for a performance test vs a unit test of the same service; justify every difference.
- **Drill 5:** Repair a flaky shared-fixture suite with immutable bases and per-test clones.

## References **(QUICK)**
- **[VERIFIED]** — golden cases pass (`bash scripts/eval-skill.sh test-data-engineer`) and the corpus gates are green at commit time (2026-12-03).

- `references/additional-resources.md` — Synthesis method references, k-anonymity background, subsetting algorithms

## Gotchas **(STANDARD)**
- **Failure mode:** an unhandled edge case ships without a guardrail — the Error Decoder lists the known ones.
- **When the workflow fails or breaks mid-run:** follow Error Recovery, then escalate at the hard boundary.


- **Pseudonymization is still personal data** under GDPR — the risk assessment is mandatory, not optional. Cost signal: pseudonymized data without assessment is still a $500k+ GDPR exposure.
- **Seeded randomness is only deterministic if the RNG is pinned** — algorithm version changes break the seed contract. Cost signal: a pinned-RNG change silently breaks every seed contract — $5k+ of mystery failures.
- **Nulls are data.** A generator that never emits NULL hides a whole bug class. Cost signal: null-free fixtures hide the bug class that costs $20k+ per production incident.
- **Dates and times have their own distributions** — hour-of-day and weekday mixtures matter for any time-sensitive logic. Cost signal: uniform timestamps miss the $10k+ time-sensitive defects.
- **Volume tests need tail behaviour** — the 1-in-10,000 row is the one that breaks production; ensure the generator can produce it. Cost signal: missing tail behaviour fails the $50k+ peak-day test.
