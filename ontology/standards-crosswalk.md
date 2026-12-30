# Standards crosswalk: what fits and what doesn't

Reviewed December 29, 2026. The [machine-readable crosswalk](standards-crosswalk.json)
has 59 mappings, including every one of our 30 event types against ICAR ADE.
It is a map for future adapters, not a government submission format,
official certification, standards compliance assertion or a data access grant.

## Five authorities and uses

| Source | Reference | Use in Second Cow |
| --- | --- | --- |
| ICAR Animal Data Exchange (ADE) | [v1.5.1, 2025-12-10](https://github.com/adewg/ICAR/tree/v1.5.1), commit `2448ee272378fe907cad04a0056225c63b2e0a4c` | The first choice for an interoperable animal, event and result model. |
| ICAR milk recording | [Section 2 overview, June 2023](https://www.icar.org/Guidelines/02-Overview-Cattle-Milk-Recording.pdf) | Define milk measurements, recording methods and lactation boundaries. |
| United States, USDA APHIS | [9 CFR Part 86](https://www.ecfr.gov/current/title-9/chapter-I/subchapter-C/part-86), [2024 final rule, 89 FR 39540](https://www.federalregister.gov/documents/2024/05/09/2024-09717/use-of-electronic-identification-eartags-as-official-identification-in-cattle-and-bison), effective November 5, 2024 | Official identity and applicable interstate movement documentation. |
| European Union | [Delegated Regulation (EU) 2019/2035, April 22, 2026 consolidation](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02019R2035-20260422), Arts. 38, 42, 44 | National databases for bovine identities and establishment movements. |
| United States, USDA NASS | [Milk Production and All Milk Prices survey guide](https://www.nass.usda.gov/Surveys/Guide_to_NASS_Surveys/Milk/), [Quick Stats](https://www.nass.usda.gov/Quick_Stats/) | Public aggregate comparison, never a herd or individual cow source. |

ICAR is an international standards organization, not a government.
US traceability evolved from the earlier NAIS effort; the
[2011 APHIS rule proposal](https://www.aphis.usda.gov/sites/default/files/Proposed%20Rule.pdf)
explains the shift. The operative federal framework is Part 86 (2013,
amended in 2024), not the historic NAIS user guide. It deals with
applicable interstate movements and identification. It is not a
requirement that every cow send every farm event to a federal database.

In the EU, the competent authorities maintain their bovine databases.
The European Commission's [TRACES animal movement guidance](https://food.ec.europa.eu/animals/live-animal-movements/bovine-animals_en)
describes official certificates for applicable cross-border movements.
TRACES is not a public individual-cow event API or a substitute for
a farm's own milk recording history.

## How to read the map

- **exact:** the specified identifier, fact or occurrence has the same
  meaning within the stated scope. This does not mean the whole local
  CSV row is a valid upstream record.
- **partial:** related concepts with extra qualifications, fields or
  some loss of meaning. Don't automatically convert.
- **unknown:** we haven't established a safe mapping.
- **not_applicable:** the target doesn't describe this kind of fact.

Each JSON row has an authority, locator (and direct schema URL when
available), relation and limit. Missing rows mean no mapping was assessed.
Do not use these relationships to silently extend accepted source
spellings or change the [local vocabulary](event-types.json).

## Concrete examples

| Local observation | Candidate target | Boundary |
| --- | --- | --- |
| `ain840` | ICAR `usa.ain`, USDA AIN | Only a verified official identifier. A barn number is not one. |
| `iso11785_rfid` | ICAR `std.iso.11785` | A device code does not prove assignment or regulatory approval. |
| `pregnancy_check` | ICAR `icarReproPregnancyCheckEventResource` | Occurrence matches. Outcome is separate. Its result enum distinguishes `Empty`, `Pregnant`, `Multiple` and `Unknown`. Do not collapse an unknown to Empty. |
| `service` | ICAR `icarReproInseminationEventResource` | Method required. A bare `BRED` doesn't distinguish artificial insemination from natural service. |
| `calving` | ICAR `icarReproParturitionEventResource` | ICAR's milk recording criteria can classify a parturition as abortion without opening a lactation. Local FRESH is not independently verified evidence of a qualifying birth. |
| `exit` | APHIS applicable interstate movement / EU establishment departure | A sale or herd exit is not necessarily transit. Need official identity, source/destination and movement evidence. |
| `pen_move` | ICAR animal-set membership | Can describe a management group change. Not an official movement between farms. |
| `mastitis_case` | ICAR diagnosis resource | Verify the diagnosis code against the named code list (e.g. [ICAR Central Health Key](https://www.icar.org/guidelines/icar-central-health-key/)); no code assignment from the English word. |
| Milk per cow | NASS monthly milk yield per cow | Match population, units, period and denominator. Published survey aggregates cannot prove any individual result. |

## What to build next

1. **Identity and locations.** Use typed, source-scoped IDs with evidence
   and validity dates. Add verified official animal IDs, establishment
   IDs, and movements with both locations and occurrence dates. Never
   mint government IDs. Preserve the local barn number and birth date.
2. **ICAR event adapters.** Carry source event ID, scheme, original
   values, observed date/time (and precision), recording method and
   result. ADE uses RFC3339 timestamp fields: a source date alone cannot
   provide UTC event time. Test exact outputs with synthetic records
   against a pinned schema; unsupported records remain held. In particular,
   do not invent positive pregnancy, milk weights, medicine or sire.
3. **Milk measurements and health codes.** Introduce separate typed
   measured values (with unit and method), estimated values (with method),
   and curated diagnosis/procedure code mappings. Dates and parent
   links cannot substitute for those facts.
4. **Statistical comparator.** Start with a local or downloaded NASS
   aggregate, specifying geography, measure, period, unit and release.
   NASS [publishes aggregate statistics and protects producer responses](https://www.nass.usda.gov/Newsroom/archive/2025/09-24-2025.php).
   Do not attempt individual joins, farm benchmarking from mismatched
   denominators, or reconstruction of suppressed records.

## Validate the reference map

Run `python3 ontology/check_standards_crosswalk.py` from the repo root.
To verify the named ICAR schemas and fields too, supply an existing
checkout at the pinned commit with `--icar-dir /path/to/ICAR`.
This checks references, not full ADE serialization or compliance.

No real farm data, traceability submissions, API integrations, uploads,
or clinical validation were needed to build this crosswalk. The current
local CSV reader does not produce an ADE payload or a regulatory filing.
