---
name: portfolio-signal-manager
description: >
  Use when synthesizing multiple trading signals (technical + fundamental) into unified
  portfolio decisions, resolving conflicts between contradictory signals via weighted
  decision matrix, managing position sizing (Kelly, risk-parity, volatility-adjusted 1/N),
  connecting broker accounts via MCP for portfolio synchronization, triaging signals when
  multiple fire simultaneously with limited capital, rebalancing with correlation-aware
  allocation (max 25% per sector, max 10% per position), or monitoring portfolio risk (VaR,
  CVaR, beta exposure, drawdown). Handles signal conflict resolution with calibrated source
  weights, MCP broker connectivity with full state machine, correlation-aware diversification
  using economic driver taxonomy, and circuit breakers for cascading failure protection.
  Do NOT use for generating technical signals (route to technical-signals-engineer), computing
  valuations (route to fundamental-analyst), or executing orders (route to algorithmic-trader).
license: MIT
tags:
  - portfolio-signal-manager
  - signal-synthesis
  - position-sizing
  - mcp-broker
  - risk-management
  - portfolio-optimization
  - conflict-resolution
  - multi-asset
author: Sandeep Kumar Penchala
type: finance
status: stable
version: 1.0.0
updated: 2026-07-30
token_budget: 4500
chain:
  examples:
  - skills/14-finance/portfolio-signal-manager/examples/backtest
  type: downstream
  consumes_from:
    - options-strategist
    - options-risk-engineer
    - fixed-income-analyst
    - technical-signals-engineer
    - fundamental-analyst
    - algorithmic-trader
    - market-data-engineer
    - trading-desk-sheets
    - macro-strategist
    - trade-performance-analyst
    - futures-trader
    - forex-trader
    - commodities-analyst
    - crypto-trader
    - advanced-options-structures
    - leaps-strategist
    - swing-options-trader
    - options-automation-engineer
    - volatility-arbitrage-engineer
  feeds_into:
    - options-risk-engineer
    - equity-position-lifecycle
    - algorithmic-trader
    - data-scientist
    - observability-engineer
    - trade-performance-analyst
  alternatives:
    - data-scientist

---

# Portfolio Signal Manager
> **Portability target:** Spec-level (runs on Claude Code, Copilot, Gemini CLI, Codex, Cursor). No vendor-specific frontmatter fields.

Synthesize trading signals from multiple sources into unified, sized, risk-managed portfolio decisions. This skill is the central orchestrator of the trading ecosystem — it ingests technical signals from technical-signals-engineer and fundamental signals from fundamental-analyst, resolves conflicts through a weighted decision matrix, applies position sizing via Kelly and risk-parity, connects to broker accounts through MCP for portfolio synchronization, and outputs execution-ready trade instructions to algorithmic-trader. Built to handle the real problem: what do you do when the technicals say buy, the fundamentals say sell, and 5 other stocks are also firing signals with only 40% of capital remaining?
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

### Portfolio Domain Extension — Execute These ADDITIONAL Research Steps

| # | Research Step | Why It Matters | Where to Look |
|---|--------------|----------------|----------------|
| **RP-F1** | **Resolve all active signal conflicts.** For every pair of conflicting signals (e.g., technical says BUY, macro says SELL), document the resolution logic. Signal conflicts that go unresolved produce contradictory position changes. | [SIGNAL_CONFLICT] A portfolio with 3 bullish signals and 2 bearish signals on the same asset has a net signal of zero — not bullish. Unresolved conflicts cause whipsaw: buy on one signal, sell on the next, accumulate transaction costs. | Signal dashboard, conflict resolution matrix, priority hierarchy |
| **RP-F2** | **Check circuit breaker thresholds.** Verify: drawdown limit (default: 15% from peak), single-position loss limit (default: 5%), correlation-based concentration limit (default: 30% in any sector), and daily loss limit (default: 3%). | [DRAWDOWN_SPIRAL] Without hard circuit breakers, a 10% drawdown becomes 20% becomes 40%. Each recovery requires progressively larger gains: -10% needs +11%, -20% needs +25%, -40% needs +67%. | Circuit breaker configuration, account drawdown history, daily P&L reports |
| **RP-F3** | **Rebalance check: are current allocations within tolerance bands?** Compare target weights vs. actual weights. Positions that have drifted >20% from target need rebalancing evaluation (cost vs. drift risk). | [DRIFT_RISK] A 5% tactical allocation that grows to 15% through outperformance has become a 15% strategic bet without a decision. Rebalancing isn't about locking in profits — it's about maintaining intended risk exposure. | Position sizing sheet, allocation targets, tax-impact analysis |
| **RP-F4** | **Assess liquidity of all holdings.** For each position: what % of ADV does the position represent? If any position > 5% of ADV, exiting will move the market against you. | [LIQUIDITY_TRAP] A profitable position you can't exit without crashing the price is not a position — it's a hostage situation. Liquidity risk is the most underestimated portfolio risk. | ADV data, bid-ask spread history, depth of market |
| **RP-F5** | **Stress-test the portfolio against the last 3 regime shifts.** Apply the portfolio composition to: (a) the most recent correction (-10%), (b) the most recent bear market (-20%), (c) the most recent crash (-30%+). Document max portfolio drawdown in each. | [REGIME_FRAGILITY] A portfolio optimized for the current regime is fragile by definition. Regime-agnostic portfolios survive; regime-optimized portfolios get destroyed when the regime changes — which it always does. | Historical regime dates, strategy backtest data, composite portfolio P&L simulation |

## Route the Request

<!-- QUICK: 30s — auto-route first, then intent-route -->

### Auto-Route (No User Input Required)

| # | Condition | Action |
|---|-----------|--------|
| A1 | `file_contains("*.py", "portfolio\|allocation\|position_sizing\|signal.*conflict\|rebalance")` AND `file_contains("*.py", "kelly\|risk_parity\|VaR\|drawdown\|correlation")` | This is your skill. Jump to **Core Workflow** — Phase 1. |
| A2 | `file_contains("*.py", "SMA\|EMA\|RSI\|MACD\|crossover")` AND NOT `file_contains("*.py", "portfolio\|allocation\|position_size")` | Invoke **technical-signals-engineer** instead. Single-signal generation. |
| A3 | `file_contains("*.py", "PE\|DCF\|discounted_cash\|piotroski\|altman")` AND NOT `file_contains("*.py", "portfolio\|conflict")` | Invoke **fundamental-analyst** instead. Single-stock valuation. |
| A4 | `file_contains("*.py", "alpaca\|broker.*order\|TWAP\|VWAP.*execution\|stop_loss")` AND NOT `file_contains("*.py", "portfolio.*signal\|signal.*synthes")` | Invoke **algorithmic-trader** instead. Order execution domain. |
| A5 | `file_exists("mcp_config.json\|broker_mcp.py")` AND `file_contains("*.py", "account\|positions\|buying_power")` | Jump to **Core Workflow** — Phase 0 (MCP Connection). |

