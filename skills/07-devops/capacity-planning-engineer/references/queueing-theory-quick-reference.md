## Queueing Theory Quick Reference

- **Little's Law:** L = λW (queue length = arrival rate × wait time). Diagnostic: if W rises while λ is flat, the system is at the knee.
- **M/M/1 delay:** W = (1/μ) · ρ/(1−ρ) with ρ = λ/μ. At ρ = 0.5 → W = 2·service; ρ = 0.8 → W = 4·service; ρ = 0.95 → W = 19·service. This is why "80% utilization is fine" is wrong.
- **M/M/c approximation:** the Erlang-C formula gives the probability an arriving job waits; tables exist for quick sizing. For rule-of-thumb planning, keep pooled ρ ≤ 0.7.
- **Effective capacity with warm-up:** a cold instance serves ~0 requests for its warm-up window t_w; effective capacity during a scale-out event is c_effective = (t_window − t_w)/t_window · c. This is the cold-start stampede correction.
