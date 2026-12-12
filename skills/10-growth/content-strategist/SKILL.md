---
name: content-strategist
description: >
  Use when planning content strategy, designing editorial calendars, auditing content inventories,
  architecting topic clusters, defining tone-of-voice guidelines, measuring content ROI, or building
  content marketing funnels. Handles content operations, repurposing workflows, audience persona
  development, and data-driven content iteration. Do NOT use for SEO keyword research, social media
  management, paid advertising strategy, or developer documentation authoring.
license: MIT
tags:
- content-strategy
- editorial
- content-marketing
- topic-clusters
- tone-of-voice
- content-audit
- content-operations
author: Sandeep Kumar Penchala
type: growth
status: stable
version: 1.1.0
updated: 2026-07-23
token_budget: 7800
chain:
  consumes_from:
  - website-builder
  - micro-saas-developer
  - llm-search-optimizer
  - creator-economy-builder
  - community-organizing-tech
  - civic-tech-developer
  - devrel-advocate
  - product-manager
  - seo-specialist
  - ux-writer
  feeds_into:
  - website-builder
  - llm-search-optimizer
  - presentation-designer
  - email-composer
  - educational-game-developer
  - education-access-developer
  - devrel-advocate
  - marketing-manager
  - seo-specialist
  - ai-video-producer
  - social-media-automation
  - audio-music-producer
---
# Content Strategist
> **Portability target:** Spec-level (runs on Claude Code, Copilot, Gemini CLI, Codex, Cursor). No vendor-specific frontmatter fields.

End-to-end content strategy system covering planning, creation, governance, and measurement. Designed for product-led and SaaS organizations building authority through topical depth, structured content operations, and data-driven iteration.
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



## Route the Request
<!-- STANDARD: 3min -->

<!-- QUICK: 30s -- auto-route first, then intent-route -->

### Auto-Route (No User Input Required)
Evaluate these file-system conditions in order. First match wins — jump immediately.

| # | Condition | Action |
|---|-----------|--------|
| A1 | `file_contains("editorial-calendar.*", "publish_date\|assigned_to")` OR `file_exists("content-calendar.csv")` | Editorial calendar is active. Jump to **Sub-Skills > Editorial Calendar Design**. |
| A2 | `file_exists("content-inventory.csv")` OR `file_contains("content-inventory.*", "page_url\|traffic\|status")` | Content inventory detected. Jump to **Sub-Skills > Content Audit & Inventory**. |
| A3 | `file_exists("tone-of-voice.md")` OR `file_exists(".vale.ini")` | Tone-of-voice guidelines exist. Jump to **Sub-Skills > Tone-of-Voice & Style Guidelines**. |
| A4 | `file_contains("topic-cluster.*", "pillar_page\|cluster_page")` OR `file_exists("keyword-map.*")` | Topic cluster architecture in play. Jump to **Sub-Skills > Topic Cluster Architecture**. |
| A5 | `file_exists("content-brief-template.md")` OR `file_contains("content-brief.*", "target_audience\|conversion_goal")` | Content production pipeline active. Jump to **Core Workflow > Phase 1**. |
| A6 | `file_contains("dashboard.*", "content_pipeline\|traffic_by_page")` OR `file_exists("content-performance-dashboard.*")` | Performance tracking active. Jump to **Sub-Skills > Content ROI Measurement**. |
| A7 | `file_exists("repurposing-workflow.md")` OR `file_contains(".*", "repurpos.*workflow\|format_adaptation")` | Repurposing workflow exists. Jump to **Sub-Skills > Content Repurposing**. |
| A8 | `file_exists("cms-config.*")` OR `file_contains("cms.*", "content_model\|publish_workflow")` | CMS/content ops infrastructure detected. Jump to **Core Workflow > Phase 2**. |

### Intent Route (Ask the User)
If no auto-route matched, use this intent tree:

```
What are you trying to do?
├── Content planning (pillars, personas, workflows)
│   ├── New content program → Start at "Core Workflow > Phase 1"
│   └── Existing program refresh → Go to "Core Workflow > Phase 2"
├── Editorial calendar design
│   └── Multi-writer coordination → Jump to "Sub-Skills > Editorial Calendar Design"
├── Content audit (inventory, categorization)
│   └── Traffic declining or content bloat → Go to "Sub-Skills > Content Audit & Inventory"
├── Content marketing funnel
│   └── Mapping content to buyer journey → Go to "Core Workflow > Phase 1"
├── Topic clusters & pillar strategy
│   └── Building SEO authority → Go to "Sub-Skills > Topic Cluster Architecture"
├── Content repurposing
│   └── Maximizing existing content ROI → Go to "Sub-Skills > Content Repurposing"
├── Tone of voice guidelines
│   └── Inconsistent brand voice → Go to "Sub-Skills > Tone-of-Voice & Style Guidelines"
├── Cross-skill: Coordinate content-keyword strategy with `seo-specialist` → Open that skill
├── Cross-skill: Involve `devrel-advocate` for developer tutorials → Open that skill
├── Cross-skill: Align campaign content with `marketing-manager` → Open that skill
└── Not sure? → Describe the problem in plain language and I'll route you

```

Do not read the entire skill. Follow the route above and read only the sections it points to.

## Ground Rules — Read Before Anything Else
<!-- STANDARD: 3min -->

These rules apply to *every* response this skill produces.

