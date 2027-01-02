"""Check each large Python module separately. Node checks demo/brain.js."""

import sys

import coverage


FLOORS = {
    "tools/export_check.py": 90,
    "tools/herd_history.py": 89,
    "tools/cow_status.py": 89,
    "challenge/stress.py": 95,
    "challenge/run.py": 88,
    "tools/import_dc305.py": 88,
    "tools/record_coverage.py": 93,
    "tools/sanitize_export.py": 91,
    "tools/agent_adapter.py": 93,
}


def main():
    report = coverage.Coverage()
    report.load()
    failures = []
    for path, floor in FLOORS.items():
        percent = report.report(morfs=[path], show_missing=True)
        if percent < floor:
            failures.append(f"{path}: {percent:.2f}% below {floor}%")
    if failures:
        sys.exit("\n".join(failures))


if __name__ == "__main__":
    main()
