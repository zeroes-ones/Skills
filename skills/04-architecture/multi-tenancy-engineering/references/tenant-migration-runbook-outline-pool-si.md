## Tenant Migration Runbook Outline (pool → silo)

1. Provision silo; replicate data with tenant-scoped filter.
2. Dual-write window: writes to both; verify with checksums.
3. Cut over reads; verify no cross-tenant reads with a fresh leak test.
4. Drain and delete pool copies; attest deletion.
