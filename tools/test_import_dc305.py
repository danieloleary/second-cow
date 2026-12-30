"""Check the DairyComp reports in fixtures/ and the files they produce.

    python3 tools/test_import_dc305.py
"""

import csv
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

from export_check import read_csv
from import_dc305 import import_reports

FILES = ("cows.csv", "events.csv", "items.csv")


class TestImport(unittest.TestCase):
    def run_reports(self, name):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.source = HERE / "fixtures" / name
        self.folder = Path(temp.name) / "export"
        result = subprocess.run(
            [sys.executable, HERE / "import_dc305.py",
             *(self.source / file for file in FILES), self.folder],
            capture_output=True, text=True)
        self.assertEqual(result.returncode, 0, result.stderr)
        return result.stdout

    def test_keep_original_reports(self):
        with tempfile.TemporaryDirectory() as temp:
            folder = Path(temp)
            with self.assertRaisesRegex(ValueError, "another folder"):
                import_reports(*(folder / file for file in FILES), folder)

    def test_clean_export(self):
        report = self.run_reports("dc305_ok")
        self.assertIn("Rows needing review: 0", report)
        self.assertEqual(read_csv(self.folder / "unmapped.csv"), [])
        result = subprocess.run(
            [sys.executable, HERE / "export_check.py",
             *(self.folder / file for file in FILES)], capture_output=True, text=True)
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertTrue(result.stdout.startswith("Clean."))

    def test_cows_without_footer(self):
        self.run_reports("dc305_ok")
        cows = read_csv(self.folder / "cows.csv")
        self.assertEqual([cow["barn_number"] for cow in cows], list("123456"))
        self.assertEqual(cows[0], dict(barn_number="1", birth_date="2022-02-01",
                                      name="Daisy", status="in_herd", exit_date="", source_row="2"))
        self.assertEqual(cows[-1]["status"], "exited")
        self.assertEqual(cows[-1]["exit_date"], "2026-10-10")

    def test_event_words_dates_and_details(self):
        self.run_reports("dc305_ok")
        events = read_csv(self.folder / "events.csv")
        self.assertEqual(events[2], dict(barn_number="1", birth_date="2022-02-01",
                                        date="2026-04-24", event_type="PREG",
                                        detail="pregnant", source_remark="", source_r="pregnant", source_row="4"))
        self.assertEqual(events[6]["detail"], "Pen 2")
        self.assertEqual(read_csv(self.folder / "items.csv")[0],
                         dict(code="FRESH", name="Calving"))

    def test_rows_set_aside_keep_all_fields(self):
        report = self.run_reports("dc305_unmapped")
        for line in ("Rows needing review: 5", "Cow rows retained needing identity or date review: 1",
                     "Event rows with blank ID: 1", "Unknown event word CHECK: 1",
                     "Unknown event word KETONE: 2"):
            self.assertIn(line, report.splitlines())
        cows = read_csv(self.folder / "cows.csv")
        self.assertEqual([cow["name"] for cow in cows], ["", "", ""])
        events = read_csv(self.folder / "events.csv")
        self.assertEqual([row["event_type"] for row in events], ["FRESH", "KETONE", "CHECK", "KETONE", "HEAT"])
        with (self.source / "events.csv").open(newline="") as handle:
            header, kept, *rest = csv.reader(handle)
        with (self.folder / "unmapped.csv").open(newline="") as handle:
            fields, *rows = csv.reader(handle)
        self.assertEqual(fields, header + ["reason", "source_row"])
        self.assertEqual([row[:-2] for row in rows], rest)
        self.assertEqual([row[-2] for row in rows], ["Unknown event word"] * 3 + ["Blank ID"])


if __name__ == "__main__":
    unittest.main(verbosity=2)
