"""Shared identity and evidence gate for local reports.

Valid keys use an explicit, parsed birth date within one herd. Unknown or
unreadable events are retained, not converted into evidence of absence.
Only a reviewable, uniquely identified record can enter a morning job list.
"""
from collections import Counter, defaultdict
from dataclasses import dataclass, field
from pathlib import Path

if __package__:
    from .export_check import animal_key, parse_date, read_csv
else:
    from export_check import animal_key, parse_date, read_csv


@dataclass
class Coverage:
    cows: dict = field(default_factory=dict)
    events: dict = field(default_factory=lambda: defaultdict(list))
    holds: dict = field(default_factory=lambda: defaultdict(set))
    global_holds: set = field(default_factory=set)
    missing_cow_rows: int = 0
    unknown_events: Counter = field(default_factory=Counter)

    def reasons(self, key):
        return sorted(self.global_holds | self.holds.get(key, set()))

    def has_gaps(self):
        return bool(self.global_holds or self.holds or self.missing_cow_rows)


def legacy_import_holds(cow_path, event_path, item_path):
    """Old importer sidecars may contain rows not present in the export.

    The current importer retains all rows in the three standard files and
    marks them with source_row. A sidecar is audit-only for such an export.
    Never infer completeness from a missing old sidecar.
    """
    paths = [Path(p).resolve() for p in (cow_path, event_path, item_path)]
    if len({p.parent for p in paths}) != 1:
        return []
    sidecar = paths[0].parent / "unmapped.csv"
    if not sidecar.exists():
        return []
    rows = read_csv(sidecar)
    if not rows:
        return []
    events = read_csv(event_path)
    if not events or not all(row.get("source_row") for row in events):
        return ["Older import has set-aside events. Reimport the original reports before making lists."]
    # Validate the audit sidecar is from the same import, not a leftover.
    source_rows = {row["source_row"] for row in events}
    if any(not row.get("source_row") or row["source_row"] not in source_rows for row in rows):
        return ["Import audit rows do not match this export. Reimport the original reports."]
    return []


def assess(cows, events, vocab, as_of=None, items=None, extra_holds=()):
    """Return independent review holds; never guess an identity or event kind.

    Date-dependent event holds are as-of scoped; undated rows cannot safely
    be placed outside the requested window. A missing ID leaves the scope
    unknown and therefore holds the entire worklist. A mismatched valid
    identity holds known cows sharing that barn number, not strangers.
    """
    gate = Coverage()
    gate.global_holds.update(extra_holds)
    by_number = defaultdict(set)
    counts = Counter()
    known = None if items is None else {row.get("code", "").lower() for row in items}

    for cow in cows:
        key = animal_key(cow)
        number, birth = key
        if not number or not parse_date(birth):
            gate.missing_cow_rows += 1
            if not number:
                gate.global_holds.add("Cow row has no barn number; identity is unresolved.")
            else:
                gate.holds[key].add("Cow birth date is missing or unreadable.")
            continue
        counts[key] += 1
        gate.cows.setdefault(key, cow)
        by_number[number].add(key)
        if cow.get("exit_date") and not parse_date(cow["exit_date"]):
            gate.holds[key].add("Exit date is unreadable.")
        if as_of is not None and parse_date(birth) > as_of:
            gate.holds[key].add("Birth date is after the report date.")

    for key, count in counts.items():
        if count != 1:
            gate.holds[key].add("Duplicate animal key; resolve the cow rows.")
    for cow in cows:
        number, birth = animal_key(cow)
        if number and not parse_date(birth):
            for key in by_number[number]:
                gate.holds[key].add("Another cow row shares this number without a valid birth date.")

    service_days = Counter()
    for event in events:
        key = animal_key(event)
        number, birth = key
        when = parse_date(event.get("date"))
        if when and as_of is not None and when > as_of:
            continue
        if event.get("event_type", "").strip().lower() not in vocab:
            gate.unknown_events[event.get("event_type") or "(blank)"] += 1
        if not number:
            gate.global_holds.add("Event row has no barn number; affected cow is unknown.")
            if event.get("event_type", "").strip().lower() not in vocab:
                gate.global_holds.add(f'Event spelling left unmapped: "{event.get("event_type") or "(blank)"}".')
            continue
        if key not in gate.cows:
            reason = "Event rows cannot be matched to a unique cow by number and birth date."
            if event.get("event_type", "").strip().lower() not in vocab:
                gate.holds[key].add(f'Event spelling left unmapped: "{event.get("event_type") or "(blank)"}".')
            gate.holds[key].add(reason)
            for related in by_number[number]:
                gate.holds[related].add(reason)
            continue
        gate.events[key].append(event)
        code = event.get("event_type", "").strip().lower()
        kind = vocab.get(code)
        if not kind:
            gate.holds[key].add(f'Event spelling left unmapped: "{event.get("event_type") or "(blank)"}".')
        if known is not None and code not in known:
            gate.holds[key].add(f'Code missing from the item list: "{event.get("event_type") or "(blank)"}".')
        if when is None:
            gate.holds[key].add("Event date is missing or unreadable.")
        elif when < parse_date(birth):
            gate.holds[key].add("Event is dated before the cow's birth.")
        elif kind == "service":
            service_days[(key, when)] += 1
    for (key, _), count in service_days.items():
        if count > 1:
            gate.holds[key].add("Same breeding recorded more than once on one day; counted once. Verify the record.")
    return gate
