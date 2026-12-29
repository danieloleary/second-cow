# Test herd

Exit 1. One finding.

- Review the `Duplicate service` for `June` on `2026-03-01`.

June 31 has two identical service rows and a later positive check.
Counting both rows would count one breeding twice.

## Fixed (Dec 29, 2026)

OPENCORE-FIX-001: the checker now reports a duplicate service,
so June's doubled row is flagged and her later check still
counts. The gap note that stood here is closed.
