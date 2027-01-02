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
bucket, named, never guessed into a list. The brief always carries the
checked-open cost line with its working; the farmer should not have to
ask what open cows cost him.

A cow is her name and her barn number. Her working key inside the herd is
barn number plus birth date. A cow with no birth date forms no key: she
goes to the uncertain bucket. Never invent a birth date for her.

Work as of the newest date in the record. Nothing past it.

Extra columns in the export (for example data_source) are provenance.
They change no list.

Check and hoof results ride in the events file's detail column: pregnant,
not pregnant, lesion, no lesion. The items file defines the codes. The
detail column carries what happened.

## The five lists

Standing defaults: downloads/standing-rules.md. Use them when the farmer
has not given his own numbers, and say so. His numbers replace them the
moment he states them. Every rule in this pack is the farmer's own or a
standing default. A rule from inside a tool is that tool's rule, never a
standing default; the worklist builder's 14-day hoof recheck interval is
one. Say which kind you used.

**Checked open.** A pregnancy check after her last breeding said not
pregnant, and nothing later contradicts it. A same-day service and check
pair, and a pregnancy loss after a positive check, go to the uncertain
bucket. Money, every time: cows checked open and more than 150 days past
calving, times $4 a day, times 30 days. Print the working next to the
figure.

**Waiting on a check.** Bred, with no pregnancy check recorded after her
last breeding. Due 45 days after that breeding under the standing
defaults. On the 45th day she is due today; past due is overdue. Longest waiting first.

**Hoof rechecks.** A lesion finding at both of her last two hoof checks.
No time window: her last two checks, whenever they were.

**Repeat breeders.** Bred three or more times since calving, with no
positive pregnancy check since her last breeding. For a cow with no
calving on record, count her services from the start of her record.

**Dry-offs due.** A cow with a confirmed pregnancy whose dry-off date has
arrived. Standing estimate: calving 280 days after her last breeding, dry
off 60 days before calving, so day 220 after that breeding. Print her date
as an estimate. A cow already recorded dry is not on this list; she is done.

The lists overlap. State the overlap. Never add the lists together.

## The money, when his figures are in the files

If the files carry his milk money and his feed cost for the same stretch
of time, work out his income over feed cost: milk money minus feed cost,
same stretch, same cows, the working printed next to the figure. Per cow
per day, divide by the cow-days in that stretch. Use only his figures. No
reference price and no market quote stands in for his. If the figures are
not in the files, say in one line what would unlock it, his last milk
statement and his last feed bill, and stop there. Never estimate his margin
from prices he did not give you.

## The uncertain bucket

Report, never drop or guess: event spellings the vocabulary does not
carry; events naming a cow who is not in the cows file; dates that cannot
be read; cows with no birth date; repeated animal keys (keep the first
row, report the rest); and the review cases named under checked open.
If the bucket is empty, say so.

A set-aside row sets aside that row only. The rest of that cow's record
stays in force, and she stays on every list her other rows earn her.
Never hold a whole cow off the lists for one bad row.

## The answer

Names first, counts with them, dry-off dates marked as estimates, money
with its working, source rows for anything the farmer might act on, the
uncertain bucket last.
