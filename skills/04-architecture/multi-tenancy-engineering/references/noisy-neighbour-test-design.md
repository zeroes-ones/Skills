## Noisy-Neighbour Test Design

1. Tenant A runs a runaway workload (CPU loop, unbounded queue producer).
2. Measure Tenant B's p99 latency during the attack; pass = B stays inside SLO.
3. Repeat per shared resource class: compute, DB pool, queue, cache, network.
4. Record the quota that had to be enforced; that number becomes the production quota.
