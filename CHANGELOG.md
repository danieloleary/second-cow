# Changelog

## Unreleased: the farmer pack (2027-01-01)

- The packs now carry the dry-off list: a cow with a confirmed pregnancy,
  calving estimated 280 days after her last breeding, dry off 60 days
  before. It joins the standing defaults page, where it always belonged;
  the snapshot has run on it since the example herd shipped.
- The packs now work out income over feed cost when the farmer's own milk
  money and feed cost are in his files, same period, same cows, working
  shown, his figures only. When they are not in the files, the pack names
  the two papers that unlock it and stops.
- A set-aside row is not a set-aside cow, now said in so many words in the
  short pack, the full pack and the skill, and pinned by a new eval case.
- Rule provenance is marked: a rule is a standing default only if the
  standing defaults page carries it. The worklist builder's 14-day hoof
  recheck interval is named as a tool's rule, not a default.
- The checked-open cost line is part of every brief, not an on-request
  extra. A cold run left it out; the pack now says every time.

Changes are listed by their landed or proposed version. Synthetic
tests demonstrate software behavior, not real-farm outcomes.

## Unreleased: vocabulary 0.4 (2026-12-31)

- Event vocabulary 0.4: "Preg Check", the way a person naturally types it, is now an accepted spelling for pregnancy_check (75 accepted spellings, same 30 canonical types). Before this, the checker honestly reported the spelling as unmapped; now it maps. Mirrors updated together: the ontology file, the skill reference copy, and the all-in-one download. The unmapped-spelling test case and examples, which used "Preg Check" as the spelling the vocabulary did not know, now use "Preg Test"; the case's contract is unchanged.

## Unreleased: Second Cow skills (2026-12-30)

- Dictionary 0.3: add existing lying-duration concept; align milk record types, tank versus test-day SCC, activity scale and dated source convention. Public two-digit slash dates use the DairyComp 50-year pivot rather than the language runtime default.

- Reconcile all 23 farmer-facing concepts against existing model definitions; distinguish daily versus milking grain, counts versus scores, sample scopes, and cost totals versus per-cow-day KPI. Keep canonical runtime identifiers unchanged.

- Add 23 practical farmer-facing measurement and business definitions, source references, candidate vendor field hints and an agent-readable semantic mapping contract. Keep the existing runtime event vocabulary intact.

- Simplify the first-screen journey and add one-click copyable questions, a source-cited fictional answer preview and clear plain-chat versus native skill download paths.
- Refine skill responses: proceed when inputs are present, use exact source rows for named decisions, disclose aggregate scope and exclusions, and omit unrelated dashboards.

- Clarify dry versus pregnant state totals, unresolved conflicts between exports, and conditional cost assumptions. Remove answer hint from fictional workbook while keeping raw source tabs identical.

- Add one downloadable fictional workbook, identical to the current source CSVs. Unify conflicting example pages and distinguish overdue from due today.
- Add repeat-use prompts for changes, missing files, handoff and farmer-reported notes. Simplify the homepage.

- Add a portable, instruction-only Agent Skill and single-file download for ordinary AI chats. No Python or server needed by farmers.
- Put the skill first on the public landing page; keep checker and synthetic challenge as optional engineering tools.

## Unreleased — local workflow evidence gate (2026-12-29)

- Retain original event spellings, identity/date gaps and raw result
  fields through DairyComp import. Keep raw review rows in the audit
  sidecar without counting them twice.
- Normalize valid birth-date formats within a single herd. Block
  unresolved or duplicate identities, unknown event meanings and
  conflicting reproductive records from automatic job lists.
- Separate pregnancy loss, a subsequent service after a positive check,
  do-not-breed and unknown check results from ordinary waiting.
- Report review-required records and return a nonzero status for them.
  Dates since calving are no longer misleadingly called days open.
- Keep all public contributions synthetic. Document the local workflow
  and the need to agree private data custody and consent before intake.
- Add a local JSON export-comparison and cow-history command with declared
  source scope, date overlap, row references and conservative identity rules.
  Document a bring-your-own-agent workflow and future read-only MCP adapter.
- Add a 59-row standards crosswalk covering all 30 canonical events
  against pinned ICAR ADE v1.5.1, ICAR milk recording, US APHIS, EU
  traceability and USDA NASS aggregate references. Assess exact, partial,
  unknown and not-applicable relations; this is not a compliance assertion.
- Refine the ontology's evidence contract without adding unverified
  vendor event mappings.

## Earlier public baseline (2026-12-29)

At commit [8ae8063](https://github.com/danieloleary/second-cow/commit/8ae8063da02b72d5eedfb895d9c3ed8da4265f48),
the open core added a DairyComp import adapter, morning worklist and
certification runner. The checker already distinguished unreadable
dates, missing birth dates, duplicates, orphan events and unmapped
spellings. The fixture suite is synthetic; no actual farm trial is
claimed.

## Unreleased, January 2, 2027

Cow status contract 1.0. A duplicate service day holds the cow and
withholds dates and counts in both readers. The demo names the cows
held for review. An unmapped event that could change a job holds the
affected cow. The original rows stay in the record. No release bump.
