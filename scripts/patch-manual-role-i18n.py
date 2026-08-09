#!/usr/bin/env python3
"""Patch role HTML pages for ES/EN toggle + script order."""
from __future__ import annotations

import re
from pathlib import Path

ROLES_DIR = Path(__file__).resolve().parents[1] / "docs" / "user-manual" / "roles"

LANG_BTNS = """      <button type="button" class="btn" data-lang-set="es" aria-pressed="true">ES</button>
      <button type="button" class="btn" data-lang-set="en" aria-pressed="false">EN</button>
"""

SCRIPTS = """  <script src="../assets/js/data.js"></script>
  <script src="../assets/js/data-en.js"></script>
  <script src="../assets/js/i18n.js"></script>
  <script src="../assets/js/progress.js"></script>
  <script src="../assets/js/search.js"></script>
  <script src="../assets/js/simulator.js"></script>
  <script src="../assets/js/manual.js"></script>
"""

NAV_MAP = [
    (r">Capítulos<", ' data-i18n="chapters">Capítulos<'),
    (r">1\. ¿Quién soy\?<", ' data-i18n="who">1. ¿Quién soy?<'),
    (r">2\. Responsabilidad<", ' data-i18n="responsibility">2. Responsabilidad<'),
    (r">3\. Qué puedo hacer<", ' data-i18n="can_q">3. Qué puedo hacer<'),
    (r">4\. Qué no puedo<", ' data-i18n="cannot_q">4. Qué no puedo<'),
    (r">5–6\. Recibo / Entrego<", ' data-i18n="handoff">5–6. Recibo / Entrego<'),
    (r">7\. Flujo diario<", ' data-i18n="daily">7. Flujo diario<'),
    (r">8\. Mis pantallas<", ' data-i18n="screens">8. Mis pantallas<'),
    (r">9\. Tareas frecuentes<", ' data-i18n="tasks">9. Tareas frecuentes<'),
    (r">10\. Errores comunes<", ' data-i18n="common_errors">10. Errores comunes<'),
    (r">Pantalla simulada<", ' data-i18n="sim_ui">Pantalla simulada<'),
    (r">Tutoriales<", ' data-i18n="tutorials">Tutoriales<'),
    (r">Simulador<", ' data-i18n="simulator">Simulador<'),
    (r">Checklist<", ' data-i18n="checklist">Checklist<'),
    (r">Acceso real<", ' data-i18n="real_access">Acceso real<'),
    (r">Inicio<", ' data-i18n="home">Inicio<'),
    (r">Claro<", ' data-i18n="theme_light">Claro<'),
    (r">Oscuro<", ' data-i18n="theme_dark">Oscuro<'),
    (r">Sistema<", ' data-i18n="theme_system">Sistema<'),
    (r">¿Cuál es mi responsabilidad\?<", ' data-i18n="responsibility_q">¿Cuál es mi responsabilidad?<'),
    (r">¿Qué puedo hacer\?<", ' data-i18n="can_section">¿Qué puedo hacer?<'),
    (r">¿Qué no puedo hacer\?<", ' data-i18n="cannot_section">¿Qué no puedo hacer?<'),
    (r">¿Qué recibo y qué entrego\?<", ' data-i18n="handoff_q">¿Qué recibo y qué entrego?<'),
    (r">Mi flujo de trabajo diario<", ' data-i18n="daily_q">Mi flujo de trabajo diario<'),
    (r">Mis pantallas<", ' data-i18n="screens_q">Mis pantallas<'),
    (r">Tareas frecuentes y campos<", ' data-i18n="tasks_q">Tareas frecuentes y campos<'),
    (r">Errores comunes<", ' data-i18n="errors_q">Errores comunes<'),
    (r">Pantalla recreada \(interactiva\)<", ' data-i18n="sim_recreated">Pantalla recreada (interactiva)<'),
    (r">Tutoriales paso a paso<", ' data-i18n="tutorials_q">Tutoriales paso a paso<'),
    (r">Simulación guiada<", ' data-i18n="sim_guided">Simulación guiada<'),
    (r">Checklist de finalización<", ' data-i18n="checklist_q">Checklist de finalización<'),
    (r">Cerrar<", ' data-i18n="close">Cerrar<'),
    (r">Progreso de este rol:<", ' data-i18n="role_progress">Progreso de este rol:<'),
]


def patch(path: Path) -> None:
    text = path.read_text(encoding="utf-8")

    # Insert lang buttons before theme buttons if missing
    if 'data-lang-set="es"' not in text:
        text = re.sub(
            r'(<button type="button" class="btn" data-theme-set="light")',
            LANG_BTNS + r"\1",
            text,
            count=1,
        )

    # Replace script block
    text = re.sub(
        r'\s*<script src="\.\./assets/js/data\.js"></script>\s*'
        r'(?:<script src="\.\./assets/js/data-en\.js"></script>\s*)?'
        r'(?:<script src="\.\./assets/js/i18n\.js"></script>\s*)?'
        r'<script src="\.\./assets/js/progress\.js"></script>\s*'
        r'<script src="\.\./assets/js/search\.js"></script>\s*'
        r'<script src="\.\./assets/js/simulator\.js"></script>\s*'
        r'<script src="\.\./assets/js/manual\.js"></script>',
        "\n" + SCRIPTS,
        text,
        count=1,
    )

    for pattern, repl in NAV_MAP:
        # Only add attribute if not already present nearby
        text = re.sub(pattern, repl, text)

    # Skip link
    text = text.replace(
        'href="#main">Saltar al contenido</a>',
        'href="#main" data-i18n="skip">Saltar al contenido</a>',
    )

    path.write_text(text, encoding="utf-8")
    print(f"patched {path.name}")


def main() -> None:
    for path in sorted(ROLES_DIR.glob("*.html")):
        patch(path)


if __name__ == "__main__":
    main()
