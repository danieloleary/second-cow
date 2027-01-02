"""Print the morning jobs due by a given date.

    python3 worklist.py cows.csv events.csv items.csv AS_OF_DATE

Use the three standard export files and a date like 2026-12-28.
Only events through that date count.
"""

import sys
import csv
from datetime import timedelta

if __package__:
    from .cow_status import reviewed_statuses
    from .export_check import read_ontology, cow_label, load_vocabulary, parse_date, read_csv, read_export
    from .record_coverage import legacy_import_holds
else:
    from cow_status import reviewed_statuses
    from export_check import read_ontology, cow_label, load_vocabulary, parse_date, read_csv, read_export
    from record_coverage import legacy_import_holds

DEFAULTS = read_ontology()["standing_defaults"]
CHECK = DEFAULTS["check_days_after_service"]
RECHECK = 14
GESTATION = DEFAULTS["gestation_days"]
DRY_PERIOD = DEFAULTS["dry_days"]


def due_order(entry):
    due, (number, birth) = entry
    # Numbered stalls run 2 before 10. Some farms also use letters.
    return due, int(number) if number.isdecimal() else float("inf"), number, birth


def worklist(cows, events, vocab, as_of, items=None, extra_holds=(), *, return_hold=False):
    """Return the crew sheet. Held records are not recommended as jobs."""
    gate, statuses = reviewed_statuses(cows, events, vocab, as_of, items, extra_holds)
    names = {key: cow.get("name", "") for key, cow in gate.cows.items()
             if "Duplicate animal key; resolve the cow rows." not in gate.reasons(key)}
    checks, hooves, dry, held = [], [], [], []
    for key, status in statuses.items():
        state = status["state"]
        if state == "review_required":
            held.append((key, status["review_reasons"]))
            continue
        if state == "exited":
            continue
        if state == "waiting_on_check":
            checks.append((status["last_service"] + timedelta(days=CHECK), key))
        elif state == "pregnant":
            dry.append((status["last_service"] + timedelta(days=GESTATION - DRY_PERIOD), key))
        if status["hoof_flag"]:
            exams = (parse_date(row.get("date")) for row in gate.events[key]
                     if vocab.get(row["event_type"].strip().lower()) == "hoof_inspection")
            last = max(day for day in exams if day and day <= as_of)
            hooves.append((last + timedelta(days=RECHECK), key))

    lines = [f"# Morning worklist for {as_of}", "",
             "Illustrative defaults, not farm-specific veterinary instructions. Confirm the farm's protocol.",
             f"- Check for pregnancy {CHECK} days after the last service.",
             f"- Recheck hooves {RECHECK} days after the last exam if both recent exams found a lesion.",
             f"- Count {GESTATION} days from service to calving. Dry her off {DRY_PERIOD} days before calving."]
    if held or gate.has_gaps():
        lines.extend(["", "## Review required", "",
                      f"- {len(held)} identified cow(s) withheld from job lists.",
                      f"- {gate.missing_cow_rows} cow row(s) with unresolved identity."])
        for code, count in sorted(gate.unknown_events.items()):
            lines.append(f'- Unmapped "{code}": {count} event row(s).')
        for reason in sorted(gate.global_holds):
            lines.append(f"- {reason}")
        for key, reasons in sorted(held):
            lines.append(f"- {cow_label(key, names)}: {'; '.join(reasons)}")
        for key, reasons in sorted(gate.holds.items()):
            if key not in statuses:
                lines.append(f"- {cow_label(key, names)}: {'; '.join(sorted(reasons))}")
    else:
        lines.extend(["", "## Review required", "", "None in the supplied record."])
    for title, jobs in (("Pregnancy checks", checks), ("Hoof rechecks", hooves),
                        ("Dry-offs", dry)):
        due = sorted((job for job in jobs if job[0] <= as_of), key=due_order)
        lines.extend(["", f"## {title} ({len(due)})", ""])
        if not due:
            lines.append("None due among reviewable records." if held or gate.has_gaps() else "None due.")
        for day, key in due:
            lines.append(f"- {cow_label(key, names)} due {day}")
    sheet = "\n".join(lines)
    return (sheet, bool(held or gate.has_gaps())) if return_hold else sheet


def main(argv):
    if len(argv) != 5 or not parse_date(argv[4]):
        print("Usage: python3 worklist.py cows.csv events.csv items.csv AS_OF_DATE")
        return 2
    try:
        cows, events, items = read_export(*argv[1:4])
        extra_holds = legacy_import_holds(*argv[1:4])
        sheet, held = worklist(cows, events, load_vocabulary(), parse_date(argv[4]), items, extra_holds, return_hold=True)
        print(sheet)
        if held:
            return 1
    except (OSError, ValueError, csv.Error) as error:
        print(f"Could not read the export or vocabulary: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
