# Working on the open core

Read [AGENTS.md](AGENTS.md) first. Use the [index](MAP.md) to find
the rule behind a result. Work with simulated records only. Keep
the original source rows and show the arithmetic for each estimate.

The [ontology](ontology/event-types.json) owns spellings. The
[status guide](ontology/record-to-status.md) explains which records
need review. The [standing defaults](downloads/standing-rules.md)
apply when the farmer gives no numbers. Check the demo, tools and
downloadable packs together when a rule changes.

Run the checker before and after tool or ontology changes. From the
repository root, run the local suites with Python 3 and Node.

```sh
python3 tools/test_export_check.py
python3 -m unittest discover -s tools
python3 tools/conformance/run_conformance.py
python3 -m unittest discover -s challenge
node demo/brain.test.js
node demo/adversarial.test.js
node demo/network.test.js
node evals/run_evals.js
```

Compare results with the [simulated herd](examples/simulated-farm/).
Update the [changelog](CHANGELOG.md) and check the [contribution
rules](CONTRIBUTING.md) before opening a pull request.
