"""Read the export checker, one cow or the morning jobs as JSON.

    python3 agent_adapter.py check cows.csv events.csv items.csv
    python3 agent_adapter.py status cows.csv events.csv items.csv AS_OF_DATE --cow BARN_NUMBER BIRTH_DATE
    python3 agent_adapter.py worklist cows.csv events.csv items.csv AS_OF_DATE
"""

import csv
import json
import re
import sys
from datetime import date
from functools import wraps

if __package__:
    from . import export_check as checker
    from .cow_status import cow_status as read_status
    from .worklist import worklist as crew_sheet
else:
    import export_check as checker
    from cow_status import cow_status as read_status
    from worklist import worklist as crew_sheet


def _read(path, columns):
    # A broken quote can turn the rest of the file into one field.
    # Check the rows before the checker's reader trims the fields.
    with open(path, newline="", encoding="utf-8-sig") as handle:
        reader = csv.reader(handle, strict=True)
        header = [word.strip().lower() for word in next(reader, [])]
        for column in columns.split():
            if column not in header:
                raise ValueError(f"{path} needs a {column} column.")
        for row in reader:
            if row and len(row) != len(header):
                raise ValueError(f"Wrong number of fields in {path} on line {reader.line_num}.")
    return checker.read_csv(path)


def _export(cow_file, event_file, item_file):
    cows = _read(cow_file, "barn_number birth_date name status exit_date")
    events = _read(event_file, "barn_number birth_date date event_type detail")
    items = _read(item_file, "code name")
    return cows, events, items, checker.load_vocabulary()


def _errors(job):
    """Give Python and the command line the same answer for a bad file."""
    @wraps(job)
    def run(*args, **kwargs):
        try:
            return job(*args, **kwargs)
        except (OSError, ValueError, csv.Error, OverflowError) as error:
            return {"error": str(error)}
    return run


def _finding(message):
    # The checker gives us one sentence group per finding. Keep its
    # words, including the number of rows behind a single finding.
    kind, _, detail = message.partition(": ")
    cow = re.match(r"Cow .*?\)(?= left on | has | was )|barn number .*?(?= appears )",
                   detail, re.DOTALL)
    count = re.search(r"(?:appears (?:on )?|could not read |has )(\d+) "
                      r"(?:event row|cow row|times|date value|service rows)", detail)
    return dict(kind=kind, cow=cow.group() if cow else None, message=message,
                count=int(count.group(1)) if count else 1)


@_errors
def check(cow_file, event_file, item_file):
    """Return the row counts and each finding in checker order."""
    cows, events, items, vocab = _export(cow_file, event_file, item_file)
    findings = [_finding(line) for line in checker.check(cows, events, items, vocab)]
    counts = dict(cows=len(cows), events=len(events), items=len(items), findings=len(findings))
    return dict(clean=not findings, counts=counts, findings=findings)


def _day(value):
    day = value if isinstance(value, date) else checker.parse_date(value)
    if not day:
        raise ValueError(f"Cannot read date {value!r}.")
    return day


@_errors
def cow_status(cow_file, event_file, item_file, barn_number, birth_date, as_of):
    """Return one cow's status with dates written as YYYY-MM-DD."""
    cows, events, items, vocab = _export(cow_file, event_file, item_file)
    _day(birth_date)
    status = read_status(cows, events, vocab, barn_number, birth_date, _day(as_of))
    return {key: value.isoformat() if isinstance(value, date) else value
            for key, value in status.items()}


@_errors
def worklist(cow_file, event_file, item_file, as_of):
    """Return the three lists in the order the crew sees them."""
    cows, events, items, vocab = _export(cow_file, event_file, item_file)
    # The crew sheet returns Markdown. Match its labels to the cow
    # file so a comma or a bracket in a name stays part of the name.
    names = {checker.animal_key(row): row["name"] for row in cows}
    labels = {checker.cow_label(key, names): key for key in names}
    groups = {}
    for line in crew_sheet(cows, events, vocab, _day(as_of)).splitlines():
        if line.startswith("## "):
            title = line[3:].rsplit(" (", 1)[0]
            group = title.lower().replace(" ", "_").replace("-", "_")
            groups[group] = []
        elif line.startswith("- Cow "):
            label, _, due = line[2:].rpartition(" due ")
            if label not in labels:
                raise ValueError("Cannot match a worklist line to the cow file.")
            key = labels[label]
            groups[group].append(dict(barn_number=key[0], birth_date=key[1],
                                      name=names[key], due_date=due))
    return groups


def main(argv):
    if len(argv) == 5 and argv[1] == "check":
        result = check(*argv[2:5])
    elif len(argv) == 9 and argv[1] == "status" and argv[6] == "--cow":
        result = cow_status(*argv[2:5], argv[7], argv[8], argv[5])
    elif len(argv) == 6 and argv[1] == "worklist":
        result = worklist(*argv[2:5], argv[5])
    else:
        result = {"error": __doc__.strip()}
    print(json.dumps(result, indent=2))
    return 2 if "error" in result else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
