# Event Types

The shared vocabulary for what happened to a cow.

Every herd system writes the same events in its own words. One
system's "Insemination" is another's "service" and a third's "bred."
When software reads those words without a translation table, it does
not report an error. It reports a false absence: no breedings on this
farm, on a farm holding thousands of services. That failure is why
this file exists.

## The rule

A stored record keeps the spelling its own system wrote. Readers
translate through this table. A spelling that is not in the table is
not forced into the nearest type. It stays visibly unmapped, and any
report built on the record names what it could not read instead of
calling the herd quiet.

Matching is case-insensitive and ignores surrounding whitespace.

The machine-readable source of truth is
[`event-types.json`](event-types.json): 30 canonical types, 74
accepted spellings. If this page and the JSON ever disagree, the
JSON wins and the page gets fixed in the same change.

## The JSON format

The file is one object:

- `name` and `version`: the vocabulary's name and version. The
  version moves when a type or spelling is added, changed, or
  removed, so a tool can pin to the table it was tested against.
- `date`: the date of this version.
- `note`: the matching rule, stated for whoever reads the file
  without this page.
- `canonical_count` and `spelling_count`: the counts in this
  version, so a reader can check the file arrived whole.
- `event_types`: the list of types. Each entry carries:
  - `canonical`: the one name this vocabulary uses for the event.
  - `meaning`: what the event means, in the same words as the
    table below.
  - `standards_family`: the family this type sits in, named for
    the standards and recording worlds it maps toward. A grouping
    label, not a second definition.
  - `accepted_spellings`: every spelling a source system is known
    to write for this event, the canonical name included. Matching
    is case-insensitive and ignores surrounding whitespace.

## The 30 canonical types

| Canonical type | What it means | Accepted spellings |
| --- | --- | --- |
| `service` | A breeding. She was inseminated, by AI or a bull service, and the service was recorded. | `ai_service`, `bred`, `breeding`, `insemination`, `service` |
| `hoof_inspection` | Her hooves were examined. A lesion finding may ride on this event. | `hoof_exam`, `hoof_inspection` |
| `calving` | She gave birth and a new lactation opened. | `calving`, `fresh` |
| `pregnancy_check` | A pregnancy examination, with its result. The check that turns a served cow into a confirmed pregnant cow or a checked open cow. | `ok not pregnant`, `open`, `pd (+)`, `preg`, `preg_check`, `pregnancy_check`, `pregnancy_diagnosis` |
| `exit` | An animal left the herd: sold, culled, or removed. The departure itself, whatever the reason. | `cull`, `exit`, `removal`, `sold` |
| `diagnosis` | A diagnosis was recorded, without a more specific home in this list. | `diagnosis` |
| `heat` | She showed heat (estrus) and it was recorded, served or not. | `estrus`, `heat`, `oestrus` |
| `dry_off` | Milking stopped for this lactation. She entered the dry period. | `dry`, `dry off`, `dry_off` |
| `birth` | An animal was born. The calf's own record opens here. | `birth` |
| `entry` | An animal entered the herd: bought in, or a homebred heifer joining the herd. | `entry` |
| `pen_move` | She changed pens or management groups. | `change group`, `move`, `pen_move`, `toclose` |
| `death` | An animal died on the farm. | `death`, `died` |
| `abortion` | A pregnancy ended early and was recorded as an abortion. | `abort`, `abortion` |
| `pregnancy_loss` | A pregnancy that had been confirmed was later found lost. | `pregnancy_loss` |
| `do_not_breed` | She was marked not to be served again. A decision recorded as an event. | `dnb`, `do_not_breed`, `not for insemination`, `not for lnsemination` |
| `treatment` | A treatment was given. | `treated`, `treatment` |
| `hoof_trim` | Her hooves were trimmed. A procedure. A trim by itself does not imply a lesion was found. | `hoof_trim`, `hooftrm`, `trim` |
| `milking` | A milking, recorded as an event. | `milking` |
| `robot_visit` | A milking robot visit, including visits that ended refused, incomplete, or failed. | `failed`, `incomplete`, `milked`, `refused`, `robot_visit` |
| `test_day` | A test day: milk weighed and sampled for components, DHIA style. | `test_day` |
| `weighing` | She was weighed. | `weigh_day`, `weighing` |
| `vaccination` | A vaccination was given. | `vacc`, `vaccination` |
| `hoof_bath` | She went through the hoof bath. | `bath`, `hoof_bath` |
| `diagnostic_test` | A diagnostic test was run, for example a culture. The test, not its result. | `culture`, `diagnostic_test` |
| `mastitis_case` | A case of mastitis was diagnosed. | `mastit`, `mastitis_case` |
| `metritis_case` | A case of metritis was diagnosed. | `metritis_case` |
| `displaced_abomasum` | A displaced abomasum was diagnosed. | `displaced_abomasum`, `lda` |
| `retained_placenta` | A retained placenta was diagnosed. | `retained_placenta`, `rp` |
| `milk_fever` | Milk fever (hypocalcemia) was diagnosed. | `milk_fever`, `milkfv` |
| `ketosis_case` | A case of ketosis was diagnosed or recorded as an episode. | `clinical_ketosis`, `ketosis_case`, `ketosis_episode` |

## Two splits worth knowing

**Hoof inspection is not hoof trim.** An inspection is an
examination; a lesion finding may ride on it. A trim is a procedure;
it implies nothing about what was found. Systems that write one word
for both make recurrence invisible, so the vocabulary keeps them
apart, and neither one implies a finding by itself.

**Vaccination rides with treatments in some systems.** The
canonical list gives it its own type so a reader can count
vaccinations without guessing which treatments they were.

## Unmapped on purpose

Six DairyComp dictionary names have no canonical home yet, and stay
visibly unmapped rather than guessed: HOSP, WELL, CHECK, KETONE,
WRAP, UTERUS. Each lacks a settled public definition (what CHECK
examines, whether WRAP is a treatment). If your system defines one
of them, that definition, from your farm, is exactly the pull
request this repo wants.
