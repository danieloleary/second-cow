# Try Second Cow with fictional records

Everything below is invented. Export scope: one herd, one source, active roster, January 1 through June 30, 2026. Snapshot June 30, 2026. Assume only the records shown; not an actual farm.

**cows.csv** (header = row 1)

| barn_number | birth_date | name | status |
|---|---|---|---|
| 007 | 2022-01-02 | Daisy | in_herd |
| 008 | 2021-02-01 | Rose | in_herd |
| 009 | 2024-08-01 | Clover | in_herd |

**events.csv** (header = row 1)

| barn_number | birth_date | date | event_type | detail |
|---|---|---|---|---|
| 007 | 2022-01-02 | 2026-01-10 | BRED | |
| 007 | 2022-01-02 | 2026-02-24 | PREG | not pregnant |
| 008 | 2021-02-01 | 2026-03-01 | BRED | |
| 008 | 2021-02-01 | 2026-04-12 | PREG | pregnant |
| 008 | 2021-02-01 | 2026-05-01 | pregnancy_loss | |
| 009 | 2024-08-01 | 2026-06-10 | BRED | |
| 009 | 2024-08-01 | 2026-06-10 | PREG | not pregnant |

**items.csv** defines BRED as service, PREG as pregnancy check, and pregnancy_loss as pregnancy loss. No farm-specific follow-up schedule was supplied.

Ask: "Which cows can I confidently call checked open as of June 30? What do I need to investigate?"

Expected: Daisy 007 has a dated negative check after service (events rows 2–3); Rose 008 has a later pregnancy loss (rows 4–6), so her prior positive is no longer sufficient, not a new negative exam; Clover 009 has same-day service and negative check with no proven order (rows 7–8), review instead of checked open. One supported checked-open case, two review cases. No due dates or treatment recommendations without the farmer's protocol.

For a larger fictional workbook, the sample cost illustration is conditional, not an observed loss: 10 eligible cows × assumed $4 per day × 30 days = $1,200. The workbook has no measured financial loss or cost records. Do not apply this assumed rate to a real farm.
