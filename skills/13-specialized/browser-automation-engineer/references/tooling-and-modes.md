# Tooling and Modes

> Loaded on demand. The point of this file is to choose the cheapest mode that can still
> produce a defensible result, and to know what each mode costs you in determinism.

## Mode Matrix

| Mode | Determinism | Speed | Detection surface | Cost | Use when |
|---|---|---|---|---|---|
| HTTP client (no browser) | Highest | Fastest | Lowest | Near zero | Static HTML, JSON endpoint, or a session cookie used directly |
| Headless browser | High | Fast | Medium-high (fingerprint) | Low | JS-rendered pages, normal CI runs, scheduled extraction |
| Headed browser | High | Slow | Low (real window) | Low | Debugging, visual checks, manual consent or OTP handoff |
| Agent-browser (LLM-driven) | Low-medium | Slowest | Medium | High per step | Unknown path, exploratory navigation, one-off discovery |
| Hybrid: browser login + HTTP bulk | High | Fast | Low after login | Low | Session-gated data with many pages and no API |

**Rule:** move one row up the table whenever the data allows it. A headless browser that reads
10,000 rows should first be challenged to prove why an HTTP client with the session cookie cannot.

## Tool Fit

| Tool | Strength | Watch for |
|---|---|---|
| Playwright | Auto-waiting locators, trace viewer, `storageState`, multi-browser | Strict-mode ambiguity; `networkidle` misuse |
| Puppeteer | Direct Chrome control, mature PDF and CDP access | Fewer built-in assertions; hand-rolled waits |
| Selenium / WebDriver | Broad browser and grid support, standards-based | Explicit waits required; stale element handles |
| CDP directly | Full protocol access, performance and network detail | No ergonomics; version coupling |
| Agent-browser | Handles unknown layouts and multi-step reasoning | Unbounded cost; non-reproducible steps |

## Baseline Configuration

```python
context = browser.new_context(
    viewport={"width": 1440, "height": 900},
    locale="en-US",
    timezone_id="America/Chicago",
    user_agent="<product>-automation/1.0 (+contact-url)",
    device_scale_factor=1,
)
context.set_default_timeout(15_000)
context.tracing.start(screenshots=True, snapshots=True, sources=True)
```

Set viewport, locale, timezone, and user agent explicitly. Defaults differ between a developer
machine and CI, and a "works locally" bug is usually a viewport or font difference.

## Headless Detection and Rendering

- New headless mode (Chrome's `--headless=new`) renders closer to headed than legacy headless.
- Missing fonts change layout and text width; install the font set the site expects.
- `device_scale_factor` changes screenshot dimensions and element coordinates.
- Some sites block headless user agents; that is a signal to check terms, not to spoof harder.
- Prefer `page.emulate_media(reduced_motion="reduce")` to disable animations before capture.

## Mode Selection Checklist

- [ ] Network panel inspected; no usable API or export exists.
- [ ] Target pages require JavaScript rendering or an authenticated session.
- [ ] The navigation path is known, or an agent-browser step budget is set.
- [ ] Headed mode is reserved for human-in-the-loop steps, not for production runs.
- [ ] Artifact storage is configured before the first run.
- [ ] Trace retention matches the audit or debugging requirement.

## Budgets

| Mode | Per-run budget | Stop rule |
|---|---|---|
| Headless extraction | 1 browser, 1-2 pages per worker | Abort on 3 consecutive page failures |
| Agent-browser | 40 steps, 1 retry per step | Stop at step or cost cap and distil findings |
| Headed debugging | 30 minutes | Record the fix, then re-run headless |

An agent-browser without a step cap is an unbounded purchase order. Set the cap before the run,
not after the invoice.
