# Identity Schemes

Every way the world names one cow, and what each name is allowed to
do.

A cow accumulates identifiers the way a person does: an official
number, a tag in her ear, a number painted on her side, a name in
the parlor, a code in a lab file. Software that treats any one of
them as simply "her ID" will eventually merge two cows into one or
split one cow into two. This page declares the schemes we recognize
and the rules each one lives under.

## The 14 schemes

| Scheme | What it is |
| --- | --- |
| `ain840` | US Animal Identification Number, the 840 number: the official US individual ID. |
| `iso11785_rfid` | The electronic ID read from her RFID tag or implant, ISO 11785 communication over ISO 11784 coding. |
| `herdbook_number` | Her lifetime number in a breed herdbook. |
| `registration` | Her breed association registration number. |
| `barn_number` | The number the farm itself uses day to day. Farm-scoped, and reused: when a cow leaves, her number can go to another cow. |
| `responder_number` | The number of the collar, ear sensor, or bolus she wears. It belongs to the device, and devices move between cows. |
| `management_tag` | A management tag number the farm assigns for its own sorting and handling. |
| `visual_tag` | The number on the tag a human reads by eye. A visual tag alone does not establish an RFID identity. |
| `interbull_id` | Her Interbull identifier, the key the international evaluation world joins on. |
| `naab_code` | A NAAB code, the stud and sire coding used for AI bulls. |
| `genotype` | Her genotype identity: the sample-based identity a lab resolves from her own DNA. |
| `sample_sequence` | A lab sample sequence identifier, the key on a sample before it resolves to an animal. |
| `study_id` | An identifier inside a named research study. It means something only inside that study's scope, and the scope travels with it. |
| `eu_bovine_passport` | The EU bovine passport identifier, exchanged between member systems under the EU rules. |

## The rules

**A link is a claim, never a merge.** Every identifier above, when
it is attached to a cow, is recorded as a link with a basis (an RFID
read, a genotype match, a registration number, a multi-field match,
a human recognizing her) and a confidence: confirmed, probable, or
unresolved. Two records become one cow only on an official scheme
match or a confirmed link. Everything else proposes; a human or a
second independent signal disposes.

**Farm-local numbers never merge across sources.** A barn number, a
management tag, a name: these are for display and for matching
inside the one farm that issued them. The same official identifier
in the same scheme resolves two records to one animal. A barn
number alone never does.

**Links expire.** Barn numbers are reused and collars move. Every
link carries the period it was valid for, and an expired link is
history, not a current claim.

**Conflicts raise, never overwrite.** If two sources attach
conflicting official identifiers to one cow, the conflict is
recorded and named. Nothing silently picks a winner.

**A display name is never a key.** Names are chosen for humans.
They repeat across herds and change when a farmer changes his mind.
Any join that needs a name to work is refused.

See also [`animal-key.md`](animal-key.md) for the working key used
inside one herd's record.
