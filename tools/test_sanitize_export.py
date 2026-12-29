#!/usr/bin/env python3
"""Tests for the export cleaner on a simulated herd. Run from anywhere:

    python3 tools/test_sanitize_export.py
"""

import csv
import subprocess
import sys
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory

HERE = Path(__file__).resolve().parent
HERD = HERE / "fixtures" / "simulated_identifiers"


def read_rows(path):
    with path.open(encoding="utf-8", newline="") as source:
        return list(csv.DictReader(source))


class TestCleaner(unittest.TestCase):
    def setUp(self):
        temp = TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.output = Path(temp.name) / "clean"

    def clean(self, *options, events="events.csv"):
        result = subprocess.run(
            [sys.executable, HERE / "sanitize_export.py", HERD / "cows.csv",
             HERD / events, HERD / "items.csv", self.output, *options],
            capture_output=True, text=True)
        self.assertEqual(result.returncode, 0, result.stderr)
        return result.stdout

    def test_names_change_but_keys_and_order_stay(self):
        self.clean()
        before = read_rows(HERD / "cows.csv")
        after = read_rows(self.output / "cows.csv")
        self.assertEqual(len(after), len(before))
        for col in ("barn_number", "birth_date", "status", "exit_date"):
            self.assertEqual([row[col] for row in after], [row[col] for row in before])
        self.assertEqual([row["name"] for row in after],
                         ["Cow 007 (2017-03-01)", "Cow 007 (2022-06-02)", "Cow 018"])

    def test_identifiers_go_and_untouched_events_match_byte_for_byte(self):
        self.clean()
        cow = read_rows(self.output / "cows.csv")[0]
        self.assertNotIn("farm_name", cow)
        self.assertNotIn("owner_email", cow)
        self.assertEqual(cow["state"], "WI")
        self.assertEqual((self.output / "events.csv").read_bytes(),
                         (HERD / "events.csv").read_bytes())

    def test_missing_output_folder_is_a_usage_error(self):
        result = subprocess.run(
            [sys.executable, HERE / "sanitize_export.py", HERD / "cows.csv",
             HERD / "events.csv", HERD / "items.csv"],
            capture_output=True, text=True)
        self.assertEqual(result.returncode, 2)

    def test_receipt(self):
        receipt = self.clean()
        self.assertIn("farm_name", receipt)
        self.assertIn("3 cow names replaced", receipt)
        self.assertIn("events.csv: 2 rows written", receipt)
        self.assertIn("Kept region, state", receipt)
        self.assertIn("--drop", receipt)

    def test_event_names_match_cows_and_item_names_stay(self):
        receipt = self.clean("--drop", "STATE, region", events="events_with_names.csv")
        event = read_rows(self.output / "events.csv")[0]
        self.assertEqual(event["name"], "Cow 007 (2022-06-02)")
        self.assertNotIn(" PHONE ", event)
        self.assertNotIn("state", read_rows(self.output / "cows.csv")[0])
        items = read_rows(self.output / "items.csv")
        self.assertEqual([row["name"] for row in items], ["Sold", "Milk test"])
        self.assertNotIn(" Contact ", items[0])
        self.assertNotIn("region", items[0])
        self.assertNotIn("Kept", receipt)


if __name__ == "__main__":
    unittest.main(verbosity=2)
