# Farm data dictionary and semantic layer

**Start here:** [What does this field mean?](farm-data-dictionary.md) · [Map my own report or sensor](semantic-layer.md). The existing event vocabulary, ID and standards documents below remain technical references.

Herd programs don't always agree on what counts as a lactation.
Across the US, Europe and New Zealand, you'll find three or four
definitions. Some private dictionaries cost a lot to use. Without
an agreed public dictionary, each builder has to translate the
same terms again.

## What's in the dictionary

- [Event types](event-types.md) covers 30 events, including breeding,
  pregnancy checks, calving, dry-off and exit. Herd programs use
  74 spellings for them. [The JSON file](event-types.json) is the
  source of truth.
- [Identity schemes](identity-schemes.md) covers 14 ways to identify
  a cow and when you can use each to match records.
- [The animal key](animal-key.md) explains why you need both barn
  number and birth date to match records within a herd.

- [From a record to a status](record-to-status.md) separates events, results,
  status and proposed work.
- [Try a full import and export](../docs/import-export-runbook.md) on a small
  invented herd before opening your own files.

- [Standards crosswalk](standards-crosswalk.md) shows exact, partial and
  unresolved links to ICAR, USDA APHIS, EU traceability and NASS.
  The [JSON map](standards-crosswalk.json) is separate from accepted
  local source spellings.

## What each entry should tell you

- What the term means on a farm.
- What each major system calls it, where we know the name.
- How the definition varies by country or system.
- How confident we are in the definition. See [How We Work](../docs/how-we-grade.md).

The initial practical dictionary covers cow records, milk, sensors, feed and business terms. Additional vendor profiles and measurement definitions require reviewed source evidence.

## Help correct a definition

Farmers, vets, hoof trimmers, researchers and vendors can open an
issue. Tell us your country, which system you use and what the term
means there. If a definition applies only to one farm, we'll mark
it as a local note.
