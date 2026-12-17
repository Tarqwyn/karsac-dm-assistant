#!/usr/bin/env python3
"""
Player-visibility leak audit for the Karsac corpus (read-only).

Scans corpus/collections and reports where a deny-by-default player view
would be unsafe. It never edits the corpus.

Visibility values are normalised to three levels:
  player-safe  <- player-safe, player-facing, dm-and-player
  dm-only      <- dm-only
  needs-review <- mixed, missing, or unknown

Checks:
  V1  missing / unknown / needs-review visibility value
  V2  player-safe file with a DM heading (relies on the section filter)
  V3  section that follows a DM heading at the same or a shallower level
      (the Rowan bug: '## Ambiguities' after '## DM-Only' passes the filter)
  V4  secret-sounding wording in the frontmatter summary of a player-safe file
  V5  secret-sounding wording in the body preamble (text before the first
      '##' heading, e.g. a 'Retrieval Summary' line) of a player-safe file
  V6  DM markers inside player sections ('DM note', 'dm-only', 'spoiler', ...)

  V7  CONFIRMED leak: player-visible text (summary, preamble, public sections)
      shares a 8+ word phrase with the same file's DM-only text; or an entity
      card repeats DM-only text of the detail file it points at
  V8  entity card more visible than its detail file
  V3p 'Volume One - As Played' section after a DM heading: awaiting a DM
      decision (public or DM-only); reported, but does not fail the audit

V4-V6 are heuristics: findings are candidates for human review. V7 and V8 are
deterministic and should be fixed.

Usage (from the corpus root, or anywhere):
  python3 scripts/audit_player_visibility.py [--out PATH] [--json]
"""
import argparse
import json
import re
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
COLLECTIONS = ROOT / "collections"
DEFAULT_OUT = ROOT / "state" / "reports" / "audit-player-visibility.md"

LEVEL = {
    "player-safe": "player-safe",
    "player-facing": "player-safe",
    "dm-and-player": "player-safe",
    "dm-only": "dm-only",
    "mixed": "needs-review",
}

# Mirrors isDmSectionTitle in karsac-registry/src/ask.ts
DM_HEADING = re.compile(r"^\W*(DM[\s_-]?Only|Secrets?|Future|Spoilers?)", re.I)
DM_HEADING_LOOSE = re.compile(r"^\W*(DM\b|Game Master|GM\b)", re.I)

SECRET_WORDS = re.compile(
    r"\b(secret(ly)?|hidden|hides?|conceal(s|ed|ing)?|true identity|truly|"
    r"actually|does not know|doesn't know|unaware|unwitting|betray(s|ed|al)?|"
    r"traitor|conspiracy|reveal(s|ed)?|twist|culprit|puppet|infiltrat\w+|"
    r"in truth|really is|turns out)\b",
    re.I,
)
INLINE_DM = re.compile(
    r"(dm[\s_-]?only|dm note|dm:|for the dm|spoiler|do not reveal|don't reveal|"
    r"not yet revealed|not known to (the )?(players|party))",
    re.I,
)


def split_frontmatter(text):
    m = re.match(r"^---\r?\n(.*?)\r?\n---\r?\n?", text, re.S)
    if not m:
        return {}, text
    fm = {}
    for line in m.group(1).splitlines():
        k = re.match(r"^([A-Za-z_][\w-]*):\s*(.*)$", line)
        if k:
            fm[k.group(1)] = k.group(2).strip().strip("\"'")
    return fm, text[m.end():]


def headings(body):
    """Yield (line_no, level, title) for ATX headings, ignoring code fences."""
    in_fence = False
    for i, line in enumerate(body.splitlines(), 1):
        if line.lstrip().startswith("```"):
            in_fence = not in_fence
            continue
        if in_fence:
            continue
        m = re.match(r"^(#{1,6})\s+(.*\S)", line)
        if m:
            yield i, len(m.group(1)), m.group(2)


RANK = {"dm-only": 0, "needs-review": 0, "player-safe": 1}
SHINGLE = 8


