"""Read the same simulated histories as the demo, through a fixed cutoff."""

import json
import unittest
from datetime import date
from pathlib import Path

from cow_status import cow_status
from export_check import load_vocabulary, read_csv

FOLDER = Path(__file__).resolve().parent / "conformance"


class TestStatusConformance(unittest.TestCase):
    def test_status(self):
        corpus = json.loads((FOLDER / "status.json").read_text())
        cow = corpus["cow"]
        vocab = load_vocabulary()
        as_of = date.fromisoformat(corpus["as_of"])
        for case in corpus["cases"]:
            with self.subTest(case=case["name"]):
                if "fixture" in case:
                    folder = FOLDER / case["fixture"]
                    cows = read_csv(folder / "cows.csv")
                    events = read_csv(folder / "events.csv")
                    items = read_csv(folder / "items.csv")
                else:
                    cows, items = [cow], None
                    events = [dict(cow, date=row[0], event_type=row[1],
                                   detail=row[2] if len(row) > 2 else "")
                              for row in case["events"]]
                status = cow_status(cows, events, vocab, cow["barn_number"],
                                    cow["birth_date"], as_of, items)
                self.assertEqual({
                    "state": status["state"],
                    "services": status["services_since_calving"],
                    "last_service": status["last_service"] and status["last_service"].isoformat(),
                    "last_check": status["last_check"] and status["last_check"].isoformat(),
                    "days_since_calving": status["days_since_calving"],
                    "repeat": status["repeat_breeder"],
                    "hoof": status["hoof_flag"],
                }, case["expected"])


if __name__ == "__main__":
    unittest.main()
