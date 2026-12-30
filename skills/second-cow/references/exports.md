# Get the records

Start with whatever the farmer can export from their existing herd software. Ask for an animal list (including birth dates and exited animals where relevant), dated event history, and event-code dictionary. One workbook with three sheets is fine. One cow's exported card may be enough for one question, not a whole-herd conclusion.

For DairyComp 305, use the existing SHOW cow report, EVENTS history and item definitions (often ALTER\\2). Export CSV/TXT via FILEOUT if supported in that installation. In MyDC, the Event History report under Reports/Worklists supports filters and column selection followed by CSV or PDF export. Names and commands vary by version; use the vendor's documentation and actual interface, not invented command strings. See the [VAS Help Center](https://support.vas.com/).

Keep raw files intact. Record the report filters, dates, source, export timestamp, whether inactive/archived animals were included, and date convention. Prefer four-digit ISO dates. A US slash date convention is only appropriate when confirmed. Do not include farm credentials or unnecessary personal or employee information. Never send real records to the public Second Cow repository.

## Field correspondence

| Meaning | Standard name | DairyComp example |
|---|---|---|
| Cow number | barn_number | ID |
| Birth date | birth_date | BDAT |
| Name | name | BNAME (optional) |
| Exit date | exit_date | ARDAT |
| Event date | date | Date |
| Event spelling | event_type | Event |
| Raw result/note | source_r, source_remark | R, Remark |
| Code definition | code, name | Name, Description (item list) |

Preserve original results separately. A number or code in R alone has no invented meaning. Blank or conflicting explicit pregnancy results require review. Keep unknown spellings and unlinked source rows visible. The standard three CSV columns are ordinary interchange guidance, not prerequisites for using the skill.
