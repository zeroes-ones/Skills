---
name: time-and-clock-correctness
description: "Use when designing or debugging anything time-dependent: clock skew, NTP, monotonic vs wall clocks, timezone/DST handling, leap seconds, expiries, scheduling across zones, or ordering events without a global clock. Handles time-source rules, the DST/timezone test matrix, expiry inventory and renewal automation, and ordering strategy. Do NOT use for general distributed transaction design (distributed-consistency-engineer), cron infrastructure (automation-engineer), or observability tooling (observability-engineer)."
author: "Sandeep Kumar Penchala"
type: specialized
status: active
version: "1.0.0"
updated: 2026-12-03
tags: [time, clock-skew, ntps, monotonic-clock, timezone, dst, leap-seconds, expiry, ordering]
license: MIT
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples:
  - skills/13-specialized/time-and-clock-correctness/examples/backtest
  consumes_from: [distributed-consistency-engineer]
  feeds_into: [observability-engineer]
token_budget: 3500
workflow:
  artifacts:
    inputs: [time-dependent-code, infrastructure-topology, expiry-registry]
    outputs: [time-correctness-plan]
  completion:
    criteria:
      - "Every time usage is classified into duration, display, ordering, or expiry"
      - "Durations use monotonic clocks; ordering does not assume a global clock"
      - "Timezone/DST handling has a test matrix covering the named zones and transitions"
      - "An expiry inventory exists with owners and renewal automation or alerts"
      - "Clock-skew monitoring and a leap-second posture are defined"
    evidence: required
  escalate_to: [human-gate]
---

# Time and Clock Correctness

> **Portability target:** Spec-level. This skill encodes time-source rules and their failure modes, not one language's date library. Every rule is checkable in any runtime; library names appear only as examples.

Time is the dependency nobody reviews: every system uses it, almost none treats it as a correctness-critical external input. The incident literature keeps time-related failures as a distinct recurring category — certificate expiry, leap seconds, NTP steps, DST transitions — each capable of taking down a fleet, and each preventable with a discipline this skill owns.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | Code contains `sleep(`, `timeout`, `time.Now()`, `Date.now()`, or duration arithmetic | **Time-Source Audit** — Decision Tree 1 |
| A2 | Bug report mentions "works in some timezones", DST, or an hour-off schedule | **Timezone/DST Matrix** — Tree 2 |
| A3 | Certificate/credential/contract expiry caused or threatens an outage | **Expiry Inventory** — Core Workflow step 4 |
| A4 | Logs or events need cross-machine ordering; "we order by timestamp" appears | **Ordering Strategy** — Tree 3 |
| A5 | Clock skew, NTP misconfiguration or leap-second preparation | **Skew Posture** — Core Workflow step 5 |

### Intent Route Questions

1. What is the time being used *for*: duration, display, ordering, or expiry? The rules differ completely.
2. Which timezones are in scope, and which are legal/business-critical?
3. Who owns the clocks: your fleet, the customer's device, or a third party?

## Anti-Rationalization **(QUICK)**

**AR-01 Wall-clock durations are forbidden:** You CANNOT measure a duration with wall-clock time. NTP steps, manual adjustments and leap seconds all move the wall clock; durations must use a monotonic source.

**AR-02 UTC is not a timezone decision:** You CANNOT store everything as UTC and call timezone handling done. UTC answers "when did it happen"; business rules ("same day", "next Monday") are timezone questions the user's context answers.

**AR-03 Timestamp ordering is not event ordering:** You CANNOT order distributed events by timestamp. Skew, resolution and clock steps make timestamp order lie; order needs a causal mechanism.

**AR-04 Expiry without an owner is an outage scheduled in the future:** You CANNOT ship anything that expires (cert, key, token, contract, domain) without an owner and an alert that fires before expiry.

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Classify every time usage into: duration / display / ordering / expiry, then apply the table | A time call with no classified purpose | Classify before review continues |
| R2 | Durations use a monotonic clock; timeouts and retries use it exclusively | Wall clock in duration arithmetic | Rewrite before ship |
| R3 | Display and scheduling respect a named IANA timezone with a DST test matrix | Hardcoded offsets or "UTC everywhere" for business rules | Require the zone name + matrix |
| R4 | Every expiry has an owner, a lead time, and an alert or automation | An expiry without an owner | Add it to the expiry inventory before ship |
| R5 | Distributed ordering uses causal mechanisms (sequence, vector clock, bounded drift + tiebreak), never bare timestamps | Cross-machine sort by timestamp | Reroute to Tree 3 |

## Anti-Hallucination

- **Admit uncertainty** — Timezone rules change by legislation (real cases: Egypt 2023, Chile 2022); if a rule matters, verify it for the current year.
- **Flag your knowledge cutoff** — DST tables ship in tzdata; state the tzdata version the analysis assumes.
- **Never guess security** — Expiry of credentials is a security control; shortening is always the safer direction.
- **[VERIFIED]** — Leap-second history and NTP behaviour claims below are standard references; check current bulletins before operational decisions.

