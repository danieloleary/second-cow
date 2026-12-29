# The Open Dairy Ontology

A shared dictionary for dairy data, built in public.

## The problem

There is no open, agreed ontology for dairy farming. Private ones
exist behind large paywalls. Meanwhile the same word means different
things in different systems and different countries. Lactation, the
most basic unit there is, gets three or four different definitions
across the US, Europe, and New Zealand. Every integration in this
industry quietly re-solves the same translation problem, badly, alone.

## What we are building

Plain definitions, in farm words, each one carrying:

- The term and what it means on a working farm.
- The names each major system uses for it, where we know them.
- Where definitions differ by country or system, the difference,
  stated, never blended away.
- A confidence grade, the same way we grade everything (see
  `docs/how-we-grade.md` in the parent repo).

## What has landed

- [`event-types.md`](event-types.md) and
  [`event-types.json`](event-types.json): the 30 canonical event
  types (service, pregnancy check, calving, dry-off, exit, and the
  rest of her life) with the 74 spellings real systems write for
  them. The JSON is the source of truth.
- [`identity-schemes.md`](identity-schemes.md): the 14 ways the
  world names one cow, and the rules each name lives under.
- [`animal-key.md`](animal-key.md): the working key inside one
  herd's record, barn number plus birth date, and why neither half
  is enough alone.

More terms land here as their own files as they are written and
graded: lactation, milk, components, feed, health, hoof.

## How to help

Farmers, vets, hoof trimmers, researchers, vendors: if a definition
here is wrong on your farm, say so in an issue with your system and
your country. A definition that only works in one barn is a note,
not a definition, and we will label it that way.
