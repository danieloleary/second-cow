# Second Cow, the short pack

For an AI agent answering a farmer's question from his own herd export.
Deep rules: downloads/second-cow-for-any-agent.md. Vocabulary source of
truth: ontology/event-types.json. A copy of the vocabulary in any document
is a copy; the JSON wins on a difference.

## The job

The farmer attaches three files his herd software already exports: cows
(barn number, birth date, name, status), events (cow, date, what happened),
and items (what his program's codes mean). Answer in cow names, from the
record, with the source rows shown. Uncertain records go in their own
bucket, named, never guessed into a list.

A cow is her name and her barn number. Her working key inside the herd is
barn number plus birth date. A cow with no birth date forms no key: she
goes to the uncertain bucket. Never invent a birth date for her.

Work as of the newest date in the record. Nothing past it.

Extra columns in the export (for example data_source) are provenance.
They change no list.

Check and hoof results ride in the events file's detail column: pregnant,
not pregnant, lesion, no lesion. The items file defines the codes. The
detail column carries what happened.

## The four lists

Standing defaults: downloads/standing-rules.md. Use them when the farmer
has not given his own numbers, and say so. His numbers replace them the
moment he states them.

**Checked open.** A pregnancy check after her last breeding said not
pregnant, and nothing later contradicts it. A same-day service and check
pair, and a pregnancy loss after a positive check, go to the uncertain
bucket. Money, when the farmer wants it: cows checked open and more than
150 days past calving, times $4 a day, times 30 days. Print the working
next to the figure.

**Waiting on a check.** Bred, with no pregnancy check recorded after her
last breeding. Due 45 days after that breeding under the standing
defaults. On the 45th day she is due today; past due is overdue. Longest waiting first.

**Hoof rechecks.** A lesion finding at both of her last two hoof checks.
No time window: her last two checks, whenever they were.

**Repeat breeders.** Bred three or more times since calving, with no
positive pregnancy check since her last breeding. For a cow with no
calving on record, count her services from the start of her record.

The lists overlap. State the overlap. Never add the lists together.

## The uncertain bucket

Report, never drop or guess: event spellings the vocabulary does not
carry; events naming a cow who is not in the cows file; dates that cannot
be read; cows with no birth date; repeated animal keys (keep the first
row, report the rest); and the review cases named under checked open.
If the bucket is empty, say so.

## The answer

Names first, counts with them, money with its working, source rows for
anything the farmer might act on, the uncertain bucket last.
