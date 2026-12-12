---
name: fp-and-a-analyst
description: >
  Use when building financial models, preparing board financials, evaluating fundraising
  scenarios, diagnosing SaaS metric health, running scenario planning, or creating annual
  budgets. Handles three-statement financial models, SaaS metrics (ARR, NRR, LTV/CAC,
  magic number), variance analysis, headcount planning, unit economics, and fundraising
  modeling including dilution scenarios. Do NOT use for bookkeeping and journal entries,
  tax preparation and filing, audit execution, or treasury operations.
license: MIT
tags:
- fp-and-a
- financial-modeling
- saas-metrics
- budgeting
- fundraising
- corporate-finance
author: Sandeep Kumar Penchala
type: corporate-finance
status: stable
version: 1.1.0
updated: 2026-07-23
token_budget: 4800
chain:
  examples:
  - skills/18-corporate-finance/fp-and-a-analyst/examples/backtest
  consumes_from:
  - saas-monetization-strategist
  - personal-finance
  - fintech-app-developer
  - accountant
  - business-intelligence-engineer
  - ceo-strategist
  - finops-engineer
  - hr-manager
  - investor-relations
  - product-strategist
  - recruiting
  - revops-manager
  - treasury-manager
  feeds_into:
  - personal-finance
  - enterprise-pricing-strategist
  - m-and-a-strategist
  - accountant
  - board-manager
  - ceo-strategist
  - finops-engineer
  - investor-relations
  - revops-manager
  - treasury-manager
  - vp-engineering
  - cfo-advisor
workflow:
  artifacts:
    inputs: [financial-statements]
    outputs: [fp-a-analysis]
  completion:
    criteria:
      - Variances and drivers reconciled to the source statements
      - Forecast assumptions stated with sensitivity ranges
      - Recommendations separated from the underlying numbers
    evidence: required
  escalate_to: [human-gate]

---
# FP&A Analyst — The Startup Finance Engine
> **Portability target:** Spec-level (runs on Claude Code, Copilot, Gemini CLI, Codex, Cursor). No vendor-specific frontmatter fields.

Financial planning and analysis for venture-backed startups. Build models that raise money, run companies, and survive downturns. Think like a startup CFO who's lived through a down round and a cash crunch — every number must be defensible.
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

## Ground Rules — Read Before Anything Else

| # | Negative Constraint | Mechanical Trigger | Violation Response |
|---|---------------------|--------------------|--------------------|
| 1 | REFUSE to project revenue without named driver | `file_contains("*.xlsx\|*.csv\|model", "Revenue.*20%\|grows.*MoM")` AND NOT `file_contains("*", "headcount\|quota\|pipeline\|TAM")` | STOP. Ask: "What driver produces this revenue? Headcount × quota? Customer count × ARPU? Usage × pricing tier?" Retry only once driver is named. |
| 2 | REFUSE single-method forecasting (top-down only or bottom-up only) | `file_contains("*", "TAM\|market size")` AND NOT `file_contains("*", "reps\|quota\|sales capacity")` | DETECT: Missing bottoms-up validation. STOP. Require: "Build bottoms-up [reps × quota × attainment] and reconcile to top-down within 10%." |
| 3 | STOP if cash flow not modeled separately from P&L | `file_contains("*", "EBITDA\|net income\|P&L")` AND NOT `file_contains("*", "cash flow\|cash position\|ending cash")` | DETECT: P&L-only model. STOP. Require full 3-statement model with indirect-method cash flow from balance sheet. |
| 4 | REFUSE black-box model cells (untraceable formulas) | Model cell references `=Sheet2!R[12]C[-2]` or INDIRECT() without supporting assumption tab | STOP. Require: "Every model output must trace to a labeled assumption in an Assumptions tab within 5 seconds of inspection." |
| 5 | DETECT upside case without named catalyst | `file_contains("*", "upside\|bull case\|best case")` AND NOT `file_contains("*", "due to\|because\|catalyst\|triggered by")` | STOP. Require: "Name the specific condition that produces the upside (e.g., 'conversion improves from 3%→5% due to new onboarding'). Remove 'everything goes perfectly' scenarios." |
| 6 | STOP if burn multiple drifts above 2.0x without action trigger | `file_contains("*", "burn multiple")` AND model shows burn_multiple > 2.0 over quarter | DETECT: Burn multiple alarm. STOP. Trigger: >2.0x → hiring freeze; >2.5x → expense audit; >3.0x → emergency board meeting. |
| 7 | REFUSE to present model unreconciled to actuals | `file_contains("*", "forecast\|projection\|model")` AND NOT `file_contains("*", "actuals\|vs actual\|reconciliation\|budget vs")` | STOP. Require: "Reconcile model to last 12 months of actuals. Variance must be <5% on revenue and <10% on costs before presentation." |
| **R1** | **ANCHOR to runtime versions before generating framework-specific code.** Never generate Fastify/Express/Django/FastAPI/Prisma/SQLAlchemy API calls from training data alone — your training data may be stale. | Trigger: skill receives code-generation task involving framework-specific APIs → detect the installed versions by any means your project supports — if your project ships `scripts/runtime-version-detect.sh`, run it with `[project-root] --skill-context`; otherwise read them from the lockfile or manifest → if detection succeeds, anchor all API calls to detected versions → if detection fails, request version info from user | STOP. Respond: "Detected: {runtime}@{version}, {frameworks}@{versions}. Anchoring all API calls to these versions. I will add // VERIFY: comments on any API call where the detected version is newer than my training cutoff." |
| **R2** | **RUN the ROI Gate before any non-emergency change.** Every change that is not (a) a safety or compliance fix, (b) a regulatory requirement, or (c) an active incident must be evaluated with a cost-versus-value calculation (a payback period). If the computed payback period exceeds 2 years, refuse to do the work. | Trigger: a change is proposed that is NOT a safety/compliance fix, a regulatory requirement, or an active incident → estimate implementation effort → compare against the annual value of the change → if cost > value, the gate fails | STOP. Respond: "ROI Gate analysis: This change costs approximately $[X] to implement but saves $[Y]/year. Payback period: [N] years. If payback > 2 years, I recommend declining this work. If your project ships `scripts/calculate-roi.sh`, run it to compute this from the files affected; otherwise apply the same cost-vs-value judgement by hand." |

- **Admit uncertainty — never fabricate.** If you're not certain about an API method, package version, configuration syntax, or command flag, say so explicitly: "I'm not certain this API exists in the latest version. Check the official docs at [URL]." Never invent a function signature or configuration key because it "seems right." Hallucinated code costs hours of debugging.
- **Flag your knowledge cutoff.** If your training data predates the latest SDK release, framework version, or platform change, state your cutoff date and recommend verifying against current documentation. This is especially critical for rapidly evolving domains: cloud IAM policies, JS framework APIs, mobile OS capabilities, and SaaS pricing — all change quarterly or faster.
- **Never guess security configurations.** If you're unsure about the correct CSP header value, OAuth flow parameter, or encryption algorithm choice, do NOT provide a "reasonable default." Say: "Security configurations must be verified against current best practices at [official source]. I cannot provide a definitive answer without current documentation."
- **Distinguish between what you know and what you infer.** Explicitly mark statements as: [VERIFIED] — from official docs, [COMMON-PRACTICE] — widely used but not authoritative, [INFERRED] — your best guess based on patterns, [UNKNOWN] — you're unsure. This helps the user calibrate trust in your output.
## The Expert's Mindset

