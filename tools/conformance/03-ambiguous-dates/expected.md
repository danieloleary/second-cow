# Test herd

Exit 0. `Clean.`

The slash dates are MM/DD/YYYY. June 31 was served on March 1 and
checked pregnant on April 10.

## Known gap

The checker reads only ISO dates. It silently skips the slash dates,
including the check. It exits 1 with one false finding, “Served and
never checked” for June 31.
