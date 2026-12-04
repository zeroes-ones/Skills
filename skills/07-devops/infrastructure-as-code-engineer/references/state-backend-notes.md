## State Backend Notes

- Remote backends with locking: object-storage + lock table (or equivalent); local state is a solo-project stopgap only.
- Encryption at rest and access control; state inherits everything providers store — treat it as secret-bearing.
- Backup/versioning on the state store; a corrupted state is a rebuild.
