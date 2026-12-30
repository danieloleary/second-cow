#!/usr/bin/env python3
"""Read-only, local comparison and history for two documented herd exports.

    python3 tools/herd_history.py compare BEFORE AFTER --as-of YYYY-MM-DD
    python3 tools/herd_history.py history BATCH --as-of YYYY-MM-DD --cow ID YYYY-MM-DD

Each directory contains cows.csv, events.csv, items.csv and scope.json.
Output is JSON on stdout; nothing is uploaded or written to herd files.
Exit 0 = report produced without review holds; 1 = review/data error;
2 = invalid command or mismatched scope. Differences never imply deletion.
"""
from __future__ import annotations

import argparse
import csv
import hashlib
import json
import sys
from collections import defaultdict
from pathlib import Path

if __package__:
    from .export_check import animal_key, load_vocabulary, parse_date, read_export, VOCAB_PATH
    from .record_coverage import assess, legacy_import_holds
else:
    from export_check import animal_key, load_vocabulary, parse_date, read_export, VOCAB_PATH
    from record_coverage import assess, legacy_import_holds

SCHEMA = "second-cow/herd-history"
VERSION = "1.0"
FILES = ("cows.csv", "events.csv", "items.csv")
SCOPE_VERSION = "1.0"
PROVENANCE = {"source_row"}  # keep original source_r and source_remark as content


def iso_day(value):
    if not isinstance(value, str):
        raise ValueError("Expected a YYYY-MM-DD date.")
    day = parse_date(value)
    if not day or day.isoformat() != value:
        raise ValueError(f"Expected a YYYY-MM-DD date, got {value!r}.")
    return day


def read_scope(path):
    scope = json.loads((path / "scope.json").read_text(encoding="utf-8"))
    if not isinstance(scope, dict) or scope.get("schema_version") != SCOPE_VERSION:
        raise ValueError("scope.json must declare schema_version 1.0.")
    for field in ("herd_scope", "source_scope", "roster_scope"):
        if not isinstance(scope.get(field), str) or not scope[field].strip():
            raise ValueError(f"scope.json requires a documented {field}.")
    start = iso_day(scope.get("event_start"))
    end = iso_day(scope.get("event_end"))
    captured = iso_day(scope.get("snapshot_date"))
    if not start <= end <= captured:
        raise ValueError("Scope dates must satisfy event_start <= event_end <= snapshot_date.")
    return {field:scope[field] for field in ("schema_version","herd_scope","source_scope","roster_scope",
                                              "event_start","event_end","snapshot_date")}, start, end, captured


def identity(key):
    return {"original_id": key[0], "birth_date": key[1]}


def row_ref(batch, filename, ordinal, row):
    # A CSV logical record number (header = 1), not a physical line offset.
    return {"batch": batch, "file": filename, "record": ordinal,
            **({"source_row": row["source_row"]} if row.get("source_row") else {})}


def entry(batch, filename, ordinal, row):
    return {"source": row_ref(batch, filename, ordinal, row), "row": row}


def content_key(row):
    return json.dumps({key: value for key, value in row.items() if key not in PROVENANCE},
                      sort_keys=True, ensure_ascii=False, separators=(",", ":"))


def key_fields(kind, key):
    if kind == "cow":
        return {"animal": identity(key)}
    if kind == "event":
        return {"animal": identity(key[:2]), "date": key[2], "event_spelling": key[3]}
    return {"item_code": key[0]}


def unique_reasons(gate):
    return sorted(gate.global_holds | set().union(*gate.holds.values()))


