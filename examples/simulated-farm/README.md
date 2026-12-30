# The herd record

These are fictional source records for the December 28, 2026 example (295 animal rows, 8,631 dated event rows, 11 item definitions). [Download one workbook](../../downloads/second-cow-example-herd.xlsx) for ordinary AI chat. Developer verification uses the same CSVs. The example is not a real farm or proof of complete event coverage.

- `cows.csv` lists the cows and when they left.
- `events.csv` gives each cow's history. `items.csv` explains the codes.
- `brief.md` lists morning jobs. `snapshot.md` covers costs, dry-offs and exits.

From the repository root, run the checker.

```sh
python3 tools/export_check.py examples/simulated-farm/cows.csv examples/simulated-farm/events.csv examples/simulated-farm/items.csv
```

Expect only “Served and never checked” for the 45 cows waiting on a
check in the brief. The checker returns 1 for these findings.

Run the cleaner on the same files and read the receipt.

```sh
python3 tools/sanitize_export.py examples/simulated-farm/cows.csv examples/simulated-farm/events.csv examples/simulated-farm/items.csv sanitized/
```

## Check the brief as of 2026-12-28

Match each cow by barn number and birth date. Read each cow's events in
date order. Use cows still in the herd for the morning lists.

- **Checked open.** The last `Preg` after the last `Insemination` says
  `not pregnant`. Count days from the last calving. Past 150 days,
  estimate $4 a day for 30 days per cow.
- **Waiting.** No `Preg` after the last service. Overdue means more
  than 45 days since that service.
- **Hooves.** Both of the last two `hoof_exam` entries say `lesion`.
  For the rates, use all consecutive pairs for each cow. Group pairs
  by the first result. Within each group, find the percent ending in
  `lesion` and round to the nearest whole percent.
- **Repeat breeders.** At least three services since the last calving
  and no positive check after the last service.
