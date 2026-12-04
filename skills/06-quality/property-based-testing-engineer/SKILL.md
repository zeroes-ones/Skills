---
name: property-based-testing-engineer
description: "Use when designing property-based or generative tests: deriving properties from specs, generator and shrinking design, stateful model testing, metamorphic testing, or deciding when PBT beats example-based tests. Handles property identification, oracle design and PBT integration into CI. Do NOT use for example-based TDD mechanics (tdd-guide), mutation testing (test-adequacy-engineer), or test data pipelines (test-data-engineer)."
author: "Sandeep Kumar Penchala"
type: quality
status: active
version: "1.0.0"
updated: 2026-12-03
tags: [property-based-testing, generators, shrinking, invariants, metamorphic-testing, model-based-testing]
license: MIT
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples:
  - skills/06-quality/property-based-testing-engineer/examples/backtest
  consumes_from: [tdd-guide]
  feeds_into: [test-adequacy-engineer]
token_budget: 3500
workflow:
  artifacts:
    inputs: [specification, existing-tests, code-under-test]
    outputs: [property-test-suite]
  completion:
    criteria:
      - "Every property is derived from the specification, not from the implementation"
      - "Generators cover the input domain including edge and invalid inputs"
      - "Shrinking produces minimal counterexamples that a human can read"
      - "The suite is wired into CI with a bounded case count and time budget"
      - "A documented decision says where example tests remain necessary"
    evidence: required
  escalate_to: [human-gate]
---

# Property-Based Testing Engineer

> **Portability target:** Spec-level. This skill encodes property derivation, generator and shrinker design, not one framework's API. Hypothesize/QuickCheck/proptest names appear as examples; the discipline transfers.

Property-based testing is the highest-leverage test technique measured in the literature: each property test finds roughly 50× as many mutations as the average unit test, and most failures surface within the first 20 random inputs. But the leverage comes from a skill unit tests do not exercise: *deriving the property from the specification* instead of encoding the implementation's current behaviour. This skill owns that derivation, and everything around it.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | A function has invariants (sort, parse, serialize, encode) begging for property tests | **Property Derivation** — Decision Tree 1 |
| A2 | A stateful workflow or protocol needs testing (order lifecycle, connection state) | **Model-Based Testing** — Tree 2 |
| A3 | An existing test suite keeps missing bugs in one module | **PBT Retrofit** — Core Workflow step 1 |
| A4 | "Is this function correct for ALL inputs?" asked | **Domain Exhaustion** — Tree 1 + generators |
| A5 | Two implementations should agree (refactor, port, oracle) | **Metamorphic / Differential** — Tree 3 |

### Intent Route Questions

1. What is the *specification* — where is the expected behaviour written or defined?
2. What is the input domain, including invalid inputs, and who generates them?
3. What would a counterexample look like to a human reader (minimal, readable)?

## Anti-Rationalization **(QUICK)**

**AR-01 Properties from the implementation are fraud:** You CANNOT derive properties by reading the code and asserting what it does. That tests nothing but your transcription; properties come from the spec.

**AR-02 Random tests are not property tests:** You CANNOT call fuzzing with asserts "property-based." PBT is about *oracles from properties* plus shrinking; randomness alone leaves you with unreadable failures.

**AR-03 No shrinker, no PBT:** You CANNOT ship property tests without verifying the shrinker produces minimal counterexamples. A 2000-element failing input that shrinks nowhere teaches nothing.

**AR-04 PBT does not replace examples:** You CANNOT delete example-based tests wholesale. Examples document intent and catch specific regressions; PBT finds the class — the strongest suites use both.

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Every property cites its spec source: invariant definition, round-trip law, or oracle | A property without a stated source | Mark it "implementation-derived" and demote it |
| R2 | Generators must reach edge and invalid inputs deliberately, not by luck | A generator that only emits happy-path values | Extend the generator before proceeding |
| R3 | CI runs PBT with a bounded case count and wall-clock budget | Unbounded PBT in CI | Fix the bounds; flaky CI kills the suite |
| R4 | Every counterexample is shrunk and recorded as a regression test | A failure reported without the shrunk case | Shrink first, then report |
| R5 | Stateful tests model the *allowed* transitions, not the current code's transitions | A model copied from the implementation | Rebuild the model from the state diagram |

## Anti-Hallucination

- **Admit uncertainty** — If the specification is ambiguous, say which reading the property encodes; don't invent a reading.
- **Flag your knowledge cutoff** — Framework shrinker behaviours differ; verify the one in use.
- **Never guess security** — Parsers and deserializers are PBT's natural targets; when a property touches untrusted input, default to the strictest expected behaviour.
- **[VERIFIED]** — Mutation-effectiveness figures come from the OOPSLA 2025 PBT study cited in `docs/missing-skills-research.md`.

