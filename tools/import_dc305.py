"""Read three CSV reports as saved by DairyComp 305 and write a farm export.

    python3 import_dc305.py DC_COWS DC_EVENTS DC_ITEMS OUTPUT_DIR

SHOW cow report (BNAME is optional):
    ID,BDAT,LACT,CBRD,PEN,PN,FDAT,PFDAT,DDAT,CDAT,ARDAT,TBRD,RPRO,DIM,
    DCC,CSEX,FSEX,EASE,MILK,PMILK,PEAK,DMLK1,PCTF,PCTP,SCC,GNM$,UREA,
    CFDIF,HFSCR,PADPR,CONDSC,LMAST,SMILK
Events list:
    ID,BDAT,LACT,Event,DIM,Date,Remark,R,T,B,Protocols,Technician
ALTER\\2 item list:
    Name,Index,Loc/Op1,Len/Op2,Type,Description

Dates put the month first (MM/DD/YY). Use a separate output folder.
Look in unmapped.csv for events with no ID or an unknown event word.
"""

import csv
import sys
from collections import Counter
from pathlib import Path

if __package__:
    from .export_check import load_vocabulary, parse_date, read_csv
else:
    from export_check import load_vocabulary, parse_date, read_csv


def iso(value):
    if not value:
        return ""
    day = parse_date(value)
    if day is None:
        raise ValueError(f"Cannot read date {value!r}.")
    return day.isoformat()


def write_csv(path, header, rows):
    with path.open("w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle, lineterminator="\n")
        writer.writerow(header)
        writer.writerows(rows)


def import_reports(cow_file, event_file, item_file, folder):
    folder = Path(folder)
    sources = {Path(path).resolve() for path in (cow_file, event_file, item_file)}
    for name in ("cows.csv", "events.csv", "items.csv", "unmapped.csv"):
        if (folder / name).resolve() in sources:
            raise ValueError("Choose another folder to keep the original reports.")
    vocab = load_vocabulary()
    cows, events, aside = [], [], []
    skipped = missing = 0
    unknown = Counter()
    for row in read_csv(cow_file):
        number = row["id"]
        if number.startswith("Total:"):
            continue
        if not number:
            skipped += 1
            continue
        left = iso(row["ardat"])
        cows.append((number, iso(row["bdat"]), row.get("bname", ""),
                     "exited" if left else "in_herd", left))

    # Keep the original headings, padding and extra fields for rows set aside.
    with open(event_file, newline="", encoding="utf-8-sig") as handle:
        reader = csv.reader(handle)
        header = next(reader, [])
        fields = [field.strip().lower() for field in header]
        if not {"id", "bdat", "event", "date", "remark", "r"} <= set(fields):
            raise ValueError("Check the headings in the events list.")
        for raw in reader:
            if not raw:
                continue
            if len(raw) != len(header):
                raise ValueError(f"Check the columns on event line {reader.line_num}.")
            row = dict(zip(fields, (value.strip() for value in raw)))
            word = row["event"]
            reasons = []
            if not row["id"]:
                missing += 1
                reasons.append("Blank ID")
            if word.lower() not in vocab:
                unknown[word] += 1
                reasons.append("Unknown event word")
            if reasons:
                aside.append(raw + [", ".join(reasons)])
                continue
            events.append((row["id"], iso(row["bdat"]), iso(row["date"]),
                           word, row["remark"] or row["r"]))

    items = [(row["name"], row["description"]) for row in read_csv(item_file)]
    folder.mkdir(parents=True, exist_ok=True)
    write_csv(folder / "cows.csv",
              ["barn_number", "birth_date", "name", "status", "exit_date"], cows)
    write_csv(folder / "events.csv",
              ["barn_number", "birth_date", "date", "event_type", "detail"], events)
    write_csv(folder / "items.csv", ["code", "name"], items)
    write_csv(folder / "unmapped.csv", header + ["reason"], aside)

    print(f"Cows written: {len(cows)}")
    print(f"Events written: {len(events)}")
    print(f"Items written: {len(items)}")
    print(f"Rows set aside: {skipped + len(aside)}")
    if skipped:
        print(f"Cow rows skipped for blank ID: {skipped}")
    if missing:
        print(f"Event rows with blank ID: {missing}")
    for word, count in sorted(unknown.items()):
        print(f"Unknown event word {word or '(blank)'}: {count}")


def main(argv):
    if len(argv) != 5:
        print("Usage: python3 import_dc305.py DC_COWS DC_EVENTS DC_ITEMS OUTPUT_DIR")
        return 2
    try:
        import_reports(*argv[1:])
    except (OSError, ValueError, KeyError, csv.Error) as error:
        print(f"Could not import the reports: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
