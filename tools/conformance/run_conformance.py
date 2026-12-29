#!/usr/bin/env python3
"""Run the export checker on each simulated herd beside this script."""

import re
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
CHECKER = HERE.parent / "export_check.py"


def agrees(contract: str, code: int, output: str) -> bool:
    """Check the exit code and the words each finding must carry."""
    if f"Exit {code}." not in contract:
        return False
    if code == 0:
        return "`Clean.`" in contract and output.startswith("Clean.") and "\n" not in output
    expected = [line for line in contract.splitlines() if line.startswith("- ")]
    findings = [line for line in output.splitlines() if line.startswith("- ")]
    if not expected or len(expected) != len(findings):
        return False
    for line, finding in zip(expected, findings):
        phrases = re.findall(r"`([^`]+)`", line)
        if not phrases or not all(word in finding for word in phrases):
            return False
    return True


def run_case(folder: Path) -> bool:
    expected = (folder / "expected.md").read_text(encoding="utf-8")
    contract, gap, _ = expected.partition("\n## Known gap\n")
    result = subprocess.run(
        [sys.executable, CHECKER, folder / "cows.csv", folder / "events.csv",
         folder / "items.csv"], capture_output=True, text=True)
    output = result.stdout.strip()
    label = "MISMATCH"
    if result.returncode in (0, 1):
        if gap:
            label = "KNOWN GAP"
        elif agrees(contract, result.returncode, output):
            label = "AGREES"
    print(f"{folder.name}  exit {result.returncode}  {label}")
    print(output)
    if result.stderr:
        print(result.stderr.rstrip())
    print()
    return label != "MISMATCH"


def main() -> int:
    cases = sorted(path for path in HERE.glob("[0-9]*") if path.is_dir())
    results = [run_case(folder) for folder in cases]
    return 0 if results and all(results) else 1


if __name__ == "__main__":
    sys.exit(main())
