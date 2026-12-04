## Row-Level Security Policy Pattern (default-deny)

- Policy shape: `USING (tenant_id = current_setting('app.tenant_id'))` — a *server-set* session variable, never a client header.
- Default posture: no policy = no rows (fail closed). Test with an unset tenant variable: query must return zero rows.
- Leak test enumerates: direct table reads, views, search index, exports, reports, backups, restore path, admin impersonation.
