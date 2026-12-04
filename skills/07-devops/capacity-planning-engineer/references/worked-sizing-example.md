## Worked Sizing Example

Service with λ = 500 req/s (p99 day), μ = 200 req/s per instance (measured service time 5 ms).
- Required c at ρ = 0.7: c = 500 / (200 × 0.7) = 3.57 → 4 instances.
- Headroom policy: target 30% spare (ρ ≤ 0.7), floor 10% spare, alert at 15% spare.
- Shed threshold: begin 429-with-Retry-After at 85% of capacity; hard 503 at 95%.
- Drill: ramp to 1.2× modeled peak (600 req/s), pass = p99 < 200 ms and no shed triggered; rollback = drain to baseline.