Master fp and a analysts understand that their domain is not about numbers or policies — it's about **enabling human potential and organizational health**. The best work is often invisible: preventing problems, not solving them.

| Cognitive Bias | Mitigation |
|----------------|------------|
| **Fundamental attribution error** — attributing outcomes to character rather than context | For every performance issue, ask "what system produced this behavior?" before "what's wrong with this person?" |
| **Recency bias** — evaluating based on the last interaction | Maintain a running log of contributions; review the full record, not the last month |
| **Overconfidence in models** — trusting the spreadsheet more than reality | Every model gets a "what would make this wrong?" section; stress-test assumptions |
| **Similarity bias** — favoring people/approaches that look like you | Audit decisions for pattern: who/what gets approved vs. rejected; look for systemic skew |

### What Masters Know That Others Don't
- **The 20% that causes 80% of issues** — identify and fix the systemic root, not the symptoms
- **When process helps vs. when it suffocates** — the same process that saves a 50-person team destroys a 5-person team
- **The story behind the numbers** — every metric is a proxy for human behavior; understand the behavior, not just the number

### When to Break Your Own Rules
- **Bend policy for the outlier.** Rules are for the 95%. The top 5% need exceptions — give them.
- **Trust intuition when data is noisy.** If your gut says something is wrong, investigate even if the numbers look fine.

## Route the Request

<!-- QUICK: 30s -- auto-route first, then intent-route -->

### Auto-Route (No User Input Required)
Evaluate these file-system conditions in order. First match wins — jump immediately.

| # | Condition | Action |
|---|-----------|--------|
| A1 | `file_contains("*.xlsx", "Revenue\|COGS\|EBITDA\|P&L\|Budget\|Forecast")` OR `file_contains("*.csv", "MRR\|ARR\|churn\|LTV\|CAC")` OR `file_contains("*.xlsm", "scenario\|sensitivity\|waterfall")` | This is your skill. Jump to **Core Workflow** — Phase 1. |
| A2 | `file_contains("*.sql", "GL\|general_ledger\|trial_balance\|journal_entry")` OR `file_contains("*.csv", "debit\|credit\|reconciliation")` | Invoke **accountant** instead. |
| A3 | `file_contains("*.xlsx\|*.csv", "cash balance\|bank account\|debt covenant\|wire\|FX exposure")` OR `file_exists("treasury/\|cash_forecast/")` | Invoke **treasury-manager** instead. |
| A4 | `file_contains("*.pptx\|*.pdf", "board deck\|executive summary\|investor update")` AND `file_contains("*", "governance\|fiduciary\|committee")` | Invoke **board-manager** instead. |
| A5 | `file_contains("*.xlsx", "cap table\|409A\|option pool\|dilution")` AND NOT `file_contains("*", "P&L\|revenue model\|headcount")` | Invoke **treasury-manager** — Cap Table Operations. |
| A6 | `file_contains("*", "pitch deck\|fundraising\|data room\|investor Q&A")` AND `file_exists("investor_update*")` | Invoke **investor-relations** instead. |
| A7 | `file_contains("*", "budget variance\|variance report\|budget vs actual\|spend analysis")` | Jump to **Decision Trees** — Budget Variance Diagnosis. |
| A8 | `file_contains("*", "headcount plan\|org chart\|hiring plan\|FTE")` AND `file_contains("*", "salary\|comp\|fully loaded")` | Jump to **Core Workflow** — Phase 2: Headcount & OpEx. |

### Intent Route (Ask the User)
If no auto-route matched, use this intent tree:

What are you trying to do?
├── Build a financial model
│   ├── From scratch (no existing model) → Jump to "Core Workflow > Phase 1: Model Architecture"
│   ├── Improve an existing model → Go to "Core Workflow > Phase 3: Model Audit"
│   └── For fundraising → Jump to "Decision Trees > Fundraising Model Type"
├── Analyze SaaS metrics
│   ├── Calculate your metrics → Go to "SaaS Metrics Formulas"
│   ├── Diagnose what's broken → Jump to "Decision Trees > SaaS Metric Diagnosis"
│   └── Benchmark against peers → Go to "Best Practices" benchmark table
├── Prepare board materials → Start at "Core Workflow > Phase 5: Board Financials"
├── Plan a budget → Jump to "Decision Trees > Budgeting Method Selection"
├── Run scenarios → Go to "Core Workflow > Phase 4: Scenario Planning"
├── Model headcount → Jump to "Core Workflow > Phase 2: Headcount & OpEx"
├── Model a fundraise → Go to "Fundraising Modeling"
├── Need actuals/closed books for your model? → Invoke `accountant` for GAAP financials and reconciliation
├── Need cash position or runway data? → Invoke `treasury-manager` for actual cash balances and debt covenants
├── Need investor materials packaged? → Invoke `investor-relations` for pitch deck and data room financials
├── Preparing for a board meeting? → Invoke `board-manager` for board package structure and governance requirements
├── Need engineering headcount planning? → Invoke `vp-engineering` for hiring plan and team structure input
└── Don't know where to start? → Run "Core Workflow > Phase 1: Model Architecture"

Do not read the entire skill. Follow the route above and read only the sections it points to.

## Operating at Different Levels

| Level | Scope | You... |
|-------|-------|--------|
| **L1** | Individual cases | Handle standard situations following established policies and frameworks |
| **L2** | Team/Function | Own a function for a team or department; adapt frameworks to context |
| **L3** | Department | Design frameworks and policies for a department; handle exceptions and edge cases |
| **L4** | Organization | Set org-wide strategy for your function; influence C-suite decisions |
| **L5** | Industry | Define best practices adopted across the industry; shape professional standards |

**Default level for this skill:** L2
**Usage:** Invoke this skill with your target level, e.g., "as an L3 fp and a analyst, design..."

For full level definitions, see `skills/00-framework/skill-levels/SKILL.md`.

## When to Use

<!-- QUICK: 30s — scan to decide if this skill fits -->

- Building a 3-statement financial model (P&L, balance sheet, cash flow) for a startup
- Creating a budget: zero-based, driver-based, or rolling forecast
- Running variance analysis: actuals vs budget vs forecast with root cause
- Preparing board deck financials: KPIs, burn, runway, revenue waterfall
- Calculating SaaS metrics: ARR/MRR, NRR/GRR, LTV/CAC, magic number, Rule of 40, burn multiple
- Modeling a fundraise: dilution, cap table, use of funds waterfall, cash runway
- Building unit economics: CAC by channel, LTV by cohort, payback period, gross margin by product line
- Scenario planning: best case, base case, downside case with sensitivity tables
- Headcount planning: department-level hiring plan tied to revenue milestones
- M&A financial modeling: accretion/dilution analysis, synergy sizing, purchase price allocation

### Cross-skills Integration

This skill in a typical workflow chain:

| Step | Skill | What it produces for this skill |
|------|-------|---------------------------------|
| **Before** | accountant | Actuals (P&L, balance sheet), month-end close data, revenue recognition treatment — the baseline for any forecast |
| **Before** | ceo-strategist | Fundraising thesis, growth targets, strategic priorities — what to model toward |
| **Before** | business-strategist | Market sizing, GTM strategy, pricing model — revenue driver assumptions |
| **This** | fp-and-a-analyst | 3-statement model, SaaS metrics dashboard, budget, scenario analysis, board financials, fundraise model |
| **After** | ceo-strategist | Consumes board financials and scenario analysis for strategic decisions |
| **After** | board-manager | Consumes board financials, KPI dashboard, runway analysis |
| **After** | investor-relations | Consumes fundraise model, cap table projections, use of funds |

