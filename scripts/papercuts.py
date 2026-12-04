#!/usr/bin/env python3
"""
papercuts.py — structured friction reports from agents and users (stdlib only).

A papercut is the small, concrete failure an agent hits while using a skill: a flag
the help text promises and the tool rejects, a command that exits 0 on an error, a
stale path, a silent wrong result. Uber's loop makes filing one an always-on
behavior; this repo keeps the storage deterministic and local:

    file      append a structured report (skill, tried, expected, actual, fix)
    list      filter open/fixed reports
    stats     group by skill and status — where the corpus is actually failing
    resolve   close a report with a fix note

Reports live in gitignored `papercuts/papercuts.jsonl` by default, so they never
carry session text into a commit. Point `--dir` at shared storage when a team wants
one queue.

Usage:
    python3 scripts/papercuts.py file --skill code-reviewer \
        --tried "ran scripts/verify-skill.sh" \
        --expected "exit 0 on a clean skill" \
        --actual "exit 1: verify-skill.sh not executable" \
        --fix "chmod +x scripts/verify-skill.sh"
    python3 scripts/papercuts.py list --status open
    python3 scripts/papercuts.py stats
    python3 scripts/papercuts.py resolve pc-20261203-140000-ab12cd --note "fixed in #123"
    python3 scripts/papercuts.py --selftest
"""

import argparse
import datetime
import json
import pathlib
import sys
import tempfile
import uuid

STATUSES = ("open", "fixed", "wontfix")


def now_iso():
    return datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def repo_root():
    return pathlib.Path(__file__).resolve().parent.parent


def skill_names():
    names = set()
    for p in (repo_root() / "skills").glob("*/**/SKILL.md"):
        names.add(p.parent.name)
    return names


def store_path(directory):
    return pathlib.Path(directory) / "papercuts.jsonl"


def read_records(path):
    if not path.exists():
        return []
    records = []
    for lineno, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        line = line.strip()
        if not line:
            continue
        try:
            row = json.loads(line)
        except ValueError:
            print(f"warning: {path}:{lineno}: skipping corrupt record", file=sys.stderr)
            continue
        if isinstance(row, dict) and row.get("id"):
            records.append(row)
    return records


def write_records(path, records):
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    with tmp.open("w", encoding="utf-8") as fh:
        for row in records:
            fh.write(json.dumps(row, sort_keys=True) + "\n")
    tmp.replace(path)


def find_record(records, record_id):
    for row in records:
        if row.get("id") == record_id:
            return row
    return None


def command_file(args):
    if not args.allow_unknown and args.skill not in skill_names():
        raise SystemExit(f"unknown skill: {args.skill} (use --allow-unknown to file anyway)")
    for field in ("tried", "expected", "actual"):
        if not str(getattr(args, field)).strip():
            raise SystemExit(f"--{field} must not be empty")

    created = now_iso()
    record = {
        "id": "pc-%s-%s" % (created.replace("-", "").replace(":", "").replace("Z", ""),
                            uuid.uuid4().hex[:6]),
        "created": created,
        "skill": args.skill,
        "status": "open",
        "tried": args.tried.strip(),
        "expected": args.expected.strip(),
        "actual": args.actual.strip(),
        "fix": (args.fix or "").strip(),
        "session": (args.session or "").strip(),
    }
    path = store_path(args.dir)
    with path.open("a", encoding="utf-8") as fh:
        fh.write(json.dumps(record, sort_keys=True) + "\n")

    if args.json:
        print(json.dumps(record, indent=2))
    else:
        print(f"filed {record['id']} against {record['skill']} ({args.dir}/{path.name})")
    return 0


def command_list(args):
    records = read_records(store_path(args.dir))
    if args.status:
        records = [r for r in records if r.get("status") == args.status]
    if args.skill:
        records = [r for r in records if r.get("skill") == args.skill]
    records.sort(key=lambda r: r.get("created", ""))

    if args.json:
        print(json.dumps(records, indent=2))
        return 0
    if not records:
        print("no papercuts")
        return 0
    print(f"{'id':30} {'created':20} {'skill':32} {'status':8} tried")
    print("-" * 110)
    for r in records:
        tried = (r.get("tried") or "").replace("\n", " ")
        if len(tried) > 38:
            tried = tried[:35] + "..."
        print(f"{r.get('id',''):30} {r.get('created',''):20} "
              f"{(r.get('skill') or ''):32} {(r.get('status') or ''):8} {tried}")
    return 0