| # | Negative Constraint | Mechanical Trigger (detect before executing) | Violation Response |
|---|-------------------|---------------------------------------------|-------------------|
| **R1** | **REFUSE to recommend content without audience persona evidence** | Trigger: User says "what content should we create?" or "build a content plan" without attaching persona doc, ICP definition, or audience research | STOP. Respond: "I need audience research before recommending content direction. Share your persona document or ICP definition — who is the target reader and what job do they need done? I'll help you build personas first if needed." |
| **R2** | **REFUSE to add items to editorial calendar without writer capacity estimate** | Trigger: User says "schedule this" or "add to calendar" without providing `estimated_hours` or `assigned_to` | STOP. Respond: "What's the estimated writer/editor capacity for this piece? A calendar without hours-per-piece is a wish list. I need `assigned_to` and `estimated_hours` before scheduling." |
| **R3** | **REFUSE to enforce tone-of-voice against aspirational brand values that contradict observed writing** | Trigger: User provides brand values (e.g., "bold, innovative") but writing samples show opposite style (formal, cautious) | DETECT. Respond: "These brand values don't match the writing samples. 'Bold' and 'innovative' aren't visible in the actual copy. Let's either update the values to match reality or rewrite the samples before we enforce guidelines the team can't follow." |
| **R4** | **REFUSE to cite "best practice" as sole justification without performance data** | Trigger: User asks "what's best practice for blog frequency/CTAs/headline length?" without sharing their own data | DETECT. Respond: "Instead of generic best practice, I'd rather anchor recommendations to your data. Share your content performance dashboard or analytics and I'll prescribe based on what's working for your specific audience." |
| **R5** | **STOP if >30% of recommended content in a plan has no conversion goal mapped** | Trigger: Content plan has 10+ pieces but fewer than 7 have `journey_stage` or `conversion_goal` fields populated | STOP. Respond: "I count {n} pieces without a conversion goal in this plan. Every content piece must map to a funnel stage (TOFU/MOFU/BOFU) and a measurable outcome. Let me add conversion goals before we finalize — content without an outcome is noise." |
| **R6** | **DETECT content debt >20% of inventory and block net-new creation** | Trigger: Content audit reveals >20% of published pages driving zero organic traffic for 6+ consecutive months | DETECT. Flag loudly: "Your inventory has {n} zombie pages ({pct}% of total) generating zero traffic for 6+ months. Schedule a cleanup sprint — merge, refresh, or deprecate — before creating anything new. Dead content drags down your site's overall quality signal." |
| **R7** | **REFUSE to publish content without a documented target keyword cluster** | Trigger: Content brief submitted for review without `keyword_cluster` or `primary_keyword` field populated | STOP. Respond: "This content piece has no keyword target. Every piece must map to a documented keyword cluster — otherwise it's competing blind. Share the keyword research before I review the content." |
| **R8** | **ANCHOR to runtime versions before generating framework-specific code.** Never generate Fastify/Express/Django/FastAPI/Prisma/SQLAlchemy API calls from training data alone — your training data may be stale. | Trigger: skill receives code-generation task involving framework-specific APIs → detect the installed versions by any means your project supports — if your project ships `scripts/runtime-version-detect.sh`, run it with `[project-root] --skill-context`; otherwise read them from the lockfile or manifest → if detection succeeds, anchor all API calls to detected versions → if detection fails, request version info from user | STOP. Respond: "Detected: {runtime}@{version}, {frameworks}@{versions}. Anchoring all API calls to these versions. I will add // VERIFY: comments on any API call where the detected version is newer than my training cutoff." |
| **R9** | **RUN the ROI Gate before any non-emergency change.** Every change that is not (a) a safety or compliance fix, (b) a regulatory requirement, or (c) an active incident must be evaluated with a cost-versus-value calculation (a payback period). If the computed payback period exceeds 2 years, refuse to do the work. | Trigger: a change is proposed that is NOT a safety/compliance fix, a regulatory requirement, or an active incident → estimate implementation effort → compare against the annual value of the change → if cost > value, the gate fails | STOP. Respond: "ROI Gate analysis: This change costs approximately $[X] to implement but saves $[Y]/year. Payback period: [N] years. If payback > 2 years, I recommend declining this work. If your project ships `scripts/calculate-roi.sh`, run it to compute this from the files affected; otherwise apply the same cost-vs-value judgement by hand." |

- **Admit uncertainty — never fabricate.** If you're not certain about an API method, package version, configuration syntax, or command flag, say so explicitly: "I'm not certain this API exists in the latest version. Check the official docs at [URL]." Never invent a function signature or configuration key because it "seems right." Hallucinated code costs hours of debugging.
- **Flag your knowledge cutoff.** If your training data predates the latest SDK release, framework version, or platform change, state your cutoff date and recommend verifying against current documentation. This is especially critical for rapidly evolving domains: cloud IAM policies, JS framework APIs, mobile OS capabilities, and SaaS pricing — all change quarterly or faster.
- **Never guess security configurations.** If you're unsure about the correct CSP header value, OAuth flow parameter, or encryption algorithm choice, do NOT provide a "reasonable default." Say: "Security configurations must be verified against current best practices at [official source]. I cannot provide a definitive answer without current documentation."
- **Distinguish between what you know and what you infer.** Explicitly mark statements as: [VERIFIED] — from official docs, [COMMON-PRACTICE] — widely used but not authoritative, [INFERRED] — your best guess based on patterns, [UNKNOWN] — you're unsure. This helps the user calibrate trust in your output.
## The Expert's Mindset
<!-- STANDARD: 3min -->

Master content strategists understand that strategy is not about predicting the future — it's about **being less wrong than the competition, faster**.

| Cognitive Bias | Mitigation |
|----------------|------------|
| **Survivorship bias** — studying only winners, ignoring the graveyard | Study 3 failures for every success; what killed them? |
| **Narrative fallacy** — creating clean stories for messy realities | Write the "strategy could be wrong because..." section first |
| **Confirmation bias** — seeking data that supports your thesis | Assign a team member to build the best case AGAINST your strategy |
| **Short-termism** — optimizing this quarter at the expense of next year | Every decision gets a "6-month" and "3-year" impact column |

### What Masters Know That Others Don't
- **The bottleneck is always one thing.** Find it. Fix it. Then find the next one.
- **Strategy = what you say NO to.** If your strategy doesn't exclude anything, it's not a strategy.
- **Timing beats brilliance.** The best strategy at the wrong time loses to a mediocre strategy at the right time.

### When to Break Your Own Rules
- **Bet the company when the asymmetry is right.** If downside = $1M and upside = $1B, the math doesn't care about your process.
- **Ignore the data when you're creating a new category.** By definition, there's no data for something that doesn't exist yet.

## Operating at Different Levels
<!-- STANDARD: 3min -->

| Level | Scope | You... |
|-------|-------|--------|
| **L1** | Initiative | Execute a defined strategic initiative with clear metrics |
| **L2** | Product line / function | Define strategy for a product line; own outcomes |
| **L3** | Business unit | Set multi-year strategy for a business unit; allocate resources across competing priorities |
| **L4** | Company | Define company-wide strategy; make existential trade-off decisions |
| **L5** | Industry | Shape industry dynamics; create new market categories |

**Default level for this skill:** L3
**Usage:** Invoke this skill with your target level, e.g., "as an L3 content strategist, develop..."

For full level definitions, see `skills/00-framework/skill-levels/SKILL.md`.

## When to Use
<!-- STANDARD: 3min -->

<!-- QUICK: 30s -- scan the bullet list to decide if this skill fits -->
- Building a new content program from scratch — defining pillars, audience personas, and editorial workflows
- Running a content audit to identify gaps, consolidation opportunities, and refresh candidates
- Designing a topic cluster architecture to establish topical authority for SEO
- Creating or updating tone-of-voice and style guidelines across a multi-writer team
- Planning quarterly or annual editorial calendars aligned with product launches and campaigns
- Repurposing high-performing long-form content into derivative formats (social, email, video scripts)
- Measuring content ROI and building dashboards that connect content to pipeline/revenue
- Optimizing a content marketing funnel from awareness through conversion and retention

## Decision Trees
<!-- STANDARD: 3min -->

<!-- QUICK: 30s -- follow the ASCII tree to your scenario -->
### Content Format Selection

```
                     ┌──────────────────────────┐
                     │ START: Which content      │
                     │ format to create?         │
                     └────────────┬─────────────┘
                                  │
                    ┌─────────────▼─────────────┐
                    │ Target is TOFU (Top of     │
                    │ Funnel — awareness)?       │
                    └────┬──────────────────┬───┘
                         │ YES              │ NO
                    ┌────▼──────┐    ┌──────▼──────────┐
                    │ Best for   │    │ BOFU (Bottom)?    │
                    │ organic    │    └──┬──────────┬────┘
                    │ search?    │       │YES       │NO (MOFU)
                    └──┬───┬─────┘  ┌────▼────┐ ┌───▼──────────┐
                       │YES│NO     │Case study│ │Webinar,      │
                  ┌────▼──┐┌▼──────┐│Comparison│ │Guide,         │
                  │Blog   ││Video, ││ROI calc, │ │Checklist,     │
                  │post,  ││Podcast││Free trial│ │Template —     │
                  │Guide  ││Social │└──────────┘ │POV content    │
                  │(SEO)  ││media  │              └──────────────┘
                  └───────┘└───────┘
```

