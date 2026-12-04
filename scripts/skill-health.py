#!/usr/bin/env python3
"""
skill-health.py — per-skill SLIs and promotion/demotion suggestions (stdlib only).

The measurement layer that turns "a library of skills" into "an operating skill corpus":
for every skill it computes health signals from the artefacts the repo already owns —

    structure   : template/audit basics (frontmatter, status, updated-date age)
    golden      : the skill's golden cases (evals/golden/<skill>/cases.json), run live
    routing     : whether the skill is exercised by the tier-2 routing corpus
    usage       : optional trace/run-state inputs — invocations, tokens, cost and latency

and combines them into one SUGGESTION per skill: keep / promote / repair / needs-evals /
refresh / review. It is a report plus an optional gate: --enforce exits 1 when any skill
with golden cases fails them (an eval-gated promotion boundary, not a style opinion).

Cost and latency are executor-reported. `cost_measured` / `latency_measured` distinguish
"spent nothing" from "not measured", so an unreported run is never read as free or instant.

CLI:
    python3 scripts/skill-health.py                    # table over the whole corpus
    python3 scripts/skill-health.py --json             # machine-readable
    python3 scripts/skill-health.py --traces traces/   # fold in usage from OTel JSONL
    python3 scripts/skill-health.py --states /tmp/run  # fold in run-state checkpoints
    python3 scripts/skill-health.py --enforce          # fail on any golden-case failure
    python3 scripts/skill-health.py --selftest         # tool self-test
"""

import argparse
import datetime
import json
import pathlib
import re
import subprocess
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
SKILLS = ROOT / "skills"
GOLDEN = ROOT / "evals" / "golden"
HARNESS = ROOT / "scripts" / "lib" / "eval-golden.py"

STALE_DAYS = 365


def scan_skills():
    skills = []
    for p in sorted(SKILLS.glob("*/**/SKILL.md")):
        c = p.read_text()
        name = p.parent.name
        domain = p.parent.parent.name
        fm = re.search(r"^---\n(.*?)\n---", c, re.S)
        front = fm.group(1) if fm else ""
        status = re.search(r"^status:\s*(\S+)", front, re.M)
        updated = re.search(r"^updated:\s*[\"']?(\d{4}-\d{2}-\d{2})", front, re.M)
        age_days = None
        if updated:
            d = datetime.date.fromisoformat(updated.group(1))
            age_days = (datetime.date.today() - d).days
        skills.append({
            "name": name, "domain": domain,
            "status": status.group(1).strip("'\"") if status else "unknown",
            "age_days": age_days,
            "golden_cases": (GOLDEN / name / "cases.json").exists(),
        })
    return skills


def golden_pass(name):
    if not (GOLDEN / name / "cases.json").exists():
        return None
    r = subprocess.run(
        [sys.executable, str(HARNESS), "--cases", str(GOLDEN / name / "cases.json")],
        capture_output=True, text=True)
    return r.returncode == 0


def routing_coverage():
    covered = {}
    for f in ("tier2-routing-evals.json", "tier2-routing-adversarial.json"):
        p = ROOT / "evals" / f
        if not p.exists():
            continue
        try:
            d = json.loads(p.read_text())
        except ValueError:
            continue
        for suite in d.get("suites", []):
            for sc in suite.get("scenarios", []):
                covered[sc.get("expected")] = True
                for b in sc.get("must_not_route", []):
                    covered.setdefault(b, False)  # exercised as distractor only
    return covered


def empty_usage():
    return {
        "invocations": 0, "tokens_in": 0, "tokens_out": 0, "cost_usd": 0.0,
        "duration_ms": 0, "cost_measured": False, "latency_measured": False,
    }


