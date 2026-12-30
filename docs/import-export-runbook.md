# Get from a herd report to a crew sheet

**Start with the supplied six-cow example.** The only inputs are three
invented CSVs. Nothing here logs in to a dairy system or writes back to
it. “Export” below means writing local files. It does not mean uploading
a herd or building a file that DairyComp can import.

## 1. Try it without a farm account

You need Python 3, Git to get the repository, and a macOS/Linux/WSL shell.
If you already have the repository, open a terminal in its root and skip
the first two commands.

```sh
git clone https://github.com/danieloleary/second-cow.git
cd second-cow
```

```sh
set -e
src=tools/fixtures/dc305_ok
out="$(mktemp -d)"
python3 tools/import_dc305.py "$src/cows.csv" "$src/events.csv" "$src/items.csv" "$out"
python3 tools/export_check.py "$out/cows.csv" "$out/events.csv" "$out/items.csv"
python3 tools/cow_status.py "$out/cows.csv" "$out/events.csv" "$out/items.csv" 2026-05-01 --cow 1 2022-02-01
python3 tools/worklist.py "$out/cows.csv" "$out/events.csv" "$out/items.csv" 2026-05-01 > "$out/crew-sheet.md"
cat "$out/crew-sheet.md"
printf 'Local output folder: %s\n' "$out"
```

**What success looks like:** these commands exit 0. Six cows, nine events
and nine item definitions reconcile. Daisy 1 reads pregnant on May 1.
Open the source event CSV: she was bred March 10 and checked April 24.
The later October dry-off is outside this report. The May 1 crew sheet
has no due pregnancy checks, hoof rechecks or dry-offs. The output folder
holds the normalized CSVs, the event audit `unmapped.csv`, and your
Markdown crew sheet. The audit has no data rows in this clean example.
The crew sheet is readable text, not an instruction sent to the farm.

## 2. Try a file you should reject

```sh
src=tools/fixtures/dc305_unmapped
hold="$(mktemp -d)"
python3 tools/import_dc305.py "$src/cows.csv" "$src/events.csv" "$src/items.csv" "$hold"
rc=0
python3 tools/export_check.py "$hold/cows.csv" "$hold/events.csv" "$hold/items.csv" || rc=$?
printf 'Checker exit: %s (expected 1)\n' "$rc"
test "$rc" -eq 1
cat "$hold/unmapped.csv"
```

Import can finish even though the data needs review. On this fixture the
checker must return 1, not 0. The event audit includes two `KETONE`
rows, one `CHECK`, and a `HEAT` with no animal number. These are four
source occurrences needing review, not four extra events to append.
Neither a local label nor the absence of a known positive result
establishes a negative result. Don't issue a crew sheet from this input.

Import usage errors exit 2; malformed or unreadable input is not a
successful import. Checker usage errors exit 2. On any unexpected
nonzero exit, read the message and fix the working copy or export again.
A checker exit 0 means its checks passed; read the status and any review
holds too. Never interpret process success as approval of a clinical
decision. If an older import set unknown events aside, start again from
the original three reports rather than treating the shortened event CSV
as complete.

## 3. Get the three source reports

These are **operator instructions**, not permission to extract data.
Use read-only reports within your authorized herd and dates. Match
headers against [the source fixture](../tools/fixtures/dc305_ok/).
There is no universal three-file export button.

| Need | Where to start | Required by the local reader |
| --- | --- | --- |
| Cow roster | In DairyComp desktop, the [SHOW report](https://vas.com/help/en-us/dairycomp/reports-run-command) takes item names as columns. Request `SHOW ID BDAT ARDAT`; add `BNAME` if defined locally and needed. VAS lists [FILEOUT](https://help.vas.com/help/en-us/dairycomp/summary-of-commands) for CSV/TXT item export. | Save a CSV with named columns `ID,BDAT,ARDAT`. `BNAME` is optional. Use the same herd and archive scope as the events. |
| Event history | On desktop, open [EVENTS](https://help.vas.com/help/en-us/dairycomp/event-command) and select **List cows and events** (`EVENTS\2`). Use an event list, not a count by month. On **MyDC only**, use [DairyComp/MyDC → Reports/Worklists → Event History](https://platform-docs.vas.com/en-us/Content/Platform/Features/DairyComp/ReportsWorklists/EventHistory.htm); set Filters, choose Options → Columns and export CSV. | Require `ID,BDAT,Event,Date,Remark,R`. Preserve other original fields; don't assume a UI's default CSV matches. Confirm the date range, local codes, exited-animal and archive coverage. |
| Dictionary | In desktop, open [ALTER → Item Definitions](https://vas.com/help/dairy/dairycomp/dairycomp-reference-guide/alter-intro/alter2) (`ALTER\2`) to **view**, not edit, the local definitions. Save/export the listing if your version offers it. | Require `Name,Description`. A calculated item is not automatically an event. If a used event code is unexplained, get its locally approved event definition before mapping it. |

No vendor session was used to test these steps. The VAS links document
the named report features; the commands in sections 1 and 2 test our own
adapter. Your product version, export format, fields and permissions
can differ. If you cannot produce the required column(s), stop. Ask
the herd's authorized operator or vendor support for the report. Do not
add dummy headings, infer codes from examples, change a vendor setup, or
send credentials.

## 4. Use an authorized local batch

1. Keep the original three files untouched in a private folder. Note the
   source product/version, report names and filters, date order, covered
   dates, whether archived cows are included, and counts before copying.
   Pick one herd and extraction batch. Don't combine herds.
2. If the three files already have [standard headers](../spec/farm-export.md),
   skip the DairyComp importer. Otherwise point the import command at the
   three source paths, in **cow, events, items** order. Use a fresh output
   directory. Keep its event audit alongside the three normalized CSVs.
3. Compare source and output counts, excluding headers, blank lines and
   printed totals. Inspect rejects, unknown words, ambiguous dates, missing
   identities and conflicting results. Trace each hold to the original
   row; a missing dictionary entry needs local confirmation. Read [how the
   state is derived](../ontology/record-to-status.md). Never count the
   event audit as a second list of occurrences.
4. Run the checker. Review an individual cow against the original dated
   entries at the same cutoff. Only then save the worklist, replacing the
   sample date with the date you need. A person familiar with the herd
   reviews proposed work and timing; this tool does not enter or schedule it.
5. Keep originals, output, audit, exported report, repo revision
   (`git rev-parse HEAD`), vocabulary version, run date and review notes
   together on the farm's approved storage. The public repo accepts
   **invented fixtures only**. A scrubbed real row is still a real row.

## 5. Compare a later export

Keep each batch in its own folder, with a documented scope and dates.
Use the [portable herd history tool](portable-history.md) to compare
observed records and ask about a cow by exact source identity. Never
overwrite either export; a missing entry is not proof of deletion.
