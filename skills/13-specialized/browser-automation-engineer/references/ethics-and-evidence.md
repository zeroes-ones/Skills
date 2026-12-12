# Ethics and Evidence

> Loaded on demand. Two questions decide whether a run is legitimate: were you allowed to do it,
> and can you prove what you did? Neither is optional, and neither is answered after the fact.

## Access Decision Matrix

| Signal | Status | Action |
|---|---|---|
| robots.txt allows the path | Permitted (still check terms) | Run within the stated limits |
| robots.txt disallows the path | Not permitted | Stop; request access or use a feed |
| No robots.txt, public page | Ambiguous | Check terms; keep volume low; prefer an API |
| Terms forbid automated access | Not permitted | Stop and escalate for a licence or feed |
| Login required with your own account | Permitted within the account's terms | One session, human-like volume |
| Paywall or access control | Not permitted | Do not circumvent; request a licence |
| Captcha or bot check | A control, not a bug | Pause for a human or request access |
| Personal data beyond the task | Minimise | Collect only fields the task requires |

**Rule:** "publicly visible" is not the same as "licensed for automated collection". The second
question is the one that matters, and only the site owner can answer it.

## Rate Etiquette

| Parameter | Default | Adjust when |
|---|---|---|
| Per-domain concurrency | 1-2 | Written permission and a documented capacity |
| Delay between requests | 1-3s with jitter | Site publishes crawl-delay or a rate limit |
| `Retry-After` | Always honoured exactly | Never shorten it |
| Backoff | Exponential with jitter, cap at 5 attempts | Then circuit-break |
| Crawl window | Off-peak local time | Site asks for a window |
| Identifiable user agent | Product name + contact URL | Never impersonate a browser you are not |

Do not rotate proxies, user agents, or accounts to evade a block. That is evasion, and it turns a
technical rate problem into a policy and legal problem.

## Prohibited Actions

- Solving or outsourcing captchas.
- Circumventing paywalls, login walls, or access controls.
- Scraping personal data that the task does not require.
- Retaining session cookies or PII longer than the task needs.
- Impersonating a named individual or a browser brand.
- Continuing after an explicit cease or block signal.

## Evidence Bundle

A run that matters ships these files together:

| File | Purpose |
|---|---|
| `run.json` | Run id, start/end, mode, account alias, counts, status |
| `trace.zip` | Playwright trace: actions, snapshots, network |
| `screenshot.png` | Failure or final state, full page when relevant |
| `page.pdf` | The captured document, when the claim is about the document |
| `records.jsonl` | Extracted records, one per line, with the envelope |
| `manifest.json` | Provenance per artifact: URL, timestamp, viewport, hash |

## Provenance Manifest

```json
{
  "run_id": "2026-12-11T14:05:00Z-pricing-a1",
  "artifact": "pricing-2026-12-11.pdf",
  "source_url": "https://example.com/pricing",
  "captured_at": "2026-12-11T14:07:31Z",
  "viewport": "1440x900@1",
  "locale": "en-US",
  "sha256": "9f2c...",
  "selector": "main#pricing",
  "claim": "Enterprise tier listed at $2,400/month on this date"
}
```

Hash the artifact at write time. A screenshot without a hash and a timestamp is an image; with
them it is evidence.

## Redaction Checklist

- [ ] Cookies, `Authorization` headers, and tokens removed from traces and HAR files.
- [ ] Account identifiers replaced with an alias.
- [ ] Personal data outside the claim removed from screenshots (blur or crop).
- [ ] Internal URLs and hostnames replaced before external sharing.
- [ ] Retention period stated; artifacts deleted when it expires.
- [ ] Access to the evidence store limited to the people who need it.

## Pre-Run Review

- [ ] Permission basis recorded (robots, terms, written approval).
- [ ] Volume and concurrency within the stated limits.
- [ ] Data minimisation: every field justified by the task.
- [ ] Retention and deletion date set.
- [ ] Stop conditions defined: block signal, captcha, cease request.

A run that cannot pass this review is not a run to automate; it is a conversation to have with
the site owner first.
