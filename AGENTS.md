# AGENTS.md
## Here for a farmer?

If an AI agent sent you here to answer a farmer's question from his herd export, the repo-worker rules below are not your job. Load downloads/second-cow-lite.md and downloads/standing-rules.md, take the vocabulary from ontology/event-types.json, and answer the farmer. The test, publishing, and contribution rules in this file are for people changing this repo.


Instructions for any agent, human or machine, working in this
repository. Read this before you touch anything.

## What this repository is

The open core of Second Cow. It holds the parts of the product that
are meant to be shared: the dairy vocabulary, the farm export spec,
the export checker, the published definitions, and sample outputs on
simulated herds.

## The line: open core, closed brain

Open, and welcome here:

- Vocabulary: event types, identity schemes, ontology terms.
- Importers and format readers.
- Checkers and validators that run on a farm's own files, locally.
- Definitions: what a term means, what evidence a claim needs.
- Samples and fixtures, always simulated, always labelled.

Closed, and never in this repository:

- The simulation engine and its fitted rates.
- The internal claim ledger and the red-team register.
- The herd roll-up and anything pooled across farms.
- Pricing internals and decision economics beyond what the public
  examples already show.
- Any real farm record, in any form, anonymized or not.
- Any partner or customer material, names included.

If a file in a private Second Cow repository looks useful here,
stop. The only material that crosses is public vocabulary and spec
material, extracted deliberately, by a human-reviewed pass. When in
doubt, leave it out and open an issue asking.

## Custody fences

- No real farm data. Ever. Not a row, not a screenshot, not an
  anonymized slice. Use the data here to show the working system
  plainly, without disclaimer labels.
- No partner material. Conversations with farmers and researchers
  are not content.
- Nothing here is copied out of a farm's export. Fixtures are
  invented, small, and visibly synthetic.

## Claims in this repository

- Check every number against the record it came from before it ships.
- Label modeled figures as estimates. Name the method and inputs.
  An estimate never dresses as a measurement.
- Show the working system plainly.

## Writing rules

- Plain farm words. If a tired farmer cannot understand it at 5 AM,
  rewrite it.
- No em dashes. Use a period, a comma, or a colon.
- Short sentences. Delete extra text, then delete more.
- A cow is her name and her number, never a bare ID in prose meant
  for farmers.
- Describe what the system does in plain farm words.

## Working rules for agents

- Run the checker tests (`tools/test_export_check.py`) before and
  after any change to `tools/` or `ontology/`. A change that breaks
  a fixture is not finished.
- The machine-readable vocabulary (`ontology/event-types.json`) is
  the source of truth for event semantics. The human page is
  generated from it in spirit: if they disagree, the JSON wins and
  the page gets fixed in the same change.
- Keep every file self-contained and readable without the private
  repositories. If a reader needs the closed brain to understand a
  page here, the page is wrong.
- Do not publish, push, or deploy from this repository on an agent's
  own initiative. A human approves every release.
