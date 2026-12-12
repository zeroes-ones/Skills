---
name: browser-automation-engineer
description: "Use when automating a real browser: agent-driven browsing, scraping and data extraction, form filling and workflows, session/auth handling, screenshots and PDF capture, monitoring page changes, and anti-bot/rate-limit etiquette. Handles Playwright/Puppeteer-style tooling, selectors, retries, and trace evidence. Do NOT use for UI test authoring (browser-testing-with-devtools), API-only integrations (api-designer), or human UX evaluation (ui-ux-excellence)."
author: "Sandeep Kumar Penchala"
type: automation
status: draft
version: "1.0.0"
updated: 2026-12-11
tags: [browser, automation, scraping, agents, playwright, web]
license: MIT
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples:
  - skills/13-specialized/browser-automation-engineer/examples/backtest
  consumes_from: [qa-engineer, automation-engineer]
  feeds_into: [browser-testing-with-devtools, data-engineer]
token_budget: 3500
---

# Browser Automation Engineer

> **Portability target:** Spec-level. This skill encodes decisions about browser automation — mode, auth, selectors, waits, extraction, evidence, and access etiquette — independent of whether the driver is Playwright, Puppeteer, Selenium, or an agent browser. API names appear only as illustrations.

A browser is a hostile, stateful, occasionally dishonest dependency: it renders late, virtualises lists, rotates class names, expires sessions, and answers a bot check with HTTP 200 and a captcha page. Teams routinely ship an automation that works in the demo and silently extracts 40% of the rows in production, or fills a form twice and double-charges a customer. This skill is the discipline between "it clicked once" and a run you can defend: choose the right mode, keep the session honest, make every selector explain itself, wait on conditions instead of clocks, validate what you extracted, and leave evidence when it breaks.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | "Scrape", "crawl", "extract", "paginate", "monitor this page" | Extraction flow — Core Workflow, Decision Tree 2 |
| A2 | Form fill, checkout, onboarding, upload, multi-step workflow | Interaction flow — Decision Tree 3 |
| A3 | "Works locally, fails in CI", intermittent failure, strict-mode error | Flake triage — Decision Tree 2, Error Decoder |
| A4 | Log in once, reuse a session, 401 mid-run, OTP | Session design — Decision Tree 4 |
| A5 | Screenshot or PDF for a report, ticket, or audit | Evidence flow — Decision Tree 1, `references/ethics-and-evidence.md` |
| A6 | 429, 403, captcha, "we got blocked" | Etiquette and backoff — Ground Rule R6, Error Recovery |

### Intent Route Questions

1. Is the target a rendered UI, or does the same data come from an API the page calls? An API path is 10-100x cheaper and more stable.
2. Whose account and whose data is this — are you authorized to automate it at the requested volume?
3. What does "correct" look like: a row count, a schema, a diff against yesterday, or a filed document?

## Anti-Rationalization **(QUICK)**

**AR-01 "It worked once" is not verification:** You CANNOT call a browser run successful because you watched it pass a single time. Nondeterminism is the default state of a browser; only a repeatable run with artifacts (trace, screenshot, extracted count) counts as evidence.

**AR-02 Access you were not granted is not a bug to engineer around:** You CANNOT bypass a robots directive, a terms-of-service limit, a paywall, or a captcha because the task is urgent or the data is public-looking. "Technically reachable" and "permitted to automate" are different questions, and only the second one licenses the run.

