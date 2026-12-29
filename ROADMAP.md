# Roadmap

Here's what's coming to this repository and what you'll be able to
do with it. Claim a piece by pull request.

## A complete simulated farm in a folder

You'll get a fictional dairy's cow file, event file and item list,
plus the morning brief and snapshot they produce. Every animal ID
will match across the files, so you can test everything here against
the same herd. When someone asks to see the data, you'll be able to
hand over the whole folder, every file marked simulated.

## The normalization test corpus

We'll pair clean exports and deliberately broken ones with the results
the checker should return. You'll test pounds against kilograms, dates
that read both ways, duplicate services, events on the wrong cow and
missing item definitions. You'll be able to test your importer the way
we test ours, so every tool that passes reads the records the same way.

## The evidence rules

We'll spell out what a cow's record must show before you can call her
checked open, waiting on a check or a repeat breeder. We'll list what
rules each one out, too. You'll be able to hold any tool to those
rules, including ours.

## The difficult cows library

We'll give each invented cow a name, a short history and an explanation
of how to read it. You'll see a negative pregnancy check followed by
another service, a reused barn number, twins, a backdated exit and
pregnancy records that disagree. The best cow you can send us will
be one you invent that breaks the dictionary.

## Vendor translation tables

We'll map DairyComp 305, PCDART and BoviSync to the shared vocabulary
by version. Each entry will show an exact match, a partial match or
an unknown. Vendors and experienced users will be able to correct a
single cell by pull request and keep the standard current together.

## Bring your own agent

We'll walk through a farm agent reading the vocabulary and the
evidence rules to turn a cow file and its events into a morning list.
Farmers and builders who run their own agents will have an example
they can run and adapt.

Pick a piece. Open an issue or a pull request. Corrections with
evidence beat praise.
