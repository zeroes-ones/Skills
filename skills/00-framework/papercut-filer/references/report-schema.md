## Report Schema

| Field | Content | Example |
|---|---|---|
| skill | Owning skill or tool name | `code-reviewer` |
| tried | Exact command or step | `scripts/verify-skill.sh` |
| expected | The skill's promise, quoted | "exit 0 on a clean skill" |
| actual | Observable failure | `exit 1: not executable` |
| fix | Smallest instruction change | `chmod +x before running` |
| session | Optional correlation id | `s1` |