**AR-03 A selector that matches today's DOM is a liability, not a solution:** You CANNOT ship a positional or generated-class selector without a semantic primary and a drift check. Every selector is a bet that the page will not change; the only professional move is to make losing that bet visible before it corrupts data.

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Every failed run emits a trace, a screenshot, and the URL plus timestamp | A failure with no artifact attached | Mark the run `UNVERIFIED`; re-run with tracing on before diagnosing |
| R2 | Rate limit before the first request: concurrency cap, delay with jitter, honour `Retry-After` | No delay or concurrency limit in the design | Set concurrency 1-2 per domain and a 1-3s jittered delay; re-run |
| R3 | Selector hierarchy is role/name, then label, then test id, then stable attribute, then CSS | A selector containing `nth-child`, a hash class, or an absolute XPath | Rewrite the selector and add a fallback before merging |
| R4 | Credentials and cookies come from a secret store or `storageState`, never source | A token, password, or cookie string in code, logs, or a fixture | Stop, rotate the secret, and move it to the store |
| R5 | Extracted records pass a schema and completeness check before persistence | Null rate above threshold, zero rows, or a count mismatch | Quarantine the batch; never write partial data silently |
| R6 | Check robots.txt, terms, and off-limits paths before the first request | Target path disallowed or ambiguous | Stop and ask the owner for permission; do not retry around it |
| R7 | Every wait is tied to a condition; fixed sleeps are prohibited | `sleep(`, `waitForTimeout`, or a hardcoded pause in the diff | Replace with a locator or response wait and re-run |
| R8 | Each artifact records provenance: URL, run id, timestamp, viewport, selector or region | Screenshot or PDF with no manifest entry | Regenerate with metadata; an unattributed artifact is not evidence |

## Anti-Hallucination

- **Admit uncertainty** — If you have not observed the page or the run output, say "I have not verified this page's structure" instead of inventing selectors from a remembered screenshot.
- **Flag your knowledge cutoff** — Browser tooling changes fast (headless modes, locator APIs, bot defences). State the version you are designing against and check current docs before asserting an API exists.
- **Never guess security** — Do not assert that a site permits automation, that a captcha is absent, or that a cookie is safe to log. Default to the restrictive reading and verify with the owner.
- **[VERIFIED]** — Claims about a page, a selector, or a run outcome must cite the run artifact, the URL, or the reference file they came from. Mark everything else `[UNVERIFIED]`.

## The Expert's Mindset **(QUICK)**

Browser automation is a control problem disguised as a scripting problem. The expert's first question is never "which selector?" but "what state must be true before this action is legal, and how will I know it became true?" That single reframe eliminates most flakiness: actions are gated on observable state, waits are assertions, and every interaction has a postcondition.

The second discipline is economic. A browser is the most expensive way to move bytes. Experts inspect the network panel before writing a line of automation, and they use a browser only for the parts that genuinely require rendering, sessions, or human-shaped interaction. When they do use a browser, they treat concurrency as a liability, not a performance dial.

The third is evidentiary. An automation that cannot show its work is indistinguishable from one that guessed. Traces, screenshots, extracted counts, and provenance manifests are not debugging niceties; they are the product of the run, because they are what lets a second person trust the result without re-running it.

### What Browser Automation Masters Know **(STANDARD)**

- **The DOM is a rendering, not a contract** — the stable contract is the role, the label, the URL, and the network response, in that order.
- **Auto-waiting handles actionability, not readiness** — Playwright will wait for a button to be clickable; it will not know the data behind it has loaded.
- **`networkidle` is a trap** — analytics beacons and long-polling keep the network busy; wait for the specific response or row instead.
- **Retries are only safe when the action is idempotent** — a retried click is a second order unless you check server state first.
- **Sessions are a lifecycle** — login, refresh, expiry, and single-session-per-account rules matter more than the login selector.
- **The cheapest automation is the one you did not run** — cache, diff, and sample before crawling everything again.

### When to Break Your Own Rules **(DEEP)**

<!-- DEEP: 10+min -->
A one-off forensic capture may justify a headed browser, a manual login, and a hand-driven screenshot — but the artifact still needs provenance. A site with no robots file and an explicit written permission can be crawled faster than the default delay — but the permission must be recorded in the run manifest. An agent-browser may be the right tool when the path is unknown and the cost of a wrong path is low — but its steps still need a budget cap and a trace. The rules bend on ceremony, never on authorization or evidence.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What browser automation looks like |
|-------|-------|-----------------------------------|
| L1 Solo | One script, one site, ad hoc | Headless script, semantic selectors, a screenshot on failure |
| L2 Small | Recurring extraction, a few sites | `storageState` reuse, schema validation, retry with backoff, a run log |
| L3 Medium | Scheduled pipelines, multiple sources | Queue, per-domain rate limiter, drift alarms, trace retention, quarantine for bad batches |
| L4 Enterprise | Regulated or high-volume automation | Central policy for access and retention, per-run provenance manifests, audit trail, cost caps |
| L5 Scale | Platform with many teams | Self-service runner with guardrails, robots/ToS registry, automated drift detection, shared evidence store |

