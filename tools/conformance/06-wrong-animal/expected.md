# Test herd

Exit 1. One finding.

- Flag the pair of events with `no matching cow` for `31` born `2015-02-20`.

June 31 was born in 2021. The two events carry the birth date of
Belle 31, who wore that number before her. Belle is missing from the
cow file.

## Fixed (Dec 29, 2026)

OPENCORE-FIX-001: the checker now matches event keys against the
cow file and warns about rows with no matching cow. The gap note
that stood here is closed.
