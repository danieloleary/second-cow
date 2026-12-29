#!/usr/bin/env python3
"""Clean copies of a herd export on your own computer.

    python3 sanitize_export.py cows.csv events.csv items.csv OUTPUT_DIR

Take off farm and contact columns and replace cow names. Keep the
barn numbers and birth dates that tie the files together. Add
--drop state,region to leave those columns out too.

Read the receipt and check any notes before sharing the copies.
The cleaner looks at column headings. It cannot spot a name in a note.
"""

from __future__ import annotations

import argparse
import csv
import shutil
from collections import defaultdict
from pathlib import Path
from tempfile import TemporaryDirectory

IDENTIFIERS = {
    "farm", "farm_name", "farm_id", "owner", "owner_name", "owner_email",
    "farmer", "farmer_name", "address", "street", "city", "zip", "zip_code",
    "postal_code", "email", "email_address", "phone", "phone_number",
    "contact", "contact_name", "account", "account_number", "customer_id",
}
FILES = ("cows.csv", "events.csv", "items.csv")


def read_rows(handle):
    """Match headings like the checker. Keep the original cells for writing."""
    reader = csv.reader(handle, strict=True)
    header = next(reader, [])
    if not header:
        raise ValueError(f"{handle.name} needs a header row.")
    columns = [cell.strip().lower() for cell in header]

    def rows():
        for row in reader:
            if row and len(row) != len(header):
                raise ValueError(f"{handle.name} has a short or long row at line {reader.line_num}.")
            yield row

    return header, columns, rows()


def reused_numbers(paths: list[Path]) -> set[str]:
    """An older cow may still have events after her cow row is gone."""
    births = defaultdict(set)
    for path in paths:
        with path.open(encoding="utf-8-sig", newline="") as source:
            _, columns, rows = read_rows(source)
            number = columns.index("barn_number")
            birth = columns.index("birth_date")
            for row in rows:
                if not row:
                    continue
                births[row[number].strip()].add(row[birth].strip())
    return {number for number, dates in births.items() if len(dates) > 1}


def clean_file(path: Path, target: Path, drop: set[str], reused: set[str],
               kept: set[str]) -> str:
    """Write one copy and return its line of the receipt."""
    with path.open(encoding="utf-8-sig", newline="") as source:
        header, columns, rows = read_rows(source)
        items = target.name == "items.csv"
        remove = drop - {"name"} if items else drop
        keep = [i for i, col in enumerate(columns) if col not in remove]
        dropped = [header[i].strip() for i, col in enumerate(columns) if col in remove]
        kept.update(columns[i] for i in keep if columns[i] in {"state", "region"})
        names = [i for i in keep if columns[i] == "name" and not items]
        count = replaced = 0
        if not dropped and not names:
            count = sum(1 for row in rows if row)
            shutil.copyfile(path, target)
        else:
            if names:
                number = columns.index("barn_number")
                birth = columns.index("birth_date")
            with target.open("w", encoding="utf-8", newline="") as output:
                writer = csv.writer(output, lineterminator="\n")
                writer.writerow([header[i] for i in keep])
                for row in rows:
                    if not row:
                        writer.writerow([])
                        continue
                    count += 1
                    if names:
                        barn = row[number].strip()
                        label = f"Cow {barn}"
                        if barn in reused:
                            label += f" ({row[birth].strip()})"
                        for i in names:
                            if row[i] != label:
                                row[i] = label
                                replaced += 1
                    writer.writerow([row[i] for i in keep])
    return (f"{target.name}: {count} rows written. Dropped: "
            f"{', '.join(dropped) or 'none'}. {replaced} cow names replaced.")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ("cows", "events", "items", "output_dir"):
        parser.add_argument(name, type=Path)
    parser.add_argument("--drop", default="", help="Extra columns to remove, separated by commas.")
    args = parser.parse_args()
    paths = [args.cows, args.events, args.items]
    drop = IDENTIFIERS | {col.strip().lower() for col in args.drop.split(",") if col.strip()}
    kept = set()
    folder = args.output_dir
    try:
        originals = {path.resolve() for path in paths}
        if any((folder / name).resolve() in originals for name in FILES):
            parser.error("Choose a folder that keeps the originals safe.")
        reused = reused_numbers(paths[:2])
        folder.mkdir(parents=True, exist_ok=True)
        # Finish reading all three files before replacing any previous copies.
        with TemporaryDirectory(dir=folder) as temp:
            receipt = [clean_file(path, Path(temp) / name, drop, reused, kept)
                       for path, name in zip(paths, FILES)]
            for name in FILES:
                (Path(temp) / name).replace(folder / name)
    except (OSError, ValueError, csv.Error) as error:
        parser.error(str(error))
    print(*receipt, sep="\n")
    if kept:
        print(f"Kept {', '.join(sorted(kept))}. To remove, use --drop {','.join(sorted(kept))}.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
