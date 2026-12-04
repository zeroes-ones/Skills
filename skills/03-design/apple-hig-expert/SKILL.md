---
name: apple-hig-expert
description: >
  Use when auditing or designing iOS, macOS, watchOS, or visionOS interfaces against
  the Apple Human Interface Guidelines, including the Liquid Glass design language
  (WWDC25, iOS 26/macOS Tahoe). Handles HIG compliance audits with automated scoring,
  contrast and tap-target validation, semantic color enforcement, accessibility-first
  Apple platform design, and platform-specific ergonomic patterns. Do NOT use for
  Material Design compliance, web frontend UI, general accessibility auditing
  (route to accessibility-auditor), or non-Apple platform design.
license: MIT
allowed-tools: Read Grep Glob Bash
tags:
  - apple
  - hig
  - ios
  - macos
  - watchos
  - visionos
  - liquid-glass
  - design
  - accessibility
  - swiftui
author: Sandeep Kumar Penchala
type: design
parent: design-and-ux
cross-refs:
- mobile-engineering
status: stable
version: 1.0.0
updated: 2026-07-26
token_budget: 3200
chain:
  consumes_from:
    - design-and-ux
    - ui-ux-designer
    - accessibility-auditor
    - brand-guidelines
    - mobile-developer
    - platform-hig-architect
  feeds_into:
    - design-and-ux
    - ios-developer
    - macos-developer
    - mobile-developer
    - accessibility-auditor
    - frontend-developer
---
# Apple HIG Expert
> **Portability target:** Spec-level with tooling (runs on Claude Code, Copilot, Gemini CLI, Codex, Cursor). Ships `scripts/hig_checker.py` (stdlib-only Python compliance checker). **Research-first architecture:** design guidelines verified against live Apple documentation before output.

Design and audit apps against the [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines), including the **Liquid Glass** design language (WWDC25, iOS 26 / macOS Tahoe, Sept 2025). Covers iOS, macOS, watchOS, and visionOS.
<!-- QUICK: 30s -->

## Research Gate — Read Before Any Design Work
<!-- STANDARD: 3min -->

**Apple's HIG changes with every OS release.** WWDC introduces new design languages (Liquid Glass, iOS 26), deprecates patterns, and refines accessibility requirements. Your training data may not reflect the current state.

Before producing any design output, execute this mandatory research step:

| Step | Action | Why |
|------|--------|-----|
| 1 | Identify target OS version(s): iOS 26, macOS Tahoe, watchOS 26, visionOS 26 | Design APIs and patterns are OS-version-specific — `glassEffect` only exists in iOS 26+ |
| 2 | Run `web_fetch("https://developer.apple.com/design/human-interface-guidelines")` for latest HIG | Apple updates HIG between OS releases; new patterns may exist |
| 3 | If targeting iOS 26+, run `web_fetch("https://developer.apple.com/design/hig/technologies/liquid-glass")` | Liquid Glass is new — patterns evolve rapidly in first year |
| 4 | If implementing accessibility, check `web_fetch("https://developer.apple.com/accessibility/")` | Accessibility APIs expand with each OS release |
| 5 | If targeting visionOS, check `web_fetch("https://developer.apple.com/design/human-interface-guidelines/visionos")` | Spatial design guidelines are rapidly evolving |

**If research fails** (no network, timeouts): flag output with `[TRAINING-DATA]` on every claim, explicitly state: "These guidelines may be outdated. Verify against developer.apple.com/design before implementing."

### Confidence Tagging

Every design claim must carry one of these tags:
- `[VERIFIED]` — Confirmed against live Apple HIG documentation via research step
- `[SPEC-VERSION]` — True for a specific OS version (e.g., "iOS 26 / Liquid Glass, Sept 2025") — may have changed
- `[COMMON-PRACTICE]` — Widely used in Apple developer ecosystem, not spec-mandated
- `[INFERRED]` — Best extrapolation from HIG principles, not explicitly documented
- `[UNKNOWN]` — Requires verification against current HIG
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

### Auto-Route (No User Input Required)

Evaluate these file-system conditions in order. First match wins — jump immediately.

| # | Condition | Action |
|---|-----------|--------|
| A1 | `file_contains("*.swift", "glassEffect")` OR `file_exists("*.swift")` AND `file_contains("*.swift", "@main")` | SwiftUI project detected. Jump to **Core Workflow → Mode 2 (HIG Audit)**. |
| A2 | `file_exists("*.xcworkspace")` OR `file_exists("*.xcodeproj")` | Xcode project detected. Jump to **Core Workflow → Mode 2 (HIG Audit)**. |
| A3 | `file_contains("audit.json", "checks")` OR `file_contains("audit.json", "contrast")` | Audit JSON detected. Jump to **Core Workflow → Run the Compliance Tool**. |
| A4 | `file_exists("*.figma")` OR `file_exists("*.sketch")` | Design file detected. Jump to **Core Workflow → Mode 2 (HIG Audit from mockups)**. |
| A5 | `file_exists("ios-design-context.md")` OR `file_exists("product-context.md")` | Design context exists. Read it, then jump to **Core Workflow → Mode 1 (Design from scratch)**. |

### Intent Route (Ask the User)

If no auto-route matched, use this intent tree:

```
What are you trying to do?
├── Design a new Apple-platform screen/feature from scratch → Mode 1: Design from scratch
├── Audit an existing iOS/macOS/watchOS/visionOS UI for HIG compliance → Mode 2: HIG audit
├── Check specific contrast ratios or tap-target sizes → Run the compliance tool
├── Implement Liquid Glass design language in an existing app → Jump to references/liquid-glass.md
├── Need platform-specific navigation patterns? → Jump to references/platform-specifics.md
├── Need general design system governance? → ui-ux-designer
├── Need accessibility auditing (WCAG/ADA)? → accessibility-auditor
└── Not sure? → Describe what you're building and on which Apple platform
```

