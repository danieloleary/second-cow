#!/usr/bin/env python3
"""Tests for the export checker, using small simulated herds.

herd_ok reconciles. herd_bad carries four planted errors. Run from anywhere:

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
from check_vocabulary import differences
from sync_public_rules import ROOT, render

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


class TestSimulatedRows(unittest.TestCase):
    def setUp(self):
        self.vocab = export_check.load_vocabulary()
        self.cow = {"barn_number": "31", "birth_date": "2021-04-15", "name": "June"}
        self.service = {"barn_number": "31", "birth_date": "2021-04-15",
                        "date": "2026-03-01", "event_type": "service"}
        self.check_row = dict(self.service, date="2026-04-10", event_type="preg_check")
        self.items = [{"code": code} for code in ("service", "preg_check", "Preg Test")]

    def findings(self, cows, events):
        return export_check.check(cows, events, self.items, self.vocab)

    def test_unmapped_spelling(self):
        possible = dict(self.check_row, event_type="Preg Test")
        findings = self.findings([self.cow], [self.service, possible])
        self.assertEqual(len(findings), 1)
        self.assertIn("unmapped", findings[0])
        self.assertIn('"Preg Test"', findings[0])
        self.assertNotIn("Served and never checked", findings[0])

    def test_dates(self):
        for value in ("04/10/2026", "4/10/26"):
            check = dict(self.check_row, date=value)
            self.assertEqual(self.findings([self.cow], [self.service, check]), [])
        check = dict(self.check_row, date="2026-02-30")
        findings = self.findings([self.cow], [self.service, check])
        self.assertEqual(len(findings), 1)
        self.assertIn("Unreadable dates", findings[0])
        self.assertIn('"2026-02-30" in the event file', findings[0])

    def test_blank_birth_dates(self):
        cow = dict(self.cow, barn_number="1001", birth_date="")
        cows = [cow, dict(cow, name="Hazel")]
        findings = self.findings(cows, [])
        self.assertEqual(len(findings), 1)
        self.assertNotIn("Duplicate animal key", findings[0])
        self.assertIn("Missing birth date", findings[0])
        self.assertIn("1001", findings[0])
        self.assertIn("2 cow row", findings[0])
        event = dict(self.service, barn_number="1001", birth_date="")
        findings = self.findings(cows, [event])
        self.assertEqual(len(findings), 2)
        self.assertTrue(any("no matching cow" in f and "with no birth date" in f
                            for f in findings))

    def test_same_day_check(self):
        check = dict(self.check_row, date=self.service["date"])
        findings = self.findings([self.cow], [self.service, check])
        self.assertEqual(len(findings), 1)
        self.assertNotIn("nobody knows", findings[0])
        self.assertIn("pregnancy check is recorded on 2026-03-01", findings[0])

    def test_orphan_events(self):
        findings = self.findings([], [self.service, self.check_row])
        self.assertEqual(len(findings), 1)
        self.assertIn("no matching cow", findings[0])
        self.assertIn("31", findings[0])
        self.assertIn("2021-04-15", findings[0])
        self.assertIn("2 event row", findings[0])

    def test_duplicate_service(self):
        findings = self.findings([self.cow], [self.service, self.service, self.check_row])
        self.assertEqual(len(findings), 1)
        self.assertIn("Duplicate service", findings[0])
        self.assertIn("Cow 31 (June, born 2021-04-15)", findings[0])
        self.assertIn("2026-03-01", findings[0])


class TestVocabulary(unittest.TestCase):
    def test_canonical_names_and_spellings(self):
        data = export_check.read_ontology()
        names = [entry["canonical"] for entry in data["event_types"]]
        mapping = export_check.load_vocabulary()
        self.assertEqual(len(set(names)), len(names))
        self.assertEqual(set(names), set(mapping.values()))
        self.assertEqual(list(differences(names, mapping)), [])
        mapping["preg check"] = "service"
        self.assertEqual(list(differences(names, mapping)),
                         ["'preg check': expected 'pregnancy_check', got 'service'"])

    def test_public_copies(self):
        pack = (ROOT / "downloads/second-cow-for-any-agent.md").read_text()
        for path in (ROOT / "skills/second-cow/references").iterdir():
            self.assertIn(f"## Bundled reference: references/{path.name}", pack)
        self.assertIn(export_check.VOCAB_PATH.read_text(), pack)
        for path, content in render().items():
            self.assertEqual((ROOT / path).read_bytes(), content, str(path))

    def test_vocabulary_carries_30_types_and_75_spellings(self):
        vocab = export_check.load_vocabulary()
        self.assertEqual(len(vocab), 75)
        self.assertEqual(vocab["insemination"], "service")
        self.assertEqual(vocab["change group"], "pen_move")
        self.assertEqual(vocab["pd (+)"], "pregnancy_check")
        self.assertNotIn("ketone", vocab)


if __name__ == "__main__":
    unittest.main(verbosity=2)