### Intent Route

```

What portfolio management task?
├── Connecting broker account via MCP → Phase 0
├── Resolving conflicting signals (tech buy + fund sell) → Phase 1
├── Sizing positions across multiple signals → Phase 2
├── Risk monitoring and stop management → Phase 3
├── Correlation-aware portfolio construction → Phase 4
└── Full signal-to-execution pipeline → Phase 5

```

## Ground Rules — Read Before Anything Else

<!-- STANDARD: 3min -->

| # | Negative Constraint | Mechanical Trigger | Violation Response |
|---|-------------------|-------------------|-------------------|
| R1 | REFUSE to synthesize signals without receiving structured output from both signal sources. Portfolio decisions based on "I think the technicals look good" without actual signal JSON from technical-signals-engineer are guesses, not synthesis. | Trigger: portfolio decision references "technical analysis" or "fundamentals" without a signal_id or structured JSON from the source skill | STOP. "Synthesis requires structured input. Request signal JSON from technical-signals-engineer and/or fundamental-analyst before making portfolio decisions. Raw commentary is not signal data." |
| R2 | REFUSE to size a position without knowing current portfolio state. Position sizing without knowing existing positions, buying power, and correlation exposure is dangerous — it can lead to over-concentration, margin calls, or correlation cascades. | Trigger: position_size calculated without referencing current_portfolio.positions or buying_power | STOP. "Position sizing requires portfolio context. Sync portfolio state via MCP broker connection or manual input before sizing. Include: current positions, buying power, margin used, sector exposures." |
| R3 | REFUSE to execute when technical and fundamental signals directly conflict without explicit conflict resolution. A technical BUY + fundamental SELL must go through the weighted decision matrix (Phase 1). Never default to one source — neither technicals nor fundamentals are always right. | Trigger: conflicting signals detected (tech_signal != fund_signal) but no conflict_resolution block in output | STOP. "Signal conflict detected: technical={direction}, fundamental={direction}. Run weighted decision matrix (Phase 1) before proceeding. Document which source prevails and why." |
| R4 | REFUSE to allocate >25% of portfolio to any single sector without explicit user override. Sector concentration killed more portfolios than bad stock picking. In 2000 (tech), 2008 (financials), 2020 (energy), sector bets that looked smart became portfolio disasters. | Trigger: sector_exposure > 0.25 of portfolio_value AND sector_override != True | STOP. "Sector concentration {sector} at {pct}% exceeds 25% limit. Either reduce position sizes in this sector or explicitly override with documented rationale and stop-loss plan." |
| R5 | REFUSE to connect to broker API without verifying idempotency protections. MCP broker connections without idempotency keys risk duplicate orders during network retries — a $5K trade becomes $50K if submitted 10 times. | Trigger: broker connection established but idempotency_key not configured in order submission path | STOP. "Broker connection missing idempotency protection. Configure idempotency keys (UUID per order) before enabling live trading. Test with a $1 paper trade first." |
| R6 | REFUSE to rebalance within 30 minutes of market close. Last-30-minute spreads widen 3-5x, market-on-close orders have unpredictable fills, and weekend gap risk compounds any execution error. | Trigger: current_time within 30 minutes of market close (15:30-16:00 ET) AND rebalance_action contains market orders | STOP. "Within 30 minutes of close — wide spreads and MOC uncertainty. Defer rebalancing to next session open or use limit orders only with 3x normal patience." |
| R7 | NEVER treat past correlation as future correlation. The correlation matrix from the last 60 days will be wrong during the next regime change. In March 2020, all correlations went to 1.0 in 3 days. Diversification that relies on stable correlations is not diversification. | Trigger: portfolio optimization uses correlation_matrix without stress_test correlation → 1.0 scenario | STOP. "Correlation-based optimization without stress testing. Run portfolio through correlation→1.0 shock scenario. If drawdown > 30% in that scenario, reduce leverage or add uncorrelated assets." |

## Verification
<!-- STANDARD: 3min -->

1. **[Signal Source Credibility]** — Verify each signal cites its source system, timestamp, and confidence score with calibration context.
2. **[Sector Concentration Check]** — Verify no sector exceeds 25% of portfolio value (or explicit override with rationale).
3. **[Correlation Stress Test]** — Verify portfolio optimization includes a correlation→1.0 crash scenario with drawdown estimate.

**Pass criteria:** All checks pass before delivering output.

## Anti-Hallucination
**Admit uncertainty** when synthesizing across domains. **Flag your knowledge cutoff** — models trained on historical data cannot predict unprecedented events. **Never guess security** — if broker credentials or API keys are involved, escalate to financial-security for review.

<!-- STANDARD: 3min -->

| Rationalization | Reality |
|---|---|
| "I have 5 BUY signals with 70+ confidence — I'll take all of them at full size." | Five 70-confidence signals with 0.7 correlation to SPY means you have essentially one big SPY bet with 5x the transaction costs. True signal independence is rare. In a 10% market correction, all 5 positions drop 8-12% simultaneously because they share a common factor (beta). Your "diversified" portfolio has an effective N of ~1.3, not 5. **Cost: $50K-$200K in correlated drawdowns that "shouldn't have happened" based on naive diversification assumptions.** |
| "The technical signal says BUY with 85 confidence and the fundamental signal says SELL with 55 confidence — technicals win." | Confidence scores from different systems are not comparable without calibration. Technical confidence measures pattern purity; fundamental confidence measures valuation margin. An 85 technical confidence on a 3-indicator alignment is not "more right" than a 55 fundamental confidence based on DCF range. They measure different things. **Cost: $30K-$150K in "high confidence" trades that fundamental analysis would have prevented. Calibrate each source independently before comparing scores.** |
| "I'll connect to the broker, sync the portfolio, and start trading — the MCP setup is straightforward." | Broker MCP connections have 12+ failure modes: auth token expiry mid-session, rate-limit backoffs that silently drop orders, WebSocket disconnects during high volatility, position sync lag after partial fills, and dividend adjustments that change cost basis overnight. Production broker connectivity is a state machine with 8 states, not a simple REST call. **Cost: $5K-$500K in execution errors from "straightforward" broker connections. Every failure mode needs a handler. See Phase 0 — MCP Connection State Machine.** |
| "Equal weight position sizing is good enough for a 10-stock portfolio." | Equal weight ignores volatility. A $10K position in a stock with 15% daily vol (e.g., TSLA) has 3x the risk contribution of a $10K position in a stock with 5% daily vol (e.g., JNJ). Your "equal weight" portfolio is actually 75% concentrated in the top 3 most volatile names by risk contribution. **Cost: $15K-$60K in unexpected volatility-driven drawdowns. Use volatility-adjusted position sizing: position = capital / (N × relative_volatility).** |
| "These two ETFs both say BUY — SPY and VOO are different products from different issuers." | SPY and VOO both track the S&P 500. Holding both is holding the same thing twice with different expense ratios. ETF overlap >90% by holdings weight = same position. You're paying two expense ratios for one exposure. **Cost: $100-$500/year in duplicate fees. Always check holdings overlap before adding a new ETF to an existing position.** |
| "The portfolio is diversified — 20 stocks across 8 sectors." | If 12 of those 20 stocks have beta >1.3 to SPY, and 8 of 20 are tech or tech-adjacent (Amazon is "consumer discretionary," Google is "communication services," but both move with tech), your 8-sector diversification is actually 3 real sectors with high beta. **Cost: $100K-$500K in "diversified" portfolios that crash together. Diversify by factor exposure, not GICS sector labels.** |

