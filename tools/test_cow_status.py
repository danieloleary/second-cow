#!/usr/bin/env python3
"""Check cow status on invented records and the simulated farm.

Run from anywhere with python3 tools/test_cow_status.py.
"""

from __future__ import annotations

import sys
import unittest
from datetime import date
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

from cow_status import cow_status, herd_summary  # noqa: E402
from export_check import load_vocabulary, read_csv  # noqa: E402

FARM = HERE.parent / "examples" / "simulated-farm"
AS_OF = date(2026, 12, 28)
VOCAB = load_vocabulary()


class TestCowStatus(unittest.TestCase):
    def setUp(self):
        """Give each test the same simulated cow and first service."""
        self.key = ("17", "2021-02-10")
        self.cows = [dict(barn_number="17", birth_date=self.key[1], name="Fern")]
        self.events = []
        self.add("2026-10-01", "calving")
        self.add("2026-11-12", "Insemination")

    def add(self, when, kind, detail=""):
        """Add an invented event in the same form read_csv returns."""
        self.events.append(dict(barn_number="17", birth_date=self.key[1],
                                date=when, event_type=kind, detail=detail))

    def status(self):
        """Read the record as it stood on the morning of the brief."""
        return cow_status(self.cows, self.events, VOCAB, *self.key, AS_OF)

    def test_checked_open(self):
        self.add("2026-12-15", "Preg", "not pregnant")
        self.assertEqual(self.status(), dict(
            state="checked_open", days_since_calving=88, services_since_calving=1,
            repeat_breeder=False, last_service=date(2026, 11, 12),
            last_check=date(2026, 12, 15), hoof_flag=False))

    def test_pregnant_then_dry(self):
        self.add("2026-12-15", "Preg", "pregnant")
        self.assertEqual(self.status()["state"], "pregnant")
        self.add("2026-12-20", "dry_off")
        self.assertEqual(self.status()["state"], "dry")

    def test_service_after_negative_check(self):
        self.add("2026-12-21", "bred")
        self.add("2026-12-15", "Preg", "not pregnant")
        self.add("2027-01-27", "Preg", "pregnant")
        self.assertEqual(self.status()["state"], "waiting_on_check")

    def test_clean_exam_ends_hoof_flag(self):
        self.add("2026-10-15", "hoof_exam", "lesion")
        self.add("2026-11-15", "hoof_exam", "lesion")
        self.assertTrue(self.status()["hoof_flag"])
        self.add("2026-12-15", "hoof_exam", "no lesion")
        self.assertFalse(self.status()["hoof_flag"])

    def test_new_calving_starts_a_new_count(self):
        self.add("2026-12-15", "calving")
        self.assertEqual(self.status()["state"], "not_yet_served")
        self.assertEqual(self.status()["services_since_calving"], 0)

    def test_reused_number_does_not_match(self):
        other = cow_status(self.cows, self.events, VOCAB, "17", "2020-01-01", AS_OF)
        self.assertEqual(other["state"], "no_record")
        self.assertIsNone(other["last_service"])

    def test_exit_and_overdue_dates(self):
        self.cows[0]["exit_date"] = "2026-12-29"
        for day, overdue in [(27, 0), (28, 1), (29, 0)]:
            counts = herd_summary(self.cows, self.events, VOCAB, date(2026, 12, day))
            self.assertEqual(counts["overdue"], overdue)
        self.add("2026-12-28", "death")
        self.assertEqual(self.status()["state"], "exited")


class TestSimulatedFarm(unittest.TestCase):
    def test_morning_brief(self):
        cows = read_csv(str(FARM / "cows.csv"))
        events = read_csv(str(FARM / "events.csv"))
        self.assertEqual(herd_summary(cows, events, VOCAB, AS_OF), dict(
            checked_open=10, waiting_on_check=45, overdue=5,
            repeat_breeders=25, hoof_rechecks=20, review_required=0, unresolved_cow_rows=0))


if __name__ == "__main__":
    unittest.main(verbosity=2)
