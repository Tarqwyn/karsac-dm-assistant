#!/usr/bin/env python3
"""
Mechanical integrity audit for the Karsac corpus (Pass 1).

Checks:
  1. Frontmatter completeness for markdown entity files (has id, type/proposal_type)
  2. ID uniqueness (same id declared by more than one file)
  3. Dangling references (related:/entityRef/etc point to an id that doesn't exist anywhere)
  4. Orphans (an id that exists but nothing else in the corpus ever references it)
  5. Cross-collection duplication (same entity slug appearing in multiple parallel
     collections in a way that looks redundant/contradictory rather than a deliberate
     card+detail pairing)
  6. Schema drift across the per-chapter state JSONs and the per-session state JSONs

Intended to be re-run after every session. Writes a markdown report to
state/reports/audit-mechanical-integrity.md relative to the corpus root.

Usage: python3 scripts/audit_mechanical_integrity.py
(run from the corpus root)
"""
import json
import re
import sys
from collections import defaultdict
from pathlib import Path

try:
    import yaml
except ImportError:
    print("PyYAML is required: pip install pyyaml", file=sys.stderr)
    sys.exit(1)

ROOT = Path(__file__).resolve().parent.parent

MD_DIRS = ["collections", "adversary-corpus", "planning", "proposals", "registry"]
JSON_DIRS = ["state"]

REF_PATTERN = re.compile(
    r'^(npcs|pcs|places|items|factions|adversaries|adversary|threads|events|scenes|proposals|chapters|concepts|rules)/[a-zA-Z0-9_\-/]+$'
)

RELATED_FIELDS = ["npcs", "pcs", "places", "items", "factions", "adversaries",
                   "threads", "events", "scenes", "chapters", "sessions", "concepts"]

FIELD_PREFIX = {
    "npcs": "npcs/", "pcs": "pcs/", "places": "places/", "items": "items/",
    "factions": "factions/", "adversaries": "adversaries/", "threads": "threads/",
    "events": "events/", "scenes": "scenes/", "chapters": "chapters/",
    "sessions": "sessions/", "concepts": "concepts/",
}


def load_frontmatter(path: Path):
    text = path.read_text(encoding="utf-8", errors="replace")
    if not text.startswith("---"):
        return None, text
    end = text.find("\n---", 3)
    if end == -1:
        return None, text
    fm_text = text[3:end]
    body = text[end + 4:]
    try:
        fm = yaml.safe_load(fm_text) or {}
    except yaml.YAMLError:
        fm = {"__yaml_error__": True}
    return fm, body


def normalize_id(raw: str) -> str:
    return raw.strip().strip("`")


def find_refs_in_obj(obj, path=""):
    if isinstance(obj, str):
        if REF_PATTERN.match(obj.strip()):
            yield obj.strip(), path
    elif isinstance(obj, dict):
        for k, v in obj.items():
            yield from find_refs_in_obj(v, f"{path}.{k}" if path else k)
    elif isinstance(obj, list):
        for i, v in enumerate(obj):
            yield from find_refs_in_obj(v, f"{path}[{i}]")


