#!/usr/bin/env python3
"""Read one cow's record or count the cows on the morning lists.

From the tools folder, run:
    python3 cow_status.py cows.csv events.csv items.csv AS_OF_DATE
    python3 cow_status.py cows.csv events.csv items.csv AS_OF_DATE --cow BARN_NUMBER BIRTH_DATE

Use YYYY-MM-DD for dates. From Python, pass the rows from read_csv,
the mapping from load_vocabulary and a datetime.date for as_of.
The files stay on your computer. Nothing is changed.
"""

from __future__ import annotations

import sys
from datetime import date
from operator import itemgetter

# Support both an import from the repository root and a run from tools/.
if __package__:
    from .export_check import animal_key, cow_label, load_vocabulary, parse_date, read_csv
else:
    from export_check import animal_key, cow_label, load_vocabulary, parse_date, read_csv


def _status(cow: dict | None, events: list[dict], vocab: dict, as_of: date) -> dict:
    """Read one cow's events in date order, up to and including as_of."""
    # A later entry must not change what we knew on the morning in question.
    history = []
    for row in events:
        when = parse_date(row.get("date"))
        kind = vocab.get(row.get("event_type", "").strip().lower())
        if when and when <= as_of and kind:
            history.append((when, kind, row.get("detail", "").strip().lower()))
    history.sort(key=itemgetter(0))

    left = parse_date(cow.get("exit_date")) if cow else None
    exited = left is not None and left <= as_of
    calving = last_service = last_check = dry_off = None
    result = ""
    services = 0
    hooves = []
    for when, kind, detail in history:
        if kind in ("exit", "death"):
            exited = True
        elif kind == "hoof_inspection":
            # "No lesion" is a clean exam. Match the whole finding.
            hooves.append(detail == "lesion")
        elif kind == "calving":
            # The old pregnancy ended. Her hoof history still matters.
            calving = when
            services = 0
            last_service = last_check = dry_off = None
        elif kind == "service":
            services += 1
            last_service = when
        elif kind == "pregnancy_check":
            last_check = when
            result = detail
        elif kind == "dry_off":
            dry_off = when

    # A check can only speak for a service before it. A blank or
    # unfamiliar result tells us neither open nor pregnant.
    if cow is None:
        state = "no_record"
    elif exited:
        state = "exited"
    elif last_service is None:
        state = "not_yet_served"
    elif last_check is None or last_check <= last_service:
        state = "waiting_on_check"
    elif result == "not pregnant":
        state = "checked_open"
    elif result == "pregnant":
        state = "dry" if dry_off and dry_off > last_check else "pregnant"
    else:
        state = "no_record"

    return {
        "state": state,
        "days_open": (as_of - calving).days if calving else None,
        "services_since_calving": services,
        "repeat_breeder": services >= 3 and state not in ("pregnant", "dry", "exited"),
        "last_service": last_service,
        "last_check": last_check,
        "hoof_flag": hooves[-2:] == [True, True],
    }


def cow_status(cows: list[dict], events: list[dict], vocab: dict,
               barn_number: str, birth_date: str, as_of: date) -> dict:
    """Return one cow's state, dates and flags for the morning lists."""
    # A barn number can go to another cow after the first one leaves.
    key = (barn_number, birth_date)
    cow = next((row for row in cows if animal_key(row) == key), None)
    rows = [row for row in events if animal_key(row) == key] if cow else []
    return _status(cow, rows, vocab, as_of)


def herd_summary(cows: list[dict], events: list[dict], vocab: dict, as_of: date) -> dict:
    """Count cows still in the herd on each list in the morning brief."""
    # Gather each cow's rows once so a large herd needs just one
    # pass through the event file. Count each animal key only once.
    by_cow = {}
    for row in events:
        by_cow.setdefault(animal_key(row), []).append(row)
    counts = dict(checked_open=0, waiting_on_check=0, overdue=0,
                  repeat_breeders=0, hoof_rechecks=0)
    for key, cow in {animal_key(row): row for row in cows}.items():
        status = _status(cow, by_cow.get(key, []), vocab, as_of)
        if status["state"] == "exited":
            continue
        if status["state"] == "checked_open":
            counts["checked_open"] += 1
        elif status["state"] == "waiting_on_check":
            counts["waiting_on_check"] += 1
            if (as_of - status["last_service"]).days > 45:
                counts["overdue"] += 1
        # A cow can be on more than one list.
        if status["repeat_breeder"]:
            counts["repeat_breeders"] += 1
        if status["hoof_flag"]:
            counts["hoof_rechecks"] += 1
    return counts


def main(argv: list[str]) -> int:
    """Print the counts or one cow. Return 1 for missing data, 2 for bad usage."""
    if (len(argv) not in (5, 8) or not parse_date(argv[4])
            or (len(argv) == 8 and (argv[5] != "--cow" or not parse_date(argv[7])))):
        print("Usage: python3 cow_status.py cows.csv events.csv items.csv "
              "AS_OF_DATE [--cow BARN_NUMBER BIRTH_DATE]")
        return 2
    as_of = parse_date(argv[4])
    try:
        cows = read_csv(argv[1])
        events = read_csv(argv[2])
        # Read the same three files as the checker. The shared vocabulary
        # supplies the meanings, even when a farm uses different item names.
        read_csv(argv[3])
        vocab = load_vocabulary()
    except (OSError, UnicodeError) as error:
        print(f"Could not read the export or vocabulary: {error}", file=sys.stderr)
        return 1

    if len(argv) == 8:
        key = (argv[6], argv[7])
        names = {animal_key(row): row.get("name", "") for row in cows}
        print(cow_label(key, names))
        report = cow_status(cows, events, vocab, *key, as_of)
    else:
        report = herd_summary(cows, events, vocab, as_of)
    for field, value in report.items():
        if isinstance(value, bool):
            value = "yes" if value else "no"
        elif value is None:
            value = "none recorded"
        elif isinstance(value, str):
            value = value.replace("_", " ")
        print(f"{field.replace('_', ' ').capitalize()}: {value}")
    return 1 if report.get("state") == "no_record" else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
