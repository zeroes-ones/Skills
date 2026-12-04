## Outbox Pattern Checklist

- One local transaction: business write + outbox row.
- Relay: reads outbox, publishes, marks sent — at-least-once by design.
- Consumer: idempotent via event ID dedupe table.
- Ordering: per-partition only; consumers must tolerate cross-partition reordering.
- Failure: relay crash after publish before mark → duplicate publish; consumer dedupe absorbs it.