def split_sections(body):
    """Return (public_text, dm_text) using the same rules as the runtime filter."""
    pub, dm, dm_level, fence = [], [], 0, False
    for line in body.splitlines():
        if line.lstrip().startswith("```"):
            fence = not fence
        m = None if fence else re.match(r"^(#{1,6})\s+(.*\S)", line)
        if m:
            lv, t = len(m.group(1)), m.group(2)
            if dm_level and lv <= dm_level:
                dm_level = 0
            if not dm_level and DM_HEADING.match(t):
                dm_level = lv
            continue
        (dm if dm_level else pub).append(line)
    return "\n".join(pub), "\n".join(dm)


def shingles(text, n=SHINGLE):
    w = re.findall(r"[a-z0-9']+", text.lower())
    return {" ".join(w[i:i + n]): i for i in range(len(w) - n + 1)}


def overlap(public, dm):
    ds = shingles(dm)
    for sh in shingles(public):
        if sh in ds:
            return sh
    return None


def audit_file(path):
    rel = path.relative_to(ROOT).as_posix()
    text = path.read_text(encoding="utf-8", errors="replace")
    fm, body = split_frontmatter(text)
    off = text[: len(text) - len(body)].count("\n")  # frontmatter lines, so line numbers match the file
    raw = fm.get("visibility", "")
    level = LEVEL.get(raw.lower(), "needs-review")
    out = []

    def add(code, detail, line=None):
        out.append({"file": rel, "code": code, "detail": detail,
                    "line": (line + off) if line else None,
                    "visibility": raw or "(missing)", "level": level})

    if not text.startswith("---"):
        add("V0", "no frontmatter: non-entity document, excluded from the player index")
        return rel, "dm-only", out, ({}, "")
    if raw.lower() not in LEVEL:
        add("V1", "missing visibility" if not raw else f"unknown visibility '{raw}'")
    elif raw.lower() == "mixed":
        add("V1", "visibility 'mixed': decide player-safe or dm-only, or split the file")

    hs = list(headings(body))
    dm_stack = None  # (level, title) of the active DM section
    for ln, lvl, title in hs:
        is_dm = bool(DM_HEADING.match(title))
        if dm_stack:
            if lvl <= dm_stack[0]:
                if not is_dm and level == "player-safe":
                    add("V3", f"'{title}' (h{lvl}) follows DM section "
                              f"'{dm_stack[1]}' (h{dm_stack[0]}) and is treated as public", ln)
                dm_stack = (lvl, title) if is_dm else None
        elif is_dm:
            dm_stack = (lvl, title)
            if level == "player-safe":
                add("V2", f"DM section '{title}' relies on the section filter", ln)
        if DM_HEADING_LOOSE.match(title) and not is_dm and level == "player-safe":
            add("V6", f"heading '{title}' looks DM-facing but is not matched by the filter", ln)

    if level == "player-safe":
        summ = fm.get("summary", "")
        if summ and SECRET_WORDS.search(summ):
            add("V4", f"summary: {summ[:160]}")
        first_h2 = next((ln for ln, lvl, _ in hs if lvl == 2), None)
        pre = body.splitlines()[: (first_h2 - 1) if first_h2 else 40]
        for i, line in enumerate(pre, 1):
            if SECRET_WORDS.search(line) and not line.startswith("#"):
                add("V5", f"preamble: {line.strip()[:160]}", i)
        # inline markers in player (non-DM) sections
        dm_level = 0
        for i, line in enumerate(body.splitlines(), 1):
            m = re.match(r"^(#{1,6})\s+(.*\S)", line)
            if m:
                lv, t = len(m.group(1)), m.group(2)
                if dm_level and lv <= dm_level:
                    dm_level = 0
                if not dm_level and DM_HEADING.match(t):
                    dm_level = lv
                continue
            if not dm_level and INLINE_DM.search(line):
                add("V6", f"inline marker: {line.strip()[:160]}", i)
    return rel, level, out, (fm, body)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default=str(DEFAULT_OUT))
    ap.add_argument("--json", action="store_true", help="also write a .json next to the report")
    args = ap.parse_args()

    files = sorted(COLLECTIONS.rglob("*.md"))
    findings, levels, docs = [], Counter(), {}
    for p in files:
        rel, level, f, parsed = audit_file(p)
        levels[level] += 1
        findings.extend(f)
        docs[rel] = (level, parsed)
        if level == "player-safe":
            fm, body = parsed
            pub, dm = split_sections(body)
            first_h2 = re.search(r"^## ", body, re.M)
            pre = body[: first_h2.start()] if first_h2 else body[:2000]
            hit, where = None, ""
            for where, txt in (("summary", fm.get("summary", "")), ("preamble", pre), ("public section", pub)):
                hit = overlap(txt, dm)
                if hit:
                    break
            if hit and not fm.get("entity_id"):
                findings.append({"file": rel, "code": "V7", "line": None,
                                 "visibility": fm.get("visibility"), "level": level,
                                 "detail": f"{where} repeats DM-only text: \"{hit}\""})

    # entity cards: pair with their detail file
    by_id = {}
    for rel, (lv, (fm, body)) in docs.items():
        if fm.get("id") and "entity-cards" not in rel:
            by_id[fm["id"]] = (rel, lv, body)
    for rel, (lv, (fm, body)) in docs.items():
        if "entity-cards" not in rel or not fm.get("entity_id"):
            continue
        det = by_id.get(fm["entity_id"])
        if not det:
            continue
        drel, dlv, dbody = det
        if RANK.get(lv, 0) > RANK.get(dlv, 0):
            findings.append({"file": rel, "code": "V8", "line": None, "visibility": fm.get("visibility"),
                             "level": lv, "detail": f"card is {lv} but detail file {drel} is {dlv}"})
        if lv == "player-safe":
            _, dm = split_sections(dbody)
            cpub, _ = split_sections(body)
            hit = overlap(fm.get("summary", "") + "\n" + cpub, dm)
            if hit:
                findings.append({"file": rel, "code": "V7", "line": None, "visibility": fm.get("visibility"),
                                 "level": lv, "detail": f"card repeats DM-only text of {drel}: \"{hit}\""})

    for f in findings:
        if f["code"] == "V3" and re.search(r"'Volume One\W+As Played'", f["detail"]):
            f["code"] = "V3p"
    by_code = Counter(f["code"] for f in findings)
    titles = {
        "V0": "Non-entity documents (no frontmatter; excluded from the player index)",
        "V1": "Missing / unknown / mixed visibility",
        "V2": "Player-safe files relying on the DM-section filter",
        "V3": "Sections after a DM heading treated as public (Rowan bug)",
        "V4": "Secret-sounding frontmatter summaries",
        "V5": "Secret-sounding body preambles",
        "V6": "DM markers in player sections",
        "V7": "CONFIRMED leaks: public text repeats DM-only text",
        "V8": "Entity cards more visible than their detail file",
        "V3p": "'Volume One - As Played' after a DM heading: DM decision pending",
    }
    lines = ["# Player visibility audit", "",
             f"Scanned {len(files)} files under `corpus/collections`.", "",
             "Levels: " + ", ".join(f"{k} {v}" for k, v in sorted(levels.items())), "",
             "Findings: " + (", ".join(f"{k} {by_code[k]}" for k in sorted(by_code)) or "none"), "",
             "V0, V2 and V3p are informational. V1, V3, V7 and V8 are errors to fix. V4-V6 are heuristic candidates for review.", ""]
    for code in sorted(titles, key=lambda c: (c.rstrip('p'), c)):
        items = [f for f in findings if f["code"] == code]
        if not items:
            continue
        lines += [f"## {code} {titles[code]} ({len(items)})", ""]
        for f in items:
            loc = f":{f['line']}" if f["line"] else ""
            lines.append(f"- `{f['file']}{loc}` [{f['visibility']}] {f['detail']}")
        lines.append("")

    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text("\n".join(lines), encoding="utf-8")
    if args.json:
        out.with_suffix(".json").write_text(json.dumps(findings, indent=2), encoding="utf-8")
    print(f"wrote {out}")
    print("levels:", dict(levels))
    print("findings:", dict(by_code))
    return 1 if (by_code["V1"] or by_code["V3"] or by_code["V7"] or by_code["V8"]) else 0


if __name__ == "__main__":
    sys.exit(main())
