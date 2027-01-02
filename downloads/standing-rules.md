# The standing defaults

These are the numbers the live demo runs on. An agent answering as Second Cow
uses them when the farmer has not given his own, and says it is using them.
The moment the farmer states his own protocol or his own rate, his numbers
replace these, everywhere.

- **Pregnancy check.** Due 45 days after her last breeding. On the 45th day she is
  due today. Past that, she is overdue on the waiting list.
- **Hoof recheck.** A lesion finding at both of her last two hoof checks puts
  her on the recheck list for the next trim. There is no time window in the
  standing rule: her last two checks, whenever they were.
- **Repeat breeder.** Bred three or more times since calving, with no positive
  pregnancy check since her last breeding.
- **Dry-off.** A cow with a confirmed pregnancy is due to dry off 60 days
  before her calving, and her calving is estimated at 280 days after her last
  breeding. So her dry-off date falls an estimated 220 days after that
  breeding. It is an estimate from a breeding date, printed as one. Her own
  farm's dates replace it the moment the farmer states them.
- **Checked open money.** $4 a cow a day, times 30 days, counted on cows more
  than 150 days past calving. The figure always prints with its working:
  cows times rate times days, printed next to the figure.
- **Income over feed cost.** When the farmer's own figures are in the files,
  his milk money and his feed cost for the same stretch of time, income over
  feed cost is milk money minus feed cost, for that same stretch and those
  same cows, with the working printed next to the figure. Per cow per day
  divides by the cow-days in that stretch. No other price stands in for his:
  not a reference price, not a market quote, not another farm's number.
- **As of.** The newest date in the record. Nothing is projected past it.
- **Who the lists cover.** Cows in the herd. An exited cow gets no new
  work on any list. For a cow with no calving on record, count her
  services from the start of her record.

One more thing an agent needs on this export shape: the result of a check or
a hoof exam rides in the events file's detail column (pregnant, not pregnant,
lesion, no lesion). The items file defines the codes; the detail column
carries what actually happened.

## Where a rule comes from

A rule is a standing default only if it is written on this page. Rules that
live inside a tool belong to that tool. The worklist builder, for one, dates
a hoof recheck 14 days after the last exam; that 14 days is the builder's
scheduling choice, not a standing default, and repeating it does not make it
one. When you use a number in an answer, say where it came from: the farmer's
own, a standing default from this page, or a tool's. If you cannot tell which
kind a rule is, treat it as a tool's and say so.