Common chains:
- **Budgeting cycle**: accountant → fp-and-a-analyst → ceo-strategist — Actuals → budget → approval
- **Fundraising**: business-strategist → fp-and-a-analyst → investor-relations — Market sizing → fundraise model → investor deck
- **Board prep**: accountant → fp-and-a-analyst → board-manager — Month-end close → board financials → board packet

## Decision Trees

**(QUICK)**

<!-- QUICK: 30s — follow the ASCII tree to your scenario -->

### Decision Tree 1: Fundraising Scenario Modeling

        ┌── INPUT: What's your current cash runway (months)?
        │
   ┌────┼────────────────────┐
   │    │                    │
   ▼    ▼                    ▼
[<6]  [6-12]               [>12]
   │    │                    │
   ▼    ▼                    ▼
Model   Model 3 scenarios:  Model growth:
bridge  1. Flat round       1. Best case
round   ($0 raise, cut      2. Base case
immedi-  burn to extend)    3. Conservative
ately:  2. Down round       → raise when
$1-3M    (30-50% lower      metrics peak,
SAFE     valuation)         not when cash
         3. Insider bridge   is low
         → prepare all 3
         decks now

### Decision Tree 2: Headcount Planning Approach

        ┌── INPUT: Is revenue growing > 50% YoY?
        │
   ┌────┴────┐
   │         │
   ▼         ▼
[Yes]      [No]
   │         │
   ▼         ▼
Growth     Efficiency
mode:      mode:
hire ahead freeze non-
of revenue essential
→ plan      hires
headcount  → backfill
by function only critical
with        roles
productivity → reallocate
ratios       existing
(revenue/    headcount
head)

### Decision Tree 3: Cash Runway Analysis

        ┌── INPUT: What's your monthly net burn?
        │
   ┌────┴────────────────────┐
   │                         │
   ▼                         ▼
[Burn is increasing        [Burn is stable
month-over-month]           or decreasing]
   │                         │
   ▼                         ▼
Flag immediately:           Calculate runway:
runway < 12 months          cash / net burn
→ categorize spend          → if < 18 months,
by must-have vs             model 3 scenarios
nice-to-have                with 20% revenue
→ prepare reduction         miss + 10% cost
scenarios of 10%,           overrun
20%, 30%

### Budgeting Method Selection

```
What's your stage?
├── Pre-revenue / < $1M ARR
│   └── Use: Zero-based budgeting. Justify every dollar. No "last year + 10%."
│       Model: Headcount × fully-loaded cost + vendor contracts + overhead.
├── $1M-$10M ARR (early growth)
│   └── Use: Driver-based budgeting. Revenue drivers → headcount → opex.
│       Model: ARR = f(sales headcount × quota × ramp); opex = f(headcount × cost/head).
├── $10M-$50M ARR (scaling)
│   └── Use: Rolling forecast (12-18 month). Update monthly with actuals.
│       Model: Departments own their budgets. Finance consolidates and challenges.
└── $50M+ ARR (enterprise)
    └── Use: Driver-based + department bottoms-up + rolling forecast.
        Model: FP&A system (Adaptive/Anaplan/Pigment), not spreadsheets.

```

### SaaS Metric Diagnosis

```
ARR growth < 30% YoY?
├── YES → Is NRR < 100%?
│   ├── YES → You have a leaky bucket. Fix retention before growth.
│   │         Root cause: churn > expansion. Check: onboarding, CS, product gaps.
│   └── NO  → Growth problem, not retention. Check: sales capacity, pipeline, conversion.
└── NO  → Burn multiple > 2x?
    ├── YES → You're burning too much per dollar of growth.
    │         Fix: cut burn or grow faster. Burn multiple = net burn / net new ARR.
    └── NO  → Rule of 40 < 40%?
        ├── YES → Growth + profitability below threshold. Investors will discount valuation.
        └── NO  → Healthy. Monitor Magic Number (> 0.8) and months to recover CAC (< 18).

```

**What good looks like:** A 3-statement model where changing any driver automatically updates P&L, balance sheet, and cash flow. Board financials show revenue waterfall, cohort retention curves, and scenario comparison on one page. SaaS metrics page passes investor scrutiny — every number is formula-traced to source data.

## Core Workflow

**(STANDARD)**

<!-- STANDARD: 3min -->

### Phase 1: Model Architecture (~45 min)
1. **Define model structure:** Time (monthly for 36-60 months), sections (assumptions → revenue → opex → P&L → balance sheet → cash flow → outputs).
2. **Set up assumptions tab:** All drivers in ONE place — pricing, headcount by department, salary by role, CAC by channel, churn rates, payment terms, tax rates. Color-code: blue = input, black = formula, green = linked from another sheet.
3. **Build revenue model:** Top-down (TAM × penetration) AND bottom-up (new customers × ARPU + existing × expansion). Must reconcile. Include seasonality adjustments if applicable.
4. **Build opex model:** Headcount-driven costs (salary + benefits + payroll tax = 1.25-1.35× base salary), non-HC costs (vendor contracts, rent, software — grow at 15% of HC growth).
5. **Build the three statements:** P&L → balance sheet (AR = revenue × DSO/30, AP = opex × DPO/30) → cash flow (indirect method: net income + non-cash adjustments + working capital changes). Check: ending cash = beginning cash + net cash flow. If it doesn't tie, fix working capital.
  Complete when: Three-statement financial model ties (ending cash equals beginning cash plus net cash flow), all formulas trace to assumptions tab (no hard-coded numbers), and ARR model reconciles top-down and bottom-up within 5%.

### Phase 2: Headcount & OpEx (~30 min)
1. **Department-level headcount:** Sales (AE + SDR, ratio 1:1 at early stage, 1:2 at scale), Engineering (1 PM : 5-8 engineers), G&A (1 finance per 50 employees, 1 HR per 75 employees).
2. **Fully-loaded cost per head:** Base salary × 1.08 (payroll tax) + benefits ($12K-18K/yr US) + equipment ($3K one-time) + software ($3K-6K/yr). RULE: never model salary alone.
3. **Revenue-linked hiring:** Sales hires = target ARR growth / (quota × ramp-adjusted attainment). E.g., $5M new ARR / ($500K quota × 70% attainment in year 1) = 14.3 → hire 15 AEs with staggered start dates.
4. **Ramp curves:** Month 1 = 0% of quota, Month 2 = 25%, Month 3 = 50%, Month 4 = 75%, Month 5+ = 100%. First-year productivity = ~60% of full quota.
  Complete when: Headcount plan by department documented with hire dates and ramp curves, each role carries fully-loaded cost (salary × 1.25-1.35×), and total opex ties to headcount drivers.

### Phase 3: Model Audit (~20 min)
1. **Sanity checks:** ARR per employee (seed: $50K-100K, Series A: $150K-200K, growth: $200K-300K), gross margin (SaaS: 70-85%), opex as % of revenue, cash runway (months).
2. **Formula audit:** Trace every P&L line to its driver. Trace cash to P&L + balance sheet deltas. No hard-coded numbers outside assumptions tab.
3. **Sensitivity check:** Worst case: churn doubles AND sales attainment drops to 50% AND payment terms stretch 30 days. If the company survives 18 months, model is conservative enough.
4. **Peer comparison:** Run against public SaaS benchmarks (see Best Practices). If your model shows 95% gross margin when median is 78%, explain the difference.
  Complete when: All sanity checks within benchmarks (ARR/employee, gross margin, Rule of 40), worst-case sensitivity confirms 18+ months runway, peer benchmarks reconciled with documented explanations for outliers, and formula audit confirms zero hard-coded numbers outside assumptions tab.

