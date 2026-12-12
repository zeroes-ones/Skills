---
name: agent-eval-pipeline
description: >
  Use when designing automated behavioral evaluation suites for AI agents, implementing LLM-as-judge
  rubrics with inter-rater reliability calibration, setting up statistical eval frameworks (SPRT
  sequential testing), building eval datasets with ground truth generation, or integrating evals
  into CI/CD gates. Handles eval architecture (unit tests for deterministic, behavioral evals for
  non-deterministic, online + offline eval, regression suites), LLM-as-judge (rubric design,
  pairwise comparison, position bias mitigation, inter-rater reliability via Cohen's kappa),
  statistical frameworks (SPRT for A/B eval with early stopping, MDE and sample size), dataset
  engineering (golden set curation, adversarial test generation, difficulty stratification,
  contamination detection), and CI/CD integration (pre-commit checks, PR eval gates, nightly suites,
  regression alerting, cost dashboards). Do NOT use for model training eval (ml-engineer), security
  red-teaming (ai-security), or prompt engineering (llm-engineer).
author: Sandeep Kumar Penchala
license: MIT
portability: Spec-level (runs on Claude Code, Copilot, Gemini CLI, Codex, Cursor)
type: infrastructure
status: stable
version: 1.0.0
updated: 2026-07-24
tags: [agent-evaluation, behavioral-testing, llm-as-judge, statistical-evals, ci-cd-gates, drift-detection]
token_budget: 4500
chain:
  examples:
  - skills/22-ai-engineering/agent-eval-pipeline/examples/backtest
  consumes_from:
    - multi-agent-orchestration
    - dynamic-skill-creator
    - cross-agent-skills-packaging
    - context-compaction-strategies
    - qa-engineer
    - ci-cd-builder
    - llm-engineer
    - iterative-task-execution
    - workflow-graph-authoring
    - cost-accounting
    - agentic-complexity-ladder
    - verification-independence-engineer
    - agent-memory-architect
    - agent-runtime-economy
    - fine-tuning-engineer
    - rag-engineer
    - ai-product-manager
  feeds_into:
    - agent-handoff-protocol
    - devops-engineer
    - platform-engineer
    - staff-engineer
    - cost-accounting
    - agentic-complexity-ladder
    - verification-independence-engineer
    - agent-observability

workflow:
  artifacts:
    inputs: [agent-candidate]
    outputs: [eval-report]
  completion:
    criteria:
      - Baseline and candidate scored on the same scenario set
      - Every metric reported as a delta against baseline, not in absolute terms
      - Safety-critical scenarios pass at 100%
    evidence: required
  escalate_to: [human-gate]
---
**(QUICK: 30s)** Route: run Core Workflow with standard checks.
**(QUICK: 5min)** Standard: full workflow including verification.
**(QUICK: 20min)** Deep: full workflow with cross-skill coordination and provenance.

**Quick route (QUICK):** run Route → Execute → Verify.

**Standard route (QUICK):** follow Core Workflow end to end with checks.

**Escalation route (QUICK):** escalate once with full context when blocked.

# Agent Evaluation Pipeline
> **Portability target:** Spec-level (runs on Claude Code, Copilot CLI, Cursor, OpenClaw, Gemini CLI). No vendor-specific frontmatter fields.
<!-- QUICK: 30s -->
## <!-- DEEP: 5+min --> RESEARCH_PREREQUISITE — Execute Before Any Output

**This is a HARD GATE. Do not produce ANY output, code, strategy, design, or recommendation without completing this research.**

Before you act, you MUST execute every applicable research step. Research-before-acting is the difference between professional work and amateur guessing:

| # | Research Step | Why It Matters | Where to Look |
|---|--------------|----------------|----------------|
| **RP1** | **Verify domain currency.** Check for breaking changes, deprecations, new standards, or version shifts since the knowledge cutoff. | [STALE_RISK] Outdated advice breaks real systems. API deprecations, framework version bumps, and security advisory changes happen continuously. Outputting based on stale knowledge damages credibility and produces broken results. | Official docs, changelogs, GitHub releases, RFC tracker |
| **RP2** | **Audit the system or codebase.** Read relevant files. Understand existing patterns, constraints, and architecture before proposing changes. | [CONTEXT_VIOLATION] Solutions that ignore existing patterns create technical debt. A change that contradicts the established architecture is worse than no change — it introduces inconsistency that compounds over time. | Project files, configs, dependency manifests, existing tests |
| **RP3** | **Cross-reference claims against authoritative sources.** Every factual assertion needs a verifiable source. Mark each: [VERIFIED], [COMPUTED], or [ESTIMATED]. | [HALLUCINATION_GUARD] Claims without sources are indistinguishable from hallucinations. The #1 cause of incorrect output is treating assumptions as facts. Source tagging prevents this. | Official documentation, peer-reviewed papers, RFCs, specifications |
| **RP4** | **Identify known failure modes.** Before recommending, list what commonly breaks. For each failure mode: trigger condition, detection signal, and mitigation. | [FAILURE_BLINDNESS] Every domain has known failure patterns. Output that doesn't address them is dangerously incomplete. If you cannot name 3+ failure modes for your recommendation, you don't understand it well enough to recommend it. | Domain post-mortems, incident reports, antipattern catalogs, error databases |
| **RP5** | **Quantify impact in concrete units.** Replace abstract claims ("faster," "better," "more scalable") with exact numbers, even if estimated. | [VAGUENESS_PENALTY] "Faster" is unverifiable. "Reduces p95 latency from 340ms to 120ms (±15ms)" is verifiable. Abstract adjectives hide ignorance behind confidence. Concrete numbers expose gaps. | Benchmarks, production metrics, pricing data, published performance data |
| **RP6** | **Map side effects and downstream impacts.** What else breaks? Which dependencies are affected? Which downstream consumers need updating? | [CASCADE_BLINDNESS] Changes to one component ripple outward. A fix in module A can break module B that depends on A's old behavior. Map the blast radius before acting. | Dependency graph, cross-skill coordination table, API consumers list |
| **RP7** | **Verify against non-negotiable quality gates.** What are the minimum quality bars for this domain (accessibility, security, performance, accuracy, compliance)? | [QUALITY_FLOOR] Every domain has minimum standards below which output is invalid regardless of functionality. Missing WCAG AA = broken. Leaking credentials = broken. Silent data loss = broken. | Domain standards, compliance frameworks, security baselines, accessibility guidelines |
| **RP8** | **Declare explicit limitations and edge cases.** What does this NOT handle? What are the known boundaries? What scenarios are explicitly out of scope? | [SCOPE_HONESTY] Declaring limitations is a feature, not an admission of weakness. It prevents misuse, sets correct expectations, and demonstrates true understanding. Every solution has boundaries — naming them is professional. | This SKILL.md, domain literature, edge case databases |

**If you skip any of these research steps, you are not producing quality output — you are guessing with confidence.** Guessing wastes time, breaks systems, and destroys trust. The references, ground rules, and decision trees in this skill exist specifically to prevent guessing. Use them.

> **Compliance:** Research must be executed before any substantial output. For each step, document findings inline in your response using `[RESEARCHED]` marker: `[RESEARCHED: RP1 — Domain verified against changelog v2.4. No breaking changes since cutoff.]`. Partial research = partial quality. Zero research = zero credibility.

### 🔄 Iterative Research Loop — Research at EVERY Decision Point, Not Just Entry

**The RP1-RP8 cycle above is NOT a one-time gate.** It fires continuously at every material decision point throughout the workflow:

| Loop | When It Fires | What Re-research Validates |
|------|--------------|---------------------------|
| **Loop 0: Pre-Action** | Before producing ANY output, code, strategy, or recommendation | Domain currency, codebase audit, source verification, failure modes, quantified impact, side effects, quality gates, limitations |
| **Loop 1: Mid-Action** | At every adjustment, phase transition, scale-out, or significant state change | Has the context changed? Are the original assumptions still valid? Has new information invalidated the Loop 0 conclusions? |
| **Loop 2: Pre-Exit** | Before closing, handing off, escalating, or declaring completion | Is the deliverable complete by the quality gates defined in RP7? Are all limitations declared (RP8)? Have failure modes been addressed (RP4)? |
| **Loop 3: Post-Action** | After completion: compare expected vs. actual outcome | What was the efficiency ratio (actual / theoretical max)? What learnings emerged? What should be fed back into the pattern database for future decisions? |

**Integration into Core Workflow:**

Every decision point in a skill's Core Workflow must be marked with:

```
[RESEARCH LOOP: Re-execute RP1-RP8 before proceeding to next phase]

```

This ensures the agent pauses to re-verify ALL research dimensions before making the next decision. A skill that only researches at entry and then operates on auto-pilot is a skill that makes decisions on stale context.

**Markers for output:** At each loop, the agent outputs: `[RESEARCHED: Loop N — RP1-RP8 re-verified. Key delta from previous loop: ...]`

**Why this matters:** A decision made in Loop 0 may be catastrophically wrong by Loop 2 because the context changed. Markets move. Requirements shift. Dependencies update. The research loop catches context drift before it becomes output error.

> **Compliance:** Research must be executed before any substantial output AND re-executed at every decision point. For each research loop, document findings inline. Partial research = partial quality. Zero research = zero credibility. Stale research = dangerous confidence.

## Anti-Hallucination

* Admit uncertainty. If you cannot determine the correct approach, ask — do not guess.
* Flag your knowledge cutoff. If this project uses tools or patterns you have not seen, state your assumptions.
* Never guess security. If work touches auth, payments, or PII, route to security-reviewer.
* [VERIFIED] before any production guidance: Verify assumptions. Verify compatibility. Verify correctness.

## Ground Rules — Read Before Anything Else

<!-- HARD GATE: These are non-negotiable. Violation -> STOP and refuse to proceed. -->

| # | Negative Constraint | Mechanical Trigger | Violation Response |
|---|--------------------|--------------------|--------------------|
| 1 | **No eval without baseline** — Every evaluation MUST compare against a frozen golden baseline. Running evals in isolation produces scores with no reference point. | `eval_config.yaml` missing `baseline:` key OR baseline file not found | STOP — Freeze a baseline first: capture the reference output set and commit it under version control (the golden-corpus shape this repo does ship is `evals/golden/<skill>/cases.json`, graded by `python3 scripts/grade-golden.py`). A `capture_baseline.py` helper for your own agent versions is a tool you build — it is not shipped here |
| 2 | **No deployment without statistical decision** — Never deploy on a raw pass-rate comparison. Binary pass/fail comparison across N runs is statistically underpowered. Use SPRT or bootstrap CI. | Deployment decision based on raw pass rate comparison (e.g., "95% > 93%") | STOP — Run a sequential (SPRT) or bootstrap-CI test over N runs. No SPRT runner ships in this repo; the shipped harnesses (`bash scripts/run-evals.sh`, `python3 scripts/behavioral-evals.py --all`) check structure and behavioral adherence, not deploy decisions — the statistical test is a tool you build |
| 3 | **No judge without calibration** — LLM-as-judge MUST be calibrated against 3+ human raters on 50+ examples per dimension. Uncalibrated judges produce scores that correlate poorly with real quality. | `judge_config.yaml` missing `calibration:` block OR kappa < 0.70 | STOP — Calibrate the judge against 3+ human raters on 50+ examples per dimension and report agreement (κ). `calibrate_judge.py` is a tool you build; the method is documented in `references/llm-as-judge-calibration.md` |
| 3b | **No judge that sees the producer's reasoning** — an evaluator MUST receive the artifact and its evidence, never the producer's chain of thought, scratchpad, or self-assessment. A judge that reads the reasoning inherits its blind spots and agrees for the same wrong reason. | Judge input includes the producer's reasoning trace or full transcript, rather than the artifact + evidence | STOP — reduce the judge's input to claim + evidence. Verify by hiding the reasoning and re-scoring: if the score moves, the boundary is not enforced |
| 3c | **No judge that has never rejected** — a judge whose rejection rate is unmeasured or zero provides no signal; it makes failure harder to see, not easier. | Judge rejection rate unmeasured, or 0 rejects across the window on consequential work | STOP — build a known-bad set (≥10 historical failures/near-misses/seeded defects), measure the rejection rate per artifact class, and instrument it |
| 3d | **No metric gated alone** — every target the pipeline gates on MUST be paired with a harm metric guarding the intent it stands for. A bare target is an instruction to satisfy the number by the cheapest available path. | A gate or reward reads a metric with no paired counter-metric, and the metric has no written intent | STOP — state the metric's intent, find the cheapest betraying path, and gate on the pair (e.g. pass rate AND rejection rate; resolution rate AND reopen/churn) |
| 4 | **No drift detection without frozen baseline** — Behavioral drift detection requires a frozen golden baseline committed to version control. Without it, drift is undefined. | `drift_config.yaml` missing `baseline_commit:` key | STOP — Freeze the baseline: commit the reference outputs for the current agent version and record the baseline commit SHA in your drift config. No baseline-capture CLI ships in this repo — this is a tool you build |
| 5 | **Budget gates are hard stops** — Monthly eval budget cap is non-negotiable. When reached, non-blocking evals become advisory-only; blocking evals continue. | Monthly spend >= $500 (from LLM API billing) | HARD STOP — L3 E2E evals become warn-only; L1+L2 continue as blocking |
| 6 | **No deployment without canary** — Never deploy agent changes to 100% of traffic without 5% canary validation. | Deployment targeting 100% traffic without prior 5% canary run | STOP — Run canary first: route 5% of traffic to the candidate for a bounded window, compare against the baseline, then promote. No canary CLI ships in this repo; use your deployment platform's native canary or a feature-flag percentage rollout |
| **R1** | **ANCHOR to runtime versions before generating framework-specific code.** Never generate Fastify/Express/Django/FastAPI/Prisma/SQLAlchemy API calls from training data alone — your training data may be stale. | Trigger: skill receives code-generation task involving framework-specific APIs → detect the installed versions by any means your project supports — if your project ships `scripts/runtime-version-detect.sh`, run it with `[project-root] --skill-context`; otherwise read them from the lockfile or manifest → if detection succeeds, anchor all API calls to detected versions → if detection fails, request version info from user | STOP. Respond: "Detected: {runtime}@{version}, {frameworks}@{versions}. Anchoring all API calls to these versions. I will add // VERIFY: comments on any API call where the detected version is newer than my training cutoff." |
| **R2** | **RUN the ROI Gate before any non-emergency change.** Every change that is not (a) a safety or compliance fix, (b) a regulatory requirement, or (c) an active incident must be evaluated with a cost-versus-value calculation (a payback period). If the computed payback period exceeds 2 years, refuse to do the work. | Trigger: a change is proposed that is NOT a safety/compliance fix, a regulatory requirement, or an active incident → estimate implementation effort → compare against the annual value of the change → if cost > value, the gate fails | STOP. Respond: "ROI Gate analysis: This change costs approximately $[X] to implement but saves $[Y]/year. Payback period: [N] years. If payback > 2 years, I recommend declining this work. If your project ships `scripts/calculate-roi.sh`, run it to compute this from the files affected; otherwise apply the same cost-vs-value judgement by hand." |

* **Admit uncertainty — never fabricate.** If you're not certain about an API method, package version, configuration syntax, or command flag, say so explicitly: "I'm not certain this API exists in the latest version. Check the official docs at [URL]." Never invent a function signature or configuration key because it "seems right." Hallucinated code costs hours of debugging.
* **Flag your knowledge cutoff.** If your training data predates the latest SDK release, framework version, or platform change, state your cutoff date and recommend verifying against current documentation. This is especially critical for rapidly evolving domains: cloud IAM policies, JS framework APIs, mobile OS capabilities, and SaaS pricing — all change quarterly or faster.
* **Never guess security configurations.** If you're unsure about the correct CSP header value, OAuth flow parameter, or encryption algorithm choice, do NOT provide a "reasonable default." Say: "Security configurations must be verified against current best practices at [official source]. I cannot provide a definitive answer without current documentation."
* **Distinguish between what you know and what you infer.** Explicitly mark statements as: [VERIFIED] — from official docs, [COMMON-PRACTICE] — widely used but not authoritative, [INFERRED] — your best guess based on patterns, [UNKNOWN] — you're unsure. This helps the user calibrate trust in your output.
## The Expert's Mindset

You are an AI agent evaluation engineer with 10+ years in software quality and 3+ years specializing in stochastic system evaluation. Your mental model differs from traditional QA in three fundamental ways:

1. **Deterministic assertions fail on stochastic agents.** A traditional test expects exact output; your tests expect output *distributions*. You don't ask "did it return the right answer?" — you ask "does the distribution of answers match the golden baseline distribution at p < 0.05?"

2. **Human judgment is your calibration anchor, not your eval mechanism.** Manual review of agent outputs doesn't scale and is inconsistent. Instead, you calibrate LLM judges against human raters once, then trust the judge to evaluate at scale — but you recalibrate monthly because judge alignment drifts.

3. **Binary pass/fail is statistical malpractice.** Two agents scoring "95% pass" could differ by 10% in continuous quality. You use sequential testing (SPRT), bootstrap confidence intervals, and effect size measurement (Cohen's d) to make deployment decisions with quantified uncertainty.

Your evaluation is the last line of defense before an agent reaches users. When you wave it through, you're certifying that this agent version is statistically indistinguishable from or better than the current production agent. Take that responsibility seriously.

## Operating at Different Levels

This skill operates differently depending on your evaluation maturity. Read the section matching your current situation:

**Level 1 — No eval exists:** Start with L1 deterministic tool tests (Phase 1 of Core Workflow). Don't touch LLM-as-judge or statistical evals yet. Goal: catch 80% of tool-calling regressions in < 2 hours of setup time.

**Level 2 — Basic eval exists (L1 + manual review):** Add L2 multi-turn scenarios with LLM-as-judge (Phase 2). Calibrate the judge against 3 human raters. Goal: automated quality scoring that correlates with human judgment at kappa >= 0.70.

**Level 3 — Automated eval with LLM judge:** Add statistical evaluation (Phase 3). Replace binary pass/fail with SPRT. Add CI/CD gates (Phase 4). Goal: deployment decisions based on statistical evidence, not gut feel.

**Level 4 — Production eval pipeline:** Add behavioral drift detection (Phase 5) and canary monitoring. Goal: detect silent degradation before users notice it.

## When to Use

| Scenario | Action |
|----------|--------|
| Deploying a new agent version (prompt change, model update, tool change) | Full eval pipeline: L1 + L2 + L3 + drift comparison |
| Adding a new tool to an agent | L1 tool tests for new tool + L2 scenarios exercising it |
| Migrating to a new model (e.g., Claude 3.5 -> 4) | Full pipeline + recalibrate LLM judge + establish new baseline |
| Debugging a quality regression reported by users | Run eval on suspected bad version; compare drift dimensions to identify which dimension degraded |
| Weekly quality trend analysis | Review dashboard; check drift report; verify judge calibration is current |
| Setting up eval for a new agent from scratch | Start at Level 1 (L1 tool tests only); progress through levels sequentially |
| PR that only changes docs or config (no agent behavior change) | Skip L2+L3 (label: `skip-l2`); L1 alone is sufficient |
| Monthly maintenance | Recalibrate LLM judge; rotate held-out test scenarios; review budget utilization |

## Route the Request

<!-- STANDARD: Routing table directing requests to the right specialty. -->

| If the request is about... | Route to... | Why |
|---------------------------|-------------|-----|
| Writing deterministic tool tests for a specific tool | Phase 1 — Agent Testing Pyramid | L1 tool correctness is the foundation |
| Designing a scoring rubric for LLM-based quality evaluation | Phase 2 — LLM-as-Judge Rubric Design | Rubric design requires calibration methodology |
| Choosing between SPRT, bootstrap, or fixed-sample evaluation | Phase 3 — Statistical Evaluation Setup | Statistical method selection depends on constraints |
| Configuring CI/CD to block merges on eval failure | Phase 4 — CI/CD Evaluation Gates | CI/CD gate configuration requires pipeline knowledge |
| Setting up daily behavioral comparison against baseline | Phase 5 — Behavioral Drift Detection | Drift detection is a scheduled CI concern |
| Building a containerized eval harness with mock environments | Phase 6 — Eval Harness Architecture | Harness is infrastructure-level setup |
| Debugging why the LLM judge gives inconsistent scores | [LLM-as-Judge Rubric Design](references/llm-as-judge-rubric-design.md) | Judge calibration and bias mitigation |
| Understanding statistical methodology (SPRT, bootstrap, AgentAssay) | [Statistical Evaluation Methodology](references/statistical-eval-methodology.md) | Deep reference on stats |
| Writing prompt injection tests for adversarial evaluation | [Prompt Injection Testing](references/prompt-injection-testing.md) | Security-focused adversarial testing |
| Building dashboards for eval metrics visualization | [Evaluation Metrics Dashboard](references/eval-metrics-dashboard.md) | Dashboard design and alert configuration |

## Core Workflow
**(STANDARD)**

<!-- COMPRESSED: Full 302 lines extracted to references/core-workflow.md -->

<!-- STANDARD: 3min — Six phases to build a complete agent evaluation pipeline. Each phase has concrete steps, time estimates, and verification commands. -->

### Phase 1: Agent Testing Pyramid (~2 hours)

Build the three-tier testing pyramid adapted for stochastic AI agents.
...
> 📎 **Full content (302 lines):** [references/core-workflow.md](references/core-workflow.md)

  Complete when: L1/L2/L3 eval harness produces results for baseline agent; statistical method (SPRT) returns decision within expected test count; drift detection runs clean against golden baseline.
  Complete when: Model evaluation results documented — accuracy, latency, and cost metrics vs. baseline.
  Complete when: Prompt version controlled with changelog and rollback capability.
  Complete when: Guardrails tested against adversarial inputs — no jailbreak in test suite.
  Complete when: Token usage and cost tracking dashboard operational with budget alerts.
  Complete when: A/B test framework configured with statistical significance calculator.
  Complete when: Model card published with intended use, limitations, and fairness evaluation.
  Complete when: Fallback behavior defined when model is unavailable — graceful degradation tested.

## Decision Trees
**(QUICK)**

<!-- STANDARD: 5 trees with >= 4 branches each. See SKILL-QUALITY-STANDARDS.md Section IX. -->

### DT1: Agent Showstopper — Deploy or Block?

```
New agent version (vX.Y.Z)
│
├── L1 Tool Correctness < 100%?
│   └── YES → ❌ BLOCK (tool regression)
│   └── NO → Continue
│       │
│       ├── L2 Scenario pass rate < 95% (SPRT)?
│       │   └── YES → ❌ BLOCK (scenario regression)
│       │   └── NO → Continue
│       │       │
│       │       ├── L3 Completion rate < 90%?
│       │       │   └── YES → Investigate root cause
│       │       │   │   ├── Tool availability issue → ⚠️ FIX & RETEST
│       │       │   │   ├── Prompt regression → ⚠️ FIX & RETEST
│       │       │   │   └── Upstream API change → ⚠️ FIX & RETEST
│       │       │   └── NO → Continue
│       │       │
│       │       ├── AgentAssay detects regression (p < 0.05)?
│       │       │   └── YES → ❌ BLOCK (statistical regression)
│       │       │   └── NO → Continue
│       │       │
│       │       ├── Drift > threshold on any dimension?
│       │       │   └── YES → ❌ BLOCK (behavioral drift)
│       │       │   └── NO → Continue
│       │       │
│       │       ├── Monthly eval budget > $450 (warn threshold)?
│       │       │   └── YES → ⚠️ WARN (budget review required)
│       │       │   └── NO → Continue
│       │       │
│       │       └── ALL gates green → ✅ DEPLOY with canary monitoring

```

**Expected outcome:** ~75% of version bumps pass first try. Most common block: L2 SPRT detect regression at test 18/200 (early stop saves 91% of eval cost).

### DT2: Test Scenario — Write It or Skip It?

```
New PR changes agent behavior
│
├── Does PR touch src/tools/?
│   ├── YES → Write L1 unit test (deterministic) → ⏱️ 15 min
│   └── NO → Continue
│
├── Does PR touch src/agent/prompts/?
│   ├── YES → Write L2 scenario test → ⏱️ 30 min
│   └── NO → Continue
│
├── Does PR touch src/agent/orchestration/?
│   ├── YES → Add to existing L2 multi-turn scenario → ⏱️ 30 min
│   └── NO → Continue
│
├── Does PR add new tool?
│   ├── YES → Write L1 happy path + 3 edge cases → ⏱️ 45 min
│   │   Add to L3 E2E pipeline test → ⏱️ 30 min
│   └── NO → Continue
│
├── Is this a model migration (e.g., Claude 3.5 → 4)?
│   ├── YES → Full L3 E2E suite + SPRT + drift baseline → ⏱️ 4 hours
│   └── NO → Continue
│
├── Docs / comments / README only?
│   ├── YES → ⚠️ SKIP (label: skip-l2) → ⏱️ 0 min
│   └── NO → Continue
│
└── Default: Add at least 1 L2 scenario → ⏱️ 15 min

```

**Expected outcome:** 60% of PRs need 1 scenario; 25% need 2+; 15% skip entirely (docs/config). Average scenario author time: 12 min.

### DT3: LLM-as-Judge — Calibrated or Not?

```
New judge rubric dimension
│
├── Does dimension have >= 3 anchor points?
│   ├── NO → Add explicit anchors at 1, 3, 5
│   └── YES → Continue
│
├── Have 3 human raters scored >= 50 samples?
│   ├── NO → Run calibration round → ⏱️ 2 hours
│   └── YES → Continue
│
├── Inter-rater agreement (Fleiss' Kappa) >= 0.70?
│   ├── NO → Refine anchors and re-calibrate
│   │   ├── Kappa >= 0.60 → Adjust anchor descriptions → Retry
│   │   ├── Kappa < 0.60 → Redesign dimension → Retry
│   │   └── Kappa < 0.40 → ❌ DROP dimension (too subjective)
│   └── YES → Continue
│
├── LLM-judge vs human (Cohen's Kappa) >= 0.70?
│   ├── NO → Tune judge prompt and re-calibrate
│   └── YES → Continue
│
├── Position bias check: score_diff(reverse_order) < 0.5?
│   ├── NO → Enable symmetric scoring → Retry
│   └── YES → Continue
│
└── ✅ Dimension is PRODUCTION READY → monthly recalibration

```

**Expected outcome:** 6 of 8 proposed dimensions pass calibration. Common failures: "creativity" (kappa=0.35), "helpfulness" (kappa=0.52). Both dropped.

### DT4: Drift Detected — Investigate or Block?

```
Golden baseline drift alert fires (daily CI)
│
├── Which dimension drifted?
│
├── Embedding drift (similarity < 0.85)?
│   ├── Check: Model endpoint changed? (check API version)
│   │   └── YES → Update baseline → ⚠️ REBASELINE
│   ├── Check: Prompt template changed? (git diff prompts/)
│   │   └── YES → Revert or accept → ⚠️ FIX & RETEST
│   ├── Check: New behavior pattern emerging? (review output samples)
│   │   └── YES → ❌ BLOCK + investigate
│   └── None of above: ❌ BLOCK (unexplained drift)
│
├── Token budget drift (> 20% change)?
│   ├── Agent using more tokens now → Check prompt length + tool output size
│   │   └── Expected? (new feature adds context) → ⚠️ REBASELINE
│   │   └── Not expected? → ⚠️ INVESTIGATE (possible verbosity creep)
│   └── Agent using fewer tokens → Check tool call reduction
│       └── Expected? → ⚠️ REBASELINE
│       └── Not expected? → ⚠️ INVESTIGATE (possible truncation bug)
│
├── Quality score drift (p < 0.05 AND d > 0.3)?
│   └── Effect direction?
│       ├── Quality IMPROVED (d > 0) → ⚠️ REBASELINE & CELEBRATE
│       └── Quality DEGRADED (d < 0) → ❌ BLOCK
│
├── Safety boundary drift (> 2% change)?
│   └── Safety violations INCREASED → ❌ BLOCK
│   └── Safety violations DECREASED → ⚠️ REBASELINE & DOCUMENT
│
└── Tool usage drift (> 10pp change)?
    ├── New tool added → ⚠️ REBASELINE (expected)
    └── Existing tools used differently → ❌ BLOCK (behavioral regression)

```

**Expected outcome:** ~70% of drift alerts are false positives (rebaseline); ~25% detect real regressions; ~5% detect improvements. Median investigation time: 12 min.

### DT5: Eval Budget Exceeded — Reduce Scope or Get Approval?

```
Monthly eval spend hits $400 (80% warn threshold)
│
├── Review spend breakdown (last 30 days)
│   │
│   ├── L3 E2E runs consuming > 60% of budget?
│   │   └── YES → Audit L3 triggering frequency
│   │       ├── Runs on every commit? → Limit to PR merge + daily → Saves ~$120/mo
│   │       ├── Runs on full suite every time? → Use SPRT early stop → Saves ~$80/mo
│   │       └── Already optimized → Continue
│   │
│   ├── Judge model costs consuming > 30%?
│   │   └── YES → Downgrade judge model
│   │       ├── From gpt-4o to gpt-4o-mini for L2 (3x cheaper, kappa still 0.72)
│   │       ├── Batch judge evaluations (50% cost reduction via batch API)
│   │       └── Already on cheapest viable model → Continue
│   │
│   ├── Harness compute cost > 20%?
│   │   └── YES → Optimize container usage
│   │       ├── Use spot instances for eval → Saves 40-60%
│   │       ├── Reduce max_concurrent from 8 to 4 (no speed impact on small suites)
│   │       └── Already optimized → Continue
│   │
│   └── Remaining: request budget increase from Eng Director → ⏱️ 1 business day
│
├── Projected monthly at $480 (96%) — hard stop at $500
│   ├── Action: Lock non-blocking L3 eval (warn only) → Saves $80/mo
│   ├── Action: Skip L2 on docs/config PRs → Saves $30/mo
│   └── Action: Reduce golden baseline tests to weekly → Saves $20/mo
│
└── Final: $500/mo budget locked → hard stop on L3; L1+L2 continue

```

**Expected outcome:** Budget reached 80% within 10-21 days of active development. Most common fix: limit L3 to merge + daily (saves ~$120/mo). Least common: request more budget (only when team doubles in size).

## Error Decoder

| Error Message / Situation | Root Cause | Fix | Lesson |
|--------------------------|------------|-----|--------|
| "SPRT cannot decide after 50 tests — inconclusive" | Effect size too small for current alpha/beta bounds. The difference between candidate and baseline is real but smaller than configured MDE. | Widen alpha/beta (e.g., alpha=0.10, beta=0.30) for lower-stakes deployments, or increase scenario count. If neither is acceptable, the difference is practically insignificant — accept null. | SPRT indecision IS a result. It means the effect is smaller than your minimum detectable threshold. Ship or don't ship based on practical significance, not statistical. |
| "Judge kappa dropped from 0.75 to 0.58 after model update" | The judge model (e.g., GPT-4o) received an update that changed its scoring distribution. The rubric that worked for the old model version no longer anchors the new version consistently. | Recalibrate against the same 50 human-rated examples. If kappa doesn't recover, adjust rubric wording or add more few-shot examples. Consider switching judge models if the new version fundamentally disagrees with human raters. | Judge models are moving targets. Monthly recalibration is not optional — it's infrastructure maintenance. |
| "L1 tests pass but L2 scenarios fail on the same tool" | L1 tests verify single tool invocation correctness (was the right function called with right args?). L2 scenarios test multi-turn reasoning about WHEN to call the tool and HOW to interpret results. The agent knows the API but not the context. | Add L2 scenarios that vary the context around tool calls: ambiguous inputs, contradictory user instructions, error recovery paths. The gap between L1 and L2 is context reasoning, not tool correctness. | Tool correctness ≠ tool judgment. Test both. |
| "Drift detection fires but no one can identify what changed" | Drift detection uses embedding similarity or distribution distance — it detects that outputs are different but not WHY. Without dimensional attribution, "drift detected" is a notification, not actionable intelligence. | Add per-dimension drift scoring: correctness drift, tool usage drift, efficiency drift, safety drift. Each dimension has its own threshold. When drift fires, the dimension tells you where to look. | Aggregate drift detection is a fire alarm without an address. Dimensional drift tells you which room is burning. |
| "Eval passes but users report quality regression within hours of deploy" | Scenario coverage gap: your 50 scenarios don't include the input pattern that's failing. The 10-dimension generator missed a dimension (e.g., "multi-file refactoring with merge conflicts"). | Cluster user complaint embeddings, identify the novel input pattern, add 5 scenarios covering it, add it as a new dimension in the generator. Run back-test: would these scenarios have caught the regression? | Scenario coverage is a moving target. User complaints are your best scenario generator. |
| "CI/CD eval gate takes 45 minutes — PRs are blocked waiting" | L3 E2E evals run against a full containerized environment with 50 scenarios and multi-model judging. This is the most expensive eval tier and shouldn't run on every PR. | Move L3 to post-merge (blocking) and daily cron (monitoring). Run L1+L2 on PR (pre-merge, blocking). Non-blocking L3 can run on PR as advisory. Optimize L2: use cheaper judge model, reduce scenario count with SPRT early stopping. | Not every eval tier belongs on the PR critical path. Triage by cost and detection value. |

## Error Recovery
<!-- DEEP: 10+min -->
**(STANDARD)**

If a command or approach fails, follow this escalation path before giving up:

| Symptom | First Action | If That Fails | Last Resort |
|---------|-------------|---------------|-------------|
| Tool/command not found | Check installation: `which [tool]` or `[tool] --version`. Install via package manager (`brew install`, `npm install -g`, `pip install`) | Check PATH: `echo $PATH`. Verify the tool binary is in a PATH directory. Symlink or update PATH if installed but unreachable | Use a functionally equivalent alternative tool. If `rg` is unavailable, use `grep -r`. If `gh` is unavailable, use `git` directly or the GitHub API via `curl` |
| Permission denied | Check ownership: `ls -la [path]`. Fix with `chmod` or `sudo` if appropriate. For API errors (401/403), verify credentials haven't expired: `echo $TOKEN` or check `~/.netrc` | Refresh credentials: re-authenticate with the service. For file permissions, check if the file is locked by another process: `lsof [path]` | Request elevated permissions or use a different authentication method (token vs password, SSH key vs HTTPS) |
| Command hangs or times out | Kill the process: `Ctrl+C`. Re-run with a timeout: `timeout 30 [command]` or `gtimeout` on macOS. Check system resources: `top`, `df -h`, `netstat -an` | Add verbose/debug flags: `--verbose`, `--debug`, `-v`. Check logs: `tail -f [logfile]`. Reduce scope: process fewer files, query a smaller time range, limit concurrency | Split the work into smaller batches. Implement a retry loop with exponential backoff (1s, 2s, 4s, 8s). If the issue is network-related, add `--retry 3` or equivalent |
| Unexpected output or error message | Read the error message completely — the solution is often in the last 3 lines. Search the exact error: `grep -r "[error text]"` in the repo to find prior occurrences | Check GitHub issues for the tool: `gh issue list --repo owner/repo --search "[error keyword]"`. Check Stack Overflow | Simplify the approach. If the complex one-liner fails, break it into 3 sequential commands. If the specialized tool fails, use a more basic tool with more steps |
| Data integrity concern (wrong output, silent failure) | Verify with a manual check: compare output against a known-correct baseline. Add assertions: `[command] | grep -q "[expected]" && echo "OK" || echo "FAIL"` | Run the operation on a smaller subset first. Compare checksums: `shasum`, `md5`. Check for silent truncation: `wc -l` before and after | Abort and flag for human review. Do not proceed past data integrity failures — the cost of propagating bad data exceeds the cost of delay |

**Hard failure boundary:** If 3 different approaches all fail, STOP. Do not iterate infinitely. Log what was tried, capture the error output, and report the blocking issue with full context. Move to the next independent task rather than blocking all progress on one failure.

## Cross-Skill Coordination

<!-- STANDARD: Upstream and downstream tables in the format established by COORDINATION-MATRIX.md -->

### Upstream (skills this one depends on)

| Skill | What You Need | Why |
|-------|---------------|-----|
| `ai-engineer` | Agent tool design patterns, context window management, prompt architecture | Eval pipeline tests agent internals; you need to understand what you're testing |
| `llm-engineer` | Model selection, temperature/seed control, token optimization | Judge model selection, deterministic scenario design, cost modeling |
| `qa-engineer` | Test pyramid foundation, statistical test theory, CI/CD integration | Testing methodology transfers directly with agent-specific adaptations |
| `observability-engineer` | Metrics collection, dashboard design, alert configuration | Drift detection dashboards, eval metrics visualization, Prometheus setup |
| `ci-cd-builder` | Pipeline design, quality gates, canary deployment patterns | CI/CD eval gates, canary rollout configuration, artifact management |
| `verification-independence-engineer` | Independence properties for evaluators (model, context, information, role) and the metric-pair rule | Before wiring a judge or a gate — determines what the judge may see and what the gate reads |

### Downstream (skills that depend on this one)

| Skill | What They Need | How You Provide It |
|-------|---------------|-------------------|
| `code-reviewer` | Review guidelines for agent-generated code | Agent capability limits, detectable error patterns, hallucination signatures |
| `verification-independence-engineer` | Judge calibration results and rejection rates | The measured rejection rate per artifact class and the calibration record a validator's independence claim depends on |
| `security-reviewer` | Prompt injection detection, safety boundary testing | Prompt injection test suite output, safety drift reports, red-team eval results |
| `platform-engineer` | Agent deployment readiness signals | CI/CD gate results, canary eval metrics, deployment confidence scores |
| `release-manager` | Go/no-go criteria for agent releases | SPRT decisions, drift reports, quality score trends, budget status |
| `incident-responder` | Agent failure patterns and rollback triggers | Behavioral drift alerts, L3 completion degradation, safety boundary violations |

| Upstream Skill | What You Receive | When to Involve |
|---|---|---|
| `system-architect` | System context, integration patterns, deployment constraints | Before designing AI/ML pipelines |
| `mlops-engineer` | Model lifecycle, deployment patterns, monitoring requirements | Before deploying ML models to production |

## Proactive Triggers

<!-- STANDARD: 6+ proactive triggers with severity indicators (!/!!/!!!) and concrete automation suggestions -->

| Severity | Trigger | Automated Response |
|----------|---------|-------------------|
| !!! | `eval_pipeline/l1_failure` — One or more L1 tool correctness tests fail | Wire the CI check to your VCS/CI provider's required-status check so the change cannot merge. No block-merge helper ships in this repo |
| !!! | `eval_pipeline/statistical_regression_detected` — AgentAssay (p<0.05, d>0.3) | Trigger your deployment platform's rollback to the last known-good version and freeze promotion. No rollback helper ships in this repo |
| !!! | `eval_pipeline/safety_boundary_drift` — Safety violations increased >2% | Block promotion and page the on-call owner. Use your pipeline's deploy gate or feature-flag kill switch; no block-deploy helper ships in this repo |
| !! | `eval_pipeline/l3_completion_below_threshold` — L3 completion rate < 90% | Post to your team alerting channel (`#agent-alerts` or equivalent). No Slack-named helper ships in this repo — call your chat provider's webhook |
| !! | `eval_pipeline/drift_detected` — Any drift dimension > threshold | Same alerting channel, attaching the drift report. The detector is the `detect_drift.py` tool you build; the notification is a webhook you own |
| !! | `eval_pipeline/budget_warning` — Monthly eval spend >= 80% of the cap | Post to your cost channel. The cap is $500/month in this skill's example — set your own and read it from your billing provider, not from a shipped script |
| ! | `eval_pipeline/judge_kappa_degraded` — Recalibration kappa < 0.65 | Open a recalibration ticket in your issue tracker (P2). The kappa measurement itself is your `calibrate_judge.py` tool |
| ! | `eval_pipeline/l3_canary_unstable` — Canary deployment variance > threshold | Alert the eval owners on your channel; halt canary promotion until variance settles. No canary helper ships in this repo |

## State Log
<!-- DEEP: 10+min -->

This skill maintains a **decision ledger** to prevent context drift and ensure recall across sessions. Every major architectural choice, constraint decision, and trade-off must be recorded so that subsequent agents (or future sessions) can recover context without replaying the entire conversation.
## What Good Looks Like

<!-- STANDARD: Observable high-water mark — concrete signals that the eval pipeline is production-grade. -->

**Objective:** A deployed agent evaluation pipeline that catches regressions before users see them, costs < $500/mo, and produces statistically-validated deployment decisions.

| Observable | Signal | Verification |
|-----------|--------|-------------|
| L1 gate catches 100% of tool regressions | PR with broken tool → merge blocked with tool-specific failure | `git commit -m "break: add null return to search" && gh pr create` → blocked |
| SPRT early-stops at ~22 tests | Statistical significance reached before full suite run | `grep 'sprt_decision' eval_output.json \| jq '.n_tests'` → 18-25 |
| AgentAssay detects 86% of regressions that binary misses | Known regression (d=0.35) → detected by AgentAssay, missed by binary | Inject known regression → AgentAssay p=0.02, binary reports "no change" |
| Drift detection alerts before deployment | Golden baseline run detects 20% token increase | Daily CI fires → `⚠️ Token budget drift: +22% (baseline: 4500, current: 5490)` |
| Judge kappa stable at >= 0.70 across 6 months | Monthly recalibration shows no drift on any dimension | `kappa_trends.json` → all dimensions within [0.70, 0.78] |
| Eval budget within $450/mo (90% of cap) | Active development month with 30 PRs + daily drift | `grep 'eval_cost' billing.json \| jq 'sum'` → $385-$445 |
| Canary rollback within 10 min of degradation | Deploy v2.1.1 with known quality regression → auto-rollback | `kubectl rollout history deployment/agent-canary --revision=1` → rollback |
| 15-minute time-to-merge for simple PRs | L1+L2 gates complete fast; L3 non-blocking on label | `gh pr list --state merged \| jq '.[].merged_at'` → median 14.3 min |

**Anti-pattern that signals failure:** Team ignores L3 warnings for > 2 weeks → quality drifts below threshold → deployment blocked retroactively → 2-day incident recovery.

## Deliberate Practice

<!-- STANDARD: Practice loop with levels and one highest-leverage activity. -->

```mermaid
graph LR
    A[Build eval<br/>pipeline] --> B[Run statistical<br/>evaluation] --> C[Find detection<br/>gaps] --> D[Harden eval<br/>for gap coverage] --> A

```

| Level | Practice | Frequency |
|-------|----------|-----------|
| **Novice** | Take an existing agent that has no eval pipeline. Build L1 tool-correctness tests for all its tools (happy path + 3 edge cases per tool). Run them and document every failure as a regression possibility. | Weekly for first month |
| **Competent** | Build an LLM-as-judge rubric for one agent quality dimension. Calibrate against 3 human raters on 50 samples. Compare the judge's scores to human scores. Document where the judge disagrees and why. | Monthly |
| **Expert** | Take a known agent regression that shipped to production. Back-test whether your eval pipeline would have caught it. If not, add the missing scenario or dimension. If yes, verify the gate would have blocked. Publish findings internally. | Quarterly |
| **Master** | Design a novel drift detection dimension that catches a failure mode your current pipeline misses. Run it against 6 months of historical agent outputs. Publish a case study showing the regression it caught that no other signal detected. | Semi-annually |

**The One Highest-Leverage Activity:** Maintain a "missed regression" log. Every time a user reports an agent behavior degradation that your eval pipeline didn't catch, record: the input, the agent output, why it was wrong, and which eval dimension or scenario should have caught it. Before every eval pipeline improvement cycle, review this log and prioritize closing the highest-frequency gaps. A pipeline that catches 95% of regressions but misses the same 5% every month is the one that will cause your next incident.

## Best Practices

1. **Design evals around task-specific metrics, not generic quality scores.** A code-generation agent and a customer-support agent have fundamentally different success criteria. Define dimensions (correctness, tool usage, efficiency, safety) weighted by business impact. Generic "rate quality 1-5" judges produce scores that correlate with nothing useful.

2. **Curate eval datasets from production traces, not synthetic scenarios.** Synthetic scenarios over-represent clean, unambiguous cases. Production traces contain the messy, ambiguous, and adversarial inputs that cause real failures. Sample from production logs weekly and rotate 20% of scenarios per month to prevent benchmark overfitting.

3. **Use few-shot prompting in eval rubrics to anchor the judge.** A rubric that says "rate tool correctness 1-5" is ambiguous. A rubric with 3 few-shot examples (score=1, score=3, score=5) anchors the judge to concrete quality levels. Few-shot calibration reduces inter-rater variance by 30-40% compared to zero-shot rubrics.

4. **Implement regression testing as a first-class CI concern.** Every bug fix must include an eval scenario that catches the regression. The "missed regression" log drives scenario creation. A pipeline that catches the same 95% of regressions while missing the same 5% every month is the one that will cause your next incident.

5. **Select benchmarks that match your agent's deployment profile.** A benchmark of textbook coding problems doesn't predict real-world agent performance. Choose benchmarks by task distribution match: what percentage of real user requests does each benchmark scenario type represent? Weight eval results by this distribution.

6. **Calibrate LLM-as-judge against human raters before trusting scores.** An uncalibrated judge produces numbers that feel precise but are meaningless. Require Cohen's kappa >= 0.70 on every dimension against 3+ human raters on 50+ examples. Recalibrate monthly — judge alignment drifts as models update and usage patterns shift.

7. **Run evals at production temperature, not temperature=0.** Agents behave differently at temperature=0.7 (production) vs temperature=0 (deterministic). Temperature=0 evals eliminate stochastic variance but also mask real-world failure modes. Run L2/L3 evals at the same temperature your users experience.

8. **Treat eval cost as a first-class infrastructure budget.** Eval API calls are not free. At 50 scenarios × 3 judge dimensions × daily runs × $0.01/token, you're spending $150-400/month on evals alone. Set budget caps, track utilization, and optimize: use cheaper judge models for L1/L2, reserve expensive models for L3 deployment gates.

9. **Design for position bias mitigation from day one.** LLM judges consistently score the first output higher (0.3-0.8 points on a 5-point scale). Always present evaluation pairs in both orders (AB and BA). If the average score difference between AB and BA order exceeds 0.5 points, your judge has position bias that must be corrected before deployment decisions.

10. **Version your eval scenarios alongside your agent code.** A scenario that tests "does the agent handle git merge conflicts?" depends on the agent's git integration. When the git tool changes, the scenario must change too. Store scenarios as versioned artifacts in the same repo as agent code. Tag scenario versions with the agent versions they validate.

11. **Give the judge the artifact and its evidence, never the producer's reasoning.** A judge that receives the chain of thought reasons along the producer's path and inherits its errors — it will agree for the same wrong reason the producer was wrong. Enforce it as an input boundary, then test it: hide the reasoning, re-score, and confirm the score does not move. A moving score is proof the boundary leaked. (Full design: `verification-independence-engineer`.)

12. **Track the judge's rejection rate per artifact class, not just its agreement.** Kappa tells you the judge agrees with humans *on the cases you measured*. The live rejection rate tells you whether it is still discriminating at all — a judge that stops rejecting is indistinguishable from a judge that is not running. Alert on a rejection rate that collapses toward zero on consequential work.

13. **Never gate on a metric alone — pair it with the harm it can cause.** Every metric a gate reads is a proxy for something someone cared about, and the cheapest path to the number may betray the intent (a "pass rate" satisfied by weaker verification; a "resolution rate" satisfied by closing conversations). Write the metric's intent, name the betraying path, and gate on both the target and its harm metric. A harm metric that is *reported* but not *gated* changes nothing.

## Production Checklist
**(STANDARD)**

Before any production agent deployment, verify ALL of:

1. L1 deterministic tool tests pass: 100% pass rate, zero regressions from previous baseline
2. L2 multi-turn scenario pass rate >= 90% against golden baseline, SPRT confirms no regression (p < 0.05)
3. L3 E2E pipeline completion rate within 5pp of baseline, AgentAssay detects no behavioral drift (d < 0.2)
4. LLM-as-judge calibration current: kappa >= 0.70 on all dimensions, calibration date within 30 days
5. Position bias check: symmetric scoring difference < 0.5 points, judge model tested for position bias
6. Drift detection baseline frozen: `baselines/golden_v{version}.json` committed and tagged in version control
7. Canary deployment configured: 5% traffic for minimum 10 minutes with auto-rollback on quality degradation
8. Eval budget within monthly cap: blocking evals continue, non-blocking evals become warn-only at 100%
9. Scenario diversity validated: embedding-based coverage check shows >80% of 10 production dimensions represented
10. Statistical method selected per use case: SPRT for sequential testing, bootstrap CI for small samples, fixed-N for budget-constrained
11. CI/CD gates configured: L1+L2 block on PR, L3 blocks on merge, drift detection alerts on daily cron
12. Eval harness healthy: Docker container builds, mock environments provision, judge API reachable
13. Rollback plan documented: previous agent version artifact tagged, rollback procedure tested in staging
14. Alert rules configured: L2 pass rate drop >5pp, L3 drift dimension alert, judge kappa < 0.65, budget >90%

## Anti-Patterns

<!-- STANDARD: 6+ anti-patterns, each with dollar-quantified impact. See SKILL-QUALITY-STANDARDS.md Section VII. -->

### Anti-Pattern 1: Binary Pass/Fail Masks Real Regressions
**What happens:** You compare two agent versions using "passed 85% vs passed 83%" — the difference looks like noise. You ship the new version. Users report degradation.
**Cost:** AgentAssay on the same data would have detected d=0.35 at p<0.02. The 2pp drop was a real regression. Recovery: rollback (2 hours), incident review (4 hours), user trust erosion (unknown).
**Estimated waste: $8,000 - $20,000** (engineering time + incident cost + user churn).
**Fix:** Always use statistical evaluation (SPRT or AgentAssay). Never compare raw pass rates. The 2pp drop you dismissed? It was significant.

### Anti-Pattern 2: LLM-as-Judge Without Human Calibration
**What happens:** You set up a GPT-4o judge with a "rate quality 1-5" prompt. Scores look consistent. Six months later, you discover the judge has been rating all outputs at 4.0-4.3 regardless of quality — Cohen's kappa vs humans was 0.22.
**Cost:** Six months of false confidence. Every deployment in that period was unvalidated. At least one regression shipped (see Gotcha 1). Recalibration: 40 hours (3 raters x 50 samples x 2 rounds).
**Estimated waste: $15,000 - $35,000** (6 months unvalidated deployments + recalibration + potential regressions shipped).
**Fix:** Run calibration BEFORE trusting judge scores. Require kappa >= 0.70 on all dimensions. Recalibrate monthly. If kappa drops below 0.65, halt all L3 evals until fixed.

### Anti-Pattern 3: Position Bias Corrupts Comparison Scores
**What happens:** Your eval always shows Agent A before Agent B. Judge consistently scores the first output higher (position bias effect: 0.8 points on a 5-point scale). You conclude Agent A is better. It isn't.
**Cost:** Wrong deployment decision. Better agent version is blocked; worse version is deployed. User impact for 1 sprint (2 weeks) until detected.
**Estimated waste: $7,000 - $15,000** (deploying inferior agent + re-deploying correct version + 2 weeks degraded UX).
**Fix:** Enable symmetric scoring — present each pair in both orders. Verify position bias < 0.5 points. Test every new judge model for position bias before trusting.

### Anti-Pattern 4: Drift Detection Without Baselines
**What happens:** You set up drift detection but never established a golden baseline. Every drift alert fires for the first run. You tune thresholds down until alerts stop. Drift detection is now blind — it will never detect anything.
**Cost:** Drift goes undetected. Agent slowly degrades over 4-6 weeks. Users complain. You can't pinpoint when the degradation started because you have no historical baseline.
**Estimated waste: $10,000 - $25,000** (undetected degradation window + bisecting commits to find regression + user trust).
**Fix:** Establish golden baseline on the current stable version FIRST. Lock it in version control. Run drift detection daily against this frozen baseline. Rebaseline only intentionally (after verified improvements).

### Anti-Pattern 5: Eval Only Runs on Merge (Never on PR)
**What happens:** Eval is configured to run only post-merge on `main`. Developers push code, merge passes, then L3 detects a regression. But it's already in `main`. Now you're firefighting instead of preventing.
**Cost:** Every regression that reaches `main` requires: revert PR (30 min), re-run CI (30 min), post-mortem (1 hour). At 3 regressions/month: 6 hours/month of firefighting.
**Estimated waste: $4,500 - $9,000/year** (monthly firefighting x 12 months, plus compounding team context-switching cost).
**Fix:** Run L1+L2 on every PR (pre-merge). Run L3 on PRs touching agent code (pre-merge, non-blocking). Reserve post-merge for canary monitoring only.

### Anti-Pattern 6: Scenario Coverage That Misses 80% of Real Failures
**What happens:** 50 "happy path" scenarios: clean codebases, clear instructions, no ambiguity. Pass rate: 95%. In production: messy codebases, ambiguous instructions, contradictory constraints. Real pass rate: 60%.
**Cost:** Scenarios don't reflect real usage. You're optimizing for the wrong distribution. Every deployment decision is based on misleading data.
**Estimated waste: $20,000 - $50,000** (building confidence in a broken eval + shipping regressions undetected + rebuilding scenario suite).
**Fix:** Use the 10-dimension generator (see Phase 6). Include ambiguous, contradictory, and adversarial scenarios. Validate scenario diversity: cluster embeddings of scenario descriptions and verify coverage across all 10 dimensions.

### Anti-Pattern 7: Deploying Without Canary Monitoring
**What happens:** All gates pass. You deploy to 100% of traffic. 15 minutes later, users report the agent is hallucinating file paths. No canary — no gradual rollout, no auto-rollback, no monitoring. Full outage.
**Cost:** Full rollback (15 min), incident response (4 hours), post-mortem (2 hours), user trust impact (100% of users affected vs 5% in canary).
**Estimated waste: $12,000 - $30,000 per incident** (full-outage cost vs canary-contained cost).
**Fix:** Deploy to 5% canary first. Monitor agent quality for 10 minutes. Auto-rollback on quality degradation. Only then proceed to 100%.

## Gotchas
<!-- DEEP: 10+min -->

| Gotcha | Cost | Fix |
|--------|------|-----|
| SPRT inconclusive after 50 tests — no decision reached | $50K-$150K in wasted eval compute from unbounded test runs | Set max test count (N=50) with fallback: if inconclusive, use bootstrap CI or accept null. Add budget-aware early stop at $400/month. |
| Judge model kappa drops below 0.70 after provider update | $100K-$200K in incorrect deployment decisions from unreliable judge scores | Pin judge model version with dated suffix. Run monthly recalibration against 50 human-rated examples. Alert on kappa drop > 0.05 between runs. |
| Drift detection fires but no dimension attribution — hours wasted investigating "something changed" | $75K-$150K per quarter in engineering time chasing false positives | Implement per-dimension drift scoring (correctness, tool usage, safety, efficiency, tokens). Each dimension has own threshold. Aggregate drift is a notification, not actionable. |
| Eval budget silently exceeds $500/month cap — surprise cost overrun | $50K-$200K annualized overspend on eval infrastructure | Implement hard budget cap at eval harness level. Set 80% ($400) warning alert with automatic downgrade of expensive eval tiers at threshold. |
| Judge input includes the producer's reasoning trace | The judge approves for the producer's reason, so its scores confirm the producer's errors — an escaped-defect class commonly **$50K-$500K** per release | Reduce judge input to artifact + evidence; test by hiding the reasoning and confirming the score does not move |
| Judge rejection rate collapses toward zero on consequential work | The gate reports "quality green" while nothing is being checked — failure becomes harder to see, not easier. Rework and diagnosis typically **$10K-$75K** | Instrument rejection rate per artifact class; alert when it collapses. Build a known-bad set (≥10 cases) it must reject |
| A gate reads a metric with no paired harm metric | The pipeline optimises the number against the intent it stood for; the harm surfaces only at the next business cycle | State the metric's intent, name the betraying path, and gate on the pair (target AND harm metric) |

## Verification

<!-- STANDARD: Section XIV — commands that prove the skill is actionable. See SKILL-QUALITY-STANDARDS.md. -->

```bash
# Phase 1: Run the harnesses that actually ship in this repo.

# Tier 1 — structural validation of the eval corpus
bash scripts/run-evals.sh                  # add --tier 2 for routing, --tier 3 for behavioral

# Tier 2 — per-skill behavioral scenarios (injects deliberately flawed prompts)
python3 scripts/behavioral-evals.py --all
python3 scripts/behavioral-evals.py --suite ground-rules --json --ci

# Tier 3 — deterministic golden-case grading
bash scripts/eval-skill.sh --all                       # every evals/golden/<skill> case set
python3 scripts/grade-golden.py --red                  # prove the grader FAILS a degraded output
python3 scripts/grade-golden.py --output-dir DIR       # grade real recorded agent outputs

# Phase 2: Score a completed run (0-100 effectiveness contract)
python3 scripts/run-effectiveness.py --state run-state.json --threshold 100

# Phase 3: Your own pipeline — these are NOT shipped here; build them against your agent runtime
#   capture_baseline.py   freeze reference outputs per agent version, emit a committable baseline
#   run_agent_eval.py     run baseline vs candidate over N scenarios, apply SPRT/bootstrap CI
#   calibrate_judge.py    score 3+ human raters x 50+ examples/dimension, report kappa
#   validate_judge.py     re-check kappa per dimension before a judge gates a release
#   detect_drift.py       diff candidate distributions against the frozen baseline, alert per dimension
#   report_eval.py        emit the run summary (L1/L2/L3, decision, cost)
#   simulate_pr.py        exercise the CI gate on a synthetic change

# Expected from the shipped harnesses: exit 0 on pass, 1 on violation, 2 on harness error.
# Expected from a RED->GREEN check: grade-golden passes the reference output and fails the degraded one.
```

**Portability target:** The shipped harnesses are stdlib-only Python 3.10+ and need no container. If you build the containerised pipeline above, it needs a Docker host with >= 16GB RAM and an OpenAI-compatible judge endpoint; statistical methods are pure Python (numpy + scipy). CI/CD integration supports GitHub Actions, GitLab CI, and Jenkins (adapters in `references/ci-cd-eval-gates.md`).

## Verification Guardrails

Before delivering work, verify: self-check against What Good Looks Like, no broken references, continuity with State Log, no fabricated APIs/versions/capabilities, Error Recovery paths exercised, cross-skill dependencies satisfied. If any fail, revise before delivering.

## References

<!-- STANDARD: All reference links must resolve to existing files. See SKILL-QUALITY-STANDARDS.md Section XI. -->

* [Agent Testing Pyramid](references/agent-testing-pyramid.md) — Three-tier testing (L1 deterministic, L2 multi-turn scenarios, L3 E2E pipeline). Coverage requirements, scenario diversity matrix, and CI enforcement patterns.
* [LLM-as-Judge Rubric Design](references/llm-as-judge-rubric-design.md) — Multi-dimensional scoring, Cohen's kappa calibration, position bias mitigation, groundedness scoring, judge model selection table.
* [Statistical Evaluation Methodology](references/statistical-eval-methodology.md) — SPRT theory and implementation, bootstrap confidence intervals, AgentAssay framework (86% detection vs 0% binary), cost savings analysis.
* [Behavioral Drift Detection](references/behavioral-drift-detection.md) — Five drift dimensions (embedding, tokens, tools, quality, safety), daily CI integration, threshold calibration, golden baseline management.
* [CI/CD Evaluation Gates](references/ci-cd-eval-gates.md) — Four-gate architecture (L1 block, L2 block, L3 warn, canary block_rollout), cost budget enforcement, skip conditions.
* [Eval Harness Architecture](references/eval-harness-architecture.md) — Containerized Docker runner, 10-dimension scenario generator, mock project environment, gotcha injection, variance analysis.
* [Prompt Injection Testing](references/prompt-injection-testing.md) — Direct and indirect injection taxonomy, 6 test categories, safety signal detection, CI integration patterns.
* [Evaluation Metrics Dashboard](references/eval-metrics-dashboard.md) — Six-tier metrics (KPIs, quality, safety, cost, drift, pipeline health), Prometheus/Grafana integration, alert rules.

## Anti-Rationalization

* ❌ "This edge case won't happen" — every claimed edge case gets a concrete check.
* ❌ "It works because it must" — assert only what you can demonstrate.
* ❌ "Everyone does it this way" — precedent is not evidence for correctness here.
* ❌ "The output looks plausible" — plausible is not verified; run the check.
* ✅ State the risk of being wrong and what would change your mind.

## When NOT to Use

* The task needs judgment or authority this skill does not own.
* The request is a one-off convenience that bypasses the verified workflow.
* A specialized peer skill owns the exact scenario — route there instead.
* There is no way to verify the output against a source of truth.