def load_batch(path, label, as_of, vocab):
    path = Path(path)
    # Hash the exact local originals before and after parse to detect a concurrent
    # edit; report the digest, not an absolute filesystem path.
    def hashes():
        names = (*FILES, "scope.json")
        if (path/"unmapped.csv").exists():
            names += ("unmapped.csv",)
        result = {}
        for filename in names:
            digest = hashlib.sha256()
            with (path/filename).open("rb") as handle:
                for chunk in iter(lambda: handle.read(1024*1024), b""):
                    digest.update(chunk)
            result[filename] = digest.hexdigest()
        return result
    initial = hashes()
    scope, start, end, captured = read_scope(path)
    cows, events, items = read_export(*(path/f for f in FILES))
    extra = legacy_import_holds(*(path/f for f in FILES))
    if initial != hashes():
        raise ValueError("Source files changed during read; retry on a stable copy.")
    gate = assess(cows, events, vocab, as_of, items, extra)
    coverage = {"declared_scope": scope, "source_digests_sha256": initial,
                "event_window": {"start": start.isoformat(), "end": end.isoformat()},
                "snapshot_date": captured.isoformat(),
                "as_of": as_of.isoformat(),
                "cutoff_within_declared_window": start <= as_of <= end,
                "roster_is_snapshot_not_as_of_history": captured != as_of,
                "review_reasons": unique_reasons(gate),
                "unresolved_cow_rows": gate.missing_cow_rows,
                "unmapped_event_counts": dict(sorted(gate.unknown_events.items())),
                "counts": {"cow_rows": len(cows), "event_rows": len(events), "item_rows": len(items)}}
    gaps = []
    if not coverage["cutoff_within_declared_window"]:
        gaps.append("Requested cutoff is outside this batch's documented event window.")
    if captured != as_of:
        gaps.append("Cow roster and item dictionary are dated snapshots, not reconstructed historical state.")
    gaps.extend(extra)
    groups = {"cow": defaultdict(list), "event": defaultdict(list), "item": defaultdict(list)}
    unresolved = []
    unknown = []
    future = outside = 0
    for ordinal,row in enumerate(cows,2):
        key = animal_key(row)
        record = entry(label, "cows.csv", ordinal, row)
        if not key[0] or not parse_date(key[1]):
            unresolved.append({"kind":"cow","reason":"missing_or_unreadable_identity","record":record})
        else:
            groups["cow"][key].append(record)
    for ordinal,row in enumerate(events,2):
        key = animal_key(row)
        day = parse_date(row.get("date"))
        record = entry(label, "events.csv", ordinal, row)
        if day and day > as_of:
            future += 1
            # Preserve the fact of a source row outside the comparison cutoff;
            # don't disclose the future detail as though known by that date.
            continue
        code = row.get("event_type","").strip()
        if not vocab.get(code.lower()):
            unknown.append({"kind":"event","reason":"unmapped_event_spelling","record":record})
        if not key[0] or not parse_date(key[1]) or not day:
            unresolved.append({"kind":"event","reason":"missing_or_unreadable_identity_or_date","record":record})
            continue
        if not start <= day <= end:
            outside += 1
            unresolved.append({"kind":"event","reason":"event_outside_declared_coverage","record":record})
            continue
        if key not in gate.cows:
            unresolved.append({"kind":"event","reason":"no_matching_cow","record":record})
        # Raw source spelling, case-insensitive only. Never merge different
        # vendor aliases or same-day occurrences as if one were an edit.
        groups["event"][(*key,day.isoformat(),code.lower())].append(record)
    for ordinal,row in enumerate(items,2):
        code = row.get("code","").strip().lower()
        record = entry(label,"items.csv",ordinal,row)
        if not code:
            unresolved.append({"kind":"item","reason":"missing_item_code","record":record})
        else:
            groups["item"][(code,)].append(record)
    duplicate_items = sum(len(v)>1 for v in groups["item"].values())
    if duplicate_items:
        gaps.append(f"{duplicate_items} item codes have multiple dictionary rows.")
    coverage["counts"]["event_rows_after_cutoff"] = future
    coverage["counts"]["event_rows_outside_declared_window"] = outside
    coverage["gaps"] = sorted(set(gaps))
    coverage["review_required"] = gate.has_gaps() or bool(unresolved or unknown or
                not coverage["cutoff_within_declared_window"] or captured != as_of or duplicate_items)
    return scope, start, min(end, as_of), coverage, groups, unresolved, unknown, gate