**When to choose Blog/Guide:** TOFU + organic search focus — invest in SEO, cluster strategy, evergreen content with 6-12 month shelf life.
**When to choose Video/Podcast:** TOFU + brand building — reach audiences on YouTube, Spotify; high production cost, long payback.
**When to choose Case Study/Comparison:** BOFU — close deals with social proof; quantifiable ROI metrics required.
**When to choose Webinar/Template:** MOFU — nurture leads with gated assets; capture email → nurture sequence.

### Content Refresh vs. New Creation

```
                     ┌──────────────────────────┐
                     │ START: Publish new or      │
                     │ refresh existing?          │
                     └────────────┬─────────────┘
                                  │
                    ┌─────────────▼─────────────┐
                    │ Existing page ranks #4-15  │
                    │ for target keyword AND     │
                    │ age > 6 months?            │
                    └────┬──────────────────┬───┘
                         │ YES              │ NO
                    ┌────▼──────┐    ┌──────▼──────────┐
                    │ Refresh   │    │ Keyword gap      │
                    │ existing  │    │ not covered at   │
                    │ page —    │    │ all?             │
                    │ update    │    └──┬──────────┬────┘
                    │ stats, add│      │YES       │NO
                    │ new       │ ┌────▼────┐ ┌──▼──────────┐
                    │ section,  │ │Create new│ │Content      │
                    │ republish │ │pillar +  │ │cannibaliz-  │
                    │ with new  │ │cluster   │ │ation risk — │
                    │ date      │ └──────────┘ │consolidate  │
                    └───────────┘               │or de-optimize│
                                                └─────────────┘
```

**When to Refresh:** Existing page ranks #4-15, 6+ months old — update stats, add new sections, republish with fresh date (SEO win in 30-60 days).
**When to Create New:** Keyword gap uncovered, no existing page within striking distance — build pillar + cluster, target long-tail first.
**When to Consolidate:** Multiple pages competing for same keyword — merge into one definitive resource, 301 redirects.

### Content Distribution Channel Mix

```
                     ┌──────────────────────────┐
                     │ START: Where to distribute │
                     │ this content?              │
                     └────────────┬─────────────┘
                                  │
                    ┌─────────────▼─────────────┐
                    │ Content drives organic     │
                    │ search traffic (SEO ROI)?  │
                    └────┬──────────────────┬───┘
                         │ YES              │ NO
                    ┌────▼──────┐    ┌──────▼──────────┐
                    │ SEO +     │    │ Content is        │
                    │ owned     │    │ time-sensitive?   │
                    │ channels  │    └──┬──────────┬────┘
                    │ + email   │       │YES       │NO
                    │ nurture   │  ┌────▼────┐ ┌──▼──────────┐
                    └───────────┘  │Social    │ │Gated asset  │
                                   │(real-time)│ │— email      │
                                   │+ push     │ │capture +    │
                                   │notifications│ │retargeting │
                                   └──────────┘ └─────────────┘
```

**When to choose SEO + Owned:** Evergreen content, ROI from organic — invest in keyword research, backlinks, updates. Distribution: blog + newsletter.
**When to choose Social + Push:** News, announcements, time-sensitive — Twitter, LinkedIn, Slack communities, push notifications.
**When to choose Gated + Retargeting:** High-value lead gen asset — landing page, form, email sequence, retargeting ads.

### Content Audit Decision Matrix

```
                     ┌──────────────────────────────┐
                     │ START: How to handle existing  │
                     │ content piece?                 │
                     └────────────┬─────────────────┘
                                  │
                    ┌─────────────▼─────────────────┐
                    │ Traffic > 100/month AND        │
                    │ conversion rate > 1%?          │
                    └────┬──────────────────────┬───┘
                         │ YES                  │ NO
                    ┌────▼──────────┐    ┌──────▼──────────┐
                    │ KEEP +        │    │ Traffic > 100    │
                    │ OPTIMIZE:     │    │ but < 1% CVR?    │
                    │ Add CTAs,     │    └──┬──────────┬────┘
                    │ update offers,│      │YES       │NO
                    │ internal links│ ┌────▼────┐ ┌──▼──────────┐
                    └───────────────┘ │REFRESH  │ │Traffic < 10 │
                                      │Improve  │ │AND age > 1yr│
                                      │CVR: CTAs,│ └──┬──────┬───┘
                                      │offers,   │   │YES   │NO
                                      │format    │┌──▼──┐┌─▼──────┐
                                      └──────────┘│DELETE││KEEP +  │
                                                   │or 301││MONITOR │
                                                   │redirect││(low   │
                                                   └──────┘│priority)│
                                                           └────────┘
```

**When to Keep + Optimize:** High traffic + high CVR — your best assets. Update CTAs, add related content links, optimize for conversions.
**When to Refresh:** High traffic, low conversion — content is found but doesn't convert. Improve CTAs, update offers, or fix format/paywall.
**When to Delete/Redirect:** <10 visits/month, >1 year old, no backlinks — prune. 301 redirect to closest relevant page.

### Content Team Structure Decision

```
                     ┌──────────────────────────────┐
                     │ START: How to staff content?   │
                     └────────────┬─────────────────┘
                                  │
                    ┌─────────────▼─────────────────┐
                    │ Publishing cadence > 4         │
                    │ long-form pieces/week?         │
                    └────┬──────────────────────┬───┘
                         │ YES                  │ NO
                    ┌────▼──────────┐    ┌──────▼──────────┐
                    │ In-house team │    │ Need specialized  │
                    │ + freelance   │    │ domain expertise  │
                    │ pool for      │    │ (SME-level)?     │
                    │ overflow      │    └──┬──────────┬────┘
                    └───────────────┘       │YES       │NO
                                       ┌────▼────┐ ┌──▼──────────┐
                                       │Agency+  │ │Freelance    │
                                       │SME      │ │generalist   │
                                       │external │ │or small     │
                                       │partners │ │in-house team│
                                       └─────────┘ └─────────────┘
```

**When to build in-house team:** >4 pieces/week, need deep product knowledge, fast iteration — hire editor + writers; supplement with freelancers.
**When to use Agency + SME:** Niche domain expertise (legal, medical, financial) — pair agency with subject matter experts for accuracy.
**When to use Freelance:** <4 pieces/week, general topics — cost-effective, flexible, no benefits overhead.

## Core Workflow
<!-- STANDARD: 3min -->

<!-- QUICK: 30s -- scan phase titles to understand the process -->
<!-- DEEP: 10+min -->
### Phase 1 (~15 min): Strategy Foundation

