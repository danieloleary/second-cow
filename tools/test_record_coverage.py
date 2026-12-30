"""Synthetic cross-pipeline regressions. No farm records are used."""
import csv
import subprocess
import sys
import tempfile
import unittest
from datetime import date
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from cow_status import cow_status, herd_summary
from export_check import check, load_vocabulary, parse_date, read_csv
from import_dc305 import import_reports
from worklist import worklist

VOCAB = load_vocabulary()
AS_OF = date(2026, 12, 28)


class TestCoverage(unittest.TestCase):
    def setUp(self):
        self.cows = [dict(barn_number="1001", birth_date="2022-01-02", name="Daisy")]
        self.events = [self.event("2026-01-01", "BRED")]

    def event(self, day, kind, detail="", **kwargs):
        return dict(dict(barn_number="1001", birth_date="2022-01-02",
                         date=day, event_type=kind, detail=detail), **kwargs)

    def assert_held(self):
        status = cow_status(self.cows, self.events, VOCAB, "1001", "2022-01-02", AS_OF)
        self.assertEqual(status["state"], "review_required", status)
        self.assertIsNone(status["last_service"])
        self.assertFalse(status["repeat_breeder"])
        counts = herd_summary(self.cows, self.events, VOCAB, AS_OF)
        self.assertEqual(counts["review_required"], 1)
        self.assertEqual(counts["waiting_on_check"], 0)
        sheet = worklist(self.cows, self.events, VOCAB, AS_OF)
        self.assertIn("## Review required", sheet)
        self.assertIn("Pregnancy checks (0)", sheet)
        self.assertIn("Dry-offs (0)", sheet)
        self.assertNotIn("Daisy, born 2022-01-02) due", sheet)
        self.assertEqual(sheet, worklist(self.cows, list(reversed(self.events)), VOCAB, AS_OF))

    def test_known_pregnancy_loss_never_dry_off(self):
        for code in ("ABORT", "pregnancy_loss"):
            self.events = [self.event("2026-01-01", "BRED"),
                           self.event("2026-02-15", "PREG", "pregnant"),
                           self.event("2026-03-01", code)]
            self.assert_held()

    def test_service_after_positive_check(self):
        self.events += [self.event("2026-02-15", "PREG", "pregnant"),
                        self.event("2026-03-01", "BRED")]
        self.assert_held()
        self.events.append(self.event("2026-04-15", "PREG", "not pregnant"))
        self.assertEqual(cow_status(self.cows, self.events, VOCAB, "1001", "2022-01-02", AS_OF)["state"],
                         "checked_open")

    def test_do_not_breed_and_blank_results_hold(self):
        self.events.append(self.event("2026-02-15", "PREG", ""))
        self.assert_held()
        self.events[-1] = self.event("2026-02-15", "DNB")
        self.assert_held()

    def test_unknowns_visible_even_without_item_definition(self):
        self.events.append(self.event("2026-02-15", "CHECK"))
        self.assert_held()
        findings = check(self.cows, self.events, [{"code":"BRED"}], VOCAB)
        self.assertNotIn("Served and never checked", " ".join(findings))
        self.assertIn("Code missing", " ".join(findings))

    def test_future_unknown_does_not_change_past(self):
        self.events.append(self.event("2027-02-15", "CHECK"))
        counts = herd_summary(self.cows, self.events, VOCAB, AS_OF)
        self.assertEqual(counts["waiting_on_check"], 1)
        self.assertEqual(counts["review_required"], 0)

    def test_duplicate_birth_and_same_day_service_hold(self):
        self.cows.append(dict(self.cows[0], birth_date="01/02/22", name="Rose"))
        self.assert_held()
        self.cows.pop()
        self.events.append(self.events[0])
        self.assert_held()

    def test_dairycomp_century_rule(self):
        for source, expected in [("1/2/49", "2049-01-02"), ("1/2/50", "1950-01-02"),
                                 ("3/4/55", "1955-03-04"), ("12/31/68", "1968-12-31"),
                                 ("2/29/00", "2000-02-29"), ("1/2/2055", "2055-01-02")]:
            self.assertEqual(parse_date(source).isoformat(), expected)
        self.assertIsNone(parse_date("2/29/55"))

    def test_birth_formats_join_and_junk_date_rejected(self):
        self.events.append(self.event("2026-02-15", "PREG", "not pregnant", birth_date="01/02/22"))
        self.assertEqual(cow_status(self.cows, self.events, VOCAB, "1001", "01/02/22", AS_OF)["state"], "checked_open")
        self.assertEqual(check(self.cows, self.events, [{"code":"BRED"},{"code":"PREG"}], VOCAB), [])
        self.assertIsNone(parse_date("2026-02-15garbage"))

    def test_invalid_identity_rows_not_attributed(self):
        self.cows = [dict(self.cows[0], birth_date=""), dict(self.cows[0], birth_date="", name="Rose")]
        self.events = [self.event("2026-01-01", "BRED", birth_date="")]
        counts = herd_summary(self.cows, self.events, VOCAB, AS_OF)
        self.assertEqual(counts["unresolved_cow_rows"], 2)
        self.assertEqual(counts["waiting_on_check"], 0)
        self.assertIn("Pregnancy checks (0)", worklist(self.cows, self.events, VOCAB, AS_OF))

    def test_global_blank_id_holds_and_unrelated_bad_key_scope(self):
        self.events.append(self.event("2026-02-15", "CHECK", barn_number=""))
        self.assert_held()
        self.events[-1] = self.event("2026-02-15", "CHECK", birth_date="2021-01-02")
        self.assert_held()

    def test_unreadable_date_holds(self):
        self.events.append(self.event("", "PREG", "pregnant"))
        self.assert_held()
        self.assertIn("Missing event dates", " ".join(check(self.cows, self.events,
                      [{"code":"BRED"},{"code":"PREG"}], VOCAB)))

    def test_conflicting_same_day_check_order(self):
        self.events.extend([self.event("2026-02-15", "PREG", "pregnant"),
                            self.event("2026-02-15", "PREG", "not pregnant")])
        self.assert_held()

    def test_same_day_service_and_negative_check_holds(self):
        self.events.append(self.event("2026-01-01", "PREG", "not pregnant"))
        self.assert_held()

    def test_dry_off_negative_check_hold(self):
        self.events.extend([self.event("2026-02-15", "PREG", "not pregnant"),
                            self.event("2026-09-01", "DRY")])
        self.assert_held()

    def test_only_reviewable_cows_generate_jobs(self):
        self.cows.append(dict(self.cows[0], barn_number="1002", name="Rose"))
        self.events.append(self.event("2026-02-15", "CHECK"))
        self.events.append(self.event("2026-02-15", "BRED", barn_number="1002"))
        sheet = worklist(self.cows, self.events, VOCAB, AS_OF)
        self.assertIn("Pregnancy checks (1)", sheet)
        self.assertIn("Rose, born 2022-01-02) due", sheet)
        self.assertNotIn("Daisy, born 2022-01-02) due", sheet)


