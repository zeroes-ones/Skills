## Tiered Rule Portfolio Example (Java/Kotlin shop)

- **Security tier (deep):** taint/injection rules, hardcoded secrets, unsafe deserialization — reviewed by security.
- **Business tier (mid):** null-deref, resource leaks, equals/hashCode contract, concurrency (immutability).
- **Plumbing tier (cheap):** unused imports, dead code, obvious NPEs — auto-fixable.
- **Excluded:** generated code, vendored code (analyse the generator instead).
