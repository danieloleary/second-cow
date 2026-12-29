# Test herd

Exit 1. One finding.

- Review the `Duplicate service` for `June` on `2026-03-01`.

June 31 has two identical service rows and a later positive check.
Counting both rows would count one breeding twice.

## Known gap

The checker looks only at the last service date. It has no check for
duplicate services. It reports Clean and exits 0.