## The Expert's Mindset

<!-- STANDARD: 3min -->

World-class portfolio management requires seeing the entire system, not individual trades. The portfolio manager's job is allocation, not prediction. A single great trade that's 50% of the portfolio is worse than five decent trades at 10% each. Position sizing, correlation awareness, and risk management separate professional portfolios from gambling. Every decision traces back to: does this improve the portfolio's risk-adjusted return?

## Operating at Different Levels

<!-- STANDARD: 3min -->

| Level | Scope | Example |
|-------|-------|---------|
| **L1: Apprentice** | Execute single signals at fixed sizes | "The signal says buy AAPL at 5% allocation." |
| **L2: Practitioner** | Adjust sizes for volatility and correlation | "AAPL at 3% because tech is already at 20% sector exposure." |
| **L3: Senior** | Cross-asset allocation with regime awareness | "Reducing all equity exposure by 20% — VIX above 30 signals regime change." |
| **L4: Staff** | Multi-strategy portfolio with factor diversification | "Adding managed futures overlay to reduce drawdown correlation during equity stress." |
| **L5: Transformative** | Design new allocation frameworks for previously uninvestable assets | "Creating a risk-parity framework for a 3-asset-class portfolio with crypto overlay." |

## When to Use

<!-- QUICK: 30s -->

- You have signals from multiple sources that need synthesis into one decision
- Multiple signals fire simultaneously with limited capital
- A technical and fundamental signal directly conflict
- You need to connect a broker account via MCP for live portfolio sync
- Portfolio drawdown triggers require systematic responses
- Correlation matrix shows diversification is degrading

## When NOT to Use

<!-- QUICK: 30s -->

- You have only one signal from one source — use that source skill directly
- You're computing individual technical indicators — use technical-signals-engineer
- You're valuing a single company — use fundamental-analyst
- You're executing a single order — use algorithmic-trader
- You're backtesting a single strategy — use data-scientist
- Your portfolio has fewer than 3 positions — the coordination overhead exceeds the benefit

## Best Practices

<!-- STANDARD: 3min -->

1. Sync portfolio state before sizing any position — stale state produces wrong allocations
2. Run the correlation matrix before adding any position — correlation is the silent portfolio killer
3. Document every conflict resolution — six months later, you need to know if the resolution was correct
4. Test circuit breakers in paper trading before live deployment — breakers that don't fire are worse than no breakers
5. Rebalance on a calendar, not just on signals — silent drift kills diversification
6. Keep 5% in reserve — the best signal in the world is useless without buying power

7. Track signal accuracy monthly — a signal that degrades from 60% to 51% accuracy is just noise
8. Document every parameter change — lookback windows, thresholds, scoring weights all need version control
9. Run stress tests before trusting any new indicator — how does it behave in a flash crash? a slow grind?
10. Pair every buy signal with an exit condition — infinite hold is not a strategy
## Error Decoder

<!-- STANDARD: 3min -->

| Symptom | Root Cause | Fix |
|---------|------------|-----|
| All positions moving together | Correlation matrix not checked before sizing | Compute N_effective. If < 3, reduce positions or add uncorrelated assets |
| Duplicate orders despite idempotency | Key collision or atomicity failure | Use atomic set operations for dedup. Test under concurrent load |
| Position sizes too small to matter | Vol-adjustment over-penalizes volatile stocks | Cap vol penalty at 3x. Positions < $1K skipped |
| Signal conflicts always resolve same way | Calibration drift — one source's confidence is inflated | Recalibrate both sources against historical accuracy |

## Anti-Patterns

| Anti-Pattern | Why It Fails | Fix |
|---|---|---|
| ❌ **Equal-weight without vol adjustment** | A $10K position in a 3% vol stock has 9x the risk contribution of a 1% vol stock | ✅ Always vol-adjust positions. Risk-parity is the minimum; Kelly-optimal is the goal |
| ❌ **Skipping conflict resolution** | "The signals mostly agree" — undetected conflicts accumulate silently until a 20% drawdown forces attention | ✅ Run the weighted decision matrix for every ticker with multiple signals. Admit uncertainty when confidence gap is <10% |
| ❌ **GICS-based diversification** | Amazon (Consumer Disc) gets half profit from AWS (Tech). Sector labels lie about economic drivers | ✅ Diversify by economic driver and return correlation, not by GICS sector. Compute N_effective monthly |
| ❌ **Manual conviction sizing** | "I really like this one" doubles the position. Emotional sizing destroys mechanical risk budgets | ✅ Mechanical sizing only. No human override on position size. Flag any override for audit |
| ❌ **Broker connection tested once** | Tokens expire, rate limits change, APIs deprecate. One successful test is a snapshot, not a guarantee | ✅ Daily connection health check with paper-trade validation. Never guess security — test credentials on sandbox first |

## State Log

<!-- STANDARD: 3min -->