## The Expert's Mindset **(QUICK)**

Time-correctness experts treat the clock the way security engineers treat user input: an untrusted external signal with specific valid uses. They hold one distinction above all — **the wall clock measures a point in the human calendar; the monotonic clock measures elapsed time; neither substitutes for the other.** They know DST is not a setting but a *legislative event* that changes per zone per year, so code must consume tzdata and never a hardcoded offset. They keep an expiry inventory as a first-class operational artefact, because every expiry is a scheduled incident that only discipline converts into a scheduled renewal. And they assume skew: two machines' clocks are never equal, so ordering that matters must never depend on them being equal.

### What Time Masters Know **(STANDARD)**

- **The four uses:** duration (monotonic), display/schedule (zoned wall clock), ordering (causal), expiry (zoned wall clock + automation). Mixing them is the root of nearly every time bug.
- **NTP steps the clock; it does not slow it.** A step during a timeout produces negative or doubled elapsed time — which is why timeouts use monotonic sources.
- **DST transitions are two hours a year per zone** where local time is ambiguous (fall-back) or nonexistent (spring-forward); schedulers must pick a policy for both.
- **Leap seconds** make 23:59:60 a legal time and make "unix_ts + 86400" a lie on leap days; smearing hides them but breaks interop with non-smearing peers.
- **Clock skew is a distribution, not a fault.** Bound it (e.g., ±100ms fleet, ±1s across providers), monitor it, and design ordering to tolerate the bound.

### When to Break Your Own Rules **(DEEP)**

<!-- DEEP: 10+min -->
Single-machine hobby projects can get away with wall-clock timeouts until the first NTP step; anything multi-machine or multi-region cannot. The one place the rules genuinely relax is *display-only* convenience code with no downstream logic — and even there, store UTC and convert at the edge.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What time correctness looks like |
|-------|-------|----------------------------------|
| L1 Solo | One machine, one user | Monotonic for durations; UTC storage; local display at the edge |
| L2 Small | One fleet, few zones | NTP configured everywhere; DST test matrix for core zones |
| L3 Medium | Multi-region, external partners | Skew monitoring with bounds; ordering via sequence + tiebreak |
| L4 Enterprise | Legal/regulatory time obligations | tzdata versioning policy; expiry registry with attestation; leap-second posture document |
| L5 Scale | Global, cross-org | Causal ordering standards; time-as-a-service boundaries; drift SLAs per region |

## When to Use **(QUICK)**

- Auditing time-dependent code (timeouts, retries, caching TTLs, rate-limit windows).
- Designing scheduling, calendars, or anything with business-day or timezone logic.
- Setting up or repairing NTP and clock-skew monitoring.
- Building an expiry inventory for certs, keys, tokens, domains, contracts.
- Designing event ordering across machines.
- Preparing for DST changes, leap seconds, or timezone legislation.

## When NOT to Use **(QUICK)**

- Distributed transaction and saga design — `distributed-consistency-engineer`.
- Cron/scheduler infrastructure and job orchestration — `automation-engineer`.
- Log/metrics pipeline design — `observability-engineer` (this skill feeds it skew semantics).
- Time-series database schema — `database-designer`.

<!-- STANDARD: 3min -->

## Decision Trees **(STANDARD)**

### Tree 1 — Time Source Selection

```
What is the time being used for?
├── Measuring how long something takes (timeout, retry, rate window, TTL math)
│   └── MONOTONIC CLOCK. Never wall clock. (R2)
├── Showing a human a moment ("when did this happen / when will it run")
│   ├── Store the instant as UTC (or unix + tz)
│   └── Convert to the IANA zone at the edge/user context
├── Deciding business rules ("same day", "next Monday", "9am local")
│   └── Zoned wall clock in the *named* zone (e.g., America/Chicago),
│       with DST policy for ambiguous/nonexistent times
├── Ordering events across machines
│   └── NOT wall clock. Causal: sequence/term, vector clock, or
│       (bounded skew + explicit tiebreak) — Tree 3
└── Expiry / deadlines
    └── Zoned wall clock stored as instant + owner + automated renewal (R4)
```

### Tree 2 — Timezone/DST Handling

```
Which operations touch local time?
├── Storage → always UTC (or unix epoch); never local time in the database
├── Display → convert UTC → IANA zone at the edge; format per locale
├── Scheduling a recurring local event (e.g., 9:00 America/Chicago)
│   ├── Store the zone + local time, not the offset
│   ├── DST spring-forward: the time does not exist → policy (run at next valid instant)
│   └── DST fall-back: the time happens twice → policy (run once, or tag with offset)
├── Date arithmetic across DST ("+1 day" vs "+24h")
│   └── Calendar arithmetic for human days; exact hours only for physics
└── Hardcoded offsets anywhere → replace with tzdata lookups
```