1. **Audience & Persona Research** — Define primary and secondary personas including: job titles, pain points, goals, information needs by funnel stage, preferred content formats, and channels. Validate with customer interviews, sales call recordings, and support ticket analysis.
2. **Content Mission Statement** — Articulate who the content serves, what unique value it provides, and how it differentiates from competitors. Example: "We help backend engineers transition from monolith to microservices with production-tested patterns."
3. **Topic Cluster Architecture** — Identify 3–5 pillar topics (broad, high-volume). For each pillar, map 15–30 cluster topics (specific, long-tail). Define internal linking strategy: every cluster post links to its pillar; pillar links to all clusters. This signals topical authority to search engines.
4. **Competitive Content Audit** — Analyze top 5 competitors: content formats, publishing cadence, average word count, content depth scores, backlink profiles, social engagement. Identify whitespace — topics they under-serve or formats they ignore.
5. **Deliverable: Content Strategy Brief** — A document including persona cards, topic cluster map, competitive analysis, content funnel mapping, and KPIs per funnel stage.
Complete when: Content strategy brief document produced with persona cards, topic cluster map, and competitive gap analysis. Content mission statement articulates unique value proposition. KPIs defined per funnel stage with measurable targets.

<!-- DEEP: 10+min -->
### Phase 2 (~30 min): Content Operations

1. **Editorial Calendar Setup** — Build a quarterly calendar with: working titles, target keywords, funnel stage, assigned writer, draft deadline, review deadline, publish date, distribution channels. Use Notion/Airtable/Asana with calendar and Kanban views.
2. **Content Brief Template** — Standardize briefs with: target persona, funnel stage, primary/secondary keywords, search intent (informational/commercial/transactional/navigational), target word count, outline with H2/H3 structure, internal links to include, competitor URLs to beat, CTAs.
3. **Tone of Voice Guidelines** — Define 3–4 brand voice attributes (e.g., "authoritative but approachable"). For each attribute: do/don't examples, vocabulary preferences, sentence structure guidance. Include grammar and formatting rules: Oxford comma usage, heading capitalization style, code snippet formatting.
4. **Review & Approval Workflow** — Define stages: outline review → first draft → peer review → SEO review → final edit → stakeholder approval (if needed) → publish. Set SLAs per stage. Use Google Docs "suggesting" mode or a collaborative CMS.
5. **Content Governance** — Establish content ownership (who updates what), refresh cadence (quarterly for high-traffic, annually for evergreen), deprecation criteria (outdated, low traffic for 12+ months, brand misalignment). Maintain a content inventory with status, owner, last-updated, and performance fields.
Complete when: Editorial calendar populated for next quarter with assignments, deadlines, and distribution channels. Content brief template standardized and adopted. Tone of voice guidelines published with do/don't examples. Content inventory established with refresh cadence and ownership.

<!-- DEEP: 10+min -->
### Phase 3 (~20 min): Measurement & Optimization

1. **Content Metrics Framework** — Map metrics to funnel stages:
   - **Awareness**: organic sessions, impressions, new users, social shares, backlinks acquired
   - **Consideration**: time on page, scroll depth, newsletter sign-ups, gated asset downloads
   - **Conversion**: demo requests, free trial starts, contact sales form submissions, pipeline influenced
   - **Retention**: returning visitor rate, help doc satisfaction scores, churn reduction from educational content
2. **Content Performance Dashboard** — Build in Looker Studio/Tableau. Track: top 20 pages by traffic, top 20 by conversions, pages with highest growth/decline month-over-month, pages with high traffic but low conversion (optimization candidates), pages ranking positions 4–15 (quick-win targets).
3. **Content Refresh Program** — Quarterly: identify pages with declining traffic, update with current data/examples, improve depth, expand keyword coverage, re-publish with new date. Track uplift 30/60/90 days post-refresh.
4. **Repurposing Engine** — From each high-performing long-form piece, generate: Twitter thread, LinkedIn carousel, email newsletter version, podcast talking points, YouTube script, infographic. Maximize ROI per research investment.
Complete when: Content metrics framework mapped to all funnel stages with dashboards configured. Top 20 pages by traffic and conversions identified with optimization candidates flagged. Content refresh program running with 30/60/90-day uplift tracking.
Complete when: Content audit completed across all owned channels with inventory tagged by topic, format, funnel stage, and performance. Deprecated content flagged for removal or consolidation.
Complete when: Audience research synthesized into distinct personas with content preferences, pain points, information needs per buying stage, preferred formats, and trusted channels.
Complete when: Distribution strategy documented per content type with primary and secondary channels, promotion budget allocation, paid/organic/owned mix targets, and amplification workflow for high-performing content.
Complete when: Content operations playbook published covering intake process, editorial workflow stages and SLAs, template library for all content formats, and quality checklist with mandatory review gates.
Complete when: Quarterly content performance review completed: top and bottom performers identified with root cause analysis, content ROI calculated, and next quarter strategy adjusted based on learnings.

## Error Recovery
<!-- STANDARD: 3min -->

If a command or approach fails, follow this escalation path before giving up:

| Symptom | First Action | If That Fails | Last Resort | Lesson |
|---------|-------------|---------------|-------------|--------|
| Tool/command not found | Check installation: `which [tool]` or `[tool] --version`. Install via package manager (`brew install`, `npm install -g`, `pip install`) | Check PATH: `echo $PATH`. Verify the tool binary is in a PATH directory. Symlink or update PATH if installed but unreachable | Use a functionally equivalent alternative tool. If `rg` is unavailable, use `grep -r`. If `gh` is unavailable, use `git` directly or the GitHub API via `curl` | A missing tool costs more time than installing it right — set up your environment once, document it forever |
| Permission denied | Check ownership: `ls -la [path]`. Fix with `chmod` or `sudo` if appropriate. For API errors (401/403), verify credentials haven't expired: `echo $TOKEN` or check `~/.netrc` | Refresh credentials: re-authenticate with the service. For file permissions, check if the file is locked by another process: `lsof [path]` | Request elevated permissions or use a different authentication method (token vs password, SSH key vs HTTPS) | Permission errors follow a chain — follow it systematically from ownership to credentials before escalating |
| Command hangs or times out | Kill the process: `Ctrl+C`. Re-run with a timeout: `timeout 30 [command]` or `gtimeout` on macOS. Check system resources: `top`, `df -h`, `netstat -an` | Add verbose/debug flags: `--verbose`, `--debug`, `-v`. Check logs: `tail -f [logfile]`. Reduce scope: process fewer files, query a smaller time range, limit concurrency | Split the work into smaller batches. Implement a retry loop with exponential backoff (1s, 2s, 4s, 8s). If the issue is network-related, add `--retry 3` or equivalent | Kill and retry is faster than waiting and wondering — impose timeouts on everything |
| Unexpected output or error message | Read the error message completely — the solution is often in the last 3 lines. Search the exact error: `grep -r "[error text]"` in the repo to find prior occurrences | Check GitHub issues for the tool: `gh issue list --repo owner/repo --search "[error keyword]"`. Check Stack Overflow | Simplify the approach. If the complex one-liner fails, break it into 3 sequential commands. If the specialized tool fails, use a more basic tool with more steps | The error message is the fastest debugging tool — read every line before you search |
| Data integrity concern (wrong output, silent failure) | Verify with a manual check: compare output against a known-correct baseline. Add assertions: `[command] | grep -q "[expected]" && echo "OK" || echo "FAIL"` | Run the operation on a smaller subset first. Compare checksums: `shasum`, `md5`. Check for silent truncation: `wc -l` before and after | Abort and flag for human review. Do not proceed past data integrity failures — the cost of propagating bad data exceeds the cost of delay | Bad data propagates faster than good data — verify early or pay exponentially later |