## When to Use **(QUICK)**

- Extracting structured data from a site that renders with JavaScript or hides behind a session.
- Driving a multi-step form, checkout, or back-office workflow that has no API.
- Reusing an authenticated session across scheduled runs without storing a password.
- Capturing a screenshot or PDF that must stand as evidence in a report, ticket, or audit.
- Monitoring a page for a change (price, policy, stock, content) with a reliable diff.
- Debugging an automation that is flaky, silently incomplete, or blocked by anti-bot defences.

## When NOT to Use **(QUICK)**

- Authoring or maintaining UI regression tests — use `browser-testing-with-devtools`; the goal there is product quality, not data movement.
- The data is available from an API or export — use `api-designer` and call it directly.
- Evaluating whether humans can use the page — use `ui-ux-excellence`; automation mimics behaviour, it does not judge experience.
- The task is a load test or performance profile — use `performance-engineer`; a browser adds noise to both.
- You need to defeat a captcha, paywall, or access control — that is an authorization decision, not an engineering one; escalate to the owner.

## Decision Trees **(STANDARD)**

### Decision Tree 1: Mode and Access Path

```
Does the data require rendering or a session?
├─ NO → Use an HTTP client or the site's API
│   ├─ Is there a documented/partner API? → Use it; cache the response
│   └─ No API → Check robots + terms, then fetch the HTML endpoint
├─ YES → Need a human in the loop (OTP, captcha, consent)?
│   ├─ YES → Headed browser with a paused handoff, then save storageState
│   └─ NO  → Is the navigation path known and stable?
│       ├─ YES → Headless Playwright/Puppeteer with semantic locators
│       └─ NO  → Agent-browser with a step budget, then distil to a script
└─ BLOCKED (429/403/captcha page served as 200)
    ├─ First: back off, reduce concurrency, re-check robots
    ├─ Then: ask the owner for access or a data feed
    └─ Never: rotate proxies or solve captchas to evade a control
```

### Decision Tree 2: Selector and Wait Diagnosis

```
The step failed. What does the trace say?
├─ "strict mode violation" (matched N elements)
│   ├─ Scope by role + accessible name, then by container
│   └─ If still ambiguous, add a stable test id (ask the owner)
├─ "not attached to the DOM" / "target closed"
│   ├─ The SPA re-rendered between resolve and act
│   └─ Re-query the locator inside the action; never cache ElementHandles
├─ Timeout waiting for element
│   ├─ Is it in an iframe or shadow root? → frameLocator / shadow piercing
│   ├─ Is it virtualised? → scroll to load, assert row count grows
│   └─ Is it behind a response? → waitForResponse, not networkidle
└─ Element found but action had no effect
    ├─ Overlay intercepting the click → dismiss/wait for it, or use keyboard
    └─ Wrong element of the same name → assert the postcondition (URL/toast/row)
```

### Decision Tree 3: Interaction Safety

```
Does the action change server state (submit, pay, send, delete)?
├─ YES → Is the action idempotent or keyed?
│   ├─ Keyed → Send the idempotency key; retry is safe
│   ├─ Not keyed → Check server state before retry; prefer a "find or create" path
│   └─ Irreversible → Human approval gate; no automatic retry
└─ NO → Is a retry cheap and side-effect free?
    ├─ YES → Retry with backoff inside the step
    └─ NO  → Fix the precondition (wait, scroll, dismiss) instead of retrying
```

### Decision Tree 4: Evidence Capture

```
What must the artifact prove?
├─ "This page looked like this at time T"
│   ├─ Screenshot at a fixed viewport + full-page option
│   └─ Record URL, timestamp, viewport, and selector bbox in a manifest
├─ "This document is what the site served"
│   ├─ Prefer the PDF the site generates; else print-to-PDF in Chromium
│   └─ Hash the file and store the hash with the run id
├─ "The workflow completed successfully"
│   ├─ Capture the terminal confirmation state, not just the start
│   └─ Attach the trace and the extracted record count
└─ "Nothing changed since yesterday"
    ├─ Store a normalised DOM/text snapshot + hash
    └─ Diff against the previous hash; alert on change, not on render noise
```