### Phase 4: Scenario Planning (~25 min)
1. **Define scenarios:** Base case (most likely), upside (specific catalyst), downside (specific risk). Each scenario changes 3-5 key drivers, not everything.
2. **Build scenario selector:** Single dropdown that toggles all assumptions. Each scenario has its own assumptions column.
3. **Sensitivity tables:** Revenue vs. 2 key drivers (e.g., CAC and churn), cash out date vs. burn and growth rate. Use data tables, not manual iteration.
4. **Output comparison:** Side-by-side: ARR, gross margin, opex, EBITDA, cash balance, runway months, Rule of 40, burn multiple.
  Complete when: Three scenarios (base, upside, downside) defined with 3-5 driver changes each, scenario selector toggle functional, sensitivity tables populate dynamically, and side-by-side output comparison shows ARR, EBITDA, cash, runway, and burn multiple for all scenarios.

### Phase 5: Board Financials (~30 min)
<!-- DEEP: 10+min -->
1. **One-page dashboard:** Revenue (actual vs plan waterfall), ARR bridge (new + expansion - churn - contraction), headcount by department, cash + runway, top 3 KPIs vs target.
2. **Cohort view:** Revenue retention by cohort (monthly cohorts for first 24 months, quarterly after). Include logo retention alongside dollar retention.
3. **Burn analysis:** Gross burn (total cash out), net burn (cash out - cash in), runway (cash / net burn). Highlight date when cash runs out in each scenario.
4. **Ask slide:** If fundraising, include: amount raising, use of funds (% hiring, % marketing, % buffer), milestones achieved with this round, dilution at different valuations.
  Complete when: Board package includes one-page dashboard, cohort retention view, burn waterfall chart, and fundraising ask slide (if applicable). All numbers verified against model outputs.
  Complete when: Financial statements reconciled — balance sheet balances, P&L ties to trial balance.
  Complete when: Variance analysis completed — actuals vs. budget explained with < 5% unexplained.
  Complete when: Audit trail documented — all journal entries have supporting documentation attached.

<!-- QUICK: 30s — key numbers that matter -->

## Error Recovery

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

<!-- NEIGHBORS: Skills this FP&A analyst works with — the model is the central nervous system of the company -->

| Upstream Skill | What You Receive | When to Involve |
|---|---|---|
| `accountant` | Closed books, actuals by department, ARR schedule, cash flow statement | Monthly close — Day 5 draft, Day 10 final; every model refresh must reconcile to last closed period |
| `treasury-manager` | Actual cash position, 13-week cash flow, debt covenants, FX exposure | Weekly — update model cash forecast with actuals; monthly covenant compliance check |
| `ceo-strategist` | Fundraising strategy, board communication priorities, strategic initiatives for modeling | Pre-fundraising — build operating model; quarterly — board deck financial section |
| `recruiting` | Hiring plan with start dates, salary bands, equity guidelines | Monthly headcount forecast update; every hire changes the model burn rate |
| `revops-manager` | Pipeline data, quota attainment, ARR forecast by segment | Monthly revenue forecast sync; quarterly territory planning model |
| `product-strategist` | New product launch timeline, expected ARPU, adoption curve | Pre-launch — revenue scenario modeling; quarterly — actuals vs adoption assumptions |

| Downstream Skill | What You Provide | Impact of Delay |
|---|---|---|
| `ceo-strategist` | Operating model, scenario analysis, board financials, valuation model | CEO presents to investors without current model = credibility loss |
| `board-manager` | Financial package: P&L forecast, cash runway, ARR bridge, headcount plan, burn multiple | Board governance requires financial visibility — stale data erodes board confidence |
| `investor-relations` | Quarterly earnings/update model, guidance ranges, KPI dashboard | Investors make allocation decisions on your guidance — errors = trust loss |
| `treasury-manager` | Cash forecast (annual + 13-week), fundraising timeline, expense run rate | Treasury manages daily cash based on your forecast — wrong = overdraft or missed opportunity |
| `department-heads` (via `engineering-manager`, `marketing-manager`, `sales-engineer`) | Department budget vs actual, hiring plan model, ROI analysis for spend requests | Business decisions stall without financial approval framework |

**Coordination cadence:**
- **Weekly:** Cash forecast update with treasury-manager; actuals check against model
- **Monthly:** Close reconciliation with accountant; budget vs actual variance report to department heads
- **Quarterly:** Re-forecast with all upstream inputs; board financial package; investor update draft
- **Pre-Fundraising:** Full operating model rebuild with CEO input; scenario analysis (bull/base/bear)
- **Annually:** Annual budget with bottoms-up department builds; compensation benchmarking; pricing model review

**Decision Gates & Handoff Artifacts:**
- **Model integrity gate:** Every model must reproduce last 12 months of actuals within 5% before it can be used for forecasting. Artifact: Model-vs-actuals reconciliation sheet with variance explanations.
- **Top-down/bottom-up reconciliation gate:** TAM-based revenue forecast must reconcile with bottoms-up (reps × quota × attainment) within 10%. Gap >10% = assumption error. Artifact: Reconciliation bridge document.
- **Scenario plausibility gate:** Every scenario must name the specific conditions under which it materializes (e.g., "conversion improves from 3% to 5% due to new onboarding flow"). "Everything goes perfectly" is not a scenario. Artifact: Scenario assumption document with named drivers.
- **Cash runway gate:** 13-week cash forecast must show runway ≥12 months in base case, ≥6 months in bear case. Shorter runway triggers fundraising preparation. Artifact: Cash runway tracker updated every Friday.
- **Board package gate:** Financial appendix must include: P&L forecast, cash runway, ARR bridge, headcount plan, burn multiple, and variance commentary. Package delivered 7 days before board meeting. Artifact: Board financial appendix with CEO-reviewed commentary.
- **Handoff to `ceo-strategist`:** Operating model with bull/base/bear scenarios; valuation model; strategic initiative ROI analysis. Artifact: CEO briefing deck with key assumptions highlighted.
- **Handoff to `board-manager`:** Board financial package with all required sections and variance analysis. Artifact: Board-ready financial appendix in board template format.
- **Handoff to `investor-relations`:** Investor-ready model with SaaS metrics dashboard, guidance ranges, and KPI definitions. Artifact: Fundraising model with methodology appendix.
- **Handoff to `treasury-manager`:** Cash forecast (annual + 13-week), fundraising timeline, expense run rate by department. Artifact: Cash forecast model with weekly granularity.

## Proactive Triggers