### Tree 3 — Event Ordering Strategy

```
What is ordering used for?
├── Audit trail / debugging → sequence per source + timestamp as context only
├── Correctness (last-write-wins, dedupe, ledger)
│   ├── Single writer → its sequence number is the order
│   ├── Multiple writers → vector clocks or a sequencer; timestamps only
│   │   as display metadata
│   └── Cross-org → accept approximate order; document the bound
├── Retention/cleanup windows → instants with a skew allowance (clean up
│   after max(now - window - skew_bound))
└── Total order demanded → a consensus log (Raft/Paxos) assigns the order;
    time never does
```

## Core Workflow **(STANDARD)**

1. **Inventory time usages.** Grep for time/date calls; classify each into duration / display / ordering / expiry (R1). This audit is the artefact's spine.
2. **Fix the sources.** Rewrite durations on monotonic clocks (R2); route display through IANA zones at the edge; reroute ordering per Tree 3 (R5).
3. **Build the DST/timezone test matrix.** List every zone in scope, plus the two DST transitions per year per zone, plus a historical legislative change; assert the policy for ambiguous and nonexistent times (R3).
4. **Build the expiry inventory.** Certificates, keys, tokens, domains, contracts, licenses, credentials: owner, expiry instant, lead time, alert or automation (R4). Wire alerts that fire *before* expiry.
5. **Define the skew posture.** NTP on every host; monitor skew against the bound; document the leap-second policy (step, smear, or ignore-with-reason) and test it against the tooling.
6. **Test the failure modes.** Inject clock steps during a timeout; run a job across a DST transition; simulate a leap second; verify expiry alerts fire early enough to renew.
7. **Hand off.** Skew bounds and time semantics go to `observability-engineer` for dashboards; ordering decisions to `distributed-consistency-engineer` if consistency is involved.

**Complete when:**
1. Complete when every time usage is classified into the four purposes
2. Complete when all durations run on monotonic clocks with tests for clock-step behaviour
3. Complete when storage is UTC/epoch with edge conversion to named IANA zones
4. Complete when dST matrix covers every in-scope zone with transition policies
5. Complete when expiry inventory lists every expiry with owner, lead time and alert
6. Complete when skew monitoring exists with a bound and a leap-second posture
7. Complete when ordering decisions documented per flow (sequence/vector/consensus)
8. Complete when failure-mode tests (clock step, DST, leap second) executed and recorded

## Best Practices **(STANDARD)**

- **Convert at the edge, store UTC.** The database never sees local time; the UI never sees raw UTC for business display.
- **Use tzdata, versioned.** Pin and upgrade tzdata like a dependency; legislation changes it.
- **Alert at expiry minus lead time.** Lead time = worst-case renewal duration + buffer (a cert needing 2 weeks of approval alerts 4 weeks out).
- **Treat "now" as injected, not called.** Testability comes from a clock abstraction the test can move.
- **Document the DST policy once, in code, as tests.** Ambiguous/nonexistent time policies that live only in prose will be forgotten.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| Timeout fires instantly or hangs forever | NTP stepped the wall clock mid-wait; duration measured on wall clock | Use a monotonic source for all durations | The wall clock is not a stopwatch |
| Reports show orders "from the future" | Client timestamps trusted; skewed client clocks | Server assigns authoritative time; client time is display-only | Authoritative time comes from the system of record, not the client |
| Scheduled job ran twice / not at all on DST day | Fall-back ambiguity or spring-forward gap unhandled | Zone + policy for ambiguous/nonexistent instants, tested | DST is two specific hours a year; policy must be code |
| Events "out of order" in analytics | Cross-machine sort by timestamp under skew | Sequence per source + causal tiebreak | Timestamp order is a display choice, not a truth |
| Cert expired with no warning | Expiry without owner or alert | Inventory + lead-time alerts | Every unowned expiry is a scheduled incident |
| "+1 month" billing skipped February 30 | Calendar arithmetic done on naive dates | Calendar-aware libraries for human units | Months are calendar concepts, not 30×86400 |

## Error Recovery **(QUICK)**

- **Clock stepped, timeouts broke:** switch durations to monotonic; audit all wall-clock duration sites before trusting the fix.
- **Missed a DST transition:** replay the missed window from the schedule of record; add the zone to the matrix.
- **Expiry already passed:** renew immediately, then work the inventory backward to find the next imminent expiry.
- **Skew breach detected:** re-sync, then find what depended on the bound (ordering, retention) and verify it did not misbehave.

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it provides | What you do with it |
|---|---|---|
| `distributed-consistency-engineer` | Failure-window analysis, causal assumptions | Owns the clock side of ordering and expiry |
| `automation-engineer` | Job scheduling infrastructure | Apply zone/DST policies to schedules |

