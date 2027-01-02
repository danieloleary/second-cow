# The Export Checker

Farmers: [use the skill in your existing AI](../docs/use-second-cow-with-ai.md). The following tools are optional developer verification.

The checker compares your three export files on your computer.
It reports where they disagree. It leaves the files alone and
sends nothing anywhere.

## What you need

- Python 3 (developer tooling, not required by the skill).
- Your three export files, as CSV: the cow file, the event file,
  and the item list. The columns it expects are listed at the top
  of `export_check.py`. If your system's headers differ, rename the
  columns in a copy of the export, never in the original.

## Run it

```
python3 export_check.py cows.csv events.csv items.csv
```

## What it looks for

1. **Duplicate animal keys.** The same barn number with the same
   birth date twice in the cow file. Barn numbers get reused, so
   this is either one cow entered twice or two cows the record
   cannot tell apart.
2. **Events after a cow left.** A service, a treatment, anything,
   dated after her exit. Either the exit date is wrong or the event
   belongs to the next cow wearing that number.
3. **Served and never checked.** A cow whose last service has no
   pregnancy check after it. Her record can't tell you yet whether
   she's open or pregnant. A check on the day she was served gets
   its own note. She still needs a later check.
4. **Codes the item list never defines.** An event code your system
   uses that its own dictionary does not explain. Readers may
   interpret it differently.
5. **Missing birth dates.** Fill in each cow's birth date. A barn
   number alone cannot tie an event to a cow.
6. **Unreadable dates.** Check birth dates, exit dates and event
   dates. Prefer YYYY-MM-DD or use MM/DD/YYYY. Two-digit slash dates use the DairyComp 50-year pivot (00–49 = 2000–2049; 50–99 = 1950–1999); resolve different source conventions before importing
   like 04/10/2026 or 4/10/26.
7. **Unmapped spellings.** Your item list defines the word, but
   the shared vocabulary does not. Review those events by hand.
8. **Event rows with no matching cow.** Check the barn number and
   birth date against the cow file.
9. **Duplicate services.** Two or more service rows for one cow on
   the same day may count one breeding twice.

Event words are read through the shared vocabulary in
[`../ontology/event-types.json`](../ontology/event-types.json), so
"service", "Insemination", and "bred" all count as the same event.
A word the vocabulary does not know is never forced into a meaning.

## Try the test herds first

Two small herds are in `fixtures/`. One reconciles. The other
has four planted errors.

```
python3 export_check.py fixtures/herd_ok/cows.csv fixtures/herd_ok/events.csv fixtures/herd_ok/items.csv
python3 export_check.py fixtures/herd_bad/cows.csv fixtures/herd_bad/events.csv fixtures/herd_bad/items.csv
python3 test_export_check.py
```

In a script or nightly job, look for exit code 0 when the files
reconcile and 1 when the checker finds something to review.

## Known gap

The vocabulary reads "preg_check" and "PD (+)" as pregnancy checks,
and since 0.4 it knows "Preg Check" with a space too. It still does
not know "Preg Test". If your item list defines a spelling the
vocabulary does not know, the checker reports it as unmapped. If it
could be a check after her last service, the checker holds back the
"Served and never checked" warning.
If your system uses a spelling the vocabulary does not know, propose
it in a pull request.

## Clean a private copy (not for public sharing)

```
python3 sanitize_export.py cows.csv events.csv items.csv sanitized/
```

The cleaner takes off farm, owner, address, contact and account
columns it knows. It replaces cow names with barn numbers and adds
the birth date when a number was used twice. Item names stay so you
can still read the codes.

Barn numbers and birth dates tie the files together. The dates,
events and production figures stay as recorded. The receipt shows
the rows written, columns dropped and names replaced for each file.
It tells you if state or region stayed in. Add `--drop state,region`
to leave them out, or list other columns you want to keep back.
Read through any notes yourself. A name can turn up there, too.
Do not publish the cleaned files. The cleaner is not anonymization;
see [contribution boundaries](../docs/contribute-data.md).

## Check one cow or count the morning lists

Who checked open? Who still needs a check? Run this for the herd,
using the date you want to look back to.

```
python3 cow_status.py cows.csv events.csv items.csv 2026-12-28
```

For one cow, add `--cow BARN_NUMBER BIRTH_DATE`. Your own agent can
import `cow_status` and `herd_summary` from `cow_status.py`.
See the [herd record example](../examples/cow-status-example.md).

## Import DairyComp 305 reports

Save the SHOW cow report, events list and item list as CSV.
Give the three files in that order and choose a new folder.

```
python3 import_dc305.py DC_COWS DC_EVENTS DC_ITEMS export/
```

Run the checker on the three files in `export/`. All non-summary cow
and event rows remain in the normalized files, including unresolved
IDs, dates and event words. `unmapped.csv` carries original event rows
needing review, with source-row references. It is not a fourth event
stream. Reimport older exports that moved unknown events out of
`events.csv`; keep the original reports and audit file private.

The status report and worklist return a nonzero exit if records need
review. A missing ID can hold the whole list. Unknown or contradictory
events hold affected cows out of jobs; valid unaffected cows remain
eligible. The review section is separate from action lists. Do not
infer that an empty list means no work unless the coverage is clear.
See the [local runbook](../docs/import-export-runbook.md).

## Print the morning worklist

```
python3 worklist.py cows.csv events.csv items.csv 2026-12-28
```

The [crew sheet](../examples/worklist-example.md) lists pregnancy
checks, hoof rechecks and dry-offs due by that morning.

## Read the answers as JSON

Give your agent the same three files. For Lily Plum (cow 1003),
include her birth date so the number picks out the right cow.

```
python3 agent_adapter.py check cows.csv events.csv items.csv
python3 agent_adapter.py status cows.csv events.csv items.csv 2026-12-28 --cow 1003 2018-12-01
python3 agent_adapter.py worklist cows.csv events.csv items.csv 2026-12-28
```

In Python, import `check`, `cow_status` and `worklist` from
`agent_adapter`. Pass the three paths first. For the worklist,
add the date. For [one cow](../examples/agent-adapter-example.md),
add her barn number, birth date and the morning you want, in that order.

Each call returns a dictionary. Read `clean`, `counts` and `findings`
for the checker. Each finding keeps the checker's words and count.
The worklist groups cows by job with the due date for each cow.
If a file cannot be read, the answer has an `error` field and the
command exits with code 2.

## Check all the examples

```
python3 certify.py
```

This checks the export cases, both DairyComp imports and the saved
crew sheet. Each case gets one line. To run all unit tests from the
repository root:

```sh
python3 -m unittest discover -s tools -p 'test_*.py'
python3 tools/certify.py
```

The `days_since_calving` field is calendar days from the last calving,
not a claim about days open. Overdue means more than 45 days; day 45
is due but not overdue. The worklist intervals are illustrative
defaults, not farm-specific advice.

## Compare two exports or read one cow's history

Use `herd_history.py` on local, documented batches. See
[the portable history guide](../docs/portable-history.md) for exact
commands, scope declarations, source references and JSON contract.
This compares observed rows, not inferred edits or deletions.

## Full public checks

Run the commands in [.github/workflows/ci.yml](../.github/workflows/ci.yml)
from the repository root. The Python coverage check uses coverage.py
7.13.0 and includes tool subprocesses. Node 22 runs the demo coverage
check. Each of the nine largest Python readers has its own floor in
`tools/check_coverage.py`. The demo brain has a 90% line floor.
Run `python3 challenge/stress.py --batches 50` for the largest
supported synthetic stress run.
