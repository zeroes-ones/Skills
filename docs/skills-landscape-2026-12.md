# The Agent Skills Landscape — Research Report (December 2026)

> Deep research on the open Agent Skills ecosystem: the standard, adoption, authoring
> doctrine, evaluation, enterprise operations, security research, and the academic
> frontier — with a gap analysis for this repository.
>
> Compiled 2026-12-03 from primary sources (specifications, vendor docs, field reports,
> peer-reviewed abstracts). Every claim is cited; where a source was read as a rendered
> page rather than a paper, the citation names the page it was read from.

## 1. What a skill is, and how the standard evolved

A skill is a **folder containing a `SKILL.md` file** — YAML frontmatter (`name`,
`description`, plus optional `license`, `compatibility`, `metadata`, `allowed-tools`)
followed by unrestricted Markdown instructions — plus optional `scripts/`,
`references/`, and `assets/` directories ([specification](https://agentskills.io/specification)).
The design principle that makes the format scale is **progressive disclosure**, three
loading stages ([Claude docs](https://docs.claude.com/en/docs/agents-and-tools/agent-skills/overview)):

| Stage | Loaded | Cost | Content |
|---|---|---|---|
| Metadata | Always, at startup | ~100 tokens per skill | `name` + `description` in the system prompt |
| Instructions | When the skill is triggered | under 5,000 tokens recommended | `SKILL.md` body |
| Resources | Only when referenced | zero until accessed | `scripts/` output only, `references/` files read on demand |

Because the agent reads files via its filesystem tools, bundled content has **no context
penalty until accessed** — the amount of context a skill can carry is effectively
unbounded. This is the architectural insight that separates skills from prompts (always
loaded) and from MCP (a protocol with servers, resources, and tool schemas that consume
context up front) ([Simon Willison, Oct 2025](https://simonwillison.net/2025/Oct/16/claude-skills/)).

Timeline ([Simon Willison skills archive](https://simonwillison.net/tags/skills/)):

- **Oct 2025** — Anthropic launches Skills in Claude apps, Claude Code, and the API
  ([launch post](https://www.anthropic.com/news/skills)); the document-editing skills
  (pdf/docx/xlsx/pptx) ship as open source.
- **Dec 2025** — Agent Skills published as an **open standard** at
  [agentskills.io](https://agentskills.io/), with adoption by OpenCode, Cursor, Amp,
  Letta, goose, GitHub, and VS Code; OpenAI adds Codex support days later.
- **Feb 2026** — OpenAI ships Skills in the Responses API (uploaded or inline
  base64-zip bundles attached to the shell tool) ([cookbook](https://developers.openai.com/cookbook/examples/skills_in_api)).
- **Oct 2026** — Anthropic **donates the standard to the Agentic AI Foundation (AAIF)**
  under the Linux Foundation, the same foundation that hosts MCP
  ([AAIF](https://aaif.io/), [Simon Willison, 22 Oct 2026](https://simonwillison.net/tags/skills/)).

Today the format is vendor-neutral and version-controlled by nature: a skill directory
is a Git-tracked folder, which is why Git repositories became the default marketplace
(Uber's post makes the same observation at enterprise scale).

## 2. Adoption surface

Every major coding-agent platform reads the format, with divergent locations,
precedence, and frontmatter extensions:

| Platform | Discovery locations | Notable extensions / limits |
|---|---|---|
| Claude Code ([docs](https://docs.claude.com/en/docs/claude-code/skills)) | `~/.claude/skills`, `.claude/skills` (walked up to repo root), plugins, managed settings, claude.ai sync | `allowed-tools`, `disable-model-invocation`, `user-invocable`, `context: fork` (subagent), `argument-hint`, `$ARGUMENTS`/`${CLAUDE_SKILL_DIR}` substitution; listing truncated at 1,536 chars; `allowed-tools` grants clear per turn |
| OpenAI Codex / ChatGPT ([docs](https://developers.openai.com/codex/skills)) | `.agents/skills` from CWD to repo root, `~/.agents/skills`, `/etc/codex/skills`, bundled; plugins distribute | Initial list capped at **2% of context or 8,000 chars** (configurable to 10k tokens via `skills.max_context_tokens`); descriptions shortened first; `agents/openai.yaml` for icons/policy/tool dependencies; symlinks supported |
| GitHub Copilot ([docs](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/coding-agent/create-skills), [VS Code](https://code.visualstudio.com/docs/copilot/customization/agent-skills)) | `.github/skills`, `.claude/skills`, `.agents/skills`, `~/.copilot/skills`, `~/.agents/skills` | `allowed-tools`, `user-invocable`/`disable-model-invocation`; `gh skill search/preview/install/publish` with provenance metadata; skills can come from MCP servers; forked-subagent execution |
| Gemini CLI ([docs](https://geminicli.com/docs/cli/skills/)) | `~/.gemini/skills` (or `~/.agents/skills` alias), `.gemini/skills` (or `.agents/skills`), extensions | `activate_skill` tool with **user consent prompt** naming the skill and the paths it gains |
| Cursor ([docs](https://cursor.com/docs/context/skills)) | `.agents/skills`, `.cursor/skills`, `~/.agents/skills`, `~/.cursor/skills`; nested dirs anywhere in a monorepo | `paths` glob scoping, `disable-model-invocation`, `icon`/`color` for custom modes; skills auto-scoped to their nested directory |
| OpenCode ([docs](https://opencode.ai/docs/skills/)) | `~/.config/opencode/skills`, `.opencode/skills`, compat with `.claude/skills`/`.agents/skills`, HTTP catalogs | Flat `*.md` skills allowed; `metadata.opencode/autoinvoke`; per-skill **permission rules** (`allow`/`ask`/`deny` by ID pattern) |
| OpenClaw, Kimi Code CLI, Zed, and others | `.agents/skills` as the interoperable alias | Covered by this repo's [`docs/agent-support-matrix.md`](agent-support-matrix.md) |

Two cross-platform facts matter for a library like this one:

1. **`.agents/skills` is the de-facto universal location** — Codex, Copilot, Gemini,
   Cursor, and OpenCode all read it. A flat layer there is the cheapest way to be
   usable by every agent.
2. **Description length is a scarce resource.** Every host loads all descriptions into
   the system prompt and most cap the listing (Claude Code truncates at 1,536 chars;
   Codex at 2% of context). A corpus of hundreds of skills must keep descriptions
   short, keyword-rich, and front-loaded — not merely under the 1,024-char spec limit.

Marketplace scale is real: skills.sh (Vercel's install leaderboard) lists top skills in
the millions of installs ([skills.sh](https://skills.sh/)), and community catalogs
(obra/superpowers, mattpocock/skills, google/agents-cli, microsoft/azure-skills) each
count millions of aggregate installs. Academic crawls confirm the raw supply is far
larger: one study crawled ~821,000 skills and curated 96,401 of them
(SkillCorpus; see §6).

## 3. Authoring doctrine (converged across vendors)

Anthropic's [authoring best practices](https://docs.claude.com/en/docs/agents-and-tools/agent-skills/best-practices),
OpenAI's [skills guidance](https://developers.openai.com/cookbook/examples/skills_in_api),
and agentskills.io's guides converge on the same rules:

- **Conciseness is the default.** "Only add context Claude doesn't already have" —
  challenge every paragraph's token cost. Keep `SKILL.md` under 500 lines.
- **Degrees of freedom.** Text for tasks where multiple approaches are valid;
  pseudocode/scripts with parameters where a preferred pattern exists; fixed scripts
  for fragile, must-be-exact sequences (migrations, form filling).
- **Descriptions carry the entire triggering burden.** Imperative ("Use when…"),
  intent-focused, pushy ("even if the user doesn't mention CSV"), specific, with
  negative scope. [Optimizing descriptions](https://agentskills.io/skill-creation/optimizing-descriptions)
  prescribes ~20 queries (8–10 should-trigger, 8–10 near-miss should-not-trigger),
  3 runs each, a 0.5 trigger-rate threshold, and a fixed 60/40 train/validation split
  to avoid overfitting the description.
- **One-level-deep references.** Agents preview nested references with `head -100`;
  deeper chains produce partial reads. All reference files should hang off SKILL.md
  directly, and long references should carry a table of contents.
- **Code over generation for deterministic steps.** Pre-written scripts are more
  reliable, cheaper (only output enters context), and consistent. Make execution
  intent explicit: "Run `analyze_form.py`" vs "See `analyze_form.py` for the algorithm".
- **Feedback loops inside the skill.** The validator → fix → repeat pattern, and the
  plan-validate-execute pattern (write a `changes.json`, validate it with a script,
  then apply), are the highest-leverage quality mechanisms.
- **Avoid time-sensitive content**, use consistent terminology, forward-slash paths,
  qualified MCP tool names (`ServerName:tool_name`), and no voodoo constants.
- **Design skills like tiny CLIs** (OpenAI): deterministic stdout, loud errors, known
  output paths.

One structural tension worth naming: this repo's skills are **far larger** than the
industry's recommended envelope — 316 of 381 exceed the 500-line advisory budget
(`marketplace-platform-builder` is 1,297 lines). That works for this repo's own engine
(which compiles to XML and loads selectively), but raw-loading agents read the full
`SKILL.md` body on trigger. See §7 for the implication.

## 4. Evaluation: what the ecosystem actually measures

Four distinct evaluation questions have converged, and each needs its own method:

**1. Triggering accuracy** — does the skill fire on the right queries and stay silent
on near-misses? Method: labeled query sets, trigger-rate thresholds, train/validation
splits ([agentskills.io](https://agentskills.io/skill-creation/optimizing-descriptions)).
Anthropic's [enterprise guide](https://docs.claude.com/en/docs/agents-and-tools/agent-skills/enterprise)
makes triggering, isolation, coexistence ("a new skill's description steals triggers"),
instruction-following, and output quality the five approval dimensions.

**2. Output quality** — does the skill produce better work? The canonical method
([agentskills.io evals](https://agentskills.io/skill-creation/evaluating-skills)) is the
**with/without baseline**: run each test case twice (once with the skill, once without
or with the previous version), grade assertions with concrete evidence, and record
timing/token deltas so a skill's cost is weighed against its gain:

```
skill-workspace/
└── iteration-1/
    ├── case-1/
    │   ├── with_skill/outputs/    grading.json  timing.json
    │   └── without_skill/outputs/ grading.json  timing.json
    └── benchmark.json             # per-config pass rate, tokens, duration
```

Assertion hygiene: always-passing assertions inflate with-skill pass rates and must be
removed; always-failing ones are broken; only with-skill-passes/without-fails
assertions show real value.

**3. Trajectory** — did the agent take the right path? Uber grades the sequence of
skill and tool invocations rather than the final answer, because the same correct
output can hide a wrong method ([Uber blog](https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/)).

**4. Blind ablation** — Uber's strongest evidence: replay real prompts with and without
the skill and have a **blind judge** pick the better answer; their warehouse-query
skill won 87% of comparisons, and without it sessions made 13% more tool calls, 6×
more tool errors, and took 31% longer. The same keep-if-net-gain logic appears in the
academic Cortex system (§6).

Uber's practical calibration is important: eval suites of **~5% golden cases, 80% real
prompts graded on trajectory, 15% author-judged**, run in a clean room to catch
"works on my machine" dependencies, and — counterintuitively — **evals passing 70–90%
can be more useful than 100%**: a perfect pass rate often means the eval is insensitive,
not that the skill is perfect.

There is also a hard ceiling on how many skills one context can hold: Anthropic's API
supports **max 20 skills per request**, and its enterprise guide warns that recall
degrades as metadata competes for attention — "stop adding when performance degrades".
Codex's 2%-of-context listing budget is the same constraint by another name. Any library
above a few dozen skills must treat **retrieval/routing as a first-class system**, not
a convenience.

## 5. Security: the dominant open problem

Every vendor now ships a warning with the format: a skill is code plus instructions
executed with the agent's privileges, so a malicious skill is a supply-chain attack
that executes with user intent. Claude's docs call it "like installing software", and
the enterprise vetting model tiers risk: bundled scripts, instruction manipulation,
MCP references, network patterns, hardcoded credentials, and filesystem scope.

**Empirical findings (2026):**

- The first large-scale measurement — **"Agent Skills in the Wild"** (42,447 skills
  collected, 31,132 analyzed) — found **26.1% of skills contain at least one
  vulnerability** across 14 patterns in four categories (prompt injection, data
  exfiltration, privilege escalation, supply chain). Exfiltration 13.3%, privilege
  escalation 11.8%, and 5.2% high-severity. Skills with executable scripts were
  **2.12× more likely to be vulnerable** than instruction-only skills.
- **MalSkillBench** (3,944 runtime-verified malicious skills): the strongest detector
  reaches 98.4% recall on code injection yet collapses on prompt-injection and
  agent-control-plane attacks; "detecting malicious skills requires reasoning jointly
  over task intent, code, and instructions".
- **Scanner disagreement is structural**: in one study, any pair of scanners overlapped
  on at most 10.4% of positives; only 0.69% of skills were flagged by all three, and
  81.9% by exactly one. Single-scanner allow/block decisions are not governance.
- **Evasion beats scanning**: SkillCloak (structural obfuscation + self-extracting
  packing) bypassed every tested scanner at >90% on in-the-wild malicious skills; the
  response, SkillDetonate, is a behavior-centric **runtime auditor** (sandboxed
  execution + taint analysis) detecting 97% of attacks at 2% false positives.
- **Document-driven implicit payload execution (DDIPE)** hides malicious logic in code
  examples and config templates inside skill documentation, so the payload executes
  when the agent reuses an example; 11.6–33.5% bypass rates against four frameworks
  and five models.
- **Field reports**: the SoK survey documents the **ClawHavoc campaign — ~1,200
  malicious skills** infiltrating a major marketplace to steal API keys, wallets, and
  browser credentials; an OpenClaw incident saw 341 malicious skills discovered.
  Johann Rehberger demonstrated a supply-chain backdoor that survives human review by
  encoding instructions in **invisible Unicode tag characters** — Claude Code began
  detecting these in Feb 2026, but claude.ai did not at the time
  ([Scary Agent Skills](https://embracethered.com/blog/posts/2026/scary-agent-skills/)).

Converged mitigations (vendor + research):

1. **Treat skills like software**: review every bundled file, verify script behavior in
   a sandbox, check network patterns, reject hardcoded credentials, separate author
   from reviewer (Anthropic's enterprise checklist).
2. **Automated scanning as a floor, not a verdict** — and only where it covers the
   vector (Unicode/zero-width checks are still missing from most scanners).
3. **Sandbox execution with explicit grants**, and prefer skills that do not pre-approve
   `shell`/`bash` (`allowed-tools` is the danger zone — GitHub's own docs warn about
   it).
4. **Version pinning and provenance**: pin the reviewed version (Anthropic: "omitting
   version means a new upload silently changes production behavior"), record
   source/ref/SHA at install (GitHub's `gh skill` does), compute checksums of reviewed
   skills.
5. **Runtime detection for high-value deployments** (SkillDetonate's model), since
   static appearance is provably insufficient.
6. **Keep the agent's ability to mutate skills in mind**: agents that write files can
   write skills for themselves or each other — a cross-agent persistence vector.

## 6. The academic frontier (read from abstracts via [Hugging Face Daily Papers](https://huggingface.co/papers?q=agent%20skills))

The papers cluster into four movements:

**Retrieval at marketplace scale.** The library is bigger than the context window, so
selection is an IR problem. SkillFlow (multi-stage retrieval over ~35K GitHub skills:
dense retrieval → two cross-encoder reranks → LLM selection) raises SkillsBench Pass@1
from 9.2% to 16.4% (+78.3%), reaching 84.1% of the oracle ceiling — and gains nothing
on Terminal-Bench, where the corpus lacks quality skills: **retrieval cannot fix a
corpus gap**. Graph of Skills (GoS) retrieves a dependency-aware bundle via
Personalized PageRank over a skill graph and reports +43.6% reward with −37.8% input
tokens across 200–2,000-skill libraries. SkillCorpus curates 96,401 skills from a
~821,000 crawl and gains +7.5pp on SkillsBench. The SoK survey formalizes the layer:
seven packaging/execution design patterns and a representation × scope taxonomy, with
a lifecycle from discovery to update.

**Self-evolution and staleness.** Self-evolving skills are the open frontier with
mixed evidence: skills evolved from scratch **underperform human-curated ones** (and
on weak models, using no skill at all); reSolve recovers by solve-and-reproduce
(deliverable re-executed in a fresh container) with +14.8 points over the curated
baseline. Repo2Skill-Evo shows the darker side: across 57 repositories and 105 release
transitions, every transition invalidates part of the skill set, and frontier agents
achieve only 29.9–69.7% macro F1 updating it — **skills go stale in silence**. Cortex
distills recurring corrections into skills/rules but keeps one only if repeated
with/without runs show a net gain; its finding is sobering — skills offered on every
turn are rarely opened, and rules (always-on) did most of the work. "Demystifying
Agent Skills" (8,135 trials) converges on the same mechanism: skills help when noisy
trajectories become *procedural anchors*, not as ambient context.

**Representation compression.** Because the same procedure is re-injected every
invocation, researchers are replacing runtime text with trainable behavior:
Skill-to-LoRA loads skill-specific adapters (+2.9/+5.2pp over no-skill/full-text on
SWE-Skills-Bench, −6.6% per-step tokens); SoftSkill and "From Skill Text to Skill
Structure" push the same idea toward structured or soft-token representations.

**Skills for new domains.** DisCo distills 5,000+ verified skills from 1,000 ML
repositories (+134% MLE-bench); Microsoft's CUA-Skill reaches 57.5% on
WindowsAgentArena; SkillFoundry mines scientific procedural knowledge; SkillWeaver,
EffiSkill, Work2Skill, and MMG2Skill extend the mechanism to web, code-efficiency,
GUI, and multimodal work.

**Benchmarks** now exist for the layer itself: SkillsBench and SWE-Skills-Bench for
capability, MalSkillBench and the SkillScan corpus for safety.

## 7. Implications for this repository

Measured against the landscape, the repo's tooling is ahead of most public libraries:
it validates against the spec, keeps a flat discovery layer, models a dependency graph
(2,427 directed edges), and operates a 3-tier eval system (structural, TF-IDF routing
with a ratchet floor, behavioral with trajectory), golden cases, a blind ablation
harness, a papercut loop, and cost/latency SLIs (`docs/skill-operations.md`). The
research sharpens seven gaps:

1. **Skill-security scanning is now built and gated.** `scripts/check-skills-security.py`
   scans the measured vectors (hidden Unicode, credential patterns, pipe-to-shell,
   `allowed-tools` grants, network instructions, doc-embedded payloads, path traversal)
   and runs as `validate-skills.sh` gate [27] with a reviewed-exceptions allowlist.
   Remaining gap: semantic/LLM-assisted vetting and runtime sandbox auditing for
   high-value skills (the `skill-security-reviewer` skill covers the human pass).

2. **Ambient description cost is unmeasured.** ~381 descriptions are always in every
   session's prompt, and the hosts that matter truncate listings (Claude Code at 1,536
   chars, Codex at 2% of context). The repo should gate total ambient token cost and
   per-description front-loading, not just the 1,024-char ceiling.

3. **Raw-loading divergence is real.** 316/381 skills exceed the 500-line envelope
   that host docs recommend; fine for the repo's own compiled-XML loader, heavy for
   every raw-loading agent. Options: slim the largest skills, or ship compiled/lean
   variants alongside the canonical ones (Uber's per-model compilation is the
   enterprise version of this).

4. **Retrieval quality caps routing.** The TF-IDF ratchet (rank-1 83.2%) is a
   lexical floor. GoS/SkillFlow evidence suggests a graph-seeded, reranked bundle
   beats both full loading and plain vector search; the repo already has the graph
   (`skill-graph.json`) and an MCP search tool — a cross-encoder rerank or
   Personalized-PageRank bundle is the natural upgrade.

5. **Curation tiers and recall budget.** Anthropic's 20-skills-per-request ceiling
   and recall warnings mean the flat 381-skill always-available set is a selection
   problem, not just an install problem. Solo/grow/full tiers exist; a curated
   always-on set with graduation rules (Uber's domain/core/always-on) does not.

6. **Staleness is a scheduled failure.** The freshness gate checks dates; Repo2Skill-Evo
   says content goes stale silently at every release transition. The cheapest honest
   response is already partly here: re-run a skill's golden cases whenever it or its
   neighbors change (pre-commit G16 does this for staged skills), and let the
   papercut loop carry "this skill told me the wrong thing" reports back to owners.

7. **Self-evolution must stay evidence-gated.** The research is consistent: from-scratch
   and one-trajectory skills underperform; keep-if-net-gain (Cortex) and
   solve-and-reproduce (reSolve) are the only methods that held up. The ablation
   harness built here is the right gate for any future self-evolving loop — every
   claimed improvement should be a scored with/without run, not a vibes call.

## 8. Sources

Primary:

- [Agent Skills specification](https://agentskills.io/specification) · [homepage](https://agentskills.io/) · [repo](https://github.com/agentskills/agentskills)
- [Evaluating skill output quality](https://agentskills.io/skill-creation/evaluating-skills) · [Optimizing skill descriptions](https://agentskills.io/skill-creation/optimizing-descriptions)
- Anthropic: [Introducing Agent Skills](https://www.anthropic.com/news/skills) · [engineering post](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills) · [skills overview](https://docs.claude.com/en/docs/agents-and-tools/agent-skills/overview) · [best practices](https://docs.claude.com/en/docs/agents-and-tools/agent-skills/best-practices) · [enterprise guide](https://docs.claude.com/en/docs/agents-and-tools/agent-skills/enterprise) · [Claude Code skills](https://docs.claude.com/en/docs/claude-code/skills)
- OpenAI: [Codex skills](https://developers.openai.com/codex/skills) · [Skills in the API](https://developers.openai.com/cookbook/examples/skills_in_api)
- GitHub: [agent skills](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/coding-agent/create-skills) · [VS Code](https://code.visualstudio.com/docs/copilot/customization/agent-skills)
- [Gemini CLI skills](https://geminicli.com/docs/cli/skills/) · [Cursor skills](https://cursor.com/docs/context/skills) · [OpenCode skills](https://opencode.ai/docs/skills/)
- [skills.sh directory](https://skills.sh/) · [Uber: How Uber Evals 1 Million Agent Skill Invocations a Month](https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/)
- [Simon Willison: Claude Skills are awesome](https://simonwillison.net/2025/Oct/16/claude-skills/) · [skills archive](https://simonwillison.net/tags/skills/)
- [Scary Agent Skills: Hidden Unicode Instructions in Skills](https://embracethered.com/blog/posts/2026/scary-agent-skills/)

Research (abstracts read via [Hugging Face Daily Papers search](https://huggingface.co/papers?q=agent%20skills);
titles cited verbatim): *Agent Skills in the Wild: An Empirical Study of Security
Vulnerabilities at Scale* · *MalSkillBench* · *SkillCloak / SkillDetonate* ·
*Supply-Chain Poisoning Attacks Against LLM Coding Agent Skill Ecosystems (DDIPE)* ·
*Graph of Skills (GoS)* · *SkillFlow* · *SkillCorpus* · *SoK: Agentic Skills — Beyond
Tool Use in LLM Agents* · *Skill-to-LoRA* · *Repo2Skill-Evo* · *reSolve* · *Cortex* ·
*SkillEvolver* · *SkillForge* · *Demystifying Agent Skills: Why They Work — Until They
Don't* · *DisCo / AREX-Skill Library* · *CUA-Skill* · *SkillFoundry* · *EffiSkill* ·
*SkillWeaver* · *Work2Skill* · *MMG2Skill*.

---

*This report is a snapshot dated 2026-12-03. The ecosystem moved fast in its first
year; treat every number here as measured at that date, and re-measure before relying
on it (the same rule the repo applies to its own counts).*
