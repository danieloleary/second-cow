"""Compare the public ontology with a reader's canonical names and spelling map."""

import argparse
import sys
from pathlib import Path

if __package__:
    from .export_check import load_vocabulary, read_ontology
else:
    from export_check import load_vocabulary, read_ontology


def differences(names, spellings):
    public = read_ontology()
    expected = {entry["canonical"] for entry in public["event_types"]}
    mapping = load_vocabulary()
    for name in sorted(expected - set(names)):
        yield f"Missing canonical type: {name}"
    for name in sorted(set(names) - expected):
        yield f"Extra canonical type: {name}"
    for word in sorted(mapping.keys() | spellings.keys()):
        if mapping.get(word) != spellings.get(word):
            yield f"{word!r}: expected {mapping.get(word)!r}, got {spellings.get(word)!r}"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="Source directory containing cow_factory")
    args = parser.parse_args()
    sys.path.insert(0, str(args.source.resolve()))
    from cow_factory.cowlayer.schema import EVENT_TYPES
    from cow_factory.cowlayer.vocabulary import canonical_event_type, CANONICAL_EVENT_TYPES

    words = {word for group in CANONICAL_EVENT_TYPES.values() for word in group}
    actual = {word: canonical_event_type(word) for word in words}
    errors = list(differences(EVENT_TYPES, actual))
    for error in errors:
        print(error)
    return bool(errors)


if __name__ == "__main__":
    sys.exit(main())
