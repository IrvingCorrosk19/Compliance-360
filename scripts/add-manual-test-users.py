#!/usr/bin/env python3
"""Add lab testUser / testPassword to manual role packs."""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
USERS = {
    "tenant-administrator": "irvingcorrosk19@gmail.com",
    "notification-administrator": "notifications@cert.local",
    "regulatory-administrator": "ra.admin@cert.local",
    "regulatory-manager": "ra.mgr@cert.local",
    "regulatory-specialist": "ra.spec@cert.local",
    "regulatory-reviewer": "ra.rev@cert.local",
    "regulatory-approver": "ra.appr@cert.local",
    "regulatory-submitter": "ra.sub@cert.local",
    "regulatory-viewer": "ra.view@cert.local",
    "quality-manager": "ra.qm@cert.local",
    "supplier-manager": "supplier@cert.local",
}
PASSWORD = "OwnerStart!2026"


def extract_object(text: str, marker: str) -> tuple[int, int]:
    i = text.index(marker) + len(marker)
    while i < len(text) and text[i].isspace():
        i += 1
    if text[i] != "{":
        raise SystemExit(f"expected object after {marker}")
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
                return i, j + 1
    raise SystemExit("unbalanced")


def patch_roles(roles: list[dict]) -> None:
    for r in roles:
        rid = r["id"]
        if rid not in USERS:
            raise SystemExit(f"missing user for {rid}")
        r["testUser"] = USERS[rid]
        r["testPassword"] = PASSWORD


def patch_js(path: Path, marker: str) -> None:
    text = path.read_text(encoding="utf-8")
    start, end = extract_object(text, marker)
    data = json.loads(text[start:end])
    patch_roles(data["roles"])
    data["version"] = "1.3.1-test-users"
    path.write_text(text[:start] + json.dumps(data, ensure_ascii=False, indent=2) + text[end:], encoding="utf-8")
    print(f"patched {path.name}")


def main() -> None:
    roles_path = ROOT / "docs" / "user-manual" / "data" / "roles.json"
    roles = json.loads(roles_path.read_text(encoding="utf-8"))
    patch_roles(roles)
    roles_path.write_text(json.dumps(roles, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("patched roles.json")

    patch_js(
        ROOT / "docs" / "user-manual" / "assets" / "js" / "data.js",
        "window.C360_MANUAL.dataByLang.es = window.C360_MANUAL.data =",
    )
    patch_js(
        ROOT / "docs" / "user-manual" / "assets" / "js" / "data-en.js",
        "window.C360_MANUAL.dataByLang.en =",
    )


if __name__ == "__main__":
    main()
