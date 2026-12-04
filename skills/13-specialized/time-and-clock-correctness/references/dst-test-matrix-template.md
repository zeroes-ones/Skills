## DST Test Matrix Template

| Case | Zone | Local time | Expected |
|---|---|---|---|
| Spring-forward gap | America/Chicago | 2026-03-08 02:30 | Policy: run at 03:00 or skip |
| Fall-back ambiguity | America/Chicago | 2026-11-01 01:30 | Policy: run once (preferred offset) or tag |
| No DST zone | Asia/Kolkata | any | Never shifts |
| Legislative change | Egypt (2023 reintroduced DST) | transition dates | tzdata version must be current |
| Southern hemisphere | Australia/Sydney | October transition | Opposite season from northern rules |
