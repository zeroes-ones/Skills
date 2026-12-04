#!/usr/bin/env python3
"""
ablate-skill.py — blind with/without-skill ablation harness (stdlib only).

A skill can look useful and still cost more than it returns. Uber's ablation method
replays the same real prompt once with the skill and once without it, hides which
answer came from which condition, and lets a blind judge choose the better one. This
tool does the bookkeeping around that experiment without calling a model:

    plan   validate a skill and a prompt set, write paired run files with the
           with/without assignment shuffled per prompt, and emit a blind judge
           packet that never reveals the condition. The unblinding key stays in
           plan.json.
    score  read the filled results JSONL, unblind the verdicts, and report the
           with-skill win rate with a Wilson 95% interval against the 50% no-effect
           line.

A result is only as honest as the prompts and the judge: use real prompts from
sessions, never hand-written expected answers, and keep the judge blind.

Usage:
    python3 scripts/ablate-skill.py plan --skill code-reviewer \
        --prompts prompts.jsonl --out /tmp/ablation
    python3 scripts/ablate-skill.py score --plan /tmp/ablation/plan.json \
        --results /tmp/ablation/results.jsonl
    python3 scripts/ablate-skill.py --selftest

Prompts: JSONL `{"id": "...", "input": "..."}` per line, or a JSON array of the
same objects, or `{"prompts": [...]}`.

Results: JSONL `{"id": "...", "A_output": "...", "B_output": "...",
"verdict": "A|B|tie", "note": "..."}`. Fill results.template.jsonl after running
both files for each prompt and judging them without looking at plan.json.
"""

import argparse
import datetime
import hashlib
import json
import math
import pathlib
import shutil
import sys
import tempfile

RUN_TEMPLATE = """\
CONDITION: {condition}
SKILL: {skill}
PROMPT_ID: {prompt_id}

{instruction}

TASK
----
{input}
"""


def repo_root():
    return pathlib.Path(__file__).resolve().parent.parent


def skill_exists(name):
    root = repo_root() / "skills"
    return any(p.parent.name == name for p in root.glob("*/**/SKILL.md"))


def load_prompts(path):
    p = pathlib.Path(path)
    if not p.exists():
        raise SystemExit(f"prompts file not found: {p}")
    text = p.read_text(encoding="utf-8")
    rows = []
    if p.suffix == ".jsonl":
        for lineno, line in enumerate(text.splitlines(), 1):
            line = line.strip()
            if not line:
                continue
            try:
                rows.append(json.loads(line))
            except ValueError as exc:
                raise SystemExit(f"{p}:{lineno}: invalid JSON: {exc}")
    else:
        try:
            data = json.loads(text)
        except ValueError as exc:
            raise SystemExit(f"{p}: invalid JSON: {exc}")
        rows = data.get("prompts", []) if isinstance(data, dict) else data
    if not isinstance(rows, list):
        raise SystemExit("prompts must be a list (or {\"prompts\": [...]})")

    prompts, seen = [], set()
    for i, row in enumerate(rows, 1):
        if not isinstance(row, dict):
            raise SystemExit(f"prompt {i}: expected an object")
        pid = str(row.get("id", "")).strip()
        text = str(row.get("input", "")).strip()
        if not pid or not text:
            raise SystemExit(f"prompt {i}: both id and input are required")
        if pid in seen:
            raise SystemExit(f"duplicate prompt id: {pid}")
        seen.add(pid)
        prompts.append({"id": pid, "input": text})
    if not prompts:
        raise SystemExit("no prompts loaded")
    return prompts


def assignment(skill, prompt_id, seed):
    """Stable per-prompt A/B assignment; the key is the only place it is recorded."""
    digest = hashlib.sha256(f"{skill}\0{prompt_id}\0{seed}".encode("utf-8")).digest()
    return "A" if digest[0] % 2 == 0 else "B"