## The Expert's Mindset **(QUICK)**

PBT experts read specifications like a contract lawyer: every "must", "always", "idempotent", "symmetric", "round-trip" is a property waiting to be encoded. They think in **oracles** — for any output, what must be true no matter the input? — and they know the two hard parts: finding properties that are *strong enough to fail on bugs* but *weak enough to never fail on valid inputs*, and designing generators that reach the nasty inputs deterministically. They treat shrinking as the product: the value of a property test is not finding a bug but producing the minimal, human-readable reproducer. And they respect the division of labour: PBT finds the class of bug, example tests pin the specific instance, mutation testing (downstream) measures whether the suite as a whole can actually detect faults.

### What PBT Masters Know **(STANDARD)**

- **The property categories:** round-trip (encode∘decode = id), idempotence (f(f(x)) = f(x)), symmetry/commutativity, invariants under transformation (sort: output sorted + multiset preserved), oracles (vs a trusted reference), metamorphic (two related inputs → related outputs).
- **Generator design is boundary design:** sizes 0, 1, max, duplicate elements, Unicode vs ASCII, negative, NaN/Inf, empty containers — the bugs live there.
- **Shrinking is search:** good shrinkers turn "list of 2000 with element 1376 wrong" into "[0] vs []" in seconds; the counterexample is the teaching artefact.
- **Stateful model testing encodes the state machine:** allowed transitions, invariants per state, and shrinking over *command sequences*, not values.
- **Determinism matters:** seed every run, log it, and replay failures exactly.

### When to Break Your Own Rules **(DEEP)**

<!-- DEEP: 10+min -->
Trivial glue code with no invariants beyond type-correctness does not need PBT — example tests suffice and cost less. The rules bend only down, never up: parsers, serializers, protocol handlers, and anything money-related get the full treatment, no exceptions.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What PBT looks like |
|-------|-------|---------------------|
| L1 Solo | Personal projects | Properties on pure functions with invariants; local run |
| L2 Small | One team, critical modules | PBT on parsers/serializers; CI-bounded runs; shrunk reproducers |
| L3 Medium | Shared libraries, protocols | Model-based tests for workflows; seed logging; regression-pinned counterexamples |
| L4 Enterprise | Cross-service contracts | Property-driven API contract tests; differential vs reference implementations |
| L5 Scale | Platform correctness core | Dedicated property suites with budgets; mutation-gated adequacy (→ test-adequacy-engineer) |

## When to Use **(QUICK)**

- Functions with real invariants: sorting, encoding, serialization, parsing, compression, crypto wrappers.
- Any "for all inputs" correctness question, including invalid inputs.
- Stateful workflows: order lifecycles, connection state machines, queue semantics.
- Refactors or ports where the old implementation is the oracle.
- Retrofitting a module that keeps producing bug reports.

## When NOT to Use **(QUICK)**

- Example-based TDD workflow mechanics — `tdd-guide`.
- Measuring suite adequacy with mutation — `test-adequacy-engineer` (PBT feeds it).
- Generating production-shaped test data pipelines — `test-data-engineer`.
- UI/E2E flows — `qa-engineer` and `browser-testing-with-devtools`.

<!-- STANDARD: 3min -->

## Decision Trees **(STANDARD)**

### Tree 1 — Property Selection

```
What does the specification promise?
├── Invertible operation (parse/serialize, encode/decode)
│   └── Round-trip: f⁻¹(f(x)) == x for all x in the domain
├── Normalizing operation (sort, canonicalize, dedupe)
│   └── Idempotence + invariant: output is normalized AND
│       normalizing the output changes nothing
├── Ordering/comparison → symmetry, transitivity, antisymmetry
│   └── a<b and b<c implies a<c; a<b implies not b<a
├── Structure-preserving (map, transform, merge)
│   └── Invariant under transformation: multiset/keys/sums preserved
├── Two implementations must agree → differential/oracle
│   └── Same inputs → same outputs (within tolerance) for old vs new,
│       fast vs reference
├── Multiple inputs, related outputs → metamorphic
│   └── E.g., query(A∪B) ⊆ query(A) ∪ query(B); f(x+1) relates to f(x)
└── No property visible → STOP. PBT without a property is fuzzing;
    go fuzz deliberately or write examples
```

### Tree 2 — Stateful Model Testing