def command_stats(args):
    records = read_records(store_path(args.dir))
    by_status = {s: 0 for s in STATUSES}
    by_skill = {}
    for r in records:
        status = r.get("status", "open")
        by_status[status] = by_status.get(status, 0) + 1
        by_skill[r.get("skill", "unknown")] = by_skill.get(r.get("skill", "unknown"), 0) + 1

    fixed = by_status.get("fixed", 0)
    total = len(records)
    summary = {
        "total": total,
        "by_status": by_status,
        "by_skill": dict(sorted(by_skill.items(), key=lambda kv: (-kv[1], kv[0]))),
        "fix_rate": round(fixed / total, 4) if total else None,
    }
    if args.json:
        print(json.dumps(summary, indent=2))
        return 0
    print(f"papercuts: {total} total")
    for status in STATUSES:
        print(f"  {status:8} {by_status.get(status, 0)}")
    if summary["fix_rate"] is not None:
        print(f"  fix rate {summary['fix_rate']:.1%}")
    if by_skill:
        print("\ntop skills:")
        for name, count in list(summary["by_skill"].items())[:10]:
            print(f"  {count:4}  {name}")
    return 0


def command_resolve(args):
    path = store_path(args.dir)
    records = read_records(path)
    record = find_record(records, args.id)
    if record is None:
        raise SystemExit(f"papercut not found: {args.id}")
    record["status"] = args.status
    record["resolved"] = now_iso()
    record["resolution"] = (args.note or "").strip()
    write_records(path, records)
    if args.json:
        print(json.dumps(record, indent=2))
    else:
        print(f"{args.id}: {args.status}")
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
        base = argparse.Namespace(dir=tmp, json=True, allow_unknown=False)

        f1 = argparse.Namespace(**vars(base), skill="code-reviewer",
                                tried="ran verify", expected="exit 0", actual="exit 1",
                                fix="chmod +x", session="s1")
        check("file exits 0", _silent(command_file, f1) == 0)

        f2 = argparse.Namespace(**vars(base), skill="no-such-skill",
                                tried="x", expected="y", actual="z", fix="", session="")
        check("unknown skill is rejected", _rejects(command_file, f2))

        records = read_records(store_path(tmp))
        check("one record stored", len(records) == 1)
        check("record starts open", records[0]["status"] == "open")

        listing = argparse.Namespace(**vars(base), status="open", skill=None)
        check("list exits 0", _silent(command_list, listing) == 0)

        stats = argparse.Namespace(**vars(base))
        check("stats counts one open report", _json_stdout(command_stats, stats)["by_status"]["open"] == 1)

        resolve = argparse.Namespace(**vars(base), id=records[0]["id"],
                                     status="fixed", note="fixed")
        check("resolve exits 0", _silent(command_resolve, resolve) == 0)
        closed = read_records(store_path(tmp))
        check("resolve sets fixed status", closed[0]["status"] == "fixed")
        check("resolve records a note", closed[0]["resolution"] == "fixed")

    print(f"\nselftest: {checks} checks, {failed} failed")
    return 0 if failed == 0 else 1


def _silent(fn, args):
    import contextlib
    import io
    with contextlib.redirect_stdout(io.StringIO()):
        return fn(args)


def _rejects(fn, args):
    try:
        _silent(fn, args)
    except SystemExit:
        return True
    return False


def _json_stdout(fn, args):
    import contextlib
    import io
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf):
        fn(args)
    return json.loads(buf.getvalue())


def main(argv=None):
    ap = argparse.ArgumentParser(description="File and triage structured skill papercuts.")
    ap.add_argument("--selftest", action="store_true", help="run tool self-test")
    sub = ap.add_subparsers(dest="command")
    common = argparse.ArgumentParser(add_help=False)
    common.add_argument("--dir", default="papercuts", help="report directory (default: papercuts)")
    common.add_argument("--json", action="store_true")

    p_file = sub.add_parser("file", parents=[common], help="file a papercut")
    p_file.add_argument("--skill", required=True)
    p_file.add_argument("--tried", required=True)
    p_file.add_argument("--expected", required=True)
    p_file.add_argument("--actual", required=True)
    p_file.add_argument("--fix", default="")
    p_file.add_argument("--session", default="")
    p_file.add_argument("--allow-unknown", action="store_true")

    p_list = sub.add_parser("list", parents=[common], help="list papercuts")
    p_list.add_argument("--status", choices=STATUSES)
    p_list.add_argument("--skill")

    sub.add_parser("stats", parents=[common], help="group papercuts by skill and status")

    p_resolve = sub.add_parser("resolve", parents=[common], help="close a papercut")
    p_resolve.add_argument("id")
    p_resolve.add_argument("--status", choices=("fixed", "wontfix"), default="fixed")
    p_resolve.add_argument("--note", default="")


    args = ap.parse_args(argv)
    if args.selftest:
        return run_selftest()
    if args.command == "file":
        return command_file(args)
    if args.command == "list":
        return command_list(args)
    if args.command == "stats":
        return command_stats(args)
    if args.command == "resolve":
        return command_resolve(args)
    ap.print_help()
    return 2


if __name__ == "__main__":
    sys.exit(main())
