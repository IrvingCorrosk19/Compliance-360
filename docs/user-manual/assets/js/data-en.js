/* Auto-generated English pack for Compliance 360 interactive manual */
window.C360_MANUAL = window.C360_MANUAL || {};
window.C360_MANUAL.dataByLang = window.C360_MANUAL.dataByLang || {};
window.C360_MANUAL.dataByLang.en = {
  "roles": [
    {
      "id": "tenant-administrator",
      "name": "Tenant Administrator",
      "short": "TAC",
      "color": "#6366f1",
      "icon": "shield",
      "purpose": "Administers the tenant: users, roles, and general settings. Does not operate regulatory dossiers by default (SoD).",
      "can": [
        "Create and deactivate users (TENANT.USERS)",
        "Assign roles (TENANT.ROLES / RBAC.MANAGE)",
        "Configure tenant branding and profile",
        "Run regulatory Bootstrap / CONFIGURE (REGULATORY.CONFIGURE)",
        "View SoD Settings (REGULATORY.SOD.MANAGE)",
        "Read RA views (products, dossiers, CT/RS, licenses, dashboard)",
        "View Audit Trail (AUDIT.READ / TENANT.AUDIT)",
        "Assign Notification Administrator role for Alert Center configuration"
      ],
      "cannot": [
        "Create dossiers (without REGULATORY.DOSSIER.CREATE)",
        "Approve internally for submission",
        "Record submission",
        "Record external MINSA/CSS approval + CT/RS",
        "Replace the Specialist, Reviewer, Approver, or Submitter in the operational flow",
        "Configure Alert Center providers/SMTP/rules (requires Notification Administrator)"
      ],
      "flowStage": "IAM · configuration · no dossier operations",
      "receives": "Access requests and role assignments for the regulatory team.",
      "delivers": "Users with the correct role and SoD enabled so Prep→Review→Approve→Submit works.",
      "screens": [
        "login",
        "tenant-administration",
        "security",
        "regulatory-config",
        "regulatory-sod",
        "regulatory-dashboard",
        "audit-trail"
      ],
      "tutorials": [
        "tac-login",
        "tac-users",
        "tac-roles",
        "tac-configure-ra",
        "tac-sod",
        "tac-no-operate",
        "tac-logout",
        "tac-assign-na"
      ],
      "file": "tenant-administrator.html",
      "testUser": "irvingcorrosk19@gmail.com",
      "testPassword": "OwnerStart!2026"
    },
    {
      "id": "notification-administrator",
      "name": "Notification Administrator",
      "short": "NA",
      "color": "#06b6d4",
      "icon": "bell",
      "purpose": "Configures and operates Alert Center Enterprise: templates, rules, recipients, scheduler, providers, and operations console. Does not administer storage (SoD).",
      "can": [
        "Open Alert Center Inbox and bell (#/alert-center)",
        "Template Center: versiones inmutables, preview, maker-checker (NOTIFICATION.TEMPLATE)",
        "Rules engine: conditions, simulation, publishing (NOTIFICATION.MANAGE)",
        "Directorio de destinatarios (Owner/Rolee/Group/Dept/listas/externos)",
        "Durable scheduler (cron, calendars, quiet hours)",
        "Provider Center: SMTP/M365/SendGrid/Mailgun/Resend/SES (NOTIFICATION.ADMIN)",
        "Operations: queue, DLQ, retry, CSV export (NOTIFICATION.MANAGE)",
        "Review channel audit (AUDIT.READ)"
      ],
      "cannot": [
        "Administer Storage / document providers (Storage Administrator)",
        "Prepare, review, approve, or submit regulatory dossiers",
        "Override business decisions or regulatory SoD"
      ],
      "flowStage": "Configuration y operación del canal de alertas (paralelo al flujo del expediente)",
      "receives": "Role and tenant assignment from Tenant Administrator; domain events (e.g. RA) via dual-write.",
      "delivers": "Active templates/rules/providers; alerts delivered to operational users' Inbox.",
      "screens": [
        "login",
        "alert-center-inbox",
        "alert-center-templates",
        "alert-center-rules",
        "alert-center-scheduler",
        "alert-center-recipients",
        "alert-center-providers",
        "alert-center-operations",
        "audit-trail"
      ],
      "tutorials": [
        "na-login",
        "na-inbox",
        "na-templates",
        "na-rules",
        "na-recipients",
        "na-scheduler",
        "na-providers",
        "na-operations",
        "na-sod-storage"
      ],
      "file": "notification-administrator.html",
      "testUser": "notifications@cert.local",
      "testPassword": "OwnerStart!2026"
    },
    {
      "id": "regulatory-administrator",
      "name": "Regulatory Administrator",
      "short": "RA-ADM",
      "color": "#0ea5e9",
      "icon": "sliders",
      "purpose": "Configures the Regulatory Affairs module: authorities, packs, and REGUTRACK import. Can receive Inbox alerts; does not administer Alert Center.",
      "can": [
        "Regulatory bootstrap (MINSA/CSS authorities + requirement pack)",
        "Import Stage XLSX REGUTRACK (REGULATORY.CONFIGURE)",
        "Manage products and manufacturers (MANAGE)",
        "Manage operating licenses",
        "View SoD Settings y lecturas del módulo",
        "Use Alert Center Inbox (bell / #/alert-center): read, mark, archive, and favorites (NOTIFICATION.READ)"
      ],
      "cannot": [
        "Approve internally (APPROVE_FOR_SUBMISSION)",
        "Record submission (SUBMIT)",
        "Record external decision / CT/RS (APPROVE)",
        "Operate the dossier as Specialist by default",
        "Configure Alert Center (templates, rules, providers) — Notification Administrator role"
      ],
      "flowStage": "Configuration previa al flujo del expediente",
      "receives": "REGUTRACK file and SoD rules from the Tenant Administrator.",
      "delivers": "Catalogs, authorities, published packs, and imports ready for the operational team.",
      "screens": [
        "login",
        "regulatory-config",
        "regulatory-import",
        "regulatory-sod",
        "regulatory-manufacturers",
        "regulatory-licenses",
        "regulatory-alerts",
        "regulatory-dashboard",
        "alert-center-inbox"
      ],
      "tutorials": [
        "adm-bootstrap",
        "adm-authority",
        "adm-import",
        "adm-alerts",
        "adm-sod-view",
        "adm-inbox"
      ],
      "file": "regulatory-administrator.html",
      "testUser": "ra.admin@cert.local",
      "testPassword": "OwnerStart!2026"
    },
    {
      "id": "regulatory-manager",
      "name": "Regulatory Manager",
      "short": "RA-MGR",
      "color": "#f59e0b",
      "icon": "briefcase",
      "purpose": "Supervises the pipeline, records authority observations, and the external decision that creates the CT/RS.",
      "can": [
        "View dashboard, pipeline, portfolio, and aging",
        "Update dossiers (DOSSIER.UPDATE)",
        "Record authority observation (OBSERVATION.MANAGE)",
        "Record external MINSA/CSS approval + CT/RS (DOSSIER.APPROVE)",
        "Manage registrations and renewals (REGISTRATION.MANAGE)",
        "SoD manage and audited emergency override",
        "Use Alert Center Inbox (bell / #/alert-center): read, mark, archive, and favorites (NOTIFICATION.READ)"
      ],
      "cannot": [
        "Replace Specialist + Approver + Submitter at once without override",
        "Represent internal approval as MINSA/CSS approval",
        "Configure Alert Center (templates, rules, providers) — Notification Administrator role"
      ],
      "flowStage": "Observation → Response → External decision → CT/RS → Renewal",
      "receives": "Dossiers sometidos por el Submitter; respuestas del Specialist a observaciones.",
      "delivers": "Active CT/RS y renovaciones iniciadas; excepciones SoD auditadas.",
      "screens": [
        "login",
        "regulatory-dashboard",
        "regulatory-pipeline",
        "regulatory-dossiers",
        "regulatory-registrations",
        "regulatory-alerts",
        "regulatory-sod",
        "alert-center-inbox"
      ],
      "tutorials": [
        "mgr-dashboard",
        "mgr-observe",
        "mgr-external-approve",
        "mgr-renewal",
        "mgr-breakglass",
        "mgr-inbox"
      ],
      "file": "regulatory-manager.html",
      "testUser": "ra.mgr@cert.local",
      "testPassword": "OwnerStart!2026"
    },
    {
      "id": "regulatory-specialist",
      "name": "Regulatory Specialist",
      "short": "RA-SPEC",
      "color": "#22c55e",
      "icon": "file-plus",
      "purpose": "Prepares products and dossiers, requests documents, completes requirements, and responds to observations.",
      "can": [
        "Create product + dossier (PRODUCT.MANAGE + DOSSIER.CREATE)",
        "Transiciones de preparación: Pedir docs, Docs received, Assemble, Declare technically complete",
        "Mark requirement received",
        "Create manufacturer and certificates",
        "Respond to authority observation",
        "Read CT/RS and dashboard",
        "Use Alert Center Inbox (bell / #/alert-center): read, mark, archive, and favorites (NOTIFICATION.READ)"
      ],
      "cannot": [
        "Review their own dossier (PreventSelfReview / SoD)",
        "Approve internally for submission",
        "Record submission",
        "Record external approval / create CT/RS",
        "Configure Alert Center (templates, rules, providers) — Notification Administrator role"
      ],
      "flowStage": "Preparation (Planning → ReadyForSubmission) y respuesta a observaciones",
      "receives": "Packs/authorities from Administrator; Reviewer returns; Manager observations.",
      "delivers": "Technically complete dossier ready for the Reviewer.",
      "screens": [
        "login",
        "regulatory-portfolio",
        "regulatory-dossiers",
        "regulatory-manufacturers",
        "regulatory-pipeline",
        "regulatory-dashboard",
        "alert-center-inbox"
      ],
      "tutorials": [
        "spec-product",
        "spec-mfr",
        "spec-dossier",
        "spec-checklist",
        "spec-ready",
        "spec-respond-obs",
        "spec-fix-return",
        "spec-inbox"
      ],
      "file": "regulatory-specialist.html",
      "testUser": "ra.spec@cert.local",
      "testPassword": "OwnerStart!2026"
    },
    {
      "id": "regulatory-reviewer",
      "name": "Regulatory Reviewer",
      "short": "RA-REV",
      "color": "#a855f7",
      "icon": "search-check",
      "purpose": "Technically reviews each requirement: Accept or Reject. Does not prepare or approve internally.",
      "can": [
        "Open dossiers under review (DOSSIER.READ + REVIEW)",
        "Accept requirement",
        "Reject requirement (with comment)",
        "Read dashboard and CT/RS",
        "Use Alert Center Inbox (bell / #/alert-center): read, mark, archive, and favorites (NOTIFICATION.READ)"
      ],
      "cannot": [
        "Create products/dossiers",
        "Approve internally for submission",
        "Record submission",
        "Prepare the same case when PreventSelfReview is on",
        "Configure Alert Center (templates, rules, providers) — Notification Administrator role"
      ],
      "flowStage": "Technical review (antes de ReadyForSubmission / hacia Approver)",
      "receives": "Dossiers armados por el Specialist.",
      "delivers": "Requisitos aceptados; expediente listo para Declare technically complete / Approver.",
      "screens": [
        "login",
        "regulatory-dossiers",
        "regulatory-pipeline",
        "regulatory-dashboard",
        "alert-center-inbox"
      ],
      "tutorials": [
        "rev-queue",
        "rev-accept",
        "rev-reject",
        "rev-return",
        "rev-inbox"
      ],
      "file": "regulatory-reviewer.html",
      "testUser": "ra.rev@cert.local",
      "testPassword": "OwnerStart!2026"
    },
    {
      "id": "regulatory-approver",
      "name": "Regulatory Approver",
      "short": "RA-APPR",
      "color": "#eab308",
      "icon": "badge-check",
      "purpose": "Grants internal clearance so the dossier can be submitted. Does not represent MINSA/CSS.",
      "can": [
        "View dossiers in Technically complete status",
        "Presionar «Approve internally for submission» (APPROVE_FOR_SUBMISSION)",
        "Use RA read views",
        "Use Alert Center Inbox (bell / #/alert-center): read, mark, archive, and favorites (NOTIFICATION.READ)"
      ],
      "cannot": [
        "Prepare the dossier",
        "Record submission (SeparateApproverAndSubmitter)",
        "Record external approval / CT/RS",
        "Configure Alert Center (templates, rules, providers) — Notification Administrator role"
      ],
      "flowStage": "Internal approval (ReadyForSubmission → ApprovedForSubmission)",
      "receives": "Dossiers declarados técnicamente completos.",
      "delivers": "Expediente con estado «Approved internally for submission» para el Submitter.",
      "screens": [
        "login",
        "regulatory-dossiers",
        "regulatory-pipeline",
        "regulatory-dashboard",
        "alert-center-inbox"
      ],
      "tutorials": [
        "appr-queue",
        "appr-approve",
        "appr-why-no-submit",
        "appr-inbox"
      ],
      "file": "regulatory-approver.html",
      "testUser": "ra.appr@cert.local",
      "testPassword": "OwnerStart!2026"
    },
    {
      "id": "regulatory-submitter",
      "name": "Regulatory Submitter",
      "short": "RA-SUB",
      "color": "#ef4444",
      "icon": "send",
      "purpose": "Records the actual submission to the authority. Does not grant internal approval.",
      "can": [
        "Ver expedientes «Approved internally for submission»",
        "Presionar «Record submission» (DOSSIER.SUBMIT)",
        "Use RA read views",
        "Use Alert Center Inbox (bell / #/alert-center): read, mark, archive, and favorites (NOTIFICATION.READ)"
      ],
      "cannot": [
        "Approve internally",
        "Record external decision / CT/RS",
        "Prepare or review requirements",
        "Configure Alert Center (templates, rules, providers) — Notification Administrator role"
      ],
      "flowStage": "Submission (ApprovedForSubmission → Submitted)",
      "receives": "Dossiers con aprobación interna del Approver.",
      "delivers": "Expediente «Submitted to authority» para seguimiento del Manager.",
      "screens": [
        "login",
        "regulatory-dossiers",
        "regulatory-pipeline",
        "regulatory-dashboard",
        "alert-center-inbox"
      ],
      "tutorials": [
        "sub-queue",
        "sub-submit",
        "sub-why-no-approve",
        "sub-inbox"
      ],
      "file": "regulatory-submitter.html",
      "testUser": "ra.sub@cert.local",
      "testPassword": "OwnerStart!2026"
    },
    {
      "id": "regulatory-viewer",
      "name": "Regulatory Viewer",
      "short": "RA-VIEW",
      "color": "#64748b",
      "icon": "eye",
      "purpose": "Read-only access to the regulatory portfolio, pipeline, and CT/RS.",
      "can": [
        "Ver Dashboard, Portfolio, Pipeline, Dossiers, CT/RS, Alerts",
        "View without modifying",
        "Use Alert Center Inbox (bell / #/alert-center): read, mark, archive, and favorites (NOTIFICATION.READ)"
      ],
      "cannot": [
        "Any mutation button (New, Approve, Submit, Stage, Bootstrap, etc.)",
        "Configure Alert Center (templates, rules, providers) — Notification Administrator role"
      ],
      "flowStage": "Cross-cutting inquiry (no write stage)",
      "receives": "Visibility of flow status after each operational role.",
      "delivers": "Information only; does not hand off changes to the next role.",
      "screens": [
        "login",
        "regulatory-dashboard",
        "regulatory-portfolio",
        "regulatory-pipeline",
        "regulatory-dossiers",
        "regulatory-registrations",
        "regulatory-alerts",
        "alert-center-inbox"
      ],
      "tutorials": [
        "view-read",
        "view-no-edit",
        "view-inbox"
      ],
      "file": "regulatory-viewer.html",
      "testUser": "ra.view@cert.local",
      "testPassword": "OwnerStart!2026"
    },
    {
      "id": "quality-manager",
      "name": "Quality Manager",
      "short": "QM",
      "color": "#14b8a6",
      "icon": "award",
      "purpose": "Cross-cutting QMS coordination. Can record the external CT/RS decision; does not prepare dossiers.",
      "can": [
        "Record external approval / CT/RS (DOSSIER.APPROVE + REGISTRATION.MANAGE)",
        "Read RA dossiers and reports",
        "Approve documents, CAPA, risks, and technical sheets (QMS modules)",
        "View Audit Trail",
        "Use Alert Center Inbox (bell / #/alert-center): read, mark, archive, and favorites (NOTIFICATION.READ)"
      ],
      "cannot": [
        "Prepare dossiers (no default prep CREATE/UPDATE)",
        "Replace the Regulatory Manager in daily supervision except for APPROVE permission",
        "Configure Alert Center (templates, rules, providers) — Notification Administrator role"
      ],
      "flowStage": "External decision / CT/RS (junto o en apoyo al Manager)",
      "receives": "Dossiers sometidos listos para decisión de autoridad.",
      "delivers": "External approval and CT/RS record; QMS traceability.",
      "screens": [
        "login",
        "regulatory-dossiers",
        "regulatory-registrations",
        "regulatory-dashboard",
        "audit-trail",
        "alert-center-inbox"
      ],
      "tutorials": [
        "qm-external",
        "qm-limits",
        "qm-audit",
        "qm-inbox"
      ],
      "file": "quality-manager.html",
      "testUser": "ra.qm@cert.local",
      "testPassword": "OwnerStart!2026"
    },
    {
      "id": "supplier-manager",
      "name": "Supplier Manager",
      "short": "SUP",
      "color": "#f97316",
      "icon": "truck",
      "purpose": "Manages suppliers: dossier, documents, evaluations, homologation, and expiration alerts. Does not operate regulatory dossiers or configure Alert Center.",
      "can": [
        "Open Supplier Management (#/suppliers) with SUPPLIER.READ",
        "Create suppliers (legal name, tax ID, country) — SUPPLIER.CREATE",
        "Update suppliers, suspend, and reject documents — SUPPLIER.UPDATE",
        "Validate documents and homologate suppliers — SUPPLIER.APPROVE",
        "Read controlled documents and reports (DOCUMENT.READ / REPORT.READ)",
        "View Audit Trail (AUDIT.READ)",
        "Open Supplier Portal (#/supplier-portal) for supplier collaboration"
      ],
      "cannot": [
        "Prepare, review, approve, or submit regulatory dossiers (RA module)",
        "Approve CAPA/QMS documents as Quality Manager",
        "Configurar providers SMTP de Alert Center (eso es Notification Administrator; «Providers» del canal ≠ Supplier Management)",
        "Administer Storage / tenant users"
      ],
      "flowStage": "QMS · supplier lifecycle (create → docs → evaluation → homologation)",
      "receives": "Supplier create/evaluation requests and documents to validate.",
      "delivers": "Supplier registered, documented, evaluated, and homologated (or suspended) with Audit Trail evidence.",
      "screens": [
        "login",
        "suppliers",
        "supplier-portal",
        "audit-trail"
      ],
      "tutorials": [
        "sup-login",
        "sup-open",
        "sup-create",
        "sup-lifecycle",
        "sup-portal",
        "sup-vs-na",
        "sup-audit"
      ],
      "file": "supplier-manager.html",
      "testUser": "supplier@cert.local",
      "testPassword": "OwnerStart!2026"
    }
  ],
  "screens": [
    {
      "id": "login",
      "name": "Sign in",
      "route": "#/login",
      "module": "Auth",
      "objective": "Identify the user and obtain a JWT token for the tenant."
    },
    {
      "id": "tenant-administration",
      "name": "Tenant Administration",
      "route": "#/tenant-administration",
      "module": "Enterprise",
      "objective": "Manage tenant users, roles, and profile."
    },
    {
      "id": "security",
      "name": "Security",
      "route": "#/security",
      "module": "Enterprise",
      "objective": "Configuration de seguridad del tenant (MFA/SSO según permisos)."
    },
    {
      "id": "audit-trail",
      "name": "Audit Trail",
      "route": "#/audit-trail",
      "module": "Command Center",
      "objective": "Review audit events."
    },
    {
      "id": "regulatory-shell",
      "name": "Regulatory Affairs Console",
      "route": "#/regulatory",
      "module": "Regulatory Affairs",
      "objective": "Container for all RA views."
    },
    {
      "id": "regulatory-dashboard",
      "name": "Dashboard RA",
      "route": "#/regulatory → Dashboard",
      "module": "Regulatory Affairs",
      "objective": "Metrics for products, active CTs, in progress, critical requirements, stalled >14d, expiring soon."
    },
    {
      "id": "regulatory-portfolio",
      "name": "Portfolio",
      "route": "#/regulatory → Portfolio",
      "module": "Regulatory Affairs",
      "objective": "List products and create product + dossier."
    },
    {
      "id": "regulatory-pipeline",
      "name": "Pipeline",
      "route": "#/regulatory → Pipeline",
      "module": "Regulatory Affairs",
      "objective": "Kanban by dossier status + Overdue + Renewal."
    },
    {
      "id": "regulatory-dossiers",
      "name": "Dossiers",
      "route": "#/regulatory → Dossiers",
      "module": "Regulatory Affairs",
      "objective": "List and open the dossier workspace."
    },
    {
      "id": "regulatory-dossier-detail",
      "name": "Dossier workspace",
      "route": "#/regulatory → Dossiers → detalle",
      "module": "Regulatory Affairs",
      "objective": "Run prep, review, internal approval, submission, observation, and external approval."
    },
    {
      "id": "regulatory-registrations",
      "name": "CT/RS registrations",
      "route": "#/regulatory → CT/RS registrations",
      "module": "Regulatory Affairs",
      "objective": "View CT/RS numbers, issuance, and expiration."
    },
    {
      "id": "regulatory-manufacturers",
      "name": "Manufacturers",
      "route": "#/regulatory → Manufacturers",
      "module": "Regulatory Affairs",
      "objective": "Create manufacturers and certificates."
    },
    {
      "id": "regulatory-licenses",
      "name": "Licenses",
      "route": "#/regulatory → Licenses",
      "module": "Regulatory Affairs",
      "objective": "Register operating licenses."
    },
    {
      "id": "regulatory-alerts",
      "name": "Alerts",
      "route": "#/regulatory → Alerts",
      "module": "Regulatory Affairs",
      "objective": "Evaluate expiration / operational risk alerts."
    },
    {
      "id": "regulatory-import",
      "name": "Import",
      "route": "#/regulatory → Import",
      "module": "Regulatory Affairs",
      "objective": "Stage XLSX from the REGUTRACK workbook."
    },
    {
      "id": "regulatory-config",
      "name": "Configuration",
      "route": "#/regulatory → Configuration",
      "module": "Regulatory Affairs",
      "objective": "Regulatory bootstrap (authorities + pack)."
    },
    {
      "id": "regulatory-sod",
      "name": "SoD Settings",
      "route": "#/regulatory → SoD Settings",
      "module": "Regulatory Affairs",
      "objective": "Review segregation of duties policy."
    },
    {
      "id": "alert-center-inbox",
      "name": "Alert Center · Inbox",
      "route": "#/alert-center",
      "module": "Alert Center",
      "objective": "Per-user persistent notification inbox (bell). Read, filter, mark, archive, and favorites."
    },
    {
      "id": "alert-center-templates",
      "name": "Alert Center · Template Center",
      "route": "#/alert-center → Template Center",
      "module": "Alert Center",
      "objective": "Manage versioned templates with HTML sanitization and maker-checker approval."
    },
    {
      "id": "alert-center-rules",
      "name": "Alert Center · Rules",
      "route": "#/alert-center → Rules",
      "module": "Alert Center",
      "objective": "Define conditions, recipients, channels, and alert rule simulation."
    },
    {
      "id": "alert-center-scheduler",
      "name": "Alert Center · Scheduler",
      "route": "#/alert-center → Schedules",
      "module": "Alert Center",
      "objective": "Schedules durables (cron), calendarios y quiet hours."
    },
    {
      "id": "alert-center-recipients",
      "name": "Alert Center · Recipients",
      "route": "#/alert-center → Recipients",
      "module": "Alert Center",
      "objective": "Resolution directory: Owner, Rolee, Group, Department, lists, and authorized externals."
    },
    {
      "id": "alert-center-providers",
      "name": "Alert Center · Provider Center",
      "route": "#/alert-center → Providers",
      "module": "Alert Center",
      "objective": "Configure delivery providers (SMTP/M365/SendGrid/etc.), write-only secrets, and connection tests."
    },
    {
      "id": "alert-center-operations",
      "name": "Alert Center · Operations",
      "route": "#/alert-center → Operations",
      "module": "Alert Center",
      "objective": "Queue telemetry, messages, DLQ, retries, and CSV export."
    },
    {
      "id": "suppliers",
      "name": "Supplier Management",
      "route": "#/suppliers",
      "module": "Suppliers",
      "objective": "Supplier dossier, documents, evaluations, homologation, and expiration alerts."
    },
    {
      "id": "supplier-portal",
      "name": "Supplier Portal",
      "route": "#/supplier-portal",
      "module": "Suppliers",
      "objective": "Collaborative portal for suppliers: documents, homologation, and responses."
    }
  ],
  "fields": [
    {
      "id": "email",
      "screen": "login",
      "label": "Email",
      "tech": "email",
      "type": "email",
      "required": true,
      "purpose": "Identifica al usuario en el tenant.",
      "example": "ra.spec@cert.local",
      "invalid": "texto sin @",
      "format": "email",
      "max": 256,
      "roles": [
        "*"
      ]
    },
    {
      "id": "password",
      "screen": "login",
      "label": "Password",
      "tech": "password",
      "type": "password",
      "required": true,
      "purpose": "Autenticación.",
      "example": "(la asignada por TAC)",
      "invalid": "vacía",
      "format": "secreto",
      "roles": [
        "*"
      ]
    },
    {
      "id": "brand",
      "screen": "regulatory-portfolio",
      "label": "Brand",
      "tech": "brand",
      "type": "text",
      "required": true,
      "purpose": "Brand comercial del dispositivo.",
      "example": "DEMO",
      "invalid": "(vacío)",
      "max": 120,
      "roles": [
        "regulatory-specialist",
        "regulatory-administrator"
      ]
    },
    {
      "id": "regulatoryName",
      "screen": "regulatory-portfolio",
      "label": "Name regulatorio",
      "tech": "regulatoryName",
      "type": "text",
      "required": true,
      "purpose": "Name oficial del producto para expediente y CT/RS. Puede diferir del comercial.",
      "example": "PRODUCTO DEMO",
      "invalid": "(vacío)",
      "max": 320,
      "roles": [
        "regulatory-specialist",
        "regulatory-administrator"
      ]
    },
    {
      "id": "catalogCode",
      "screen": "regulatory-portfolio",
      "label": "Catalog code",
      "tech": "catalogCode",
      "type": "code",
      "required": true,
      "purpose": "Código único por tenant. Duplicado genera error.",
      "example": "CAT-123456",
      "invalid": "código ya existente",
      "max": 120,
      "roles": [
        "regulatory-specialist",
        "regulatory-administrator"
      ]
    },
    {
      "id": "riskClass",
      "screen": "regulatory-portfolio",
      "label": "Risk class",
      "tech": "riskClass",
      "type": "select",
      "required": true,
      "purpose": "Clase A, B o C del dispositivo. No es el módulo Risk Management. Influye en Requirement Pack.",
      "example": "A",
      "invalid": "valor fuera de A/B/C",
      "allowed": [
        "A",
        "B",
        "C"
      ],
      "roles": [
        "regulatory-specialist",
        "regulatory-administrator"
      ]
    },
    {
      "id": "countryCode",
      "screen": "regulatory-portfolio",
      "label": "Country",
      "tech": "countryCode",
      "type": "text",
      "required": true,
      "purpose": "Código de país del producto (UI demo usa PA).",
      "example": "PA",
      "invalid": "(vacío)",
      "roles": [
        "regulatory-specialist"
      ]
    },
    {
      "id": "mfrLegalName",
      "screen": "regulatory-manufacturers",
      "label": "Name legal fabricante",
      "tech": "legalName",
      "type": "text",
      "required": true,
      "purpose": "Legal name del fabricante.",
      "example": "Acme Medical Co.",
      "invalid": "(vacío)",
      "max": 220,
      "roles": [
        "regulatory-specialist",
        "regulatory-administrator"
      ]
    },
    {
      "id": "mfrCountry",
      "screen": "regulatory-manufacturers",
      "label": "Country",
      "tech": "countryCode",
      "type": "text",
      "required": true,
      "purpose": "Country del fabricante.",
      "example": "CN",
      "invalid": "(vacío)",
      "roles": [
        "regulatory-specialist",
        "regulatory-administrator"
      ]
    },
    {
      "id": "obsDescription",
      "screen": "regulatory-dossier-detail",
      "label": "Observation description",
      "tech": "description",
      "type": "textarea",
      "required": true,
      "purpose": "Texto de la observación emitida por la autoridad.",
      "example": "Falta actualización de literatura técnica",
      "invalid": "(vacío)",
      "max": 4000,
      "roles": [
        "regulatory-manager"
      ]
    },
    {
      "id": "ctrsNumber",
      "screen": "regulatory-dossier-detail",
      "label": "CT/RS number",
      "tech": "registrationNumber",
      "type": "text",
      "required": true,
      "purpose": "Número emitido por la autoridad. No lo genera Compliance 360.",
      "example": "MQ-4521-07-26",
      "invalid": "(vacío)",
      "max": 120,
      "roles": [
        "regulatory-manager",
        "quality-manager"
      ]
    },
    {
      "id": "ctrsExpires",
      "screen": "regulatory-dossier-detail",
      "label": "ISO expiration",
      "tech": "expiresOn",
      "type": "date",
      "required": true,
      "purpose": "Fecha de vencimiento del CT/RS (YYYY-MM-DD).",
      "example": "2029-07-13",
      "invalid": "2029/07/13 o fecha anterior a emisión",
      "format": "YYYY-MM-DD",
      "roles": [
        "regulatory-manager",
        "quality-manager"
      ]
    },
    {
      "id": "licenseCompany",
      "screen": "regulatory-licenses",
      "label": "Company",
      "tech": "companyName",
      "type": "text",
      "required": true,
      "purpose": "Name de la empresa titular de la licencia operativa.",
      "example": "Irving Corro S.A",
      "invalid": "(vacío)",
      "roles": [
        "regulatory-administrator"
      ]
    },
    {
      "id": "licenseType",
      "screen": "regulatory-licenses",
      "label": "Type de licencia",
      "tech": "licenseType",
      "type": "text",
      "required": true,
      "purpose": "Type/descripción de la licencia operativa.",
      "example": "Distribución de dispositivos médicos",
      "invalid": "(vacío)",
      "roles": [
        "regulatory-administrator"
      ]
    },
    {
      "id": "opportunityAmount",
      "screen": "regulatory-dashboard",
      "label": "Opportunity Amount",
      "tech": "opportunityAmount",
      "type": "currency",
      "required": false,
      "purpose": "Valor comercial asociado al producto/expediente. No cambia la decisión de autoridad; alimenta priorización y dashboard.",
      "example": "15000.00",
      "invalid": "texto no numérico",
      "roles": [
        "regulatory-specialist",
        "regulatory-manager"
      ]
    },
    {
      "id": "maxReception",
      "screen": "regulatory-dossier-detail",
      "label": "Maximum reception date",
      "tech": "maximumReceptionOn",
      "type": "datetime",
      "required": false,
      "purpose": "Límite para recibir documentos del fabricante. Puede generar alertas si se vence en estado Waiting for manufacturer docs.",
      "example": "2026-08-01T00:00:00Z",
      "invalid": "fecha mal formada",
      "roles": [
        "regulatory-specialist"
      ]
    },
    {
      "id": "alert-search",
      "screen": "alert-center-inbox",
      "label": "Search (subject or body)",
      "required": false,
      "type": "text",
      "hint": "Filtra notificaciones del Inbox.",
      "example": "expediente"
    },
    {
      "id": "alert-rule-code",
      "screen": "alert-center-rules",
      "label": "Rule code",
      "required": true,
      "type": "text",
      "hint": "Identificador estable de la regla.",
      "example": "RA-DOSSIER-STATUS-HIGH"
    },
    {
      "id": "alert-provider-type",
      "screen": "alert-center-providers",
      "label": "Type de proveedor",
      "required": true,
      "type": "select",
      "hint": "SMTP, Microsoft365, SendGrid, Mailgun, Resend o SES.",
      "example": "Smtp"
    },
    {
      "id": "supplier-legal-name",
      "screen": "suppliers",
      "label": "Legal name",
      "tech": "legalName",
      "type": "text",
      "required": true,
      "purpose": "Name legal del proveedor en el expediente de homologación.",
      "example": "Proveedor Enterprise Demo S.A.",
      "invalid": "(vacío)",
      "max": 220,
      "roles": [
        "supplier-manager"
      ]
    },
    {
      "id": "supplier-tax-id",
      "screen": "suppliers",
      "label": "Tax identifier",
      "tech": "taxIdentifier",
      "type": "text",
      "required": true,
      "purpose": "RUC / NIT / tax ID del proveedor. Debe ser único en el tenant.",
      "example": "RUC-1551234567-2-2026",
      "invalid": "(vacío) o duplicado",
      "max": 80,
      "roles": [
        "supplier-manager"
      ]
    },
    {
      "id": "supplier-country",
      "screen": "suppliers",
      "label": "Country",
      "tech": "countryCode",
      "type": "text",
      "required": false,
      "purpose": "Código ISO de 2 letras del país del proveedor.",
      "example": "PA",
      "invalid": "más de 2 caracteres",
      "max": 2,
      "roles": [
        "supplier-manager"
      ]
    }
  ],
  "buttons": [
    {
      "id": "login-submit",
      "screen": "login",
      "label": "Sign in / Complete secure login",
      "action": "POST /api/v1/auth/login",
      "roles": [
        "*"
      ],
      "pre": "Credenciales válidas",
      "result": "Token + redirección al dashboard"
    },
    {
      "id": "new-product",
      "screen": "regulatory-portfolio",
      "label": "New product + dossier",
      "action": "POST product + POST dossier",
      "roles": [
        "regulatory-specialist",
        "regulatory-administrator"
      ],
      "perm": "PRODUCT.MANAGE + DOSSIER.CREATE",
      "pre": "Bootstrap/autoridad disponible",
      "result": "Producto en portafolio y expediente en Planning"
    },
    {
      "id": "ask-docs",
      "screen": "regulatory-dossier-detail",
      "label": "Request manufacturer docs",
      "action": "POST …/transition → WaitingManufacturerDocuments",
      "roles": [
        "regulatory-specialist"
      ],
      "perm": "DOSSIER.UPDATE",
      "pre": "Estado Planning (u permitido)",
      "result": "Estado Waiting for manufacturer docs"
    },
    {
      "id": "docs-received",
      "screen": "regulatory-dossier-detail",
      "label": "Docs received",
      "action": "POST …/transition → DocumentsReceived",
      "roles": [
        "regulatory-specialist"
      ],
      "perm": "DOSSIER.UPDATE",
      "result": "Estado Docs received"
    },
    {
      "id": "assemble",
      "screen": "regulatory-dossier-detail",
      "label": "Assemble",
      "action": "POST …/transition → Assembling",
      "roles": [
        "regulatory-specialist"
      ],
      "perm": "DOSSIER.UPDATE",
      "result": "Estado Assembling dossier"
    },
    {
      "id": "declare-ready",
      "screen": "regulatory-dossier-detail",
      "label": "Declare technically complete",
      "action": "POST …/transition → ReadyForSubmission",
      "roles": [
        "regulatory-specialist"
      ],
      "perm": "DOSSIER.UPDATE",
      "result": "Listo para aprobación interna"
    },
    {
      "id": "mark-received",
      "screen": "regulatory-dossier-detail",
      "label": "Mark as received",
      "action": "PUT requirement status Received",
      "roles": [
        "regulatory-specialist"
      ],
      "perm": "REQUIREMENT.MANAGE / UPDATE",
      "result": "Requisito marcado recibido"
    },
    {
      "id": "accept-req",
      "screen": "regulatory-dossier-detail",
      "label": "Accept",
      "action": "PUT requirement status Accepted",
      "roles": [
        "regulatory-reviewer"
      ],
      "perm": "DOSSIER.REVIEW",
      "result": "Requisito aceptado"
    },
    {
      "id": "reject-req",
      "screen": "regulatory-dossier-detail",
      "label": "Reject",
      "action": "PUT requirement status Rejected",
      "roles": [
        "regulatory-reviewer"
      ],
      "perm": "DOSSIER.REVIEW",
      "result": "Requisito rechazado; Specialist corrige"
    },
    {
      "id": "approve-internal",
      "screen": "regulatory-dossier-detail",
      "label": "Approve internally for submission",
      "action": "POST …/approve-for-submission",
      "roles": [
        "regulatory-approver"
      ],
      "perm": "APPROVE_FOR_SUBMISSION",
      "pre": "ReadyForSubmission",
      "result": "ApprovedForSubmission — NO es aprobación MINSA/CSS"
    },
    {
      "id": "submit",
      "screen": "regulatory-dossier-detail",
      "label": "Record submission",
      "action": "POST …/submit",
      "roles": [
        "regulatory-submitter"
      ],
      "perm": "DOSSIER.SUBMIT",
      "pre": "ApprovedForSubmission (SoD ON)",
      "result": "Submitted — sometimiento registrado"
    },
    {
      "id": "observe",
      "screen": "regulatory-dossier-detail",
      "label": "Record authority observation",
      "action": "POST …/observations",
      "roles": [
        "regulatory-manager"
      ],
      "perm": "OBSERVATION.MANAGE",
      "pre": "Submitted / UnderAuthorityReview",
      "result": "Observed — observación recibida de la autoridad"
    },
    {
      "id": "respond-obs",
      "screen": "regulatory-dossier-detail",
      "label": "Respond",
      "action": "POST …/observations/{id}/respond",
      "roles": [
        "regulatory-specialist"
      ],
      "perm": "OBSERVATION.MANAGE",
      "pre": "Observation abierta",
      "result": "CorrectingObservation / respuesta registrada"
    },
    {
      "id": "approve-ext",
      "screen": "regulatory-dossier-detail",
      "label": "Record MINSA/CSS approval + CT/RS",
      "action": "POST …/approve",
      "roles": [
        "regulatory-manager",
        "quality-manager"
      ],
      "perm": "DOSSIER.APPROVE",
      "pre": "CT/RS number + vencimiento",
      "result": "Approved + Active CT/RS"
    },
    {
      "id": "add-mfr",
      "screen": "regulatory-manufacturers",
      "label": "Create manufacturer",
      "action": "POST manufacturer",
      "roles": [
        "regulatory-specialist",
        "regulatory-administrator"
      ],
      "perm": "MANUFACTURER_DOCUMENT.MANAGE",
      "result": "Fabricante listado (+ cert ISO13485 en flujo demo)"
    },
    {
      "id": "add-lic",
      "screen": "regulatory-licenses",
      "label": "New license",
      "action": "POST license",
      "roles": [
        "regulatory-administrator"
      ],
      "perm": "LICENSE.MANAGE",
      "result": "Licencia en listado"
    },
    {
      "id": "stage-xlsx",
      "screen": "regulatory-import",
      "label": "Stage XLSX",
      "action": "POST import stage",
      "roles": [
        "regulatory-administrator"
      ],
      "perm": "CONFIGURE",
      "result": "Job de importación en staging"
    },
    {
      "id": "bootstrap",
      "screen": "regulatory-config",
      "label": "Regulatory bootstrap",
      "action": "Seed authorities + pack",
      "roles": [
        "regulatory-administrator",
        "tenant-administrator"
      ],
      "perm": "CONFIGURE",
      "result": "MINSA/CSS + pack de requisitos"
    },
    {
      "id": "back-dossiers",
      "screen": "regulatory-dossier-detail",
      "label": "← Dossiers",
      "action": "Volver al listado",
      "roles": [
        "*"
      ],
      "result": "Vista Dossiers"
    },
    {
      "id": "alert-bell",
      "screen": "alert-center-inbox",
      "label": "Campana Alert Center",
      "action": "Navega a #/alert-center",
      "roles": [
        "*"
      ],
      "perm": "NOTIFICATION.READ",
      "pre": "Usuario autenticado con permiso de lectura",
      "result": "Abre Inbox de notificaciones"
    },
    {
      "id": "alert-mark-read",
      "screen": "alert-center-inbox",
      "label": "Brandr leída / Brandr todas leídas",
      "action": "POST /alert-center/inbox/.../actions",
      "roles": [
        "*"
      ],
      "perm": "NOTIFICATION.READ",
      "result": "Estado Unread → Read"
    },
    {
      "id": "alert-favorite",
      "screen": "alert-center-inbox",
      "label": "Brandr favorito",
      "action": "POST inbox Favorite/Unfavorite",
      "roles": [
        "*"
      ],
      "perm": "NOTIFICATION.READ",
      "result": "Ítem marcado como favorito"
    },
    {
      "id": "alert-archive",
      "screen": "alert-center-inbox",
      "label": "Archive",
      "action": "POST inbox Archive",
      "roles": [
        "*"
      ],
      "perm": "NOTIFICATION.READ",
      "result": "Ítem archivado"
    },
    {
      "id": "alert-open-templates",
      "screen": "alert-center-templates",
      "label": "Template Center",
      "action": "UI → Template Center",
      "roles": [
        "notification-administrator"
      ],
      "perm": "NOTIFICATION.TEMPLATE / ADMIN",
      "result": "Lista de plantillas versionadas"
    },
    {
      "id": "alert-create-rule",
      "screen": "alert-center-rules",
      "label": "Create rule",
      "action": "POST /alert-center/rules",
      "roles": [
        "notification-administrator"
      ],
      "perm": "NOTIFICATION.MANAGE",
      "result": "Draft de regla creado"
    },
    {
      "id": "alert-configure-provider",
      "screen": "alert-center-providers",
      "label": "Configure provider",
      "action": "POST /alert-center/providers",
      "roles": [
        "notification-administrator"
      ],
      "perm": "NOTIFICATION.ADMIN",
      "result": "Proveedor configurado (secretos write-only)"
    },
    {
      "id": "alert-ops-retry",
      "screen": "alert-center-operations",
      "label": "Retry / message actions",
      "action": "POST /alert-center/operations/messages/{id}/actions",
      "roles": [
        "notification-administrator"
      ],
      "perm": "NOTIFICATION.MANAGE",
      "result": "Mensaje reencolado o acción aplicada"
    },
    {
      "id": "alert-ops-export",
      "screen": "alert-center-operations",
      "label": "Export CSV",
      "action": "GET /alert-center/operations/export.csv",
      "roles": [
        "notification-administrator"
      ],
      "perm": "NOTIFICATION.READ / MANAGE",
      "result": "Descarga CSV operativo"
    },
    {
      "id": "supplier-create",
      "screen": "suppliers",
      "label": "Create live record",
      "action": "POST /tenants/{tenant}/suppliers",
      "roles": [
        "supplier-manager"
      ],
      "perm": "SUPPLIER.CREATE",
      "pre": "Legal name + identificación fiscal",
      "result": "Proveedor listado en Supplier Management"
    },
    {
      "id": "supplier-open-module",
      "screen": "suppliers",
      "label": "Nav · Suppliers",
      "action": "Navegar a #/suppliers",
      "roles": [
        "supplier-manager"
      ],
      "perm": "SUPPLIER.READ",
      "result": "Abre el módulo Supplier Management"
    }
  ],
  "workflow": {
    "title": "Certified dossier workflow",
    "steps": [
      {
        "id": "prep",
        "status": "Planning…ReadyForSubmission",
        "label": "Preparation",
        "role": "Regulatory Specialist",
        "ui": [
          "Request manufacturer docs",
          "Docs received",
          "Assemble",
          "Mark as received",
          "Declare technically complete"
        ]
      },
      {
        "id": "review",
        "status": "Assembling / ReadyForSubmission",
        "label": "Technical review",
        "role": "Regulatory Reviewer",
        "ui": [
          "Accept",
          "Reject"
        ]
      },
      {
        "id": "internal",
        "status": "ReadyForSubmission → ApprovedForSubmission",
        "label": "Internal approval for submission",
        "role": "Regulatory Approver",
        "ui": [
          "Approve internally for submission"
        ]
      },
      {
        "id": "submit",
        "status": "ApprovedForSubmission → Submitted",
        "label": "Submission",
        "role": "Regulatory Submitter",
        "ui": [
          "Record submission"
        ]
      },
      {
        "id": "authority",
        "status": "Submitted → UnderAuthorityReview",
        "label": "Authority review",
        "role": "Regulatory Manager (seguimiento)",
        "ui": []
      },
      {
        "id": "obs",
        "status": "Observed",
        "label": "Observation",
        "role": "Regulatory Manager",
        "ui": [
          "Record authority observation"
        ]
      },
      {
        "id": "response",
        "status": "CorrectingObservation",
        "label": "Response",
        "role": "Regulatory Specialist",
        "ui": [
          "Respond"
        ]
      },
      {
        "id": "resubmit",
        "status": "Resubmitted",
        "label": "Resubmission",
        "role": "Regulatory Submitter / transición",
        "ui": [
          "Record submission / transition Resubmitted"
        ]
      },
      {
        "id": "external",
        "status": "Approved",
        "label": "External decision",
        "role": "Regulatory Manager / Quality Manager",
        "ui": [
          "Record MINSA/CSS approval + CT/RS"
        ]
      },
      {
        "id": "ctrs",
        "status": "SanitaryRegistration",
        "label": "Active CT/RS",
        "role": "Manager / QM",
        "ui": [
          "CT/RS registrations"
        ]
      },
      {
        "id": "renewal",
        "status": "Renovacion (pipeline)",
        "label": "Renewal",
        "role": "Regulatory Manager",
        "ui": [
          "Pipeline Renovacion / StartRenewal"
        ]
      }
    ],
    "statusLabels": {
      "Draft": "Draft",
      "Planning": "Planning / Preparation",
      "WaitingManufacturerDocuments": "Waiting for manufacturer docs",
      "DocumentsReceived": "Docs received",
      "Assembling": "Assembling dossier",
      "ReadyForSubmission": "Technically complete / Ready for internal approval",
      "ApprovedForSubmission": "Approved internally for submission",
      "Submitted": "Submitted to authority",
      "UnderAuthorityReview": "Under authority review",
      "Observed": "Observed by authority",
      "CorrectingObservation": "Correcting observation",
      "Resubmitted": "Resubmitted",
      "Approved": "Recorded MINSA/CSS approval (external)",
      "Rejected": "External rejection by authority"
    }
  },
  "glossary": [
    {
      "term": "Tenant",
      "def": "Isolated organization in Compliance 360 (ej. Irving Corro S.A).",
      "example": "TenantId en el JWT",
      "screens": [
        "login",
        "tenant-administration"
      ],
      "roles": [
        "tenant-administrator"
      ]
    },
    {
      "term": "Regulatory Affairs",
      "def": "Module de asuntos regulatorios de dispositivos médicos.",
      "example": "Menú Regulatory Management",
      "screens": [
        "regulatory-shell"
      ],
      "roles": [
        "*"
      ]
    },
    {
      "term": "Expediente / Dossier",
      "def": "Caso de registro ante una autoridad (MINSA/CSS).",
      "example": "Caso CASE-…",
      "screens": [
        "regulatory-dossiers"
      ],
      "roles": [
        "regulatory-specialist"
      ]
    },
    {
      "term": "Requirement Pack",
      "def": "Plantilla publicada de requisitos (ej. pack bootstrap con 22 ítems).",
      "example": "Regulatory bootstrap",
      "screens": [
        "regulatory-config"
      ],
      "roles": [
        "regulatory-administrator"
      ]
    },
    {
      "term": "Requisito",
      "def": "Ítem del checklist del expediente que se marca, acepta o rechaza.",
      "example": "Literatura técnica",
      "screens": [
        "regulatory-dossier-detail"
      ],
      "roles": [
        "regulatory-reviewer"
      ]
    },
    {
      "term": "Fabricante",
      "def": "Perfil del fabricante y sus certificados (ej. ISO 13485).",
      "example": "Create manufacturer",
      "screens": [
        "regulatory-manufacturers"
      ],
      "roles": [
        "regulatory-specialist"
      ]
    },
    {
      "term": "Autoridad",
      "def": "Entidad reguladora (MINSA, CSS u otra configurada).",
      "example": "Código MINSA",
      "screens": [
        "regulatory-config"
      ],
      "roles": [
        "regulatory-administrator"
      ]
    },
    {
      "term": "MINSA",
      "def": "Ministerio de Salud — autoridad típica en el bootstrap.",
      "example": "Aprobación MINSA/CSS",
      "screens": [
        "regulatory-dossier-detail"
      ],
      "roles": [
        "regulatory-manager"
      ]
    },
    {
      "term": "CSS",
      "def": "Caja de Seguro Social — autoridad típica en el bootstrap.",
      "example": "Autoridad CSS",
      "screens": [
        "regulatory-config"
      ],
      "roles": [
        "regulatory-administrator"
      ]
    },
    {
      "term": "CT/RS",
      "def": "Certificado / Registro Sanitario emitido por la autoridad. Se registra tras la aprobación externa.",
      "example": "MQ-4521-07-26",
      "screens": [
        "regulatory-registrations"
      ],
      "roles": [
        "regulatory-manager"
      ]
    },
    {
      "term": "Risk class",
      "def": "Clasificación A/B/C del dispositivo. Distinta del módulo Risk Management.",
      "example": "A",
      "screens": [
        "regulatory-portfolio"
      ],
      "roles": [
        "regulatory-specialist"
      ]
    },
    {
      "term": "Aprobación interna",
      "def": "Autorización interna para poder someter. Estado ApprovedForSubmission. No es decisión de MINSA/CSS.",
      "example": "Approve internally for submission",
      "screens": [
        "regulatory-dossier-detail"
      ],
      "roles": [
        "regulatory-approver"
      ]
    },
    {
      "term": "Submission",
      "def": "Registro de que el expediente fue enviado a la autoridad.",
      "example": "Record submission",
      "screens": [
        "regulatory-dossier-detail"
      ],
      "roles": [
        "regulatory-submitter"
      ]
    },
    {
      "term": "Observation",
      "def": "Hallazgo de la autoridad que debe responderse.",
      "example": "Record authority observation",
      "screens": [
        "regulatory-dossier-detail"
      ],
      "roles": [
        "regulatory-manager"
      ]
    },
    {
      "term": "Resubmission",
      "def": "Nuevo envío tras corregir una observación.",
      "example": "Estado Resubmitted",
      "screens": [
        "regulatory-pipeline"
      ],
      "roles": [
        "regulatory-submitter"
      ]
    },
    {
      "term": "External decision",
      "def": "Aprobación o rechazo emitido por la autoridad, registrado en el sistema.",
      "example": "Record MINSA/CSS approval + CT/RS",
      "screens": [
        "regulatory-dossier-detail"
      ],
      "roles": [
        "regulatory-manager"
      ]
    },
    {
      "term": "Renewal",
      "def": "Inicio de un nuevo ciclo cuando el CT/RS vence o está por vencer.",
      "example": "Columna Renovacion en Pipeline",
      "screens": [
        "regulatory-pipeline"
      ],
      "roles": [
        "regulatory-manager"
      ]
    },
    {
      "term": "Licencia operativa",
      "def": "Licencia de la empresa (no el CT/RS del producto).",
      "example": "New license",
      "screens": [
        "regulatory-licenses"
      ],
      "roles": [
        "regulatory-administrator"
      ]
    },
    {
      "term": "SoD",
      "def": "Segregation of Duties: impide que la misma persona prepare, revise, apruebe y someta.",
      "example": "SoD Settings",
      "screens": [
        "regulatory-sod"
      ],
      "roles": [
        "tenant-administrator"
      ]
    },
    {
      "term": "RBAC",
      "def": "Control de acceso por roles y permisos atómicos.",
      "example": "REGULATORY.DOSSIER.SUBMIT",
      "screens": [
        "tenant-administration"
      ],
      "roles": [
        "tenant-administrator"
      ]
    },
    {
      "term": "Pipeline",
      "def": "Vista kanban del estado de todos los expedientes.",
      "example": "Columnas Planning…Approved",
      "screens": [
        "regulatory-pipeline"
      ],
      "roles": [
        "regulatory-manager"
      ]
    },
    {
      "term": "Portfolio / Portfolio",
      "def": "Lista de productos del tenant.",
      "example": "New product + dossier",
      "screens": [
        "regulatory-portfolio"
      ],
      "roles": [
        "regulatory-specialist"
      ]
    },
    {
      "term": "Aging",
      "def": "Dossiers detenidos más de 14 días (métrica del dashboard).",
      "example": "Detenidos >14d",
      "screens": [
        "regulatory-dashboard"
      ],
      "roles": [
        "regulatory-manager"
      ]
    },
    {
      "term": "Alert",
      "def": "Aviso de vencimiento o condición operativa evaluada por el sistema.",
      "example": "Vista Alerts",
      "screens": [
        "regulatory-alerts"
      ],
      "roles": [
        "regulatory-viewer"
      ]
    },
    {
      "term": "Audit Trail",
      "def": "Historical record of system actions.",
      "example": "#/audit-trail",
      "screens": [
        "audit-trail"
      ],
      "roles": [
        "quality-manager",
        "supplier-manager"
      ]
    },
    {
      "term": "Supplier Management",
      "def": "Module QMS para expediente de proveedores, documentos, evaluaciones y homologación. Route #/suppliers. No es el Provider Center de Alert Center.",
      "example": "#/suppliers",
      "screens": [
        "suppliers",
        "supplier-portal"
      ],
      "roles": [
        "supplier-manager"
      ]
    },
    {
      "term": "Supplier homologation",
      "def": "Formal supplier approval after validating documents and evaluation (SUPPLIER.APPROVE).",
      "example": "Estado Homologated",
      "screens": [
        "suppliers"
      ],
      "roles": [
        "supplier-manager"
      ]
    },
    {
      "term": "REGUTRACK",
      "def": "Legacy Excel workbook that Compliance 360 replaces via import and the RA console.",
      "example": "Stage XLSX",
      "screens": [
        "regulatory-import"
      ],
      "roles": [
        "regulatory-administrator"
      ]
    },
    {
      "term": "Alert Center",
      "def": "Centro empresarial de alertas: Inbox, plantillas, reglas, destinatarios, scheduler, providers y operaciones.",
      "example": "#/alert-center o campana",
      "screens": [
        "alert-center-inbox"
      ],
      "roles": [
        "notification-administrator",
        "regulatory-specialist"
      ]
    },
    {
      "term": "Inbox",
      "def": "Bandeja personal de notificaciones persistentes, aislada por tenant y usuario.",
      "example": "Campana con contador de no leídas",
      "screens": [
        "alert-center-inbox"
      ],
      "roles": [
        "*"
      ]
    },
    {
      "term": "Template Center",
      "def": "Gestión de plantillas versionadas con sanitización y maker-checker.",
      "example": "Button Template Center",
      "screens": [
        "alert-center-templates"
      ],
      "roles": [
        "notification-administrator"
      ]
    },
    {
      "term": "Provider Center",
      "def": "Configuration de canales de entrega (SMTP/M365/SendGrid/etc.) con secretos write-only.",
      "example": "Button Providers",
      "screens": [
        "alert-center-providers"
      ],
      "roles": [
        "notification-administrator"
      ]
    },
    {
      "term": "NOTIFICATION.READ",
      "def": "Permission para leer el Inbox y consultar historial/telemetría de lectura.",
      "example": "Rolees RA/QM/Viewer con inbox",
      "screens": [
        "alert-center-inbox"
      ],
      "roles": [
        "*"
      ]
    },
    {
      "term": "NOTIFICATION.ADMIN",
      "def": "Permission para administrar providers/SMTP del Alert Center.",
      "example": "Notification Administrator",
      "screens": [
        "alert-center-providers"
      ],
      "roles": [
        "notification-administrator"
      ]
    }
  ],
  "errors": [
    {
      "id": "empty-required",
      "title": "Required field empty",
      "why": "El API/UI rechaza crear sin Brand, Name regulatorio o Catalog code.",
      "fix": "Complete el prompt con un valor no vacío.",
      "who": "Regulatory Specialist"
    },
    {
      "id": "dup-catalog",
      "title": "Duplicate catalog code",
      "why": "Índice único TenantId+CatalogCode.",
      "fix": "Use otro código de catálogo.",
      "who": "Regulatory Specialist"
    },
    {
      "id": "self-review",
      "title": "Specialist tries to review their own dossier",
      "why": "SoD PreventSelfReview.",
      "fix": "Otro usuario con rol Reviewer debe aceptar/rechazar.",
      "who": "Regulatory Reviewer"
    },
    {
      "id": "rev-approve",
      "title": "Reviewer tries to approve internally",
      "why": "Sin permiso APPROVE_FOR_SUBMISSION.",
      "fix": "El Approver ejecuta «Approve internally for submission».",
      "who": "Regulatory Approver"
    },
    {
      "id": "appr-submit",
      "title": "Approver tries to submit",
      "why": "SeparateApproverAndSubmitter / sin SUBMIT.",
      "fix": "El Submitter registra el sometimiento.",
      "who": "Regulatory Submitter"
    },
    {
      "id": "sub-approve",
      "title": "Submitter tries to approve internally",
      "why": "Sin APPROVE_FOR_SUBMISSION.",
      "fix": "Solo el Approver otorga la autorización interna.",
      "who": "Regulatory Approver"
    },
    {
      "id": "viewer-edit",
      "title": "Viewer tries to edit",
      "why": "Solo permisos READ.",
      "fix": "Solicite un rol operativo al Tenant Administrator.",
      "who": "Tenant Administrator"
    },
    {
      "id": "tac-operate",
      "title": "Tenant Administrator tries to operate the dossier",
      "why": "Sin CREATE/SUBMIT/APPROVE por defecto.",
      "fix": "Asigne roles RA operativos a usuarios dedicados.",
      "who": "Tenant Administrator"
    },
    {
      "id": "submit-without-internal",
      "title": "Submit without internal approval",
      "why": "Con SoD ON el estado debe ser ApprovedForSubmission.",
      "fix": "Complete la aprobación interna primero.",
      "who": "Regulatory Approver → Submitter"
    },
    {
      "id": "ext-without-ctrs",
      "title": "Approve externally without CT/RS number",
      "why": "El prompt exige CT/RS number obligatorio.",
      "fix": "Ingrese el número emitido por la autoridad y el vencimiento ISO.",
      "who": "Regulatory Manager"
    },
    {
      "id": "session",
      "title": "Session expired",
      "why": "JWT inválido o ausente.",
      "fix": "Vuelva a #/login e inicie sesión.",
      "who": "Cualquier usuario"
    },
    {
      "id": "alert-401",
      "title": "401 in Alert Center",
      "why": "El token no tiene NOTIFICATION.READ (Inbox) o NOTIFICATION.ADMIN/MANAGE/TEMPLATE (consolas).",
      "fix": "Ask the Tenant Administrator el rol Notification Administrator o NOTIFICATION.READ según corresponda.",
      "who": "Cualquier usuario"
    },
    {
      "id": "alert-no-provider",
      "title": "Email is not delivered",
      "why": "No hay provider habilitado o el circuito está abierto.",
      "fix": "Notification Administrator → Providers → configurar/probar conexión.",
      "who": "Notification Administrator"
    },
    {
      "id": "alert-sod-storage",
      "title": "Storage vs Notifications confusion",
      "why": "Storage Administrator y Notification Administrator están segregados (SoD).",
      "fix": "Asigne roles distintos; no combine administración de storage y SMTP en la misma persona si la política lo prohíbe.",
      "who": "Tenant Administrator"
    },
    {
      "id": "supplier-no-menu",
      "title": "I do not see the Suppliers menu",
      "why": "Falta el rol Supplier Manager o el permiso SUPPLIER.READ en el JWT.",
      "fix": "Ask the Tenant Administrator que le asigne el rol Supplier Manager y sign in again.",
      "who": "Tenant Administrator"
    },
    {
      "id": "supplier-vs-na",
      "title": "Confundí Providers de Alert Center con Suppliers",
      "why": "Alert Center → Providers configura SMTP/SendGrid (canal de correo). Supplier Management (#/suppliers) gestiona proveedores de negocio.",
      "fix": "Use #/suppliers con rol Supplier Manager. Para SMTP use Notification Administrator.",
      "who": "Supplier Manager / Notification Administrator"
    }
  ],
  "tutorials": {
    "tac-login": {
      "title": "Iniciar sesión",
      "role": "tenant-administrator",
      "steps": [
        "Open http://localhost:5272",
        "Si no está autenticado, irá a #/login",
        "Escriba su correo de Tenant Administrator (ej. irvingcorrosk19@gmail.com)",
        "Escriba su contraseña",
        "Press «Iniciar sesion» o «Completar login seguro»",
        "Verifique que el sidebar muestre Compliance 360 y su tenant"
      ],
      "result": "Dashboard / menú Enterprise visible",
      "next": "Puede ir a Tenant Administration"
    },
    "tac-users": {
      "title": "Crear / activar usuarios",
      "role": "tenant-administrator",
      "steps": [
        "Side menu → Tenant Administration (#/tenant-administration)",
        "Open la sección de usuarios",
        "Cree el usuario con correo corporativo",
        "Active o desactive según corresponda"
      ],
      "result": "Usuario listado en el tenant",
      "next": "Assign roles"
    },
    "tac-roles": {
      "title": "Assign roles",
      "role": "tenant-administrator",
      "steps": [
        "En Tenant Administration abra roles/usuarios",
        "Asigne exactamente un rol operativo RA por persona cuando SoD lo requiera",
        "Example: un usuario = Regulatory Specialist; otro = Regulatory Reviewer",
        "No combine Specialist+Approver+Submitter en la misma persona sin override"
      ],
      "result": "Permissions persistidos (RBAC)",
      "next": "Configurar SoD / Bootstrap"
    },
    "tac-configure-ra": {
      "title": "Ver configuración Regulatory Affairs",
      "role": "tenant-administrator",
      "steps": [
        "Menu → Regulatory Management (#/regulatory)",
        "Open Configuration",
        "Press «Regulatory bootstrap» si aún no hay autoridades/pack",
        "Confirm el mensaje de éxito (toast Bootstrap OK)"
      ],
      "result": "Autoridades MINSA/CSS y pack disponibles",
      "next": "Revisar SoD Settings"
    },
    "tac-sod": {
      "title": "Consultar SoD",
      "role": "tenant-administrator",
      "steps": [
        "En #/regulatory abra SoD Settings",
        "Lea la política JSON (PreventSelfReview, SeparateApproverAndSubmitter, etc.)",
        "Los cambios vía API requieren REGULATORY.SOD.MANAGE"
      ],
      "result": "Comprende las barreras SoD",
      "next": "Verificar que no opera expedientes"
    },
    "tac-no-operate": {
      "title": "Verificar que no opera el expediente",
      "role": "tenant-administrator",
      "steps": [
        "Open Portfolio",
        "Observe que el botón «New product + dossier» no aparece sin PRODUCT.MANAGE+DOSSIER.CREATE",
        "Open un expediente: no verá Approve internally / Record submission / Aprobación externa"
      ],
      "result": "SoD respetado para TAC",
      "next": "Cerrar sesión"
    },
    "tac-logout": {
      "title": "Cerrar sesión",
      "role": "tenant-administrator",
      "steps": [
        "Use la acción de logout de la aplicación",
        "Confirm redirección a #/login"
      ],
      "result": "Sesión terminada",
      "next": "—"
    },
    "adm-bootstrap": {
      "title": "Regulatory bootstrap",
      "role": "regulatory-administrator",
      "steps": [
        "Login con rol Regulatory Administrator",
        "Menu → Regulatory Management → Configuration",
        "Press «Regulatory bootstrap»",
        "Espere toast «Bootstrap OK»"
      ],
      "result": "Autoridades y pack listos",
      "next": "Importar REGUTRACK"
    },
    "adm-authority": {
      "title": "Crear / verificar autoridades",
      "role": "regulatory-administrator",
      "steps": [
        "Tras el bootstrap, las autoridades MINSA y CSS quedan disponibles",
        "Se usan al crear expedientes (selección de autoridad en el flujo de dossier)"
      ],
      "result": "Autoridad utilizable en prep",
      "next": "Import"
    },
    "adm-import": {
      "title": "Import REGUTRACK",
      "role": "regulatory-administrator",
      "steps": [
        "Vaya a Import",
        "Seleccione el archivo XLSX (contrato REGUTRACK)",
        "Press «Stage XLSX»",
        "Review el job listado y errores de staging"
      ],
      "result": "Stage OK / jobs visibles",
      "next": "Resolver filas con error"
    },
    "adm-alerts": {
      "title": "Consultar alertas",
      "role": "regulatory-administrator",
      "steps": [
        "Login Regulatory Administrator",
        "Menu → Regulatory Management → Alerts (vista RA de vencimiento/riesgo operativo)",
        "Evalúe alertas del módulo Regulatory Affairs",
        "Para configurar plantillas/providers use Notification Administrator → #/alert-center",
        "Puede usar la campana Inbox con NOTIFICATION.READ"
      ],
      "result": "Alerts RA consultadas; Alert Center configurado por NA",
      "next": "—"
    },
    "adm-sod-view": {
      "title": "View SoD Settings",
      "role": "regulatory-administrator",
      "steps": [
        "Open SoD Settings",
        "Confirm políticas activas"
      ],
      "result": "Política visible",
      "next": "—"
    },
    "spec-product": {
      "title": "Crear producto + expediente",
      "role": "regulatory-specialist",
      "steps": [
        "Login como Regulatory Specialist",
        "Menu → Regulatory Management → Portfolio",
        "Press «New product + dossier»",
        "En Brand escriba p.ej. DEMO",
        "En Name regulatorio escriba el nombre oficial del producto",
        "En Catalog code escriba un código único CAT-######",
        "Confirm los prompts; el sistema crea producto (país PA, categoría, clase A en flujo demo) y expediente en Planning"
      ],
      "result": "Fila en Portfolio + expediente en Prep",
      "next": "Completar checklist"
    },
    "spec-mfr": {
      "title": "Create manufacturer",
      "role": "regulatory-specialist",
      "steps": [
        "Open Manufacturers",
        "Press «Create manufacturer»",
        "Name legal: razón social",
        "Country: p.ej. CN"
      ],
      "result": "Fabricante listado",
      "next": "Request manufacturer docs"
    },
    "spec-dossier": {
      "title": "Abrir expediente y pedir docs",
      "role": "regulatory-specialist",
      "steps": [
        "Open Dossiers o haga clic en el caso del Pipeline",
        "Press «Request manufacturer docs»",
        "Observe el estado «Waiting for manufacturer docs»"
      ],
      "result": "WaitingManufacturerDocuments",
      "next": "Brandr requisitos"
    },
    "spec-checklist": {
      "title": "Brandr requisitos recibidos",
      "role": "regulatory-specialist",
      "steps": [
        "En el workspace del expediente revise la lista de requisitos del pack",
        "Para cada documento recibido presione «Mark as received»",
        "Use «Docs received» y luego «Assemble» según avance"
      ],
      "result": "Requisitos en progreso / Assembling",
      "next": "Esperar Reviewer"
    },
    "spec-ready": {
      "title": "Declare technically complete",
      "role": "regulatory-specialist",
      "steps": [
        "Cuando la preparación esté lista y la revisión lo permita",
        "Press «Declare technically complete»",
        "El estado pasa a ReadyForSubmission"
      ],
      "result": "Listo para el Approver",
      "next": "Approver interno"
    },
    "spec-respond-obs": {
      "title": "Respond observación",
      "role": "regulatory-specialist",
      "steps": [
        "Cuando el Manager registre una observación, abra el expediente",
        "En Observaciones presione «Respond»",
        "Documente la corrección según el API de respond"
      ],
      "result": "Response registrada",
      "next": "Resubmission"
    },
    "spec-fix-return": {
      "title": "Corregir expediente devuelto",
      "role": "regulatory-specialist",
      "steps": [
        "Si el Reviewer rechazó un requisito, abra el ítem",
        "Corrija la evidencia / datos",
        "Vuelva a marcar recibido para nueva revisión"
      ],
      "result": "Listo para re-revisión",
      "next": "Reviewer"
    },
    "rev-queue": {
      "title": "Ver cola de revisión",
      "role": "regulatory-reviewer",
      "steps": [
        "Login como Regulatory Reviewer",
        "Open Pipeline o Dossiers",
        "Identifique casos en Armando / Técnicamente completo",
        "Click en el caso"
      ],
      "result": "Workspace abierto",
      "next": "Accept/Reject"
    },
    "rev-accept": {
      "title": "Accept requirement",
      "role": "regulatory-reviewer",
      "steps": [
        "Review el requisito y su evidencia",
        "Press «Accept»",
        "Confirm que el estado del requisito pasa a Accepted"
      ],
      "result": "Requisito aceptado",
      "next": "Siguiente requisito"
    },
    "rev-reject": {
      "title": "Reject requisito",
      "role": "regulatory-reviewer",
      "steps": [
        "Si falta información, presione «Reject»",
        "El Specialist debe corregir",
        "Usted no aprueba internamente ni somete"
      ],
      "result": "Requisito Rejected",
      "next": "Specialist corrige"
    },
    "rev-return": {
      "title": "Entregar a aprobación",
      "role": "regulatory-reviewer",
      "steps": [
        "Cuando los requisitos críticos estén Accepted",
        "El Specialist declara técnicamente completo",
        "El Approver toma el caso — usted no presiona Approve internally"
      ],
      "result": "Cola del Approver",
      "next": "Regulatory Approver"
    },
    "appr-queue": {
      "title": "Cola de aprobación interna",
      "role": "regulatory-approver",
      "steps": [
        "Login Approver",
        "Pipeline → columna Técnicamente completo / ReadyForSubmission",
        "Open el expediente"
      ],
      "result": "Button Approve internally visible",
      "next": "Aprobar"
    },
    "appr-approve": {
      "title": "Approve internally",
      "role": "regulatory-approver",
      "steps": [
        "Review resumen y requisitos críticos",
        "Press «Approve internally for submission»",
        "Lea el nuevo estado: «Approved internally for submission»",
        "Esto NO es la aprobación de MINSA/CSS"
      ],
      "result": "ApprovedForSubmission",
      "next": "Submitter"
    },
    "appr-why-no-submit": {
      "title": "Por qué no puedo someter",
      "role": "regulatory-approver",
      "steps": [
        "Search for el botón «Record submission» — no debe aparecer sin SUBMIT",
        "SoD SeparateApproverAndSubmitter obliga a otra persona"
      ],
      "result": "Comprende la separación",
      "next": "—"
    },
    "sub-queue": {
      "title": "Dossiers autorizados",
      "role": "regulatory-submitter",
      "steps": [
        "Login Submitter",
        "Pipeline → Approved internally for submission",
        "Open el expediente"
      ],
      "result": "Button Record submission visible",
      "next": "Someter"
    },
    "sub-submit": {
      "title": "Record submission",
      "role": "regulatory-submitter",
      "steps": [
        "Press «Record submission»",
        "Confirm la acción",
        "Estado: «Submitted to authority»"
      ],
      "result": "Submitted",
      "next": "Manager sigue la autoridad"
    },
    "sub-why-no-approve": {
      "title": "Por qué no apruebo internamente",
      "role": "regulatory-submitter",
      "steps": [
        "Sin permiso APPROVE_FOR_SUBMISSION el botón no aparece",
        "Su función es registrar el envío real, no la autorización interna"
      ],
      "result": "Separación clara",
      "next": "—"
    },
    "mgr-dashboard": {
      "title": "Supervisar dashboard y pipeline",
      "role": "regulatory-manager",
      "steps": [
        "Open Dashboard: Productos, CT activos, En trámite, Req. críticos, Detenidos >14d, Por vencer",
        "Open Pipeline y revise columnas incluidas Observed / Renovacion"
      ],
      "result": "Visión operativa",
      "next": "Observation"
    },
    "mgr-observe": {
      "title": "Registrar observación de autoridad",
      "role": "regulatory-manager",
      "steps": [
        "Open expediente Submitted / UnderAuthorityReview",
        "Press «Record authority observation»",
        "Escriba la descripción exacta de la observación",
        "Estado: Observed — «Observation recibida de la autoridad»"
      ],
      "result": "Specialist puede Respond",
      "next": "Esperar respuesta"
    },
    "mgr-external-approve": {
      "title": "Registrar decisión externa + CT/RS",
      "role": "regulatory-manager",
      "steps": [
        "Cuando la autoridad apruebe, abra el expediente",
        "Press «Record MINSA/CSS approval + CT/RS»",
        "CT/RS number: el emitido por la autoridad (obligatorio)",
        "ISO expiration: YYYY-MM-DD",
        "Estado: Recorded MINSA/CSS approval (external) + Active CT/RS"
      ],
      "result": "Registro en CT/RS registrations",
      "next": "Vigencia / Renewal"
    },
    "mgr-renewal": {
      "title": "Iniciar / ver renovación",
      "role": "regulatory-manager",
      "steps": [
        "En Pipeline revise la columna Renovacion",
        "Use el flujo de renovación (StartRenewal / nuevo proceso renew) según permiso REGISTRATION.MANAGE"
      ],
      "result": "Ciclo de renovación visible",
      "next": "—"
    },
    "mgr-breakglass": {
      "title": "Break Glass SoD",
      "role": "regulatory-manager",
      "steps": [
        "Solo con REGULATORY.SOD.EMERGENCY_OVERRIDE",
        "Cualquier override queda auditado",
        "No use override para saltar rutinariamente Specialist/Approver/Submitter"
      ],
      "result": "Excepción auditada",
      "next": "—"
    },
    "view-read": {
      "title": "View without modifying",
      "role": "regulatory-viewer",
      "steps": [
        "Recorra Dashboard, Portfolio, Pipeline, Dossiers, CT/RS, Alerts",
        "Open un expediente en solo lectura"
      ],
      "result": "Información visible",
      "next": "—"
    },
    "view-no-edit": {
      "title": "Entender bloqueo de edición",
      "role": "regulatory-viewer",
      "steps": [
        "Verifique ausencia de botones Nuevo / Aprobar / Someter / Stage",
        "Si necesita operar, solicite rol al TAC"
      ],
      "result": "Límites claros",
      "next": "—"
    },
    "qm-external": {
      "title": "Registrar CT/RS (QM)",
      "role": "quality-manager",
      "steps": [
        "Login Quality Manager",
        "Open expediente listo para decisión externa",
        "Press «Record MINSA/CSS approval + CT/RS» si tiene DOSSIER.APPROVE",
        "Capture CT/RS number y vencimiento"
      ],
      "result": "CT/RS registrado",
      "next": "Audit Trail"
    },
    "qm-limits": {
      "title": "Límites vs Regulatory Manager",
      "role": "quality-manager",
      "steps": [
        "Usted no prepara dossiers por defecto",
        "Su foco QMS + registro externo; la supervisión diaria del pipeline es del Manager"
      ],
      "result": "Rolees no confundidos",
      "next": "—"
    },
    "qm-audit": {
      "title": "Consultar auditoría",
      "role": "quality-manager",
      "steps": [
        "Menu → Audit Trail",
        "Search for eventos REGULATORY relevantes"
      ],
      "result": "Trazabilidad",
      "next": "—"
    },
    "spec-inbox": {
      "title": "Usar Inbox de Alert Center",
      "role": "regulatory-specialist",
      "steps": [
        "Sign in en http://localhost:5272 → #/login",
        "Click en la campana del encabezado o abra #/alert-center",
        "Review contadores (No leídas / Leídas / Archivadas / Favoritas)",
        "Open una notificación, márquela leída, archívela o márquela favorita",
        "Use filtros de búsqueda/estado y paginación",
        "Do not configure Template Center / Providers sin rol Notification Administrator"
      ],
      "result": "Inbox operativo para alertas del tenant",
      "next": "Continúe su cola regulatoria"
    },
    "rev-inbox": {
      "title": "Usar Inbox de Alert Center",
      "role": "regulatory-reviewer",
      "steps": [
        "Sign in en http://localhost:5272 → #/login",
        "Click en la campana del encabezado o abra #/alert-center",
        "Review contadores (No leídas / Leídas / Archivadas / Favoritas)",
        "Open una notificación, márquela leída, archívela o márquela favorita",
        "Use filtros de búsqueda/estado y paginación",
        "Do not configure Template Center / Providers sin rol Notification Administrator"
      ],
      "result": "Inbox operativo para alertas del tenant",
      "next": "Continúe su cola regulatoria"
    },
    "appr-inbox": {
      "title": "Usar Inbox de Alert Center",
      "role": "regulatory-approver",
      "steps": [
        "Sign in en http://localhost:5272 → #/login",
        "Click en la campana del encabezado o abra #/alert-center",
        "Review contadores (No leídas / Leídas / Archivadas / Favoritas)",
        "Open una notificación, márquela leída, archívela o márquela favorita",
        "Use filtros de búsqueda/estado y paginación",
        "Do not configure Template Center / Providers sin rol Notification Administrator"
      ],
      "result": "Inbox operativo para alertas del tenant",
      "next": "Continúe su cola regulatoria"
    },
    "sub-inbox": {
      "title": "Usar Inbox de Alert Center",
      "role": "regulatory-submitter",
      "steps": [
        "Sign in en http://localhost:5272 → #/login",
        "Click en la campana del encabezado o abra #/alert-center",
        "Review contadores (No leídas / Leídas / Archivadas / Favoritas)",
        "Open una notificación, márquela leída, archívela o márquela favorita",
        "Use filtros de búsqueda/estado y paginación",
        "Do not configure Template Center / Providers sin rol Notification Administrator"
      ],
      "result": "Inbox operativo para alertas del tenant",
      "next": "Continúe su cola regulatoria"
    },
    "mgr-inbox": {
      "title": "Usar Inbox de Alert Center",
      "role": "regulatory-manager",
      "steps": [
        "Sign in en http://localhost:5272 → #/login",
        "Click en la campana del encabezado o abra #/alert-center",
        "Review contadores (No leídas / Leídas / Archivadas / Favoritas)",
        "Open una notificación, márquela leída, archívela o márquela favorita",
        "Use filtros de búsqueda/estado y paginación",
        "Do not configure Template Center / Providers sin rol Notification Administrator"
      ],
      "result": "Inbox operativo para alertas del tenant",
      "next": "Continúe su cola regulatoria"
    },
    "view-inbox": {
      "title": "Consultar Inbox (solo lectura operativa)",
      "role": "regulatory-viewer",
      "steps": [
        "Sign in en http://localhost:5272 → #/login",
        "Click en la campana del encabezado o abra #/alert-center",
        "Review contadores (No leídas / Leídas / Archivadas / Favoritas)",
        "Open una notificación, márquela leída, archívela o márquela favorita",
        "Use filtros de búsqueda/estado y paginación",
        "Do not configure Template Center / Providers sin rol Notification Administrator"
      ],
      "result": "Inbox operativo para alertas del tenant",
      "next": "Continúe su cola regulatoria"
    },
    "qm-inbox": {
      "title": "Usar Inbox de Alert Center",
      "role": "quality-manager",
      "steps": [
        "Sign in en http://localhost:5272 → #/login",
        "Click en la campana del encabezado o abra #/alert-center",
        "Review contadores (No leídas / Leídas / Archivadas / Favoritas)",
        "Open una notificación, márquela leída, archívela o márquela favorita",
        "Use filtros de búsqueda/estado y paginación",
        "Do not configure Template Center / Providers sin rol Notification Administrator"
      ],
      "result": "Inbox operativo para alertas del tenant",
      "next": "Continúe su cola regulatoria"
    },
    "adm-inbox": {
      "title": "Usar Inbox (sin configurar Alert Center)",
      "role": "regulatory-administrator",
      "steps": [
        "Sign in en http://localhost:5272 → #/login",
        "Click en la campana del encabezado o abra #/alert-center",
        "Review contadores (No leídas / Leídas / Archivadas / Favoritas)",
        "Open una notificación, márquela leída, archívela o márquela favorita",
        "Use filtros de búsqueda/estado y paginación",
        "Do not configure Template Center / Providers sin rol Notification Administrator"
      ],
      "result": "Inbox operativo para alertas del tenant",
      "next": "Continúe su cola regulatoria"
    },
    "tac-assign-na": {
      "title": "Asignar Notification Administrator",
      "role": "tenant-administrator",
      "steps": [
        "Menu → Tenant Administration",
        "Cree o seleccione el usuario (ej. notifications@cert.local)",
        "Asigne el rol «Notification Administrator»",
        "No combine Storage Administrator + Notification Administrator si SoD lo prohíbe",
        "Pida al usuario que abra #/alert-center y vea Template Center / Providers"
      ],
      "result": "Canal de alertas administrable por un rol dedicado",
      "next": "Verificar Inbox en un rol RA"
    },
    "na-login": {
      "title": "Iniciar sesión como Notification Administrator",
      "role": "notification-administrator",
      "steps": [
        "Open http://localhost:5272 → #/login",
        "Use el correo del Notification Administrator (ej. notifications@cert.local)",
        "Complete login y seleccione la organización si aplica",
        "Verifique que aparece la campana de Alert Center"
      ],
      "result": "Sesión con permisos NOTIFICATION.*",
      "next": "Abrir Inbox"
    },
    "na-inbox": {
      "title": "Operar el Inbox",
      "role": "notification-administrator",
      "steps": [
        "Sign in en http://localhost:5272 → #/login",
        "Click en la campana del encabezado o abra #/alert-center",
        "Review contadores (No leídas / Leídas / Archivadas / Favoritas)",
        "Open una notificación, márquela leída, archívela o márquela favorita",
        "Use filtros de búsqueda/estado y paginación"
      ],
      "result": "Inbox funcional",
      "next": "Template Center"
    },
    "na-templates": {
      "title": "Template Center",
      "role": "notification-administrator",
      "steps": [
        "En #/alert-center abra «Template Center»",
        "Review versiones y ciclo de vida (Draft / InReview / Published / Retired)",
        "Cree o duplique una versión; use Preview",
        "Envíe a revisión / publique según maker-checker del tenant",
        "No reutilice HTML no sanitizado"
      ],
      "result": "Plantilla lista para reglas",
      "next": "Rules"
    },
    "na-rules": {
      "title": "Crear y simular una regla",
      "role": "notification-administrator",
      "steps": [
        "Open «Rules»",
        "Press «Create rule»",
        "Seleccione evento, prioridad, código y condición",
        "Agregue destinatarios (Owner/Rolee/Group/…) y canal con plantilla publicada",
        "Guarde y simule si está disponible",
        "Publique según política de aprobación"
      ],
      "result": "Regla administrable conectada a eventos de dominio",
      "next": "Recipients / Scheduler"
    },
    "na-recipients": {
      "title": "Directorio de destinatarios",
      "role": "notification-administrator",
      "steps": [
        "Open «Recipients»",
        "Review grupos, departamentos y externos autorizados",
        "Agregue un destinatario externo autorizado si la política lo permite",
        "Use preview de resolución desde reglas cuando exista"
      ],
      "result": "Audiencias resolubles",
      "next": "Scheduler"
    },
    "na-scheduler": {
      "title": "Schedules durables",
      "role": "notification-administrator",
      "steps": [
        "Desde Rules abra «Schedules» / Scheduler",
        "Review NextExecutionAtUtc y estado activo",
        "Configure cron/calendario/quiet hours según política",
        "Confirm que el worker procesa en el ambiente"
      ],
      "result": "Schedules durables",
      "next": "Providers"
    },
    "na-providers": {
      "title": "Provider Center",
      "role": "notification-administrator",
      "steps": [
        "Open «Providers»",
        "Configure un proveedor (SMTP u otro soportado)",
        "Guarde secretos (write-only; no se reexponen)",
        "Ejecute prueba de conexión",
        "Do not administer storage documental desde este rol"
      ],
      "result": "Canal de entrega habilitado",
      "next": "Operations"
    },
    "na-operations": {
      "title": "Consola operativa",
      "role": "notification-administrator",
      "steps": [
        "Open «Operations»",
        "Review dashboard (cola, DLQ, latencias)",
        "Search for un mensaje y aplique retry/cancel según permiso",
        "Exporte CSV si necesita evidencia operativa"
      ],
      "result": "Operación del canal sin tocar el expediente",
      "next": "SoD vs Storage"
    },
    "na-sod-storage": {
      "title": "SoD: no administrar Storage",
      "role": "notification-administrator",
      "steps": [
        "Confirm que no tiene menús de Storage Administration",
        "Si necesita storage, solicite otro usuario Storage Administrator",
        "Mantenga maker distinto de approver en plantillas/reglas cuando SoD aplique"
      ],
      "result": "Segregación canal vs almacenamiento",
      "next": "—"
    },
    "sup-login": {
      "title": "Iniciar sesión como Supplier Manager",
      "role": "supplier-manager",
      "steps": [
        "Open http://localhost:5272 → #/login",
        "Use un usuario con rol Supplier Manager",
        "Complete el login y verifique el tenant en el sidebar"
      ],
      "result": "Sesión activa con permisos SUPPLIER.*",
      "next": "Abrir Supplier Management"
    },
    "sup-open": {
      "title": "Abrir Supplier Management",
      "role": "supplier-manager",
      "steps": [
        "En el menú lateral busque Suppliers",
        "Open #/suppliers",
        "Review columnas: razón social, tax ID, estado, score"
      ],
      "result": "Module de proveedores visible",
      "next": "Crear proveedor"
    },
    "sup-create": {
      "title": "Crear un proveedor",
      "role": "supplier-manager",
      "steps": [
        "En #/suppliers complete Legal name e Tax identifier",
        "Opcional: Country (ej. PA)",
        "Press «Create live record»",
        "Confirm que el proveedor aparece en el listado"
      ],
      "result": "Proveedor creado vía POST /suppliers",
      "next": "Ciclo Register → Homologate"
    },
    "sup-lifecycle": {
      "title": "Ciclo Register → Validate → Evaluate → Homologate",
      "role": "supplier-manager",
      "steps": [
        "Registre el proveedor (SUPPLIER.CREATE)",
        "Adjunte/valide documentos (SUPPLIER.UPDATE / APPROVE)",
        "Ejecute evaluación y registre score",
        "Homologue o suspenda según resultado"
      ],
      "result": "Expediente proveedor actualizado",
      "next": "Supplier Portal"
    },
    "sup-portal": {
      "title": "Usar Supplier Portal",
      "role": "supplier-manager",
      "steps": [
        "Open #/supplier-portal desde el menú",
        "Review ítems de colaboración / documentos pendientes",
        "Do not confuse este portal con #/customer-portal"
      ],
      "result": "Canal de colaboración con el proveedor",
      "next": "Audit Trail"
    },
    "sup-vs-na": {
      "title": "No confundir con Alert Center Providers",
      "role": "supplier-manager",
      "steps": [
        "Supplier Management = proveedores de negocio (#/suppliers)",
        "Alert Center → Providers = SMTP/SendGrid (Notification Administrator)",
        "Si necesita correo, pida configuración al Notification Administrator"
      ],
      "result": "Rolees y pantallas diferenciados",
      "next": "—"
    },
    "sup-audit": {
      "title": "Verificar en Audit Trail",
      "role": "supplier-manager",
      "steps": [
        "Open #/audit-trail",
        "Search for eventos relacionados con suppliers",
        "Conserve evidencia de altas y homologaciones"
      ],
      "result": "Trazabilidad del ciclo de proveedores",
      "next": "—"
    }
  },
  "appUrl": "http://localhost:5272",
  "raRoute": "#/regulatory",
  "loginRoute": "#/login",
  "version": "1.3.1-test-users",
  "alertCenterRoute": "#/alert-center"
};