## Core Workflow **(STANDARD)**

### Phase 1: Frame the Job and Prove the Access Path (~20 min)

1. **Do:** Inspect the network panel first; look for an API or export that answers the question without a browser.
2. **Do:** Read robots.txt and the terms; record the permission basis, target paths, and volume in the run manifest.
3. **Verify:** Every requested field maps to a source (response body, DOM node, or file), and the access basis is written down.
4. **Output:** A one-page run brief: goal, fields, volume, mode, permission basis, stop condition.

### Phase 2: Build the Deterministic Core (~60 min)

1. **Do:** Choose the mode via Decision Tree 1; set viewport, locale, timezone, and user agent explicitly.
2. **Do:** Write semantic locators and a postcondition per action; replace every fixed sleep with a condition wait (R7).
3. **Verify:** The script runs three times from a clean profile with the same extracted count.
4. **Output:** A runnable script plus a selector map naming the primary and fallback for each target.

### Phase 3: Add Session, Rate, and Failure Handling (~45 min)

1. **Do:** Implement login once, persist `storageState`, and define the refresh and expiry path (R4).
2. **Do:** Add the per-domain limiter, jittered delay, `Retry-After` handling, and a circuit breaker.
3. **Do:** Turn on tracing, video-on-retry, and a screenshot-on-failure hook (R1).
4. **Verify:** A forced 429 and a forced mid-run logout both recover without duplicate writes.
5. **Output:** A resilient runner with an explicit failure boundary and artifact directory.

### Phase 4: Validate, Persist, and Hand Off (~30 min)

1. **Do:** Validate every record against the schema, check counts against the expected total, dedupe on the business key.
2. **Do:** Write the provenance manifest and quarantine any partial batch (R5, R8).
3. **Verify:** A second person can re-run the job from the manifest and reproduce the count.
4. **Output:** Validated dataset, evidence bundle, and a short run report with counts and anomalies.

**Complete when:**
1. Complete when the access basis (robots, terms, permission) is recorded before the first request
2. Complete when every requested field maps to a named source and a selector or path
3. Complete when each action has a postcondition assertion, not just an action call
4. Complete when no fixed sleep remains and every wait is condition-based
5. Complete when the session path covers login, reuse, expiry, and one-session-per-account
6. Complete when rate limits, jitter, `Retry-After`, and a circuit breaker are configured
7. Complete when a failed run produces a trace, screenshot, URL, and timestamp
8. Complete when extracted records pass schema, count, and dedupe validation
9. Complete when a partial batch is quarantined rather than persisted
10. Complete when the run report states counts, anomalies, and the reproduction command

## Best Practices **(STANDARD)**

1. **Check the network tab before writing a selector.** Most "scraping" jobs are an undocumented JSON endpoint; finding it removes 90% of the flake and cost.
2. **Use role and accessible name as the primary locator.** `getByRole('button', { name: 'Place order' })` survives redesigns that erase every CSS class.
3. **Assert the postcondition, not the click.** A click that succeeded is not an order that was placed; wait for the confirmation state and verify it.
4. **Keep one session per account.** Parallel logins on the same account invalidate each other and produce 401s that look like random failures.
5. **Make retries idempotent or keyed.** Send an idempotency key on writes; on reads, retry freely. Never retry an unkeyed payment or submit.
6. **Cap concurrency per domain, not per run.** The site experiences your aggregate traffic; a global concurrency of 20 can still be 20 simultaneous hits on one host.
7. **Jitter every delay.** Constant intervals create a signature and synchronise retries; randomise within a range.
8. **Validate the shape before the values.** A row with the right count but null prices is a silent failure; schema check first, then business rules.
9. **Snapshot for diffs, not screenshots.** Pixel diffs catch ads and animation; a normalised text or DOM hash catches the change you care about.
10. **Capture provenance at write time.** URL, timestamp, viewport, run id, and selector belong in the artifact record; reconstructing them later is guesswork.
11. **Keep the browser out of the hot loop.** Log in with a browser, then use the session cookie with an HTTP client for bulk reads when the site allows it.
12. **Budget agent-browser steps and tokens.** An LLM-driven browser explores; give it a step cap, a cost cap, and a requirement to distil the path into a deterministic script.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| `strict mode violation: locator resolved to 3 elements` | Selector was broad (text or class matched several nodes) | Scope by role + name and a container; add a test id if still ambiguous | Ambiguity is a selector defect, not bad luck |
| `Element is not attached to the DOM` mid-click | SPA re-rendered between resolving the handle and acting on it | Re-query the locator inside the retry; never cache `ElementHandle` | Locators are lazy; handles are stale the moment they are created |
| Form submitted twice after a timeout | The retry re-ran a non-idempotent action | Check server state or send an idempotency key before retrying | A retry is a new transaction unless proven otherwise |
| Zero rows extracted while the page "looks fine" | Content lives in an iframe or shadow root, or renders after `networkidle` | Use `frameLocator`/shadow piercing and wait for the row locator; assert count > 0 | Absence of an error is not presence of data |
| Works headed, fails headless | Headless fingerprint, missing fonts, or a different viewport | Set user agent, viewport, locale, and fonts explicitly; try the new headless mode | The environment is part of the selector |

