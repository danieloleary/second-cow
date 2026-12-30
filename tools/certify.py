"""Check the export cases, DairyComp reports and saved morning worklist.

    python3 tools/certify.py

Uses the files in conformance/, fixtures/ and ../examples/.
Returns 1 if any result differs outside a named known gap.
"""

import re
import subprocess
import sys
from pathlib import Path
from tempfile import TemporaryDirectory

if __package__:
    from .export_check import check, load_vocabulary, read_csv
else:
    from export_check import check, load_vocabulary, read_csv

HERE = Path(__file__).resolve().parent
EXAMPLES = HERE.parent / "examples"


def run(script, *args):
    return subprocess.run([sys.executable, HERE / script, *args],
                          capture_output=True, text=True)


def files(folder):
    return [folder / name for name in ("cows.csv", "events.csv", "items.csv")]


def corpus():
    result = run("conformance/run_conformance.py")
    cases = re.findall(r"^(\d+\S*)  exit -?\d+  (AGREES|KNOWN GAP|MISMATCH)$",
                       result.stdout, re.MULTILINE)
    for name, label in cases:
        print(f"{name}  {label}")
    if not cases or result.stderr:
        print("conformance  MISMATCH")
        return False
    return result.returncode == 0 and all(label != "MISMATCH" for _, label in cases)


def imported(name):
    with TemporaryDirectory() as temp:
        out = Path(temp)
        result = run("import_dc305.py", *files(HERE / "fixtures" / name), out)
        if result.returncode:
            return False
        cows, events, items = [read_csv(path) for path in files(out)]
        aside = read_csv(out / "unmapped.csv")
        counts = len(cows), len(events), len(items)
        if name == "dc305_ok":
            return (counts == (6, 9, 9) and not aside
                    and "Rows needing review: 0" in result.stdout.splitlines()
                    and not check(cows, events, items, load_vocabulary()))
        return (counts == (3, 5, 4) and events[0]["event_type"] == "FRESH"
                and "Rows needing review: 5" in result.stdout.splitlines()
                and [row["event"] for row in aside] == ["KETONE", "CHECK", "KETONE", "HEAT"]
                and not aside[-1]["id"]
                and bool(check(cows, events, items, load_vocabulary()))
                and (report := run("worklist.py", *files(out), "2026-12-28")).returncode == 1
                and "Review required" in report.stdout)


def sheet():
    result = run("worklist.py", *files(EXAMPLES / "simulated-farm"), "2026-12-28")
    # The first line gives the command that made the sheet.
    example = (EXAMPLES / "worklist-example.md").read_text(encoding="utf-8")
    return result.returncode == 0 and result.stdout == example.partition("\n\n")[2]


def main():
    passed = corpus()
    for name in ("dc305_ok", "dc305_unmapped", "worklist"):
        try:
            match = sheet() if name == "worklist" else imported(name)
        except (OSError, ValueError, KeyError):
            match = False
        print(name, "AGREES" if match else "MISMATCH", sep="  ")
        passed = passed and match
    return 0 if passed else 1


if __name__ == "__main__":
    sys.exit(main())
