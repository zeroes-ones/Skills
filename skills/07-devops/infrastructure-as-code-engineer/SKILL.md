---
name: infrastructure-as-code-engineer
description: "Use when provisioning, changing, or reviewing infrastructure through code: Terraform/OpenTofu or similar declarative IaC modules, plan review and apply gates, state management and locking, drift detection, environment separation, and IaC security. Handles module design, secrets handling, provider pinning, and rollback discipline. Do NOT use for one-off manual console changes (configuration-change-safety), for designing the cloud architecture itself (cloud-architect, system-architect), or for container orchestration internals (docker-kubernetes)."
author: "Sandeep Kumar Penchala"
type: devops
status: active
version: "1.0.0"
updated: 2026-12-03
tags: [iac, terraform, opentofu, infrastructure, plan-review, drift, state, modules]
license: MIT
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples:
  - skills/07-devops/infrastructure-as-code-engineer/examples/backtest
  consumes_from: [cloud-architect, configuration-change-safety, ci-cd-builder]
  feeds_into: [platform-engineer, devops-engineer, site-reliability-engineer]
token_budget: 3500
workflow:
  artifacts:
    inputs: [infrastructure-requirements, existing-state, cloud-architecture]
    outputs: [iac-modules, apply-plan, rollback-plan]
  completion:
    criteria:
      - "Every resource is expressed in code with no out-of-band manual changes"
      - "A reviewed plan exists before every apply, and the apply matches the plan"
      - "Secrets never appear in code or state; remote state is locked and backed up"
      - "Provider and module versions are pinned; rollback is rehearsed"
    evidence: required
  escalate_to: [human-gate]
---

# Infrastructure as Code Engineer

> **Portability target:** Spec-level. This skill encodes IaC discipline — declarative state, plan-before-apply, drift reconciliation, immutable rollback — not one tool's DSL. Terraform/OpenTofu/Pulumi appear as examples; the gates transfer to any engine.

Infrastructure done by hand is un-reviewable, unrepeatable, and drifts the moment the console opens. IaC turns provisioning into code: the desired state is the source of truth, changes are diffs that humans review, and drift is a test failure rather than a surprise. The discipline's real value is not the tool — it is the gate: nothing changes production until a plan is read by a human, the apply matches the plan, and rollback is a rehearsed path rather than a hope. Most production incidents in this domain come from skipping exactly those steps, not from the DSL.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | `*.tf`, `*.tfvars`, `terragrunt.hcl`, or state files in scope | **Core Workflow** — treat as IaC work |
| A2 | "Provision / spin up / add an environment" request | **Decision Tree 1** — code-first or not |
| A3 | A plan contains a destroy, replace, or credential change | **Decision Tree 2** — destructive-change review |
| A4 | Drift detected between state and reality | **Decision Tree 3** — reconcile or re-import |

### Intent Route Questions

1. Which environment (dev/staging/prod) and who approves applies there?
2. Is state remote, locked, and encrypted — or local?
3. What is the rollback story for this change: re-apply the previous version, or restore the resource?

## Anti-Rationalization **(QUICK)**

**AR-01 Console changes are forbidden:** You CANNOT "just click it in the console and update the code later". Out-of-band changes are the drift that turns state into a lie.

**AR-02 Plan is not optional:** You CANNOT apply without a reviewed plan. The plan is the only honest preview of what will be destroyed, replaced, or recreated.

**AR-03 Secrets never ride in code or state:** You CANNOT hardcode credentials or put them in tfvars/state. State files are copied to CI logs and backups; treat them as secret-bearing artifacts.

**AR-04 Rollback is part of the change, not an afterthought:** You CANNOT ship an apply without a rehearsed path back.

## Ground Rules — Read Before Anything Else **(QUICK)**

| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Desired state lives in code; reality reconciles to it | A manual change with no code counterpart | Re-import or code the change before proceeding |
| R2 | Plan → review → apply → verify, in that order, every time | An apply with no plan file | Stop; generate and review the plan |
| R3 | Remote state is locked, encrypted, and versioned | Local state or unlocked remote state | Fix state setup before the next apply |
| R4 | Provider and module versions are pinned; upgrades are deliberate | A floating `~>` or unpinned module | Pin before merge |
| R5 | Secrets come from a secrets manager or CI injection, never from code | A literal key/token in any file | Remove and rotate it |

