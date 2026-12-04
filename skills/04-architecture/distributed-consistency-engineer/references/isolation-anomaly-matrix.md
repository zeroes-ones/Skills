## Isolation Anomaly Matrix

| Anomaly | Description | Prevented by |
|---|---|---|
| Dirty read | Read uncommitted data | READ COMMITTED |
| Non-repeatable read | Same row, two reads, different values | REPEATABLE READ |
| Phantom | Range query gains/loses rows | SERIALIZABLE (predicate/range locks) |
| Lost update | Two writers overwrite one value | Atomic increments / SELECT FOR UPDATE / SERIALIZABLE |
| Write skew | Disjoint-row writes violate a predicate invariant | True SERIALIZABLE (SSI or 2PL) |

Note: MVCC engines claiming SERIALIZABLE via snapshot isolation still allow write skew — verify with a test.
