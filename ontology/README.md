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

## Starter terms

The first set covers the animal and her life: animal identity (barn
number plus birth date is the working key on most farms), calving,
lactation, service, pregnancy check, dry-off, exit. Then the daily
record: milk, components, feed, health events, hoof events. Each term
lands here as its own file as it is written and graded.

## How to help

Farmers, vets, hoof trimmers, researchers, vendors: if a definition
here is wrong on your farm, say so in an issue with your system and
your country. A definition that only works in one barn is a note,
not a definition, and we will label it that way.
