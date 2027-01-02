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

Dates put the month first (MM/DD/YY); two-digit years use the documented 50-year DairyComp pivot. Prefer four-digit years when exporting. Use a separate output folder.
Look in unmapped.csv for the original event rows needing review.
All non-summary cow and event rows stay in the standard export.
"""

import csv
import sys
from collections import Counter
from pathlib import Path

if __package__:
    from .export_check import load_vocabulary, read_ontology, parse_date, read_csv
else:
    from export_check import load_vocabulary, read_ontology, parse_date, read_csv


RESULT_WORDS = frozenset(read_ontology()["pregnancy_check_results"].values())


def iso(value):
    if not value:
        return ""
    day = parse_date(value)
    # Retain unreadable input for review, never invent a date.
    return day.isoformat() if day else value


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
    cow_holds = missing = 0
    unknown = Counter()
    for index, row in enumerate(read_csv(cow_file, ("id", "bdat", "ardat")), start=2):
        number = row["id"]
        if number.startswith("Total:"):
            continue
        if not number or not parse_date(row["bdat"]) or (row["ardat"] and not parse_date(row["ardat"])):
            cow_holds += 1
        left = iso(row["ardat"])
        cows.append((number, iso(row["bdat"]), row.get("bname", ""),
                     "exited" if left else "in_herd", left, index))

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
            if not parse_date(row["bdat"]):
                reasons.append("Missing or unreadable birth date")
            if not parse_date(row["date"]):
                reasons.append("Missing or unreadable event date")
            if reasons:
                aside.append(raw + [", ".join(reasons), reader.line_num])
            # Keep both result fields. If they disagree on an explicit result,
            # leave the result unresolved rather than guess from a farm note.
            explicit = {value.lower() for value in (row["remark"], row["r"])
                        if value.lower() in RESULT_WORDS}
            if vocab.get(word.lower()) == "pregnancy_check":
                detail = next(iter(explicit)) if len(explicit) == 1 else ""
            else:
                detail = row["remark"] or row["r"]
            events.append((row["id"], iso(row["bdat"]), iso(row["date"]),
                           word, detail, row["remark"], row["r"], reader.line_num))

    items = [(row["name"], row["description"]) for row in read_csv(item_file, ("name", "description"))]
    folder.mkdir(parents=True, exist_ok=True)
    if any((folder / name).exists() for name in ("cows.csv", "events.csv", "items.csv", "unmapped.csv")):
        raise ValueError("Choose a new output folder; an export already exists here.")
    write_csv(folder / "cows.csv",
              ["barn_number", "birth_date", "name", "status", "exit_date", "source_row"], cows)
    write_csv(folder / "events.csv",
              ["barn_number", "birth_date", "date", "event_type", "detail", "source_remark", "source_r", "source_row"], events)
    write_csv(folder / "items.csv", ["code", "name"], items)
    write_csv(folder / "unmapped.csv", header + ["reason", "source_row"], aside)

    print(f"Cows written: {len(cows)}")
    print(f"Events written: {len(events)}")
    print(f"Items written: {len(items)}")
    print(f"Rows needing review: {cow_holds + len(aside)}")
    if cow_holds:
        print(f"Cow rows retained needing identity or date review: {cow_holds}")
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