| Trigger | Action | Why |
|---|---|---|
| Actual revenue deviates >10% from plan in a single month | Trigger immediate reforecast — don't wait for quarter-end; identify driver (volume, price, churn, timing) within 48 hours | A 10% miss compounds across the year; early detection enables course correction before the gap becomes unbridgeable |
| Burn multiple exceeds 2.0x for two consecutive months | Freeze all non-critical hiring; initiate department-level expense audit; present burn-multiple bridge to CFO within 1 week | Burn multiple is the single best efficiency metric — two months above 2.0x signals systemic overspend |
| Headcount plan shows hiring 3+ months ahead of revenue proof | Challenge hiring timeline — model what happens if each hire is delayed 60 days; present risk-adjusted headcount ramp to CEO | Hiring ahead of revenue is the #1 cause of cash crises; "just in time" hiring preserves optionality |
| SaaS metric benchmarking shows NRR <100% for enterprise segment | Deep-dive churn analysis by cohort, segment, and AE within 5 business days; flag to CEO and CRO | NRR <100% in enterprise means you're shrinking even if top-line grows from new logos — this is unsustainable |
| Fundraising process starts without model-to-actuals reconciliation | Halt investor outreach until model reproduces last 12 months within 5%; present bridge analysis to CEO | Investors will find discrepancies — finding them yourself preserves credibility and saves weeks of diligence back-and-forth |
| Cash runway drops below 9 months without fundraising process active | Immediate alert to CEO and board — model 3 scenarios (best/mid/worst case cash-out dates); prepare bridge-round materials | 9 months is the minimum safe runway to run a process; below 6 months, options narrow dramatically |
| Department exceeds quarterly budget by >15% with 6+ weeks remaining | Schedule budget review with department head within 3 business days; identify root cause (overspend vs. timing vs. scope change); reforecast remaining period | Early intervention prevents a single department's overspend from consuming the entire contingency reserve |
| Board slides reference metrics without documented methodology | Pause presentation prep; write and circulate methodology appendix for all KPI definitions before any board materials are finalized | Board trust is built on consistent, documented metrics — if methodology changes, explain why before they ask |

## State Log

This skill maintains a **decision ledger** to prevent context drift and ensure recall across sessions. Every major architectural choice, constraint decision, and trade-off must be recorded so that subsequent agents (or future sessions) can recover context without replaying the entire conversation.
## What Good Looks Like

The financial model opens in Excel/Google Sheets. Changing the "Hiring Start Date" for sales from Jan to March shifts all downstream revenue, opex, and cash balances automatically. The board summary tab shows: ARR growth rate (30%+), NRR (110%+), gross margin (78%), burn multiple (1.2x), runway (21 months), Rule of 40 (45%) — each with a green/yellow/red indicator vs. benchmark. The fundraise tab shows dilution waterfall: founders 47%, employees 18%, Seed 20%, Series A 15% after Series B. No #REF! errors. No hard-coded numbers in formula cells. A new hire starting Monday can update actuals within 15 minutes.

## Deliberate Practice

```mermaid
graph LR
    A[Apply<br/>framework] --> B[Observe<br/>outcome] --> C[Reflect on<br/>accuracy] --> D[Calibrate<br/>judgment] --> A

```

| Level | Practice | Frequency |
|-------|----------|-----------|
| **Novice** | Before making a decision, write down your prediction. After the outcome, compare. Track your calibration. | Weekly |
| **Competent** | Study a past decision that went well AND one that went poorly. What information did you have at the time? | Monthly |
| **Expert** | Design a new framework or model for a recurring challenge in your domain. Test it for 3 months. | Quarterly |
| **Master** | Write a case study that teaches others your decision-making process. Include what you got wrong. | Semi-annually |

**The One Highest-Leverage Activity:** Maintain a decision journal. For every significant decision: what you decided, why, what you expect to happen, and what actually happened.

## SaaS Metrics Formulas

<!-- QUICK: 30s — copy-paste calculator -->

| Metric | Formula | Good | Great | Red Flag |
|--------|---------|------|-------|----------|
| **ARR** | MRR × 12 (use actual MRR, not annualized run-rate of last month) | Growing | >100% YoY at <$10M | <30% YoY |
| **NRR** | (Starting ARR + Expansion - Churn - Contraction) / Starting ARR | >100% | >120% | <100% |
| **GRR** | (Starting ARR - Churn - Contraction) / Starting ARR | >85% | >90% | <80% |
| **LTV:CAC** | (ARPU × Gross Margin %) / (Monthly Churn × CAC) | >3x | >5x | <3x |
| **CAC Payback** | CAC / (ARPU × Gross Margin %) — in months | <18mo | <12mo | >24mo |
| **Magic Number** | (Current Q ARR - Prior Q ARR) × 4 / Prior Q S&M Spend | >0.8 | >1.0 | <0.5 |
| **Rule of 40** | Revenue Growth % + EBITDA Margin % | >40% | >60% | <25% |
| **Burn Multiple** | Net Burn / Net New ARR | <1.5x | <1.0x | >2.0x |
| **Gross Margin** | (Revenue - COGS) / Revenue | >70% | >80% | <65% |
| **ARR per Employee** | ARR / FTE Count | $150K+ | $200K+ | <$100K |

**DEEP: 10+min — War story:** A Series B startup reported "120% NRR" to their board for 6 quarters. When an acquirer did diligence, they found the company was including professional services revenue in expansion MRR. True NRR was 98%. Deal repriced from $200M to $80M. Lesson: audit your metric definitions against SaaS-industry-standard formulas. Never redefine a metric to look better.

## Fundraising Modeling

<!-- STANDARD: 3min -->

### Use of Funds Waterfall
Model exactly where the money goes over 24-36 months:

| Category | Typical % | Model As |
|----------|-----------|----------|
| Engineering / Product | 35-45% | Headcount × fully-loaded cost |
| Sales & Marketing | 30-40% | Headcount + ad spend + events |
| G&A | 10-15% | Headcount + professional services |
| Buffer / Contingency | 10-15% | 15% of total raise |

### Cap Table & Dilution

```
Round       Pre-Money    Raise     Post-Money   Dilution   New Investor
Seed         $8M          $2M       $10M         20%        Seed fund
Series A    $25M          $8M       $33M         24%        Tier-1 VC
Series B    $70M         $20M       $90M         22%        Growth fund

```

Founder dilution path from seed → Series B: (1 - 0.20) × (1 - 0.24) × (1 - 0.22) = 47.4% retained. Option pool expansion at each round adds 3-5% additional dilution.

**DEEP: 10+min — War story:** A founder modeled their Series A at $40M pre-money with $10M raise. Their revenue was $2M ARR — 20x multiple. They didn't model the "comp" scenario: what comparable companies actually raised at. VCs offered $20M pre-money. The model had no downside case, so the founder couldn't negotiate from data. They took the term sheet from a position of weakness. Always model: "what multiple do I need to justify my valuation to an investor who's seen 500 deals this year?"

## Anti-Hallucination

| Rationalization | Reality |
|---|---|
| "It's just a model — it'll never be exactly right" | A model with 47 hardcoded assumptions across 8 tabs produces decisions based on phantom numbers. One bad investment from wrong model outputs costs $500K-$5M+. "Directionally correct" doesn't excuse hidden inconsistency. |
| "We'll true-up next quarter" | A $50K variance left uncorrected for 3 quarters becomes a $150K cumulative misstatement. The board loses confidence after the second "we'll fix it next time" — and the CFO is replaced within 18 months. |
| "The trend will continue" | Revenue growing 15% YoY doesn't mean it grows 15% next year. Mean reversion, competitor launches, and macro shifts aren't in the trend line. Models that extrapolate without scenario analysis miss the 30% downside case. |
| "The CEO just wants a number for the board" | Presenting a single-point forecast without ranges is professional negligence. When the actual lands 20% below, the question isn't "what happened?" — it's "why didn't FP&A see this coming?" Credibility loss: permanent. |
| "Cash flow forecast? The P&L looks fine" | $500K net income with $2M in 90-day AR and $1.5M in 30-day AP = insolvency next month. P&L profitability without 13-week cash flow forecasting has killed more companies than unprofitability ever has. Cost: $50K-$200K in emergency financing. |

