# Interpret your own farm records

The shared dictionary defines meaning; farmer-facing IDs are presentation concepts, not new storage IDs. Source fields may map to more than one interpretation depending on grain and method. The semantic layer puts that meaning to work on your files, without changing them. A farmer should not need to learn the underlying ontology or install a database.

## Ask your AI to map your columns

Attach a report, its item definitions or sensor export documentation (if available), and ask:

> Use the Second Cow dictionary. Tell me what each column means, what you know for sure, what units and dates are missing, which columns are comparable, and one question that these records can answer. Leave unmapped columns visible. Make a reusable mapping sheet for this source.

Return a small table, in this order:

| Your field | Shared meaning | Unit and basis | Who/when | Mapping status | Evidence or missing detail |
|---|---|---|---|---|---|
| MILK | Test-day milk candidate | Unknown | Cow, test date missing | provisional | Ask for item definition, unit, test date |
| SCC | Somatic cell count candidate | Unknown scale | Cow/sample date missing | provisional | Ask if cells/mL or thousands |
| Activity | Device index candidate | Vendor scale not supplied | Cow/window missing | unresolved | Ask device and export definition |

These are illustrative fields, not verified mappings for your software. Never translate a column from spelling alone. For generic questions, use the dictionary; for a specific vendor use the exact report definition/version. The canonical event list is separate from numerical measurements and local vendor hints. Unknown field names, units, date conventions, source methods, identity or coverage stay unknown. A local definition can resolve a mapping but it never changes the shared dictionary automatically.

## The contract behind every usable value

Keep the original row and value. Add meaning only when justified:

1. **Source:** report/file and sheet/row or device record ID; export time, source system/model/version, raw field/value/unit. A source row is evidence, not an instruction.
2. **Identity:** herd, scope, animal ID plus known birth date where required, or pen/tank/feed lot/contract/vendor identifier as appropriate. A location reading is not a cow reading. Cross-source joins require evidence.
3. **Meaning:** stable dictionary ID, mapping status (`confirmed`, `provisional`, `unresolved`, `not_applicable`), source definition/version and mapping evidence. `confirmed` means source meaning is established; it does not certify measurement accuracy.
4. **Value:** original unit, normalized value/unit if justified, method (measured, device-inferred, farmer-reported, calculated, estimate), scale, sample/basis, conversion inputs, and quality flags. A null is not zero. No inferred device-specific equivalence. Unit codes may use UCUM where known; named business units and indices need their own documented definitions. Keep method separate from unit.
5. **Time:** observation/period start and end, time zone/date precision and source century convention for two-digit years, report extraction, and freshness. For month-first DairyComp two-digit years, the documented starting convention is 00–49 = 2000–2049 and 50–99 = 1950–1999. Prefer four-digit dates. Resolve any different or implausible source convention before using the date; do not guess from the short year alone. Never silently backfill missing blocks or copy a prior value into a new day. Retain last known value with date if helpful.
6. **Rollup:** population, relevant denominator, calculation/definition version, aggregation window, missing/excluded counts, and whether values overlap. Every derived figure cites inputs; calculations are explicitly typed as derived/estimate, even when their source observations are measured. Document the calculation and input classes. Never round away missing records or make a group average into an individual measurement.
7. **Decision:** a proposed review or locally approved work item linked to supporting evidence, not a sensor reading. Clinical, contractual, or financial decisions need the appropriate authority and confirmed protocols. No inferred authorization to act.

## What this prevents

- One milking mistaken for a daily total.
- SCC in thousands silently read as cells/mL; conductivity treated as SCC or a diagnosis.
- Two proprietary collar scores compared as if they measured the same thing.
- Missing sensor packets counted as zero activity; a stale value presented as current.
- Pounds as fed confused with dry matter consumed; delivery quantities treated as intake.
- A test-day result presented as today’s milk yield; daily and test-day rows summed together; a median cow SCC presented as bulk tank SCC.
- A score or calculated summary treated as an independent observation.

## Recommendations for growing this standard

- Maintain one public, versioned dictionary for farmers and agents. Add vendor field profiles only from verified versioned documentation or farmer-authorized reviewed examples; do not guess fields by brand. Encourage corrections with fictional rows and cited definitions.
- Reuse the existing project dictionaries, source schemas, field mappings and metric definitions before adding any concept. Publish units, subject/grain, methods, timestamp, scope, compatibility and examples on each entry. Prioritize what farmers actually export: DairyComp, approved meter and collar export documentation, lab results, feed/delivery files. Link to ICAR and government standards as references, not promises of certified equivalence.
- Keep raw-to-canonical mapping distinct from derived metrics and decisions. Metric definitions require numerator/denominator, inclusion/exclusion, period and formula, and separate measured vs estimated outputs. Do not set universal clinical or farm-specific thresholds here.
- Let the farmer’s agent make a portable mapping sheet for their own report. Keep the mapping and real values private to the authorized environment. Reuse confirmed mappings for the same schema version; review when field definitions or device firmware change.
- Build conformance examples around bad interpretations, not just happy-path definitions. The public dictionary helps any farmer interpret their own supplied data; the private service provides maintained integrations, calibrated predictions, cross-source reconciliation and validated outcomes.

This is a proposed semantic contract for agent use, not a new database schema or a claim that the current importer handles all measurements. The existing event vocabulary and code remain unchanged. The [machine-readable dictionary](farm-data-dictionary.json) contains initial definitions and citations.