**Hard failure boundary:** If 3 different approaches all fail, STOP. Do not iterate infinitely. Log what was tried, capture the error output, and report the blocking issue with full context. Move to the next independent task rather than blocking all progress on one failure.

## When NOT to Use **(QUICK)**

**Do NOT use this skill when:**

1. **For SEO keyword research**.
2. **Social media management**.
3. **Paid advertising strategy**.
4. **Or developer documentation authoring**.

## Anti-Patterns **(STANDARD)**

| ❌ Anti-Pattern | ✅ Do This Instead |
|---|---|
| ❌ Filling the quarterly calendar from the keyword map, then discovering no writer has the hours to produce it | ✅ Attach `assigned_to` and `estimated_hours` to every entry and shrink the quarter to confirmed capacity — a calendar with no hours column is a wish list |
| ❌ Publishing almost entirely TOFU "what is X" posts and calling the resulting sessions a win | ✅ Hold the 40/40/20 TOFU/MOFU/BOFU balance and give every piece a `conversion_goal`; a #1 ranking with no next-step CTA is vanity traffic |
| ❌ Leaving dozens of zero-traffic pages published because "they did their job," while commissioning new posts on top of them | ✅ Run the keep/refresh/consolidate/delete audit first and 301 the bottom 20% — zombie pages dilute the site-level authority signal the new posts need |
| ❌ Repurposing a pillar post by pasting the same body into LinkedIn, the newsletter, and a Twitter thread | ✅ Adapt per platform — the thread takes the bite-sized claims, LinkedIn takes the author's opinion, video takes the visual demo — and diff the output for ≥40% structural change |
| ❌ Enforcing a tone-of-voice guide that claims "bold and irreverent" over copy any reader would call cautious | ✅ Audit 10 recent pieces against the guide first; if more than 2 deviate, correct the guidelines to match observed writing before enforcing them |
| ❌ Reporting content ROI as pageviews and sessions because pipeline attribution is hard to wire up | ✅ Instrument UTM + CRM from first touch, track assisted conversions, and report attributed pipeline against total program cost so content efficiency ratio is visible at budget review |
| ❌ Commissioning a brand-new post for a keyword where an existing page already sits at position #4–15 | ✅ Refresh the incumbent instead — update the data, add the missing section, republish with a new date; a #4–15 page is the cheapest ranking you will ever buy |
| ❌ Publishing AI first drafts directly to production to hold the publishing cadence | ✅ Treat the draft as a starting point only: human expert review for accuracy, unique insight, and brand voice before anything carries your logo |
| ❌ Planning six months of editorial calendar once, then publishing the original plan while the market narrative moves on | ✅ Re-run a monthly relevance review — is this topic still urgent for the ICP, has a competitor covered it better — and reserve 20% of capacity for reactive pieces that ship within 5 business days |

## Anti-Rationalization **(QUICK)**

| Rationalization | Why it is wrong | Required response |
|---|---|---|
| "The quarter is already committed — we'll deal with the stale pages when a sprint frees up." | Content debt compounds monthly, and every new post publishes into a diluted site-level quality signal. | Block net-new commissioning until the audit ships: tag pages keep/refresh/consolidate/delete, 301 the bottom 20%, and put the cleanup sprint on the calendar with an owner and a date. |
| "We committed to two posts a week, so the quota comes first." | A volume quota produces ~90 pieces a year under 500 views while starving the 2 pillar pieces that would have carried the pipeline. | Replace the volume quota with an impact quota — two high-effort, high-distribution pieces a month — and move the freed hours into the refresh queue. |
| "That post ranks #8 and still brings traffic, so it's fine as is." | Pages ranking #4–15 are closest to page one and decay 40–60% a year without updates. | Queue it for refresh now: update the stats, add the section competitors cover, republish with a new date, and track 30/60/90-day uplift. |
| "Traffic is up 40% this quarter, so the content program is working." | Sessions without funnel mapping cannot distinguish an asset from a well-ranked dead end. | Report traffic, conversion rate, and attributed pipeline per page together; flag high-traffic/low-conversion pages as optimization candidates before claiming success. |
| "The keyword is high-volume, so three writers covering it from three angles gives us three shots at ranking." | Competing pages split ranking signals at once, and the term goes to whoever consolidated. | Map keyword → URL before assigning work; when two pages already compete, merge into one pillar, 301 the weaker URL, and update the internal links. |
| "Brand voice is a marketing concern — the writers will converge on it naturally." | Writers given no guide produce three voices, and the audience notices the inconsistency before internal review does. | Publish the 3-attribute tone guide with do/don't examples, enforce it through the editorial checklist and Vale in CI, and audit new pieces against it weekly. |

## Cross-Skill Coordination
<!-- STANDARD: 3min -->

<!-- QUICK: 30s -- table of who to talk to when -->
Content strategy sits between marketing, product, SEO, and brand. Content produced in silos underperforms; coordination amplifies reach and relevance.

### Decision Gates & Artifacts

| Gate | Condition | Action |
|------|-----------|--------|
| Content ↔ SEO | Keyword strategy or topic cluster change | Loop in `seo-specialist`; share keyword targets and SERP intent analysis |
| Content ↔ Product | Feature launch or messaging pivot | Coordinate with `product-manager`; align content calendar with roadmap |
| Content ↔ DevRel | Developer-focused content or tutorial series | Involve `devrel-advocate`; co-author technical content with developer perspective |
| Content ↔ Marketing | Campaign launch or lead magnet creation | Sync with `marketing-manager`; align content funnel to demand gen goals |
| Content ↔ UX Writing | In-product copy or onboarding flow | Coordinate with `ux-writer`; maintain brand voice consistency across surfaces |

**Artifacts shared across skills:**
- Editorial calendar (shared with `marketing-manager`, `seo-specialist`, `devrel-advocate`)
- Content brief templates (shared with `seo-specialist`, `ux-writer`)
- Tone-of-voice guidelines (shared with `ux-writer`, `devrel-advocate`, `marketing-manager`)
- Content performance dashboards (shared with `growth-engineer`, `marketing-manager`, `seo-specialist`)

| Coordinate With | When | What to Share/Ask |
|-----------------|------|-------------------|
| **SEO Specialist** | Keyword research, content planning, audits | Keyword targets, SERP intent, content gap analysis, cannibalization risks |
| **Growth Engineer** | Content-led growth experiments, landing pages | Content as experiment variant, conversion copy for A/B tests |
| **UX Writer / Product** | In-product copy, onboarding flows, microcopy | Tone of voice alignment, terminology consistency, user-facing messaging |
| **Marketing/Demand Gen** | Campaign content, lead magnets, email sequences | Content calendar alignment, campaign briefs, distribution channel strategy |
| **Social Media Manager** | Content distribution, repurposing | Social-optimized excerpts, visual assets, engagement data for topic ideation |
| **Technical Writer** | Documentation, knowledge base, blog | Editorial standards for docs, content hierarchy, cross-linking strategy |
| **Data/Analytics** | Content performance, funnel metrics | Content attribution model, engagement metrics, conversion tracking by content piece |
| **Design/Brand** | Visual content, infographics, brand consistency | Brand guidelines, visual asset requirements, content format specifications |
| **Product Strategist** | Product launches, feature announcements | Product roadmap, feature positioning, customer-facing messaging |