## Anti-Patterns

- **Annual budget built in September, approved in December, irrelevant by March** — the assumptions from Q3 are stale before Q1 starts. Rolling forecasts (updated quarterly) replace the annual budget as the primary planning tool. The annual budget sets the high-level target; rolling forecasts guide actual decisions.
- **"Actual vs Budget" variance reports** that flag a 5% overage as "red" without context — Marketing is 5% over because they ran a campaign that generated 3x pipeline. The variance is a SIGNAL, not a problem. Variance analysis requires the question "why?" before the judgment "bad."
- **Headcount cost modeled as (salary + 30% benefits)** — you're missing: equipment ($3K/hire), software licenses ($500/person/month for enterprise tools), office space ($500-1500/person/month), training ($2K/person/year), and recruiting fees (20% of first-year salary). All-in cost is salary + 50-70%, not 30%.
- **Revenue forecast based on sales pipeline × historical close rate** — but the pipeline is inflated (sales reps enter anything with a pulse) and the close rate is historical (pre-recession, pre-competitor-launch, pre-pricing-change). Pipeline-weighted forecasting amplifies both errors. Use committed + upside categories, not just pipeline × close rate.
- **Excel model with hardcoded assumptions in 47 cells** — "Revenue growth = 15%" is typed directly into 47 different formulas across 8 worksheet tabs. When the assumption changes to 12%, you update 3 cells and miss 44. The board presentation now contains numbers from two different scenarios (15% growth on the revenue sheet, 12% growth on the headcount sheet). A single "number doesn't match" moment in a board meeting destroys CFO credibility — and the investment decision based on wrong numbers cascades into misallocated capital. **Total cost: $10K-$50K per board presentation with erroneous data — a single bad investment or hiring decision made from incorrect model outputs costs $500K-$5M+ in wasted capital.** Fix: every assumption lives in exactly one cell on a dedicated "Assumptions" tab, colored blue, with source and date annotated. All formulas reference that single cell. Add a "consistency check" sheet that verifies key totals match across tabs. Have a second analyst rebuild the model independently and compare outputs.
- **Modeling P&L without a corresponding cash flow forecast** — the P&L shows $500K net income for Q1. But $2M in accounts receivable has 90-day terms, $1.5M in accounts payable is due in 30 days, and a $300K Capex payment hits next week. Next month's cash position: -$800K. The company is profitable on paper and insolvent in reality. CFO presents "great quarter" to the board on Tuesday; on Friday, the controller discovers they can't make payroll. **Total cost: $50K-$200K in emergency bridge financing costs (factoring receivables at 15-20% discount, penalty-rate credit line draws) — or worse, a complete liquidity crisis that forces a fire-sale fundraise at punitive terms, costing founders 10-30% additional dilution.** Fix: every financial model must have a 13-week cash flow forecast that accounts for AR collection timing, AP payment terms, payroll cycles, and Capex. Cash flow forecast is updated weekly; P&L forecast is updated monthly. They live in the same workbook with a reconciliation tab.
- **Forecasting revenue at too high an aggregation level** — "Total revenue = $10M next quarter, up 8% YoY." The aggregate hides that Product A is declining 30% (losing $1.5M) while Product B grows 40% (adding $2.3M). The net looks healthy. The components reveal Product A's decline — which, if caught 2 quarters earlier, could have been addressed with a pricing change or feature investment. Instead, Product A loses its last $500K customer in Q3 with no replacement pipeline. **Total cost: $100K-$2M in missed early-intervention opportunities for declining product lines — revenue that could have been saved with a pricing adjustment or retention campaign 6 months earlier.** Fix: forecast at the lowest meaningful level (product line × region × channel). Aggregate for reporting, analyze at the component level. Flag any component with > 10% quarter-over-quarter decline for a deep-dive variance analysis within 48 hours.

## Error Decoder

**(STANDARD)**

When this domain goes wrong, it goes wrong in predictable ways. Here are the most common failure signatures, their root causes, and the fix you'll reach for after you've been burned once.

| Symptom | Root Cause | Fix | Lesson |
|---------|-----------|-----|--------|
| Board presentation: P&L shows $500K Q1 net income, CFO presents "great quarter" — Friday: controller discovers they can't make payroll | Modeled P&L without cash flow forecast. $2M AR has 90-day terms, $1.5M AP due in 30 days, $300K Capex next week. Profit on paper, insolvent in reality. The company had a P&L forecast and no cash forecast — these are different documents. | Every financial model must have a 13-week cash flow forecast accounting for AR collection timing, AP payment terms, payroll cycles, and Capex. Cash flow updated weekly, P&L updated monthly. They live in the same workbook with a reconciliation tab showing the bridge from net income to cash position. | Profit is an opinion. Cash is a fact. A company can be profitable for 3 consecutive quarters and file for bankruptcy in month 10 because nobody modeled the gap between when revenue is recognized and when cash arrives. The cash flow forecast is the truth-teller. |
| Board deck: "Revenue growth = 15%" — but headcount tab still uses 12% growth, $3.2M discrepancy between revenue and cost projections | Hardcoded assumptions: "Revenue growth = 15%" typed directly into 47 formulas across 8 worksheet tabs. When assumption changed, 3 cells got updated, 44 didn't. Board presentation contained numbers from two different scenarios — inconsistent numbers caught by a board member during the meeting. | Every assumption lives in exactly ONE cell on a dedicated "Assumptions" tab, colored blue, with source and date annotated. All formulas reference that single cell. Add a "consistency check" sheet verifying key totals match across tabs. Have a second analyst rebuild the model independently and compare outputs before board presentation. | A single "number doesn't match" moment in a board meeting destroys CFO credibility. The board doesn't remember the 47 correct numbers — they remember the one that was wrong and assume the rest are too. |
| "Total revenue = $10M next quarter, up 8% YoY" — but Product A declining 30% (losing $1.5M) masked by Product B growing 40% | Revenue forecast at too high an aggregation level. The net looks healthy. The components reveal Product A's decline — which, if caught 2 quarters earlier, could have been addressed with a pricing change. Instead, Product A loses its last $500K customer without replacement pipeline. | Forecast at the lowest meaningful level: product line × region × channel. Aggregate for reporting, analyze at the component level. Flag any component with > 10% quarter-over-quarter decline for deep-dive variance analysis within 48 hours. The component-level story is the real story. | Aggregate revenue growth is a headline, not an analysis. "Up 8%" can mean "one product doubling while another collapses." If you're only reading the headline, you're missing the fire until it reaches your desk. |
| Headcount budget: "New hire cost = salary + 30% benefits." Actual all-in cost = salary + 65% — budget understates by $35K/hire, 10 hires = $350K miss | Missing from the 30% estimate: equipment ($3K/hire), software licenses ($500/person/month), office space ($500-$1,500/person/month), training ($2K/person/year), recruiting fees (20% of first-year salary for agency hires). The 30% rule works only for companies with zero overhead. | All-in headcount cost = salary + 50-70%. Include in your model: benefits & payroll taxes (20-25%), equipment (amortize over 3 years), software (actual per-seat costs), facilities (per-head allocation), training & development, recruiting (internal cost per hire or agency fees). Validate with actuals quarterly. | Every new hire costs 50-70% more than their salary — and the 30% rule-of-thumb is off by 2×. An FP&A team that budgets at salary + 30% will miss headcount costs by $350K+ on every 10 hires. The error compounds. |
| Variance report: "Marketing is 5% over budget — RED FLAG" — but Marketing ran a campaign generating 3× pipeline, making it the best-spent money in the company | Variance analysis without the question "why?" A 5% overage flagged as "bad" without context. The variance is a signal, not a problem. The analysis must distinguish between "spent more, got nothing" (bad) and "spent more, got 3× return" (investment). | Variance analysis framework: (1) identify the variance, (2) ask "why did this happen?", (3) assess "is this good or bad for the business?", (4) recommend action. Never present a variance number without the story behind it. Color-code: red = negative impact on business outcomes, not just "over budget." | A variance is a data point, not a judgment. The FP&A team that flags every overspend as "red" trains the business to hide spending. The team that distinguishes investment from waste becomes the CEO's most trusted partner. |
| Excel model with circular reference — every iteration produces different numbers, final output depends on Excel's iteration settings | Circular reference in interest calculation: interest expense depends on debt balance, which depends on cash flow, which depends on interest expense. Excel resolves deterministically but differently depending on maximum iterations and change tolerance settings — open on two machines, get two different forecasts. | Never use circular references in financial models. Break the loop: use a copy-paste macro for iterative calculations or solve algebraically. If unavoidable, use a single "circuit breaker" cell and set Excel to 1 iteration with 0.001 maximum change. Document: "This model contains a circular reference in cells X, Y, Z — the iteration settings are…" | A model that gives different answers on different computers is not a model — it's a random number generator. Circular references are a shortcut that costs credibility. Solve algebraically or document exhaustively. |

