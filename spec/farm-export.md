# The farm export: three local CSVs

**Try it first:** [Run the invented example, inspect one cow, and export a
crew sheet](../docs/import-export-runbook.md). No account, vendor login,
live connection or upload is needed.

| File | One row for | Standard columns |
| --- | --- | --- |
| `cows.csv` | An animal in this herd and source | `barn_number,birth_date,name,status,exit_date` |
| `events.csv` | One recorded occurrence, not one animal | `barn_number,birth_date,date,event_type,detail` |
| `items.csv` | A local code and its definition | `code,name` |

Use a CSV header row and UTF-8 text. Quote fields containing commas. Extra
columns may carry source details. Preserve leading zeros in IDs. Prefer
YYYY-MM-DD and four-digit years. The tools read US month-first slash dates;
don't feed them an export of unknown date order. Don't invent a birth date
to make a match. A blank exit date says only that no exit date was supplied.

The DairyComp bridge expects **raw source headings**, not these standard
headings. Its output is a projection, not a backup: a cow report may
include milk and lactation columns that the normalized cow table does not
copy. The adapter adds `source_row` to cow and event rows, and edits neither
source result field in the original. In normalized event rows,
`source_remark` and `source_r` preserve their separate trimmed texts;
`detail` is the interpreted field. The audit includes the original
event columns plus `reason` and `source_row`. Compare the named row in
the original when formatting or punctuation matters.

Keep all three originals together with the report name, extraction
date, filters, covered dates, date convention and whether exited animals
are included. Check actual event definitions separately if the item
dictionary does not explain a local event.

Run on an authorized local copy only. Never post actual rows, unique
identifiers, sidecars, or screenshots to this public repository, even
after removing names. No pooling, publication, permission to access a
herd system or vendor write-back is implied by this format.
