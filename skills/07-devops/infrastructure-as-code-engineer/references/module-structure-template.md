## Module Structure Template

```text
modules/<service>/
├── main.tf          # resources
├── variables.tf     # inputs with defaults
├── outputs.tf       # what consumers need
└── versions.tf      # provider + module pins
environments/<env>/  # one directory or workspace per environment
```