def command_plan(args):
    if not skill_exists(args.skill):
        raise SystemExit(f"unknown skill: {args.skill} (expected skills/*/{args.skill}/SKILL.md)")
    prompts = load_prompts(args.prompts)

    out = pathlib.Path(args.out)
    if out.exists() and any(out.iterdir()):
        if not args.force:
            raise SystemExit(f"output directory is not empty: {out} (use --force to replace run files)")
        for child in out.iterdir():
            if child.is_dir():
                shutil.rmtree(child)
            else:
                child.unlink()
    out.mkdir(parents=True, exist_ok=True)
    runs = out / "runs"
    runs.mkdir(exist_ok=True)

    plan = {
        "schema": "ablate-skill/plan/v1",
        "created": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "skill": args.skill,
        "seed": args.seed,
        "prompts": [],
        "key": {},
    }
    template_rows = []

    for prompt in prompts:
        cond = assignment(args.skill, prompt["id"], args.seed)
        other = "B" if cond == "A" else "A"
        plan["prompts"].append({"id": prompt["id"], "input": prompt["input"]})
        plan["key"][prompt["id"]] = {cond: "with", other: "without"}

        for slot in ("A", "B"):
            condition = "with-skill" if plan["key"][prompt["id"]][slot] == "with" else "without-skill"
            instruction = (
                f"Load the `{args.skill}` skill and follow it while completing the task."
                if condition == "with-skill"
                else f"Do not load the `{args.skill}` skill. Complete the task without it."
            )
            (runs / f"{prompt['id']}-{slot}.md").write_text(
                RUN_TEMPLATE.format(
                    condition=condition,
                    skill=args.skill,
                    prompt_id=prompt["id"],
                    instruction=instruction,
                    input=prompt["input"],
                ),
                encoding="utf-8",
            )

        template_rows.append({
            "id": prompt["id"],
            "A_output": "",
            "B_output": "",
            "verdict": "",
            "note": "A, B, or tie — judge without reading plan.json",
        })

    (out / "plan.json").write_text(json.dumps(plan, indent=2) + "\n", encoding="utf-8")
    with (out / "results.template.jsonl").open("w", encoding="utf-8") as fh:
        for row in template_rows:
            fh.write(json.dumps(row, sort_keys=True) + "\n")
    (out / "README.md").write_text(
        "# Ablation run\n\n"
        "1. For each prompt, run `runs/<id>-A.md` and `runs/<id>-B.md` in the same agent "
        "and model configuration.\n"
        "2. Paste both answers into `results.template.jsonl` (save as `results.jsonl`).\n"
        "3. Have a blind judge pick A, B, or tie. Do not open `plan.json` first.\n"
        "4. Score: `python3 scripts/ablate-skill.py score --plan plan.json --results results.jsonl`\n",
        encoding="utf-8",
    )

    print(f"planned {len(prompts)} prompt(s) for {args.skill}")
    print(f"  run files:       {runs}")
    print(f"  judge template:  {out / 'results.template.jsonl'}")
    print(f"  unblinding key:  {out / 'plan.json'} (do not show the judge)")
    return 0


def load_results(path):
    p = pathlib.Path(path)
    if not p.exists():
        raise SystemExit(f"results file not found: {p}")
    rows = []
    for lineno, line in enumerate(p.read_text(encoding="utf-8").splitlines(), 1):
        line = line.strip()
        if not line:
            continue
        try:
            row = json.loads(line)
        except ValueError as exc:
            raise SystemExit(f"{p}:{lineno}: invalid JSON: {exc}")
        if isinstance(row, dict):
            rows.append(row)
    return rows


def wilson(wins, n, z=1.96):
    if n == 0:
        return (0.0, 0.0)
    p = wins / n
    denom = 1 + z * z / n
    centre = (p + z * z / (2 * n)) / denom
    margin = z * math.sqrt((p * (1 - p) + z * z / (4 * n)) / n) / denom
    return (max(0.0, centre - margin), min(1.0, centre + margin))


def command_score(args):
    plan_path = pathlib.Path(args.plan)
    if not plan_path.exists():
        raise SystemExit(f"plan file not found: {plan_path}")
    plan = json.loads(plan_path.read_text(encoding="utf-8"))
    key = plan.get("key") or {}
    results = load_results(args.results)

    wins = losses = ties = 0
    skipped = 0
    rows = []
    seen = set()
    for row in results:
        pid = str(row.get("id", "")).strip()
        verdict = str(row.get("verdict", "")).strip().upper()
        if pid in seen:
            raise SystemExit(f"duplicate result id: {pid} (one result per prompt)")
        if pid:
            seen.add(pid)
        if pid not in key or verdict not in ("A", "B", "TIE") or not row.get("A_output") or not row.get("B_output"):
            skipped += 1
            continue
        mapping = key[pid]
        if verdict == "TIE":
            ties += 1
            outcome = "tie"
        else:
            winner = mapping.get(verdict)
            if winner == "with":
                wins += 1
                outcome = "with-skill"
            elif winner == "without":
                losses += 1
                outcome = "without-skill"
            else:
                skipped += 1
                continue
        rows.append({"id": pid, "verdict": verdict, "winner": outcome})

    decisive = wins + losses
    win_rate = wins / decisive if decisive else None
    low, high = wilson(wins, decisive)
    if decisive == 0:
        call = "no evidence"
    elif low > 0.5:
        call = "skill helps"
    elif high < 0.5:
        call = "skill hurts"
    else:
        call = "inconclusive"

    summary = {
        "skill": plan.get("skill"),
        "prompts_planned": len(plan.get("prompts") or []),
        "scored": wins + losses + ties,
        "skipped": skipped,
        "wins": wins,
        "losses": losses,
        "ties": ties,
        "decisive": decisive,
        "win_rate": round(win_rate, 4) if win_rate is not None else None,
        "wilson_95": [round(low, 4), round(high, 4)],
        "no_effect_line": 0.5,
        "call": call,
        "rows": rows,
    }

    if args.json:
        print(json.dumps(summary, indent=2))
    else:
        print(f"skill: {summary['skill']}")
        print(f"scored: {summary['scored']}/{summary['prompts_planned']} "
              f"(wins {wins}, losses {losses}, ties {ties}, skipped {skipped})")
        if decisive:
            print(f"with-skill win rate: {win_rate:.1%} "
                  f"(Wilson 95% {low:.1%}..{high:.1%}; no-effect 50%)")
        else:
            print("with-skill win rate: n/a — no decisive comparisons")
        print(f"call: {call}")
    return 0