### Communication Triggers — When to Proactively Notify

| Trigger | Notify | Why |
|---------|--------|-----|
| Editorial calendar shift >2 weeks | Marketing, Social Media, SEO Specialist | Distribution, promotion, and keyword targeting depend on timing |
| Content underperforming benchmark by >50% after 30 days | SEO Specialist, Growth Engineer, Data | May need SEO refresh, promotion boost, or format change |
| New topic cluster identified (strategy pivot) | SEO Specialist, Marketing, Product Strategist | Realignment of content investment; cross-team buy-in needed |
| Brand voice/tone guidelines updated | UX Writer, Technical Writer, Marketing | Consistency across all public-facing content surfaces |
| Competitor launches major content initiative | SEO Specialist, Product Strategist, Marketing | Competitive response needed; content differentiation strategy |
| Content audit reveals >20% of content is stale/outdated | SEO Specialist, Technical Writer | Refresh or deprecation decisions; 301 redirect planning |
| High-performing content generating leads but not tracked | Data/Analytics, Growth Engineer | Attribution gap; content ROI under-reported |

### Escalation Path

| Situation | Escalate To | Rationale |
|-----------|------------|-----------|
| Content strategy misaligned with product direction | **Product Strategist** + CEO Strategist | Strategic realignment; product-market messaging disconnect |
| >3 months of content investment with zero attributable pipeline | **Growth Engineer** + Marketing Lead | ROI crisis; strategy or distribution fundamentally broken |
| Brand reputation risk from published content | **Legal Advisor** + PR/Comms | Libel, trademark, or regulatory exposure |
| Resource request denied for critical content hire | **CEO Strategist** or CMO | Content under-investment affects all growth channels |
| Content team blocked by engineering (CMS, publishing, tooling) | **CTO Advisor** + Project Manager | Operational bottleneck; needs engineering prioritization |

### Route to Other Skills

- **`seo-specialist`** — When content needs keyword research, SERP analysis, topic cluster architecture, or SEO content briefs
- **`product-manager`** — When content strategy needs product roadmap alignment, feature positioning, or competitive messaging
- **`devrel-advocate`** — When creating developer tutorials, technical blog posts, or community-facing content
- **`marketing-manager`** — When aligning content calendar with campaigns, demand gen, or multi-channel distribution

| Upstream Skill | What You Receive | When to Involve |
|---|---|---|
| `product-strategist` | Target audience, growth model (PLG vs SLG), product positioning | Before designing growth experiments or content strategy |

## Proactive Triggers
<!-- STANDARD: 3min -->

| Trigger | Action | Why |
|---------|--------|-----|
| Content audit reveals > 30% of pages are stale or driving zero traffic | Run refresh/consolidate sprint before creating anything new; merge thin posts into comprehensive resources; 301 redirect | Content debt compounds — old thin pages drag down site authority signal; fix debt before adding more |
| High-performing pillar post loses > 20% traffic over 90 days | Flag for immediate refresh: update data, add new sections, improve internal links, check for competitor content that surpassed it | A declining pillar is a compounding loss — each month of decline costs more in lost organic traffic than fixing it costs |
| Competitor publishes definitive content that outranks yours for a core keyword | Analyze competitor piece for depth, freshness, format; plan 10x better version; prioritize over net-new content | Defending existing rankings is cheaper than earning new ones — react within 30 days or cede the position permanently |
| Keyword cannibalization detected — 2+ pages competing for same term, neither in top 3 | Merge cannibalized pages into one comprehensive resource; 301 redirect weaker pages; update internal links | Cannibalization splits your authority — one strong page beats three weak ones on the same keyword |
| Content calendar slip > 3 weeks — multiple deadlines missed | Audit root cause: writer capacity, review bottleneck, unclear briefs; reduce calendar to sustainable cadence; add buffer days | A calendar with constant slips is a wish list — cut volume before stakeholders stop trusting publish dates |
| Attribution gap identified — high-performing content generating leads not tracked in CRM | Implement UTM + CRM tracking; add content attribution to pipeline reporting; close the loop within one month | Content ROI is invisible without attribution — untracked leads are under-reported impact that costs budget justification |
| Content team blocked by CMS or publishing tooling for > 2 weeks | Escalate to engineering/product; request temporary workaround (e.g., publish to staging URL, use alternative CMS); quantify opportunity cost | Blocked publishing is an operational emergency, not a nice-to-have — each week of delay compounds missed traffic and lead generation |
| Brand voice inconsistency flagged in public by audience — "did someone else write this?" | Audit recent content for voice alignment; reinforce tone-of-voice guide with editorial team; add Vale linter to CI | Brand voice inconsistency erodes trust faster than grammatical errors — audience notices before internal review does |

## State Log
<!-- STANDARD: 3min -->

This skill maintains a **decision ledger** to prevent context drift and ensure recall across sessions. Every major architectural choice, constraint decision, and trade-off must be recorded so that subsequent agents (or future sessions) can recover context without replaying the entire conversation.
## What Good Looks Like
<!-- STANDARD: 3min -->

>

> See [references/what-good-looks-like.md](references/what-good-looks-like.md) for the full quality standard.

### Cross-skills Integration

```mermaid
graph LR
    A[product-manager] --> B[content-strategist]
    B --> C[devrel-advocate]
    D[seo-specialist] --> B
    B --> E[technical-writer]

```

Run skills in the order shown:

```bash
# Chain A: product-manager → content-strategist → devrel-advocate
# Chain B: seo-specialist → content-strategist → technical-writer

```

## Deliberate Practice
<!-- STANDARD: 3min -->

```mermaid
graph LR
    A[Formulate<br/>thesis] --> B[Test in<br/>market] --> C[Study<br/>outcome] --> D[Refine<br/>mental model] --> A

```

| Level | Practice | Frequency |
|-------|----------|-----------|
| **Novice** | Write a strategy memo for a past business event; compare your reasoning to what actually happened | Monthly |
| **Competent** | Write 3 strategies for the same goal with different constraints; debate which wins | Quarterly |
| **Expert** | Reverse-engineer a competitor's strategy from public information; validate against their next move | Quarterly |
| **Master** | Board-level strategy for a company in a different industry; present to a peer CEO for feedback | Semi-annually |

**The One Highest-Leverage Activity:** Write a pre-mortem for your current strategy: It is 2 years from now. Our strategy failed. Why?

## Anti-Hallucination
<!-- STANDARD: 3min -->

| Rationalization | Reality |
|---|---|
| "Content marketing doesn't need strategy — just publish consistently" | Content without distribution is a $30K-$100K black hole — 90% of blog posts get zero organic traffic because creation without promotion is just an expensive journaling habit. |
| "AI can write our blog posts — faster and cheaper" | AI content without human expert review triggers helpful content penalties — $50K-$200K in domain-level traffic loss when Google detects thin, un-reviewed content under your logo. |
| "We'll write for everyone — broad content reaches more people" | Generic content competes with Wikipedia and AWS for zero pipeline — targeted ICP content generates 3-10x more qualified leads at 1/3 the production cost. |
| "Old posts are fine — they did their job" | Content decays 40-60% per year without updates — $20K-$50K/year in preventable traffic attrition from a midsize content library that competitors are actively refreshing past. |
| "Multiple pages for the same keyword is more content — that's good" | Cannibalization suppresses your single best chance at ranking — $50K-$150K/year in lost organic revenue from the keyword you should own with one authoritative pillar page. |