| State Field | Type | Persists Across | Description |
|---|---|---|---|
| `portfolio.positions` | [Position] | Session | Current positions: ticker, qty, avg_cost, mkt_value |
| `portfolio.buying_power` | float | Session | Available capital for new positions |
| `portfolio.margin_used` | float | Session | Current margin utilization |
| `signals.active` | [Signal] | Session | Unresolved/queued signals waiting for capital |
| `signals.resolved` | [Resolution] | Session → Archive | Conflict resolutions with outcomes for audit |
| `circuit_breakers.state` | {breaker: state} | Session | Current state of each circuit breaker |
| `risk.snapshot` | RiskSnapshot | Realtime | Current VaR, CVaR, drawdown, N_effective |
| `broker.connection_state` | enum | Session | Current MCP broker connection state machine position |

## Core Workflow

<!-- STANDARD: 5min — Full computation details → references/portfolio-engine-computations.md -->

### Phase 0: MCP Broker Connection (State Machine)

1. Establish broker connection via MCP: DISCONNECTED → AUTHENTICATING → CONNECTED → SYNCING → READY → EXECUTING → RECONCILING.
   |-- Authenticate: OAuth/API key. Retry 3× (1s, 5s, 25s exponential backoff).
   |-- Sync: positions, orders, account (buying_power, margin). Reconcile discrepancies >$100.
   |-- Ready when: sync <60s old, idempotency keys active, circuit breaker armed (5 rejects/60s → halt).
   |-- Execute: submit with idempotency key. Timeout 30s market / 300s limit. On timeout→query, do NOT resubmit.
   |-- Reconcile: post-execution slippage, T+2 settlement, daily full reconciliation.

   Complete when: MCP in READY state. Portfolio synced. Idempotency keys configured.
   Full state machine + MCP contract → [portfolio-engine-computations.md](references/portfolio-engine-computations.md)

### Phase 1: Signal Ingestion & Conflict Resolution

1. INGEST standardized JSON from technical-signals-engineer and fundamental-analyst.
   |-- Technical signal: ticker, direction, confidence (breakdown: indicator_alignment, volume_confirmation, regime_support, timeframe_alignment), indicators, caveats.
   |-- Fundamental signal: ticker, direction, confidence (breakdown: valuation_margin, quality_triangulation, earnings_quality, comparable_alignment), DCF range, quality scores, red_flags.

2. DETECT conflicts per ticker:
   |-- AGREE → proceed to sizing. HOLD vs ACTION → treat HOLD as "don't add." BUY vs SELL → Weighted Decision Matrix.

3. RESOLVE via Weighted Decision Matrix:
   |-- Calibrate: tech × 0.85, fund × 0.90 (different scale biases).
   |-- Regime weights: Trending (65/35 tech/fund), Ranging (35/65), Volatile (50/50), Earnings week (25/75).
   |-- Decision_Score = (Cal_tech × Tech_W × Dir) + (Cal_fund × Fund_W × Dir), Dir: BUY=+1, HOLD=0, SELL=-1.
   |-- Thresholds: >+15=BUY, +5 to +15=BUY_WCAUTION, -5 to +5=HOLD, -5 to -15=SELL_WCAUTION, <-15=SELL.
   |-- Caution: 50% size cap, 1.5× ATR stop, review in 5 days.

4. DOCUMENT: Every resolution has ticker, conflict_type, decision_score, breakdown, rationale, risk_constraints.

   Complete when: All signals resolved (AGREE/CONFLICT_RESOLVED). Decision_Score + rationale for every conflict.
   Full JSON contracts + decision matrix → [portfolio-engine-computations.md](references/portfolio-engine-computations.md)

### Phase 2: Position Sizing

1. CALCULATE Available_Capital = min(cash×2, margin_limit) − current_exposure − max(portfolio×0.05, $5K). Queue if ≤0.

2. TRIAGE: Rank signals by Signal_Priority = (Conf×0.5) + (Quality/100×0.3) + (Regime×0.2). Allocate top-down.

3. SIZE — Method A (vol-adjusted 1/N, default): Vol_Weight = 1/(asset_vol/median_vol), caps 10% portfolio/$25K.
   Method B (Kelly): f* = (bp−q)/b, Half-Kelly f*/2. Requires >50 trades, win_rate >0.45.
   Method C (Risk-Parity): Position = Risk_Budget / Asset_30d_Vol. Rebalance at >20% drift.

4. OVERRIDES: Earnings ±5d→50% cut, Caution→50% cut, sector>25%→reduce, VIX>35→40% cut, drawdown>15%→HALT.

   Complete when: Every selected signal sized within capital. No position >10% cap. Sectors checked.
   Full formulas + output schema → [portfolio-engine-computations.md](references/portfolio-engine-computations.md)

### Phase 3: Portfolio Risk Monitoring

1. DASHBOARD (every 60s): Total Value, Beta Exposure (>1.5×=alert), VaR/CVaR(95%), Max Drawdown (5-10%=yellow, 10-15%=orange, 15-20%=red, >20%=EMERGENCY), Sharpe (trailing 90d), N_effective (<3=diversification failure).

2. AUTOMATED RESPONSES: VaR>4%→reduce 25%, 2 consecutive -2% days→halt, N_effective<3→reduce leverage 50%, single position -15%→auto-close, margin>80%→reduce to 60%, broker disconnect>2min→cancel all orders.

3. STRESS TEST (weekly): 2008, 2020-COVID, 2022-rate-hike, Tech-crash, Liquidity-crisis, Flash-crash. Any >40% drawdown → REDUCE LEVERAGE.

   Complete when: Dashboard populated. Thresholds configured. Worst-case drawdown known.
   Full dashboard + responses + scenarios → [portfolio-engine-computations.md](references/portfolio-engine-computations.md)

### Phase 4: Correlation-Aware Portfolio Construction

1. PRE-ALLOCATION: Pairwise correlation check. >0.80→flag, >0.95 same index→REJECT. Sector >25%→reduce or reject.

2. DIVERSIFICATION: N_effective = (Σλᵢ)²/(Σλᵢ²). <5 with 10+ positions = undiversified.

3. MIX: Min 20% ETFs, max 40% single stocks, max 10% leveraged, max 5% single leveraged.

4. REBALANCE: Calendar quarterly, drift >20%, signal conflict, VIX 20→30. Execution: sells first, limit at mid.
   Tax-aware: prefer loss lots, prefer >1yr held, defer if >80% short-term gains.

   Complete when: Correlation checked. N_effective computed. Sector limits enforced. Rebalance triggers set.
   Full checks + tax-aware logic → [portfolio-engine-computations.md](references/portfolio-engine-computations.md)

### Phase 5: Signal-to-Execution Pipeline

1. PUSH handlers: regimeChanged→recalculate weights. redFlagDetected→IMMEDIATE close. dataQualityDegraded→HALT. executionAlert→update slippage model.

