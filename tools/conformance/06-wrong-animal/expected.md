# Test herd

Exit 1. One finding.

- Flag the pair of events with `no matching cow` for `31` born `2015-02-20`.

June 31 was born in 2021. The two events carry the birth date of
Belle 31, who wore that number before her. Belle is missing from the
cow file.

## Known gap

The checker never matches event keys against the cow file. It takes
both events together without a warning, reports Clean and exits 0.