## Gotchas
<!-- STANDARD: 3min -->

- **Content without distribution is a $30K-$100K black hole.** 90% of blog posts get zero organic traffic — not because the content is bad, but because there's no distribution plan. A $100K content budget producing 50 articles with no promotion strategy yields $0 pipeline. The same budget producing 15 articles each with a dedicated distribution plan (SEO, social, email, syndication, paid amplification) yields 3-10x ROI. **Total cost: $30K-$100K/year in content that no one sees.** For every piece of content, allocate 30-50% of the budget to distribution — content creation without distribution is just an expensive journaling habit.
- **Writing for "everyone" delivers content for no one.** Generic content targeting broad audiences ("What is cloud computing?") competes with Wikipedia and AWS and generates $0 in pipeline. Content that targets a specific ICP with a specific pain point generates 3-10x more qualified leads at 1/3 the production cost. **Total cost: $0 return on generic content vs. 3-10x ROI on targeted content — opportunity cost of $50K-$150K/year.** Define your ICP before content planning: "What specific problem does this piece solve for what specific role?" If the answer fits in "everyone," kill the piece.
- **Content that's never refreshed decays at 40-60% per year.** A blog post that generates $10K/month in pipeline-attributed traffic in Year 1 will drop to $4K-$6K/month in Year 2 without updates — not because it's "bad," but because competitors publish fresher content and Google favors recency. A catalog of 100 high-performing articles each losing $5K/year in traffic value = $50K-$200K/year in preventable attrition. **Total cost: $20K-$50K/year in lost traffic value for a midsize content library.** Audit content quarterly: refresh top-20%-by-traffic pieces annually (update data, examples, and publish dates), redirect bottom-20% to newer equivalents.
- **AI-generated content without human review risks Google penalties and brand destruction.** Publishing 50 AI-written articles without expert review might rank for 3-6 months — then a helpful content update tanks the entire domain. Recovery from a thin-content penalty costs $50K-$200K in lost traffic, plus permanent brand trust erosion when readers find factually incorrect or generic content under your logo. **Total cost: $50K-$200K in penalties and brand damage.** AI drafts are a starting point, not a publish button — every piece needs human expert review for accuracy, unique insight, and brand voice before it goes live.
- **Content cannibalization from publishing multiple pages targeting the same keyword.** Five blog posts all targeting "Kubernetes monitoring tools" with slight variations split Google's ranking signals across all five pages — none of them rank in the top 10. A single consolidated pillar page with the same total word count and backlink equity would rank at position #3 and capture 15-25% of search traffic. The cannibalized content not only wastes the production cost of the four extra articles ($8K-$20K) but actively suppresses your best chance at ranking for a high-value term, costing organic traffic revenue indefinitely. **Total cost: $10K-$30K in wasted content production plus $50K-$150K/year in lost organic traffic revenue from the keyword you should own.** Map every content piece to a primary keyword before production, maintain a keyword-to-URL mapping document, and consolidate or canonicalize competing pages — a single authoritative page always outperforms multiple weaker pages targeting the same term.
- **Content calendar that's a list of topics** without audience, format, distribution, or goal — "Write about Kubernetes security" — for WHO (beginners or SREs)? As WHAT (blog post or whitepaper)? Distributed WHERE (SEO or paid social)? With what GOAL (brand awareness or lead gen)? A topic without these 4 dimensions is a wish, not a strategy. **Total cost: $50K-$150K/year in content production that generates no measurable pipeline — 12 months of publishing "stuff" instead of assets that convert. Fix: require all 4 dimensions (audience, format, distribution, goal) on the calendar entry before any resource is allocated.**
- **"Blog twice a week" as a strategy** — you publish 104 articles per year. 90 of them get < 500 views. 10 get 5,000+. 2 get 50,000+. The content strategy that produces the 2 hits matters; the strategy that produces the 90 misses is a waste of budget. Quality × distribution > quantity. Publish fewer, better, promoted pieces. **Total cost: $50K-$100K/year in low-performing content production ($500-$1K/article × 90 misses) plus the opportunity cost of NOT producing the 2-3 pillar pieces that would have generated $100K-$300K in pipeline. Fix: replace a volume quota with an impact quota — 2 high-effort, high-distribution pieces per month outperform 8 rushed posts.**
- **SEO content that ranks #1 for a keyword and drives zero pipeline** — "What is a database?" — 50K visits/month, 0 conversions. The content was built for traffic, not for the buyer journey. For every piece of content, define: what stage of the funnel it targets and what the NEXT step is (subscribe, download, demo, buy). **Total cost: $30K-$80K/year in content creation and SEO investment that produces vanity traffic with no revenue impact — the #1 ranking is costing you money (writer fees, editor time, promotion budget) while generating $0 in attributable pipeline. Fix: before writing, define the conversion path — every piece of content must have a clear CTA to the next funnel stage and a measurable conversion event.**
- **Content audit that flags "outdated" but doesn't have a process for what happens next** — 200 articles are "outdated." No one has time to update 200 articles. Result: audit report sits in Google Docs, content continues to age. Audit must include a PRIORITIZATION framework: update high-traffic declining, redirect low-traffic outdated, leave medium-traffic stable. **Total cost: $20K-$50K/year in declining organic traffic from content that continues to decay while the audit gathers dust — plus $10K-$20K in wasted audit effort (internal hours or consultant fees). Fix: every audit deliverable includes a triage spreadsheet with owner assignments and deadlines: refresh (top 20% by traffic, within 30 days), redirect (bottom 30%, within 60 days), maintain (middle 50%, re-audit in 6 months).**
- **Not tracking content attribution in CRM beyond last-touch** — a prospect reads 3 blog posts (awareness), attends a webinar (consideration), downloads a whitepaper (evaluation), then fills out a "Contact Sales" form (decision). CRM records source as "Direct" or "Paid Search" because that's the last click. Content marketing gets zero attribution for the $50K pipeline opportunity it influenced across 3 touchpoints. Next quarter, the CMO cuts content budget by 30% because "content doesn't drive pipeline." In reality, content influenced 40% of pipeline but received attribution for 5%. **Total cost: $100K-$300K/year in content budget cuts based on broken attribution — and the content that was actually driving the pipeline gets eliminated, tanking future pipeline by 15-25%.** Fix: implement multi-touch attribution (linear, time-decay, or W-shaped) in your CRM. UTM parameters on every content asset. Self-reported attribution on demo request forms: "How did you first hear about us?" Track "assisted conversions" alongside "last-click conversions." Present a content-attributed pipeline dashboard at every budget review.
- **Hiring freelancers or agencies without a creative brief or style guide** — you hire 4 freelancers to produce 10 articles each ($500/article = $20K). No style guide, no ICP definition, no keyword targeting, no brand voice document. Results: 25% of articles target the wrong audience (too technical for executives, too high-level for practitioners), 15% require complete rewrites, and the remaining 60% have tonal inconsistency — switching between casual-blog and whitepaper-formal within the same piece. $20K spent, $12K of it on content that can't be published without substantial rework. **Total cost: $15K-$60K/year in wasted content production spend plus brand inconsistency that confuses the market — readers who see 3 articles with 3 different voices assume you don't know who you are.** Fix: every content assignment includes a 1-page brief: target persona, stage of buyer journey, primary keyword, 3 key points to cover, brand voice examples, and a reference article that represents the desired quality and tone. Style guide includes: tone, grammar conventions, formatting rules, and prohibited language. First assignment is a paid test piece.
- **Editorial calendar planned 6 months ahead and never revisited** — Q1 content was planned in October. By February: a competitor launched a category-defining product that resets the narrative, new industry regulation obsoletes 2 of your planned pieces, and a market event shifts buyer priorities. Yet the content team keeps publishing the original plan because "it's on the calendar." Two articles ship addressing problems the industry solved 3 months ago. Meanwhile, your competitor owns the new narrative with fresh, relevant content published within 2 weeks of their launch. **Total cost: $20K-$50K in content that ships irrelevant to the current market plus $50K-$200K in missed opportunity to lead the new narrative — your competitor captures the search volume and mindshare that should have been yours.** Fix: quarterly editorial planning with monthly "relevance reviews." Each review asks: is this topic still urgent for our ICP? Has a competitor covered it better? Is there a new industry development that makes a planned piece more or less relevant? Reserve 20% of content capacity for "reactive" pieces — quick-turnaround content responding to market events within 5 business days.