def run_selftest():
    checks = failed = 0

    def check(name, condition):
        nonlocal checks, failed
        checks += 1
        if condition:
            print(f"PASS {name}")
        else:
            failed += 1
            print(f"FAIL {name}")

    with tempfile.TemporaryDirectory() as tmp:
        tmp = pathlib.Path(tmp)
        prompt_ids = [f"p{i}" for i in range(1, 11)]
        prompts = tmp / "prompts.jsonl"
        prompts.write_text(
            "\n".join(json.dumps({
                "id": pid,
                "input": f"Review change {pid}",
            }) for pid in prompt_ids) + "\n",
            encoding="utf-8",
        )
        out = tmp / "run"
        args = argparse.Namespace(skill="code-reviewer", prompts=str(prompts),
                                  out=str(out), seed="selftest", force=False)
        import contextlib
        import io
        with contextlib.redirect_stdout(io.StringIO()):
            command_plan(args)
        plan = json.loads((out / "plan.json").read_text(encoding="utf-8"))
        check("plan records every prompt", len(plan["prompts"]) == 10)
        check("key maps both slots for every prompt",
              all(set(plan["key"][pid]) == {"A", "B"} and
                  sorted(plan["key"][pid].values()) == ["with", "without"]
                  for pid in plan["key"]))
        check("run files exist for both slots",
              all((out / "runs" / f"{pid}-{slot}.md").exists()
                  for pid in prompt_ids for slot in ("A", "B")))
        judge_text = (out / "results.template.jsonl").read_text(encoding="utf-8")
        check("judge template does not leak the condition",
              "with-skill" not in judge_text and "without-skill" not in judge_text)

        results = tmp / "results.jsonl"
        result_rows = []
        for i, pid in enumerate(prompt_ids):
            mapping = plan["key"][pid]
            winner = "with" if i < 7 else "without" if i < 9 else None
            if winner is None:
                verdict = "tie"
            else:
                verdict = next(slot for slot, cond in mapping.items() if cond == winner)
            result_rows.append({"id": pid, "A_output": "a", "B_output": "b", "verdict": verdict})
        results.write_text("\n".join(json.dumps(r) for r in result_rows) + "\n", encoding="utf-8")

        score_args = argparse.Namespace(plan=str(out / "plan.json"), results=str(results), json=True)
        # Capture the score summary directly instead of parsing stdout.
        plan_key = plan["key"]
        wins = sum(1 for r in result_rows
                   if r["verdict"] != "tie" and plan_key[r["id"]][r["verdict"]] == "with")
        losses = sum(1 for r in result_rows
                     if r["verdict"] != "tie" and plan_key[r["id"]][r["verdict"]] == "without")
        check("synthetic score has 7 wins and 2 losses", wins == 7 and losses == 2)
        low, high = wilson(wins, wins + losses)
        check("Wilson interval brackets the observed rate", low < wins / (wins + losses) < high)
        check("Wilson interval stays inside [0,1]", 0 <= low <= high <= 1)

        buf = io.StringIO()
        with contextlib.redirect_stdout(buf):
            rc = command_score(score_args)
        summary = json.loads(buf.getvalue())
        check("score command exits 0", rc == 0)
        check("score reports 7/9 decisive win rate", summary["win_rate"] == 0.7778)
        check("score reports 1 tie", summary["ties"] == 1)

    print(f"\nselftest: {checks} checks, {failed} failed")
    return 0 if failed == 0 else 1


def main(argv=None):
    ap = argparse.ArgumentParser(description="Blind with/without-skill ablation harness.")
    ap.add_argument("--selftest", action="store_true", help="run tool self-test")
    sub = ap.add_subparsers(dest="command")

    p_plan = sub.add_parser("plan", help="write paired run files and a blind judge packet")
    p_plan.add_argument("--skill", required=True)
    p_plan.add_argument("--prompts", required=True)
    p_plan.add_argument("--out", required=True)
    p_plan.add_argument("--seed", default="default", help="stable A/B assignment seed")
    p_plan.add_argument("--force", action="store_true", help="replace a non-empty output directory")

    p_score = sub.add_parser("score", help="unblind results and report with-skill win rate")
    p_score.add_argument("--plan", required=True)
    p_score.add_argument("--results", required=True)
    p_score.add_argument("--json", action="store_true")

    args = ap.parse_args(argv)
    if args.selftest:
        return run_selftest()
    if args.command == "plan":
        return command_plan(args)
    if args.command == "score":
        return command_score(args)
    ap.print_help()
    return 2


if __name__ == "__main__":
    sys.exit(main())