## Error Recovery **(QUICK)**

| Symptom | First Action | If That Fails | Last Resort |
|---|---|---|---|
| Step times out intermittently | Read the trace; identify whether the element, frame, or response was late | Add a condition wait or fix the precondition | Mark the step non-automatable and escalate with evidence |
| 429 or `Retry-After` received | Stop, honour the header, halve concurrency | Add exponential backoff with jitter and a circuit breaker | Pause the job and ask the owner for a higher limit |
| Session expires mid-run | Re-authenticate, save fresh `storageState`, resume from checkpoint | Serialise the account to one worker | Escalate: the site may forbid concurrent sessions |
| Extracted count is short | Check pagination stop condition and virtualised lists | Re-run the missing pages individually with traces | Quarantine the batch and report the gap; do not persist |
| Captcha or bot-check page appears | Stop immediately; do not attempt to solve it | Verify robots and terms; contact the owner | Abandon the automated path and request a data feed |

**Hard failure boundary:** After three distinct recovery approaches fail on the same step, stop and escalate with the trace, the URL, and the timeline. Do not rotate identity, proxies, or accounts to get past a control — that converts a technical failure into a policy violation.

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | Artifact Needed | What You Use It For |
|---|---|---|
| `qa-engineer` | Test strategy, environment matrix, seed accounts | Defines what "correct" means and which environments are safe to drive |
| `automation-engineer` | Runner conventions, CI jobs, artifact storage | Hosts scheduled browser runs and retains traces |
| `api-designer` | API contract or export spec | Replaces the browser entirely when an endpoint exists |
| `security-engineer` | Secret-handling and access policy | Sets the rules for credentials, cookies, and permitted targets |

| Downstream Skill | Deliverable | What They Do With It |
|---|---|---|
| `browser-testing-with-devtools` | Stable locator patterns and trace evidence | Converts them into UI regression tests and debugging workflows |
| `data-engineer` | Validated records plus provenance manifest | Loads, deduplicates, and schedules the pipeline |
| `document-specialist` | PDFs and screenshots with metadata | Packages them into reports and filings |
| `observability-engineer` | Change-detection signals and run metrics | Wires alerts for drift, blocks, and extraction gaps |

## Proactive Triggers **(STANDARD)**

- T1: A selector contains `nth-child`, a hash class, or an absolute XPath → replace it before the next run.
- T2: A retry wraps a submit, payment, or delete → require an idempotency key or a state check.
- T3: A run has no trace or screenshot on failure → treat the result as unverified.
- T4: Concurrency is raised to "go faster" → recompute per-domain load and check the terms.
- T5: A site returns 200 with a captcha or consent wall → halt; do not parse it as content.
- T6: Extracted null rate crosses the threshold → quarantine and inspect the selector, not the data.
- T7: The same account logs in from two workers → serialise it before sessions collide.
- T8: An agent-browser run exceeds its step or cost budget → stop and distil what was learned into a script.

## Anti-Patterns **(STANDARD)**

