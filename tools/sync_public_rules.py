"""Refresh the offline packs and static examples from the public ontology."""

import argparse
import io
import re
import sys
import zipfile
from pathlib import Path

if __package__:
    from .export_check import VOCAB_PATH, read_ontology
else:
    from export_check import VOCAB_PATH, read_ontology

ROOT = VOCAB_PATH.parents[1]
SKILL = Path("skills/second-cow")
DOWNLOADS = Path("downloads")


def render():
    data = read_ontology()
    rules = data["standing_defaults"]
    results = data["pregnancy_check_results"]
    check = rules["check_days_after_service"]
    rate = rules["open_dollars_per_day"]
    period = rules["estimate_days"]
    gestation = rules["gestation_days"]
    dry = rules["dry_days"]
    # Keep the date and cost illustrations tied to the same inputs as the demo.
    checks = rules["hoof_checks"]
    repeats = rules["repeat_services"]
    replacements = [
        (r"(?<=Due )\d+(?= days after)", str(check)),
        (r"(?<=check due )\d+(?= days after)", str(check)),
        (r"(?<=the )\d+th day", f"{check}th day"),
        (r"checks at \d+ days", f"checks at {check} days"),
        (r"more than \d+ days; day \d+", f"more than {check} days; day {check}"),
        (r"\d+ days past calving", f'{rules["open_after_calving_days"]} days past calving'),
        (r"\$\d+ (a cow a day|a day|per day)", "$" + str(rate) + r" \1"),
        (r"(?<=times )\d+ days", f"{period} days"),
        (r"(?<=for )\d+ days(?= come)", f"{period} days"),
        (r"(?<=× )\d+ days", f"{period} days"),
        (r"\$[\d,]+ a month", f"${10 * rate * period:,} a month"),
        (r"(?<=days = )\$[\d,]+", f"${10 * rate * period:,}"),
        (r"(?<=calving )\d+ days", f"{gestation} days"),
        (r"(?<=estimated )\d+ days after her last", f"{gestation} days after her last"),
        (r"(?<=estimated at )\d+ days", f"{gestation} days"),
        (r"(?<=off )\d+ days before", f"{dry} days before"),
        (r"(?<=off )\d+ days\n  before", f"{dry} days\n  before"),
        (r"(?<=day )\d+ after that breeding", f"{gestation - dry} after that breeding"),
        (r"(?<=estimated )\d+ days after that", f"{gestation - dry} days after that"),
        (r"(?:three|\d+) or more (times|services)", str(repeats) + r" or more \1"),
        (r"last (?:two|\d+) (hoof )?checks", "last " + str(checks) + r" \1checks"),
        (r"(?<=detail column \()[^,]+, [^,]+,\nlesion",
         f'{results["positive"]}, {results["negative"]},\nlesion'),
    ]
    outputs = {}
    for path in (DOWNLOADS / "standing-rules.md", DOWNLOADS / "second-cow-lite.md",
                 SKILL / "SKILL.md", "index.html", "answers/cost-of-an-open-cow.html",
                 "tools/README.md"):
        content = (ROOT / path).read_text()
        for pattern, value in replacements:
            content = re.sub(pattern, value, content)
        outputs[Path(path)] = content.encode()

    vocabulary = VOCAB_PATH.read_bytes()
    outputs[SKILL / "references/event-types.json"] = vocabulary
    pack = DOWNLOADS / "second-cow-for-any-agent.md"
    original = (ROOT / pack).read_text()
    refs = original.index("## Bundled reference: references/exports.md")
    start = original.index("## Bundled reference: references/event-types.json")
    end = original.index("```", original.index("```json", start) + 7)
    intro = outputs[SKILL / "SKILL.md"].decode().replace(
        "# Second Cow\n", "# Second Cow\n\nThe named references below are embedded in this same document. "
        "No separate files are required.\n")
    intro = intro.replace("Say which kind of rule you used.", "Say which kind of rule you used. "
                          "The short route through this pack is `downloads/second-cow-lite.md`.")
    outputs[pack] = (intro.rstrip() + "\n\n" + original[refs:original.index("```json", start)]
                     + "```json\n" + vocabulary.decode() + original[end:]).encode()

    archive = io.BytesIO()
    with zipfile.ZipFile(archive, "w", zipfile.ZIP_DEFLATED) as bundle:
        for path in sorted((ROOT / SKILL).rglob("*")):
            if path.is_file():
                key = path.relative_to(ROOT)
                entry = zipfile.ZipInfo(str(key.relative_to("skills")))
                bundle.writestr(entry, outputs.get(key, path.read_bytes()), zipfile.ZIP_DEFLATED)
    outputs[DOWNLOADS / "second-cow-skill.zip"] = archive.getvalue()
    return outputs


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    stale = []
    for path, content in render().items():
        if (ROOT / path).read_bytes() != content:
            if args.check:
                stale.append(str(path))
            else:
                (ROOT / path).write_bytes(content)
    if stale:
        sys.exit("Refresh with tools/sync_public_rules.py: " + ", ".join(stale))


if __name__ == "__main__":
    main()
