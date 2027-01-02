# Check the checker

Each folder holds three CSV files from a small herd.
Run all the cases from the repository root.

```sh
python3 tools/conformance/run_conformance.py
```

Each herd's `expected.md` is the contract. It says what the checker
should report and which exit code it should give. The runner prints
the actual exit code and the checker's own words for each herd.
Give each expected finding its own bullet and put the words to
look for in backticks.

- **AGREES** means the exit code, finding count and words marked
  with backticks match.
- **KNOWN GAP** means the file has a “Known gap” section. Read it to
  see where today's answer goes wrong.
- **MISMATCH** means a case without a listed gap failed, or the
  checker couldn't run. The runner exits 1 if that happens.

To close a known gap, fix the checker, remove the gap section and
run the cases again. Send the fix in a pull request.

## Cow status

[status.json](status.json) is the shared simulated corpus. Run
`python3 tools/test_status_conformance.py` and `node demo/brain.test.js`.
The default cow and cutoff apply to every case. A fixture names a
folder here. Inline events give date, event spelling and optional
detail for the default cow. Resolve identity before reading the dates.

Compare state, service count, last service, last check, days since
calving, repeat breeder and hoof flag. Dates are ISO calendar dates.
A held record has null dates and counts and both flags false. The
original rows stay available for review.
