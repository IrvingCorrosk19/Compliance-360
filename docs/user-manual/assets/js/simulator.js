window.C360_MANUAL = window.C360_MANUAL || {};
(function () {
  const STEPS_ES = [
    { id: 1, role: "Regulatory Specialist", title: "Crear producto + expediente", action: "new-product" },
    { id: 2, role: "Regulatory Specialist", title: "Pedir docs fábrica", action: "ask-docs" },
    { id: 3, role: "Regulatory Specialist", title: "Marcar requisito recibido", action: "mark-received" },
    { id: 4, role: "Regulatory Specialist", title: "Armar expediente", action: "assemble" },
    { id: 5, role: "Regulatory Reviewer", title: "Rechazar un requisito", action: "reject-req" },
    { id: 6, role: "Regulatory Specialist", title: "Corregir y marcar de nuevo", action: "mark-received" },
    { id: 7, role: "Regulatory Reviewer", title: "Aceptar requisito", action: "accept-req" },
    { id: 8, role: "Regulatory Specialist", title: "Declarar técnicamente completo", action: "declare-ready" },
    { id: 9, role: "Regulatory Approver", title: "Aprobar internamente para sometimiento", action: "approve-internal" },
    { id: 10, role: "Regulatory Submitter", title: "Registrar sometimiento", action: "submit" },
    { id: 11, role: "Regulatory Manager", title: "Registrar observación de autoridad", action: "observe" },
    { id: 12, role: "Regulatory Specialist", title: "Responder observación", action: "respond-obs" },
    { id: 13, role: "Regulatory Submitter", title: "Resometimiento (estado Resubmitted / nuevo submit)", action: "submit" },
    { id: 14, role: "Regulatory Manager", title: "Registrar aprobación externa + CT/RS", action: "approve-ext" },
    { id: 15, role: "Regulatory Manager", title: "Ver CT/RS activo e iniciar renovación", action: "renewal" }
  ];

  const STEPS_EN = [
    { id: 1, role: "Regulatory Specialist", title: "Create product + dossier", action: "new-product" },
    { id: 2, role: "Regulatory Specialist", title: "Request manufacturer docs", action: "ask-docs" },
    { id: 3, role: "Regulatory Specialist", title: "Mark requirement received", action: "mark-received" },
    { id: 4, role: "Regulatory Specialist", title: "Assemble dossier", action: "assemble" },
    { id: 5, role: "Regulatory Reviewer", title: "Reject a requirement", action: "reject-req" },
    { id: 6, role: "Regulatory Specialist", title: "Correct and mark again", action: "mark-received" },
    { id: 7, role: "Regulatory Reviewer", title: "Accept requirement", action: "accept-req" },
    { id: 8, role: "Regulatory Specialist", title: "Declare technically complete", action: "declare-ready" },
    { id: 9, role: "Regulatory Approver", title: "Approve internally for submission", action: "approve-internal" },
    { id: 10, role: "Regulatory Submitter", title: "Record submission", action: "submit" },
    { id: 11, role: "Regulatory Manager", title: "Record authority observation", action: "observe" },
    { id: 12, role: "Regulatory Specialist", title: "Respond to observation", action: "respond-obs" },
    { id: 13, role: "Regulatory Submitter", title: "Resubmission (Resubmitted / new submit)", action: "submit" },
    { id: 14, role: "Regulatory Manager", title: "Record external approval + CT/RS", action: "approve-ext" },
    { id: 15, role: "Regulatory Manager", title: "View active CT/RS and start renewal", action: "renewal" }
  ];

  function t(key) {
    return (window.C360_MANUAL.i18n && window.C360_MANUAL.i18n.t) ? window.C360_MANUAL.i18n.t(key) : key;
  }
  function lang() {
    return (window.C360_MANUAL.i18n && window.C360_MANUAL.i18n.getLang) ? window.C360_MANUAL.i18n.getLang() : "es";
  }
  function steps() { return lang() === "en" ? STEPS_EN : STEPS_ES; }

  function stateMachine() {
    return {
      status: "Planning",
      product: null,
      requirements: [{ id: "R1", name: lang() === "en" ? "Technical literature" : "Literatura técnica", status: "Pending", critical: true }],
      observations: [],
      ctrs: null,
      log: []
    };
  }

  function render(root) {
    if (!root) return;
    let stepIdx = 0;
    let sim = stateMachine();

    function paint() {
      const STEPS = steps();
      const step = STEPS[stepIdx];
      const labels = (window.C360_MANUAL.data.workflow || {}).statusLabels || {};
      const nav = lang() === "en"
        ? ["Dashboard", "Portfolio", "Pipeline", "Dossiers", "CT/RS registrations"]
        : ["Dashboard", "Portafolio", "Pipeline", "Expedientes", "Registros CT/RS"];
      const stepLabel = (t("step_of") || "Paso {id} de {n}:").replace("{id}", step.id).replace("{n}", STEPS.length);
      root.innerHTML = `
        <div class="card" id="guided-sim">
          <div style="display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;align-items:center">
            <div>
              <div class="pill" style="--role-color:#0ea5e9">${t("sim_pill")}</div>
              <h2 style="margin:.4rem 0">${stepLabel} ${step.title}</h2>
              <p class="muted"><strong>${t("sim_acting")} ${step.role}.</strong> ${t("sim_sod")}</p>
            </div>
            <div style="min-width:180px">
              <div class="muted" style="font-size:.8rem">${t("sim_progress")}</div>
              <div class="progress-ring"><span style="width:${Math.round((stepIdx/(STEPS.length-1))*100)}%"></span></div>
            </div>
          </div>
          <div class="flow" aria-label="status">
            <span class="step current">${labels[sim.status] || sim.status}</span>
            ${sim.ctrs ? `<span class="step">CT/RS: ${sim.ctrs}</span>` : ""}
          </div>
          <div class="sim-shell" style="margin-top:.75rem">
            <aside class="sim-nav">
              <div class="brand-title" style="margin-bottom:.5rem">RA Console</div>
              ${nav.map((x,i)=>`<button type="button" class="${i===3?'active':''}">${x}</button>`).join("")}
            </aside>
            <div class="sim-body">
              <div class="sim-topbar">
                <div><strong>DEMO-001</strong><div class="muted">Lab tenant · ${step.role}</div></div>
                <span class="badge">${labels[sim.status] || sim.status}</span>
              </div>
              <ul class="list-tight">
                ${sim.requirements.map(r => `<li>${r.critical?'⚠ ':''}${r.name}: <strong>${r.status}</strong></li>`).join("")}
              </ul>
              <div class="ra-actions" style="display:flex;flex-wrap:wrap;gap:.4rem;margin-top:.8rem">
                <button type="button" class="btn primary" id="sim-do">${step.title}</button>
                <button type="button" class="btn" id="sim-next" ${stepIdx>=STEPS.length-1?"disabled":""}>${lang()==="en"?"Next step":"Siguiente paso"}</button>
                <button type="button" class="btn ghost" id="sim-reset">${lang()==="en"?"Reset simulation":"Reiniciar simulación"}</button>
              </div>
              <p class="muted" style="margin-top:.8rem">${lang()==="en"?"History:":"Historial:"} ${sim.log.slice(-4).join(" → ") || "—"}</p>
            </div>
          </div>
        </div>`;
      root.querySelector("#sim-do").onclick = () => {
        apply(step);
        const p = window.C360_MANUAL.progress;
        const st = p.load();
        if (!st.completedSimSteps.includes(step.id)) st.completedSimSteps.push(step.id);
        p.save(st);
        window.C360_MANUAL.ui?.toast((lang()==="en"?"Simulated action: ":"Acción simulada: ") + step.title);
        paint();
      };
      root.querySelector("#sim-next").onclick = () => { if (stepIdx < STEPS.length - 1) { stepIdx++; paint(); } };
      root.querySelector("#sim-reset").onclick = () => { stepIdx = 0; sim = stateMachine(); paint(); };
    }

    function apply(step) {
      const map = {
        "new-product": () => { sim.product = "DEMO PRODUCT"; sim.status = "Planning"; },
        "ask-docs": () => { sim.status = "WaitingManufacturerDocuments"; },
        "mark-received": () => { sim.requirements[0].status = "Received"; sim.status = "DocumentsReceived"; },
        "assemble": () => { sim.status = "Assembling"; },
        "reject-req": () => { sim.requirements[0].status = "Rejected"; },
        "accept-req": () => { sim.requirements[0].status = "Accepted"; },
        "declare-ready": () => { sim.status = "ReadyForSubmission"; },
        "approve-internal": () => { sim.status = "ApprovedForSubmission"; },
        "submit": () => { sim.status = sim.status === "CorrectingObservation" || sim.log.includes("observe") ? "Resubmitted" : "Submitted"; },
        "observe": () => { sim.status = "Observed"; sim.observations.push("Missing literature"); },
        "respond-obs": () => { sim.status = "CorrectingObservation"; },
        "approve-ext": () => { sim.status = "Approved"; sim.ctrs = "MQ-4521-07-26"; },
        "renewal": () => { sim.log.push(lang()==="en"?"Renewal started":"Renovación iniciada"); }
      };
      (map[step.action] || (()=>{}))();
      sim.log.push(step.title);
    }

    paint();
  }

  window.C360_MANUAL.simulator = { render };
})();
