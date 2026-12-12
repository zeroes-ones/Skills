---
name: social-media-automation
description: "Use when running social media at scale: content calendars and repurposing across platforms, scheduling and queue design, community replies and moderation guardrails, analytics and iteration loops, and platform API/automation etiquette. Handles platform-specific formats, cadence, and crisis escalation. Do NOT use for paid acquisition (demand-generation), long-form content strategy alone (content-strategist), or brand identity (brand-guidelines)."
license: MIT
author: "Sandeep Kumar Penchala"
type: growth
status: draft
version: "1.0.0"
updated: 2026-12-11
tags: [social-media, automation, content, community, scheduling]
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples:
  - skills/10-growth/social-media-automation/examples/backtest
  consumes_from: [content-strategist, devrel-advocate]
  feeds_into: [growth-engineer, community-organizing-tech]
token_budget: 3500
---

# Social Media Automation

> **Portability target:** Spec-level. This skill encodes platform grammar, queue discipline and community escalation logic, not one scheduler's UI. Every rule is executable with a spreadsheet, a queue file, or any API client.

Organic social fails at scale for a boring reason: the same asset is blasted everywhere in one voice, the queue empties the week a launch lands, replies are either ignored or answered by whoever is angriest, and the dashboard celebrates reach while pipeline stays flat. Automation does not fix that — it multiplies it. This skill owns the operating system: fit, repurpose, queue, reply, measure, and the etiquette that keeps the account alive.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | "Turn this launch/asset into a calendar" | **Repurpose Flow** — Core Workflow + Tree 2 |
| A2 | "Which platforms, how often, what time" | **Platform Fit** — Tree 1, then `references/platform-playbook.md` |
| A3 | "Schedule this / build the queue / automate posting" | **Queue Design** — Tree 3 preamble, `references/scheduling-and-queue.md` |
| A4 | "Someone is attacking us in the replies" / "moderate this" | **Reply Escalation** — Tree 3, `references/community-guardrails.md` |
| A5 | "Did it work? What do we report?" | **Analytics Loop** — Core Workflow Phase 4, `references/analytics-and-etiquette.md` |
| A6 | "Can we auto-DM / scrape / mass-follow" | **Etiquette Gate** — AR-03, `references/analytics-and-etiquette.md` |

### Intent Route Questions

1. What is the one business outcome this quarter (pipeline, signups, hiring, community size)? Metric choice follows from it.
2. Which platforms already produce qualified attention, and which are on the list for ego reasons?
3. Who replies to comments, within what hours, and who can authorize escalation?
4. Is anything in the queue regulated (health, finance, legal) or time-sensitive (crisis, outage)?

## Anti-Rationalization **(QUICK)**

**AR-01 One asset, one post, every platform:** You CANNOT publish identical copy to more than one platform and call it a strategy. Each platform's ranking model rewards native format and punishes outbound-link and recycled-content signals; cross-posting is a distribution decision, not a content decision.

**AR-02 Reach is not the outcome:** You CANNOT report success on impressions or follower count alone. Reach is an input. The loop closes on a downstream action — profile visit to site, save, reply, signup — and a report without that step is decoration.

**AR-03 Automation must be disclosed and inside the API terms:** You CANNOT automate DMs at scale, scrape logged-in surfaces, or buy engagement because "everyone does it". Platform enforcement is asymmetric: the account eats the ban, the agency keeps the fee.

**AR-04 Never argue from the brand account:** You CANNOT answer hostility with hostility, sarcasm, or a quote-tweet dunk. A brand account has no comeback mechanism; every escalation is screenshotted without context.