| ❌ Anti-Pattern | ✅ Do This Instead |
|---|---|
| ❌ `page.waitForTimeout(5000)` to "let it load" | ✅ Wait for the specific locator or response; assert it appeared |
| ❌ Scraping with `nth-child` and auto-generated class names | ✅ Use role/name, label, or a test id; keep a fallback |
| ❌ Retrying a submit blindly after a timeout | ✅ Check server state or use an idempotency key before retry |
| ❌ Logging cookies and tokens to debug auth | ✅ Redact them; inspect expiry and domain instead |
| ❌ Running 20 workers against one domain | ✅ Cap per-domain concurrency and jitter the delay |
| ❌ Parsing a 200 response without checking it is the real page | ✅ Detect captcha/consent/error markers before extraction |
| ❌ Persisting whatever was extracted | ✅ Validate schema, count, and dedupe; quarantine the rest |
| ❌ Solving a captcha to "unblock the job" | ✅ Stop and escalate for permission or a data feed |

## State Log **(QUICK)**

| Turn | Action | Decision | Risk Accepted | Mitigation |
|---|---|---|---|---|
| 1 | Inspected network and robots | Browser needed; paths permitted | Rate-limit sensitivity | 2s jittered delay, concurrency 1 |
| 2 | Chose semantic locators | Role + name primary, test id fallback | Redesign breaks primary | Drift alarm on row count |

**Anti-Drift Check:** Before each response, verify: (1) did the last action have a postcondition, (2) is the run still within the recorded permission and volume, (3) has a new failure invalidated the selector or session assumption?

## Production Checklist **(STANDARD)**

- [ ] **CR1: Access basis recorded** — Complete when robots, terms, and written permission (if needed) are in the run manifest
- [ ] **CR2: Mode justified** — Complete when the run brief explains why a browser is required instead of an API
- [ ] **CR3: Selector map exists** — Complete when every target has a semantic primary and a fallback
- [ ] **CR4: Postconditions asserted** — Complete when each mutating action verifies its result, not just its click
- [ ] **CR5: No fixed sleeps** — Complete when a search for `sleep`/`waitForTimeout` in the diff returns nothing
- [ ] **CR6: Session lifecycle defined** — Complete when login, reuse, expiry, and single-session rules are implemented
- [ ] **CR7: Secrets externalised** — Complete when no credential or cookie appears in code, logs, or fixtures
- [ ] **CR8: Rate limits configured** — Complete when per-domain concurrency, jitter, `Retry-After`, and a breaker exist
- [ ] **CR9: Retries safe** — Complete when every retried write is keyed or state-checked
- [ ] **CR10: Extraction validated** — Complete when schema, count, null-rate, and dedupe checks run before persistence
- [ ] **CR11: Failure artifacts on** — Complete when tracing and screenshot-on-failure are enabled and retained
- [ ] **CR12: Partial batches quarantined** — Complete when a failed page cannot silently shrink the dataset
- [ ] **CR13: Provenance manifest written** — Complete when every artifact has URL, run id, timestamp, and viewport
- [ ] **CR14: Reproduction documented** — Complete when the run report contains the exact command and inputs to repeat it

## What Good Looks Like **(QUICK)**

A good browser automation reads like a small, boring machine: each step names the state it requires, performs one action, and asserts the state that must now be true. The run emits a manifest that a reviewer can follow without watching it, the extracted dataset has a count that matches the source, and a failure leaves a trace that explains itself in one look. Nothing depends on a pause, a position in the DOM, or a lucky retry.

**Signs of Excellence:**
- The selector map is readable by someone who has never seen the site.
- A 429 is handled by backing off, not by adding proxies.
- The run report states what was extracted, what was skipped, and why.

**Signs of Dysfunction:**
- The script contains `sleep`, `nth-child`, and a comment saying "sometimes fails".
- The dataset has no count check, so a partial crawl looks complete.
- The only evidence is a screenshot of the happy path.

## Verification Guardrails **(STANDARD)**

### Pre-Generation

- [ ] The access basis is recorded and the target volume is within it.
- [ ] An API or export has been ruled out with evidence (network capture).
- [ ] The session and secret path is decided before the first request.
- [ ] The expected record count and schema are defined.

