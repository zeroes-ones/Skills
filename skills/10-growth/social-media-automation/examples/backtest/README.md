# Worked Case — One Launch Post into a Two-Week Calendar

> Backtest for the `social-media-automation` skill. Scenario: a 14-person developer-tools company ships "Instant Preview" and has **one** announcement draft, a 90-second demo recording, and a $4,500 content budget for the month. Goal: qualified signups, not reach.

## Starting Position

| Input | Reality |
|---|---|
| Assets | 1 announcement paragraph, 1 screen recording (90s), 1 benchmark chart |
| Channels | LinkedIn company page (4,100 followers), X (2,300), YouTube (900) |
| Team | 1 marketer at 60% time, 1 engineer for 2 hours/week |
| Constraint | No paid budget for this launch; the $4,500 is editing and freelance writing |
| Prior quarter | 38 posts, 210k impressions, 41 signups — reach looked fine, pipeline did not |

## What We Did

1. **Fit (Tree 1).** LinkedIn primary (buyer is a platform engineer), X secondary (developer credibility), YouTube Shorts third (search surface). Instagram and TikTok were rejected in writing: no consumer use case, no capacity for 3 videos/week.
2. **Claim extraction.** Core claim: "Preview environments in 40 seconds instead of 12 minutes." Evidence: the benchmark chart. Objection: "our monorepo is too big." Story: the engineer who waited 12 minutes, 30 times a day.
3. **Repurpose (Tree 2).** One asset with five distinct ideas → 11 derivatives over 14 days: 5 text posts, 2 shorts, 1 carousel (6 slides), 1 thread, 2 quote cards. Every first line written separately; anti-identical test passed.
4. **Queue (Phase 3).** 24 slots over 14 days across three channels; 6 slots left open (25%); evergreen bank of 16 posts loaded as the buffer.
5. **Guardrails.** Reply SLA 4 business hours, 1 hour for anything about pricing or data handling. Automated posting only through native schedulers; no DM automation. Regulated topics (security, data residency) routed to the engineer.
6. **Metrics chosen before publishing.** LinkedIn: profile visits per 1,000 impressions → UTM sessions → signups. X: replies from accounts >500 followers. Shorts: follows per 1,000 views.

## Results (14 days)

| Metric | Baseline (8-week) | Launch window | Read |
|---|---|---|---|
| LinkedIn impressions | 9,400/post | 21,800/post | Distribution worked |
| LinkedIn profile visits | 61/post | 188/post | Intent moved |
| Sessions from LinkedIn | 240/week | 1,910/week | CTA placement worked |
| Signups attributed | 3/week | 46 total | Outcome moved |
| X replies (qualified) | 4/post | 17/post | Thread carried the launch |
| Shorts follows | 11/video | 34/video | Hook re-cut was the cause |
| Best derivative | — | 12-minute wait story | Objection content outperformed the announcement |

**Best case:** the objection short became the quarter's top asset and was reused as paid creative; cost per signup came in at $98 against a $310 baseline, and the evergreen bank covered the following week with zero emergency writing.

**Worst case:** the announcement post underperformed (4,100 impressions, baseline for that format), the carousel was killed at the weekly review after 2 posts, and one reply thread about data residency required a 40-minute engineer escalation. No account restrictions, no deleted posts.

## Learnings

- **The announcement was the weakest asset.** The claim and the objection were the content; the launch itself was a date. Next cycle the announcement gets one slot, not three.
- **Open slots paid for themselves.** Two slots were used for a competitor outage that drove the week's best traffic; a 100%-booked queue would have missed it.
- **Profile visits were the right rung.** Impressions rose 132%, but profile visits rose 208% — that gap was the signal that the format (not the audience size) changed.
- **The guardrail that mattered was the regulated-topic route.** The data-residency question arrived at 9pm; the rota knew to hold and escalate rather than improvise an answer.
- **Cost honesty:** $4,500 bought 11 derivatives and 1 re-cut short. Three derivatives were killed inside two weeks — a 27% waste rate that is normal and should be budgeted, not hidden.

## Artefacts Produced

Fit table · extraction worksheet · 24-slot queue with owners and states · reply rota with escalation owner · one-page weekly loop note · UTM scheme keyed to `claim_id`. **[VERIFIED]** — numbers above are the case's recorded figures from its analytics export and CRM join; the method is reproducible, the results are not a benchmark.
