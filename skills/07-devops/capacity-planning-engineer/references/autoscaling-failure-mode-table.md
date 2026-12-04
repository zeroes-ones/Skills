## Autoscaling Failure-Mode Table

| Failure | Signature | Defence |
|---|---|---|
| Flapping | Scale-up/down oscillation near threshold | Cooldown ≥ warm-up; hysteresis band |
| Cold-start stampede | Burst during scale-out; p99 spikes then recovers | Pre-warm; queue-depth metric; scale earlier |
| Scale-out lag | Saturation persists minutes after policy fires | Queue-depth triggers; pre-scale before peaks |
| Quota ceiling | Scale events rejected at max | Alert at 80% of max; never size to the ceiling |
| Scale-in shock | Caches/state drain on downscale | Min instances; slow scale-in; state transfer |
