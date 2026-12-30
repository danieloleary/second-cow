"""Check the public map, optionally against an existing pinned ICAR checkout.

    python3 ontology/check_standards_crosswalk.py
    python3 ontology/check_standards_crosswalk.py --icar-dir /path/to/ICAR

No farm records or network access. This checks references, not compliance.
"""
import argparse
import json
import re
import subprocess
from pathlib import Path

HERE = Path(__file__).resolve().parent
PIN = "2448ee272378fe907cad04a0056225c63b2e0a4c"
RELATIONS = {"exact", "partial", "unknown", "not_applicable"}


def load(path):
    return json.loads(path.read_text(encoding="utf-8"))


def check(icar_dir=None):
    data = load(HERE / "standards-crosswalk.json")
    vocab = load(HERE / "event-types.json")
    events = {"event:" + e["canonical"] for e in vocab["event_types"]}
    ids = set(re.findall(r"^\| `([^`]+)` \|", (HERE / "identity-schemes.md").read_text(), re.M))
    ids = {"identity:" + identity for identity in ids}
    fields = {"field:event_date", "field:pregnancy_result", "field:animal_identifier", "field:birth_date"}
    metrics = {"metric:milk_production", "metric:milk_cows", "metric:milk_per_cow"}
    allowed = events | ids | fields | metrics
    seen = set()
    ade = set()
    verified = 0
    for source in data["sources"].values():
        assert all(source[k] for k in ("authority", "version", "url", "kind"))
        assert source["url"].startswith("https://")
    if icar_dir is not None:
        commit = subprocess.check_output(["git", "-C", str(icar_dir), "rev-parse", "HEAD"], text=True).strip()
        assert commit == PIN, f"ICAR checkout has {commit}; expected {PIN}"
    for row in data["mappings"]:
        assert row["local"] in allowed, row
        assert row["source"] in data["sources"], row
        assert row["relationship"] in RELATIONS, row
        assert all(row[k] for k in ("target", "locator", "limit")), row
        key = (row["local"], row["source"])
        assert key not in seen, key
        seen.add(key)
        if row["source"] != "icar_ade":
            continue
        ade.add(row["local"])
        if row.get("url"):
            assert f"/blob/{PIN}/" in row["url"], row
        if icar_dir is not None and row.get("schema_path"):
            schema = load(icar_dir / row["schema_path"])
            properties = set(schema.get("properties", {}))
            for parent in schema.get("allOf", []):
                properties.update(parent.get("properties", {}))
            assert set(row.get("schema_fields", [])) <= properties, row
            verified += 1
    assert events <= ade, "Every local event requires at least an assessed ADE relationship."
    print(f"{len(seen)} scoped crosswalk rows, all {len(events)} event types, {len(data['sources'])} source families.")
    if icar_dir is not None:
        print(f"{verified} pinned ICAR schema references checked locally.")
    else:
        print("ICAR checkout not supplied; external schema references not rechecked.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--icar-dir", type=Path)
    check(parser.parse_args().icar_dir)