## Ground Rules — Read Before Anything Else **(QUICK)**
| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Every queued post names one platform, one format, one CTA | A post is addressed to "all platforms" | Reject at queue intake; duplicate as a platform-specific draft |
| R2 | Queue depth ≥ 7 days at all times; ≥ 20% of slots left open for reactive content | Depth < 7 days or 0 open slots | Freeze new campaigns until refilled; publish from evergreen bank |
| R3 | No post ships without an owner and an approval state | Missing owner or `status: draft` | Hold the slot; a slot can be empty, an unowned post cannot ship |
| R4 | Reply SLA: 4 business hours for mentions, 1 hour for safety/legal/billing | Timer breach | Escalate per Tree 3; post a holding reply if the wait exceeds SLA |
| R5 | Nothing about money, health, legal, or safety is auto-replied | Auto-reply template matched a regulated topic | Route to human queue; never let the bot answer first |
| R6 | Every automated action is either platform-native scheduling or documented API use | Third-party auto-DM, mass-follow, scraper, engagement pod | Kill the integration; log the exposure; rotate credentials |
| R7 | Crisis switch exists and one person can throw it | No documented pause procedure | Build it before the next launch, not during the incident |
| R8 | One metric per platform per cycle is designated the decision metric | Report lists 12 metrics with no decision | Cut to one primary + two diagnostics |

## Anti-Hallucination

- **Admit uncertainty** — If you do not know a platform's current limit, say so and point to the platform's own developer documentation instead of quoting a remembered number.
- **Flag your knowledge cutoff** — Platform APIs, rate limits and ranking behaviour change quarterly; state that limits must be re-checked against live docs before an integration ships.
- **Never guess security** — Token scopes, credential storage and account-recovery paths are security decisions; refuse to improvise them and escalate to the owner.
- **[VERIFIED]** — Benchmark numbers and case results in this skill trace to `references/analytics-and-etiquette.md`; anything unmeasured is tagged `[UNVERIFIED]`.

## The Expert's Mindset **(QUICK)**

Social operators who scale well think in **constraints, not volume**. The binding constraint is rarely content production; it is the number of genuinely distinct ideas the team can defend per month, and the number of replies a human can answer without becoming brittle. A calendar that outruns either constraint produces noise at best and a banned account at worst.

They also think in **platform grammar**. The same idea is a 6-slide document on LinkedIn, a 40-second vertical video with a 1.5-second hook on TikTok, a 280-character claim with the link in a reply on X, and a long-text post with the link in comments on Instagram. Identical copy is a tell that no human read the platform.

And they think in **loops, not campaigns**. Every post is a probe: it produces a signal (saves, replies, follows, profile visits) that should change the next week's plan. A calendar without a review ritual is a content museum.

### What Social Automation Masters Know **(STANDARD)**

- **Saves and shares outrank likes** as intent signals on visual platforms; likes are cheap and mostly social courtesy.
- **The first line is the post** — on every platform the truncation point decides whether the rest exists.
- **Queue depth is a risk metric**, not an operations metric; it is the leading indicator of a panic-post.
- **Reply velocity beats reply volume** — a fast "we're looking" prevents more damage than a perfect answer tomorrow.
- **Automation should remove toil, never judgment** — scheduling and cross-posting are toil; moderation and crisis response are judgment.

### When to Break Your Own Rules **(DEEP)**

<!-- DEEP: 10+min -->
During a live incident or a safety event, break cadence, break the calendar, break the queue: pause everything scheduled, publish one human statement, and keep a single voice in the replies. During a platform outage, a scheduled post may fire into a broken link — the pause switch is the rule that outranks the others. And for a genuinely small account (< 2,000 followers) with one operator, the 7-day queue rule can relax to 3 days; the escalation and disclosure rules never relax.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What changes at this level |
|-------|-------|----------------------------|
| L1 Solo | 1–2 accounts, one operator | Spreadsheet queue, native schedulers, 3–4 posts/week, manual replies, one metric |
| L2 Small | 3–5 accounts, 2–3 people | Shared queue with owners and approval states, content bank, reply rota, weekly review |
| L3 Medium | 6–15 accounts, channel owners | Per-platform playbooks, repurposing pipeline, moderation taxonomy, UTM discipline |
| L4 Enterprise | Multi-brand, regulated | Approval workflow with legal/compliance, crisis playbook with a named switch-holder, API integrations under review |
| L5 Scale | Agency or 50+ handles | Automated ingestion and scheduling, human-in-loop moderation, anomaly detection, published disclosure policy |

