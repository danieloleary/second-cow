# AGENTS.md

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
  anonymized slice. Demonstration data is simulated and says so on
  its face, in the file itself, not in a footnote somewhere else.
- No partner material. Conversations with farmers and researchers
  are not content.
- Nothing here is copied out of a farm's export. Fixtures are
  invented, small, and visibly synthetic.

## Grading language

Every claim in this repository carries one of these words, and the
word means the same thing everywhere:

- **Proven.** Traced to a held source and checked.
- **Working.** Gathering data and understanding. Not yet proven.
- **Unproven.** In testing.
- **Monitored.** Watched, data accumulating, no claim made.
- **Refuted.** Said, wrong, kept on the record labelled refuted.

Modeled figures are estimates, forever, with method and inputs named
on their face. An estimate never dresses as a measurement.

Graded outcomes on real farms: zero, as of December 2026. No copy in
this repository may imply otherwise, including by omission. If a
sample number could be read as a real farm result, label it
simulated or take it out.

## Writing rules

- Plain farm words. If a tired farmer cannot understand it at 5 AM,
  rewrite it.
- No em dashes. Use a period, a comma, or a colon.
- Short sentences. Delete extra text, then delete more.
- A cow is her name and her number, never a bare ID in prose meant
  for farmers.
- Demonstration data carries its label in the same file, every time.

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