2. PULL requests: reScoreRequest (stale>20d). valuationUpdateRequest (price>10% from base). dataRefreshRequest (stale>60s).

3. CIRCUIT BREAKERS: 5+ rejects/60s→HALT. 3+ stop-loss/session→HALT. >$5K P&L swing→PAUSE. Margin call→REDUCE 50%. API error>10%→HALT. Gap>3 ATR→market close.

4. COMPLETION: [VERIFIED] broker READY, conflicts resolved, positions ≤10%, sectors ≤25%, N_effective >3, stops set, idempotency keys active, circuits armed, stress tests run.

   Complete when: All VERIFIED items checked. Circuit breakers armed. Pipeline ready.
   Full protocol + breakers → [portfolio-engine-computations.md](references/portfolio-engine-computations.md)

## Decision Trees

### DT1: Signal Source Credibility

```
Sources AGREE → full confidence. CONFLICT → Weighted Decision Matrix (Tre:65%, Ran:65% fund, Earn:75% fund, VIX>30:50/50).
Single source → cap confidence 40%, min 55% to act, size 50%. Neither → wait.

```

### DT2: Position Size Decision

```
Capital>K → method: >50 trades+win>0.45→Kelly | else→1/N. Conf<55%→skip. Caution→50% cut. Earn±5d→50% cut.
Sector>25%→reduce/skip. Size<K→skip. Capital depleted→queue.

```

### DT3: When to Override a Signal

```
External event (news, downgrade, FDA) → OVERRIDE. Liquidity crisis (spread>5×, no L2) → OVERRIDE.
Personal conviction → REJECT. Similar failed setup → INVESTIGATE (find trade, check match).
Unverified headline → HOLD, VERIFY, THEN DECIDE.

```

### DT4: Portfolio in Distress

```
Drawdown<10%→normal. 10-15%→ORANGE: halt buys, 1.5× ATR stops, sector→exit 50%, market-wide→reduce 25%.
15-20%→RED: liquidate newest 5d, reduce rest 50%, cancel orders, 48h cool-off.
>20%→EMERGENCY: liquidate all, post-mortem, 5-day lockout.

```

## Cross-Skill Coordination

### Upstream (Data In)
| Skill | Receives | Triggers |
|---|---|---|
| `technical-signals-engineer` | Signal JSON: ticker, direction, confidence, indicators, regime | PUSH: signal, regime change. PULL: reScoreRequest (stale>20d) |
| `fundamental-analyst` | Signal JSON: valuation, quality_scores, red_flags | PUSH: red flag → IMMEDIATE close. PULL: valuationUpdateRequest (price>10%) |
| `algorithmic-trader` | Fill/slippage/rejection confirmations | PUSH: execution alert → update sizing model |
| `market-data-engineer` | Corp actions, data quality, earnings | PUSH: corp action→adjust sizing, degraded→HALT, earnings→50% cut |
| `data-scientist` | Backtest results, strategy metrics | PUSH: backtest→calibrate confidences |

### Downstream (Decisions Out)
| Skill | Sends | Triggers |
|---|---|---|
| `algorithmic-trader` | Sized, risk-managed order queue [{ticker, direction, qty, limit, stop, tp, idemp_key}] | PUSH: queue ready (Phase 2), emergency close (circuit breaker) |

### Escalation

```
Minor (confidence change) → Log + next rebalance
Moderate (regime change, conflict) → Recalculate, document
Major (red flag, data degraded) → HALT affected, notify human
Critical (broker disconnect, margin call) → EMERGENCY shutdown

```

### Communication Contract
Every message: {message_id, source_skill, target_skill, message_type, timestamp, correlation_id, payload, expected_response_type, timeout_seconds}. Timeout <5s=normal, 5-30s=flag slow, >30s=proceed without source.

| Upstream Skill | What You Receive | When to Involve |
|----------------|------------------|-----------------|
| `data-engineer` / market-data sources | Clean price/volume and fundamentals | Before any model or strategy work |
| `quantitative-analyst` or analytics | Model outputs and statistical baselines | When validating signals or calibrating |
| `options-risk-engineer` for the options book, `equity-risk-and-capital-engineer` for the equity book | Limits and exposure context | When sizing positions or setting guards |

## Production Checklist
- [ ] CR1: All data sources verified and updated within last trading day
- [ ] CR2: Lookback windows calibrated against 24 months of data
- [ ] CR3: Signal accuracy benchmarked monthly with documented error rates
- [ ] CR4: All indicator thresholds version-controlled and change-logged
- [ ] CR5: Divergence detection tested on 20+ historical divergence events
- [ ] CR6: False-signal rate below 30% for all active indicators
- [ ] CR7: Data source fallback tested — what happens when the primary feed disconnects?
- [ ] CR8: Rate limits documented for all external API dependencies
- [ ] CR9: Paper-trading validation: 50+ trades before any live signal
- [ ] CR10: Signal latency measured and documented (data arrival → signal output)
- [ ] CR11: All indicator computations reproduced independently — two runs, same result
- [ ] CR12: Anti-hallucination guardrails: all outputs tagged [VERIFIED] or [ESTIMATED]

<!-- STANDARD: 3min -->

Before deploying portfolio-signal-manager with live capital:

- [ ] **MCP broker connection tested in paper trading for 20+ trading sessions.** Live money should never touch a broker connection that hasn't survived paper trading through at least one volatility event (VIX > 25 day).
- [ ] **Every circuit breaker tested with simulated failure.** Rejected orders, stop-loss cascade, margin call, API disconnect — each tested individually and verified to halt appropriately.
- [ ] **Idempotency key system verified.** Submit the same order twice, confirm only one fill. Test during network latency spikes. This is the single most important protection against duplicate orders.
- [ ] **Position sizing validated against backtest.** Historical simulation confirms that position sizing would NOT have exceeded 10% per position or 25% per sector over the last 5 years of data.
- [ ] **Correlation matrix N_effective stays > 3 in all backtested regimes.** If N_effective drops below 3 in any historical period, portfolio construction needs more uncorrelated assets.
- [ ] **Stress tests run and worst-case drawdown < 40%.** If any stress scenario produces >40% drawdown, reduce leverage or add hedges until it passes.
- [ ] **Signal age tracking active.** No signal older than 20 trading days drives a position without refresh.
- [ ] **Regime detection active and tested.** Verify regime changes actually trigger position re-weighting within 5 minutes of detection.
- [ ] **All communication contracts validated.** Every upstream skill's JSON output passes schema validation before ingestion.
- [ ] **Alert pipeline tested.** Drawdown alert → human receives notification within 5 minutes of threshold breach.
- [ ] **Tax-lot tracking enabled (taxable accounts).** Prevent wash sales. Track holding periods for long-term vs short-term gain optimization.
- [ ] **Daily reconciliation script scheduled.** Broker positions vs local positions compared every day. Discrepancies > $100 flagged.