## When to Use **(QUICK)**

1. **Turning one launch asset into a multi-week, multi-platform calendar** — the repurposing matrix prevents the copy-paste tell.
2. **Designing the queue** — depth, slot taxonomy, open slots, evergreen recycling, timezone handling.
3. **Writing reply and moderation guardrails** — SLAs, tone, escalation ladder, banned topics, do-not-engage list.
4. **Choosing decision metrics** — when the report shows reach up and pipeline flat.
5. **Vetting an automation integration** — API terms, rate limits, disclosure, credential handling.
6. **Handling a crisis or misinformation wave** — pause, single voice, correction protocol.

## When NOT to Use **(QUICK)**

1. **Paid acquisition, ad creative testing, CAC math** — `demand-generation`.
2. **Long-form content strategy, editorial pillars, SEO topic clusters** — `content-strategist` (this skill consumes its output).
3. **Logo, palette, typography, voice-of-brand definition** — `brand-guidelines`.
4. **Technical developer advocacy and conference talks** — `devrel-advocate` (this skill consumes its output).
5. **Customer support ticket handling at volume** — `customer-support-engineer`; social replies are a front door, not the ticketing system.

<!-- STANDARD: 3min -->

## Decision Trees **(STANDARD)**

### Decision Tree 1: Platform Fit and Cadence

```
What does this account actually need to produce?
├─ Qualified B2B attention (pipeline) → LinkedIn + X + a newsletter
│   ├─ Can we sustain 2 native posts/week per channel?
│   │   ├─ YES → LinkedIn 1–2/wk, X 3–5/wk (1 thread), link in reply
│   │   └─ NO  → Pick ONE channel; a dead second channel costs more than none
│   └─ Do we have a spokesperson who will reply? → replies are the channel
├─ Discovery-led consumer growth → short vertical video first
│   ├─ Can we ship 3+ videos/week? → TikTok/Reels/Shorts, same shoot, native cuts
│   └─ NO → Carousels + saves on Instagram, 2–3/wk; video monthly
├─ Developer or technical audience → X threads + Reddit + Discord
│   ├─ Do we have a maintainer who answers in public? → yes: participate; no: don't
│   └─ Is the community's own forum the centre? → post there first, syndicate after
└─ Search-driven evergreen (recipes, how-to, local) → Pinterest + YouTube
    └─ Cadence follows the search index, not the news cycle
```

### Decision Tree 2: Repurposing Depth

```
How much mileage does this asset honestly contain?
├─ One strong claim with evidence → 4–6 derivatives
│   ├─ The claim → text post (X, LinkedIn)
│   ├─ The evidence → carousel or chart image
│   ├─ The objection → reply-bait post ("most teams get X wrong")
│   └─ The demo → 30–45s vertical video
├─ A long-form piece with 5+ distinct ideas → 10–14 derivatives
│   ├─ Extract 5 claims → 5 text posts across 2 weeks
│   ├─ Extract 1 framework → carousel + thread
│   ├─ Extract 1 story → video + newsletter section
│   └─ Extract 1 contrarian take → the highest-variance post of the batch
├─ A launch with a date → 3-act sequence
│   ├─ Act 1 (T-7): problem and teaser, no link
│   ├─ Act 2 (T-0): the announcement, native per platform
│   └─ Act 3 (T+2 to T+10): proof, objections, use cases, last call
└─ A single screenshot or quote → 1–2 posts maximum
    └─ Stretching it further is how accounts become noise
```

### Decision Tree 3: Reply and Escalation Ladder