class TestCompleteImport(unittest.TestCase):
    def test_import_unknown_after_service_and_explicit_result(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp)
            (path/"c.csv").write_text("ID,BDAT,ARDAT,BNAME\n1,01/02/22,,Daisy\n")
            (path/"e.csv").write_text("ID,BDAT,Event,Date,Remark,R\n"
                      "1,01/02/22,BRED,01/01/26,,\n"
                      "1,01/02/22,PREG,02/15/26,routine,pregnant\n"
                      "1,01/02/22,CHECK,03/01/26,unknown,\n")
            (path/"i.csv").write_text("Name,Description\nBRED,Service\nPREG,Check\nCHECK,Unknown\n")
            out = path/"export"
            import_reports(path/"c.csv", path/"e.csv", path/"i.csv", out)
            files = [out/f for f in ("cows.csv","events.csv","items.csv")]
            cows, events, items = [read_csv(f) for f in files]
            self.assertEqual([r["event_type"] for r in events], ["BRED", "PREG", "CHECK"])
            self.assertEqual(events[1]["detail"], "pregnant")
            self.assertEqual(events[1]["source_remark"], "routine")
            self.assertEqual(events[1]["source_r"], "pregnant")
            for script, args in (("export_check.py", []), ("cow_status.py", [str(AS_OF)]), ("worklist.py", [str(AS_OF)])):
                proc = subprocess.run([sys.executable, HERE/script, *files, *args], capture_output=True,text=True)
                self.assertEqual(proc.returncode, 1, proc.stdout + proc.stderr)
                self.assertIn("unmapped", proc.stdout)
                self.assertNotIn("Served and never checked", proc.stdout)
            (out/"unmapped.csv").write_text("ID,reason\n1,Unknown event word\n")
            proc = subprocess.run([sys.executable, HERE/"worklist.py", *files,str(AS_OF)],capture_output=True,text=True)
            self.assertEqual(proc.returncode,1)
            self.assertIn("Reimport the original reports",proc.stdout)


if __name__ == "__main__":
    unittest.main()