## Error Recovery

<!-- STANDARD: 3min -->

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| Duplicate orders on broker despite idempotency keys | Network retry sent order before idempotency key lookup completed. Broker processed both because first wasn't in their idempotency cache yet | Add client-side dedup: maintain local set of submitted idempotency keys. Reject submission if key exists in local set (even if broker hasn't confirmed first order) | **Idempotency is two-sided.** Client and broker both need dedup. Client dedup catches the race condition where first order hasn't registered yet. |
| Portfolio shows 8 positions but N_effective = 1.2 | All 8 stocks have beta > 1.0 to SPY and correlation > 0.75 to each other. You own 8 tickets for the same ride | Replace correlated positions with sector ETFs OR add true diversifiers (bonds, commodities, REITs, international). 2 truly uncorrelated assets > 20 correlated ones | **Position count is not diversification.** Effective N is the metric. A portfolio with N_effective < 3 is pretending. |
| Signal conflict resolution keeps picking the same side (always technicals win) | Regime detection is stuck. ADX calculation uses stale data or the regime hasn't changed in weeks | Verify ADX is updating. Force equal weights (0.50/0.50) for 30 days to calibrate. If fundamentals never win even in ranging markets, fundamental confidence calibration is wrong | **Systematic bias toward one signal source is a calibration failure.** If one source wins >80% of conflicts, something is broken. |
| Position sizing produces tiny positions ($800 on a $100K portfolio) | Volatility-adjusted sizing over-penalizes volatile stocks. A stock with 2x median vol gets 1/12th the position of a median-vol stock | Cap vol adjustment: max 3x penalty (position ≥ 33% of 1/N). If position still < $1,000, skip with log. Some stocks are genuinely too volatile for meaningful positions | **Sizing should produce investable positions.** A $800 position on a $100K portfolio costs more in attention than it earns. |

## Proactive Triggers

<!-- STANDARD: 3min -->

| Trigger | Action | Why |
|---|---|---|
| New ticker added to watchlist | Request signals from both technical-signals-engineer AND fundamental-analyst within 1 hour. Do not trade without both. | Single-source signals are dangerous. Two independent analyses that agree = tradeable signal. One analysis = unchecked assumption. |
| Broker account value changes by >5% in one day | Pause all new orders. Recalculate VaR, drawdown, and N_effective. If still within limits, resume. If limits breached, follow Distress Decision Tree. | 5% daily moves are outliers (3+ sigma). The model wasn't calibrated for this regime. Verify model assumptions still hold before continuing. |
| 30 days pass since last rebalance | Run full portfolio review: refresh all signals, recalculate correlations, re-optimize weights. Even if no drift triggers, monthly review is mandatory. | Markets change. Yesterday's optimal portfolio is today's stale allocation. Monthly review catches drift that 20% thresholds miss. |
| Technical-signals-engineer changes indicator formula | Request re-score of ALL active signals within 24 hours. Old signals computed with old formulas are potentially invalid. | Formula changes shift signal outputs by 5-15%. A signal at 72 confidence with old EMA formula might be 45 with new. Don't trade on stale calculations. |
| Fundamental-analyst updates DCF methodology | Request re-score of ALL active fundamental signals. DCF methodology changes (discount rate, terminal value approach) can flip BUY to SELL. | Methodology changes are rare but high-impact. A 1% WACC change shifts valuation by 15-20%. Don't discover this through drawdown. |
| Correlation matrix shows emerging cluster (3+ stocks r > 0.80 suddenly) | Reduce position sizes in that cluster by 30%. Investigate: is there a sector rotation happening? A macro event? Model doesn't know why — just that diversification is degrading. | Emerging high correlations often precede sector-wide moves. Being early to reduce exposure is cheaper than being right about why. |
| Win rate drops below 40% over trailing 20 trades | HALT new positions. Strategy review required. Something changed — market regime, signal quality, execution, or all three. | A 40% win rate with typical reward/risk of 2:1 is breakeven at best. Below 40% = losing strategy. Continuing is gambling, not trading. |

## Anti-Rationalization

<!-- DEEP: 10+min -->

| Rationalization | Reality |
|---|---|
| "The signals mostly agree, so I'll skip the full conflict resolution matrix — it's just a formality." | "Mostly agree" means some disagree. Undetected signal conflicts silently accumulate: 3 BUY signals + 2 HOLD signals from different sources treated as "5 BUYS" → 40% of your positions have weaker conviction than you think. **Cost: $15K-$80K in positions that shouldn't have been entered. The matrix takes 2 minutes. Skipping it costs months of returns.** |
| "I know the MCP broker connection works — I tested it once last month." | Broker APIs change. Auth tokens expire. Rate limits get lowered. API versions get deprecated. A connection that worked last month can fail silently today — your first sign is "why didn't my stop-loss execute?" **Cost: $5K-$250K in orders that didn't execute or executed wrong. Broker connection is not infrastructure — it's a living contract that needs daily verification.** |
| "Equal weight is close enough. I'll fine-tune the sizing later." | A $10K position in TSLA (3% daily vol) has 9x the risk contribution of $10K in PG (1% daily vol). "Equal weight" means TSLA drives 90% of your P&L. You don't have 10 positions — you have 1 position and 9 rounding errors. **Cost: $20K-$100K in "diversified" portfolios that move like a single-stock bet. Volatility adjustment is not fine-tuning — it's the difference between diversified and concentrated.** |
| "The stocks I picked are in different sectors — that's diversification enough." | GICS sector classification lags economic reality. Amazon (Consumer Discretionary) gets half its profit from AWS (Tech). Google (Communication Services) is an advertising+cloud company. Apple (Technology) is a consumer hardware+services company. Sector labels are accounting artifacts, not economic truths. **Cost: $50K-$200K in "cross-sector" portfolios that all crash together because economic drivers (tech spending, consumer discretionary income) are correlated. Diversify by economic driver, not GICS code.** |
| "I'll rebalance when the signals tell me to — no need for calendar rebalancing." | Signal drift is silent. A position that starts at 8% of portfolio drifts to 14% over 6 months without triggering any signal — it's just the stock doing well. When it eventually corrects, you've lost 14% instead of the 8% you sized for. Calendar rebalancing catches silent drift that signals miss. **Cost: $10K-$50K in overweight positions that correct to their rightful weight the hard way.** |

