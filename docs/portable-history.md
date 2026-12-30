# Developer verification: portable herd history

For the no-install farmer workflow, [use the Second Cow skill](use-second-cow-with-ai.md). This page documents the optional local verifier.

The two tools run on local, authorized copies of one herd's normalized
records. They need Python 3 and no service or account. They do not
upload, edit a source system, or create a replacement herd database.

## Try the invented records

From the repository root:

```sh
python3 tools/herd_history.py compare tools/fixtures/history_before tools/fixtures/history_after --as-of 2026-06-30
python3 tools/herd_history.py history tools/fixtures/history_after --as-of 2026-06-30 --cow 007 2022-01-02
```

Both examples intentionally return exit 1, because there is a review
hold. The first comparison reports two groups observed only in the
after export (a new roster row and a hoof examination), one group only
in the before export (a hoof examination), one changed roster row,
and one ambiguous group of pregnancy-check rows. Eight groups match.
The July 15 exit is later than the cutoff, so it does not enter the
event comparison; the newer July roster row is separately identified
as a later snapshot. This is an invented example, not a clinical case.
Neither a missing row nor a changed check result proves what happened
in the barn.

To see a complete structural comparison of identical inputs:

```sh
python3 tools/herd_history.py compare tools/fixtures/history_before tools/fixtures/history_before --as-of 2026-06-30
```

That returns 0, with no changed, added, removed, unknown, duplicate,
ambiguous or unresolved groups. It does not prove the source export
included all real events.

## Document both batches before comparison

For each export, retain `cows.csv`, `events.csv`, `items.csv` and
a local `scope.json`. If the DairyComp importer produced an
`unmapped.csv`, keep it alongside the normalized files. It is audit
material, not an extra event stream. Reimport any older truncated
event output.

Here is a synthetic scope declaration:

```json
{
  "schema_version": "1.0",
  "herd_scope": "invented-demo-herd",
  "source_scope": "invented-single-source",
  "roster_scope": "active and exited animals",
  "event_start": "2026-01-01",
  "event_end": "2026-06-30",
  "snapshot_date": "2026-06-30"
}
```

Use a stable local herd token, a source scope that identifies the
source system, namespace and export format, and the exact roster
filter including exited and archived animals. The scopes must match
between batches. The date bounds must actually describe the report
filters, not the first and last events that happened to be returned.
The operator reviews the declaration; the tool cannot independently
prove it. Do not invent coverage for an incomplete export. Keep
identifiers and the declaration private.

The event comparison uses only the intersection of the declared
windows through the requested cutoff. Records outside that
intersection are excluded, with counts. A roster is a snapshot and
does not become a historical roster simply because the event cutoff
is earlier. Two-digit years are interpreted by the existing US slash
date parser; use four-digit years where possible.

## JSON contract: second-cow/herd-history 1.0

Output is UTF-8 JSON written to stdout. Diagnostics are represented
as data. The tool never writes a file unless the operator redirects
stdout. It returns 0 when the requested report has no review holds,
1 when it has review holds, and 2 for an invalid input or scope
mismatch. A nonzero result is not permission to retry with guessed
identifiers.

- `mode`, `as_of`, schema and vocabulary version/checksum identify
  the interpretation.
- `coverage` names both declared scopes, SHA-256 of every input file
  including the audit when present, included date windows, counts,
  review reasons and limitations.
- `findings` separates added and removed observations, changed
  snapshot fields, ambiguous matches, possible duplicates, unknown
  spellings and unresolved records. The category counts are group
  counts, not total affected cows or events.
- Every reported row carries its batch label, source filename and
  CSV logical record number (header counts as one), plus original
  source row when available. Row data are normalized reader values;
  refer to the hashed source file for exact CSV bytes.
- Animal identity uses the original string ID and normalized valid
  birth date within the same declared herd/source. The tool never
  guesses a match across vendors, herds or missing dates.
- Event comparison groups by identity, date and original event
  spelling (case-insensitive for grouping). Only identical content
  can be matched as an observation; changed same-day event rows
  without a persistent event ID are ambiguous, not linked edits.
  Multiplicity is retained. No intraday ordering is inferred.
- The history command returns the matching cow's actual supplied
  rows through the cutoff, plus separately labeled roster snapshot,
  coverage and review information. A date-only event list is not a
  reconstructed biological state.

## Tell your agent to do this

Copy this into a local agent that has permission to read the files:

> Use the Second Cow local herd-history CLI. My inputs are the two
> normalized export directories I specify. Confirm the documented
> herd/source/roster scope matches and use the as-of date I provide.
> Do not fetch or upload records, guess identities, edit source data,
> or treat an absent row as a deletion. Run the compare command and
> read the returned JSON even when it exits 1. Start the explanation
> with coverage gaps and unresolved rows. Then summarize observed
> changes and give me source-row references. If I ask about a cow,
> run the history command using her exact original ID and birth date.
> Keep the report on the authorized storage.

This is an agent-native local tool; it is not yet an MCP server. A
future read-only MCP adapter can wrap the same tested interface:
`compare_exports(before_batch, after_batch, as_of)` and
`get_cow_history(batch, original_id, birth_date, as_of)`. A trusted
host must resolve batch handles to operator-authorized local folders,
enforce read-only access, reject paths outside that scope, and return
the same versioned JSON with review holds. No remote endpoint or
live vendor authentication is supplied here.
