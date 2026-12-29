"""Check morning jobs against small cow records and their due dates.

    python3 tools/test_worklist.py
"""

import sys
import unittest
from datetime import date, timedelta
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

from export_check import load_vocabulary
from worklist import worklist

TODAY = date(2026, 12, 28)
VOCAB = load_vocabulary()


class TestWorklist(unittest.TestCase):
    def setUp(self):
        self.cows = [dict(barn_number="2", name="Clover", birth_date="2022-02-02")]
        self.events = []

    def add(self, days_ago, word, detail="", number="2"):
        self.events.append(dict(barn_number=number, birth_date="2022-02-02",
                                date=str(TODAY - timedelta(days=days_ago)),
                                event_type=word, detail=detail))

    def sheet(self, day=TODAY):
        return worklist(self.cows, self.events, VOCAB, day)

    def test_check_due_on_day_45(self):
        self.add(90, "BRED")
        self.add(45, "PREG", "not pregnant")
        self.add(45, "Insemination")
        self.add(-1, "PREG", "pregnant")
        self.assertNotIn("Clover", self.sheet(TODAY - timedelta(days=1)))
        self.assertIn("Cow 2 (Clover, born 2022-02-02) due 2026-12-28", self.sheet())
        self.add(1, "PREG", "not pregnant")
        self.assertNotIn("Clover", self.sheet())

    def test_two_latest_exams(self):
        self.add(14, "hoof_exam", "Lesion")
        self.assertNotIn("Clover", self.sheet())
        self.add(30, "hoof_inspection", "lesion")
        self.add(-1, "hoof_exam", "lesion")
        self.assertNotIn("Clover", self.sheet(TODAY - timedelta(days=1)))
        self.assertIn("Hoof rechecks (1)", self.sheet())
        self.assertIn("due 2026-12-28", self.sheet())
        self.add(1, "hoof_exam", "no lesion")
        self.assertNotIn("Clover", self.sheet())

    def test_dry_off_from_last_service(self):
        self.add(260, "BRED")
        self.add(220, "BRED")
        self.add(175, "PREG", "pregnant")
        self.add(-1, "DRY")
        self.assertNotIn("Clover", self.sheet(TODAY - timedelta(days=1)))
        self.assertIn("Dry-offs (1)", self.sheet())
        self.assertIn("due 2026-12-28", self.sheet())
        self.add(0, "DRY")
        self.assertNotIn("Clover", self.sheet())

    def test_exits_remove_all_jobs(self):
        self.add(240, "BRED")
        self.add(60, "hoof_exam", "lesion")
        self.add(30, "hoof_exam", "lesion")
        self.assertEqual(self.sheet().count("Clover"), 2)
        self.cows[0].update(status="exited", exit_date=str(TODAY))
        self.assertNotIn("Clover", self.sheet())
        self.cows[0].update(status="in_herd", exit_date="")
        self.add(190, "PREG", "pregnant")
        self.add(1, "SOLD")
        self.assertNotIn("Clover", self.sheet())

    def test_due_date_then_number(self):
        for number, name in [("10", "Fern"), ("20", "Rose")]:
            self.cows.append(dict(self.cows[0], barn_number=number, name=name))
        for number, days in [("10", 45), ("20", 46), ("2", 45)]:
            self.add(days, "BRED", number=number)
        sheet = self.sheet()
        self.assertLess(sheet.index("Rose"), sheet.index("Clover"))
        self.assertLess(sheet.index("Clover"), sheet.index("Fern"))

    def test_empty_sheet(self):
        sheet = self.sheet()
        self.assertEqual(sheet.count("None due."), 3)
        for title in ("Pregnancy checks", "Hoof rechecks", "Dry-offs"):
            self.assertIn(f"## {title} (0)\n\nNone due.", sheet)


if __name__ == "__main__":
    unittest.main(verbosity=2)