## Anti-Hallucination

- **Admit uncertainty** — If a plan's "no changes" conflicts with what the request asked for, say so; the plan is the truth, not the intent.
- **Flag your knowledge cutoff** — Provider behavior changes between versions; state the provider version your advice assumes.
- **Never guess security** — If a resource's exposure (open security group, public bucket) is ambiguous, default to the stricter interpretation.
- **[VERIFIED]** — Every "terraform will do X" claim about plan behavior must be checked against an actual plan output.

## The Expert's Mindset **(QUICK)**

IaC experts think of state as a second database that happens to describe the first one. They distrust "works on my machine" applies the way they distrust manual backups: the apply is the easy part, the reconcile is the job. They read plans the way reviewers read diffs — looking for the word `destroy` and the resources nobody mentioned — and they treat drift not as noise but as an uncommitted change someone made behind the code's back. Their rollback reflex is a re-apply of a known-good version, because infrastructure is convergent: the code always wins in the end, so make the code right.

### What IaC Masters Know **(STANDARD)**

- **Declarative beats procedural for drift.** Desired state in code means every apply converges reality to the code; scripts converge nothing.
- **The plan is a diff against reality, not against last week's code.** `no changes` is a fact about drift, not about intent.
- **State carries secrets in plaintext by default.** Anything the provider stores — passwords, certificates — lands in state; remote state must be encrypted and access-controlled.
- **Partial applies are real.** A failed apply can leave half the resources up; the plan + the state tell you which half.
- **Module boundaries follow blast radius.** One module per service boundary; a shared root module turns one typo into a cross-service outage.

### When to Break Your Own Rules **(DEEP)**

<!-- DEEP: 10+min -->
In a declared emergency, a surgical console change to stop the bleeding can be right — but only if it is recorded, imported back into code, and reconciled in the same incident. And prototype environments may live with local state until the first teammate joins; the moment two people touch the same environment, remote locking is not optional.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What IaC looks like |
|-------|-------|---------------------|
| L1 Solo | One dev environment | Code-first, local or simple remote state, plan reviewed by yourself |
| L2 Small | Shared staging | Remote locked state; CI runs plan; apply needs a second reviewer |
| L3 Medium | Multi-service production | Modules per service; environments separated by directory or workspace |
| L4 Enterprise | Regulated, multi-team | Policy as code (OPA-style) on plans; audit trail per apply; state per team with fine-grained access |
| L5 Scale | Global platform | Self-service modules with golden paths; drift SLAs; provider upgrade program |

## When to Use **(QUICK)**

**Use this skill when:**

1. **Provisioning or changing cloud resources** — the code is the source of truth.
2. **Reviewing a plan** — especially anything containing `destroy` or `replace`.
3. **Setting up remote state, locking, and secrets handling** — the foundation before the first module.
4. **Fixing drift** — reconcile reality with code, or code with reality, deliberately.
5. **Designing module boundaries and environment separation** — blast-radius decisions.

## When NOT to Use **(QUICK)**

**Do NOT use this skill when:**

1. **Making a one-off emergency console change** — Route through `configuration-change-safety`; then import it here.
2. **Designing the cloud architecture itself** — Use `cloud-architect` or `system-architect` first.
3. **Managing containers and orchestration** — Use `docker-kubernetes`.
4. **Running the deployment pipeline** — Hand the modules to `ci-cd-builder`.

## Decision Trees **(STANDARD)**

### Decision Tree 1: Code-first or exception?

```
Is this a change to shared or production infrastructure?
├─ YES → Express it in code. Plan → review → apply. No exceptions.
└─ NO  → Is it a one-off prototype experiment?
    ├─ YES → Console is acceptable; import/reconcile before anyone else relies on it
    └─ NO  → Code it — repeatability is the point
```

### Decision Tree 2: Destructive-change review

```
Does the plan contain destroy, replace, or force-recreate for an existing resource?
├─ YES → Is the destruction expected and safe?
│   ├─ NO  → STOP. Rework the change so the plan matches intent
│   └─ YES → Does the resource hold data or state?
│       ├─ YES → Backup/export first; verify the backup restores; then apply with a second reviewer
│       └─ NO  → Apply with the plan attached to the change record
└─ NO  → Add-only or update-only plan → normal review flow
```

