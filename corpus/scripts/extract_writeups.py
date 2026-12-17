#!/usr/bin/env python3
"""Extract the session write-up .docx files to plain text for the player scene index.
Usage: extract_writeups.py [docx_dir] [out_dir]"""
import sys, re, pathlib, docx
src = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "/mnt/e/Karsac-DnD-Campaign/Records/Session Write-Ups/Word Versions")
out = pathlib.Path(sys.argv[2] if len(sys.argv) > 2 else pathlib.Path(__file__).resolve().parent.parent / "writeups")
out.mkdir(parents=True, exist_ok=True)
files = [f for f in sorted(src.iterdir()) if f.is_file() and not f.name.startswith("~$")]
have_docx = {f.stem for f in files if f.suffix == ".docx"}
for f in files:
    if f.suffix != ".docx" and f.name in have_docx: continue  # an older extension-less copy of a .docx
    paras = [p.text.strip() for p in docx.Document(str(f)).paragraphs]
    text = "\n".join(p for p in paras if p)
    slug = re.sub(r"[^A-Za-z0-9]+", "-", f.stem).strip("-").lower()
    (out / f"{slug}.txt").write_text(text + "\n", encoding="utf-8")
    print(f"{f.name} -> {slug}.txt ({len(text.split())} words)")
