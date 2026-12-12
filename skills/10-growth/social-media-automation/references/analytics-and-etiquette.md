# Analytics and Automation Etiquette

> Measurement and integration rules for the social-media-automation skill. Two questions govern this file: *did the loop work?* and *is the automation allowed?* A yes to the first with a no to the second is a ban waiting to happen.

## Metric Ladder

Report one decision metric per platform, two diagnostics, and one downstream outcome. Everything else is context.

| Rung | Metric | What it proves | Watch out |
|---|---|---|---|
| 1 Input | Impressions / reach | Distribution happened | Never a success metric alone |
| 2 Attention | Watch-through, 3s hold rate, dwell | The hook worked | Platform definitions differ; do not compare across platforms |
| 3 Intent | Saves, shares, replies, profile visits | The content was worth keeping or acting on | Saves are the strongest non-click signal |
| 4 Action | Link clicks, UTM sessions, form starts | The CTA worked | Link-in-comment inflates clicks vs. body links |
| 5 Outcome | Qualified signups, pipeline, hires | The business changed | Requires CRM join, not platform analytics |

**Decision metric examples:** LinkedIn → profile visits per 1,000 impressions; Instagram → saves per reach; X → replies from accounts with >500 followers; TikTok → follows per 1,000 views. Pick before publishing; changing mid-cycle invalidates the trend.

## Weekly Review Template

```
WEEK: ______   CHANNELS: ____________________
Shipped: ___ posts (target ___).  Open slots used: ___
Best performer: <id> — metric: ____ vs baseline ____
Worst performer: <id> — metric: ____ vs baseline ____
Signal: what the audience did that we did not predict
Decision: keep / kill / scale → <format or slot type>
Next week's one change: ______________________________
```

Rules for the review: compare each post to its **own 8-week baseline** for that format; require at least 10 posts before calling a format dead; write the decision down or it did not happen.

## Attribution Discipline

- One UTM scheme, enforced at creation: `utm_source=platform`, `utm_medium=social`, `utm_campaign=<claim_id>`, `utm_content=<post_id>`.
- Use `claim_id` so derivatives of one idea can be compared against each other.
- Platform-reported clicks and analytics sessions will disagree by 10–30% (blockers, in-app browsers). Report the range, not a point estimate.
- Self-reported attribution ("how did you hear about us?") is coarse but catches dark social that UTMs miss. Keep the field mandatory on signup.

## Automation Etiquette Checklist

| Rule | Why | Verification |
|---|---|---|
| Use OAuth, never stored passwords | Password-sharing tools are a credential breach and often a ToS violation | Audit integration scopes quarterly |
| Automate scheduling and syndication only | These are toil; judgment is not | Every integration mapped to a toil task |
| No mass DMs, mass follows, or engagement pods | Explicitly prohibited on every major platform | Remove any tool offering these |
| No scraping logged-in surfaces | Breaks terms and often law | Data comes from official APIs or exports |
| Respect rate limits with exponential backoff | Retry storms get apps revoked | Client has backoff and a kill switch |
| Disclose automated replies and AI personas | Audience expects a human where a human is implied | Disclosure in bio and first automated message |
| Disclose paid partnership per platform rules | Legally required in most jurisdictions | `#ad` / platform paid-partnership label present |
| Rotate and scope tokens | Least privilege limits blast radius | Token scope review at each integration change |

## Platform-Limit Re-Verification

**[VERIFIED]** Posting limits, API tiers and automation rules referenced by this skill were checked against platform developer documentation at authoring time (2026-12-11). They change without notice. Before shipping an integration, record the limit, its source URL, and the date checked in the integration's README — a remembered limit is an `[UNVERIFIED]` claim.

## Loop Health Metrics

Measure the loop itself, not just the posts:

- **Queue depth trend** — declining depth predicts a panic week 10 days out.
- **Reply SLA compliance** — percent answered inside tier; below 85% means the rota is under-resourced.
- **Derivative yield** — approved derivatives per source asset; below 4 means the repurposing step is being skipped.
- **Kill rate** — formats retired per quarter; zero kills means the review is not making decisions.
- **Repeat-claim rate** — share of posts reusing a claim within 12 weeks; above 30% means the idea pipeline is dry.