### Post-Generation

- [ ] Three clean runs produce the same count and the same schema.
- [ ] A forced failure produces a trace, screenshot, URL, and timestamp.
- [ ] A forced 429 backs off without duplicate writes.
- [ ] Every extracted record traces to a URL and a timestamp.
- [ ] A second person can reproduce the run from the manifest alone.

## Deliberate Practice **(STANDARD)**

```mermaid
graph TD
    A[Pick a real page] --> B[Write semantic locators]
    B --> C[Break it: throttle, resize, expire session]
    C --> D[Read the trace and fix the precondition]
    D --> E[Add a drift or count check]
    E --> B
```

- **Drill 1:** Rebuild a brittle CSS selector as a role/name locator; prove it survives a class rename.
- **Drill 2:** Take a flow with three fixed sleeps and replace each with the correct condition wait.
- **Drill 3:** Force a 429 and a mid-run logout; make both recover without duplicate records.
- **Drill 4:** Extract a paginated list twice and diff the counts; find the page your stop condition missed.
- **Drill 5:** Capture a screenshot and PDF with a full provenance manifest; have a reviewer verify the claim from the artifacts alone.

## References **(QUICK)**

- [tooling-and-modes.md](references/tooling-and-modes.md) — Mode matrix, tool comparison, and when each driver fits.
- [selectors-and-waits.md](references/selectors-and-waits.md) — Selector hierarchy, wait taxonomy, and flake triage.
- [auth-and-sessions.md](references/auth-and-sessions.md) — `storageState`, expiry, OTP, and concurrency rules.
- [extraction-and-validation.md](references/extraction-and-validation.md) — Extraction contract, validation gates, and pagination completeness.
- [ethics-and-evidence.md](references/ethics-and-evidence.md) — Robots/ToS matrix, rate etiquette, and the evidence bundle spec.
- **[VERIFIED]** — These reference files were written for this skill on 2026-12-11 and are consistent with the Playwright locator/auto-waiting model and the robots.txt exclusion protocol as documented at that date.
- **Sources consulted:** Playwright documentation for locators, auto-waiting, authentication, and the trace viewer; the Selenium WebDriver specification for explicit-wait semantics; RFC 9309 for the Robots Exclusion Protocol; Chrome headless documentation for rendering and fingerprint differences; Puppeteer documentation for PDF and CDP access.

## Gotchas **(STANDARD)**

- **Failure mode: the demo passes and the batch is incomplete.** A pagination stop condition based on "next button disabled" misses virtualised lists and lazy loads; the dataset silently loses rows. Cost signal: a 2% extraction gap drives $1,000-$10,000 per month of wrong inventory and pricing decisions.
- **When the workflow fails or breaks, the absence of a trace turns one hour into one day.** Re-running a non-reproducible failure without a trace, HAR, or screenshot burns engineer time and often "fixes" nothing. Cost signal: $1,500-$8,000 in re-run and diagnosis time per incident.
- **Worst case: a retried payment or submit double-charges a customer.** A timeout on a non-idempotent action is not a failed action. Cost signal: $500-$5,000 per incident in refunds, support, and reconciliation.
- **Edge case: a 200 response is a captcha or consent wall, not the page.** Parsers happily extract zero rows from the challenge page and write an empty batch as success; detect known markers before parsing. Cost signal: $500-$5,000 in re-capture and downstream correction per occurrence.
- **Selector drift is silent until someone checks a count.** A class rename can halve the extracted rows without throwing; only a count or schema check makes it visible. Cost signal: $1,000-$10,000 per month of undetected drift.
- **Raising concurrency to "finish faster" gets the IP range blocked.** Recovery usually means proxy rotation or a vendor contract. Cost signal: $2,000-$15,000 cost in proxy and unblocking fees, plus lost days.
- **Cookie or `storageState` leakage is a security incident, not a bug.** A committed state file contains live sessions for a real account. Cost signal: $10,000+ in incident response, rotation, and notification.
- **An agent-browser left unbounded burns budget exploring.** Without a step and cost cap it re-reads the same page and retries dead ends. Cost signal: $300-$3,000 per week of avoidable model usage.
