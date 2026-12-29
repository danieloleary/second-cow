# The Export Checker

The checker compares your three export files on your computer.
It reports where they disagree. It leaves the files alone and
sends nothing anywhere.

## What you need

- Python 3, which most computers already have.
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
   she's open or pregnant. A missed check can mean extra open days.
4. **Codes the item list never defines.** An event code your system
   uses that its own dictionary does not explain. Readers may
   interpret it differently.

Event words are read through the shared vocabulary in
[`../ontology/event-types.json`](../ontology/event-types.json), so
"service", "Insemination", and "bred" all count as the same event.
A word the vocabulary does not know is never forced into a meaning.

## Try the test herds first

Two small herds are in `fixtures/`. One reconciles. The other
has a planted error of each kind above.

```
python3 export_check.py fixtures/herd_ok/cows.csv fixtures/herd_ok/events.csv fixtures/herd_ok/items.csv
python3 export_check.py fixtures/herd_bad/cows.csv fixtures/herd_bad/events.csv fixtures/herd_bad/items.csv
python3 test_export_check.py
```

In a script or nightly job, look for exit code 0 when the files
reconcile and 1 when the checker finds something to review.

## Known gap

The vocabulary reads "preg_check" and "PD (+)" as pregnancy checks.
It does not yet read "Preg Check" with a space, a spelling real
systems write. Our fixtures exposed the gap. We need evidence to add a
spelling. If your system uses it, propose the one-line addition
in a pull request.

## Clean a copy before you share it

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

## Check one cow or count the morning lists

Who checked open? Who still needs a check? Run this for the herd,
using the date you want to look back to.

```
python3 cow_status.py cows.csv events.csv items.csv 2026-12-28
```

For one cow, add `--cow BARN_NUMBER BIRTH_DATE`. Your own agent can
import `cow_status` and `herd_summary` from `cow_status.py`.
See the [herd record example](../examples/cow-status-example.md).
