# Second Cow

The vet is pulling in. Which cows are due for a preg check?

Your herd records already know who needs a look this morning. Second Cow gives your AI the herd dictionary and the rules to read them, cow by cow, and hand you the list.

What you get back, from your own files:

- Cows checked open, named, with what their open days cost.
- Cows waiting on a preg check, the overdue ones first.
- Repeat breeders, named.
- Hoof rechecks, named.
- Dry-offs due, with the date for each cow.
- Your income over feed cost, when your milk and feed figures are in the files, worked out in your numbers, not anyone else’s.

1. [Download the instructions](downloads/second-cow-for-any-agent.md) for your AI chat, or the [Claude Skill ZIP](downloads/second-cow-skill.zip).
2. Attach your three files: your cow list, your dated events, and the key to your codes. No files handy? Borrow our herd: the [example workbook](downloads/second-cow-example-herd.xlsx).
3. Ask: “Use Second Cow. What needs my attention today? Show the source rows and separate uncertain records.”

No extra app needed. See the [setup guide](docs/use-second-cow-with-ai.md) for file and privacy settings.

## Borrow our herd

The [example workbook](downloads/second-cow-example-herd.xlsx) has 295 invented animal records, 8,631 dated event rows and 11 item definitions.

In the [December 28 example](examples/simulated-farm/brief.md), 10 cows checked open and 45 were waiting on a check. Of those waiting, five were overdue and two were due that day. The list also had 20 hoof rechecks and 25 repeat breeders.

## One record per cow

A sales rep has forty accounts. You’ve got four hundred cows. Pick one.
Second Cow joins her milk weights, breedings and preg checks in one place.

In 2025 the US averaged 9.50 million milk cows and counted 23,609
licensed dairy herds ([USDA Milk Production, February 20, 2026](https://esmis.nal.usda.gov/sites/default/release-files/795784/mkpr0226.pdf)).

## What’s free?

The dictionary and tools are free. The herd model stays private. We’re working on a paid service for feed costs, contracts, paperwork and follow-ups.

- [Farm data dictionary](ontology/farm-data-dictionary.md) and [interpret your data](ontology/semantic-layer.md) help map your columns and sensor values.
- [ontology/](ontology/) defines cow events and the ways to name a cow.
- [spec/](spec/) lays out the files a farm can export from its herd software.
- [examples/](examples/) shows a morning brief, a snapshot and the
  [complete herd record](examples/simulated-farm/).
- [tools/](tools/) has a DairyComp 305 importer, a checker, a cleaner,
  cow status functions and a morning worklist. All run on your computer.
- [docs/](docs/) explains how we check our numbers.

## Current rules

[Event vocabulary 0.5](ontology/event-types.json) holds the event
spellings, pregnancy results and standing defaults. [Read the rules](downloads/standing-rules.md)
or see the [tool checks](tools/README.md).

## Want to test the checker?

From `tools/`, use Python 3 to check the herd whose files agree.

```
python3 export_check.py fixtures/herd_ok/cows.csv fixtures/herd_ok/events.csv fixtures/herd_ok/items.csv
```

Now try the herd with one planted error of each kind.

```
python3 export_check.py fixtures/herd_bad/cows.csv fixtures/herd_bad/events.csv fixtures/herd_bad/items.csv
```

Check the [required columns](tools/README.md) before trying your own three files. The checker never changes or sends them.

## Make a crew sheet on your computer

Run these commands from the repository root to try the example herd.

```sh
python3 tools/certify.py
python3 tools/worklist.py examples/simulated-farm/cows.csv examples/simulated-farm/events.csv examples/simulated-farm/items.csv 2026-12-28
```

The crew sheet skips events it can’t read or match to a cow. Check the schedule against your farm’s protocols.

- [Import/export runbook](docs/import-export-runbook.md) for the three DairyComp reports, commands and review holds.
- [Portable herd history](docs/portable-history.md) for two local exports and a record of changes.
- [Changelog](CHANGELOG.md) and [version history](VERSION_HISTORY.md).

## Can you stump the checker?

Make up a cow who breaks our [definitions](ontology/event-types.md).
[Send us her story](docs/contribute-data.md). Keep real herd records at home.

Builders, pick a job from the [roadmap](ROADMAP.md). Agents, start with [AGENTS.md](AGENTS.md).

## License

MIT for code. Anyone can use, copy and build on the herd vocabulary.

