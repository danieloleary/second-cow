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

Dates can be YYYY-MM-DD, MM/DD/YYYY or MM/DD/YY. Slash dates put
the month first. Single digits are fine. An ISO timestamp counts
as its date. The checker reports unreadable dates. A blank exit_date
means the cow file has no date for when she left.

Event words are translated through the shared vocabulary in
ontology/event-types.json, beside this tool's folder, so "service",
"Insemination", and "bred" all read as the same event. If only the farm's
item list knows a spelling, the checker reports it as unmapped.
If neither knows it, the checker reports the missing item code.
"""

from __future__ import annotations

import csv
import json
import sys
from collections import Counter
from datetime import date, datetime
from pathlib import Path

VOCAB_PATH = Path(__file__).resolve().parent.parent / "ontology" / "event-types.json"


def read_ontology(path=VOCAB_PATH):
    return json.loads(path.read_text(encoding="utf-8"))


def load_vocabulary(path: Path = VOCAB_PATH) -> dict[str, str]:
    """Map every accepted spelling (lowercased) to its canonical type."""
    data = read_ontology(path)
    mapping: dict[str, str] = {}
    for entry in data["event_types"]:
        for spelling in entry["accepted_spellings"]:
            key = spelling.strip().lower()
            if key in mapping:
                raise ValueError(f"Duplicate event spelling: {key}")
            mapping[key] = entry["canonical"]
    return mapping


def parse_date(raw: str | None) -> date | None:
    """Read an ISO date or timestamp, MM/DD/YYYY or MM/DD/YY.

    The slash-date compatibility convention uses the DairyComp 50-year
    pivot (00–49 -> 2000–2049; 50–99 -> 1950–1999). Prefer ISO;
    other source conventions must be resolved before import.
    Blank and unreadable values return None. check() collects and
    reports the unreadable values.
    """
    if raw is None:
        return None
    text = raw.strip()
    if not text:
        return None
    try:
        return date.fromisoformat(text) if len(text) <= 10 else datetime.fromisoformat(text).date()
    except ValueError:
        for fmt in ("%m/%d/%Y", "%m/%d/%y"):
            try:
                parsed = datetime.strptime(text, fmt).date()
                if fmt == "%m/%d/%y":
                    year = int(text.rsplit("/", 1)[-1])
                    parsed = parsed.replace(year=(1900 if year >= 50 else 2000) + year)
                return parsed
            except ValueError:
                continue
        return None


def read_csv(path: str, required=()) -> list[dict[str, str]]:
    """Read one export file into a list of plain row dicts.

    Header names and values are stripped and headers lowercased,
    because every herd system capitalizes and pads its columns
    differently and none of that should change what the record
    says. The utf-8-sig encoding swallows the byte order mark that
    spreadsheet exports like to prepend.
    """
    with open(path, newline="", encoding="utf-8-sig") as handle:
        reader = csv.DictReader(handle, strict=True)
        fields = reader.fieldnames or []
        normalized = [field.strip().lower() for field in fields]
        if not normalized or any(not field for field in normalized) or len(set(normalized)) != len(normalized):
            raise ValueError(f"{path}: missing or duplicate CSV header.")
        if not set(required) <= set(normalized):
            raise ValueError(f"{path}: missing columns: {', '.join(sorted(set(required) - set(normalized)))}.")
        rows = []
        for row in reader:
            if None in row or any(value is None for value in row.values()):
                raise ValueError(f"{path}: wrong number of columns on line {reader.line_num}.")
            rows.append({k.strip().lower(): v.strip() for k, v in row.items()})
        return rows


def read_export(cow_path, event_path, item_path):
    """Reject malformed headers even when there are no data rows."""
    return (read_csv(cow_path, ("barn_number", "birth_date", "status", "exit_date")),
            read_csv(event_path, ("barn_number", "birth_date", "date", "event_type", "detail")),
            read_csv(item_path, ("code",)))


def animal_key(row: dict[str, str]) -> tuple[str, str]:
    """The working key inside one herd's record: barn number plus
    birth date. Neither half is enough alone. Barn numbers are
    reused when a cow leaves, and birth dates repeat across
    hundreds of calves. See ontology/animal-key.md."""
    birth = row.get("birth_date", "").strip()
    day = parse_date(birth)
    return (row.get("barn_number", "").strip(), day.isoformat() if day else birth)


def cow_label(key: tuple[str, str], names: dict[tuple[str, str], str]) -> str:
    """How a finding names a cow: her number, her name when the
    record carries one, and her birth date, so the farmer can tell
    her from the next cow who wore the same number."""
    name = names.get(key, "")
    birth = f"born {key[1]}" if key[1] else "no birth date in the record"
    return f"Cow {key[0]} ({name + ', ' if name else ''}{birth})"


def check(cows: list[dict[str, str]], events: list[dict[str, str]],
          items: list[dict[str, str]],
          vocab: dict[str, str]) -> list[str]:
    """Return the findings as plain sentences a farmer can act on."""
    findings: list[str] = []
    known = {row.get("code", "").strip().lower() for row in items}
    unmapped = known.difference(vocab)
    # Missing dates needed for an event are not optional.
    blank_dates = sum(not row.get("date", "").strip() for row in events)
    if blank_dates:
        findings.append(f"Missing event dates: {blank_dates} event row(s) cannot be placed in time.")
    blank_ids = sum(not row.get("barn_number", "").strip() for row in cows + events)
    if blank_ids:
        findings.append(f"Missing barn number: {blank_ids} cow or event row(s) cannot be identified.")

    unreadable = []
    for source, records, fields in (
        ("cow", cows, ("birth_date", "exit_date")),
        ("event", events, ("birth_date", "date")),
    ):
        for row in records:
            for field in fields:
                value = row.get(field, "").strip()
                if value and parse_date(value) is None:
                    unreadable.append((value, source))
    if unreadable:
        value, source = unreadable[0]
        findings.append(
            f'Unreadable dates: The checker could not read {len(unreadable)} '
            f'date value(s), including "{value}" in the {source} file. '
            'Check the dates on those rows. The checker leaves them out '
            'of the date checks.'
        )

    # 1. A barn number alone cannot identify a cow.
    names: dict[tuple[str, str], str] = {}
    seen = Counter()
    missing = Counter()
    for row in cows:
        key = animal_key(row)
        if not key[1]:
            missing[key[0]] += 1
            continue
        seen[key] += 1
        if row.get("name"):
            names.setdefault(key, row["name"])
    for number, count in sorted(missing.items()):
        findings.append(
            f"Missing birth date: barn number {number} appears on {count} "
            f"cow row(s) with no birth date. Fill in the birth dates. "
            f"The checker cannot tell cows apart or match events by "
            f"barn number alone."
        )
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
        key = animal_key(row)
        if parsed and parse_date(key[1]):
            exit_dates[key] = parsed

    orphans = Counter()
    by_animal: dict[tuple[str, str], list[dict]] = {}
    for row in events:
        key = animal_key(row)
        if key not in seen:
            orphans[key] += 1
        if key[0] and parse_date(key[1]) and seen[key] == 1:
            by_animal.setdefault(key, []).append(row)
    for (number, birth), count in sorted(orphans.items()):
        description = f"birth date {birth}" if birth else "no birth date"
        findings.append(
            f"Event rows with no matching cow: barn number {number} with "
            f"{description} appears on {count} event row(s). Check the "
            f"number and birth date. These rows match no cow in the cow file."
        )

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
    # Count duplicate services even for cows that have left.
    # Only cows still here need a pregnancy check.
    for key, rows in sorted(by_animal.items()):
        services = Counter()
        checks = set()
        possible_checks = set()
        possible_check_without_date = False
        for row in rows:
            code = row.get("event_type", "").strip().lower()
            canonical = vocab.get(code)
            raw = row.get("date", "").strip()
            when = parse_date(raw)
            if when is None:
                if canonical == "pregnancy_check" or canonical is None:
                    possible_check_without_date = True
            elif canonical == "service":
                services[when] += 1
            elif canonical == "pregnancy_check":
                checks.add(when)
            elif canonical is None:
                possible_checks.add(when)

        for when, count in sorted(services.items()):
            if count > 1:
                findings.append(
                    f"Duplicate service: {cow_label(key, names)} has {count} "
                    f"service rows dated {when.isoformat()}. Check whether "
                    f"one breeding was entered twice. Remove the extra row "
                    f"or explain why both belong."
                )

        if not services or key in exit_dates or blank_ids or blank_dates:
            continue
        last_service = max(services)
        if any(day > last_service for day in checks):
            continue
        if last_service in checks:
            findings.append(
                f"Checked on the same day she was served: {cow_label(key, names)} "
                f"was served on {last_service}, and a pregnancy check is recorded "
                f"on {last_service} as well. The order of same-day events is not established. "
                f"She still needs a check after this latest service."
            )
        elif not possible_check_without_date and not any(
                day >= last_service for day in possible_checks):
            findings.append(
                f"Served and never checked: {cow_label(key, names)} was "
                f"last served on {last_service.isoformat()} and has no "
                f"pregnancy check after that date. Until a check says "
                f"otherwise, nobody knows whether she is open or pregnant."
            )

    # 4. Event codes missing from the item list or the vocabulary.
    used = Counter(row.get("event_type", "").strip() for row in events)
    for code, count in sorted(used.items()):
        # A spelling missing from both lists gets only the item-list finding.
        if code.lower() not in known:
            findings.append(
                f"Code missing from the item list: \"{code}\" appears on "
                f"{count} event row(s) but the item list never defines "
                f"it. Any reader has to guess what it means, and guesses "
                f"differ."
            )
        elif code.lower() in unmapped:
            findings.append(
                f'Event spelling left unmapped: "{code}" appears on {count} '
                f"event row(s). The farm's item list defines it, but the "
                f"shared vocabulary does not. Check those rows by hand."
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
    try:
        cows, events, items = read_export(*argv[1:])
        vocab = load_vocabulary()
        if __package__:
            from .record_coverage import legacy_import_holds
        else:
            from record_coverage import legacy_import_holds
        findings = legacy_import_holds(*argv[1:])
        findings.extend(check(cows, events, items, vocab))
    except (OSError, ValueError, csv.Error) as error:
        print(f"Could not read the export or vocabulary: {error}", file=sys.stderr)
        return 1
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
