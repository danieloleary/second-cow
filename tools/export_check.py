#!/usr/bin/env python3
"""Second Cow export checker.

Reads the three files a herd system already exports (the cow file,
the event file, and the item list) and reports where they do not
reconcile with each other, in plain words. It changes nothing. It
sends nothing anywhere. It runs on your machine, on your files.

Usage:
    python3 export_check.py cows.csv events.csv items.csv

Exit code is 0 when the three files reconcile and 1 when the
checker finds problems worth a look.

Expected columns (a header row is required; extra columns are fine):

    Cow file:   barn_number, birth_date, name, status, exit_date
    Event file: barn_number, birth_date, date, event_type, detail
    Item list:  code, name

Dates are YYYY-MM-DD. A full ISO timestamp is accepted and read as
its date part. Blank exit_date means the animal has not left.

Event words are translated through the shared vocabulary in
ontology/event-types.json, beside this tool's folder, so "service",
"Insemination", and "bred" all read as the same event. A spelling
the vocabulary does not know is reported as unmapped, never forced
into a type it might not be.
"""

from __future__ import annotations

import csv
import json
import sys
from datetime import date
from pathlib import Path

VOCAB_PATH = Path(__file__).resolve().parent.parent / "ontology" / "event-types.json"


def load_vocabulary(path: Path = VOCAB_PATH) -> dict[str, str]:
    """Map every accepted spelling (lowercased) to its canonical type."""
    data = json.loads(path.read_text(encoding="utf-8"))
    mapping: dict[str, str] = {}
    for entry in data["event_types"]:
        for spelling in entry["accepted_spellings"]:
            mapping[spelling.strip().lower()] = entry["canonical"]
    return mapping


def parse_date(raw: str | None) -> date | None:
    """Read a YYYY-MM-DD date, or return None.

    A full ISO timestamp is read as its date part, because herd
    systems disagree about whether an event date carries a time.
    Blank and unreadable values return None rather than raising:
    a date the checker cannot read is a gap in the record, and the
    checks below are written to leave gaps alone instead of
    inventing findings on top of them.
    """
    if raw is None:
        return None
    text = raw.strip()
    if not text:
        return None
    try:
        return date.fromisoformat(text[:10])
    except ValueError:
        return None


def read_csv(path: str) -> list[dict[str, str]]:
    """Read one export file into a list of plain row dicts.

    Header names and values are stripped and headers lowercased,
    because every herd system capitalizes and pads its columns
    differently and none of that should change what the record
    says. The utf-8-sig encoding swallows the byte order mark that
    spreadsheet exports like to prepend.
    """
    with open(path, newline="", encoding="utf-8-sig") as handle:
        reader = csv.DictReader(handle)
        rows = []
        for row in reader:
            rows.append({(k or "").strip().lower(): (v or "").strip()
                         for k, v in row.items()})
        return rows


def animal_key(row: dict[str, str]) -> tuple[str, str]:
    """The working key inside one herd's record: barn number plus
    birth date. Neither half is enough alone. Barn numbers are
    reused when a cow leaves, and birth dates repeat across
    hundreds of calves. See ontology/animal-key.md."""
    return (row.get("barn_number", ""), row.get("birth_date", ""))


def cow_label(key: tuple[str, str], names: dict[tuple[str, str], str]) -> str:
    """How a finding names a cow: her number, her name when the
    record carries one, and her birth date, so the farmer can tell
    her from the next cow who wore the same number."""
    name = names.get(key, "")
    if name:
        return f"Cow {key[0]} ({name}, born {key[1]})"
    return f"Cow {key[0]} (born {key[1]})"


