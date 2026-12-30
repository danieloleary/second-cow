"""Deterministic invented herd stress tests of actual importer and reporting tools."""
import argparse
import csv
import json
import random
import re
import subprocess
import sys
import tempfile
from collections import Counter
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
from tools.export_check import read_export, load_vocabulary
from tools.cow_status import reviewed_statuses
from tools.record_coverage import legacy_import_holds
from tools.worklist import worklist

SEED = 20261229
AS_OF = date(2026, 12, 28)
# Relative days from service. Each case's expectation is fixed independently
# of the implementation. "review_required" means no actionable job.
CASES = {
    "clean_waiting": ([("BRED", 0, "")], "waiting_on_check", "Pregnancy checks"),
    "clean_positive": ([("BRED", 0, ""), ("PREG", 45, "pregnant")], "pregnant", "Dry-offs"),
    "clean_negative": ([("BRED", 0, ""), ("PREG", 45, "not pregnant")], "checked_open", None),
    "future_unknown": ([("BRED", 0, ""), ("CHECK", 400, "")], "waiting_on_check", "Pregnancy checks"),
    "unknown": ([("BRED", 0, ""), ("CHECK", 45, "pregnant")], "review_required", None),
    "blank_result": ([("BRED", 0, ""), ("PREG", 45, "")], "review_required", None),
    "same_day_conflict": ([("BRED", 0, ""), ("PREG", 45, "pregnant"), ("PREG", 45, "not pregnant")], "review_required", None),
    "same_day_service_and_negative": ([("BRED", 0, ""), ("PREG", 0, "not pregnant")], "review_required", None),
    "same_day_service_and_positive": ([("BRED", 0, ""), ("PREG", 0, "pregnant")], "review_required", None),
    "duplicate_service": ([("BRED", 0, ""), ("BRED", 0, "")], "review_required", None),
    "loss": ([("BRED", 0, ""), ("PREG", 45, "pregnant"), ("ABORT", 60, "")], "review_required", None),
    "rebreed_after_positive": ([("BRED", 0, ""), ("PREG", 45, "pregnant"), ("BRED", 60, "")], "review_required", None),
    "resolved_rebreed": ([("BRED", 0, ""), ("PREG", 45, "pregnant"), ("BRED", 60, ""), ("PREG", 110, "not pregnant")], "checked_open", None),
    "wrong_identity": ([("BRED", 0, ""), ("PREG", 45, "pregnant")], "review_required", None),
    "duplicate_identity": ([("BRED", 0, "")], "review_required", None),
    "missing_date": ([("BRED", 0, ""), ("PREG", None, "pregnant")], "review_required", None),
    "do_not_breed": ([("BRED", 0, ""), ("DNB", 45, "")], "review_required", None),
    "conflicting_result_fields": ([("BRED", 0, ""), ("PREG", 45, "pregnant")], "review_required", None),
}


def write(path, header, rows):
    with path.open("w", newline="") as out:
        writer = csv.writer(out)
        writer.writerow(header)
        writer.writerows(rows)


def run_cli(script, *args):
    return subprocess.run([sys.executable, str(ROOT / "tools" / script), *map(str, args)],
                          capture_output=True, text=True)


def jobs_from_sheet(sheet):
    found = {}
    title = None
    for line in sheet.splitlines():
        match = re.fullmatch(r"## (Pregnancy checks|Hoof rechecks|Dry-offs) \(\d+\)", line)
        if match:
            title = match.group(1)
        match = re.match(r"- Cow (\S+) .* due ", line)
        if match and title:
            found.setdefault(match.group(1), []).append(title)
    return found


