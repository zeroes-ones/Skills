## Isolation Model Cost/Risk Table (order-of-magnitude)

| Model | Cost per tenant | Isolation strength | Leak surface |
|---|---|---|---|
| Silo (dedicated infra) | High | Strong | Management plane (provisioning, credentials) |
| Pool (shared + RLS) | Low | Enforced-by-policy | Every query path, exports, search, cache keys |
| Bridge (shared control, isolated data) | Medium | Strong on data plane | Control/data boundary, key management |