### Decision Tree 3: Drift handling

```
Does reality differ from state/code?
├─ YES → Was the drift made deliberately (console change, hotfix)?
│   ├─ YES → Import it into code, re-plan, confirm convergence
│   └─ NO  → Investigate: provider regression, manual edit, or a failed apply?
│       ├─ failed apply → resume/recover from state, then re-plan
│       └─ unknown cause → reconcile to code (the source of truth wins), then re-plan
└─ NO  → No drift; proceed
```

## Core Workflow **(STANDARD)**

### Phase 1: Inventory the current state (~10 min)
1. **Do:** Locate the state backend, modules, provider pins, and secrets path; check `terraform plan` for existing drift.
2. **Verify:** State is remote and locked; the plan shows only the expected drift (usually none).
3. **Output:** Baseline: environment, backend, versions, drift status.

### Phase 2: Express the change in code (~20 min)
1. **Do:** Write the change as a module diff: resources, variables with defaults, outputs, and a provider pin.
2. **Verify:** `terraform validate` and `fmt`; secrets referenced, never literal.
3. **Output:** A code diff that captures the full desired state.

### Phase 3: Plan, review, apply (~15 min)
1. **Do:** Generate the plan; read it — search for `destroy`/`replace`; get the environment's required review; apply only after approval.
2. **Verify:** The apply output matches the plan's add/change/destroy counts.
3. **Output:** The applied change with the plan and apply logs attached.

### Phase 4: Verify and record the rollback path (~10 min)
1. **Do:** Run post-apply checks (resource health, app smoke test); document the rollback (previous commit, state backup).
2. **Verify:** A `terraform plan` after apply returns `no changes` — convergence is the proof.
3. **Output:** Change record: diff, plan, apply log, verification, rollback path.

**Complete when:**
1. Complete when the full desired state is expressed in code with no out-of-band changes
2. Complete when state is remote, locked, encrypted, and backed up
3. Complete when provider and module versions are pinned
4. Complete when a reviewed plan exists and the apply matched it
5. Complete when secrets never appear in code, variables, or state
6. Complete when destructive changes have an explicit decision record and data backup
7. Complete when post-apply `terraform plan` reports no changes (convergence)
8. Complete when the rollback path is documented and rehearsed

## Best Practices **(STANDARD)**

1. **Pin everything.** Provider versions, module versions, and the state backend config are versioned like code; upgrades are their own reviewed change.
2. **One module per blast radius.** Service-boundary modules keep a typo in one root module from becoming a platform-wide outage.
3. **Separate environments by directory or workspace, not by comments.** Dev and prod must not share state; namespaces and prefixes must be distinct.
4. **Read the plan like a diff, looking for destroy.** The plan is the only honest preview; `destroy`/`replace` lines are the review's center.
5. **Keep secrets in a secrets manager; reference, never embed.** State files inherit anything providers store, so what goes in is what leaks out.
6. **Converge, then verify.** Post-apply `plan` with `no changes` is the proof the code and reality agree; a smoke test proves the resource actually works.
7. **Rehearse rollback.** Re-applying the previous commit is the standard path; know which resources cannot roll back (data deletions) and back them up first.
8. **CI runs plan on every PR; apply runs only on merge, with approval.** The pipeline mirrors the gate, not just the build.
9. **Treat drift as an uncommitted change.** Every drift gets one of two fates: import it or reconcile it — never ignore it.
10. **Name resources for humans.** Naming conventions (`env-service-resource`) make plans and bills readable months later.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|----------|-----------|-----|--------|
| `Error acquiring the state lock` | Another apply is running, or a crashed apply left a lock | Wait for the run; force-unlock only after confirming no active apply | Locks are doing their job |
| Plan shows destroy for a resource nobody mentioned | Drift, a rename, or a moved block | Diff the code change; confirm intent before applying | Destroy lines are the review's center |
| `Provider produced inconsistent result` | Provider bug or version mismatch | Pin the provider version; check the provider changelog | Pin before blaming |
| State file contains secrets in plaintext | Resources stored credentials in state | Encrypt/restrict state access; rotate exposed secrets | State is a secret-bearing artifact |
| Apply succeeded but the app is broken | Resource exists but config is wrong (partial success) | Re-apply corrected code; converge to known-good | Apply success ≠ working system; verify after |
| `Refresh` shows drift every run | Someone changes reality out of band | Find the console change; import or reconcile it | Drift is a people problem first |

