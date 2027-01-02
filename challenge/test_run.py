import copy
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

import run

class ChallengeTest(unittest.TestCase):
    def setUp(self):
        self.data = run.manifest()
        self.gold = run.evaluator(self.data)

    def test_reference_and_blank(self):
        reference = run.score(self.data, self.gold, self.gold)
        self.assertEqual(reference["counts"]["overall"]["grounded_correct"], len(self.data["tasks"]))
        r = run.score(self.data, self.gold, {"version": "1.0", "answers": {}})
        self.assertEqual(r["abstentions"], len(self.data["tasks"]))
        self.assertEqual(r["counts"]["overall"]["grounded_correct"], 0)

    def test_correct_answer_with_fake_ref(self):
        s = copy.deepcopy(self.gold)
        s["answers"]["Q01"]["evidence"].append("fake:100")
        row = run.score(self.data, self.gold, s)["tasks"][0]
        self.assertTrue(row["answer_correct"])
        self.assertFalse(row["grounded_correct"])

    def test_no_citation_shotgun(self):
        s = copy.deepcopy(self.gold)
        s["answers"]["Q01"]["evidence"] += [f"challenge/fixtures/movement.csv:{i}" for i in range(2, 6)]
        self.assertFalse(run.score(self.data, self.gold, s)["tasks"][0]["grounded_correct"])

    def test_correct_ref_wrong_answer(self):
        s = copy.deepcopy(self.gold)
        s["answers"]["Q01"]["answer"] = "checked_open"
        row = run.score(self.data, self.gold, s)["tasks"][0]
        self.assertTrue(row["evidence_complete"])
        self.assertFalse(row["grounded_correct"])

    def test_cli_actual_json(self):
        r = subprocess.run([sys.executable, str(run.HERE / "run.py"), "self-test"], capture_output=True, text=True, check=True)
        reference = json.loads(r.stdout)["reference_self_check"]
        self.assertEqual(reference["grounded_correct"], len(self.data["tasks"]))
        self.assertEqual(reference["evidence_complete"], len(self.data["tasks"]))
        with tempfile.TemporaryDirectory() as directory:
            file = Path(directory) / "answer.json"
            file.write_text('{"version":"1.0","version":"1.0","answers":{}}')
            p = subprocess.run([sys.executable, str(run.HERE / "run.py"), "score", str(file)], capture_output=True)
            self.assertEqual(p.returncode, 2)

    def test_prompt_does_not_read_gold(self):
        p = subprocess.run([sys.executable, str(run.HERE / "run.py"), "prompt"], capture_output=True, text=True, check=True)
        self.assertNotIn("REFERENCE: challenge/gold", p.stdout)
        self.assertIn("REFERENCE: challenge/fixtures/movement.csv", p.stdout)

if __name__ == "__main__":
    unittest.main()