def _add_usage(usage, name, rec, key=None, seen=None):
    """Fold one node/span record into the per-skill aggregate.

    `key` is a canonical identity (e.g. `workflow.node`) so that the same
    execution represented twice — once as a run-state node and once as its
    exported trace span — counts once, not twice.
    """
    name = (name or "").strip()
    if not name or name.startswith("session."):
        return
    if key and seen is not None:
        if key in seen:
            return
        seen.add(key)
    agg = usage.setdefault(name, empty_usage())
    agg["invocations"] += 1
    tin = rec.get("tokens_in")
    tout = rec.get("tokens_out")
    cost = rec.get("cost_usd")
    duration = rec.get("duration_ms", rec.get("latency_ms"))
    if tin is not None:
        agg["tokens_in"] += int(tin or 0)
    if tout is not None:
        agg["tokens_out"] += int(tout or 0)
    if cost is not None:
        agg["cost_usd"] = round(agg["cost_usd"] + float(cost or 0.0), 6)
        agg["cost_measured"] = True
    if duration is not None:
        agg["duration_ms"] += int(duration or 0)
        agg["latency_measured"] = True


def _span_workflow(span):
    """Recover the workflow name from an export-traces span name."""
    m = re.match(r"^workflow\.([^.]+)\.node\.", span.get("name") or "")
    return m.group(1) if m else None


def _object_usage(obj, usage, seen):
    """Extract skill usage from one run-state, span, or JSONL object."""
    if not isinstance(obj, dict):
        return

    nodes = obj.get("nodes")
    if isinstance(nodes, dict):
        wf = obj.get("workflow") or "run"
        for name, rec in nodes.items():
            if isinstance(rec, dict):
                cost = rec.get("cost") or {}
                flat = {
                    "tokens_in": cost.get("tokens_in"),
                    "tokens_out": cost.get("tokens_out"),
                    # `reported: false` means the executor said nothing — UNKNOWN, not free.
                    "cost_usd": cost.get("cost_usd") if cost.get("reported") else None,
                    "duration_ms": rec.get("duration_ms"),
                }
                _add_usage(usage, name, flat, key=f"{wf}.{name}", seen=seen)

    spans = obj.get("spans")
    if isinstance(spans, list):
        for span in spans:
            if not isinstance(span, dict):
                continue
            attrs = dict(span.get("attributes") or {})
            name = attrs.get("node") or attrs.get("skill") or ""
            if attrs.get("usage_reported") is False:
                attrs["cost_usd"] = None
            if attrs.get("latency_measured") is False:
                attrs["latency_ms"] = None
            wf = _span_workflow(span)
            key = f"{wf}.{name}" if (wf and name) else (span.get("span_id") or f"span:{span.get('name')}")
            _add_usage(usage, name, attrs, key=key, seen=seen)

    # A bare span record (one JSONL line from export-traces.py).
    attrs = obj.get("attributes")
    if isinstance(attrs, dict):
        name = attrs.get("node") or attrs.get("skill") or ""
        if name:
            clean = dict(attrs)
            if clean.get("usage_reported") is False:
                clean["cost_usd"] = None
            if clean.get("latency_measured") is False:
                clean["latency_ms"] = None
            wf = _span_workflow(obj)
            key = f"{wf}.{name}" if wf else (obj.get("span_id") or f"span:{obj.get('name')}")
            _add_usage(usage, name, clean, key=key, seen=seen)

    # A generic record that names its skill directly.
    name = (obj.get("skill") or obj.get("name") or "").strip()
    if name and not name.startswith("session."):
        flat = {
            "tokens_in": obj.get("tokens_in"),
            "tokens_out": obj.get("tokens_out"),
            "cost_usd": obj.get("cost_usd"),
            "duration_ms": obj.get("duration_ms", obj.get("latency_ms")),
        }
        key = f"span:{obj['span_id']}" if obj.get("span_id") else None
        _add_usage(usage, name, flat, key=key, seen=seen)


