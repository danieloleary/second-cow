"""Check the certification command and its response to a changed crew sheet.

    python3 tools/test_certify.py
"""

import contextlib
import io
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

import certify


class TestCertification(unittest.TestCase):
    def test_all_cases(self):
        result = subprocess.run([sys.executable, HERE / "certify.py"],
                                capture_output=True, text=True)
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        cases = sorted(p.name for p in (HERE / "conformance").glob("[0-9]*") if p.is_dir())
        lines = result.stdout.splitlines()
        self.assertEqual([line.split()[0] for line in lines],
                         cases + ["dc305_ok", "dc305_unmapped", "worklist"])
        self.assertTrue(all(line.endswith(("AGREES", "KNOWN GAP")) for line in lines))

    def test_changed_sheet_fails(self):
        with tempfile.TemporaryDirectory() as temp:
            folder = Path(temp)
            shutil.copytree(certify.EXAMPLES / "simulated-farm", folder / "simulated-farm")
            (folder / "worklist-example.md").write_text("Crew sheet\n\nNone due.\n")
            output = io.StringIO()
            with patch.object(certify, "EXAMPLES", folder), contextlib.redirect_stdout(output):
                self.assertEqual(certify.main(), 1)
            self.assertIn("worklist  MISMATCH", output.getvalue())


if __name__ == "__main__":
    unittest.main(verbosity=2)
