# Auth and Sessions

> Loaded on demand. Authentication is a lifecycle, not a step. Most "random 401" bugs are
> session-design bugs: two workers, one account; a stale state file; or an expiry nobody watched.

## Session Lifecycle

```
login (once per account)
  └─ verify the post-login landmark (avatar, account menu, /dashboard)
      └─ save storageState + expiry timestamp
          ├─ reuse on every run
          ├─ detect expiry BEFORE the first action (probe an authenticated endpoint)
          └─ on expiry: re-login serially, overwrite state, resume from checkpoint
```

Never log in inside every worker. Log in once, persist the state, and fan out reads from that
state — or serialise writes through a single worker per account.

## storageState Pattern

```python
# One-time login (headed if a human must solve an OTP)
context = browser.new_context()
page = context.new_page()
page.goto(login_url)
page.get_by_label("Email").fill(email)
page.get_by_label("Password").fill(password)
page.get_by_role("button", name="Sign in").click()
page.wait_for_url("**/dashboard")
context.storage_state(path="state/account-a.json")   # contains live cookies

# Later runs
context = browser.new_context(storage_state="state/account-a.json")
```

Treat the state file as a credential: gitignore it, restrict permissions, encrypt at rest if it
leaves the machine, and never attach it to a ticket or trace bundle.

## Expiry Detection

| Signal | Meaning | Action |
|---|---|---|
| 401 or 302 to `/login` | Session invalid | Re-login serially, then resume |
| Login page rendered inside an authenticated route | Soft expiry | Same as above; do not parse the page |
| Redirect to MFA/consent | Session or policy changed | Human gate; do not loop |
| Two workers, intermittent 401 | Concurrent sessions invalidated each other | One session per account |

Probe the session with a cheap authenticated request before the batch. Failing at row 1 is cheap;
failing at row 4,000 is a partial batch and a reconciliation job.

## OTP, MFA, and Captcha

- Prefer a test account with MFA disabled, or a TOTP seed stored in the secret manager.
- TOTP is time-based: compute at the moment of entry, never cache a code across runs.
- A captcha is a control, not an obstacle. Pause for a human in a headed session, or request
  access; do not integrate a solver.
- Consent banners and cookie walls are preconditions. Dismiss them explicitly and assert they
  are gone before continuing.

## Multi-Account Rules

| Situation | Rule |
|---|---|
| Several accounts, read-only | One state file per account, round-robin with per-account rate limits |
| Several accounts, writes | Serialise per account; never two writers on one account |
| Shared team account | Assume any parallel run can invalidate the others; coordinate a lock |
| Account lockout policy | Back off after two failed logins; escalate rather than retry a third |

## Secret Handling Checklist

- [ ] Credentials come from the environment or a secret manager, never from source.
- [ ] `storageState` files live outside the repo and are excluded from artifacts.
- [ ] Logs redact `Authorization`, `Cookie`, `Set-Cookie`, and token query parameters.
- [ ] Traces and HAR files are scrubbed before sharing outside the team.
- [ ] A leaked state file triggers rotation, not just deletion.
- [ ] The run manifest records the account alias, never the credential.

## Failure Signatures

| Symptom | Likely cause | Fix |
|---|---|---|
| Login succeeds, first API call 401 | State saved before the auth cookie was set | Wait for the post-login landmark, then save |
| Works for one worker, fails with two | Concurrent session invalidation | One worker per account or a session lock |
| State works locally, fails in CI | Timezone or IP-bound session policy | Re-login in CI; do not copy state across networks |
| Intermittent MFA prompt | Device fingerprint changed | Stabilise user agent and viewport, or use a service account |