def duplicates(kind, key, records):
    """Report exact duplicates and nonidentical rows sharing a grouping key."""
    if len(records) < 2:
        return None
    distinct = len({content_key(record["row"]) for record in records})
    if kind == "event" and distinct == len(records):
        # Distinct same-day events need not be duplicates.
        return None
    return {"kind": kind, **key_fields(kind,key), "records":records,
            "distinct_contents": distinct,
            "classification": "possible_duplicate_occurrences" if kind=="event" else "ambiguous_key"}


def compare(before, after, as_of, vocab):
    left = load_batch(before,"before",as_of,vocab)
    right = load_batch(after,"after",as_of,vocab)
    for field in ("herd_scope","source_scope","roster_scope"):
        if left[0][field] != right[0][field]:
            raise ValueError(f"Mismatched documented {field}; no cross-herd/source/roster join.")
    start, end = max(left[1],right[1]), min(left[2],right[2])
    overlap = start <= end
    result = {"schema":SCHEMA,"schema_version":VERSION,"mode":"compare",
              "as_of":as_of.isoformat(),"coverage":{"before":left[3],"after":right[3],
                  "shared_event_window":{"start":start.isoformat(),"end":end.isoformat()} if overlap else None,
                  "limitations":["Exports describe supplied records only; absence is not deletion.",
                                 "Cow and item rows compare the two snapshots, not reconstructed historical states.",
                                 "Same-day event order, persistent event identity and cross-vendor identity are not inferred."]},
              "findings":{"added":[],"removed":[],"changed":[],"ambiguous":[],"duplicate":[],
                          "unknown":left[6]+right[6],"unresolved":left[5]+right[5]},
              "counts":{"unchanged_groups":0,"event_rows_outside_shared_window":0}}
    findings = result["findings"]
    for kind in ("cow","event","item"):
        a,b = left[4][kind],right[4][kind]
        for key in sorted(set(a)|set(b)):
            x,y = a.get(key,[]),b.get(key,[])
            if kind == "event" and (not overlap or not start.isoformat() <= key[2] <= end.isoformat()):
                result["counts"]["event_rows_outside_shared_window"] += len(x)+len(y)
                continue
            descriptor = {"kind":kind,**key_fields(kind,key)}
            for records in (x,y):
                dup = duplicates(kind,key,records)
                if dup: findings["duplicate"].append(dup)
            if kind in ("cow","event") and any(
                    bank[7].reasons(key[:2]) for bank in (left, right)
                    if key[:2] in bank[7].cows or key[:2] in bank[7].holds or bank[7].global_holds):
                findings["ambiguous"].append({**descriptor,"reason":"unresolved_coverage_or_identity",
                                             "before":x,"after":y})
                continue
            if kind in ("cow","item") and (len(x)>1 or len(y)>1):
                findings["ambiguous"].append({**descriptor,"reason":"nonunique_snapshot_key","before":x,"after":y})
                continue
            # Preserve multiplicity: only identical content can be paired
            # without a persistent event ID. Distinct same-day records may
            # represent two events, corrections, or both.
            ax = defaultdict(list); by = defaultdict(list)
            for record in x: ax[content_key(record["row"])].append(record)
            for record in y: by[content_key(record["row"])].append(record)
            unmatched_x=[]; unmatched_y=[]
            for fingerprint in sorted(set(ax)|set(by)):
                one,two=ax[fingerprint],by[fingerprint]
                matched=min(len(one),len(two))
                unmatched_x.extend(one[matched:]); unmatched_y.extend(two[matched:])
            if not unmatched_x and not unmatched_y:
                result["counts"]["unchanged_groups"] += 1
            elif unmatched_x and unmatched_y and kind == "event":
                findings["ambiguous"].append({**descriptor,"reason":"unpaired_same_day_events_no_persistent_id",
                                             "before":unmatched_x,"after":unmatched_y})
            elif unmatched_x and unmatched_y:
                old,new=unmatched_x[0],unmatched_y[0]
                fields=sorted(k for k in set(old["row"])|set(new["row"]) if k not in PROVENANCE
                              and old["row"].get(k)!=new["row"].get(k))
                findings["changed"].append({**descriptor,"before":old,"after":new,"fields":fields})
            elif unmatched_x:
                findings["removed"].append({**descriptor,"meaning":"only_observed_in_before","records":unmatched_x})
            else:
                findings["added"].append({**descriptor,"meaning":"only_observed_in_after","records":unmatched_y})
    if not overlap:
        result["coverage"]["limitations"].append("No overlapping event coverage; event differences were withheld.")
    result["review_required"] = (left[3]["review_required"] or right[3]["review_required"] or
        not overlap or any(findings[key] for key in ("ambiguous","duplicate","unknown","unresolved")))
    result["counts"].update({key:len(value) for key,value in findings.items()})
    return result


