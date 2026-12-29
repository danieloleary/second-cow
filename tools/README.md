# The Export Checker

Run it on your own export tonight, on your own computer. It reads
the three files your herd system already makes and tells you, in
plain words, where they do not agree with each other. It changes
nothing and sends nothing anywhere.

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
   pregnancy check after it. Until a check says otherwise, nobody
   knows if she is open or pregnant, and that limbo is where open
   cows get expensive quietly.
4. **Codes the item list never defines.** An event code your system
   uses that its own dictionary does not explain. Every reader
   guesses, and the guesses differ.

Event words are read through the shared vocabulary in
[`../ontology/event-types.json`](../ontology/event-types.json), so
"service", "Insemination", and "bred" all count as the same event.
A word the vocabulary does not know is never forced into a meaning.

## Try it on the samples first

Two tiny invented herds live in `fixtures/`. One reconciles. One
carries a planted error of each kind above.

```
python3 export_check.py fixtures/herd_ok/cows.csv fixtures/herd_ok/events.csv fixtures/herd_ok/items.csv
python3 export_check.py fixtures/herd_bad/cows.csv fixtures/herd_bad/events.csv fixtures/herd_bad/items.csv
python3 test_export_check.py
```

Exit code is 0 when the files reconcile and 1 when there is
something worth a look, so the checker can sit inside a script or a
nightly job if you want it to.

## A known gap, stated plainly

The vocabulary reads "preg_check" and "PD (+)" as pregnancy checks.
It does not yet read "Preg Check" with a space, a spelling real
systems write. We found that with this checker's own fixtures. It
is named here rather than patched quietly, because the vocabulary
only grows by evidence. If your system writes it that way, that is
a one-line addition, and a good first pull request.