def usage_from_dir(d, kinds):
    """Aggregate invocations, tokens, cost and latency from JSON/JSONL inputs.

    The same execution recorded twice (run-state node + exported span) counts
    once: both carry the canonical `workflow.node` identity.
    """
    usage = {}
    seen = set()
    path = pathlib.Path(d)
    if not path.is_dir():
        return usage
    for f in path.rglob("*"):
        if f.suffix not in (".json", ".jsonl"):
            continue
        try:
            text = f.read_text()
        except OSError:
            continue
        # Try the whole document first: pretty-printed JSON can contain individual
        # lines that happen to parse as scalars, which would otherwise win over the
        # real object. Only fall back to JSONL when the whole text is not JSON.
        try:
            whole = json.loads(text)
        except ValueError:
            whole = None
        if whole is not None:
            for obj in (whole if isinstance(whole, list) else [whole]):
                _object_usage(obj, usage, seen)
            continue
        for line in text.splitlines():
            line = line.strip()
            if not line:
                continue
            try:
                obj = json.loads(line)
            except ValueError:
                continue
            _object_usage(obj, usage, seen)
    return usage


def _merge_usage(dst, src):
    """Add one aggregate map into another (used when folding traces + states)."""
    for name, add in src.items():
        cur = dst.setdefault(name, empty_usage())
        cur["invocations"] += add["invocations"]
        cur["tokens_in"] += add["tokens_in"]
        cur["tokens_out"] += add["tokens_out"]
        cur["cost_usd"] = round(cur["cost_usd"] + add["cost_usd"], 6)
        cur["duration_ms"] += add["duration_ms"]
        cur["cost_measured"] = cur["cost_measured"] or add["cost_measured"]
        cur["latency_measured"] = cur["latency_measured"] or add["latency_measured"]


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
        state_dir = tmp / "states"
        span_dir = tmp / "spans"
        both_dir = tmp / "both"
        for d in (state_dir, span_dir, both_dir):
            d.mkdir()
        state = {
            "workflow": "selftest",
            "nodes": {
                "code-reviewer": {
                    "duration_ms": 1200,
                    "cost": {"tokens_in": 100, "tokens_out": 50,
                             "cost_usd": 0.02, "reported": True},
                },
                "qa-engineer": {
                    "duration_ms": None,
                    "cost": {"tokens_in": 0, "tokens_out": 0,
                             "cost_usd": 0.0, "reported": False},
                },
            },
        }
        span = {
            "kind": "SPAN",
            "name": "workflow.selftest.node.code-reviewer",
            "attributes": {
                "node": "code-reviewer", "tokens_in": 10, "tokens_out": 5,
                "cost_usd": 0.001, "usage_reported": True,
                "latency_ms": 100, "latency_measured": True,
            },
        }
        session = {
            "kind": "SESSION", "name": "session.selftest",
            "attributes": {"workflow": "selftest"},
        }
        (state_dir / "state.json").write_text(json.dumps(state), encoding="utf-8")
        (span_dir / "traces.jsonl").write_text(
            json.dumps(span) + "\n" + json.dumps(session) + "\n", encoding="utf-8")
        (both_dir / "state.json").write_text(json.dumps(state), encoding="utf-8")
        (both_dir / "traces.jsonl").write_text(
            json.dumps(span) + "\n" + json.dumps(session) + "\n", encoding="utf-8")

        u_state = usage_from_dir(state_dir, "states")
        u_span = usage_from_dir(span_dir, "traces")
        u_both = usage_from_dir(both_dir, "both")
        cr_state = u_state.get("code-reviewer", {})
        cr_span = u_span.get("code-reviewer", {})
        cr_both = u_both.get("code-reviewer", {})
        qa = u_state.get("qa-engineer", {})

        check("run-state node counts once", cr_state.get("invocations") == 1)
        check("exported span counts once", cr_span.get("invocations") == 1)
        check("same execution in state+span dedupes to one invocation",
              cr_both.get("invocations") == 1)
        check("state tokens aggregate", cr_state.get("tokens_in") == 100)
        check("span cost reads from attributes", abs(cr_span.get("cost_usd", 0) - 0.001) < 1e-9)
        check("state latency reads from duration_ms", cr_state.get("duration_ms") == 1200)
        check("session spans are not counted as skills",
              "session.selftest" not in u_span and "session.selftest" not in u_both)
        check("unreported cost stays unmeasured", qa.get("cost_measured") is False)
        check("unreported latency stays unmeasured", qa.get("latency_measured") is False)

        merged = {}
        _merge_usage(merged, {"code-reviewer": cr_state})
        _merge_usage(merged, {"code-reviewer": empty_usage()})
        check("merge preserves the aggregate", merged["code-reviewer"]["invocations"] == 1)

    print(f"\nselftest: {checks} checks, {failed} failed")
    return 0 if failed == 0 else 1


