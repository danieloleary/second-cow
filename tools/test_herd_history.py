"""Offline synthetic comparisons; no real herd data."""
import contextlib
import io
import json
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

HERE=Path(__file__).resolve().parent
sys.path.insert(0,str(HERE))
from export_check import load_vocabulary
from herd_history import compare, history, iso_day, main

AS_OF=iso_day("2026-06-30")
VOCAB=load_vocabulary()


class TestHistory(unittest.TestCase):
    def setUp(self):
        temp=tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.before=Path(temp.name)/"before"
        self.after=Path(temp.name)/"after"
        shutil.copytree(HERE/"fixtures/history_before",self.before)
        shutil.copytree(HERE/"fixtures/history_after",self.after)

    def compare(self):
        return compare(self.before,self.after,AS_OF,VOCAB)

    def append(self,which,file,line):
        with (which/file).open("a") as handle:
            handle.write(line+"\n")

    def test_scope_and_observed_differences(self):
        report=self.compare()
        self.assertEqual(report["schema_version"],"1.0")
        f=report["findings"]
        self.assertEqual(len(f["ambiguous"]),1)
        self.assertEqual(f["ambiguous"][0]["reason"],"unpaired_same_day_events_no_persistent_id")
        self.assertEqual(f["ambiguous"][0]["animal"]["original_id"],"007")
        self.assertEqual(f["removed"][0]["meaning"],"only_observed_in_before")
        self.assertEqual(f["removed"][0]["date"],"2026-03-01")
        self.assertEqual(f["changed"][0]["fields"],["exit_date","status"])
        self.assertTrue(report["coverage"]["after"]["roster_is_snapshot_not_as_of_history"])
        self.assertEqual(report["coverage"]["after"]["counts"]["event_rows_after_cutoff"],1)
        self.assertTrue(report["review_required"])
        self.assertEqual(report,self.compare())

    def test_scope_mismatch_refused(self):
        for field in ("herd_scope","source_scope","roster_scope"):
            path=self.after/"scope.json"
            scope=json.loads(path.read_text());original=scope[field];scope[field]="different"
            path.write_text(json.dumps(scope))
            with self.assertRaisesRegex(ValueError,field): self.compare()
            scope[field]=original;path.write_text(json.dumps(scope))

    def test_duplicate_unknown_and_bad_identity(self):
        self.append(self.after,"events.csv","007,2022-01-02,2026-01-10,BRED,")
        self.append(self.after,"events.csv","007,2022-01-02,2026-06-01,CHECK,unknown")
        self.append(self.after,"events.csv","007,,2026-06-02,PREG,pregnant")
        self.append(self.after,"cows.csv","007,01/02/22,Other,in_herd,")
        f=self.compare()["findings"]
        self.assertTrue(any(r["kind"]=="cow" for r in f["ambiguous"]))
        self.assertTrue(any(r["kind"]=="event" for r in f["duplicate"]))
        self.assertEqual(f["unknown"][0]["record"]["row"]["event_type"],"CHECK")
        self.assertTrue(any(r["reason"]=="missing_or_unreadable_identity_or_date" for r in f["unresolved"]))

    def test_history_preserves_rows_and_cutoff(self):
        h=history(self.after,AS_OF,"9","02/01/21",VOCAB)
        self.assertEqual(h["animal"]["birth_date"],"2021-02-01")
        self.assertEqual(len(h["event_rows"]),1)
        self.assertEqual(h["event_rows"][0]["row"]["event_type"],"HEAT")
        self.assertEqual(h["event_rows"][0]["source"]["record"],5)
        self.assertTrue(h["coverage"]["roster_is_snapshot_not_as_of_history"])
        self.assertEqual(h["cow_snapshot_rows"][0]["row"]["exit_date"],"2026-07-15")
        self.assertTrue(history(self.after,AS_OF,"0009","2021-02-01",VOCAB)["review_required"])

    def test_nonoverlap_no_removed_events(self):
        p=self.after/"scope.json"
        scope=json.loads(p.read_text());scope["event_start"]="2026-07-01";p.write_text(json.dumps(scope))
        report=self.compare()
        self.assertIsNone(report["coverage"]["shared_event_window"])
        self.assertTrue(report["review_required"])
        self.assertFalse(any(f["kind"]=="event" for f in report["findings"]["removed"]))

    def test_row_reorder_and_source_row_change_not_differences(self):
        p=self.after/"events.csv"
        rows=(self.before/"events.csv").read_text().splitlines()
        p.write_text("\n".join([rows[0]+",source_row"]+[row+f",{i+3}" for i,row in enumerate(reversed(rows[1:]))])+"\n")
        f=self.compare()["findings"]
        self.assertFalse(any(row["kind"]=="event" for group in ("added","removed","changed","ambiguous") for row in f[group]))

    def test_invalid_csv_and_scope_are_json_errors(self):
        path=self.after/"events.csv"
        path.write_text("barn_number,birth_date,date,event_type,detail\n1,2022-01-01,2026-01-01,BRED\n")
        capture=io.StringIO()
        with contextlib.redirect_stdout(capture):
            code=main(["compare",str(self.before),str(self.after),"--as-of","2026-06-30"])
        self.assertEqual(code,2)
        self.assertTrue(json.loads(capture.getvalue())["review_required"])

    def test_source_files_unchanged(self):
        paths=[p for root in (self.before,self.after) for p in root.iterdir()]
        initial={p:p.read_bytes() for p in paths}
        self.compare()
        self.assertEqual(initial,{p:p.read_bytes() for p in paths})

    def test_cli_emits_json_on_error(self):
        p=self.after/"scope.json";p.unlink()
        capture=io.StringIO()
        with contextlib.redirect_stdout(capture):
            code=main(["compare",str(self.before),str(self.after),"--as-of","2026-06-30"])
        self.assertEqual(code,2)
        self.assertTrue(json.loads(capture.getvalue())["review_required"])

    def test_exact_copy_no_findings(self):
        report=compare(self.before,self.before,AS_OF,VOCAB)
        self.assertFalse(report["review_required"])
        self.assertFalse(any(report["findings"].values()))

if __name__=="__main__":
    unittest.main()
