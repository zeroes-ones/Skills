## Strangler-Fig Case Patterns

- **Seam types:** API gateway route, facade class, feature flag, table view, message-queue topic.
- **Slice definition of done:** new behaviour live through the seam + old slice deleted + metrics green.
- **Failure mode:** the two-system plateau (strangler that never deletes) — fix by scheduling deletion inside each slice, with a deletion budget.