## Error Recovery **(QUICK)**

| Symptom | First Action | If That Fails | Last Resort |
|----------|-------------|--------------|------------|
| Failed apply mid-way | Read the plan + state to see what applied; re-run the apply (it is convergent) | Taint/recreate the failed resource | Restore from the last known-good version |
| State lock stuck | Confirm no active apply; then `force-unlock` | Check the backend lock table directly | Escalate to the platform team |
| Data-destructive change applied | Restore from the backup taken pre-apply | Recover the resource's point-in-time snapshot | Escalate — data recovery is now the priority |
| Drift between env and code | Re-plan and reconcile toward code | Import the drift deliberately | Escalate which side wins |

**Hard failure boundary:** After 3 failed recovery attempts on production, stop and escalate to the human gate with the state and plan logs. Do not improvise production fixes.

## Cross-Skill Coordination **(STANDARD)**

### Upstream (What This Skill Needs)

| Upstream Skill | Artifact Needed | What You'll Use It For |
|---------------|----------------|----------------------|
| `cloud-architect` | The target architecture and resource topology | What the modules must express |
| `configuration-change-safety` | Change-review and approval discipline | The plan-review gate |
| `ci-cd-builder` | The pipeline that runs plan/apply | Where the gates live |

### Downstream (What This Skill Produces)

| Downstream Skill | Deliverable | What They'll Do With It |
|-----------------|------------|------------------------|
| `platform-engineer` | Reusable, reviewed modules | Compose them into the internal platform |
| `devops-engineer` | Converged, documented infrastructure | Operate and extend it |
| `site-reliability-engineer` | State, drift posture, and rollback paths | Run it with SLOs and toil budgets |

## Proactive Triggers **(STANDARD)**

- **A plan contains `destroy` on a resource with data** → Flag backup-before-apply. 🔴
- **State is local or unlocked** → Flag before the next shared apply. 🔴
- **A literal secret appears in a diff** → Flag and rotate, not just remove. 🔴
- **Provider pins are floating** → Flag as a reproducibility landmine. 🟡
- **Drift appears in every plan run** → Flag the out-of-band change source. 🟠
- **No rollback path documented after an apply** → Flag before the next change. 🟡

## Anti-Patterns **(STANDARD)**

| ❌ Anti-Pattern | ✅ Do This Instead |
|----------------|-------------------|
| ❌ "Quick console change, I'll code it later" | ✅ Code first, or record + import the exception immediately |
| ❌ Applying without reading the plan | ✅ Read the plan; search for destroy/replace; review before apply |
| ❌ Credentials in tfvars committed to the repo | ✅ Secrets manager reference; rotate anything that was exposed |
| ❌ One giant root module for everything | ✅ Service-boundary modules with explicit inputs/outputs |
| ❌ `force-unlock` at the first lock error | ✅ Confirm no active apply; force-unlock is the last resort |
| ❌ Keeping dev and prod in the same state | ✅ Separate state, namespaces, and apply permissions per environment |

## State Log **(QUICK)**

| Turn | Action | Decision | Risk Accepted | Mitigation |
|------|--------|----------|---------------|-----------|
| 1 | Baseline plan run | No drift; state locked | None | — |
| 2 | Module diff written | Pin provider 1.x | Upgrade risk deferred | Pinned; upgrade is a separate change |
| 3 | Plan reviewed | One `replace` on a stateless resource | Brief downtime | Approved; apply scheduled |

**Anti-Drift Check:** Before each response, verify:
1. Did the last action match the plan?
2. Are we still converging reality to code?
3. Has any new information (a lock, a failed apply) invalidated the rollback path?

## Production Checklist **(STANDARD)**