def suggest(s, golden, covered, usage):
    name = s["name"]
    used = usage.get(name, {}).get("invocations", 0)
    if golden is False:
        return "repair", "golden cases failing"
    if s["age_days"] is not None and s["age_days"] > STALE_DAYS:
        return "refresh", "updated %d days ago" % s["age_days"]
    if golden is True:
        if used > 0 and covered.get(name):
            return "keep", "golden green, routed, used"
        if s["status"] in ("experimental", "draft"):
            return "promote", "golden green — eval-gated promotion candidate"
        return "keep", "golden green"
    if used > 0 and not s["golden_cases"]:
        return "needs-evals", "used %d× but no golden cases" % used
    if not covered.get(name):
        return "review", "no golden cases, absent from routing corpus"
    return "keep", ""


def main(argv=None):
    ap = argparse.ArgumentParser(description="Per-skill SLIs and promotion/demotion suggestions.")
    ap.add_argument("--traces", help="directory of export-traces.py JSONL for usage SLIs")
    ap.add_argument("--states", nargs="*", help="directories of workflow run-state JSONs")
    ap.add_argument("--json", action="store_true", help="machine-readable output")
    ap.add_argument("--enforce", action="store_true",
                    help="exit 1 if any skill with golden cases fails them")
    ap.add_argument("--selftest", action="store_true", help="run tool self-test")
    args = ap.parse_args(argv)

    if args.selftest:
        return run_selftest()

    skills = scan_skills()
    covered = routing_coverage()
    usage = {}
    if args.traces:
        _merge_usage(usage, usage_from_dir(args.traces, "traces"))
    for d in (args.states or []):
        _merge_usage(usage, usage_from_dir(d, "states"))

    rows = []
    for s in skills:
        golden = golden_pass(s["name"])
        sugg, why = suggest(s, golden, covered, usage)
        u = usage.get(s["name"], empty_usage())
        invocations = u["invocations"]
        rows.append({
            "skill": s["name"], "domain": s["domain"], "status": s["status"],
            "age_days": s["age_days"], "golden": golden,
            "routing": "expected" if covered.get(s["name"]) else
                       ("distractor" if s["name"] in covered else "absent"),
            "usages": invocations,
            "tokens_in": u["tokens_in"], "tokens_out": u["tokens_out"],
            "cost_usd": u["cost_usd"],
            "avg_cost_usd": round(u["cost_usd"] / invocations, 6) if invocations else None,
            "avg_latency_ms": round(u["duration_ms"] / invocations, 1) if invocations else None,
            "cost_measured": u["cost_measured"] if invocations else None,
            "latency_measured": u["latency_measured"] if invocations else None,
            "suggestion": sugg, "why": why,
        })

    if args.json:
        print(json.dumps({"generated": datetime.date.today().isoformat(),
                          "skills": len(rows), "rows": rows}, indent=2))
    else:
        print(f"{'skill':38} {'status':12} {'golden':7} {'routing':9} "
              f"{'inv':>5} {'cost$':>9} {'avg_ms':>7}  suggestion")
        print("-" * 118)
        for r in rows:
            g = {True: "PASS", False: "FAIL", None: "none"}[r["golden"]]
            cost = f"{r['cost_usd']:.4f}" if r["cost_measured"] else "-"
            latency = f"{r['avg_latency_ms']:.0f}" if r["latency_measured"] else "-"
            print(f"{r['skill']:38} {r['status']:12} {g:7} {r['routing']:9} "
                  f"{r['usages']:>5} {cost:>9} {latency:>7}  {r['suggestion']} ({r['why']})")

    failing = [r for r in rows if r["golden"] is False]
    if args.enforce and failing:
        print("ENFORCE: %d skill(s) fail their golden cases" % len(failing), file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
