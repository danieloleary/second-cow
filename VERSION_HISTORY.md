# Version history

The code and the vocabulary have different version boundaries.
Every example is synthetic unless separately and explicitly sourced.

| Version or checkpoint | Contract | Verification |
|---|---|---|
| Dictionary 0.3 candidate | Farmer-language concepts with explicit grain, unit, sample scope and source date convention. | Package parity and synthetic date regressions; no change to event IDs. |
| 2026-12-30 skill 0.1 candidate | Instruction-only Second Cow portable skill, bundled ontology and source mapping, plain chat fallback. | Package and source consistency checks; synthetic exercise, not cross-model validation. |
| 2026-12-29 candidate | Local coverage and lifecycle review gate; portable herd-history JSON schema 1.0; event vocabulary 0.3 (same 30 canonical types and 74 accepted spellings, clearer evidence semantics); standards crosswalk (59 relationships across five source families). | 65 unit tests, 10 certification cases and 31 pinned ICAR schema references checked; no farm validation or regulatory certification. |
| [8ae8063](https://github.com/danieloleary/second-cow/commit/8ae8063da02b72d5eedfb895d9c3ed8da4265f48) | Initial DairyComp importer, status and worklist; vocabulary 0.2. | Prior synthetic fixtures and reference outputs. |

For exact changes and backward-compatibility notes, see the
[changelog](CHANGELOG.md). The candidate is not a released tag.