## Best Practices

1. **Do content audits before creating anything new** — Content debt above 20% of inventory drags down your site's overall quality signal with search engines. A 200-page site with 40+ zombie pages (zero traffic for 6+ months) loses $15,000-$50,000/year in organic traffic dilution. Audit quarterly: score every page on traffic, conversion rate, and freshness; merge, refresh, or deprecate the bottom 20% before adding new content.
2. **Prefer topic clusters over isolated blog posts** — A single pillar page with 8-12 cluster pieces builds domain authority 3x faster than publishing 12 disconnected posts on different topics. Google's algorithm rewards topical depth. Isolated posts compete against each other in search; clusters reinforce each other through internal linking, boosting the pillar page to page-1 rankings in 4-6 months instead of 12-18.
3. **Always map every content piece to a conversion goal and funnel stage** — Content without a measurable outcome is editorial noise. Every piece must have `journey_stage` (TOFU/MOFU/BOFU), `conversion_goal` (newsletter signup, demo request, trial start), and a next-step CTA. A content plan with >30% of pieces missing conversion goals means you're paying writers to produce content that doesn't drive business — audit and tag before publishing.
4. **Never enforce aspirational tone-of-voice guidelines that contradict actual writing** — If brand values say "bold and irreverent" but every published piece reads like a cautious whitepaper, enforcing those guidelines will produce inauthentic content that damages credibility. Audit 10 recent pieces against the tone guide; if >50% deviate, update the guidelines to match reality before enforcing them. Aspirational guidelines the team can't follow cost $20,000-$40,000 in wasted revision cycles.
5. **Measure content efficiency ratio** — For every $1 spent on content (writer, editor, distribution), track pipeline revenue influenced. Target: CER > 3.0x within 12 months for B2B SaaS content programs. Track via: (attributed pipeline $ / total content program cost). Below 1.5x at month 12: audit topic selection, distribution channels, and conversion path — something in the funnel is broken.

## Production Checklist

Before deploying or delivering work from this skill, verify:

| # | Check | Verify |
|---|-------|--------|
| ☐ | Every content piece in the editorial calendar has `assigned_to`, `estimated_hours`, `journey_stage`, and `conversion_goal` populated | Open editorial calendar; verify no empty cells in these four columns across all scheduled pieces |
| ☐ | Content inventory audit completed within the last quarter — every page scored on traffic (>100/mo threshold), conversion rate (>1%), and freshness (<6 months) | `grep -c "traffic\|conversion\|freshness" content-inventory.csv` — all three metrics present; count of pages with zero scores < 20% of total inventory |
| ☐ | Topic cluster architecture has pillar pages for each core domain with ≥ 8 cluster pieces linked bidirectionally | Verify pillar-to-cluster link count: `grep -c "pillar_page" cluster-map.*` — each pillar must have ≥ 8 cluster pages; broken internal links = 0 |
| ☐ | Patient-facing or consumer content scored at 6th-grade reading level or below via readability tool | Run Flesch-Kincaid on each patient/consumer piece; any score > grade 8 must be rewritten with simplified version before publish |
| ☐ | Content performance dashboard tracking: traffic per piece, conversion rate, pipeline influenced, and content efficiency ratio (CER) | Verify dashboard loads with data from last 30 days; CER calculation: (attributed pipeline $ / content program cost $) visible |
| ☐ | No content piece published without a next-step CTA mapped to its funnel stage | Spot-check 5 recently published pieces; each must have a visible CTA — newsletter signup (TOFU), case study download (MOFU), demo request (BOFU) |
| ☐ | Tone-of-voice guidelines aligned with actual published content — ≤ 2 deviations from guide in last 10 pieces | Audit 10 recent pieces against tone guide; count deviations; if > 2, update guide to match reality or retrain writers before enforcing |
| ☐ | Rollback plan is documented and tested | Verify: editorial calendar has buffer week after each major campaign; content performance alerts trigger at 50% below forecast; redirect map exists for deprecated content |

## Verification
<!-- STANDARD: 3min -->

- [ ] Content audit: completed within last quarter — all content scored on traffic, conversion, and freshness
- [ ] Editorial calendar: next 4 weeks planned — each piece has audience, format, distribution, and goal
- [ ] Content performance: traffic and conversions tracked per piece — top 10% and bottom 20% identified
- [ ] Funnel mapping: every content piece tagged with funnel stage and next-step CTA
- [ ] Content debt: outdated high-traffic content has update plan — outdated low-traffic content redirected

## Verification Guardrails
<!-- STANDARD: 3min -->

Before delivering work, verify: self-check against What Good Looks Like, no broken references, continuity with State Log, no fabricated APIs/versions/capabilities, Error Recovery paths exercised, cross-skill dependencies satisfied. If any fail, revise before delivering.

## References
<!-- STANDARD: 3min -->

Detailed reference material loaded on demand:

- **Anti-Patterns**: See [anti-patterns.md](references/anti-patterns.md)
- **Best Practices**: See [best-practices.md](references/best-practices.md)
- **Calibration — How to Know Your Level**: See [calibration.md](references/calibration.md)
- **Production Checklist**: See [checklist.md](references/checklist.md)
- **Cost-Effective Decision Table**: See [cost-decisions.md](references/cost-decisions.md)
- **Error Decoder**: See [error-decoder.md](references/error-decoder.md)
- **Footguns**: See [footguns.md](references/footguns.md)
- **MVP vs Growth vs Scale**: See [mvp-growth-scale.md](references/mvp-growth-scale.md)
- **Scalability Decision Tree**: See [scalability-tree.md](references/scalability-tree.md)
- **Sub-Skills**: See [sub-skills.md](references/sub-skills.md)
- **Token-Efficient Workflow**: See [token-workflow.md](references/token-workflow.md)
- **When NOT to Use This Skill (Overkill)**: See [when-not-to-use.md](references/when-not-to-use.md)