## Gotchas

<!-- DEEP: 10+min -->

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| Portfolio P&L swings match SPY 1:1 despite "diversified" holdings | All positions have beta ~1.0. You built a closet index fund with higher fees and more volatility | Compute beta-weighted exposure. If beta_exposure/portfolio_value > 0.85, replace 50% of single-stock positions with SPY. You'll get the same return with less concentration risk and lower transaction costs | **Portfolio beta is the first thing to check, not the last.** A beta of 1.0 means your stock-picking added zero diversification. At that point, buy the index and save the effort. |
| Signal says BUY but stock has already moved 8% since signal generation | Signal ingestion latency. The signal was generated on yesterday's close. Today the stock gapped up 8% on earnings. The signal is stale | Check signal_age before acting. If price has moved >5% since signal timestamp, request signal refresh. A signal valid at $100 may be invalid at $108 — the opportunity has already been captured | **Signal freshness is as important as signal confidence.** A 95-confidence signal on stale data is worse than a 55-confidence signal on fresh data. Timestamp everything. |
| Idempotency key "works" in test but duplicate orders appear in production | Test uses sequential requests. Production has concurrent requests from multiple signals being processed simultaneously. Race condition: two threads check local dedup set simultaneously, both see key absent, both submit | Use atomic set operations: Redis SADD or database INSERT...ON CONFLICT. Check-and-insert must be a single atomic operation. Python set in memory is not atomic across threads | **Concurrency breaks everything that works sequentially.** Idempotency must be tested under concurrent load — 10 simultaneous submissions with identical keys should produce exactly 1 order. |
| Risk dashboard shows everything green but human trader sees concerning concentration | The risk dashboard computes sector exposure by GICS sector. Human sees economic concentration: Amazon (Consumer Disc) + Google (Comm Svc) + Microsoft (Tech) all depend on enterprise cloud spending | Add economic driver classification alongside GICS: "Cloud/Enterprise," "Consumer Discretionary," "Rates-Sensitive," "Commodity-Exposed." Flag when any economic driver exceeds 30% regardless of GICS labels | **GICS is not truth.** It's an accounting classification designed for comparability, not risk management. Build your own economic driver taxonomy for real risk assessment. |
| Position sizing works for 90% of signals but produces absurd sizes for penny stocks and mega-caps | Volatility-adjusted 1/N treats all volatilities equally. A stock with 0.5% daily vol (mega-cap utility) gets 6x the position of a 3% vol stock. The utility position may be too large for liquidity | Add liquidity constraint: max_position = min(sized_amount, 5% of 20-day average dollar volume). If a position can't be exited in 1 day without moving the price >2%, it's too large regardless of what sizing says | **Liquidity is a hard constraint.** A mathematically optimal position size that can't be exited without market impact is not optimal — it's a trap. |
| MCP broker sync takes 45 seconds but signals are 30 seconds old — gap creates stale state | Sync is synchronous and blocking. By the time positions are synced, the signals used to make decisions are based on prices that have moved | Make sync streaming: positions stream via WebSocket as they change. Don't query positions → let positions push to you. If streaming unavailable, sync before signal generation, not after | **Synchronous sync in async markets creates stale state.** Push-based sync (WebSocket) is required for intraday trading. REST polling is a batch process for overnight reconciliation. |

## Verification Guardrails

<!-- STANDARD: 3min -->

| Guard | Test | Failure Response |
|---|---|---|
| G1: EXECUTE-ONLY-AFTER-RESOLVE | Before submitting any order, verify signal has a conflict_resolution block OR is AGREED by both sources | "Order {id} for {ticker} blocked: signal {signal_id} has unresolved conflict. Run Phase 1 conflict resolution before submitting." |
| G2: NO-POSITION-WITHOUT-SIZING | Before placing order, verify position_size is computed by one of the approved sizing methods (vol-adjusted-1/N, Kelly, risk-parity). No manual "looks about right" sizes | "Order blocked: position_size not computed by approved method. Run Phase 2 sizing. Manual sizing is not allowed for live trading." |
| G3: SECTOR-LIMIT-ENFORCED | Before order submission, check: sector_exposure[sector] + new_position_pct ≤ 0.25 | "Order blocked: {ticker} would increase {sector} exposure to {pct}%, exceeding 25% sector limit." |
| G4: IDEMPOTENCY-KEY-MANDATORY | Every order submission must have idempotency_key present and unique. Reject submission otherwise. | "Order blocked: missing idempotency_key. Generate UUID before submission." |
| G5: STOP-LOSS-REQUIRED | Every position must have a stop-loss price set within 60 seconds of fill confirmation. No naked positions. | "Position {ticker} missing stop-loss. Set stop-loss at 1.5-2× ATR from entry within 60 seconds or auto-close position." |
| G6: FRESH-SIGNAL-ONLY | Before order submission, verify signal_age < 20 trading days. If older, require signal refresh. | "Order blocked: signal {signal_id} is {age} trading days old. Max age is 20. Request signal refresh from source skill." |
| G7: DRAWDOWN-HALT | Check current drawdown. If >15% from peak, block ALL new buy orders. Only allow sell/close orders. | "All buy orders blocked: portfolio drawdown at {pct}%. See DT4: Portfolio in Distress for recovery procedure." |

## What Good Looks Like

<!-- STANDARD: 3min -->

A world-class portfolio signal management system:

- **Every position has a documented reason for existing.** You can trace any position back: signal ID → conflict resolution (if any) → sizing method → order ID → fill confirmation. The audit trail is complete and machine-readable.
- **You are never surprised by correlation.** The effective N metric is always known. When N_effective drops, you see it before the correlated drawdown, not after. You diversify by economic driver, not GICS label.
- **Circuit breakers fire before humans notice.** A surge of rejected orders, a stop-loss cascade, a margin call — the system halts itself and alerts, rather than continuing to dig a deeper hole.
- **Confidence scores from different sources are comparable** because they're calibrated. An 80 from technical-signals-engineer and an 80 from fundamental-analyst mean the same thing in terms of historical accuracy.
- **The broker connection survives real-world failure modes.** Token expiry, WebSocket disconnect, rate limiting, API version deprecation — each has a tested handler. The state machine has 8 states and all transitions are defined.
- **You know the worst-case scenario before it happens.** Stress tests cover 2008, 2020, 2022, and flash-crash scenarios. Worst-case drawdown is known and accepted (or mitigated) before the first dollar is deployed.
- **Conflict resolution is documented, not assumed.** When technicals say BUY and fundamentals say SELL, the weighted decision matrix produces a documented resolution with rationale. Six months later, you can audit whether the resolution was right.
- **Position sizing is mechanical, not emotional.** No "conviction sizing." No "I really like this one" double-size. Every position is sized by formula, with caps that prevent any single position from dominating the portfolio.

