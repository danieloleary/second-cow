# Second Cow

Your cow in the herd. Her twin in the cloud.

The first cow makes the milk. Her twin helps you decide what to do next.

A sales rep has forty accounts to follow up on. A farmer with four
hundred cows needs to know which ones are due for a pregnancy check.

I'm Dan O'Leary. I've been jogging laps around the Cal Poly dairy
since I was a student there. My wife and I used to go there on dates
to pet the cows. Recently she asked me what AI could do for a place
like that. Second Cow is my answer.

I've spent my career building software that helps enterprise sales
teams keep track of follow-ups. Now I get to put that work to use in
an industry I care about. Dairy is one of the world's backbone
businesses. It's the farmers and entrepreneurs who keep it running.

One herd program calls a breeding “bred.” Another calls it
“insemination.” I want open data and open standards so you can take
a cow's history from one program to the next without losing a
breeding. We're building a shared dictionary in public so anyone can
use it, test it and correct it.

Very few people are both dairy scientists and AI scientists. One
goal of this project is to bring the two groups together to work on
problems farmers face.

## Use Second Cow in your AI

[Download the skill ZIP](downloads/second-cow-skill.zip) or [attach the single Markdown file](downloads/second-cow-for-any-agent.md) in Claude, Gemini, ChatGPT or another assistant. No Python, server or new app. Attach an authorized herd export and ask a question. Start with [the two-minute guide](docs/use-second-cow-with-ai.md).

Paul, a farmer in Michigan, needed a tool he couldn't find. He built
his own AI agent using his herd's records.

![The herd dashboard](assets/dashboard.png)

![The morning brief](assets/morning-brief.png)

*The herd dashboard and the morning brief.*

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

The dictionary is public. The software that models the herd stays private.

- [ontology/](ontology/) defines cow events and the ways to name a cow.
- [spec/](spec/) lays out the files a farm can export from its herd software.
- [examples/](examples/) shows a morning brief, a snapshot and the
  [complete herd record](examples/simulated-farm/).
- [tools/](tools/) has a DairyComp 305 importer, a checker, a cleaner,
  cow status functions and a morning worklist. All run on your computer.
- [docs/](docs/) explains how we check our numbers.
- [ROADMAP.md](ROADMAP.md) shows what's coming and where you can pitch in.

## How we caught a 23x overstatement

Our first modeled estimate for an example herd put 117 cows on the open list at $15,702 a month. This is a model correction, not measured farm savings.
We checked every cow in the record. Just 6 cows had a negative
pregnancy check after their last breeding. We added up the cost of open
days for those cows alone. We printed the corrected estimate of
$683 a month and rebuilt the [morning brief](examples/morning-brief-sample.md).
Cows waiting on a check now get their own list. We leave them out of
the cost estimate.

## Try the checker in two minutes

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
Read [how to contribute a synthetic case](docs/contribute-data.md).
Do not send actual herd records through this repository.
Builders, run the checker and claim a piece of the [roadmap](ROADMAP.md)
by pull request. Agents, start with [AGENTS.md](AGENTS.md).

## License

MIT for code. The ontology is offered for anyone to use, copy, and build on.

