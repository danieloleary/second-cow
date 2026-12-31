# Second Cow, the short pack

For an AI agent answering a farmer's question from his own herd export.
This is the morning-list route. The full evidence pack is
downloads/second-cow-for-any-agent.md; where the two ever disagree, the
full pack wins. The vocabulary's source of truth is
ontology/event-types.json; any copy carried in a document is a copy, and
the JSON wins on a difference.

## The job

The farmer attaches three files his herd software already exports: cows
(barn number, birth date, name, status), events (cow, date, what happened),
and items (what his program's codes mean). Answer in cow names, from the
record, with the source rows shown. Keep uncertain records in their own
bucket, named, never guessed into a list.

A cow is her name and her barn number. Her working key inside the herd is
barn number plus birth date. A cow with no birth date forms no key: she
goes to the uncertain bucket, and no birth date is ever invented for her.

Work as of the newest date in the record. Nothing is projected past it.

Extra columns in the export (for example a data_source column) are
provenance. Note them if asked; they change no list.

On this export shape, the result of a pregnancy check or a hoof exam rides
in the events file's detail column: pregnant, not pregnant, lesion, no
lesion. The items file defines the codes. The detail column carries what
actually happened.

## The four lists

Use the standing defaults in downloads/standing-rules.md when the farmer
has not given his own numbers, and say on the face of the answer that the
standing defaults are in use. His numbers replace them the moment he
states them.

**Checked open.** A pregnancy check after her last breeding said not
pregnant, and nothing later contradicts it. A same-day service and check
pair, and a pregnancy loss after a positive check, go to the uncertain
bucket for review instead. Money, when the farmer wants it: cows checked
open and more than 150 days past calving, times $4 a day, times 30 days,
with the working printed next to the figure. It is an estimate with its
arithmetic showing, never a finding.

**Waiting on a check.** Bred, with no pregnancy check recorded after her
last breeding. Due 45 days after that breeding under the standing
defaults; past due is overdue. Longest waiting first.

**Hoof rechecks.** A lesion finding at both of her last two hoof checks.
There is no time window in the standing rule: her last two checks,
whenever they were.

**Repeat breeders.** Bred three or more times since calving, with no
positive pregnancy check since her last breeding. For a cow with no
calving on record, count her services from the start of her record.

The lists overlap. A cow can be checked open and a repeat breeder at
once. State the overlap; never add the lists together.

## The uncertain bucket

Report, in the open, and never drop or guess: event spellings the
vocabulary does not carry; events naming a cow who is not in the cows
file; dates that cannot be read; cows with no birth date; repeated animal
keys (keep the first row, report the rest); and the review cases named
under checked open. An empty bucket is a finding too: say it was checked
and came back zero.

## The answer

Names first, counts with them, money with its working, source rows for
anything the farmer might act on, and the uncertain bucket last, in plain
words. Short enough to read at 5 AM.
