from pathlib import Path

roles = Path(__file__).resolve().parents[1] / "docs" / "user-manual" / "roles"
files = [
    "data.js",
    "data-en.js",
    "i18n.js",
    "progress.js",
    "search.js",
    "simulator.js",
    "manual.js",
]
for p in sorted(roles.glob("*.html")):
    t = p.read_text(encoding="utf-8")
    orig = t
    for f in files:
        t = t.replace(f'src="../assets/js/{f}"', f'src="../assets/js/{f}?v=1.3.0"')
        # avoid double versioning
        t = t.replace(f'src="../assets/js/{f}?v=1.3.0?v=1.3.0"', f'src="../assets/js/{f}?v=1.3.0"')
    if t != orig:
        p.write_text(t, encoding="utf-8")
        print("patched", p.name)
    else:
        print("skip", p.name)