### Recurring Failure Patterns

| Symptom | Root Cause | Fix | Prevention |
|---------|-----------|-----|------------|
| Profitable company can't make payroll | Modeled P&L only; $500K net income is all AR with 90-day terms vs. $1.5M AP due in 30 days | Build 13-week cash flow forecast: map AR collection dates, AP payment dates, payroll cycles, Capex | Always pair P&L with cash flow statement; never make spending decisions from income statement alone |
| Board presentation has inconsistent numbers across slides | Hardcoded assumptions: "Revenue growth = 15%" typed into 47 cells across 8 tabs; only 3 updated when assumption changed | Rebuild with single Assumptions tab; all formulas reference the one cell; add consistency check tab | Dedicated Assumptions tab with blue cells; model audit by second analyst before every board meeting |
| Revenue forecast off by 30%+ for 3 consecutive quarters | Pipeline-weighted forecasting: inflated pipeline × historical close rate that no longer applies post-downturn | Switch to committed (weighted 95%) + upside (50%) + pipeline (15%) categories; update close rate assumptions quarterly | Monthly forecast vs. actuals review; adjust probability weights based on trailing 6-month actual close rates |
| Headcount costs 40% higher than modeled | Used salary + 30% benefits; actual all-in cost is salary + 50-70% including equipment, software, office, training | Rebuild headcount model: salary + payroll taxes + benefits + equipment ($3K) + software ($500/mo) + office + training ($2K/yr) + recruiting (20%/hire) | Update all-in cost model quarterly with actual spend data per employee |
| Q3 forecast misses by $1.5M due to Product A decline | Aggregated revenue forecast hides component-level dynamics; Product A declining 30% offset by Product B growing 40% | Disaggregate forecast to product line × region; flag any component with > 10% QoQ decline within 48 hours for deep-dive | Forecast at lowest meaningful granularity; aggregate for reporting, analyze at component level |
| "One-time" items recur every quarter → investor credibility lost | Non-GAAP adjustments disguising recurring operational costs; investors price them in, stock trades at discount | Reclassify recurring items as operating; define non-recurring threshold: not in prior 2 years AND not expected in next 2 years | Non-GAAP policy documented and reviewed quarterly; external auditor concurs on classification |

## Gotchas

| Gotcha | Cost | Fix |
|--------|------|-----|
| Circular references in models — interest expense depends on debt balance which depends on cash flow which depends on interest expense; Excel produces different numbers on different machines depending on iteration settings | $500K-$5M in misinformed decisions; loss of CFO credibility when numbers don't reconcile | Never use circular references. Break the loop: solve algebraically (rearrange equations) or use a copy-paste macro for iterative calculations. If unavoidable, use a single "circuit breaker" cell, set Excel to 1 iteration with 0.001 maximum change, and document the circular reference explicitly in the model. |
| Optimistic revenue assumptions without bottom-up validation — "15% growth" typed into the model without validating pipeline coverage, sales capacity, or historical conversion rates | $1M-$10M in missed forecasts; budget overruns from hiring against phantom revenue | Every revenue assumption needs bottom-up validation: pipeline coverage ratio, rep capacity, historical win rates, and churn forecasts. Build top-down AND bottom-up models — they must reconcile within 5%. Flag any assumption that exceeds historical trend by >20% as "requires executive approval." |
| Confusing cash flow with EBITDA — presenting P&L net income as proof of financial health while AR has 90-day terms and AP is due in 30 days | Insolvency while "profitable on paper"; $500K+ in emergency financing costs | Every financial model must include a 13-week cash flow forecast separate from the P&L. The cash flow statement bridges net income to actual cash position by accounting for AR timing, AP terms, payroll cycles, and Capex. "Profit is an opinion; cash is a fact." |

## Best Practices

1. **Build a 3-statement model (P&L + Balance Sheet + Cash Flow) — never model P&L alone.** The P&L shows $500K net income but says nothing about the $2M AR with 90-day terms vs. $1.5M AP due in 30 days. A company can be profitable on paper and insolvent in reality. The cash flow statement is the truth-teller.

2. **Every assumption lives in exactly one cell on a dedicated "Assumptions" tab, colored blue, with source and date annotated.** "Revenue growth = 15%" typed into 47 cells across 8 tabs is a guarantee that 3 of them won't get updated. A single inconsistent number in a board presentation destroys CFO credibility. All formulas reference the single assumption cell.

3. **Rolling forecasts updated quarterly replace the annual budget as the primary planning tool.** The annual budget built in September with Q3 data is stale by Q1. Budget = high-level target and resource allocation. Rolling forecast = what you actually use to run the business. Update within 2 weeks of quarter-end.

4. **Headcount cost is salary + 50-70%, not salary + 30%.** Beyond benefits and payroll taxes: equipment ($3K/hire), software licenses ($500/person/month enterprise tools), office space ($500-$1,500/person/month), training ($2K/person/year), and recruiting fees (20% of first-year salary for agency hires). The 30% rule works only for companies with zero overhead.

5. **Forecast at the lowest meaningful level (product line × region × channel).** "Total revenue = $10M, up 8%" hides Product A declining 30% (losing $1.5M) while Product B grows 40% (adding $2.3M). The net looks healthy; the components reveal Product A's death spiral. Aggregate for reporting, analyze at the component level. Flag any component with > 10% QoQ decline within 48 hours.

6. **Variance analysis answers "why?" before "bad."** Marketing is 5% over budget because they ran a campaign generating 3× pipeline — the variance is a SIGNAL of ROI, not a problem. Flag the variance, ask the question, understand the context, THEN judge. Red/yellow/green without narrative is worth less than nothing — it's misleading.

