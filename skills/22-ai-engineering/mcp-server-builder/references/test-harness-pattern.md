## Test Harness Pattern

1. Happy path per tool with a real MCP client.
2. Schema violation: every required field missing, wrong types, unknown fields.
3. Unknown tool name.
4. Auth rejection (remote transports).
5. First-call test: a fresh client must pick the right tool from the description alone.