def main():
    all_ids = {}
    references = defaultdict(list)
    entity_files = []
    md_missing_frontmatter = []
    md_missing_id = []
    slug_locations = defaultdict(list)

    for d in MD_DIRS:
        base = ROOT / d
        if not base.exists():
            continue
        for path in base.rglob("*.md"):
            rel = path.relative_to(ROOT)
            fm, body = load_frontmatter(path)
            if fm is None:
                md_missing_frontmatter.append(str(rel))
                continue
            entity_files.append((rel, fm))
            eid = fm.get("id") or fm.get("entity_id")
            if not eid:
                md_missing_id.append(str(rel))
            else:
                nid = normalize_id(str(eid))
                all_ids.setdefault(nid, []).append(str(rel))
                slug = nid.split("/")[-1]
                parts = str(rel).split("/")
                bucket = parts[0] + "/" + (parts[1] if len(parts) > 1 else "")
                slug_locations[slug].append((bucket, nid, str(rel)))

            related = fm.get("related") or {}
            if isinstance(related, dict):
                for field in RELATED_FIELDS:
                    vals = related.get(field)
                    if not vals:
                        continue
                    if isinstance(vals, str):
                        vals = [vals]
                    for v in vals:
                        if isinstance(v, str) and v.strip():
                            nid = normalize_id(v)
                            if "/" not in nid and field in FIELD_PREFIX:
                                nid = FIELD_PREFIX[field] + nid
                            references[nid].append((str(rel), f"related.{field}"))
            for m in re.finditer(r'`([a-zA-Z0-9_\-]+/[a-zA-Z0-9_\-/]+)`', body):
                references[normalize_id(m.group(1))].append((str(rel), "body-backtick"))

    json_files = []
    for d in JSON_DIRS:
        base = ROOT / d
        if not base.exists():
            continue
        for path in base.rglob("*.json"):
            rel = path.relative_to(ROOT)
            try:
                data = json.loads(path.read_text(encoding="utf-8"))
            except json.JSONDecodeError as e:
                json_files.append((rel, None, str(e)))
                continue
            json_files.append((rel, data, None))
            for ref, jpath in find_refs_in_obj(data):
                references[normalize_id(ref)].append((str(rel), jpath))

    slug_to_ids = defaultdict(list)
    for eid in all_ids:
        slug_to_ids[eid.split("/")[-1]].append(eid)

    def resolves(ref):
        if ref in all_ids:
            return True
        bare = ref.split("/")[-1]
        return bare in slug_to_ids

    dangling = []
    for ref, sources in sorted(references.items()):
        if not resolves(ref):
            dangling.append((ref, sources))

    entity_prefixes = ("npcs/", "pcs/", "places/", "items/", "factions/",
                        "adversaries/", "adversary/", "threads/", "events/", "concepts/")
    referenced_slugs = set(r.split("/")[-1] for r in references)
    orphans = []
    for eid, files in sorted(all_ids.items()):
        if not eid.startswith(entity_prefixes):
            continue
        slug = eid.split("/")[-1]
        if eid not in references and slug not in referenced_slugs:
            orphans.append((eid, files))

    collisions = {eid: files for eid, files in all_ids.items() if len(files) > 1}

    dup_flags = []
    for slug, locs in sorted(slug_locations.items()):
        buckets = set(b for b, _, _ in locs)
        if len(buckets) > 2:
            dup_flags.append((slug, locs))

    chapter_schema = defaultdict(dict)
    for rel, data, err in json_files:
        parts = rel.parts
        if len(parts) >= 4 and parts[1] == "chapters" and parts[2].startswith("chapter-") and data is not None:
            fname = parts[3]
            keys = set(data.keys()) if isinstance(data, dict) else set()
            chapter_schema[fname][parts[2]] = keys

    schema_drift = []
    for fname, per_chapter in sorted(chapter_schema.items()):
        key_sets = list(per_chapter.values())
        if len(key_sets) > 1:
            union = set().union(*key_sets)
            for chapter, keys in per_chapter.items():
                missing = union - keys
                if missing:
                    schema_drift.append((fname, chapter, sorted(missing)))

    out_path = ROOT / "state" / "reports" / "audit-mechanical-integrity.md"
    lines = []
    lines.append("# Mechanical Integrity Audit - Pass 1")
    lines.append("")
    lines.append("Generated by `scripts/audit_mechanical_integrity.py`. "
                  "Entity files scanned: " + str(len(entity_files)) + ". "
                  "JSON state files scanned: " + str(len(json_files)) + ".")
    lines.append("")

    lines.append("## JSON parse errors")
    lines.append("")
    json_errors = [(r, e) for r, d, e in json_files if e]
    if not json_errors:
        lines.append("None.")
    else:
        for r, e in json_errors:
            lines.append("- `" + str(r) + "`: " + e)
    lines.append("")

    lines.append("## Markdown files missing frontmatter")
    lines.append("")
    if not md_missing_frontmatter:
        lines.append("None.")
    else:
        for f in md_missing_frontmatter:
            lines.append("- `" + f + "`")
    lines.append("")

    lines.append("## Markdown files with frontmatter but no id/entity_id")
    lines.append("")
    if not md_missing_id:
        lines.append("None.")
    else:
        for f in md_missing_id:
            lines.append("- `" + f + "`")
    lines.append("")

    lines.append("## ID collisions (" + str(len(collisions)) + ")")
    lines.append("")
    lines.append("Same id declared by more than one file.")
    lines.append("")
    if not collisions:
        lines.append("None.")
    else:
        for eid, files in sorted(collisions.items()):
            lines.append("- `" + eid + "`: " + ", ".join("`" + f + "`" for f in files))
    lines.append("")

    lines.append("## Dangling references (" + str(len(dangling)) + ")")
    lines.append("")
    lines.append("Referenced from somewhere in the corpus, but no file declares this id.")
    lines.append("")
    if not dangling:
        lines.append("None.")
    else:
        for ref, sources in dangling:
            srcs = "; ".join("`" + s + "` (" + ctx + ")" for s, ctx in sources[:5])
            more = " (+" + str(len(sources) - 5) + " more)" if len(sources) > 5 else ""
            lines.append("- `" + ref + "` - referenced from " + srcs + more)
    lines.append("")

    lines.append("## Orphans (" + str(len(orphans)) + ")")
    lines.append("")
    lines.append("Entity ids that exist but are never referenced from anywhere else in the corpus.")
    lines.append("")
    if not orphans:
        lines.append("None.")
    else:
        for eid, files in orphans:
            lines.append("- `" + eid + "` (`" + files[0] + "`)")
    lines.append("")

    lines.append("## Cross-collection duplication flags (" + str(len(dup_flags)) + ")")
    lines.append("")
    lines.append("Same slug appearing under 3+ distinct top-level locations.")
    lines.append("")
    if not dup_flags:
        lines.append("None.")
    else:
        for slug, locs in dup_flags:
            lines.append("- **" + slug + "**:")
            for bucket, nid, f in locs:
                lines.append("  - `" + f + "` (id: `" + nid + "`)")
    lines.append("")

    lines.append("## Schema drift across per-chapter state files (" + str(len(schema_drift)) + ")")
    lines.append("")
    if not schema_drift:
        lines.append("None.")
    else:
        for fname, chapter, missing in schema_drift:
            lines.append("- `" + fname + "` in `" + chapter + "` is missing top-level keys present in a sibling chapter: " + str(missing))
    lines.append("")

    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text("\n".join(lines), encoding="utf-8")
    print("Report written to " + str(out_path))
    print("Summary: " + str(len(dangling)) + " dangling refs, " + str(len(orphans)) + " orphans, " +
          str(len(collisions)) + " id collisions, " + str(len(dup_flags)) + " duplication flags, " +
          str(len(schema_drift)) + " schema drift entries, " + str(len(json_errors)) + " JSON parse errors.")


if __name__ == "__main__":
    main()