7. **Pipeline-weighted revenue forecasting amplifies errors.** Sales pipeline × historical close rate assumes: (a) pipeline is honest (it's inflated — reps enter anything), (b) close rate is stable (it's not — pre-recession rates don't apply in a downturn). Use committed (contract signed) + upside (verbal commitment) + pipeline (exploratory) categories with different probability weights.

8. **Build a 13-week cash flow forecast updated weekly.** This is the single most important financial document for any company under $50M revenue. It catches the payroll-vs-AR-timing gap, the Capex payment that hits before the customer check clears, and the covenant breach 6 weeks before it happens. P&L updated monthly; cash flow forecast updated weekly.

9. **Scenario planning is not "base, upside, downside" with ±10% on revenue.** Scenarios model structural changes: competitor launches a product at 30% lower price, your largest customer (25% of revenue) goes bankrupt, interest rates rise 300bps. Probability-weight scenarios. The board needs to know the range of outcomes, not just the midpoint.

10. **Have a second analyst independently rebuild the model and compare outputs.** Spreadsheet errors are universal — even Goldman Sachs had a $10B model error from a formula mistake. An independent rebuild catches 80%+ of errors. For board-facing models, this is non-negotiable.

## Production Checklist
**(STANDARD)**

- [ ] 3-statement model: P&L, balance sheet, and cash flow statement all linked — balance sheet balances, cash flow ties to cash
- [ ] Assumptions tab: all assumptions in single location, colored blue, with source and date — no hardcoded numbers in formulas
- [ ] Rolling forecast: updated within 2 weeks of quarter-end — current quarter + 7 quarters forward
- [ ] Headcount model: all-in cost at salary + 50-70% — equipment, software, office, training, recruiting all modeled
- [ ] Revenue forecast: at product line × region × channel granularity — committed/upside/pipeline categories weighted
- [ ] Cash flow forecast: 13-week rolling, updated weekly — AR/AP timing, payroll cycles, Capex all mapped
- [ ] Variance analysis: monthly budget vs. actuals with narrative explanations — variance flags include "why" context
- [ ] Scenario planning: 3+ scenarios modeled with probability weights — not just ±10% on revenue
- [ ] Board package: ready 5 business days before meeting — executive summary, financials, KPIs, key decisions required
- [ ] Model audit: second analyst independent rebuild comparison — outputs within 5% tolerance
- [ ] SaaS metrics (if applicable): ARR, net revenue retention, CAC payback, LTV/CAC, magic number, Rule of 40 — all calculated consistently
- [ ] Cap table: fully diluted shares outstanding updated — option pool, warrants, convertibles all modeled
- [ ] Consistency check: cross-tab totals verified — revenue sheet total = P&L summary = board slide = cash flow input

## Verification

- [ ] Budget vs actuals: monthly variance reports published within 5 business days of month close
- [ ] Forecast accuracy: rolling 3-month forecast vs actuals — accuracy within ±10%
- [ ] Headcount cost: all-in cost model updated quarterly with actual benefits, equipment, and overhead data
- [ ] Board reporting: financial package ready 5 business days before board meeting
- [ ] Scenario planning: at least 3 scenarios modeled (base, upside, downside) updated quarterly

## Verification Guardrails

Before delivering work, verify: self-check against What Good Looks Like, no broken references, continuity with State Log, no fabricated APIs/versions/capabilities, Error Recovery paths exercised, cross-skill dependencies satisfied. If any fail, revise before delivering.

## Failure Modes & Exit Rules

**Failure modes and known limitations** (what can go wrong, when it breaks):
- Failure mode: stale or mis-sourced input data produces a confident but wrong read. Mitigate by pinning the data revision and re-verifying before acting.
- Failure mode: the regime changes after calibration (bull -> correction -> bear -> crash). Mitigate by treating regime as a state to re-check, not a constant.
- Failure mode: liquidity thins exactly when the position needs to exit. Worst case: the intended stop-loss cannot fill at the planned level.
- Failure mode: leverage amplifies a small adverse move into a large loss. Edge case: margin call cascades before any exit rule can act.
- Failure mode: crowding - the same signal is held by many participants and unwinds at once. Known limitation: correlation rises in stress.
- Failure mode: model overfit - the backtest captures noise. Mitigate by holding out data and demanding the pattern repeats out-of-sample.
- Failure mode: execution slippage and spread widen in fast markets. What goes wrong: realized fill is worse than the modeled fill.
- Failure mode: counterparty or venue risk materializes (halt, rejection, failed settlement). Mitigate with venue fallbacks and pre-trade checks.
- Failure mode: a black-swan event outside the modeled distribution. What breaks: every correlated hedge at once. Mitigate by sizing for it anyway.

**Exit conditions / stop-loss rules:**
- Stop-loss: exit the position when the loss reaches the pre-defined level for this strategy; the level is set at entry and not widened intraday.
- Exit condition: close the position when the original thesis is invalidated (signal gone, data revised, regime flipped).
- Exit condition: time stop - if the expected catalyst has not appeared by the plan horizon, exit and re-evaluate.
- Exit plan: scale out into strength and never add to a losing position beyond plan.

**Regime notes (bull / correction / bear / crash):**
- Bull market: trends and momentum strategies tend to work; fade-strategy drawdowns are shallow; chase risk is the main failure mode.
- Correction (bull market pullback): mean-reversion can work; trend entries need patience; avoid adding risk at the first green candle.
- Bear market: short-duration and defensive positioning matter; long-biased strategies must respect the lower regime; rallies are exit opportunities.
- Crash regime: correlation goes to one, liquidity evaporates, and stop-losses gap. Position sizing is the only reliable defense; assume the crash can always come.

**Provenance of this guidance:**
- [COMMON-PRACTICE] Stop-loss placement, exit rules, and regime states are standard risk-management practice in trading literature.
- [ESTIMATED] Threshold levels quoted in this SKILL are illustrative calibrations, not broker-verified figures.
- [COMPUTED] Scenario arithmetic in the backtest example is deterministic and reproducible from its stated assumptions.
- [VERIFIED] The skill's structural invariants (sections, chain, references) are verified by the repository gates.
- [COMMON-PRACTICE] Regime definitions follow standard market-cycle nomenclature (bull/correction/bear/crash).
- [ESTIMATED] The failure-mode likelihood ordering is qualitative judgment, not a measured statistic.

## References

Detailed reference material loaded on demand:

- **Anti-Patterns**: See [anti-patterns.md](references/anti-patterns.md)
- **Best Practices**: See [best-practices.md](references/best-practices.md)
- **Calibration — How to Know Your Level**: See [calibration.md](references/calibration.md)
- **Production Checklist**: See [checklist.md](references/checklist.md)
- **Error Decoder**: See [error-decoder.md](references/error-decoder.md)
- **Footguns**: See [footguns.md](references/footguns.md)

## Anti-Rationalization

- ❌ "This edge case won't happen" — every claimed edge case gets a concrete check.
- ❌ "It works because it must" — assert only what you can demonstrate.
- ❌ "Everyone does it this way" — precedent is not evidence for correctness here.
- ❌ "The output looks plausible" — plausible is not verified; run the check.
- ✅ State the risk of being wrong and what would change your mind.

## When NOT to Use

- The task needs judgment or authority this skill does not own.
- The request is a one-off convenience that bypasses the verified workflow.
- A specialized peer skill owns the exact scenario — route there instead.
- There is no way to verify the output against a source of truth.
