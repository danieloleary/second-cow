# Contributing

The ontology is the open door. Definitions, corrections, and
system-name mappings are welcome from anyone who works with cows:
farmers, vets, trimmers, researchers, vendors, students.

File an issue with the term, your system, and your country. Plain
farm words beat technical ones. If we cannot say it so a tired
farmer understands it at 5 AM, we have not defined it yet.

## The one hard rule

Never attach a real farm export to an issue or a pull request. Not
yours, not anyone's. A farmer's record belongs to the farmer, and
this repository never holds one, in any form. If a definition or
the checker fails on your data, invent a small herd that fails the
same way and send that. Invented cows teach us just as much.

## A good first contribution

The best contribution is a difficult cow: a small invented case
that breaks our dictionary or our checker. Small, named, and
visibly synthetic, like the herds in `tools/fixtures/`.

## If you change code

Run the checker tests before you send it:

```
python3 tools/test_export_check.py
```

The machine-readable vocabulary in `ontology/event-types.json` is
the source of truth for event semantics. If your change touches a
definition, the JSON and the human page move together, in the same
pull request.
