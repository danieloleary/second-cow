# Roadmap

Open an issue or claim a piece by pull request. Include evidence
with corrections.

## From DairyComp 305 to the morning list

In [tools/](tools/), the importer reads three DairyComp 305 reports.
Your agent can use the worklist to print pregnancy checks, hoof
rechecks and dry-offs due by the day you choose.

## Check the reports against the herd

The [herd record](examples/simulated-farm/) includes all three
export files. Use them to check the counts in the morning brief
and snapshot.

## Test how the checker reads different exports

Each [test herd](tools/conformance/) comes with the findings you
should get. Run all the cases to see where the checker falls short.

## Contribute your herd's data

If you can [share your herd's whole record](docs/contribute-data.md),
run the [cleaner](tools/sanitize_export.py) at home first.
We pool the cleaned records and make the combined data public.

## Evidence rules

We'll list what qualifies a cow as checked open, waiting on a check
or a repeat breeder, and what rules each out. Use those rules to
check any tool, including ours.

## Difficult cows

We'll give each cow a name, a short history and a guide
to reading her record. Cases will cover a breeding after a negative
pregnancy check, a reused barn number, twins, a backdated exit and
conflicting pregnancy records. Make up a cow and send us a case
our dictionary can't handle.

## Vendor translation tables

We'll map terms from each version of DairyComp 305, PCDART and
BoviSync to the shared vocabulary. We'll mark each match as exact,
partial or unknown. Vendors and experienced users can correct a
single cell by pull request.

## Bring your own agent

Your agent can [read one cow's record](examples/agent-adapter-example.md),
check the three files or get the morning worklist. The
[adapter](tools/agent_adapter.py) gives each answer as JSON.
