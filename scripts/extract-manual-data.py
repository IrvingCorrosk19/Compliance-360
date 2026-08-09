#!/usr/bin/env python3
"""Extract C360_MANUAL.data from data.js into JSON."""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA_JS = ROOT / "docs" / "user-manual" / "assets" / "js" / "data.js"
OUT = ROOT / "backups" / "manual-data-es.json"


def extract_object(text: str, marker: str) -> str:
    i = text.index(marker) + len(marker)
    while i < len(text) and text[i].isspace():
        i += 1
    if text[i] != "{":
        raise SystemExit(f"expected '{{' after marker, got {text[i]!r}")
    depth = 0
    in_str = False
    esc = False
    for j in range(i, len(text)):
        c = text[j]
        if in_str:
            if esc:
                esc = False
            elif c == "\\":
                esc = True
            elif c == '"':
                in_str = False
            continue
        if c == '"':
            in_str = True
        elif c == "{":
            depth += 1
        elif c == "}":
            depth -= 1
            if depth == 0:
                return text[i : j + 1]
    raise SystemExit("unbalanced braces")


def main() -> None:
    text = DATA_JS.read_text(encoding="utf-8")
    obj = extract_object(text, "window.C360_MANUAL.data =")
    data = json.loads(obj)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    print(
        f"ok roles={len(data['roles'])} screens={len(data['screens'])} "
        f"fields={len(data['fields'])} buttons={len(data['buttons'])} "
        f"glossary={len(data['glossary'])} errors={len(data['errors'])} "
        f"tutorials={len(data['tutorials'])}"
    )


if __name__ == "__main__":
    main()
