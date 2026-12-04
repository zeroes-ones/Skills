## Drift Playbook

1. Run plan; if `no changes`, no drift — done.
2. Drift found → deliberate change? Import it into code, re-plan, converge.
3. Drift unexplained → investigate (failed apply? manual edit? provider regression?), then reconcile toward code.
4. Recurring drift → find the out-of-band changer; the fix is a people/process fix.
