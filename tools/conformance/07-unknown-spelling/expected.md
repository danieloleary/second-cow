# Test herd

Exit 1. One finding.

- Report the `unmapped` spelling `Preg Check`.

The item list defines “Preg Check” with a space. The shared vocabulary
doesn't know that spelling. The checker promises to report it as
unmapped. June 31 was checked pregnant 40 days after service.

## Known gap

The checker never reports unmapped spellings. It misses the check and
exits 1 with one false finding instead, “Served and never checked” for
June 31.
