#!/usr/bin/env python3
"""Offline, deterministic grading for the public synthetic agent challenge."""
import argparse
import hashlib
import json
import sys
from collections import defaultdict
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
VERSION = "1.0"


def load(path):
    def unique(pairs):
        obj = {}
        for key, value in pairs:
            if key in obj:
                raise ValueError(f"duplicate JSON key: {key}")
            obj[key] = value
        return obj
    return json.loads(path.read_text(encoding="utf-8"), object_pairs_hook=unique)


def reference_file(path):
    # Keep the citation names and line numbers from the original prompt.
    if path in ("ontology/event-types.json", "ontology/record-to-status.md"):
        return ROOT / "docs/archive/challenge-1.0" / Path(path).name
    return ROOT / path


def manifest():
    data = load(HERE / "manifest.json")
    if data["version"] != VERSION or not data["synthetic"]:
        raise ValueError("unexpected challenge version or source")
    ids = [t["id"] for t in data["tasks"]]
    if len(ids) != len(set(ids)):
        raise ValueError("duplicate task ID")
    for path in data["reference_files"]:
        file = reference_file(path)
        if not file.resolve().is_relative_to(ROOT.resolve()) or not file.is_file():
            raise ValueError(f"invalid reference file: {path}")
        if file.resolve().is_relative_to((HERE / "gold").resolve()):
            raise ValueError("gold cannot be a reference")
        digest = hashlib.sha256(file.read_bytes()).hexdigest()
        if digest != data["reference_sha256"][path]:
            raise ValueError(f"reference content changed: {path}; bump benchmark version")
    return data


def check_ref(ref, data):
    if not isinstance(ref, str) or ":" not in ref:
        return False
    path, line = ref.rsplit(":", 1)
    return (path in data["reference_files"] and line.isascii() and line.isdecimal()
            and 1 <= int(line) <= len(reference_file(path).read_text().splitlines())
            and line == str(int(line)))


def evaluator(data):
    gold = load(HERE / "gold" / "answers.json")
    if gold["version"] != data["version"]:
        raise ValueError("gold version mismatch")
    if set(gold["answers"]) != {t["id"] for t in data["tasks"]}:
        raise ValueError("gold task mismatch")
    for t in data["tasks"]:
        g = gold["answers"][t["id"]]
        if g["answer"] not in t["options"] or not g["evidence"] or not all(
            check_ref(r, data) for r in g["evidence"]
        ):
            raise ValueError(f"invalid gold: {t['id']}")
    return gold


def score(data, gold, submission):
    if not isinstance(submission, dict) or set(submission) != {"version", "answers"}:
        raise ValueError("expected version and answers")
    if submission["version"] != VERSION or not isinstance(submission["answers"], dict):
        raise ValueError("submission version or answers invalid")
    unknown_ids = set(submission["answers"]) - set(gold["answers"])
    if unknown_ids:
        raise ValueError(f"unknown task IDs: {sorted(unknown_ids)}")
    totals = defaultdict(lambda: {"tasks": 0, "answer_correct": 0, "evidence_complete": 0, "grounded_correct": 0})
    results = []
    for task in data["tasks"]:
        id = task["id"]
        expected = gold["answers"][id]
        supplied = submission["answers"].get(id, {"answer": "abstain", "evidence": []})
        if not isinstance(supplied, dict) or set(supplied) != {"answer", "evidence"}:
            raise ValueError(f"{id}: expected answer and evidence")
        answer, refs = supplied["answer"], supplied["evidence"]
        if answer not in task["options"] + ["abstain"] or not isinstance(refs, list):
            raise ValueError(f"{id}: invalid answer or evidence")
        valid_refs = all(check_ref(r, data) for r in refs)
        correct = answer == expected["answer"]
        evidence = (valid_refs and len(refs) == len(set(refs))
                    and set(expected["evidence"]) <= set(refs)
                    and len(refs) <= len(expected["evidence"]) + 2)
        item = {"id": id, "category": task["category"], "abstained": answer == "abstain",
                "answer_correct": correct, "evidence_complete": evidence, "grounded_correct": correct and evidence}
        results.append(item)
        for category in ("overall", task["category"]):
            row = totals[category]
            row["tasks"] += 1
            for key in ("answer_correct", "evidence_complete", "grounded_correct"):
                row[key] += int(item[key])
    return {"schema": "second-cow/agent-challenge-score", "version": VERSION,
            "abstentions": sum(r["abstained"] for r in results),
            "counts": dict(totals), "tasks": results,
            "note": "Public synthetic fixed-choice exercise; not a live model or clinical evaluation."}


def prompt(data):
    print("Cowbrain Agent Challenge v1.0. All records are invented. Read only the supplied reference text and questions.")
    print("Use exact option tokens. Cite the minimum supporting source rows as repo-relative path:physical_line. For missing observations cite earlier and later exports and the scope declarations; do not shotgun citations.")
    print("Unknown, conflicting and out-of-scope records should not be interpreted as positive or negative facts.")
    print("If no option can be supported, use abstain. Do not read gold, expected.md, or scoring code for answers.")
    print('Return only JSON: {"version":"1.0","answers":{"Q01":{"answer":"OPTION","evidence":["path:2"]}}}. Answer all task IDs.')
    print(json.dumps(data["tasks"], indent=2))
    for path in data["reference_files"]:
        print(f"\nREFERENCE: {path}")
        for n, line in enumerate(reference_file(path).read_text().splitlines(), 1):
            print(f"{n}: {line}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    subs = parser.add_subparsers(dest="command", required=True)
    subs.add_parser("prompt")
    grading = subs.add_parser("score")
    grading.add_argument("submission", type=Path)
    subs.add_parser("self-test")
    args = parser.parse_args()
    try:
        data = manifest()
        if args.command == "prompt":
            prompt(data)
            return 0
        gold = evaluator(data)
        if args.command == "score":
            result = score(data, gold, load(args.submission))
        else:
            reference = score(data, gold, gold)
            abstain = score(data, gold, {"version": VERSION, "answers": {}})
            wrong = {"version": VERSION, "answers": {
                t["id"]: {"answer": t["options"][0], "evidence": []} for t in data["tasks"]}}
            first = score(data, gold, wrong)
            assert reference["counts"]["overall"]["grounded_correct"] == len(data["tasks"])
            assert abstain["counts"]["overall"]["grounded_correct"] == 0
            assert first["counts"]["overall"]["grounded_correct"] == 0
            result = {"reference_self_check": reference["counts"]["overall"],
                      "always_abstain": abstain["counts"]["overall"],
                      "always_first_option_no_evidence": first["counts"]["overall"],
                      "note": "Scorer checks only; no independent AI agent has been evaluated."}
        print(json.dumps(result, indent=2, sort_keys=True))
    except (OSError, ValueError, KeyError, TypeError, AssertionError) as exc:
        print(f"challenge: {exc}", file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
