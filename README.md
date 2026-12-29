# Second Cow

Your cow in the herd. Her twin in the cloud.

The first cow makes the milk. The second one makes the decisions.

## What this is

Second Cow is a one-person-plus-AI company building agents that work
the record a dairy farmer already keeps. The farmer keeps the system
he trusts. Our agents read the same exports his system already makes,
join them up, and hand him a short morning list: which cows are
actually open, what each decision is worth in his dollars, and what
got missed.

We sell the joins, not lectures. Farmers already know their cows.
What no farmer has is time to reconcile six systems by hand every
morning.

## Why it exists

A cow can be code. A sales rep has forty accounts. A farmer has four
hundred cows, each one a deal moving or quietly dying. Everything
learned building software for enterprise sales teams maps onto a
herd, only bigger. The founder has been jogging laps around the
Cal Poly dairy since he was a student. His wife asked him what AI
could do for a place like that. This is the answer, built in the open
where it can be graded.

## What lives here

- `ontology/` The open dairy ontology. There is no shared dictionary
  for dairy data. Ask what a lactation is in the US, Europe, and New
  Zealand and you get three or four answers. We are building the open
  one, in public, with farmers and researchers.
- `spec/` The farm export spec. The three files a herd system already
  makes, and the item list that travels with them. Any vendor, any
  farm, no credentials ever asked.
- `examples/` A sample morning brief and a sample snapshot, run on a
  demonstration herd. Simulated data, real machinery.
- `tools/` The export checker: a small tool a farmer can run on his
  own export tonight, on his own computer, that finds where the
  three files disagree with each other.
- `docs/` How we grade our own claims, and what is deliberately not
  in this repository.

## Try the checker in two minutes

You need Python 3 and nothing else. From the `tools/` folder, run
the checker on the tiny invented herd that reconciles:

```
python3 export_check.py fixtures/herd_ok/cows.csv fixtures/herd_ok/events.csv fixtures/herd_ok/items.csv
```

Then run it on the herd with one planted error of each kind, and
read what it finds:

```
python3 export_check.py fixtures/herd_bad/cows.csv fixtures/herd_bad/events.csv fixtures/herd_bad/items.csv
```

Then yours: swap in your own three export files. The columns it
expects are listed in [`tools/README.md`](tools/README.md). It
changes nothing and sends nothing anywhere.

Working here as an agent? Start with [`AGENTS.md`](AGENTS.md). It
states the rules of this repository, the fences, and the grading
language.

## What this is not

This is the front porch, not the house. The production brain, real
farm records, and our internal claim ledger live in a private
repository. A farmer's record is the farmer's. It never appears here,
in any form, ever. See `docs/what-is-not-here.md`.

## Honest status

As of December 2026: never yet run on a real herd. Graded outcomes:
zero. The first real herd is not the experiment. It is the proof.
Everything we claim in public is graded the way `docs/how-we-grade.md`
describes.

## License

MIT for code. The ontology is offered for anyone to use, copy, and
build on. That is the point of it.
