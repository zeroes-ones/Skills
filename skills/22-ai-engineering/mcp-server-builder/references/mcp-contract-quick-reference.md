## MCP Contract Quick Reference

- **Primitives:** tools (model-controlled actions), resources (application-controlled context, URI-addressed), prompts (user-selected templates).
- **Envelope:** JSON-RPC 2.0 — id, method, params; errors carry code + message + data.
- **Tool contract:** name (verb-first, unique), description (effect + when to use), inputSchema (JSON Schema), outputSchema.
- **Transports:** stdio (local), streamable HTTP (remote, current standard), SSE (legacy).
