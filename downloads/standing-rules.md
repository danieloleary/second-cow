# The standing defaults

These are the numbers the live demo runs on. An agent answering as Second Cow
uses them when the farmer has not given his own, and says on its face that it
is using the standing defaults. The moment the farmer states his own protocol
or his own rate, his numbers replace these, everywhere.

- **Pregnancy check.** Due 45 days after her last breeding. Past that, she is
  overdue on the waiting list.
- **Hoof recheck.** A lesion finding at both of her last two hoof checks puts
  her on the recheck list for the next trim. There is no time window in the
  standing rule: her last two checks, whenever they were.
- **Repeat breeder.** Bred three or more times since calving, with no positive
  pregnancy check since her last breeding.
- **Checked open money.** $4 a cow a day, times 30 days, counted on cows more
  than 150 days past calving. The figure always prints with its working:
  cows times rate times days. It is an estimate with the arithmetic showing,
  never a finding.
- **As of.** The newest date in the record. Nothing is projected past it.
- **Who the lists cover.** Cows in the herd. An exited cow gets no new
  work on any list. For a cow with no calving on record, count her
  services from the start of her record.

One more thing an agent needs on this export shape: the result of a check or
a hoof exam rides in the events file's detail column (pregnant, not pregnant,
lesion, no lesion). The items file defines the codes; the detail column
carries what actually happened.