| Downstream Skill | What you provide | What it does with it |
|---|---|---|
| `observability-engineer` | Skew bounds, time semantics | Builds drift dashboards and alerting |
| `site-reliability-engineer` | Expiry inventory + lead times | Owns renewal runbooks |
| `database-designer` | Instant/epoch storage rules | Types and defaults for temporal columns |

## Proactive Triggers **(STANDARD)**

- A new zone or market launches → extend the DST matrix and tzdata pin.
- A timezone law changes (verify with tzdata announcements) → update before the effective date.
- A new certificate, token, domain or contract is acquired → add to the expiry inventory same day.
- A service gains a second region → define the skew bound and ordering rules.
- A leap second is announced → run the posture drill.

## Anti-Patterns **(STANDARD)**

- **`system_time + 86400` for "tomorrow"** — breaks on DST and leap seconds; use calendar arithmetic.
- **Storing local time in the database** — every reader must guess the zone; the guess is usually wrong.
- **Ordering by `created_at` across services** — skew makes the order fictional.
- **Hardcoded offsets (e.g., `+05:30`)** — offsets are not zones; they lie half the year.
- **TTL math on wall clock** — a clock step silently extends or cancels TTLs.

## State Log **(QUICK)**

Record: tzdata version in use, in-scope zones, skew bound and current worst case, expiry inventory changes, leap-second posture and drill dates. Update on any zone/market/legislation change.

## Production Checklist **(STANDARD)**

- [ ] Time-usage audit complete with four-way classification
- [ ] Durations on monotonic clocks, verified by test
- [ ] UTC/epoch storage with edge conversion to IANA zones
- [ ] DST matrix with ambiguous/nonexistent policies as tests
- [ ] Expiry inventory with owners, lead times, alerts
- [ ] NTP on all hosts + skew monitoring within bound
- [ ] Leap-second posture documented and drilled
- [ ] Ordering decisions documented per flow

## What Good Looks Like **(QUICK)**

A system where time is a reviewed dependency, not an assumed one: durations never touch the wall clock, business rules speak named timezones with tested DST policies, every expiry has an owner and an early alert, ordering never leans on timestamp truth, and skew is monitored against a stated bound. When the next DST Sunday or leap second arrives, the only surprise is that nothing happened.

## Verification **(STANDARD)**

- Run the timeout under an injected clock step; it must complete on monotonic time.
- Execute the DST matrix across spring-forward and fall-back for every in-scope zone.
- Simulate a leap second in staging; verify ordering and retention logic.
- Fire the expiry alert pipeline with a fake near-expiry item; verify lead time is sufficient.
- Verify two machines at the skew bound produce the designed ordering behaviour.

## Verification Guardrails **(STANDARD)**

- A time audit with no classification table is not an audit.
- An expiry without an owner fails review even if the alert exists.
- DST policies that are prose but not tests do not count as handled.

## Deliberate Practice **(STANDARD)**

- **Drill 1:** Classify 20 time usages in a real codebase into the four purposes; find the three misclassified ones.
- **Drill 2:** Write the test matrix for America/Chicago and Asia/Kolkata covering both DST/legislative transitions.
- **Drill 3:** Design "run at 9:00 local daily" for a fleet across 12 zones; handle the two DST hours explicitly.
- **Drill 4:** Build an expiry inventory for a real domain's certs and contracts; compute lead times.
- **Drill 5:** Order 1,000 events from three skewed machines three different ways; show where timestamp ordering lies.

## References **(QUICK)**
- **[VERIFIED]** — golden cases pass (`bash scripts/eval-skill.sh time-and-clock-correctness`) and the corpus gates are green at commit time (2026-12-03).

- `references/additional-resources.md` — tzdata policy, leap-second references, skew monitoring thresholds

## Gotchas **(STANDARD)**

- **NTP can step, not just slew** — large offsets get stepped; small ones slewed; both break wall-clock duration math. Cost signal: a stepped clock during a timeout has caused $100k+ fleet cascades in documented outages.
- **`unix time + 86400` breaks twice a year** in zones with DST and on leap-second days. Cost signal: DST bugs in billing cost $10k–$100k per transition in over/under-charges.
- **tzdata updates are emergency patches** — a legislation change can ship days before the transition. Cost signal: a missed tzdata update can mis-file $50k+ of time-stamped legal records.
- **Databases compare timestamps with their own TZ session setting** — mismatched session zones turn queries wrong. Cost signal: cross-boot monotonic reuse produces $5k+ of irreproducible debug sessions.
- **Monotonic clocks reset on reboot** — monotonic values are only comparable within one boot; persist durations as (start, elapsed) pairs. Cost signal: session-zone mismatches corrupt $25k+ of reporting per incident.
