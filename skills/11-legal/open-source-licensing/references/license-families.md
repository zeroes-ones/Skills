# License Families — Conditions, Not Labels

> Read the shipped LICENSE file, not this page. This reference is a map of what each family
> *does*; the canonical text governs. SPDX identifiers are given so the analysis is unambiguous.

## The three questions that classify any license

1. **Does it require source disclosure?** If yes, it is copyleft (strong or weak).
2. **What triggers the requirement?** Distribution (GPL family), network use (AGPL), or
   file-level modification (MPL/EPL).
3. **What must travel with the artifact?** Copyright notice, license text, NOTICE content,
   source offer, or relinkable object code.

A license that answers "none of the above" is either permissive or not a license at all.

## Permissive licenses

| SPDX id | Conditions that actually bind | Patent grant | Notes |
|---|---|---|---|
| `MIT` | Include copyright + permission text in all copies or substantial portions | No express grant | Shortest permissive text; no endorsement clause |
| `BSD-2-Clause` | Same as MIT | No express grant | — |
| `BSD-3-Clause` | BSD-2 + no endorsement using contributor names | No express grant | Common in academic and standards code |
| `ISC` | Same as MIT, terser wording | No express grant | Functionally MIT-equivalent |
| `Apache-2.0` | Notices, license copy, propagate upstream `NOTICE`, state changes | Yes, with termination on patent suit | Adds trademark carve-out; incompatible with GPL-2.0-only |
| `Unlicense` / `CC0-1.0` | None | None | Public-domain dedication; patent and warranty caveats make them risky for code |

**The permissive trap:** every permissive license still has an attribution condition. "Permissive"
means *no source-disclosure requirement*, not *no obligations*. Apache-2.0's NOTICE propagation is
the condition most often missed in shipped products.

## Weak copyleft (file- or library-level)

| SPDX id | Trigger | Obligation |
|---|---|---|
| `MPL-2.0` | Distribution of modified MPL files | Publish source of those files under MPL; larger work may stay closed. Secondary-license clause allows GPL/LGPL/AGPL combination |
| `EPL-2.0` | Distribution of modified EPL files | Publish modified files; patent retaliation clause; not GPL-compatible |
| `LGPL-2.1-only` / `LGPL-3.0-only` | Distribution of a work linked to the library | Allow relinking with a modified library; provide object code or a written offer; notices |

The LGPL boundary is about **relinkability**, not about whether you called the library. Static
linking is allowed only if you supply object code (or a written offer) so the recipient can relink.

## Strong copyleft

| SPDX id | Trigger | Obligation |
|---|---|---|
| `GPL-2.0-only` | Distribution of a derivative work | Source of the whole work under GPL-2.0; no express patent grant; incompatible with Apache-2.0 and GPL-3.0 |
| `GPL-2.0-or-later` | Same, with the option to take GPL-3.0 | Enables combination with Apache-2.0 and GPL-3.0 code |
| `GPL-3.0-only` | Distribution of a derivative work | Source, installation information for user products, anti-tivoization, patent grant |
| `AGPL-3.0-only` | Distribution **or** network interaction with the program | GPL-3.0 obligations plus a source offer to network users (section 13) |

**Key distinctions:**
- GPL-2.0-only and GPL-3.0-only are *different licenses*, not versions of one choice. Code under
  `GPL-2.0-only` cannot be combined into a GPL-3.0 project.
- "Derivative work" is decided by copyright law and the linking/process boundary, not by the
  license's opinion. Document the boundary you are relying on.
- AGPL's network clause attaches to *users interacting remotely with the modified program*. A
  separate service that merely calls an unmodified AGPL tool over a CLI is a different analysis
  from embedding AGPL code in your application.

## Source-available (not open source)

These are **not OSI-approved** and must never be labeled "open source" in a policy, README, or
sales deck.

| SPDX id | What it restricts |
|---|---|
| `SSPL-1.0` | Offering the functionality as a service requires releasing the service's source, including management software |
| `BUSL-1.1` | Production use restricted until a change date; each project defines its own additional use grant |
| `Elastic-2.0` | Cannot provide the software as a managed service; otherwise source-available |
| `Commons-Clause` | No commercial use |

For compliance purposes, treat source-available as **deny by default** unless counsel approves a
specific use, because the restriction is usually broader than copyleft and less well tested.

## Content, data, and model licenses

- `CC-BY-4.0` — attribution; suitable for documentation, not for code (no patent grant, no
  source/object distinction).
- `CC-BY-SA-4.0` — attribution + share-alike; contagious for adaptations.
- `CC0-1.0` — public-domain dedication; no attribution, but no patent grant.
- `ODbL-1.0` — database rights share-alike; separate from the contents' copyright.
- `OpenRAIL` / `RAIL` — use-based restrictions on model weights; not OSI open source.

## Classification drill

For each dependency, write one line:

```
<name> <version> | <SPDX id> | trigger: <distribution|network|modification|none> | obligation: <...>
```

If any field is `?`, the component is unresolved and must not be treated as approved.