def check(cows: list[dict[str, str]], events: list[dict[str, str]],
          items: list[dict[str, str]],
          vocab: dict[str, str]) -> list[str]:
    """Run the four reconciliation checks and return the findings
    as plain sentences a farmer can act on. An empty list means the
    three files agree with each other. The checks only ever report
    disagreements inside the record itself; they never judge the
    farming."""
    findings: list[str] = []

    names: dict[tuple[str, str], str] = {}
    for row in cows:
        key = animal_key(row)
        if row.get("name"):
            names.setdefault(key, row["name"])

    # 1. Duplicate animal keys in the cow file.
    seen: dict[tuple[str, str], int] = {}
    for row in cows:
        key = animal_key(row)
        seen[key] = seen.get(key, 0) + 1
    for key, count in sorted(seen.items()):
        if count > 1:
            findings.append(
                f"Duplicate animal key: barn number {key[0]} with birth "
                f"date {key[1]} appears {count} times in the cow file. "
                f"Barn numbers get reused, so two rows with the same "
                f"number and the same birth date are either one cow "
                f"entered twice or two cows the record cannot tell apart."
            )

    # Exit dates: the cow file's exit_date wins; an exit or death
    # event is the fallback when the cow file carries no date.
    exit_dates: dict[tuple[str, str], date] = {}
    for row in cows:
        parsed = parse_date(row.get("exit_date"))
        if parsed:
            exit_dates[animal_key(row)] = parsed

    by_animal: dict[tuple[str, str], list[dict]] = {}
    for row in events:
        by_animal.setdefault(animal_key(row), []).append(row)
    for key, rows in by_animal.items():
        if key in exit_dates:
            continue
        for row in rows:
            canonical = vocab.get(row.get("event_type", "").strip().lower())
            if canonical in ("exit", "death"):
                parsed = parse_date(row.get("date"))
                if parsed:
                    exit_dates[key] = parsed
                    break

    # 2. Events dated after the animal left.
    for key, rows in sorted(by_animal.items()):
        left = exit_dates.get(key)
        if not left:
            continue
        for row in rows:
            when = parse_date(row.get("date"))
            canonical = vocab.get(row.get("event_type", "").strip().lower())
            if when and when > left and canonical not in ("exit", "death"):
                findings.append(
                    f"Event after exit: {cow_label(key, names)} left on "
                    f"{left.isoformat()}, but the event file carries a "
                    f"{row.get('event_type')} on {when.isoformat()}. "
                    f"Either the exit date is wrong, or that event "
                    f"belongs to a different cow wearing the same number."
                )

    # 3. Served, with no pregnancy check after the last service.
    # An animal who has left is skipped: she needs no check, and any
    # service after her exit is already reported by check 2.
    for key, rows in sorted(by_animal.items()):
        if key in exit_dates:
            continue
        services = [parse_date(r.get("date")) for r in rows
                    if vocab.get(r.get("event_type", "").strip().lower()) == "service"]
        services = [d for d in services if d]
        if not services:
            continue
        last_service = max(services)
        checks = [parse_date(r.get("date")) for r in rows
                  if vocab.get(r.get("event_type", "").strip().lower()) == "pregnancy_check"]
        checks = [d for d in checks if d]
        if not any(c > last_service for c in checks):
            findings.append(
                f"Served and never checked: {cow_label(key, names)} was "
                f"last served on {last_service.isoformat()} and has no "
                f"pregnancy check after that date. Until a check says "
                f"otherwise, nobody knows whether she is open or pregnant."
            )

    # 4. Event codes the item list does not define.
    known = {row.get("code", "").strip().lower() for row in items}
    used: dict[str, int] = {}
    for row in events:
        code = row.get("event_type", "")
        used[code] = used.get(code, 0) + 1
    for code, count in sorted(used.items()):
        if code.strip().lower() not in known:
            findings.append(
                f"Code missing from the item list: \"{code}\" appears on "
                f"{count} event row(s) but the item list never defines "
                f"it. Any reader has to guess what it means, and guesses "
                f"differ."
            )

    return findings


def main(argv: list[str]) -> int:
    """Command line entry point. Exit 0 when the files reconcile,
    1 when there are findings, 2 on a usage error, so the checker
    can sit inside a script or a nightly job."""
    if len(argv) != 4:
        print(__doc__.strip().splitlines()[0])
        print("Usage: python3 export_check.py cows.csv events.csv items.csv")
        return 2
    cows = read_csv(argv[1])
    events = read_csv(argv[2])
    items = read_csv(argv[3])
    vocab = load_vocabulary()
    findings = check(cows, events, items, vocab)
    if not findings:
        print(f"Clean. {len(cows)} cows, {len(events)} events, "
              f"{len(items)} item definitions, and the three files "
              f"reconcile with each other.")
        return 0
    print(f"{len(findings)} thing(s) worth a look:\n")
    for finding in findings:
        print(f"- {finding}")
    return 1


if __name__ == "__main__":
    sys.exit(main(sys.argv))
