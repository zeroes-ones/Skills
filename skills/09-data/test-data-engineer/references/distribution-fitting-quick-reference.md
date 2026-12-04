## Distribution-Fitting Quick Reference

| Production property | Common fit | Verification |
|---|---|---|
| Order amounts / latencies | Log-normal | KS test vs sample |
| Popularity / access counts | Power-law | Log-log histogram |
| Counts per parent (fan-out) | Negative binomial / Poisson mixture | Chi-square on buckets |
| Hour-of-day / weekday traffic | Empirical mixture | Histogram comparison |
| Null ratios per field | Bernoulli per field | Ratio tolerance test |
