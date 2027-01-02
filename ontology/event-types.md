# Event Types

One herd program records a breeding as "Insemination," another as
"service" and a third as "bred." A reader that looks for just one
word can miss thousands of breedings without reporting an error.

## How to match an event

Keep the original spelling in the record. When reading it, ignore
case and any whitespace at either end. Look up the spelling in the table.
If there's no match, mark it unmapped and list it in every report
that uses the record. Never guess the closest match.

[The JSON file](event-types.json) defines 30 canonical types and 75
accepted spellings. If this page disagrees with the JSON, follow
the JSON and fix the page in the same change.

## The JSON format

The file contains one object.

- `name` and `version` identify the vocabulary. Change the version
  whenever you add, edit or remove a type or spelling. Tools can
  then use the version they were tested with.
- `date` gives the date of this version.
- `note` explains the matching rule.
- `canonical_count` and `spelling_count` let you check that the file
  is complete.
- `event_types` lists the events. Each entry has four fields.
  - `canonical` gives the shared name.
  - `meaning` defines the event.
  - `standards_family` groups events by the recording standards
    they relate to. It doesn't change the definition.
  - `accepted_spellings` lists all known spellings for the event,
    including the canonical name.

- `standing_defaults` gives the public list and estimate inputs. The
  pregnancy check clock starts at service. It schedules an exam.
- `pregnancy_check_results` gives the two accepted results in the
  events file's `detail` column.

## The 30 canonical types

| Canonical type | What it means | Accepted spellings |
| --- | --- | --- |
| `service` | The record shows she was bred by artificial insemination or natural service. | `ai_service`, `bred`, `breeding`, `insemination`, `service` |
| `hoof_inspection` | Someone examined her hooves and may have recorded a lesion. | `hoof_exam`, `hoof_inspection` |
| `calving` | She calved and started a new lactation. | `calving`, `fresh` |
| `pregnancy_check` | A pregnancy exam was recorded. Only a clear result can support pregnant or checked open. | `ok not pregnant`, `open`, `pd (+)`, `preg`, `preg check`, `preg_check`, `pregnancy_check`, `pregnancy_diagnosis` |
| `exit` | She left the herd through sale, culling or other removal. | `cull`, `exit`, `removal`, `sold` |
| `diagnosis` | The recorded diagnosis has no more specific type in this table. | `diagnosis` |
| `heat` | The record shows she was in heat (estrus), whether or not she was bred. | `estrus`, `heat`, `oestrus` |
| `dry_off` | Milking stopped for this lactation and her dry period began. | `dry`, `dry off`, `dry_off` |
| `birth` | The calf was born. Her own record starts here. | `birth` |
| `entry` | A purchased animal or a homebred heifer joined the herd. | `entry` |
| `pen_move` | She changed pens or management groups. | `change group`, `move`, `pen_move`, `toclose` |
| `death` | She died on the farm. | `death`, `died` |
| `abortion` | Her pregnancy ended early and the farm recorded an abortion. | `abort`, `abortion` |
| `pregnancy_loss` | The farm learned she had lost a confirmed pregnancy. | `pregnancy_loss` |
| `do_not_breed` | The farm recorded a decision not to breed her. This is not a pregnancy result. | `dnb`, `do_not_breed`, `not for insemination`, `not for lnsemination` |
| `treatment` | She received treatment. | `treated`, `treatment` |
| `hoof_trim` | Someone trimmed her hooves. A trim alone tells you nothing about lesions. | `hoof_trim`, `hooftrm`, `trim` |
| `milking` | The record shows a milking. | `milking` |
| `robot_visit` | She visited the milking robot. Count refused, incomplete and failed visits too. | `failed`, `incomplete`, `milked`, `refused`, `robot_visit` |
| `test_day` | Her milk was weighed and sampled for components, as on a DHIA test day. | `test_day` |
| `weighing` | She was weighed. | `weigh_day`, `weighing` |
| `vaccination` | She received a vaccine. | `vacc`, `vaccination` |
| `hoof_bath` | She went through the hoof bath. | `bath`, `hoof_bath` |
| `diagnostic_test` | Someone ran a test, such as a culture. This event records the test itself. The result is separate. | `culture`, `diagnostic_test` |
| `mastitis_case` | A case of mastitis was diagnosed. | `mastit`, `mastitis_case` |
| `metritis_case` | A case of metritis was diagnosed. | `metritis_case` |
| `displaced_abomasum` | A displaced abomasum was diagnosed. | `displaced_abomasum`, `lda` |
| `retained_placenta` | A retained placenta was diagnosed. | `retained_placenta`, `rp` |
| `milk_fever` | Milk fever (hypocalcemia) was diagnosed. | `milk_fever`, `milkfv` |
| `ketosis_case` | A case of ketosis was diagnosed or recorded as an episode. | `clinical_ketosis`, `ketosis_case`, `ketosis_episode` |

## Pregnancy check results

January 2, 2027, vocabulary 0.5. Read the result with case and outer
spaces ignored. `pregnant` is positive. `not pregnant` is negative.
An event code like `open` or `pd (+)` identifies the exam. The result
comes from the detail. A missing, unfamiliar or conflicting result
leaves the check for review.

## From an event to a report

An event type identifies what was recorded, not what a cow needs today.
See [how to read the evidence](record-to-status.md) for unknown results,
identity conflicts and episode boundaries.

## Counting lesions and vaccinations

To tell whether a lesion came back, compare the findings from
successive hoof inspections. Neither an inspection nor a trim
alone tells you a lesion was present. Using one code for both can
hide repeat lesions.

Some systems file vaccinations under treatments. We give vaccines
their own event type so you can count them separately.

## Unmapped DairyComp terms

Six names still lack agreed public definitions. Leave HOSP, WELL,
CHECK, KETONE, WRAP and UTERUS visibly unmapped. What does CHECK
examine? Does WRAP mean a treatment? If your system defines any
of these terms, propose the definition in a pull request.
