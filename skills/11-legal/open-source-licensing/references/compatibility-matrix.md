# Compatibility Matrix — Directional, Not Symmetric

> Compatibility is a property of a **combination**, not of a pair. Always ask:
> "Can code licensed **A** be included in a work distributed under **B**?" The reverse question
> has a different answer. This matrix is a screening tool; counsel confirms novel combinations.

## Definitions

- **Inbound** — the license of code you bring into your work (dependency, vendored file, copied snippet).
- **Outbound** — the license under which you distribute the combined work.
- **Combine** — compile, link, vendor, or otherwise form one work. Two programs on the same
  medium that communicate at arm's length are usually **aggregation**, not combination.
- **Y*** — permitted, but the inbound license's file-level or notice obligations still apply to
  those files.

## The matrix (inbound × outbound)

| Inbound ↓ / Outbound → | MIT / BSD | Apache-2.0 | MPL-2.0 | LGPL-3.0 | GPL-2.0-only | GPL-3.0 | AGPL-3.0 |
|---|---|---|---|---|---|---|---|
| `MIT` / `BSD` / `ISC` | Y | Y | Y | Y | Y | Y | Y |
| `Apache-2.0` | Y* | Y | Y* | Y | **N** | Y | Y |
| `MPL-2.0` | Y* | Y* | Y | Y* | Y* | Y* | Y* |
| `LGPL-3.0` | Y* | Y* | Y* | Y | **N** | Y | Y |
| `GPL-2.0-only` | **N** | **N** | **N** | **N** | Y | **N** | **N** |
| `GPL-2.0-or-later` | **N** | **N** | **N** | **N** | Y | Y | Y |
| `GPL-3.0-only` | **N** | **N** | **N** | **N** | **N** | Y | Y |
| `AGPL-3.0-only` | **N** | **N** | **N** | **N** | **N** | **N** | Y |
| `EPL-2.0` | Y* | Y* | **N** | **N** | **N** | **N** | **N** |
| `CC0-1.0` | Y | Y | Y | Y | Y | Y | Y |

## Why the interesting cells are interesting

- **Apache-2.0 → GPL-2.0-only is N.** Apache-2.0 adds patent and indemnity terms that GPL-2.0
  treats as "additional restrictions". This is the single most common compatibility error.
- **GPL-2.0-only → GPL-3.0 is N.** They are distinct licenses. `GPL-2.0-or-later` is the escape
  hatch: the recipient may elect GPL-3.0.
- **GPL-3.0 → AGPL-3.0 is Y.** AGPL-3.0 is GPL-3.0 plus the network condition, so a GPL-3.0 work
  can be distributed under AGPL-3.0. The reverse is not true.
- **MPL-2.0 → GPL family is Y*** because MPL-2.0 section 3.3 offers a secondary-license option.
  The MPL files remain MPL for anyone who receives them under MPL.
- **EPL-2.0 is deliberately GPL-incompatible.** Do not assume Eclipse projects can be folded into
  GPL products.
- **CC0 is Y but weak for code** — no patent grant, no warranty disclaimer tuned for software.
  Prefer MIT/BSD for source code.

## Aggregation vs combination

| Scenario | Typical classification | Why |
|---|---|---|
| Two binaries installed side by side, communicate over HTTP | Aggregation | No shared work; each license governs its own binary |
| A CLI invoked as a subprocess | Usually aggregation | Process boundary; document the argument |
| Static or dynamic linking into one binary | Combination | Shared address space and derived work |
| Vendoring source files into your tree | Combination | The files become part of your source distribution |
| Container image with multiple services | Mixed | Each layer/file keeps its license; the image is a distribution |
| Plugin loaded into your process via a shared ABI | Combination | Intimate data structures; boundary is weak |

The boundary argument is a **legal position**, not a technical fact. Record who approved it and
what changes would invalidate it (e.g. switching from subprocess to in-process library).

## Quick screening procedure

1. Resolve each component to an SPDX identifier.
2. Ask the directional question for your actual outbound license.
3. Mark every **N** as a finding: replace, isolate, or obtain an exception.
4. Mark every **Y*** with the concrete obligation it implies (NOTICE, file disclosure, relink).
5. For anything not in the table, treat as **unknown** and block pending review.

## Common false beliefs

- "MIT and GPL are compatible" — only in the MIT→GPL direction.
- "AGPL is just GPL for SaaS" — it is a different license with a network trigger; the outbound
  options differ.
- "We can relicense because we wrote most of it" — the parts you did not write still bind you.
- "A permissive dependency cannot affect our license" — true for the license, false for the
  notices and patent terms you must carry.