- [ ] **CR1:** Complete when the full desired state is expressed in code — verify with a clean-clone `plan`
- [ ] **CR2:** Complete when state is remote, locked, encrypted, and backed up
- [ ] **CR3:** Complete when provider and module versions are pinned
- [ ] **CR4:** Complete when a reviewed plan exists for the change — verify the review record
- [ ] **CR5:** Complete when the apply matched the plan counts — verify apply output vs plan
- [ ] **CR6:** Complete when secrets are referenced, never embedded — verify with a secret-scan
- [ ] **CR7:** Complete when destructive changes have a decision record and data backup
- [ ] **CR8:** Complete when post-apply plan reports no changes — verify convergence
- [ ] **CR9:** Complete when environment separation is enforced by state and permissions
- [ ] **CR10:** Complete when the rollback path is documented and rehearsed
- [ ] **CR11:** Complete when CI runs plan on PRs and gated apply on merge
- [ ] **CR12:** Complete when drift is zero or every drift has an import/reconcile record

## What Good Looks Like **(QUICK)**

A change record that lets any teammate rebuild or undo the work: the module diff, the reviewed plan, the apply log, the post-apply convergence check, and the rollback path in one place. The infrastructure after the change is code-complete — a fresh clone plus `plan` yields `no changes` on every environment.

**Signs of Excellence:**
- Plans are read, not rubber-stamped, and destroy lines are discussed
- Drift is at zero because exceptions are imported within the hour
- Rollback has been rehearsed, not just written down

**Signs of Dysfunction:**
- Console changes that "will be coded later"
- Apply without plan, or plan without review
- State files in CI logs or a secrets manager full of `TODO` references

## Verification Guardrails **(STANDARD)**

### Pre-Apply
- [ ] The plan was generated from a clean state refresh
- [ ] A human reviewer approved the plan, including any destroy/replace lines

### Post-Apply
- [ ] The apply output matches the plan
- [ ] A follow-up plan returns no changes

## Deliberate Practice **(STANDARD)**

```mermaid
graph TD
    A[Write a module] --> B[Plan and review]
    B --> C[Apply in a sandbox environment]
    C --> D[Inject drift and reconcile it]
    D --> E[Rehearse rollback]
    E --> A
```

| Level | Routine | Time | Success Metric |
|-------|---------|------|---------------|
| Novice | Write and apply one resource with reviewed plan | 30 min | Convergence on the second plan |
| Intermediate | Build a module with variables and outputs | 1 hr | Reused by another environment |
| Advanced | Inject drift, reconcile, rehearse rollback | Half day | Drift reconciled without surprise |
| Expert | Design state architecture and golden paths | Monthly | Zero unlocked state, zero unrecorded drift |

## References **(QUICK)**
- **[VERIFIED]** — golden cases pass (`bash scripts/eval-skill.sh infrastructure-as-code-engineer`) and the corpus gates are green at commit time (2026-12-03).

- `references/additional-resources.md` — Module structure template, state backend comparison, drift playbook
- `docs/skills-landscape-2026-12.md` — why code-over-LLM and plan gates matter at scale

## Gotchas **(STANDARD)**
- **Failure mode:** an unhandled edge case ships without a guardrail — the Error Decoder lists the known ones.
- **When the workflow fails or breaks mid-run:** follow Error Recovery, then escalate at the hard boundary.
- **Worst case:** verification is skipped and a broken output is trusted as done.


- **State is a secret-bearing artifact.** Rotate anything a provider ever wrote into it — a credential leaked via state costs $1,000–$50,000 to rotate across a fleet.
- **`terraform apply` is convergent, not transactional.** A failure can leave partial changes; the state tells you which. Half-applied infra is $500–$5,000 in engineer-hours per reconciliation.
- **`no changes` proves convergence, not correctness.** Verify the resource works after applying.
- **Force-unlock is a footgun.** It exists for crashed applies, not for impatience; a premature unlock during a live apply can corrupt state at $1,000+ in repair cost.
- **Provider upgrades change plan behavior.** Pin versions and treat upgrades as their own reviewed change — a surprise `replace` of a data-bearing resource is a $10,000+ outage.
- **Names are permanent.** Renaming a resource is destroy + recreate; choose names before the first apply, because the rename tax is paid in downtime, not dollars alone.