def history(batch, as_of, number, birth, vocab):
    data = load_batch(batch,"history",as_of,vocab)
    key = animal_key({"barn_number":number,"birth_date":birth})
    if not key[0] or not parse_date(key[1]):
        raise ValueError("History requires a barn number and a valid birth date.")
    cows = data[4]["cow"].get(key,[])
    events = [record for event_key, records in sorted(data[4]["event"].items())
              if event_key[:2]==key for record in records]
    relevant_unknown = [finding for finding in data[6]
                        if animal_key(finding["record"]["row"])==key]
    relevant_unresolved = [finding for finding in data[5]
                           if animal_key(finding["record"]["row"])==key]
    # The whole export's coverage travels with a filtered history, but not
    # another identified animal's raw row.
    duplicates_for_cow = [finding for event_key, records in data[4]["event"].items()
                          if event_key[:2] == key and (finding := duplicates("event", event_key, records))]
    if len(cows) > 1:
        duplicates_for_cow.append(duplicates("cow", key, cows))
    return {"schema":SCHEMA,"schema_version":VERSION,"mode":"history","as_of":as_of.isoformat(),
            "animal":identity(key),"coverage":data[3],"cow_snapshot_rows":cows,
            "event_rows":events,"unknown":relevant_unknown,"unresolved":relevant_unresolved,
            "duplicate":duplicates_for_cow,"unresolved_batch_count":len(data[5]),
            "review_required":data[3]["review_required"] or len(cows)!=1 or bool(duplicates_for_cow),
            "limitations":["No matching snapshot row is not evidence of absence.",
                           "Events sharing a date have no proven intraday order.",
                           "This is observed history, not a clinical inference or an instruction."]}


def main(argv=None):
    parser=argparse.ArgumentParser(description=__doc__)
    sub=parser.add_subparsers(dest="mode",required=True)
    cmp=sub.add_parser("compare")
    cmp.add_argument("before");cmp.add_argument("after")
    cmp.add_argument("--as-of",required=True)
    hist=sub.add_parser("history")
    hist.add_argument("batch");hist.add_argument("--as-of",required=True)
    hist.add_argument("--cow",nargs=2,required=True,metavar=("ID","BIRTH_DATE"))
    args=parser.parse_args(argv)
    try:
        as_of=iso_day(args.as_of)
        vocab=load_vocabulary()
        report=(compare(args.before,args.after,as_of,vocab) if args.mode=="compare"
                else history(args.batch,as_of,*args.cow,vocab))
    except (ValueError, OSError, KeyError, csv.Error) as error:
        print(json.dumps({"schema":SCHEMA,"schema_version":VERSION,"error":str(error),
                          "review_required":True},sort_keys=True))
        return 2
    raw = VOCAB_PATH.read_bytes()
    report["vocabulary"] = {"version":json.loads(raw)["version"], "sha256":hashlib.sha256(raw).hexdigest()}
    print(json.dumps(report,ensure_ascii=False,sort_keys=True,indent=2))
    return 1 if report["review_required"] else 0


if __name__ == "__main__":
    sys.exit(main())
