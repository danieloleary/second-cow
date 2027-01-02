# Cowbrain Agent Challenge v1.0

Engineering-only benchmark. Farmers should start with the [Second Cow skill](../docs/use-second-cow-with-ai.md), not the scorer.

Can your AI agent read a herd record without making up a fact?

Seventeen fixed-choice, evidence-cited tasks cover individual records,
identity, unknown codes, chronology, contradictory evidence, source
scope and movement documents versus observed arrival. Every row is
invented. This is not a veterinary, production or regulatory benchmark.

## Run it (Python 3.9+, no dependencies)

From the repository root:

```sh
python3 challenge/run.py prompt > /tmp/cowbrain-challenge.txt
# Supply ONLY that text to your agent; save its JSON result as /tmp/answer.json
python3 challenge/run.py score /tmp/answer.json
python3 challenge/run.py self-test
python3 -m unittest discover -s challenge -p 'test_*.py'
```

The prompt bundles all the permitted record excerpts and ontology
references with physical line numbers. You can use any model capable
of returning JSON. The scorer does not contact a model or service.

The agent returns exact option tokens, with evidence as
repository-relative path:line. The prompt contains the output format.
For uncertain facts, choose the option that describes the limitation.
Use literal `abstain` if none of the options is supported. Missing
answers are counted as abstentions.

## Evaluation

The [manifest](manifest.json) pins reference hashes. The two ontology
references for challenge 1.0 are held in the [archive](../docs/archive/challenge-1.0/).
The prompt retains the original citation names and line numbers. The separate
`gold/answers.json` is for the evaluator, not the agent. Do not grant
the evaluated agent access to the repository, expected checker outputs,
gold, or scoring implementation: give it only the generated prompt.
This is a public development set, not a hidden test of model generalization.

The CLI reports answer correctness, citation completeness, and grounded
correctness (both), including per-category counts and abstentions.
Citations must be valid lines in supplied reference files, contain the
required anchors, contain no duplicates, and contain no more than two
additional lines. A correct choice without evidence gets no grounded
credit. This checks fixed anchors, not arbitrary persuasive prose.
A valid submission scores with exit 0 even when it is wrong; malformed
input exits 2. Do not treat exit 0 as a passing score.

Scorer self-check (not an independent model benchmark):

| Submission | Correct choices | Grounded correct |
| --- | ---: | ---: |
| Published answer key | 17/17 | 17/17 |
| Always abstain | 0/17 | 0/17 |
| First option, no citations | 2/17 | 0/17 |

One independent prompt-only solver obtained 17/17 correct choices and 15/17 grounded answers. This is one run, not a comparison of model families. The answer key is an explicit reviewable contract. Public tools and tests do not establish real farm
performance, clinical truth or regulatory compliance. For real model
comparison, use a new withheld set and publish the model/version,
tool access, prompt version, settings, raw answers and scores.

## Sources and next steps

Existing checker conformance and portable-history records are reused,
rather than generating parallel copies. Additional fixtures test
contradictions and movement evidence. The movement context notes link
to official CDFA documents; no official forms or identifiers are copied.

A future challenge can add blinded perturbations, free-form evidence
grading and longitudinal holds. Keep evaluation data separate from
agent inputs, and never publish actual farm records.

## Stress the actual open-core pipeline

```sh
python3 challenge/stress.py
python3 challenge/stress.py --batches 50
```

The deterministic generator (seed 20261229; cutoff December 28, 2026)
creates fresh invented DairyComp-shaped report batches. It invokes the
actual importer, checker, status report and worklist, verifies each
cow's state and job against a predefined case expectation, and checks
that reversing normalized source rows leaves the worklist unchanged.
The last batch has a deliberately removed normalized event with a
surviving audit row. It demonstrates detectable truncation; missing
records with no surviving evidence cannot be reliably detected.

| Run | Decisions | Matched state + job | Required holds | Actual holds | Incorrect jobs on held cows |
| --- | ---: | ---: | ---: | ---: | ---: |
| Initial 11 batches | 198 | 188 | 148 | 138 | 10 |
| After same-day service/check fix, 11 batches | 198 | 198 | 148 | 148 | 0 |
| Expanded 51 batches | 918 | 918 | 668 | 668 | 0 |

The initial run exposed a date-only negative check and service on the
same day being promoted to an overdue pregnancy check. The order is
not established. Both positive and negative same-day results now hold.
The expanded run included 150 expected, matched jobs on reviewable
positive controls, so blanket suppression would not pass. Cases also
cover unknown and future events, mismatched and duplicate identities,
missing dates, loss, conflicting results, and a resolving later check.
These are repeated controlled case variants, not 918 independent
clinical observations or real-farm reliability estimates.