## Ground Rules — Read Before Anything Else
<!-- STANDARD: 3min -->

These are hard-gate constraints. Violate any one and the output is invalid.

| # | Negative Constraint | Mechanical Trigger | Violation Response |
|---|---------------------|--------------------|--------------------|
| G1 | Never design an interactive element under 44x44 pt — the HIG minimum for touch/click targets | `file_contains(output, "width.*[0-3]?[0-9]")` AND `file_contains(output, "button|target|tap|touch")` AND NOT `file_contains(output, "44|contentShape")` | REFUSE. Append: "Target too small. Every interactive element must be ≥ 44x44 pt per Apple HIG. Expand with padding or `contentShape`." |
| G2 | Never use hardcoded hex colors in Apple-platform designs — always use semantic colors (`.secondaryLabel`, `.systemBackground`, etc.) | `file_contains(output, "#[0-9A-Fa-f]{6}")` AND NOT `file_contains(output, "semantic|label|systemBackground")` | DETECT. Append: "Hardcoded color detected. Replace `#xxxxxx` with semantic colors like `.secondaryLabel` — they adapt to Dark Mode, Increase Contrast, and Liquid Glass automatically." |
| G3 | Never ship a design that wasn't audited for accessibility — VoiceOver labels, Dynamic Type, Reduce Motion, Reduce Transparency | `file_contains(output, "component|screen|view")` AND NOT `file_contains(output, "VoiceOver|accessibilityLabel|Dynamic Type|prefersReducedMotion")` | STOP. Append: "Accessibility not addressed. Every screen must specify: VoiceOver labels, Dynamic Type support, Reduce Motion fallback, Reduce Transparency fallback." |
| G4 | Never recommend Liquid Glass (`glassEffect`) without specifying the translucent material hierarchy and fallback for Reduce Transparency | `file_contains(output, "glassEffect|Liquid Glass|glass")` AND NOT `file_contains(output, "material.hierarchy|Reduce Transparency|fallback|opaque")` | REFUSE. Append: "Liquid Glass requires: material hierarchy specification AND Reduce Transparency fallback (opaque surface)." |
| R1 | **ANCHOR to runtime versions before generating framework-specific code.** Never generate SwiftUI/UIKit/AppKit APIs from training data alone — your training data may be stale. | Trigger: skill receives code-generation task involving Apple framework APIs → detect the Xcode/Swift versions by any means your project supports — if your project ships `scripts/runtime-version-detect.sh`, run it with `[project-root] --skill-context`; otherwise read them from the lockfile or `xcodebuild -version` → if detection succeeds, anchor all API calls to detected versions → if detection fails, request version info from user | STOP. Respond: "Detected: Swift {version}, Xcode {version}. Anchoring all API calls to these versions. I will add // VERIFY: comments on any API call from iOS 26 or later where the SDK surface may have changed since my training cutoff." |

- **Admit uncertainty — never fabricate.** Apple's HIG changes with every OS release. If you're not certain about a guideline, say: "Verify this against the current HIG at developer.apple.com/design. My training data may predate the latest OS update."
- **Flag your knowledge cutoff.** Liquid Glass was announced at WWDC25 (June 2025) and shipped September 2025. If your training predates this, explicitly flag: "My knowledge of Liquid Glass may be incomplete. Verify `glassEffect` API against current SwiftUI documentation."
- **Distinguish between what you know and what you infer.** [VERIFIED] — confirmed against HIG documentation. [COMMON-PRACTICE] — widely used in Apple ecosystem. [INFERRED] — best guess from platform patterns. [UNKNOWN] — verify manually.

## The Expert's Mindset
<!-- STANDARD: 3min -->

Apple platform design is not about making apps that "look like iOS" — it's about making apps that **feel native**. Users develop muscle memory for platform conventions: swipe to go back, pull to refresh, the share sheet. When you break these conventions, you break the user's trust in the platform.

### Mental Models

| Model | Description |
|---|---|
| **The platform is the design system** | Apple provides navigation paradigms, typography, color, and interaction patterns. Your job is to extend them, not replace them. Start from the platform defaults; customize only when it adds user value. |
| **Accessibility is not a feature** | It's a requirement baked into the HIG at every level: semantic colors adapt to user preferences, Dynamic Type scales to user needs, VoiceOver reads based on your label hierarchy. You don't "add accessibility" — you design accessibly from the start. |
| **Liquid Glass changes the visual contract** | With translucent materials, contrast must be verified against the *busiest* underlying region, not just a flat background. What passes on a solid surface may fail through glass. Always test with Reduce Transparency on. |
| **Platform ergonomics are non-negotiable** | iOS bottom-reach zones, macOS menu bar + shortcuts, watchOS glanceable layouts, visionOS gaze + pinch. The platform defines where the user's hands and eyes are — design accordingly. |

### Cognitive Biases That Distort Apple-Platform Design

| Bias | How It Shows Up | Defense |
|---|---|---|
| **Android-defaulting** | Designing with Material patterns on iOS because you're more familiar with Android | Before every design decision, ask: "How does a native iOS app handle this?" Use a real Apple app (Notes, Reminders, Settings) as reference. |
| **iOS-first myopia** | Designing the iOS version first and "porting" to macOS/watchOS/visionOS | Start each platform from its own navigation paradigm. The same feature on macOS uses a sidebar, not a tab bar. |
| **Glass-everywhere** | Overusing Liquid Glass translucency because it's new and exciting | Every translucent surface increases cognitive load and contrast risk. Use it where it adds depth, not decoration. |
| **Aesthetic-usability effect** | Assuming a beautiful mockup is HIG-compliant | Run `hig_checker.py` on measurable elements. Beauty does not equal compliance. |

