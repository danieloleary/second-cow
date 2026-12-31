# Second Cow

A cow can be code. A sales rep works forty accounts. A farmer works four hundred cows, each one a deal moving or quietly dying, and her record is scattered across systems that do not talk to each other, in words no two of them share. Dairy is one of the backbone businesses of the world, and the overlap between dairy science and AI is tiny. Second Cow bridges it: a shared, open layer for herd data, and agents that read it.

Use the AI you already have to understand the herd records you already export. Get a short, source-backed answer, not another dashboard.

1. [Download the instructions](downloads/second-cow-for-any-agent.md) for your AI chat, or the [Claude Skill ZIP](downloads/second-cow-skill.zip).
2. Attach your authorized report or [example workbook](downloads/second-cow-example-herd.xlsx).
3. Ask: “Use Second Cow. What needs my attention today? Show the source rows and separate uncertain records.”

No need to install Python or a separate app. See the [setup guide](docs/use-second-cow-with-ai.md) for platform and data handling details.

## One record per cow

Her milk weights are in the parlor software. Her breedings are in
the herd software. The vet has the pregnancy check in a notebook.
You saw her this morning. How much of that can you see in one place?

Keep the software you trust. Second Cow's agents read the files it
already exports, join the records by cow and hand you a short
morning list. Which cows are actually open? Who's due for a check?
What would it cost to wait another month to breed her?

In 2025 the US averaged 9.50 million milk cows and counted 23,609
licensed dairy herds ([USDA Milk Production, February 20, 2026](https://esmis.nal.usda.gov/sites/default/release-files/795784/mkpr0226.pdf)).

A farmer's record is the farmer's. It never appears here, in any form.

## What lives here

Our free tools are for workflows a farmer can do with their own records and AI. Use them without a Second Cow subscription. Separately, a paid service is in the works for the rest of the farm business: feed costs, contracts, paperwork, and follow-ups. The free tools do not require it.

The dictionary is public. The software that models the herd stays private.

- [Farm data dictionary](ontology/farm-data-dictionary.md) and [interpret your data](ontology/semantic-layer.md) help map your columns and sensor values.
- [ontology/](ontology/) defines cow events and the ways to name a cow.
- [spec/](spec/) lays out the files a farm can export from its herd software.
- [examples/](examples/) shows a morning brief, a snapshot and the
  [complete herd record](examples/simulated-farm/).
- [tools/](tools/) has a DairyComp 305 importer, a checker, a cleaner,
  cow status functions and a morning worklist. All run on your computer.
- [docs/](docs/) explains how we check our numbers.
- [ROADMAP.md](ROADMAP.md) shows what's coming and where you can pitch in.

## Try it on an invented herd

Download the [example herd workbook](downloads/second-cow-example-herd.xlsx) and attach it with the skill. It contains 295 invented animal records, 8,631 dated event rows and 11 item definitions. Not a real farm.

Ask: “Which cows warrant a review today? Separate overdue checks from checks due today and cite the records.” The [December 28 example](examples/simulated-farm/brief.md) has 10 checked-open cows, 45 waiting on a check, five overdue and two due on the date, 20 hoof rechecks and 25 repeat breeders.

## Developer verification (optional)

You need Python 3 and nothing else. From the `tools/` folder, run
the checker on the small herd whose files agree.

```
python3 export_check.py fixtures/herd_ok/cows.csv fixtures/herd_ok/events.csv fixtures/herd_ok/items.csv
```

Then run it on the herd with one planted error of each kind, and
read what it finds.

```
python3 export_check.py fixtures/herd_bad/cows.csv fixtures/herd_bad/events.csv fixtures/herd_bad/items.csv
```

Then try your own three export files. The columns it
expects are listed in [`tools/README.md`](tools/README.md). It
changes nothing and sends nothing anywhere.

## Local workflow: from export to crew sheet

From the repository root, try the included made-up farm:

```sh
python3 tools/certify.py
python3 tools/worklist.py examples/simulated-farm/cows.csv examples/simulated-farm/events.csv examples/simulated-farm/items.csv 2026-12-28
```

See the [import/export runbook](docs/import-export-runbook.md) for the
three DairyComp reports, exact commands, review holds and expected
results. Unknown events and unresolved identities are withheld from
job lists, not interpreted as absence. Confirm your farm's protocols
before acting on any default schedule. Use the [portable herd history](docs/portable-history.md)
for two documented local exports and machine-readable changes. Read the [changelog](CHANGELOG.md)
and [version history](VERSION_HISTORY.md) for changes and limitations.

## Come build it

Farmers, read the [vocabulary](ontology/event-types.md) and send us
a difficult cow. Make her up and tell us where our definitions break.
Read [how to contribute an example case](docs/contribute-data.md).
Do not send actual herd records through this repository.
Builders, run the checker and claim a piece of the [roadmap](ROADMAP.md)
by pull request. Agents, start with [AGENTS.md](AGENTS.md).

## License

MIT for code. The ontology is offered for anyone to use, copy, and build on.

