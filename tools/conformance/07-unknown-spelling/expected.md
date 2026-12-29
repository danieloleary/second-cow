# Test herd

Exit 1. One finding.

- Report the `unmapped` spelling `Preg Check`.

The item list defines “Preg Check” with a space. The shared vocabulary
doesn't know that spelling. The checker promises to report it as
unmapped. June 31 was checked pregnant 40 days after service.

## Fixed (Dec 29, 2026)

OPENCORE-FIX-001: the checker now reports spellings the shared
vocabulary does not know instead of dropping them, and it no
longer claims June was never checked. The spelling itself stays
unmapped until evidence earns it a place in the vocabulary. The
gap note that stood here is closed.