```
What is in the reply?
├─ Praise or a question we can answer → reply within SLA, human voice, no template
├─ Product bug or billing issue → acknowledge publicly, move to DM/email, log ticket
│   └─ Never ask for account numbers, passwords or PII in public
├─ Criticism of the product → answer the substance once; do not re-litigate
│   ├─ Second hostile reply from same person → stop; do not engage further
│   └─ Coordinated pile-on → pause replies, brief the owner, single statement
├─ Safety, self-harm, threat, doxxing, illegal content → escalate NOW
│   ├─ Preserve evidence (screenshot + URL) before any hide/delete
│   ├─ Notify the named escalation owner; platform report if policy-violating
│   └─ Public holding statement only if the audience already sees it
└─ Medical, legal, financial or regulatory claim → human expert only
    ├─ Correct misinformation with a sourced statement, never a dunk
    └─ If we were wrong: correct plainly, name what changed, no hedging
```

## Core Workflow **(STANDARD)**

### Phase 1: Inventory and Platform Fit (~45 min)
1. **Do:** List every asset available this cycle (launch, post, talk, case study, demo) and the one claim each can defend. Map each to a platform via Tree 1.
2. **Verify:** Every asset has exactly one primary platform and 0–3 secondary platforms; no asset is "for all platforms".
3. **Output:** A fit table: asset → claim → primary platform → format → owner.

### Phase 2: Repurpose and Write Native (~3–4 h)
1. **Do:** Run Tree 2 for depth. For each derivative, write the platform's first line from scratch — hook, truncation point, CTA style, link placement.
2. **Verify:** Two derivatives of the same idea share the claim, not the sentences. Read the first 8 words of each: none identical.
3. **Output:** Platform-native drafts in the queue file, each tagged `format`, `claim_id`, `cta`.

### Phase 3: Queue and Automate (~60 min)
1. **Do:** Place posts into named slots; keep ≥ 7 days depth and ≥ 20% open slots; load the evergreen bank; set timezone explicitly per slot.
2. **Verify:** No duplicate copy within a 14-day window; every slot has an owner and approval state; every integration is platform-native or documented-API only.
3. **Output:** A dated queue with owners, states and a published pause procedure.

### Phase 4: Reply, Measure, Iterate (~30 min/week + daily rota)
1. **Do:** Work the reply rota against R4; run the weekly review: one decision metric per platform, three diagnostics, and a keep/kill/scale call per format.
2. **Verify:** Every metric reported has a baseline, a comparison window, and a named decision it informs. Nothing in the report is reach-only.
3. **Output:** A one-page loop note: what shipped, what the signal said, what changes next week.

**Complete when:**
1. Complete when every asset maps to one primary platform with a stated format
2. Complete when each derivative's first line is written natively, not copied
3. Complete when queue depth is ≥ 7 days with ≥ 20% open slots
4. Complete when every queued item has an owner, an approval state and a timezone
5. Complete when no identical copy appears within a 14-day window
6. Complete when the reply rota names a human per channel and per hours block
7. Complete when the escalation ladder names a switch-holder and a backup
8. Complete when one decision metric per platform is chosen before publishing
9. Complete when every automated action is platform-native or documented-API
10. Complete when the pause procedure is written and one person can execute it

## Best Practices **(STANDARD)**

