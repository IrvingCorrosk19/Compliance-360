window.C360_MANUAL = window.C360_MANUAL || {};
(function () {
  const M = window.C360_MANUAL;

  function t(key) {
    return (M.i18n && M.i18n.t) ? M.i18n.t(key) : key;
  }

  function toast(msg) {
    let el = document.getElementById("c360-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "c360-toast";
      el.className = "toast";
      el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    setTimeout(() => el.classList.remove("show"), 2800);
  }

  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return [...(root || document).querySelectorAll(sel)]; }

  function renderRoleCards(container) {
    if (!container) return;
    container.innerHTML = M.data.roles.map(r => `
      <article class="role-card" style="--role-color:${r.color}" data-role="${r.id}">
        <div class="pill">${r.short}</div>
        <h3>${r.name}</h3>
        <p class="muted">${r.purpose}</p>
        ${r.testUser ? `<p class="test-creds"><strong>${t("test_user")}</strong> <code class="copyable">${r.testUser}</code></p>
        <p class="test-creds muted"><strong>${t("test_password")}</strong> <code>${r.testPassword || "OwnerStart!2026"}</code></p>` : ""}
        <p><strong>${t("can")}</strong></p>
        <ul class="list-tight">${r.can.slice(0,3).map(x=>`<li>${x}</li>`).join("")}</ul>
        <p><strong>${t("cannot")}</strong></p>
        <ul class="list-tight">${r.cannot.slice(0,2).map(x=>`<li>${x}</li>`).join("")}</ul>
        <p class="muted"><strong>${t("stage")}</strong> ${r.flowStage}</p>
        <a class="btn primary" href="roles/${r.file}">${t("enter")}</a>
      </article>`).join("");
  }

  function renderFlow(container) {
    if (!container) return;
    const steps = M.data.workflow.steps;
    container.innerHTML = steps.map((s,i) =>
      `<span class="step" title="${s.role}">${s.label}</span>${i<steps.length-1?'<span class="arrow">→</span>':''}`
    ).join("");
  }

  function bindSearch() {
    const input = qs("#global-search");
    const out = qs("#search-results");
    if (!input || !out) return;
    const run = () => {
      const hits = M.search(input.value);
      if (!hits.length) {
        out.innerHTML = input.value.trim().length > 1 ? `<p class='muted'>${t("no_results")}</p>` : "";
        return;
      }
      const groups = {};
      hits.forEach(h => { (groups[h.type] = groups[h.type] || []).push(h); });
      out.innerHTML = Object.entries(groups).map(([type, items]) => `
        <div class="card" style="margin:.5rem 0">
          <h3>${type}</h3>
          <ul class="list-tight">${items.map(i => `<li><a href="${i.href}"><strong>${i.title}</strong></a> — <span class="muted">${i.snippet||""}</span></li>`).join("")}</ul>
        </div>`).join("");
    };
    input.oninput = run;
    input.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); run(); } };
  }

  function bindTheme() {
    qsa("[data-theme-set]").forEach(btn => {
      btn.onclick = () => {
        M.progress.setTheme(btn.getAttribute("data-theme-set"));
        toast(t("theme_toast") + " " + btn.getAttribute("data-theme-set"));
      };
    });
    M.progress.applyTheme();
  }

  function updateProgressUI() {
    qsa("[data-progress-overall]").forEach(el => {
      const pct = M.progress.overall();
      el.textContent = pct + "%";
      const bar = el.parentElement?.querySelector(".progress-ring > span");
      if (bar) bar.style.width = pct + "%";
    });
    qsa("[data-progress-role]").forEach(el => {
      const id = el.getAttribute("data-progress-role");
      const pct = M.progress.roleProgress(id);
      el.textContent = pct + "%";
      const bar = el.parentElement?.querySelector(".progress-ring > span");
      if (bar) bar.style.width = pct + "%";
    });
    const last = M.progress.load();
    const lastEl = qs("#last-chapter");
    if (lastEl) lastEl.textContent = last.lastRole ? `${last.lastRole}${last.lastChapter ? " · " + last.lastChapter : ""}` : t("none_yet");
  }

  function bindMarkers(root) {
    const panel = qs("#marker-panel", root) || qs("#marker-panel");
    qsa(".marker", root).forEach(m => {
      m.onclick = () => showMarker(m, panel);
      m.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); showMarker(m, panel); } };
    });
  }

  function showMarker(m, panel) {
    qsa(".marker").forEach(x => x.removeAttribute("aria-current"));
    m.setAttribute("aria-current", "true");
    if (!panel) return;
    panel.innerHTML = `
      <h3>${m.dataset.name || "Element"}</h3>
      <p>${m.dataset.what || ""}</p>
      <p><strong>${t("when")}</strong> ${m.dataset.when || "—"}</p>
      <p><strong>${t("role")}</strong> ${m.dataset.role || "—"}</p>
      <p><strong>${t("on_use")}</strong> ${m.dataset.result || "—"}</p>
      <p><strong>${t("possible_error")}</strong> ${m.dataset.error || "—"}</p>
      <p><strong>${t("tip")}</strong> ${m.dataset.tip || "—"}</p>
      <button type="button" class="btn primary" id="marker-next">${t("next_el")}</button>`;
    const next = qs("#marker-next");
    if (next) next.onclick = () => {
      const all = qsa(".marker");
      const cur = all.findIndex(x => x.getAttribute("aria-current") === "true");
      const nxt = all[(cur + 1) % all.length];
      if (nxt) { nxt.focus(); showMarker(nxt, panel); }
    };
  }

  function renderGlossary() {
    const el = qs("#glossary-list");
    if (!el) return;
    el.innerHTML = M.data.glossary.map(g => `
      <details class="card" style="margin:.4rem 0">
        <summary><strong>${g.term}</strong></summary>
        <p>${g.def}</p>
        <p class="muted">${t("example")} ${g.example}</p>
        <p class="muted">${t("screens_label")} ${(g.screens||[]).join(", ")}</p>
      </details>`).join("");
  }

  function renderErrors() {
    const el = qs("#error-list");
    if (!el) return;
    el.innerHTML = M.data.errors.map(e => `
      <article class="card" style="margin:.5rem 0;border-left:4px solid var(--danger)">
        <h3>${e.title}</h3>
        <p><strong>${t("why")}</strong> ${e.why}</p>
        <p><strong>${t("fix")}</strong> ${e.fix}</p>
        <p><strong>${t("who_acts")}</strong> ${e.who}</p>
      </article>`).join("");
  }

  function renderDictionaries() {
    const fields = qs("#fields-table");
    if (fields) {
      fields.innerHTML = `<tr><th>${t("type_screen")}</th><th>${t("type_field")}</th><th>${t("type") || "Type"}</th><th>${t("required")}</th><th>${t("type_field")}</th><th>${t("example").replace(":", "")}</th></tr>` +
        M.data.fields.map(f => `<tr><td>${f.screen}</td><td>${f.label}</td><td>${f.type||""}</td><td>${f.required?t("yes"):t("no")}</td><td>${f.purpose||f.hint||""}</td><td><code>${f.example||""}</code></td></tr>`).join("");
      // fix header: Purpose column
      const first = fields.querySelector("tr");
      if (first) {
        const cells = first.querySelectorAll("th");
        if (cells[4]) cells[4].textContent = M.i18n.getLang() === "en" ? "Purpose" : "Para qué";
        if (cells[2]) cells[2].textContent = M.i18n.getLang() === "en" ? "Type" : "Tipo";
      }
    }
    const buttons = qs("#buttons-table");
    if (buttons) {
      const hScreen = M.i18n.getLang() === "en" ? "Screen" : "Pantalla";
      const hBtn = M.i18n.getLang() === "en" ? "Button" : "Botón";
      const hAct = M.i18n.getLang() === "en" ? "Action" : "Acción";
      const hRes = M.i18n.getLang() === "en" ? "Result" : "Resultado";
      const hPerm = M.i18n.getLang() === "en" ? "Permission" : "Permiso";
      buttons.innerHTML = `<tr><th>${hScreen}</th><th>${hBtn}</th><th>${hAct}</th><th>${hRes}</th><th>${hPerm}</th></tr>` +
        M.data.buttons.map(b => `<tr><td>${b.screen}</td><td>${b.label}</td><td>${b.action}</td><td>${b.result}</td><td>${b.perm||"—"}</td></tr>`).join("");
    }
    const screens = qs("#screens-table");
    if (screens) {
      const hName = M.i18n.getLang() === "en" ? "Name" : "Nombre";
      const hRoute = M.i18n.getLang() === "en" ? "Route" : "Ruta";
      const hMod = M.i18n.getLang() === "en" ? "Module" : "Módulo";
      const hObj = M.i18n.getLang() === "en" ? "Objective" : "Objetivo";
      screens.innerHTML = `<tr><th>${hName}</th><th>${hRoute}</th><th>${hMod}</th><th>${hObj}</th></tr>` +
        M.data.screens.map(s => `<tr><td>${s.name}</td><td><code>${s.route}</code></td><td>${s.module}</td><td>${s.objective}</td></tr>`).join("");
    }
  }

  function openDialog(id) {
    const d = qs(id);
    if (!d) return;
    d.classList.add("open");
    const close = () => d.classList.remove("open");
    d.onclick = e => { if (e.target === d) close(); };
    qs("[data-close]", d)?.addEventListener("click", close);
    document.addEventListener("keydown", function esc(ev) {
      if (ev.key === "Escape") { close(); document.removeEventListener("keydown", esc); }
    });
  }

  function fillRoleDynamic(roleId) {
    const role = M.data.roles.find(r => r.id === roleId);
    if (!role) return;

    const lead = qs("#who .lead") || qs(".lead");
    if (lead) lead.textContent = role.purpose;

    const whoCard = qs("#who");
    if (whoCard && role.testUser) {
      let cred = whoCard.querySelector(".test-creds-block");
      if (!cred) {
        cred = document.createElement("div");
        cred.className = "test-creds-block";
        whoCard.appendChild(cred);
      }
      cred.innerHTML = `<p class="test-creds"><strong>${t("test_user")}</strong> <code>${role.testUser}</code></p>
        <p class="test-creds muted"><strong>${t("test_password")}</strong> <code>${role.testPassword || "OwnerStart!2026"}</code></p>
        <p class="muted" style="font-size:.85rem">${t("test_hint")}</p>`;
    }

    function afterSection(id, sel) {
      const h = qs("#" + id);
      if (!h || !h.nextElementSibling) return null;
      return sel ? h.nextElementSibling.querySelector(sel) : h.nextElementSibling;
    }

    const canBox = afterSection("can", ".list-tight") || afterSection("can", "ul");
    if (canBox) canBox.innerHTML = role.can.map(x => `<li>${x}</li>`).join("");

    const cannotBox = afterSection("cannot", ".list-tight") || afterSection("cannot", "ul");
    if (cannotBox) cannotBox.innerHTML = role.cannot.map(x => `<li>${x}</li>`).join("");

    const handoffCard = afterSection("handoff");
    if (handoffCard && handoffCard.classList.contains("card")) {
      handoffCard.innerHTML = `<p><strong>${t("receive")}</strong> ${role.receives}</p><p><strong>${t("deliver")}</strong> ${role.delivers}</p>`;
    }

    const respCard = afterSection("responsibility");
    if (respCard && role.flowStage) {
      const first = respCard.querySelector("p");
      if (first) {
        const prefix = M.i18n.getLang() === "en" ? "You participate in:" : "Usted participa en:";
        first.innerHTML = `${prefix} <strong>${role.flowStage}</strong>.`;
      }
    }

    let screensRoot = afterSection("screens");
    if (screensRoot && !screensRoot.classList.contains("role-grid")) {
      screensRoot = qs("#screens + .role-grid");
    }
    if (screensRoot) {
      const screens = M.data.screens.filter(s => (role.screens || []).includes(s.id));
      screensRoot.classList.add("role-grid");
      screensRoot.innerHTML = screens.map(s => `
        <article class="card">
          <h3>${s.name}</h3>
          <p class="muted"><code>${s.route}</code></p>
          <p>${s.objective}</p>
          <p><strong>${t("how_to")}</strong> ${s.route}</p>
        </article>`).join("");
    }

    const tutRoot = qs("#tutorials");
    if (tutRoot) {
      tutRoot.innerHTML = (role.tutorials || []).map(id => {
        const tut = M.data.tutorials[id];
        if (!tut) return "";
        return `<article class="card" id="${id}" style="margin:.75rem 0">
          <h3>${tut.title}</h3>
          <p class="muted">${t("role")} ${role.name}</p>
          <ol>${(tut.steps||[]).map(s=>`<li>${s}</li>`).join("")}</ol>
          <p><strong>${t("expected")}</strong> ${tut.result}</p>
          <p><strong>${t("next")}</strong> ${tut.next}</p>
          <button type="button" class="btn primary" data-complete-tutorial="${id}">${t("mark_tutorial")}</button>
        </article>`;
      }).join("");
      qsa("[data-complete-tutorial]").forEach(btn => btn.addEventListener("click", () => {
        M.progress.markTutorial(btn.getAttribute("data-complete-tutorial"));
        toast(t("tutorial_saved"));
        updateProgressUI();
      }));
    }

    const checks = t("checklist_items");
    const chk = qs("#role-checklist");
    if (chk && Array.isArray(checks)) {
      const st = M.progress.load().checklist[roleId] || {};
      chk.innerHTML = checks.map((c,i) => {
        const key = "c"+i;
        return `<label><input type="checkbox" data-check="${key}" ${st[key]?"checked":""}> ${c}</label>`;
      }).join("");
      qsa("[data-check]", chk).forEach(inp => inp.addEventListener("change", () => {
        M.progress.toggleCheck(roleId, inp.getAttribute("data-check"), inp.checked);
        updateProgressUI();
      }));
    }

    // Field / button tables on role pages
    const tasksCard = afterSection("tasks");
    if (tasksCard && tasksCard.classList.contains("card")) {
      const fields = M.data.fields.filter(f => !f.roles || f.roles.includes("*") || f.roles.includes(roleId));
      const buttons = M.data.buttons.filter(b => !b.roles || b.roles.includes("*") || b.roles.includes(roleId));
      const isEn = M.i18n.getLang() === "en";
      tasksCard.innerHTML = `
          <h3>${t("fields_used")}</h3>
          <table class="table"><thead><tr>
            <th>${isEn?"Field":"Campo"}</th>
            <th>${isEn?"Required":"Obligatorio"}</th>
            <th>${isEn?"Purpose":"Para qué"}</th>
            <th>${isEn?"Example":"Ejemplo"}</th>
          </tr></thead>
          <tbody>${fields.slice(0,8).map(f=>`<tr><td>${f.label}</td><td>${f.required?t("yes"):t("no")}</td><td>${f.purpose||f.hint||""}</td><td><code>${f.example||""}</code></td></tr>`).join("")}</tbody></table>
          <h3>${t("buttons_role")}</h3>
          <table class="table"><thead><tr>
            <th>${isEn?"Button":"Botón"}</th>
            <th>${isEn?"Result":"Resultado"}</th>
            <th>${isEn?"Permission":"Permiso"}</th>
          </tr></thead>
          <tbody>${buttons.slice(0,8).map(b=>`<tr><td>${b.label}</td><td>${b.result||""}</td><td>${b.perm||"—"}</td></tr>`).join("")}</tbody></table>`;
    }

    qsa("[data-error-id]").forEach(btn => {
      const e = M.data.errors.find(x => x.id === btn.getAttribute("data-error-id"));
      if (e) {
        const prefix = M.i18n.getLang() === "en" ? "Simulate: " : "Simular: ";
        btn.textContent = prefix + e.title;
      }
      btn.onclick = () => {
        const err = M.data.errors.find(x => x.id === btn.getAttribute("data-error-id"));
        if (!err) return;
        openDialog("#error-dialog");
        const body = qs("#error-dialog-body");
        if (body) body.innerHTML = `<h3>${err.title}</h3><p>${err.why}</p><p><strong>${t("correction")}</strong> ${err.fix}</p><p><strong>${t("who")}</strong> ${err.who}</p>`;
      };
    });
  }

  function paintIndex() {
    if (M.i18n) M.i18n.applyChrome();
    renderRoleCards(qs("#role-grid"));
    renderFlow(qs("#flow-strip"));
    renderGlossary();
    renderErrors();
    renderDictionaries();
    updateProgressUI();
    if (M.simulator) M.simulator.render(qs("#simulator-root"));
  }

  function paintRole(roleId) {
    if (M.i18n) M.i18n.applyChrome();
    fillRoleDynamic(roleId);
    updateProgressUI();
    if (M.simulator) M.simulator.render(qs("#simulator-root"));
  }

  function initIndex() {
    if (M.i18n) M.i18n.init();
    paintIndex();
    bindSearch();
    bindTheme();
    window.addEventListener("c360-progress", updateProgressUI);
    window.addEventListener("c360-lang", () => paintIndex());
    qs("#btn-reset-learning")?.addEventListener("click", () => {
      if (confirm(t("reset_confirm"))) { M.progress.reset(); updateProgressUI(); toast(t("reset_done")); }
    });
    qs("#btn-start")?.addEventListener("click", () => qs("#roles")?.scrollIntoView({ behavior: "smooth" }));
    bindMarkers(document);
  }

  function initRolePage(roleId) {
    if (M.i18n) M.i18n.init();
    const role = M.data.roles.find(r => r.id === roleId);
    if (!role) return;
    M._activeRoleId = roleId;
    M.progress.setLast(roleId, "intro");
    paintRole(roleId);
    bindTheme();
    bindSearch();
    bindMarkers(document);
    window.addEventListener("c360-progress", updateProgressUI);
    window.addEventListener("c360-lang", () => paintRole(roleId));
  }

  M.ui = { toast, initIndex, initRolePage, bindMarkers, openDialog, paintIndex, paintRole };
})();