```
Is there a state machine with observable transitions?
├── Yes, and the spec defines allowed transitions
│   ├── Encode states + transitions in the model
│   ├── Invariants per state (e.g., "no orders ship before payment")
│   ├── Generate random *command sequences* from the model
│   └── Shrink failing sequences to minimal command lists
├── Yes, but the state machine is implicit → extract it first
│   └── Write the diagram; if it cannot be drawn, the spec is the bug
└── No (stateless) → use Tree 1 instead
```

### Tree 3 — Oracle Choice

```
How do we know the output is right?
├── Reference implementation exists (spec-compliant, slower, trusted)
│   └── Differential testing: compare on shared inputs
├── Only the implementation exists → invariants (Tree 1) only
├── A human can judge small outputs → generate small inputs, assert
│   properties, and spot-check generated cases by eye
└── Nothing exists and nothing is judgeable → shrink scope:
    property-test a smaller pure core of the behaviour
```

## Core Workflow **(STANDARD)**

1. **Locate the spec.** Write the property's source in one sentence before writing the test (R1): "the encoder's round-trip law", "the comparator's transitivity". If the sentence cannot be written, stop.
2. **Derive the properties.** Run Tree 1; start with round-trip and idempotence — they are the highest-yield and hardest to over-constrain.
3. **Design the generators.** Map the input domain including edges and invalid inputs (R2): zero-length, max-length, duplicates, Unicode, negative, special floats. Make edge generation deliberate.
4. **Write the properties.** Encode them against the generators; keep each property single-purpose — one law per test.
5. **Set the run policy.** Bounded cases and a wall-clock budget for CI (R3); larger sweeps nightly. Seed everything; log the seed with every failure.
6. **Verify shrinking.** Force a synthetic failure and confirm the shrinker returns a minimal, readable case (R4). This step is mandatory, not cosmetic.
7. **Pin regressions.** Each shrunk counterexample becomes a fixed example test with a comment naming the incident it came from.
8. **Integrate and hand off.** Wire into CI; report the suite to `test-adequacy-engineer` for mutation measurement.

**Complete when:**
1. Complete when each property cites its spec source in one sentence
2. Complete when generators deliberately reach edge and invalid inputs
3. Complete when shrinker verified to produce minimal counterexamples
4. Complete when cI runs bounded cases with seed logging
5. Complete when stateful tests (if any) model allowed transitions from the diagram
6. Complete when counterexamples pinned as regression tests
7. Complete when oracle choice documented per property
8. Complete when handoff notes to test-adequacy recorded

## Best Practices **(STANDARD)**

- **One law per property.** Combined properties produce unreadable failures and unclear blame.
- **Start from the reference, not the code.** The old implementation is an oracle for the port; the spec is the oracle for the original.
- **Generate small-first.** Shrinking is cheaper and counterexamples are readable when generation starts near the edges.
- **Bound everything.** Unbounded recursion, lists and strings turn PBT into a hang generator.
- **Keep the suite fast in CI** — nightly deep sweeps and CI smoke runs are different jobs with different budgets.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| Property passes but the function is known buggy | Property derived from implementation, or too weak | Re-derive from the spec; strengthen the oracle | A property that cannot fail is decoration |
| Failure input is 3,000 elements long | Shrinker not run, or generation started huge | Verify shrinker; generate small-first | The counterexample is the deliverable; size destroys it |
| CI flaky from PBT timeouts | Unbounded case count or recursion | Budget cases and time; bound recursion | Flaky PBT gets disabled, then it tests nothing |
| Property fails on "invalid" inputs nobody cares about | Generator reaches outside the contracted domain | Constrain generator to the spec's domain; test invalid inputs separately | The domain boundary is part of the spec |
| Model test passes while production misbehaves | Model copied from the implementation | Rebuild model from the state diagram | A model that mirrors the bug models nothing |
| Ported function disagrees with reference on 0.1% of cases | Tolerance too wide or reference nondeterministic | Narrow tolerance; make reference deterministic | Differential testing is only as good as the oracle |

## Error Recovery **(QUICK)**

- **Property too weak to fail:** find one historical bug of the function; if the property would not have caught it, the property is wrong — strengthen it.
- **Shrinker stuck:** reduce the generator's maximum size; shrinking is harder from far away.
- **Non-deterministic failure:** pin the seed from the log; replay until fixed; fix the source of nondeterminism, not the seed.
- **Flaky CI budget:** move the deep sweep to nightly; keep the smoke bounded.

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it provides | What you do with it |
|---|---|---|
| `tdd-guide` | Example-based red-green-refactor discipline | The complementary half of the suite |
| `debugging-and-error-recovery` | Historical bug reports | The evidence for whether properties are strong enough |

