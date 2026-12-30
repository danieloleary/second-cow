# Roadmap

Open an issue or claim a piece by pull request. Include evidence
with corrections.

This public roadmap improves useful, independently usable tools for farmers and their existing AI assistants. Keep basic record reading, interoperability, explicit calculations and review aids free. Maintained herd intelligence, private research and service operation are separate from this repository.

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

## Before private data intake

The [public contribution path](docs/contribute-data.md) is synthetic
only. Agree private pilot custody, consent, permitted uses and the
separate research/pooling policy before opening any real data channel.
A column cleaner is not a de-identification guarantee.

## Coverage and lifecycle gates

The local importer retains unknown and unresolved records. The status
report and crew sheet use a shared review gate for ambiguous identities,
unknown events and conflicting reproductive evidence. See
[changes](CHANGELOG.md) and the [runbook](docs/import-export-runbook.md).
Next: verify vendor-specific mappings from primary documentation and
consented records; calibrate farm protocol settings; test delayed
and corrected exports, and compare held records and eligible jobs
against a human-reviewed expected list. No real farm validation is
claimed by this synthetic suite.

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

The candidate includes [portable herd history](docs/portable-history.md):
read-only, local comparison of documented exports and exact cow history.
Next: verify scope authorization and stable event identifiers for each
source; implement an MCP adapter that exposes the same versioned JSON
under explicit read-only local batch permissions. No hosted MCP service
or writeback is claimed.

The farmer path is [the portable skill](docs/use-second-cow-with-ai.md), not a new dashboard, terminal or server. Attach the reports already available in the assistant the farmer uses. First-value jobs: a missing-record review, a cow history, a daily list and a comparison against the previous export. Test on the same invented workbook in multiple assistants, including incomplete inputs and source-citation accuracy. Verify fit against farmers' real workflows before adding specialized interfaces.

For engineers, the [portable herd history](docs/portable-history.md) and optional deterministic checker remain independent verification tools. No MCP server required; add an adapter only if a real integration needs it.

## Farm data dictionary

[Practical definitions](ontology/farm-data-dictionary.md) and [semantic layer](ontology/semantic-layer.md) are the first farmer-facing measurement dictionary. Next: verify source-specific vendor profiles with versioned definitions and real authorized examples, add coverage for more metrics, and test unit/method/grain/time comparability. Do not change runtime ontology mappings until independently verified.

## Institutional standards

Use the [standards crosswalk](ontology/standards-crosswalk.md) before
building adapters. Next: preserve official identifier schemes and
assignment evidence, establishment/movement facts, event timestamp
precision, recording methods, units and versioned code lists. Test
synthetic ADE serialization against the pinned schemas. The current
reference checks do not establish regulatory compliance or clinical
validation; USDA NASS remains an aggregate comparator.
