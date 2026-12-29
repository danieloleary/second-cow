"""Print the morning jobs due by a given date.

    python3 worklist.py cows.csv events.csv items.csv AS_OF_DATE

Use the three standard export files and a date like 2026-12-28.
Only events through that date count.
"""

import sys
from datetime import timedelta

if __package__:
    from .cow_status import _status
    from .export_check import animal_key, cow_label, load_vocabulary, parse_date, read_csv
else:
    from cow_status import _status
    from export_check import animal_key, cow_label, load_vocabulary, parse_date, read_csv

CHECK = 45
RECHECK = 14
GESTATION = 280
DRY_PERIOD = 60


def due_order(entry):
    due, (number, birth) = entry
    # Numbered stalls run 2 before 10. Some farms also use letters.
    return due, int(number) if number.isdecimal() else float("inf"), number, birth


def worklist(cows, events, vocab, as_of):
    """Return the crew sheet, with one line per cow for each job due."""
    by_cow = {}
    for row in events:
        by_cow.setdefault(animal_key(row), []).append(row)
    names = {animal_key(cow): cow.get("name", "") for cow in cows}
    checks, hooves, dry = [], [], []
    for key, cow in {animal_key(row): row for row in cows}.items():
        rows = by_cow.get(key, [])
        status = _status(cow, rows, vocab, as_of)
        state = status["state"]
        if state == "exited" or (cow.get("status") == "exited" and
                                 not parse_date(cow.get("exit_date"))):
            continue
        if state == "waiting_on_check":
            checks.append((status["last_service"] + timedelta(days=CHECK), key))
        elif state == "pregnant":
            dry.append((status["last_service"] + timedelta(days=GESTATION - DRY_PERIOD), key))
        if status["hoof_flag"]:
            # Cow status checks the findings. We also need the date of the last exam.
            exams = (parse_date(row.get("date")) for row in rows
                     if vocab.get(row["event_type"].strip().lower()) == "hoof_inspection")
            last = max(day for day in exams if day and day <= as_of)
            hooves.append((last + timedelta(days=RECHECK), key))

    lines = [f"# Morning worklist for {as_of}", "",
             f"- Check for pregnancy {CHECK} days after the last service.",
             f"- Recheck hooves {RECHECK} days after the last exam if both recent exams found a lesion.",
             f"- Count {GESTATION} days from service to calving. Dry her off {DRY_PERIOD} days before calving."]
    for title, jobs in (("Pregnancy checks", checks), ("Hoof rechecks", hooves),
                        ("Dry-offs", dry)):
        due = sorted((job for job in jobs if job[0] <= as_of), key=due_order)
        lines.extend(["", f"## {title} ({len(due)})", ""])
        if not due:
            lines.append("None due.")
        for day, key in due:
            lines.append(f"- {cow_label(key, names)} due {day}")
    return "\n".join(lines)


def main(argv):
    if len(argv) != 5 or not parse_date(argv[4]):
        print("Usage: python3 worklist.py cows.csv events.csv items.csv AS_OF_DATE")
        return 2
    try:
        cows = read_csv(argv[1])
        events = read_csv(argv[2])
        # The shared vocabulary gives each event its meaning across farms.
        read_csv(argv[3])
        print(worklist(cows, events, load_vocabulary(), parse_date(argv[4])))
    except (OSError, ValueError) as error:
        print(f"Could not read the export or vocabulary: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
