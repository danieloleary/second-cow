# What can we say about this cow?

A line that says `PREG` tells us there was a pregnancy check. It doesn't
tell us the result. A line that says `DNB` tells us someone marked the cow
“do not breed.” It doesn't tell us whether she is pregnant.

## Keep five things separate

| Layer | Example from the invented herd | What it establishes |
| --- | --- | --- |
| Source occurrence | Daisy 1, born 2022-02-01: event row dated 04/24/26; spelling `PREG`, blank `Remark`, `R` contains the word `pregnant`. | This is what this export says. Keep the original file, record position, both fields and dates. |
| Event type | `pregnancy_check` | A vocabulary match. It is not itself a positive result. |
| Result | The fixture has the explicit word `pregnant`. | Evidence from this particular check. Do not assume a letter, number, or blank field means positive or negative. Conflicting explicit results need review. |
| State on a date | A positive check on April 24 follows a March 10 service; on May 1 the record supports “pregnant.” | A dated interpretation. Don't use her October dry-off to describe her in May. A check does not prove which service caused conception. |
| Work to consider | A dry-off *estimate* may be calculated from a dated, supported breeding episode. | A planning aid, not an observed event, a validated farm protocol or permission to change a cow card. |

## Read the status label literally

| Tool state | Read it as |
| --- | --- |
| `no_record` | No matching cow record was found. Not a negative result. |
| `not_yet_served` | No service in the usable portion of this episode. Not proof she has never been served. |
| `waiting_on_check` | A service is recorded without a later, usable check supporting this breeding. |
| `checked_open` | A subsequent check explicitly says not pregnant. |
| `pregnant` | A subsequent check explicitly says pregnant and there is no known unresolved contradiction. |
| `dry` | A dry-off is recorded in a supported pregnancy episode. Dry-off alone is not proof of pregnancy. |
| `exited` | The available dated record shows she left or died by this cutoff. |
| `review_required` | Evidence or identity is not safe to interpret. Inspect the reported reasons before issuing work. |

## Reading an episode

- **Identity first.** Work inside one herd and source. Use the original
  barn number (including leading zeros) and a verified calendar birth date.
  A blank date is not a wildcard, even if two blanks happen to match.
  Reused numbers, duplicates and unmatched events are not permission to
  merge. A row with no identifiable animal cannot be dismissed as
  someone else's problem. See [the key](animal-key.md).
- **Read forward to the requested date.** Distinguish event date from
  export time. A date-only report does not establish the order of
  conflicting events on the same day. Keep unknown dates unknown.
- **Duplicate services.** Group service rows by cow and calendar date
  after matching spellings. Two or more rows on one date put her record
  on hold, even after a later check. Keep every source row. Withhold
  counts, dates and jobs until the record is resolved.
- **Breeding, checks and losses.** Breeding alone supports “served,” not
  “pregnant.” A later negative check can support “checked open.” A
  recorded loss ends the basis for an earlier positive, but isn't a new
  negative examination. A later breeding after a positive with no
  intervening resolution needs review; do not count both as evidence
  for a single ongoing pregnancy. Calving ends the previous episode.
- **Keep separate facts separate.** Dry-off ends milking; it is not a
  positive check. A do-not-breed decision is neither a check nor a loss.
  Exit or death ends future active-herd work for that record. Preserve
  earlier dated events.
- **Unknown is not zero.** “No service in the supplied dates” is not “never
  served.” A missing file, undefined code, or gap in a source report can
  change a worklist. Show a review hold instead of quietly issuing the
  job. A clean structural check cannot establish complete herd coverage.

When someone resolves a hold, keep the original row, the provider or
operator's definition, who approved it, when, and the vocabulary version.
Fix the mapping or make a documented correction in a working copy; rerun
the same date and compare the affected cow. Never change original records
to make a report pass. For the commands, see the [runbook](../docs/import-export-runbook.md).
