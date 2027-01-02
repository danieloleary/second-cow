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
import csv
from datetime import date

# Support both an import from the repository root and a run from tools/.
if __package__:
    from .export_check import animal_key, cow_label, load_vocabulary, parse_date, read_csv, read_export
    from .record_coverage import assess, legacy_import_holds
else:
    from export_check import animal_key, cow_label, load_vocabulary, parse_date, read_csv, read_export
    from record_coverage import assess, legacy_import_holds


def _status(cow: dict | None, events: list[dict], vocab: dict, as_of: date,
            review_reasons=()) -> dict:
    """Read one cow through the report date, without inventing event order."""
    history = []
    for row in events:
        when = parse_date(row.get("date"))
        kind = vocab.get(row.get("event_type", "").strip().lower())
        if when and when <= as_of and kind:
            history.append((when, kind, row.get("detail", "").strip().lower()))
    # Same-day orders are not supplied by the export. Deterministic tie order
    # is used only for independent events; conflicting lifecycle ties hold.
    history.sort()
    from collections import defaultdict
    days = defaultdict(list)
    for when, kind, detail in history:
        days[when].append((kind, detail))

    left = parse_date(cow.get("exit_date")) if cow else None
    exited = left is not None and left <= as_of
    if cow and not left and cow.get("status", "").lower() in {"exited", "sold", "culled", "dead"}:
        review_reasons = [*review_reasons, "Cow is marked exited but the exit date is unknown."]
    calving = last_service = last_check = dry_off = loss = None
    positive_check = None
    subsequent_service = False
    result = ""
    services = 0
    hooves = []
    lifecycle = set()
    for when, entries in days.items():
        kinds = {kind for kind, _ in entries}
        if kinds & {"exit", "death"}:
            exited = True
        # Adjacent dates are clear; unordered same-day state changes are not.
        if ("calving" in kinds and kinds & {"service", "pregnancy_check", "dry_off", "abortion", "pregnancy_loss"}) or (
                kinds & {"abortion", "pregnancy_loss"} and kinds & {"service", "pregnancy_check", "dry_off"}):
            lifecycle.add("Conflicting lifecycle events on the same day.")
        if "calving" in kinds:
            calving = when
            services = 0
            last_service = last_check = dry_off = loss = None
            result = ""
            positive_check = None
            subsequent_service = False
        counted_service_details = set()
        for kind, detail in entries:
            if kind == "hoof_inspection":
                hooves.append(detail == "lesion")
            elif kind == "service":
                # Dan's ruling, Jan 2, 2027: "One breeding, one
                # hiccup: count it once and hold the cow for
                # review." Identical service rows on one day are
                # one breeding, counted once. The gate's hold on
                # the day stands either way (record_coverage).
                if detail not in counted_service_details:
                    counted_service_details.add(detail)
                    services += 1
                last_service = when
                if positive_check is not None and when >= positive_check:
                    subsequent_service = True
            elif kind == "dry_off":
                dry_off = when
            elif kind in ("abortion", "pregnancy_loss"):
                loss = when
                positive_check = None
                subsequent_service = False
            elif kind == "do_not_breed":
                lifecycle.add("Do-not-breed decision recorded; confirm current plan.")
        if "pregnancy_check" in kinds:
            values = {detail for kind, detail in entries if kind == "pregnancy_check"}
            last_check = when
            result = next(iter(values)) if len(values) == 1 else ""
            if last_service == when:
                lifecycle.add("Pregnancy check and service on the same day; their order is unknown.")
            if len(values) != 1:
                lifecycle.add("Conflicting pregnancy check results on the same day.")
            elif result == "pregnant":
                positive_check = when
                if last_service and when > last_service:
                    subsequent_service = False
            elif result == "not pregnant":
                # A negative check can resolve an earlier positive, but not
                # contradictory same-day loss or calving.
                positive_check = None
                subsequent_service = False
        if sum(kind == "hoof_inspection" for kind, _ in entries) > 1:
            lifecycle.add("Multiple hoof exams on the same day; chronology is unresolved.")

    if subsequent_service:
        lifecycle.add("Service after a positive check without resolving evidence.")
    if loss is not None and (last_service is None or loss >= last_service):
        lifecycle.add("Pregnancy loss recorded; resolve the current reproductive status.")
    if dry_off is not None and last_service is not None and dry_off >= last_service:
        if last_check is None or last_check > dry_off or result != "pregnant":
            lifecycle.add("Dry-off and pregnancy evidence do not reconcile.")
    if last_check and (last_service is None or last_check >= last_service) and result not in ("not pregnant", "pregnant"):
        lifecycle.add("Pregnancy check has no recognized result.")
    reasons = sorted(set(review_reasons) | lifecycle)
    if cow is None:
        state = "no_record"
    elif exited and not review_reasons:
        state = "exited"
        reasons = []
    elif reasons:
        state = "review_required"
    elif last_service is None:
        state = "not_yet_served"
    elif last_check is None or last_check <= last_service:
        state = "waiting_on_check"
    elif result == "not pregnant":
        state = "checked_open"
    elif result == "pregnant":
        state = "dry" if dry_off and dry_off >= last_check else "pregnant"
    else:
        state = "review_required"
    status = {
        "state": state,
        "days_since_calving": (as_of - calving).days if calving else None,
        "services_since_calving": services,
        "repeat_breeder": services >= 3 and state not in ("pregnant", "dry", "exited", "review_required", "no_record"),
        "last_service": last_service,
        "last_check": last_check,
        "hoof_flag": state != "review_required" and hooves[-2:] == [True, True],
    }
    if reasons:
        status["review_reasons"] = reasons
        # Counts and dates are not attributed when the evidence is unresolved.
        for field in ("days_since_calving", "services_since_calving", "last_service", "last_check"):
            status[field] = None
    return status