### Completion Criteria

| ☐ | # | Complete when | Check that proves it |
|---|---|---|---|
| ☐ | CR01 | Complete when every signal that entered the system has an explicit resolution — AGREE or CONFLICT_RESOLVED, never silently dropped | Count ingested signals against resolved records; every signal ID appears in a resolution row |
| ☐ | CR02 | Complete when confidence scores from different sources were calibrated before comparison, so an 80 from each source means the same historical accuracy | Each source's calibration multiplier is shown alongside its raw confidence; uncalibrated raw scores never enter the decision score |
| ☐ | CR03 | Complete when a technical/fundamental conflict is resolved by the weighted decision matrix, with regime weights, decision score, and a written rationale | The conflict record shows both source directions, the regime, the weights, the computed Decision_Score, and the threshold band it landed in |
| ☐ | CR04 | Complete when every selected position's size comes from a named method — vol-adjusted 1/N, capped half-Kelly, or risk-parity — and the method's eligibility preconditions are met | Sized position cites its method; no manual "looks about right" size survives, and Kelly rows prove >50 trades and win_rate >0.45 |
| ☐ | CR05 | Complete when the sizing method was chosen by portfolio state, not preference: concentrated high-conviction reads use capped Kelly, uncorrelated sleeves use risk-parity, and the default is vol-adjusted 1/N | The method-selection rationale names the state that drove it and the caps applied |
| ☐ | CR06 | Complete when no position exceeds the per-position cap and no sector exceeds its cap after the new position is added | Position and sector percentages are recomputed post-trade, not quoted pre-trade |
| ☐ | CR07 | Complete when correlation was checked pairwise before allocation, and N_effective is computed and above the diversification floor | Pairwise correlations are listed for candidate positions; N_effective is shown with its floor test |
| ☐ | CR08 | Complete when every open position carries a stop, and a conflict-resolved caution position carries the tightened stop and reduced size | Stop records exist per position; caution positions show the 1.5× ATR stop and the size cap |
| ☐ | CR09 | Complete when circuit breakers are armed with named trigger values and actions, and the trigger has been simulated at least once | Breaker table lists trigger and action per breaker; the simulation result confirms halt/reduce/flatten |
| ☐ | CR10 | Complete when worst-case drawdown is known from stress scenarios and is either accepted or mitigated before capital is deployed | Stress-test output shows per-scenario drawdown and the leverage/hedge action taken when a scenario breaches the limit |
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

<!-- STANDARD: 3min -->

The following reference files are loaded on demand when deeper context is needed:

### Core Methodology References

| Reference | Path | Content |
|---|---|---|
| **Position Sizing Methods** | [position-sizing-methods.md](references/position-sizing-methods.md) | Detailed formulas for Kelly criterion, volatility-adjusted 1/N, risk-parity, fixed-fractional. Includes when each method is valid and common mistakes. |
| **Signal Conflict Resolution** | [signal-conflict-resolution.md](references/signal-conflict-resolution.md) | Weighted decision matrix derivation, calibration methodology, backtest validation of conflict resolution outcomes. Includes 50 real conflict cases with outcomes. |
| **MCP Broker Integration** | [mcp-broker-integration.md](references/mcp-broker-integration.md) | Full state machine specification (8 states), idempotency protocol, error handling per broker (Alpaca, IBKR, Schwab, Robinhood), WebSocket reconnect strategy. |
| **Portfolio Risk Metrics** | [portfolio-risk-metrics.md](references/portfolio-risk-metrics.md) | VaR computation methods (historical, parametric, Monte Carlo), CVaR, effective N derivation, stress testing scenarios with historical calibration. |
| **Correlation & Diversification** | [correlation-diversification.md](references/correlation-diversification.md) | PCA-based effective N, regime-dependent correlation matrices, economic driver taxonomy (vs GICS), minimum variance vs maximum diversification optimization. |
| **Circuit Breakers & Fail-Safes** | [circuit-breakers.md](references/circuit-breakers.md) | Complete circuit breaker catalog with thresholds, testing procedures, and recovery protocols. Includes production incident case studies. |
| **Tax-Aware Portfolio Management** | [tax-aware-management.md](references/tax-aware-management.md) | Wash sale rules, tax-loss harvesting algorithm, lot selection optimization, short-term vs long-term gain management. |
| **Backtesting & Validation** | [backtesting-validation.md](references/backtesting-validation.md) | How to backtest a multi-signal portfolio, out-of-sample validation, walk-forward optimization, overfitting detection, minimum backtest length requirements. |

### Related Skills

| Skill | Relationship | When to Invoke |
|---|---|---|
| `technical-signals-engineer` | Upstream — generates technical signals this skill ingests | Any time you need a technical signal for a ticker |
| `fundamental-analyst` | Upstream — generates fundamental signals this skill ingests | Any time you need a fundamental valuation or quality score |
| `algorithmic-trader` | Downstream — executes the orders this skill produces | When sized orders are ready for execution |
| `market-data-engineer` | Upstream — provides data quality alerts, corporate actions | When data pipeline health is questionable |
| `data-scientist` | Peer — provides backtesting and strategy validation | When evaluating strategy performance or calibrating models |
| `observability-engineer` | Peer — provides monitoring dashboards and alerts | When portfolio monitoring infrastructure needs setup |
| `financial-security` | Reference — security review of MCP broker integration | Before deploying with real money |
| `quantitative-analyst` | Reference — advanced risk models (GARCH, copula) | When standard VaR/correlation methods are insufficient |
| `devops-engineer` | Reference — deployment pipeline for automated trading | When setting up production trading infrastructure |
| `incident-responder` | Reference — incident response for trading failures | When circuit breakers fire or trading anomalies detected |

## Deliberate Practice

<!-- STANDARD: 3min -->

1. Construct a 10-position portfolio from scratch using only buy signals — then reconstruct with risk-parity sizing and compare drawdowns
2. Correlation audit: Take a real portfolio and compute N_effective monthly for 12 months. Identify when diversification silently degraded
3. Conflict simulation: Generate 50 signal pairs where technical and fundamental disagree. Run the weighted decision matrix. Compare outcomes
4. Circuit-breaker fire drill: Simulate a 20% drawdown. Does every breaker fire? Does the portfolio stop losing money?
5. Broker outage simulation: Disconnect the MCP broker mid-order. Can the portfolio recover without orphaned positions?