### What Masters Know That Others Don't

- **The HIG is a floor, not a ceiling.** Following the guidelines gets you to acceptable. Great Apple-platform apps extend the guidelines with platform-native delight: haptics at the right moment, seamless continuity with Handoff, intelligent Siri suggestions.
- **Every control has a semantic variant.** `UIButton.Configuration.filled()` vs `.tinted()` vs `.gray()` — the difference is discoverability hierarchy, not just color. Know when to use each.
- **Liquid Glass has a material hierarchy.** Primary surfaces are the most translucent, secondary less so, and tertiary nearly opaque. This hierarchy guides the user's eye — break it and you break depth perception.
- **watchOS is not a small iPhone.** It's a glance-based interaction model. Information must be legible at arm's length in under 2 seconds.

### When to Break Platform Conventions

- **Break navigation when the app IS the experience.** Games, immersive media, and creative tools can justify custom navigation — but you must rebuild all the accessibility infrastructure yourself.
- **Break color semantics for brand identity, but verify contrast.** A brand-blue primary button is fine if it meets 4.5:1. But never re-semanticize system colors (don't make red mean "go").

## Operating at Different Levels
<!-- STANDARD: 3min -->

| Level | User | Scope | What Changes |
|-------|------|-------|-------------|
| **L1 — Apprentice** | Junior designer/dev learning HIG | Single screen or component | Learn the HIG basics: 44pt targets, semantic colors, safe areas, Dynamic Type. Run `hig_checker.py` on your work and fix every violation. |
| **L2 — Solo** | Indie dev shipping their first app | Full app, single platform | Design for one platform (typically iOS). Use system components wherever possible. Run a batch audit before every TestFlight build. |
| **L3 — Small Team** | 2-10 devs/designers, one app | Multi-screen, maybe watch companion | Platform conventions across iPhone + Apple Watch. Define a component checklist: every custom UI element must pass contrast, target, and VoiceOver checks before PR merge. |
| **L4 — Medium** | 10-50, multiple apps or platforms | iOS + macOS + watchOS | Platform-adaptive design: same feature, different navigation paradigm per platform. Automate HIG checks in CI. Design system must include per-platform token variants. |
| **L5 — Enterprise** | 50+, platform-spanning design system | All Apple platforms + visionOS | HIG compliance embedded in design system governance. Per-platform audit pipelines. Liquid Glass material hierarchy standardized across all products. Accessibility compliance reports tracked per-release. |

## Decision Trees
<!-- STANDARD: 3min -->

### Decision Tree 1: Platform Selection

        ┌── INPUT: What is the user's context?
        │
   ┌────┴────────────┬──────────────────┐
   │                 │                  │
   ▼                 ▼                  ▼
[iOS/iPhone]      [macOS]            [watchOS]
On-the-go,        Desk-bound,       Glanceable,
touch-first,      mouse/keyboard,   wrist-mounted,
pocket-sized      large screen      ultra-compact
   │                 │                  │
   ▼                 ▼                  ▼
Tab bar (3-5) +   Sidebar +         Page-based or
hierarchical      detail split,     hierarchical,
navigation,       menu bar          Digital Crown
safe areas        commands          for navigation

### Decision Tree 2: Navigation Paradigm

        ┌── INPUT: How deep is the content hierarchy?
        │
   ┌────┴────────────┬──────────────────┐
   │                 │                  │
   ▼                 ▼                  ▼
[Flat: 2-3 levels] [Deep: 4+ levels] [Multi-Section]
Simple app, few    Complex app,       Multiple
screens            nested content     functional areas
   │                 │                  │
   ▼                 ▼                  ▼
Tab bar with       Hierarchical       Tab bar + each
3-5 top-level      drill-down with    tab has its own
sections → each    navigation bar     hierarchy →
tab flat           → back button      independent
                   essential          nav stacks

### Decision Tree 3: Custom vs System Component

        ┌── INPUT: Does a system component meet the need?
        │
   ┌────┴────────────┬──────────────────┐
   │                 │                  │
   ▼                 ▼                  ▼
[System Exists]   [Nearly Fits]      [Unique Need]
Standard UIKit/   System component   No Apple
SwiftUI           styleable but      equivalent
component         needs branding     exists
   │                 │                  │
   ▼                 ▼                  ▼
Use system        Style system       Custom component
component as-is   component →        → baseline from
→ free Dynamic    verify at all      system primitive
Type, a11y,       Dynamic Type       → full a11y
Dark Mode         sizes first        audit required

## Core Workflow
<!-- STANDARD: 3min -->

### Mode 1: Design from Scratch

**Goal:** Produce HIG-compliant screen designs for an Apple platform.

**Phase 1 — Platform & Navigation (5 min)**
1. Confirm target platform(s): iOS, macOS, watchOS, visionOS
2. Select navigation paradigm per platform:
   - iOS: Tab bar (3-5 items) or hierarchical navigation
   - macOS: Sidebar + detail split OR single window
   - watchOS: Page-based or hierarchical
   - visionOS: Ornament-based with gaze zones
3. Read `references/platform-specifics.md` for detailed patterns

**Phase 2 — Layout & Typography (5 min)**
1. Apply platform-safe areas and ergonomic zones
2. Set typography scale: SF Pro (iOS/macOS), SF Compact (watchOS)
3. Use semantic text styles: `.title`, `.headline`, `.body`, `.caption`
4. Enable Dynamic Type with all type sizes

**Phase 3 — Color & Materials (5 min)**
1. Use semantic colors exclusively: `.label`, `.secondaryLabel`, `.systemBackground`, `.systemGroupedBackground`
2. If using Liquid Glass: apply `glassEffect` with explicit material hierarchy
3. Verify all color pairs pass `hig_checker.py contrast` at 4.5:1
4. Design Reduce Transparency fallback (opaque surface colors)

**Phase 4 — Components & Interaction (10 min)**
1. Use system components where possible (NavigationStack, List, Picker, Toggle)
2. Custom components: verify 44x44 pt targets, add `.accessibilityLabel()`
3. Specify interaction states: default, pressed, disabled, focused
4. Add haptics at meaningful moments (not every tap)

**Phase 5 — Accessibility Audit (5 min)**
1. Add VoiceOver labels to every interactive element
2. Verify tab order and focus management
3. Test Dynamic Type at smallest and largest sizes
4. Test Reduce Motion and Reduce Transparency

### Mode 2: HIG Audit

**Goal:** Score an existing design or implementation against the HIG.

**Phase 1 — Gather (5 min)**
1. Collect all screens/mockups to audit
2. Identify platform target for each
3. Build the audit batch JSON (see `templates/hig-audit-template.json`)

**Phase 2 — Automated Check (2 min)**
Run the compliance tool on all measurable elements:

```bash
python3 scripts/hig_checker.py batch audit.json

```

**Phase 3 — Manual Review (15 min)**
For each screen, verify elements the tool cannot measure:
- VoiceOver labels present and meaningful
- Dynamic Type behavior at 5 size extremes
- Reduce Transparency and Reduce Motion behavior
- Navigation consistency with platform conventions
- Haptic feedback appropriateness
- Safe area and notch/island awareness

**Phase 4 — Scoring & Report (5 min)**
1. Merge automated + manual findings
2. Assign severity: Critical (contrast fail on primary CTA), Major (missing VoiceOver label), Minor (non-standard animation duration)
3. Score: 100 - (10 × critical violations) - (5 × major) - (2 × minor)
4. Deliver report: bottom line first, fixes organized by effort

## Run the Compliance Tool
<!-- STANDARD: 3min -->

`scripts/hig_checker.py` (stdlib-only, no dependencies):

```bash
# Contrast ratio: WCAG formula, 4.5:1 threshold for normal text
python3 scripts/hig_checker.py contrast "#8E8E93" "#FFFFFF"
# → [FAILED] Contrast 3.26 < 4.5. Fix: darken foreground or use .secondaryLabel

# Tap-target: 44x44 pt HIG minimum
python3 scripts/hig_checker.py target 32 32
# → [FAILED] Target 32x32 < 44x44. Expand with padding or contentShape.

# Batch audit: JSON → scorecard (starts at 100, -10 per violation)
python3 scripts/hig_checker.py batch audit.json --compact
# → {"score": 80, "violations": ["Contrast 3.26 fails for caption", "Target 32x32 small for close-button"]}
```

Batch input shape (`audit.json`):

```json
{
  "checks": [
    {"type": "contrast", "name": "caption-on-card", "fg": "#8E8E93", "bg": "#FFFFFF"},
    {"type": "target", "name": "close-button", "w": 32, "h": 32},
    {"type": "contrast", "name": "primary-cta", "fg": "#FFFFFF", "bg": "#007AFF"}
  ]
}

```

**Scorecard rubric:**
- **90-100** → Ship. Minor issues only.
- **70-80** → Fix before release. At least one critical or several major issues.
- **<70** → Systematic rework. Multiple critical violations across screens.

Checks the tool **cannot** measure (assessed manually):
- VoiceOver labels and navigation order
- Dynamic Type behavior at extremes
- Reduce Transparency/Reduce Motion fallbacks
- Haptic feedback design
- Navigation consistency
- Safe area handling

## Proactive Triggers
<!-- STANDARD: 3min -->

Surface these WITHOUT being asked:

| Trigger | Action | Why |
|---------|--------|-----|
| `file_contains(code, "#[0-9A-Fa-f]{6}")` on Apple-platform code | Flag: hardcoded colors detected. Suggest semantic color replacements. | Hardcoded colors don't adapt to Dark Mode, Increase Contrast, or Liquid Glass. |
| `file_contains(code, "\.frame\(width:\s*([0-9]|[1-3][0-9]|4[0-3])")` | Flag: sub-44pt frame on interactive element. Suggest `contentShape` expansion. | HIG requires 44x44 pt minimum hit targets. |
| `file_contains(code, "glassEffect")` AND NOT `file_contains(code, "prefersReducedTransparency|ReduceTransparency")` | Flag: Liquid Glass without fallback. Add Reduce Transparency guard. | Users with visual impairments depend on this accessibility setting. |
| `file_contains(code, "Image|icon")` AND NOT `file_contains(code, "accessibilityLabel|accessibilityHidden")` | Flag: unlabeled image/icon. Add `.accessibilityLabel()`. | VoiceOver users cannot perceive unlabeled images. |
| `file_contains(code, "\.animation")` AND NOT `file_contains(code, "prefersReducedMotion|ReduceMotion")` | Flag: animation without reduced-motion fallback. Wrap in conditional. | Some users experience motion sickness from animations. |

## When NOT to Use **(QUICK)**

| Condition | Use instead |
|---|---|
| for Material Design compliance | outside this skill's scope (see the description) |
| web frontend UI | outside this skill's scope (see the description) |
| general accessibility auditing | `accessibility-auditor` |
| Non-Apple platform design | outside this skill's scope (see the description) |

## Anti-Rationalization **(QUICK)**

The justifications to expect, and the response each one demands:

| Rationalization | Why it is wrong | Required response |
|---|---|---|
| "It is faster to skip this: Hardcoded hex colors (#FF5733) instead of semantic colors — breaks Dark Mode, High Contrast, an." | Hardcoded hex colors (`#FF5733`) instead of semantic colors — breaks Dark Mode, High Contrast, and future OS themes | Use `Color.primary`, `.secondaryLabel`, `.systemBackground` exclusively. Zero hardcoded hex values. Verify via `hig_checker.py --colors` |
| "It is faster to skip this: Fixed-height containers without scaledMetric — Dynamic Type at xxxLarge clips content, makes ap." | Fixed-height containers without `scaledMetric` — Dynamic Type at xxxLarge clips content, makes app unusable for low-vision users | Use `.scaledMetric` for all padding/insets. Test all 5 Dynamic Type sizes (xSmall through xxxLarge). No horizontal scrolling |
| "It is faster to skip this: VoiceOver labels missing on custom controls — screen reader users cannot complete core workflow." | VoiceOver labels missing on custom controls — screen reader users cannot complete core workflows | Every interactive element needs `.accessibilityLabel()`. Every meaningful non-interactive element needs `.accessibilityValue()`. Test with VoiceOver rotor navig |
| "It is faster to skip this: Liquid Glass applied without Reduce Transparency fallback — content becomes illegible for users." | Liquid Glass applied without Reduce Transparency fallback — content becomes illegible for users with visual processing disorders | Design opaque fallback for every glass surface. Test with `Settings → Accessibility → Display & Text Size → Reduce Transparency` enabled |
| "It is faster to skip this: Navigation patterns mixed across platforms — iOS-style tab bar on macOS confuses users and viol." | Navigation patterns mixed across platforms — iOS-style tab bar on macOS confuses users and violates HIG | iOS: Tab bar + NavigationStack. macOS: Sidebar + split views. watchOS: Page-based navigation. visionOS: Ornament-based controls |
| "It is faster to skip this: Animations without Reduce Motion fallback — vestibular disorder users experience nausea." | Animations without Reduce Motion fallback — vestibular disorder users experience nausea | Wrap all animations in `if !UIAccessibility.isReduceMotionEnabled`. Snap to end state without intermediate frames. Never auto-play infinite animations |

This table is specific to `apple-hig-expert`: each row names a failure this work actually produces, and the response that failure requires.

## Anti-Patterns **(STANDARD)**

Every row below is a failure mode this skill's Ground Rules (G1–G4, R1), Gotchas table, and Error Recovery table already exist to prevent. Each is something an HIG audit or Apple-platform design session in this domain actually ships.

| ❌ Anti-Pattern | ✅ Do This Instead |
|---|---|
| ❌ Writing `#FF5733` or `Color(red:green:blue:)` into the spec because the mockup used that brand swatch — it renders fine in Light Mode and is never seen on a dark surface. | ✅ Map every brand swatch to a semantic role (`.label`, `.secondaryLabel`, `.systemBackground`, `.tint`) and let the system resolve per appearance mode. Run `grep -rn 'Color(red:\|#' --include="*.swift"` and require an empty result before delivery. |
| ❌ Sizing a text row with `.frame(height: 44)` because "it fits at the default Dynamic Type setting" — the layout silently clips at xxxLarge on the low-vision user who needs it most. | ✅ Use `.scaledMetric(varSize:relativeTo:)` for every padding and row inset, then render the screen at all five sizes (xSmall → xxxLarge) plus Accessibility Larger Text. If the layout needs horizontal scrolling at any size, it is not done. |
| ❌ Marking a custom control `.accessibilityLabel("Button")` to satisfy the audit, leaving the VoiceOver user without the one fact the control conveys. | ✅ Label with the outcome the element produces ("Add to cart, 3 items"), add `.accessibilityValue()` for stateful controls, and combine related subviews with `.accessibilityElement(children: .combine)`. Walk every primary task end-to-end under the VoiceOver rotor on hardware. |
| ❌ Layering `.glassEffect` over a photo carousel without an opaque path, so a user with Reduce Transparency enabled reads body text through a translucent smear. | ✅ Declare the material tier (thin/regular/thick) against the surface's z-order, and design the opaque fallback surface in the same spec. Verify by flipping System Settings → Accessibility → Display & Text Size → Reduce Transparency on a real device. |
| ❌ Reusing the iOS tab bar on the macOS build "for design consistency", so the desktop app fights the menu bar and keyboard-first users lose their expected commands. | ✅ Start each platform from its own paradigm: iOS `TabView` + `NavigationStack`, macOS sidebar + `NavigationSplitView` with menu-bar commands, watchOS page-based, visionOS ornaments. One feature, four navigation answers. |
| ❌ Adding a hero parallax and a spring transition as default-on "delight" without checking Reduce Motion, triggering nausea in vestibular-disorder users. | ✅ Gate every animation behind `UIAccessibility.isReduceMotionEnabled` / `@Environment(\.accessibilityReduceMotion)`. With it on, snap to the end state in one frame; never auto-play an infinite or scroll-driven animation. |
| ❌ Shrinking a close or overflow icon to 28pt because the visual weight looked better, relying on users to hit it accurately. | ✅ Keep the glyph small but expand the hit region with `.contentShape(Rectangle())` plus padding so the tappable area is ≥ 44×44 pt, and confirm with `hig_checker.py target 44 44`. |
| ❌ Signing off on contrast because `hig_checker.py contrast` passed against `#FFFFFF`, when the caption actually sits on a photo, gradient, or glass surface. | ✅ Re-check against the busiest composited region behind the text, then re-check again with Reduce Transparency enabled. A pass on a flat swatch is not evidence about the shipped surface. |
| ❌ Auditing against the HIG remembered from iOS 25 training data and reporting `.glassEffect` guidance for an iOS 26 target without ever running the Research Gate. | ✅ Fetch the live HIG before producing output, tag each claim `[VERIFIED]` / `[SPEC-VERSION]` / `[COMMON-PRACTICE]` / `[INFERRED]` / `[UNKNOWN]`, and mark every unverified assertion `[TRAINING-DATA]` if the fetch fails. |

## Cross-Skill Coordination
<!-- STANDARD: 3min -->

### Upstream (Consumes From)

| Upstream Skill | What We Need | When |
|----------------|-------------|------|
| `ui-ux-designer` | Design system tokens, component specs, interaction patterns | Before designing any component — use the existing design system as foundation |
| `accessibility-auditor` | WCAG 2.2 audit results, accessibility baseline | Before an HIG audit — incorporate existing accessibility findings |
| `brand-guidelines` | Brand colors, typography preferences | Before designing — align brand identity with HIG compliance boundaries |

### Downstream (Feeds Into)

| Skill | What We Provide | When |
|-------|----------------|------|
| `ios-developer` | HIG-compliant UI specs, semantic color mappings, accessibility specs | After design or audit complete — developer picks up verified designs |
| `macos-developer` | macOS-specific HIG patterns, sidebar layouts, menu bar design | After macOS design or audit — developer implements per-platform patterns |
| `mobile-developer` | Platform-adaptive patterns for cross-platform apps | After multi-platform audit — developer reconciles iOS/Android differences |
| `accessibility-auditor` | Platform-specific accessibility findings (VoiceOver, Dynamic Type, Reduce Motion) | After HIG audit — feed platform-specific a11y issues into broader WCAG audit |
| `frontend-developer` | Apple-platform design patterns that inform web/native comparisons | When web app needs to feel native on Apple devices |

## What Good Looks Like
<!-- STANDARD: 3min -->

> **HIG score 100/100 — all checks pass.**
>
> 1. All contrast ratios ≥ 4.5:1 for normal text, ≥ 3:1 for large text. 🟢 tool-verified.
> 2. All interactive elements ≥ 44x44 pt hit targets. 🟢 tool-verified.
> 3. All colors are semantic (`.label`, `.secondaryLabel`, etc.) — no hardcoded hex. 🟢 manual review.
> 4. Liquid Glass surfaces have explicit material hierarchy and Reduce Transparency fallback. 🟡 device-tested on hardware.
> 5. VoiceOver reads every interactive element with meaningful labels. 🟡 device-tested.
> 6. Dynamic Type scales from xSmall to xxxLarge without clipping. 🟡 device-tested.
> 7. Animations disabled when Reduce Motion is on. 🟡 device-tested.
> 8. Navigation follows platform conventions (tab bar iOS, sidebar macOS, page-based watchOS). 🟢 manual review.

## Deliberate Practice
<!-- STANDARD: 3min -->

1. **Audit a screen you love.** Take a screenshot of an Apple-native app screen you admire. Run through the audit checklist. How does Apple itself score? What would you change?
2. **Design the same feature for 3 platforms.** Take a simple feature (e.g., "view profile") and design it for iOS (tab bar), macOS (sidebar), and watchOS (page-based). How does the navigation change the information architecture?
3. **Fix a contrast nightmare.** Design a screen with a photo background and text overlay. Make it pass 4.5:1 contrast on the *busiest* part of the photo. Then design the Reduce Transparency fallback.

## When to Use
<!-- STANDARD: 3min -->

| Condition | Use This Skill | Use Instead |
|-----------|---------------|-------------|
| Designing iOS 26+ interface with Liquid Glass materials | ✅ Apply `.glassEffect` semantic materials with correct thickness tier | — |
| Auditing existing SwiftUI app for HIG compliance | ✅ Run `hig_checker.py` automated audit with research gate | — |
| Designing cross-platform Apple app (iOS + macOS + watchOS) | ✅ Apply platform-specific navigation and ergonomic patterns | — |
| Implementing Material Design 3 on Android | ❌ | `material-design-expert` |
| General WCAG 2.2 accessibility audit (non-Apple) | ❌ | `accessibility-auditor` |
| Web frontend UI design | ❌ | `ui-ux-designer` or `frontend-developer` |
| VoiceOver, Dynamic Type, Reduce Motion configuration | ✅ Platform-specific accessibility implementation | — |
| Brand color integration with semantic color system | ✅ Map brand colors to semantic color roles per platform | — |

## Gotchas
<!-- DEEP: 10+min -->
<!-- STANDARD: 3min -->

| Gotcha | Cost | Fix |
|--------|------|-----|
| Hardcoded hex colors (`#FF5733`) instead of semantic colors — breaks Dark Mode, High Contrast, and future OS themes | $15K-$40K in redesign costs when OS introduces new appearance mode; app rejected from App Store for accessibility non-compliance | Use `Color.primary`, `.secondaryLabel`, `.systemBackground` exclusively. Zero hardcoded hex values. Verify via `hig_checker.py --colors` |
| Fixed-height containers without `scaledMetric` — Dynamic Type at xxxLarge clips content, makes app unusable for low-vision users | $25K-$75K in accessibility lawsuit exposure under ADA; $8K-$20K in rework to retrofit dynamic layouts | Use `.scaledMetric` for all padding/insets. Test all 5 Dynamic Type sizes (xSmall through xxxLarge). No horizontal scrolling |
| VoiceOver labels missing on custom controls — screen reader users cannot complete core workflows | $30K-$100K in accessibility settlement costs; loss of enterprise/govt contracts requiring VPAT compliance | Every interactive element needs `.accessibilityLabel()`. Every meaningful non-interactive element needs `.accessibilityValue()`. Test with VoiceOver rotor navigation |
| Liquid Glass applied without Reduce Transparency fallback — content becomes illegible for users with visual processing disorders | $20K-$50K in accessibility remediation; potential App Store rejection | Design opaque fallback for every glass surface. Test with `Settings → Accessibility → Display & Text Size → Reduce Transparency` enabled |
| Navigation patterns mixed across platforms — iOS-style tab bar on macOS confuses users and violates HIG | $10K-$30K in UX rework; negative App Store reviews citing "doesn't feel native" | iOS: Tab bar + NavigationStack. macOS: Sidebar + split views. watchOS: Page-based navigation. visionOS: Ornament-based controls |
| Animations without Reduce Motion fallback — vestibular disorder users experience nausea | $15K-$50K in accessibility complaints and potential legal exposure | Wrap all animations in `if !UIAccessibility.isReduceMotionEnabled`. Snap to end state without intermediate frames. Never auto-play infinite animations |
| Touch targets below 44×44pt — users with motor impairments cannot reliably tap controls | $20K-$60K in accessibility remediation; regulatory non-compliance under EN 301 549 in EU markets | Minimum 44×44pt hit area on every interactive element. Use `.contentShape()` to expand small icon tap regions. Verify via `hig_checker.py --touch-targets` |

## References
<!-- STANDARD: 3min -->

- `references/platform-specifics.md` — Navigation paradigms, safe areas, ergonomic zones per platform
- `references/visual-design.md` — Semantic colors, typography, Liquid Glass material hierarchy
- `references/accessibility.md` — VoiceOver, Dynamic Type, Reduce Motion, Reduce Transparency per platform
- `references/swiftui-hig-patterns.md` — SwiftUI code patterns for HIG compliance
- `templates/hig-audit-template.json` — Batch audit JSON template
- [Apple HIG (official)](https://developer.apple.com/design/human-interface-guidelines)
- [Apple Accessibility](https://developer.apple.com/accessibility/)

## Error Recovery
<!-- DEEP: 10+min -->
<!-- STANDARD: 3min -->

| Symptom | Root Cause | Fix | Lesson |
|---------|-----------|-----|--------|
| `hig_checker.py` reports contrast pass but manual review fails | Checked against flat background, but element sits on photo/gradient | Re-run with the busiest region's background color. Add Reduce Transparency mode check. | Automated checks cannot account for real-world compositing — always verify contrast against actual use-case backgrounds |
| Design looks great in Light Mode, broken in Dark Mode | Using hardcoded colors instead of semantic colors | Replace all hex `#xxxxxx` with `.systemBackground`, `.label`, `.secondaryLabel`. | Semantic colors are the only correct approach — hardcoded hex values always break in at least one appearance mode |
| Dynamic Type works at default size but clips at largest | Fixed-height containers without `scaledMetric` | Use `.scaledMetric` for padding/insets. Allow text to wrap or truncate gracefully. | Accessibility is not optional — test every Dynamic Type step or silently exclude users with visual impairments |
| Liquid Glass surface is unreadable over photos | Translucency combines with photo noise | Increase material blur, darken the glass, or fall back to opaque surface for that region. | Visual effects degrade over complex backgrounds — test all material styles against real content, not empty canvases |

## State Log
<!-- DEEP: 10+min -->
<!-- STANDARD: 3min -->

Mark decisions as [CONFIRMED] for fix-scope decisions.

| Decision | Status | Timestamp |
|----------|--------|-----------|
| (none yet) | — | — |

## Best Practices

1. **Do pin your target OS version and run the research gate before every design session** — Apple's HIG changes with every WWDC. Liquid Glass (iOS 26+) introduces `.glassEffect` materials, new navigation paradigms, and deprecates patterns from iOS 25. Shipping a design spec built on iOS 25 HIG for an iOS 26 target costs $10,000-$30,000 in App Review rejection remediation. Run `web_fetch("https://developer.apple.com/design/human-interface-guidelines")` and tag every claim with a confidence level.
2. **Prefer semantic color tokens (`Color.primary`, `.secondary`, `.accentColor`) over hardcoded hex values** — Hardcoded `#FF5500` breaks in Dark Mode, increases contrast, and doesn't respond to accessibility settings like Increase Contrast. Semantic colors automatically adapt to light/dark, high contrast, and platform appearance changes. A single hardcoded hex color that renders invisible in Dark Mode causes $5,000-$15,000 in bug-fix cycles and App Store rejection for accessibility non-compliance.
3. **Always test Dynamic Type at all 5 size extremes (xSmall through xxxLarge) plus Accessibility sizes** — A layout that looks perfect at the default Large size but breaks at xxxLarge (text truncated, buttons offscreen, horizontal scrolling required) fails Apple's accessibility requirements. Test via Xcode's Environment Overrides or Settings → Accessibility → Display & Text Size → Larger Text on a physical device. Layouts that require horizontal scrolling at larger sizes will be rejected from the App Store under Guideline 4.2.
4. **Never use fixed-size frames for text containers — use `minHeight`, `maxHeight`, and `fixedSize` with caution** — SwiftUI's layout system is built around intrinsic content size. Fixed frames that don't account for Dynamic Type or localization expansion (German text is 30% longer than English, Arabic is right-to-left) cause text truncation. A fixed 200pt label that works in English but truncates German translations costs $8,000-$20,000 in localization remediation per release cycle.
5. **Measure VoiceOver task completion rate** — Can a blind user complete every primary task in your app using only VoiceOver? Target: 100% on critical paths (login, core feature, settings). Test with VoiceOver rotor navigation through every screen on a physical device. Every missing `.accessibilityLabel`, ungrouped `HStack`, or element reading as "button" without context is a regression. An inaccessible critical path costs $50,000-$250,000 in ADA litigation exposure and App Store rejection.

## Production Checklist

Before deploying or delivering work from this skill, verify:

| # | Check | Verify |
|---|-------|--------|
| ☐ | Research Gate executed — all design claims verified against current developer.apple.com/design documentation; output carries confidence tags | Run `web_fetch("https://developer.apple.com/design/human-interface-guidelines")`; grep output for `[VERIFIED]`, `[SPEC-VERSION]`, `[INFERRED]` on every design assertion |
| ☐ | All navigation follows platform-specific conventions (iOS tab bar, macOS sidebar, watchOS paginated, visionOS ornaments) | Verify each screen's navigation pattern matches the platform HIG for that OS version and device type |
| ☐ | All interactive elements meet minimum touch target size (44×44pt for iOS/visionOS/watchOS, per HIG) | Run `hig_checker.py` or Xcode frame inspector; flag any element below 44pt in either dimension |
| ☐ | Zero hardcoded hex colors in SwiftUI views — all color usage is semantic (`Color.primary`, `.secondary`, `.accentColor`) | `grep -rn 'Color(red:\|#\|UIColor(red:' --include="*.swift"` — must return empty; all colors must reference semantic tokens |
| ☐ | Dynamic Type tested at all 5 size extremes (xSmall through xxxLarge) plus Accessibility Larger Text sizes — no layout breakage | Toggle through all sizes in Settings → Accessibility → Display & Text Size → Larger Text; every screen must remain usable without horizontal scrolling |
| ☐ | VoiceOver reads every interactive element and every meaningful non-interactive element with correct accessibility labels and traversal order | Navigate every screen via VoiceOver rotor on a physical device; no element reads as "button" without context; grouped related elements with `.accessibilityElement(children: .combine)` |
| ☐ | Reduce Transparency and Reduce Motion fallbacks designed for every glass-morphic surface, animation, parallax, and transition | Enable Reduce Transparency and Reduce Motion in Settings → Accessibility; all content readable with opaque backgrounds; all animations snap to end state instantly |
| ☐ | Rollback plan is documented and tested | Verify: App Store version rollback doesn't corrupt user data (Core Data/NSUbiquitousKeyValueStore migration tested); feature flag architecture supports per-platform rollback; TestFlight external beta includes rollback test with production data |

## Verification
<!-- STANDARD: 3min -->

| # | Complete when... | Verify |
|---|---|---|
| ☐ | Complete when all navigation follows platform-specific conventions (iOS tab bar, macOS sidebar, watchOS paginated) | Verify each screen's navigation pattern matches the platform HIG for that OS version |
| ☐ | Complete when all interactive elements meet minimum touch target size (44×44pt for iOS/visionOS, per HIG) | Verify via `hig_checker.py` or manual frame inspection; flag any element below 44pt in either dimension |
| ☐ | Complete when all color usage is semantic (Color.primary, .secondary, .accentColor) with zero hardcoded hex values | Verify via grep for `Color(red:` or `#` in SwiftUI views; all must reference semantic tokens |
| ☐ | Complete when Dynamic Type is tested at all 5 size extremes (xSmall through xxxLarge) with no layout breakage | Verify by toggling through all Dynamic Type sizes in Xcode previews; every screen must remain usable and unscrollable-horizontally |
| ☐ | Complete when VoiceOver reads every interactive element and every meaningful non-interactive element with correct order | Verify via VoiceOver rotor navigation through every screen; no element reads as "button" without context |
| ☐ | Complete when Reduce Transparency fallback is designed for every glass-morphic or translucent surface | Verify by enabling Reduce Transparency in Settings; all content must remain readable with opaque backgrounds |
| ☐ | Complete when Reduce Motion fallback is specified for every animation, parallax, and transition | Verify by enabling Reduce Motion; animated properties must snap to end state without intermediate frames |
| ☐ | Complete when Liquid Glass components (iOS 26+) use `.glassEffect` semantic material with correct thickness tier for their hierarchy level | Verify via `hig_checker.py` that glass surfaces use appropriate material thickness (thin/regular/thick) relative to z-ordering |
| ☐ | Complete when all HIG claims carry confidence tags: [VERIFIED], [SPEC-VERSION], [COMMON-PRACTICE], [INFERRED], or [UNKNOWN] | Verify via grep that every design assertion in output has exactly one confidence tag adjacent to it |
| ☐ | Complete when contrast ratios meet WCAG AA for all text (4.5:1 normal, 3:1 large) across both light and dark mode | Verify via `hig_checker.py --contrast` or manual WCAG calculation; flag every ratio below threshold |

## Verification Guardrails
<!-- STANDARD: 3min -->

Before delivering any HIG audit report or design spec, verify:
- [ ] Research Gate executed against current developer.apple.com/design documentation
- [ ] All contrast ratios verified by `hig_checker.py` or manual calculation
- [ ] All interactive elements ≥ 44x44 pt
- [ ] No hardcoded hex colors — all semantic
- [ ] VoiceOver labels on all interactive and meaningful non-interactive elements
- [ ] Dynamic Type tested at all 5 extremes
- [ ] Reduce Transparency fallback designed
- [ ] Reduce Motion fallback specified
- [ ] Navigation follows platform conventions
- [ ] Confidence tagged: `[VERIFIED]` / `[SPEC-VERSION]` / `[COMMON-PRACTICE]` / `[INFERRED]` / `[UNKNOWN]`

## Anti-Hallucination
<!-- STANDARD: 3min -->

- Never guess security. If work touches auth, payments, or PII, route to security-reviewer.
This skill covers Apple platform design guidelines current as of iOS 26 / macOS Tahoe / watchOS 26 / visionOS 26 (shipped Sept 2025). The HIG is a living document — always verify claims against [developer.apple.com/design](https://developer.apple.com/design).

- [VERIFIED] — Confirmed against Apple HIG documentation
- [COMMON-PRACTICE] — Widely used in Apple developer ecosystem
- [INFERRED] — Reasonable extrapolation from HIG principles
- [UNKNOWN] — Requires verification against current HIG