def cow_status(cows: list[dict], events: list[dict], vocab: dict,
               barn_number: str, birth_date: str, as_of: date, items=None,
               extra_holds=()) -> dict:
    """Return one cow's state, dates and flags, with explicit review holds."""
    key = animal_key({"barn_number": barn_number, "birth_date": birth_date})
    gate = assess(cows, events, vocab, as_of, items, extra_holds)
    cow = gate.cows.get(key)
    reasons = gate.reasons(key)
    if cow is None and reasons:
        # No safe identity exists; return the evidence hold, not an empty history.
        return _status({}, [], vocab, as_of, reasons)
    return _status(cow, gate.events.get(key, []), vocab, as_of, reasons)


def reviewed_statuses(cows, events, vocab, as_of, items=None, extra_holds=()):
    """Shared roster for summaries and crew sheets."""
    gate = assess(cows, events, vocab, as_of, items, extra_holds)
    statuses = {key: _status(cow, gate.events.get(key, []), vocab, as_of, gate.reasons(key))
                for key, cow in gate.cows.items()}
    return gate, statuses


def herd_summary(cows: list[dict], events: list[dict], vocab: dict, as_of: date,
                 items=None, extra_holds=()) -> dict:
    """Count only reviewable cows; separate explicitly unresolved records."""
    gate, statuses = reviewed_statuses(cows, events, vocab, as_of, items, extra_holds)
    counts = dict(checked_open=0, waiting_on_check=0, overdue=0,
                  repeat_breeders=0, hoof_rechecks=0, review_required=0,
                  unresolved_cow_rows=gate.missing_cow_rows)
    for status in statuses.values():
        state = status["state"]
        if state == "review_required":
            counts["review_required"] += 1
            continue
        if state == "exited":
            continue
        if state == "checked_open":
            counts["checked_open"] += 1
        elif state == "waiting_on_check":
            counts["waiting_on_check"] += 1
            if (as_of - status["last_service"]).days > 45:
                counts["overdue"] += 1
        if status["repeat_breeder"]:
            counts["repeat_breeders"] += 1
        if status["hoof_flag"]:
            counts["hoof_rechecks"] += 1
    if gate.has_gaps() or counts["review_required"]:
        counts["coverage"] = "review required"
        counts["unmapped_events"] = [f"{code}: {count}" for code, count in sorted(gate.unknown_events.items())]
        counts["review_reasons"] = sorted(gate.global_holds | set().union(*gate.holds.values()) |
            {reason for status in statuses.values() for reason in status.get("review_reasons", [])})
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
        cows, events, items = read_export(*argv[1:4])
        extra_holds = legacy_import_holds(*argv[1:4])
        vocab = load_vocabulary()
    except (OSError, ValueError, csv.Error) as error:
        print(f"Could not read the export or vocabulary: {error}", file=sys.stderr)
        return 1

    if len(argv) == 8:
        key = animal_key({"barn_number": argv[6], "birth_date": argv[7]})
        from collections import Counter
        keys = Counter(animal_key(row) for row in cows)
        names = {animal_key(row): row.get("name", "") for row in cows
                 if keys[animal_key(row)] == 1}
        print(cow_label(key, names))
        report = cow_status(cows, events, vocab, *key, as_of, items, extra_holds)
    else:
        report = herd_summary(cows, events, vocab, as_of, items, extra_holds)
    for field, value in report.items():
        if isinstance(value, bool):
            value = "yes" if value else "no"
        elif value is None:
            value = "none recorded"
        elif isinstance(value, list):
            value = "; ".join(value)
        elif isinstance(value, str):
            value = value.replace("_", " ")
        print(f"{field.replace('_', ' ').capitalize()}: {value}")
    return 1 if (report.get("state") in ("review_required", "no_record") or
                 report.get("review_required") or report.get("coverage")) else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
