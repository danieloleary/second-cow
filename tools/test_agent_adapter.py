"""Check the answers an agent gets from the three export files.

    python3 tools/test_agent_adapter.py
"""

import json
import subprocess
import sys
import tempfile
import unittest
from datetime import date
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

import agent_adapter as adapter


def files(folder):
    return tuple(folder / name for name in ("cows.csv", "events.csv", "items.csv"))


GOOD = files(HERE / "fixtures" / "herd_ok")
BAD = files(HERE / "fixtures" / "herd_bad")
HERD = files(HERE.parent / "examples" / "simulated-farm")
TODAY = date(2026, 12, 28)


class TestAdapter(unittest.TestCase):
    def cli(self, *args, code=0):
        result = subprocess.run([sys.executable, HERE / "agent_adapter.py", *args],
                                capture_output=True, text=True)
        self.assertEqual(result.returncode, code, result.stdout + result.stderr)
        self.assertEqual(result.stderr, "")
        return json.loads(result.stdout)

    def answer(self, report, *args):
        self.assertEqual(json.loads(json.dumps(report)), report)
        self.assertEqual(self.cli(*args), report)

    def test_clean(self):
        report = adapter.check(*GOOD)
        self.assertTrue(report["clean"])
        self.assertEqual(report["findings"], [])
        self.assertEqual(report["counts"]["findings"], 0)

    def test_findings(self):
        report = adapter.check(*BAD)
        self.answer(report, "check", *BAD)
        self.assertFalse(report["clean"])
        findings = report["findings"]
        # The bad export has two Fern rows, a service after Holly's exit,
        # Gertie's unchecked breeding and the missing KETONE code.
        self.assertEqual(report["counts"]["findings"], 4)
        self.assertEqual([row["kind"] for row in findings], [
            "Duplicate animal key", "Event after exit",
            "Served and never checked", "Code missing from the item list",
        ])
        self.assertEqual(findings[0]["count"], 2)
        self.assertEqual(findings[1]["kind"], "Event after exit")
        self.assertEqual(findings[1]["cow"], "Cow 318 (Holly, born 2019-05-21)")
        self.assertIsNone(findings[-1]["cow"])

    def test_status(self):
        report = adapter.cow_status(*HERD, "1003", "2018-12-01", TODAY)
        self.answer(report, "status", *HERD, str(TODAY), "--cow", "1003", "2018-12-01")
        example = (HERE.parent / "examples" / "agent-adapter-example.md").read_text()
        self.assertEqual(report, json.loads(example.split("```json")[1].split("```")[0]))
        self.assertEqual(report["state"], "checked_open")
        self.assertEqual(report["last_check"], "2026-11-24")

    def test_jobs(self):
        report = adapter.worklist(*HERD, TODAY)
        self.answer(report, "worklist", *HERD, str(TODAY))
        self.assertEqual(report["pregnancy_checks"][0],
                         dict(name="Bonnie Joy", barn_number="1238",
                              birth_date="2024-01-27", due_date="2026-11-30"))
        self.assertEqual(report["hoof_rechecks"][0]["name"], "Maisie Cake")
        self.assertEqual(report["dry_offs"], [])

    def test_dry_off_order(self):
        jobs = adapter.worklist(*GOOD, "2027-06-01")["dry_offs"]
        self.assertEqual([job["name"] for job in jobs], ["Berta", "Anna"])
        self.assertEqual(jobs[0]["due_date"], "2027-04-27")

    def test_missing_file(self):
        paths = (HERE / "missing.csv", *GOOD[1:])
        report = adapter.check(*paths)
        self.assertIn("error", report)
        self.assertEqual(self.cli("check", *paths, code=2), report)

    def test_bad_csv(self):
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "items.csv"
            for body in ('code,name\n1,"open', "code,name\n1,extra,field", "wrong\n"):
                path.write_text(body)
                report = adapter.worklist(*GOOD[:2], path, TODAY)
                self.assertIn("error", report)
                self.assertEqual(self.cli("worklist", *GOOD[:2], path, str(TODAY),
                                          code=2), report)

    def test_bad_date(self):
        self.assertIn("error", self.cli("status", *GOOD, "yesterday", "--cow",
                                        "101", "2021-03-04", code=2))


if __name__ == "__main__":
    unittest.main(verbosity=2)