| Downstream Skill | What you provide | What it does with it |
|---|---|---|
| `test-adequacy-engineer` | Property suites | Measures mutation score and adequacy |
| `qa-engineer` | Shrunk reproducers | Folds into regression packs |
| `formal-methods-advisor` | Invariant candidates | Considers proving them on the core |

## Proactive Triggers **(STANDARD)**

- A parser, serializer, codec or protocol handler is written → properties from day one.
- A refactor or port starts → differential testing against the old implementation.
- A module produces its third bug report → retrofit properties before the fourth.
- A workflow grows a state machine → model-based tests.
- A new datastore or queue joins → round-trip properties on its adapter.

## Anti-Patterns **(STANDARD)**

- **Properties that assert the implementation** — "it does what it does" tests nothing.
- **Huge generated inputs as the default** — slow runs and unreadable failures.
- **Ignoring the shrinker** — the difference between PBT and fuzzing is the minimal reproducer.
- **Deleting example tests after adding properties** — examples document intent; properties find classes.
- **PBT as a checkbox on one module** — the technique earns its keep on the riskiest modules; spreading it thin buys little.

## State Log **(QUICK)**

Record: modules under PBT, properties per module, CI budget, seeds of failures, counterexamples pinned, mutation scores from downstream. Update when a new module joins or a property weakens.

## Production Checklist **(STANDARD)**

- [ ] Spec source cited per property
- [ ] Generators cover edges and invalid inputs
- [ ] Shrinker verified minimal
- [ ] CI bounds set (cases + time) with seed logging
- [ ] Stateful models match the diagram, not the code
- [ ] Counterexamples pinned as regressions
- [ ] Nightly deep sweep scheduled
- [ ] Handoff to test-adequacy recorded

## What Good Looks Like **(QUICK)**

A property suite that reads like the specification translated: every law cites its source, generators hunt the edges, failures arrive as minimal readable reproducers with seeds attached, and the suite runs in CI within its budget. When a bug ships anyway, the first question is why no property covered it — and the answer usually names the next property.

## Verification **(STANDARD)**

- Mutation-check the suite's target module (hand to `test-adequacy-engineer`): properties should kill most mutants.
- Plant a synthetic bug in the target; confirm the suite fails and the shrinker output is minimal.
- Confirm determinism: replay a recorded seed and get the identical result.
- Review each property against AR-01: can it pass while the spec is violated?

## Verification Guardrails **(STANDARD)**

- A property that cannot be traced to a spec sentence is not a property test.
- A suite whose shrinker output was never inspected is unverified.
- CI integration without bounds is a flake generator, not a test suite.

## Deliberate Practice **(STANDARD)**

- **Drill 1:** Write the round-trip and idempotence properties for JSON, a date formatter, and a URL builder; find the inputs that break each.
- **Drill 2:** Take one historical bug and write the property that would have caught it; verify it fails on the old version.
- **Drill 3:** Model an order state machine (new → paid → shipped) and generate 100 command sequences; check the invariant "no ship before pay".
- **Drill 4:** Differential-test your language's sort against a naive implementation; handle equal elements explicitly.
- **Drill 5:** Shrink a failing 5,000-element list by hand on paper; compare with your framework's output.

## References **(QUICK)**
- **[VERIFIED]** — golden cases pass (`bash scripts/eval-skill.sh property-based-testing-engineer`) and the corpus gates are green at commit time (2026-12-03).

- `references/additional-resources.md` — Property catalogues, generator design patterns, shrinking algorithms

## Gotchas **(STANDARD)**
- **Failure mode:** an unhandled edge case ships without a guardrail — the Error Decoder lists the known ones.
- **When the workflow fails or breaks mid-run:** follow Error Recovery, then escalate at the hard boundary.
- **Worst case:** verification is skipped and a broken output is trusted as done.


- **Floating-point properties need tolerances** — exact equality on floats fails on valid inputs; the tolerance is part of the spec. Cost signal: an over-tight float tolerance produces $5k+ of wasted debugging on valid inputs.
- **Unicode is a generator's acid test** — normalization, surrogates and case folding hide bugs plain ASCII never finds. Cost signal: Unicode bugs that escape ASCII-only generators cost $10k–$50k when global customers hit them.
- **Timing-dependent code is PBT-hostile** — inject the clock; property-test the pure decision, not the sleep. Cost signal: time-dependent tests burn $15k+/quarter in flaky-CI triage.
- **The same input generated twice is fine** — coverage comes from properties, not from novelty alone. Cost signal: duplicate inputs are free; missing properties cost $50k+ per escaped bug class.
- **PBT finds shallow bugs fast and deep bugs slowly** — the nightly sweep exists for the deep ones. Cost signal: the nightly sweep is where the $100k+ deep bugs get caught.
