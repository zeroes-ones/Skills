# Scheduling and Queue Design

> Queue mechanics for the social-media-automation skill. The queue is a risk instrument: it converts "we need content today" into "we refill on Thursday". Treat depth and open slots as hard constraints.

## Slot Taxonomy

Name every slot by intent, not by date. A calendar of intents is re-fillable; a calendar of announcements accumulates debt.

| Slot type | Share of queue | Job | Example |
|---|---|---|---|
| Teach | 30% | Give away a reusable method | "How we cut X from 14 days to 3" |
| Prove | 20% | Evidence: case, number, demo | Customer result with permission |
| Point of view | 15% | A defensible opinion | "Most dashboards are accountability theatre" |
| Community | 15% | Reply, feature, celebrate users | Repost with substantive comment |
| Offer | 15% | Product or event, explicit CTA | Launch, webinar, changelog |
| Open | 5–20% | Reactive capacity | Unfilled by design |

If offers exceed 30% for two consecutive weeks, reach will decay before the report shows it. Rebalance toward teach/prove.

## Depth and Refill Rules

- **Minimum depth:** 7 calendar days of approved posts per active channel.
- **Comfort depth:** 14 days for evergreen channels, 3–5 days for news-reactive channels.
- **Open slots:** at least 20% of the next 14 days, never fewer than 3 slots.
- **Refill trigger:** depth < 7 days on any morning → that day's work is refill, not new campaigns.
- **Freeze rule:** during a launch week, launch derivatives may occupy at most 60% of slots; the remainder protects teaching cadence and reactive capacity.

## Queue File Schema

Keep the queue in a single source of truth — a sheet, a table, or a YAML file — not in the scheduler's UI. The scheduler is a delivery mechanism; the queue is the record.

| Field | Type | Rule |
|---|---|---|
| `id` | string | Stable; used in analytics and incident logs |
| `publish_at` | ISO 8601 + timezone | Never omit the timezone; store in UTC plus local display |
| `platform` | enum | Exactly one per row |
| `format` | enum | text / carousel / short / long-video / thread / pin |
| `claim_id` | string | Groups derivatives of one idea |
| `hook` | text | First 8 words; must be unique across `claim_id` |
| `cta` | enum | none / reply / link / follow / register |
| `owner` | person | Accountable for accuracy, not for clicking publish |
| `approval` | enum | draft / reviewed / approved / scheduled |
| `regulated` | bool | True forces human review (R5) |
| `status` | enum | queued / published / paused / killed |

## Timezone and Duplication Rules

- Store publish times in UTC; display in the audience's dominant timezone. A "9am post" with no timezone is a bug report waiting to happen.
- Enforce a **14-day duplicate window** per platform: same hook, same media, or same claim-with-same-angle cannot repeat inside it.
- Evergreen recycling is allowed after 8–12 weeks, and only with a rewritten hook and fresh media crop.
- For multi-region audiences, stagger by timezone rather than posting the same unit three times in one hour.

## The Pause Procedure (Write It Before You Need It)

1. **Who:** one named switch-holder plus a backup; both can pause without asking.
2. **How:** a single scheduler-level "pause all" action, plus a documented manual stop for any integration that posts outside the scheduler.
3. **Scope:** pause the affected channel by default; pause all channels if the event is company-wide.
4. **Communication:** notify the channel owner and the escalation owner in one message with the reason and the review time.
5. **Resume:** only after a named human confirms the queue has been re-read for stale or insensitive posts. Re-read every item, not just the next one.

**Drill quarterly:** pause the queue, time the execution, and record it. A pause procedure that takes 20 minutes is not a pause procedure.

## Scheduling Tool Notes

- Prefer platform-native schedulers for the first post of a new format; third-party schedulers occasionally drop native features (polls, collabs, first-comment links).
- Any tool that requires your password instead of OAuth is a credential risk — refuse it.
- Keep a 24-hour export of the queue outside the tool so a tool outage does not erase the calendar.