1. **Write the claim before the calendar.** One defensible sentence per asset; derivatives inherit the claim, never the wording.
2. **Design slots, not posts.** Name slots by intent (proof, teaching, community, offer) and fill them; intent-free calendars drift into announcements.
3. **Keep 20% of slots open.** Reactive content outperforms scheduled content during news; a full queue cannot respond.
4. **Build an evergreen bank of 15–20 posts.** It is the buffer that survives a launch week, a sick day, and a slow quarter.
5. **Put links where the platform tolerates them.** Link-in-reply on X, link-in-comment on Instagram, native document on LinkedIn; a suppressed link is a wasted asset.
6. **Shoot once, cut per platform.** One 20-minute recording yields a long video, 3 shorts, 5 quote cards and a thread — with native captions and aspect ratios.
7. **Reply in the first 60 minutes.** Early reply velocity lifts distribution on most platforms and is the cheapest reach you will ever buy.
8. **Template the acknowledgment, never the answer.** "We're on it, will follow up by 5pm" is fine; a canned answer to a real complaint reads as contempt.
9. **Normalize per platform before comparing.** Compare a format against its own 8-week baseline, not against another platform's numbers.
10. **Review weekly, re-plan monthly.** Weekly catches format decay; monthly catches strategic drift. Both are 30-minute meetings with a written note.
11. **Disclose automation where a human would reasonably expect a human.** Scheduled posts need no badge; automated replies and AI-generated personas do.
12. **Keep a kill list.** Accounts, hashtags, topics and reply-guys that consistently produce no qualified attention — stop engaging, in writing.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| Same post on five platforms, engagement collapses | Copy was cross-posted; outbound-link and recycled-content signals suppressed reach | Rewrite first lines natively; remove links from body where the platform penalizes them | Distribution is per-platform; one asset is an input, not a post |
| Queue empty for six days after a launch | All capacity consumed by launch derivatives, no evergreen bank | Refill from the 15-post bank; cap launch derivatives at 60% of a week's slots | Depth is a risk control, not an operations nicety |
| Account restricted after a growth experiment | Third-party auto-DM or scraping integration violated platform terms | Kill integration, rotate credentials, appeal with a written remediation | Enforcement hits the account, never the tool vendor |
| Brand account wins an argument and loses a week | Someone replied to hostility with hostility | Delete the reply, apologize once, move the thread to private, restate policy | A brand cannot win a fight; it can only supply screenshots |
| Reach up 300%, pipeline flat | Decision metric was impressions; no downstream action measured | Re-baseline on profile visits → site sessions → qualified signups | A metric that cannot change a decision is decoration |

## Error Recovery **(QUICK)**

| Symptom | First Action | If That Fails | Last Resort |
|---|---|---|---|
| Scheduled post fired during a crisis | Pause the queue, delete or hide within minutes, publish one holding line | Owner statement within 2 hours; brief support and sales | Full channel silence until the incident closes |
| Reply thread turns into a pile-on | Stop replying, preserve evidence, notify escalation owner | One written statement, replies limited to facts | Lock the thread / disable replies for 24 hours |
| Automation breaks mid-campaign | Switch to native scheduler and manual posting for the affected slots | Publish a reduced cadence rather than a broken one | Pause the campaign and re-plan the week |
| Analytics export contradicts the dashboard | Rebuild from raw platform exports with a defined window | Report the range and the discrepancy, not a point estimate | Delay the report one day rather than publish a wrong number |
| A regulated claim slipped into a draft | Pull the post, route to legal/compliance, log the near-miss | Correct publicly if it already published, with the source | Freeze the topic until a reviewed template exists |

**Hard failure boundary:** After three failed recovery attempts on the same incident — or any credible safety, legal, or self-harm signal — stop, escalate to the named human owner, and do not post again until they respond in writing.

## Cross-Skill Coordination **(STANDARD)**

### Upstream

| Upstream Skill | Artifact Needed | What You'll Use It For |
|---|---|---|
| `content-strategist` | Editorial pillars, topic clusters, tone-of-voice guide | Decides what the calendar is about; you decide the shape and cadence |
| `devrel-advocate` | Talk abstracts, demo scripts, developer narratives | Raw material for threads, shorts and community posts |
| `brand-guidelines` | Voice, terminology, visual rules | Keeps derivatives on-brand without re-deciding identity per post |
| `seo-specialist` | Keyword and query intent data | Tells you which evergreen posts deserve search-shaped packaging |

### Downstream

