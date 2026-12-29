#!/usr/bin/env python3
"""Tests for the export checker, run against two tiny fixture herds.

herd_ok reconciles. herd_bad carries one planted error of each kind
the checker exists to catch. Run from anywhere:

    python3 tools/test_export_check.py
"""

from __future__ import annotations

import subprocess
import sys
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

import export_check  # noqa: E402

FIXTURES = HERE / "fixtures"


def run_fixture(name: str) -> list[str]:
    """Load one fixture herd and return the checker's findings."""
    folder = FIXTURES / name
    cows = export_check.read_csv(str(folder / "cows.csv"))
    events = export_check.read_csv(str(folder / "events.csv"))
    items = export_check.read_csv(str(folder / "items.csv"))
    vocab = export_check.load_vocabulary()
    return export_check.check(cows, events, items, vocab)


class TestCleanHerd(unittest.TestCase):
    def test_clean_herd_has_no_findings(self):
        self.assertEqual(run_fixture("herd_ok"), [])

    def test_clean_herd_cli_exits_zero(self):
        folder = FIXTURES / "herd_ok"
        result = subprocess.run(
            [sys.executable, str(HERE / "export_check.py"),
             str(folder / "cows.csv"), str(folder / "events.csv"),
             str(folder / "items.csv")],
            capture_output=True, text=True)
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertIn("Clean.", result.stdout)


class TestPlantedErrors(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.findings = run_fixture("herd_bad")
        cls.text = "\n".join(cls.findings)

    def test_finds_exactly_the_four_planted_errors(self):
        self.assertEqual(len(self.findings), 4, self.text)

    def test_duplicate_animal_key(self):
        self.assertIn("Duplicate animal key", self.text)
        self.assertIn("412", self.text)

    def test_event_after_exit(self):
        self.assertIn("Event after exit", self.text)
        self.assertIn("318", self.text)

    def test_served_and_never_checked(self):
        self.assertIn("Served and never checked", self.text)
        self.assertIn("207", self.text)

    def test_code_missing_from_item_list(self):
        self.assertIn("Code missing from the item list", self.text)
        self.assertIn("KETONE", self.text)

    def test_bad_herd_cli_exits_one(self):
        folder = FIXTURES / "herd_bad"
        result = subprocess.run(
            [sys.executable, str(HERE / "export_check.py"),
             str(folder / "cows.csv"), str(folder / "events.csv"),
             str(folder / "items.csv")],
            capture_output=True, text=True)
        self.assertEqual(result.returncode, 1, result.stdout + result.stderr)


class TestVocabulary(unittest.TestCase):
    def test_vocabulary_carries_30_types_and_74_spellings(self):
        vocab = export_check.load_vocabulary()
        self.assertEqual(len(vocab), 74)
        self.assertEqual(vocab["insemination"], "service")
        self.assertEqual(vocab["change group"], "pen_move")
        self.assertEqual(vocab["pd (+)"], "pregnancy_check")
        self.assertNotIn("ketone", vocab)


if __name__ == "__main__":
    unittest.main(verbosity=2)