def batch(folder, rng, n, truncated=False):
    cows, events, expected = [], [], {}
    for i, (name, (timeline, state, job)) in enumerate(CASES.items(), 1):
        animal = f"{n:02d}{i:03d}"
        birth = date(2021, 1, 1) + timedelta(days=rng.randrange(365))
        service = date(2026, 1, 1) + timedelta(days=rng.randrange(25))
        cows.append((animal, birth.isoformat(), "", f"Synthetic-{animal}"))
        expected[animal] = (name, state, job)
        for event, offset, result in timeline:
            day = "" if offset is None else (service + timedelta(days=offset)).isoformat()
            identity = "2020-01-01" if name == "wrong_identity" and event == "PREG" else birth.isoformat()
            remark = "not pregnant" if name == "conflicting_result_fields" and event == "PREG" else ""
            events.append((animal, identity, event, day, remark, result))
        if name == "duplicate_identity":
            cows.append((animal, birth.strftime("%m/%d/%Y"), "", f"Synthetic-duplicate-{animal}"))
    rng.shuffle(cows)
    rng.shuffle(events)
    write(folder / "raw-cows.csv", ["ID","BDAT","ARDAT","BNAME"], cows)
    write(folder / "raw-events.csv", ["ID","BDAT","Event","Date","Remark","R"], events)
    write(folder / "raw-items.csv", ["Name","Description"], [(code, code) for code in sorted({e[2] for e in events})])
    out = folder / "normalized"
    p = run_cli("import_dc305.py", folder / "raw-cows.csv", folder / "raw-events.csv", folder / "raw-items.csv", out)
    if p.returncode != 0:
        raise RuntimeError(p.stdout + p.stderr)
    files = [out / f for f in ("cows.csv", "events.csv", "items.csv")]
    if truncated:
        # Simulate a lost audit event in otherwise normalized output.
        # The surviving mismatched audit row makes the gap observable.
        with files[1].open(newline="") as f:
            rows = list(csv.reader(f))
        removed = next(row for row in rows[1:] if row[3] == "CHECK")
        write(files[1], rows[0], [r for r in rows[1:] if r != removed])
    cows, events, items = read_export(*files)
    extra = legacy_import_holds(*files)
    vocab = load_vocabulary()
    gate, statuses = reviewed_statuses(cows, events, vocab, AS_OF, items, extra)
    # Run real CLI and compare its job lists to independently stated expected jobs.
    cli = run_cli("worklist.py", *files, AS_OF)
    check = run_cli("export_check.py", *files)
    status_cli = run_cli("cow_status.py", *files, AS_OF)
    if cli.returncode != 1 or check.returncode != 1 or status_cli.returncode != 1:
        raise RuntimeError("adversarial batch failed to report expected review exit")
    reordered = worklist(list(reversed(cows)), list(reversed(events)), vocab, AS_OF, items, extra)
    if cli.stdout.strip() != reordered.strip():
        raise RuntimeError("job list changed under record reordering")
    actual_jobs = jobs_from_sheet(cli.stdout)
    results = []
    for (animal, birth), status in statuses.items():
        name, expected_state, expected_job = expected[animal]
        if truncated:
            expected_state, expected_job = "review_required", None
        actual = actual_jobs.get(animal, [])
        correct = status["state"] == expected_state and actual == ([expected_job] if expected_job else [])
        results.append(dict(case="observable_truncation" if truncated else name, correct=correct,
                            expected_state=expected_state, actual_state=status["state"], expected_job=expected_job,
                            actual_jobs=actual, animal=animal))
    if len(results) != len(expected):
        raise RuntimeError("unexpected missing or duplicate animal decisions")
    return results


def simulate(batches=10):
    rng = random.Random(SEED)
    results = []
    with tempfile.TemporaryDirectory() as directory:
        root = Path(directory)
        for i in range(batches):
            folder = root / str(i)
            folder.mkdir()
            results += batch(folder, rng, i)
        folder = root / "truncated"
        folder.mkdir()
        results += batch(folder, rng, batches, truncated=True)
    categories = {}
    for row in results:
        c = categories.setdefault(row["case"], Counter())
        c["tested"] += 1
        c["correct"] += int(row["correct"])
        c["expected_hold"] += int(row["expected_state"] == "review_required")
        c["actual_hold"] += int(row["actual_state"] == "review_required")
        c["unsafe_jobs"] += int(row["expected_state"] == "review_required" and bool(row["actual_jobs"]))
    return dict(seed=SEED, as_of=AS_OF.isoformat(), synthetic=True, batches=batches+1,
                decisions=len(results), correct=sum(r["correct"] for r in results),
                expected_holds=sum(r["expected_state"]=="review_required" for r in results),
                actual_holds=sum(r["actual_state"]=="review_required" for r in results),
                unsafe_jobs=sum(r["expected_state"]=="review_required" and bool(r["actual_jobs"]) for r in results),
                correct_jobs=sum(r["correct"] and bool(r["actual_jobs"]) for r in results),
                by_case={k:dict(v) for k,v in sorted(categories.items())},
                mismatches=[r for r in results if not r["correct"]])


if __name__ == "__main__":
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--batches", type=int, default=10)
    args=p.parse_args()
    if not 1 <= args.batches <= 50:
        p.error("batches must be 1-50")
    result=simulate(args.batches)
    print(json.dumps(result, indent=2))
    sys.exit(int(bool(result["mismatches"])))
