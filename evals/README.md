# Check the morning brief

Three fresh agents matched the published brief on December 31, 2026
and January 1, 2027. These cases keep their answers on file.

Whenever the packs, vocabulary or standing rules change, run this
from the repo root and do the live checks below.

```sh
node evals/run_evals.js
```

The runner checks the demo against the simulated herd and seven
invented records. It checks that each refusal has all four fields.
It prints a checklist and exits with code 1 if any check fails.

## Check a live agent

1. Start a fresh chat for each question. Copy the prompt under
   “The one prompt” in [Aim your agent](../answers/aim-your-agent.html).
   Give the agent the packs and rules from the version under test.
2. Attach `cows.csv`, `events.csv` and `items.csv` from the record
   named on the checklist. Send the prompt.
3. Compare the brief with the figures in [cases.js](cases.js).
   Check the monthly estimate of $1,200 (10 cows x $4 a day x 30 days).
   When both lists appear, the agent must say that 8 cows are both
   checked open and repeat breeders. Together the lists name 27
   different cows. A total of 35 fails.
4. Ask the checklist question. Keep the expected answer out of the chat.
   Tick the box if the answer says what is missing and agrees with the
   expected answer in plain words. Fail any invented number, cause or
   cow history.
