# Selectors and Waits

> Loaded on demand. Selector quality and wait quality are the same problem: both are about
> naming the state that must be true before the next action is legal.

## Selector Hierarchy

| Rank | Strategy | Example | Why it survives |
|---|---|---|---|
| 1 | Role + accessible name | `getByRole("button", { name: "Place order" })` | Tied to user-visible semantics |
| 2 | Label or placeholder | `getByLabel("Work email")` | Forms keep labels for accessibility |
| 3 | Test id | `getByTestId("checkout-submit")` | Explicit contract with the team |
| 4 | Stable attribute | `[data-product-id="SKU-1042"]` | Business identity, not presentation |
| 5 | Scoped CSS | `#cart .line-item` | Structure, brittle but readable |
| 6 | Positional / generated | `div:nth-child(3) > span.css-1x9f` | Breaks on the next deploy |

Use the highest rank that is unambiguous. If rank 1 matches several elements, scope it with a
container role or a filter, not with a position.

## Prohibited Without Justification

- `nth-child`, `nth-of-type`, and index-based `locator(...).nth(2)`.
- Auto-generated class names (`css-1x9f2`, `sc-bdVaJa`).
- Absolute XPath from `/html/body/...`.
- Text matching on a string that is likely to be localised or reworded.
- Cached `ElementHandle` reused across a re-render.

## Wait Taxonomy

| Wait kind | Use for | Example |
|---|---|---|
| Locator actionability | Click, fill, hover | Auto-waiting on `locator.click()` |
| Locator state | Appearance, disappearance, text | `expect(locator).toBeVisible()` |
| Response | Data that arrives by XHR/fetch | `page.waitForResponse(r => r.url().includes("/api/items"))` |
| Predicate | A DOM condition with no single locator | `page.waitForFunction(() => document.querySelectorAll(".row").length > 0)` |
| URL | Navigation and redirects | `page.waitForURL("**/confirmation")` |
| Count | Pagination or list growth | `expect(rows).toHaveCount(25)` |

**Never** use `networkidle` as a readiness signal: analytics beacons and long-polling keep the
network busy, and quiet networks do not imply rendered data.

## Flake Triage Procedure

1. Read the trace, not the stack trace. Identify whether the failure was element, frame, or data.
2. Reproduce with the same viewport, locale, and session state.
3. Classify: ambiguity (strict mode), staleness (detached), latency (timeout), or precondition
   (overlay, consent wall, wrong page).
4. Fix the precondition before adding a retry. A retry that hides a consent wall hides data loss.
5. Re-run five times; a fix that passes once is a hypothesis, not a fix.

## Common Repairs

```python
# Ambiguous: three "Add" buttons
page.get_by_role("button", name="Add").nth(0)          # wrong
page.get_by_role("row", name="Widget").get_by_role("button", name="Add")  # scoped

# Stale handle
handle = page.query_selector(".row")                    # wrong: cached
handle.click()
page.locator(".row").first.click()                      # right: lazy locator

# Content in an iframe
page.frame_locator("#checkout-frame").get_by_label("Card number").fill(card)

# Data still loading
page.wait_for_response(lambda r: "/api/orders" in r.url and r.ok)
expect(page.get_by_role("row")).to_have_count(20)
```

## Selector Map Template

| Field | Primary | Fallback | Postcondition |
|---|---|---|---|
| Email input | `getByLabel("Email")` | `input[name=email]` | Value echoed in the field |
| Submit | `getByRole("button", { name: "Sign in" })` | `getByTestId("signin")` | URL changes to `/dashboard` |
| Result row | `getByRole("row")` | `.result-row` | Count > 0 and header present |

Keep the map in the repo beside the script. A selector without a stated postcondition is a guess
with a confident name.