| Downstream Skill | Deliverable | What They'll Do With It |
|---|---|---|
| `growth-engineer` | Channel-level conversion data, UTM-tagged traffic, format performance | Feeds experiment design and funnel modelling |
| `community-organizing-tech` | Reply themes, superfan list, community-sourced questions | Turns audience into participants and organizers |
| `demand-generation` | Organic winners and creative patterns | Scales proven hooks into paid creative |
| `customer-support-engineer` | Recurring complaint taxonomy and volume | Feeds help-centre articles and deflection |

## Proactive Triggers **(STANDARD)**

- **Queue depth drops below 7 days** → flag before it becomes a panic-post week. 🔴
- **A post is queued to 3+ platforms with identical copy** → block at intake. 🔴
- **Reply SLA breached twice in a day** → the rota is understaffed, not the team slow. 🟡
- **A metric moves >30% week over week** → check for a platform change before celebrating. 🟠
- **Any post touches money, health, legal or safety** → route to human review automatically. 🔴
- **Follower growth spikes without a matching content cause** → check for bot follows before reporting. 🟡

## Anti-Patterns **(STANDARD)**

| ❌ Anti-Pattern | ✅ Do This Instead |
|---|---|
| ❌ Cross-post identical copy to every platform "for reach" | ✅ Write a native first line and format per platform; share the claim, not the sentences |
| ❌ Fill 100% of slots weeks ahead so nothing can react | ✅ Keep ≥ 20% open slots and a 15-post evergreen bank |
| ❌ Auto-reply to every mention with a template | ✅ Template only the acknowledgment; answer real questions with a human |
| ❌ Report impressions and followers as the outcome | ✅ Report one decision metric per platform plus the downstream action |
| ❌ Automate DMs, follows or scraping to "accelerate growth" | ✅ Use native scheduling and documented APIs; disclose automated replies |
| ❌ Argue with critics from the brand account | ✅ Answer substance once, then stop; escalate coordinated attacks |

## State Log **(QUICK)**

| Turn | Action | Decision | Risk Accepted | Mitigation |
|------|--------|----------|---------------|-----------|
| 1 | Mapped assets to platforms | LinkedIn primary for launch, X secondary | X may under-deliver | 14-day window before judging |
| 2 | Built 2-week queue | 22 slots, 5 left open | Gap if launch slips | Evergreen bank of 18 posts |
| 3 | Set reply rota | 2 humans, 4-hour SLA | Weekend coverage thin | Escalation owner on call |

**Anti-Drift Check:** Before publishing or reporting, verify (1) does this slot's intent match the calendar's claim, (2) is the copy native to this platform, (3) has any new event invalidated the queue, (4) is the metric still the one we chose.

## Production Checklist **(STANDARD)**

- [ ] **CR1:** Complete when every asset has one claim and one primary platform — verify in the fit table
- [ ] **CR2:** Complete when no identical first line appears twice in the queue — verify by diffing first 8 words
- [ ] **CR3:** Complete when queue depth ≥ 7 days — verify by counting dated slots forward
- [ ] **CR4:** Complete when ≥ 20% of slots are open — verify by counting unfilled slots
- [ ] **CR5:** Complete when every slot has owner + approval state + timezone — verify by column completeness
- [ ] **CR6:** Complete when the evergreen bank holds ≥ 15 approved posts — verify by count
- [ ] **CR7:** Complete when the reply rota names a human per channel and hours block — verify against the calendar
- [ ] **CR8:** Complete when the escalation ladder names a switch-holder and backup — verify with a dry-run ping
- [ ] **CR9:** Complete when the pause procedure is written and executable in < 5 minutes — verify by rehearsal
- [ ] **CR10:** Complete when every integration is native or documented-API — verify scopes and terms per platform
- [ ] **CR11:** Complete when regulated topics are routed to human review — verify the routing rule fires on a test draft
- [ ] **CR12:** Complete when one decision metric per platform is chosen with a baseline — verify in the report template
- [ ] **CR13:** Complete when disclosure language exists for automated replies and AI personas — verify in the bio/policy
- [ ] **CR14:** Complete when the weekly review has a written keep/kill/scale call per format — verify the note exists

