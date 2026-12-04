## Saga Compensation Ordering

Compensations run in reverse completion order. Each compensation is itself retryable and idempotent. A saga log records every completed step before its compensation is defined as possible.