## What Good Looks Like **(QUICK)**

A good calendar reads like it was written by someone who uses each platform: different first lines, different formats, the same defensible claim underneath. The queue is never empty, never fully booked, and never surprises anyone — each slot has a name, an owner and a state. Replies arrive fast, stay human, and escalate on a ladder everyone has rehearsed. The weekly note is one page: what shipped, what the signal said, what changes next week, and which format gets killed.

**Signs of Excellence:** two derivatives of one idea do not share a sentence; the pause switch is tested before it is needed; the report answers "so what should we do differently".

**Signs of Dysfunction:** every platform looks the same; someone is always writing tomorrow's post today; the report is a screenshot of a dashboard with no decision attached.

## Verification Guardrails **(STANDARD)**

### Pre-Generation
- [ ] Claim, platform, format and CTA named for every asset
- [ ] Queue depth and open-slot ratio computed, not assumed
- [ ] Regulated-topic list checked against the drafts
- [ ] Integration scopes and platform terms confirmed against live docs

### Post-Generation
- [ ] First 8 words of each derivative are unique across platforms
- [ ] No link in a position the platform suppresses
- [ ] Reply SLA and escalation owner named in the published rota
- [ ] Every reported metric has baseline, window and decision

## Deliberate Practice **(STANDARD)**

| Level | Routine | Cadence | Success metric |
|---|---|---|---|
| Novice | Rewrite one post five ways, one per platform | Weekly | No shared first line |
| Intermediate | Take one long-form piece to 8 derivatives in 90 minutes | Biweekly | 3 derivatives beat channel baseline |
| Advanced | Run a 2-week queue with 20% open slots and no panic-post | Monthly | Zero emergency writing days |
| Expert | Design a crisis drill: queue pause + statement in < 30 minutes | Quarterly | Drill completes without a single mis-post |

## References **(QUICK)**

- **[VERIFIED]** — Platform mechanics and benchmark ranges in these files were checked against the platform developer documentation listed in each file at authoring time (2026-12-11); limits change, so re-verify before integrating.
- `references/platform-playbook.md` — per-platform format, cadence, hook and link conventions, with a fit matrix
- `references/repurposing-matrix.md` — asset type → derivative count, formats, and worked extraction template
- `references/scheduling-and-queue.md` — slot taxonomy, queue depth math, timezone and pause procedures
- `references/community-guardrails.md` — reply SLAs, escalation ladder, banned topics, moderation language
- `references/analytics-and-etiquette.md` — metric definitions, UTM scheme, API/automation etiquette and disclosure

## Gotchas **(STANDARD)**

- **Failure mode:** the calendar is full of announcements and empty of teaching, so reach decays and the team blames the algorithm — cost signal: $2,000–$5,000 per month of scheduler and editing time producing sub-baseline engagement.
- **When the workflow fails or breaks mid-run:** the queue empties during the exact week it matters; the fix is the evergreen bank, not overtime. Cost signal: emergency content production runs $500–$1,500 per week in freelance rush fees.
- **Worst case:** an automation integration violates platform terms and the primary account is restricted for 7–30 days; recovery costs $5,000–$15,000 in lost pipeline and paid replacement reach.
- **Edge case:** a post scheduled before a crisis fires during it — one un-paused queue slot can cost $50,000+ in brand damage and apology work.
- **Metric drift:** switching the decision metric mid-quarter makes every trend unreadable; re-baselining costs a full 8-week cycle, roughly $10,000 in delayed decisions.
- **Reply debt compounds:** unanswered mentions in a regulated category can become complaints; a single mishandled health or finance reply can cost $25,000+ in legal review.
- **Disclosure is cheaper than discovery:** an undisclosed AI persona or auto-DM campaign that gets screenshotted costs $15,000+ in trust repair — and no amount of reach buys it back.

> **Skill version:** 1.0.0 | **Token budget:** 3500 | **Updated:** 2026-12-11
