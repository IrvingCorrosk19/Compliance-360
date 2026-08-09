#!/usr/bin/env python3
"""Build English data pack + wire bilingual manual (ES/EN)."""
from __future__ import annotations

import copy
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ES_JSON = ROOT / "backups" / "manual-data-es.json"
OUT_EN_JS = ROOT / "docs" / "user-manual" / "assets" / "js" / "data-en.js"
OUT_I18N = ROOT / "docs" / "user-manual" / "assets" / "js" / "i18n.js"
DATA_JS = ROOT / "docs" / "user-manual" / "assets" / "js" / "data.js"

# Phrase-level replacements (longest first). Applied to remaining Spanish strings.
PHRASES: list[tuple[str, str]] = [
    ("Administra el tenant: usuarios, roles y configuración general. No opera expedientes regulatorios por defecto (SoD).",
     "Administers the tenant: users, roles, and general settings. Does not operate regulatory dossiers by default (SoD)."),
    ("Configura y opera Alert Center Enterprise: plantillas, reglas, destinatarios, scheduler, providers y consola operativa. No administra almacenamiento (SoD).",
     "Configures and operates Alert Center Enterprise: templates, rules, recipients, scheduler, providers, and operations console. Does not administer storage (SoD)."),
    ("Configura el módulo Regulatory Affairs: autoridades, packs e importación REGUTRACK. Puede recibir alertas en Inbox; no administra Alert Center.",
     "Configures the Regulatory Affairs module: authorities, packs, and REGUTRACK import. Can receive Inbox alerts; does not administer Alert Center."),
    ("Supervisa el pipeline, registra observaciones de autoridad y la decisión externa que crea el CT/RS.",
     "Supervises the pipeline, records authority observations, and the external decision that creates the CT/RS."),
    ("Prepara productos y expedientes, solicita documentos, completa requisitos y responde observaciones.",
     "Prepares products and dossiers, requests documents, completes requirements, and responds to observations."),
    ("Revisa técnicamente cada requisito: Aceptar o Rechazar. No prepara ni aprueba internamente.",
     "Technically reviews each requirement: Accept or Reject. Does not prepare or approve internally."),
    ("Autoriza internamente que el expediente pueda ser sometido. No representa a MINSA/CSS.",
     "Grants internal clearance so the dossier can be submitted. Does not represent MINSA/CSS."),
    ("Registra el sometimiento real ante la autoridad. No otorga la aprobación interna.",
     "Records the actual submission to the authority. Does not grant internal approval."),
    ("Solo lectura del portafolio regulatorio, pipeline y CT/RS.",
     "Read-only access to the regulatory portfolio, pipeline, and CT/RS."),
    ("Coordinación QMS transversal. Puede registrar la decisión externa CT/RS; no prepara expedientes.",
     "Cross-cutting QMS coordination. Can record the external CT/RS decision; does not prepare dossiers."),
    ("Gestiona proveedores: expediente, documentos, evaluaciones, homologación y alertas de vencimiento. No opera expedientes regulatorios ni configura Alert Center.",
     "Manages suppliers: dossier, documents, evaluations, homologation, and expiration alerts. Does not operate regulatory dossiers or configure Alert Center."),
    ("Aprobado internamente para sometimiento", "Approved internally for submission"),
    ("Aprobación registrada de MINSA/CSS (externa)", "Recorded MINSA/CSS approval (external)"),
    ("Sometimiento registrado", "Submission recorded"),
    ("Declarar técnicamente completo", "Declare technically complete"),
    ("Aprobar internamente para sometimiento", "Approve internally for submission"),
    ("Registrar sometimiento", "Record submission"),
    ("Registrar observación autoridad", "Record authority observation"),
    ("Registrar aprobación MINSA/CSS + CT/RS", "Record MINSA/CSS approval + CT/RS"),
    ("Pedir docs fábrica", "Request manufacturer docs"),
    ("Docs recibidos", "Docs received"),
    ("Marcar recibido", "Mark as received"),
    ("Espera docs fábrica", "Waiting for manufacturer docs"),
    ("Armando expediente", "Assembling dossier"),
    ("Técnicamente completo / Listo para aprobación interna", "Technically complete / Ready for internal approval"),
    ("Sometido ante autoridad", "Submitted to authority"),
    ("En revisión de la autoridad", "Under authority review"),
    ("Observado por autoridad", "Observed by authority"),
    ("Corrigiendo observación", "Correcting observation"),
    ("Resometido", "Resubmitted"),
    ("Rechazo externo de la autoridad", "External rejection by authority"),
    ("Planificación / Preparación", "Planning / Preparation"),
    ("Inicio de sesión", "Sign in"),
    ("Consola de Asuntos Regulatorios", "Regulatory Affairs Console"),
    ("Workspace del expediente", "Dossier workspace"),
    ("Registros CT/RS", "CT/RS registrations"),
    ("Fabricantes", "Manufacturers"),
    ("Licencias", "Licenses"),
    ("Alertas", "Alerts"),
    ("Importación", "Import"),
    ("Configuración", "Configuration"),
    ("Expedientes", "Dossiers"),
    ("Portafolio", "Portfolio"),
    ("Destinatarios", "Recipients"),
    ("Operaciones", "Operations"),
    ("Reglas", "Rules"),
    ("Programaciones", "Schedules"),
    ("Proveedores", "Providers"),
    ("Bandeja de notificaciones persistentes por usuario (campana). Leer, filtrar, marcar, archivar y favoritos.",
     "Per-user persistent notification inbox (bell). Read, filter, mark, archive, and favorites."),
    ("Gestionar plantillas versionadas con sanitización HTML y aprobación maker-checker.",
     "Manage versioned templates with HTML sanitization and maker-checker approval."),
    ("Definir condiciones, destinatarios, canales y simulación de reglas de alerta.",
     "Define conditions, recipients, channels, and alert rule simulation."),
    ("Programaciones durables (cron), calendarios y quiet hours.",
     "Durable schedules (cron), calendars, and quiet hours."),
    ("Directorio de resolución: Owner, Role, Group, Department, listas y externos autorizados.",
     "Resolution directory: Owner, Role, Group, Department, lists, and authorized externals."),
    ("Configurar proveedores de entrega (SMTP/M365/SendGrid/etc.), secretos write-only y pruebas de conexión.",
     "Configure delivery providers (SMTP/M365/SendGrid/etc.), write-only secrets, and connection tests."),
    ("Telemetría de cola, mensajes, DLQ, reintentos y exportación CSV.",
     "Queue telemetry, messages, DLQ, retries, and CSV export."),
    ("Expediente proveedor, documentos, evaluaciones, homologación y alertas de vencimiento.",
     "Supplier dossier, documents, evaluations, homologation, and expiration alerts."),
    ("Portal colaborativo para proveedores: documentos, homologación y respuestas.",
     "Collaborative portal for suppliers: documents, homologation, and responses."),
    ("Identificar usuario y obtener token JWT para el tenant.",
     "Identify the user and obtain a JWT token for the tenant."),
    ("Gestionar usuarios, roles y perfil del tenant.",
     "Manage tenant users, roles, and profile."),
    ("Configuración de seguridad del tenant (MFA/SSO según permisos).",
     "Tenant security configuration (MFA/SSO based on permissions)."),
    ("Consultar eventos de auditoría.",
     "Review audit events."),
    ("Contenedor de todas las vistas RA.",
     "Container for all RA views."),
    ("Métricas de productos, CT activos, en trámite, requisitos críticos, detenidos >14d, por vencer.",
     "Metrics for products, active CTs, in progress, critical requirements, stalled >14d, expiring soon."),
    ("Listar productos y crear producto + expediente.",
     "List products and create product + dossier."),
    ("Kanban por estado del expediente + Vencido + Renovación.",
     "Kanban by dossier status + Overdue + Renewal."),
    ("Listar y abrir el workspace del expediente.",
     "List and open the dossier workspace."),
    ("Ejecutar prep, revisión, aprobación interna, sometimiento, observación y aprobación externa.",
     "Run prep, review, internal approval, submission, observation, and external approval."),
    ("Consultar números CT/RS, emisión y vencimiento.",
     "View CT/RS numbers, issuance, and expiration."),
    ("Alta de fabricante y certificados.",
     "Create manufacturers and certificates."),
    ("Registrar licencias operativas.",
     "Register operating licenses."),
    ("Evaluar alertas de vencimiento / riesgo operativo.",
     "Evaluate expiration / operational risk alerts."),
    ("Stage XLSX del libro REGUTRACK.",
     "Stage XLSX from the REGUTRACK workbook."),
    ("Bootstrap regulatorio (autoridades + pack).",
     "Regulatory bootstrap (authorities + pack)."),
    ("Consultar política de segregación de funciones.",
     "Review segregation of duties policy."),
    ("Campo obligatorio vacío", "Required field empty"),
    ("Código catálogo duplicado", "Duplicate catalog code"),
    ("Specialist intenta revisar su propio expediente", "Specialist tries to review their own dossier"),
    ("Reviewer intenta aprobar internamente", "Reviewer tries to approve internally"),
    ("Approver intenta someter", "Approver tries to submit"),
    ("Submitter intenta aprobar internamente", "Submitter tries to approve internally"),
    ("Viewer intenta editar", "Viewer tries to edit"),
    ("Tenant Administrator intenta operar el expediente", "Tenant Administrator tries to operate the dossier"),
    ("Someter sin aprobación interna", "Submit without internal approval"),
    ("Aprobar externamente sin número CT/RS", "Approve externally without CT/RS number"),
    ("Sesión expirada", "Session expired"),
    ("401 en Alert Center", "401 in Alert Center"),
    ("No se entrega correo", "Email is not delivered"),
    ("Confusión Storage vs Notificaciones", "Storage vs Notifications confusion"),
    ("No veo el menú Suppliers", "I do not see the Suppliers menu"),
    ("Confundí Proveedores de Alert Center con Suppliers", "I confused Alert Center Providers with Suppliers"),
    ("Flujo certificado del expediente", "Certified dossier workflow"),
    ("Preparación", "Preparation"),
    ("Revisión técnica", "Technical review"),
    ("Aprobación interna para sometimiento", "Internal approval for submission"),
    ("Sometimiento", "Submission"),
    ("Revisión de autoridad", "Authority review"),
    ("Observación", "Observation"),
    ("Respuesta", "Response"),
    ("Resometimiento", "Resubmission"),
    ("Decisión externa", "External decision"),
    ("CT/RS activo", "Active CT/RS"),
    ("Renovación", "Renewal"),
    ("Simulación guiada del expediente", "Guided dossier simulation"),
    ("Ahora actúas como", "You are now acting as"),
    ("En el sistema real cada rol usa una cuenta distinta (SoD).",
     "In the real system each role uses a different account (SoD)."),
    ("Progreso", "Progress"),
    ("Resultado esperado", "Expected result"),
    ("Qué sigue", "What next"),
    ("Marcar tutorial completado", "Mark tutorial completed"),
    ("Tutorial guardado en su progreso", "Tutorial saved to your progress"),
    ("Progreso reiniciado", "Progress reset"),
    ("¿Reiniciar todo el progreso de aprendizaje?", "Reset all learning progress?"),
    ("Sin resultados.", "No results."),
    ("Ninguno aún", "None yet"),
    ("Puede:", "Can:"),
    ("No puede:", "Cannot:"),
    ("Etapa:", "Stage:"),
    ("Entrar al manual", "Open role manual"),
    ("Cuándo:", "When:"),
    ("Al usarlo:", "When used:"),
    ("Error posible:", "Possible error:"),
    ("Recomendación:", "Tip:"),
    ("Siguiente elemento", "Next element"),
    ("Ejemplo:", "Example:"),
    ("Pantallas:", "Screens:"),
    ("Qué ocurrió / por qué:", "What happened / why:"),
    ("Cómo corregir:", "How to fix:"),
    ("Quién debe actuar:", "Who should act:"),
    ("Corrección:", "Fix:"),
    ("Quién:", "Who:"),
    ("Pantalla", "Screen"),
    ("Campo", "Field"),
    ("Tipo", "Type"),
    ("Oblig.", "Req."),
    ("Para qué", "Purpose"),
    ("Botón", "Button"),
    ("Acción", "Action"),
    ("Resultado", "Result"),
    ("Permiso", "Permission"),
    ("Nombre", "Name"),
    ("Ruta", "Route"),
    ("Módulo", "Module"),
    ("Objetivo", "Objective"),
    ("Rol", "Role"),
    ("Glosario", "Glossary"),
    ("Tutorial", "Tutorial"),
    ("Error", "Error"),
    ("Sí", "Yes"),
    ("No", "No"),
]

# Shorter replacements applied after long phrases
SHORT: list[tuple[str, str]] = [
    ("Crear y desactivar usuarios", "Create and deactivate users"),
    ("Asignar roles", "Assign roles"),
    ("Configurar branding y perfil del tenant", "Configure tenant branding and profile"),
    ("Ejecutar Bootstrap regulatorio / CONFIGURE", "Run regulatory Bootstrap / CONFIGURE"),
    ("Ver SoD Settings", "View SoD Settings"),
    ("Consultar lecturas RA (productos, expedientes, CT/RS, licencias, dashboard)",
     "Read RA views (products, dossiers, CT/RS, licenses, dashboard)"),
    ("Ver Audit Trail", "View Audit Trail"),
    ("Asignar rol Notification Administrator para configuración de Alert Center",
     "Assign Notification Administrator role for Alert Center configuration"),
    ("Crear expedientes (sin REGULATORY.DOSSIER.CREATE)", "Create dossiers (without REGULATORY.DOSSIER.CREATE)"),
    ("Aprobar internamente para sometimiento", "Approve internally for submission"),
    ("Registrar sometimiento", "Record submission"),
    ("Registrar aprobación externa MINSA/CSS + CT/RS", "Record external MINSA/CSS approval + CT/RS"),
    ("Sustituir al Specialist, Reviewer, Approver o Submitter en el flujo operativo",
     "Replace the Specialist, Reviewer, Approver, or Submitter in the operational flow"),
    ("Configurar providers/SMTP/reglas de Alert Center (requiere Notification Administrator)",
     "Configure Alert Center providers/SMTP/rules (requires Notification Administrator)"),
    ("IAM · configuración · sin operación de expediente", "IAM · configuration · no dossier operations"),
    ("Solicitudes de acceso y asignación de roles del equipo regulatorio.",
     "Access requests and role assignments for the regulatory team."),
    ("Usuarios con el rol correcto y SoD habilitado para que el flujo Prep→Review→Approve→Submit funcione.",
     "Users with the correct role and SoD enabled so Prep→Review→Approve→Submit works."),
    ("Abrir Alert Center Inbox y campana", "Open Alert Center Inbox and bell"),
    ("Motor de reglas: condiciones, simulación, publicación", "Rules engine: conditions, simulation, publishing"),
    ("Directorio de destinatarios (Owner/Role/Group/Dept/listas/externos)",
     "Recipient directory (Owner/Role/Group/Dept/lists/externals)"),
    ("Scheduler durable (cron, calendarios, quiet hours)", "Durable scheduler (cron, calendars, quiet hours)"),
    ("Operations: cola, DLQ, retry, export CSV", "Operations: queue, DLQ, retry, CSV export"),
    ("Consultar auditoría de canal", "Review channel audit"),
    ("Administrar Storage / proveedores de documentos (Storage Administrator)",
     "Administer Storage / document providers (Storage Administrator)"),
    ("Preparar, revisar, aprobar o presentar expedientes regulatorios",
     "Prepare, review, approve, or submit regulatory dossiers"),
    ("Sustituir decisión de negocio o SoD regulatorio", "Override business decisions or regulatory SoD"),
    ("Configuración y operación del canal de alertas (paralelo al flujo del expediente)",
     "Alert channel configuration and operations (parallel to the dossier flow)"),
    ("Asignación de rol y tenant del Tenant Administrator; eventos de dominio (p. ej. RA) vía dual-write.",
     "Role and tenant assignment from Tenant Administrator; domain events (e.g. RA) via dual-write."),
    ("Plantillas/reglas/providers activos; alertas entregadas al Inbox de usuarios operativos.",
     "Active templates/rules/providers; alerts delivered to operational users' Inbox."),
    ("Bootstrap regulatorio (autoridades MINSA/CSS + pack de requisitos)",
     "Regulatory bootstrap (MINSA/CSS authorities + requirement pack)"),
    ("Importación Stage XLSX REGUTRACK", "REGUTRACK Stage XLSX import"),
    ("Gestionar productos y fabricantes (MANAGE)", "Manage products and manufacturers (MANAGE)"),
    ("Gestionar licencias operativas", "Manage operating licenses"),
    ("Ver SoD Settings y lecturas del módulo", "View SoD Settings and module read views"),
    ("Usar Inbox de Alert Center (campana / #/alert-center): leer, marcar, archivar y favoritos",
     "Use Alert Center Inbox (bell / #/alert-center): read, mark, archive, and favorites"),
    ("Aprobar internamente (APPROVE_FOR_SUBMISSION)", "Approve internally (APPROVE_FOR_SUBMISSION)"),
    ("Registrar sometimiento (SUBMIT)", "Record submission (SUBMIT)"),
    ("Registrar decisión externa / CT/RS (APPROVE)", "Record external decision / CT/RS (APPROVE)"),
    ("Operar el expediente como Specialist por defecto", "Operate the dossier as Specialist by default"),
    ("Configurar Alert Center (plantillas, reglas, providers) — rol Notification Administrator",
     "Configure Alert Center (templates, rules, providers) — Notification Administrator role"),
    ("Configuración previa al flujo del expediente", "Configuration before the dossier flow"),
    ("Archivo REGUTRACK y reglas SoD del Tenant Administrator.",
     "REGUTRACK file and SoD rules from the Tenant Administrator."),
    ("Catálogos, autoridades, packs publicados e importaciones listas para el equipo operativo.",
     "Catalogs, authorities, published packs, and imports ready for the operational team."),
    ("Ver dashboard, pipeline, portafolio y aging", "View dashboard, pipeline, portfolio, and aging"),
    ("Actualizar expedientes (DOSSIER.UPDATE)", "Update dossiers (DOSSIER.UPDATE)"),
    ("Registrar observación de autoridad (OBSERVATION.MANAGE)", "Record authority observation (OBSERVATION.MANAGE)"),
    ("Registrar aprobación externa MINSA/CSS + CT/RS (DOSSIER.APPROVE)",
     "Record external MINSA/CSS approval + CT/RS (DOSSIER.APPROVE)"),
    ("Gestionar registros y renovaciones (REGISTRATION.MANAGE)", "Manage registrations and renewals (REGISTRATION.MANAGE)"),
    ("SoD manage y emergency override auditado", "SoD manage and audited emergency override"),
    ("Sustituir Specialist + Approver + Submitter a la vez sin override",
     "Replace Specialist + Approver + Submitter at once without override"),
    ("Representar que la aprobación interna es la de MINSA/CSS",
     "Represent internal approval as MINSA/CSS approval"),
    ("Observación → Respuesta → Decisión externa → CT/RS → Renovación",
     "Observation → Response → External decision → CT/RS → Renewal"),
    ("Expedientes sometidos por el Submitter; respuestas del Specialist a observaciones.",
     "Dossiers submitted by the Submitter; Specialist responses to observations."),
    ("CT/RS activo y renovaciones iniciadas; excepciones SoD auditadas.",
     "Active CT/RS and started renewals; audited SoD exceptions."),
    ("Crear producto + expediente (PRODUCT.MANAGE + DOSSIER.CREATE)",
     "Create product + dossier (PRODUCT.MANAGE + DOSSIER.CREATE)"),
    ("Transiciones de preparación: Pedir docs, Docs recibidos, Armar, Declarar técnicamente completo",
     "Prep transitions: Request docs, Docs received, Assemble, Declare technically complete"),
    ("Marcar requisito recibido", "Mark requirement received"),
    ("Alta fabricante y certificados", "Create manufacturer and certificates"),
    ("Responder observación de autoridad", "Respond to authority observation"),
    ("Ver CT/RS y dashboard en lectura", "Read CT/RS and dashboard"),
    ("Revisar su propio expediente (PreventSelfReview / SoD)", "Review their own dossier (PreventSelfReview / SoD)"),
    ("Registrar aprobación externa / crear CT/RS", "Record external approval / create CT/RS"),
    ("Preparación (Planning → ReadyForSubmission) y respuesta a observaciones",
     "Preparation (Planning → ReadyForSubmission) and observation responses"),
    ("Packs/autoridades del Administrator; devoluciones del Reviewer; observaciones del Manager.",
     "Packs/authorities from Administrator; Reviewer returns; Manager observations."),
    ("Expediente técnicamente completo listo para el Reviewer.",
     "Technically complete dossier ready for the Reviewer."),
    ("Abrir expedientes en revisión (DOSSIER.READ + REVIEW)", "Open dossiers under review (DOSSIER.READ + REVIEW)"),
    ("Aceptar requisito", "Accept requirement"),
    ("Rechazar requisito (con comentario)", "Reject requirement (with comment)"),
    ("Consultar dashboard y CT/RS en lectura", "Read dashboard and CT/RS"),
    ("Crear productos/expedientes", "Create products/dossiers"),
    ("Preparar el mismo caso si PreventSelfReview está activo",
     "Prepare the same case when PreventSelfReview is on"),
    ("Revisión técnica (antes de ReadyForSubmission / hacia Approver)",
     "Technical review (before ReadyForSubmission / toward Approver)"),
    ("Expedientes armados por el Specialist.", "Dossiers assembled by the Specialist."),
    ("Requisitos aceptados; expediente listo para Declarar técnicamente completo / Approver.",
     "Accepted requirements; dossier ready to Declare technically complete / Approver."),
    ("Ver expedientes en estado Técnicamente completo", "View dossiers in Technically complete status"),
    ("Presionar «Aprobar internamente para sometimiento» (APPROVE_FOR_SUBMISSION)",
     "Press “Approve internally for submission” (APPROVE_FOR_SUBMISSION)"),
    ("Consultar lecturas RA", "Use RA read views"),
    ("Preparar el expediente", "Prepare the dossier"),
    ("Registrar sometimiento (SeparateApproverAndSubmitter)", "Record submission (SeparateApproverAndSubmitter)"),
    ("Registrar aprobación externa / CT/RS", "Record external approval / CT/RS"),
    ("Aprobación interna (ReadyForSubmission → ApprovedForSubmission)",
     "Internal approval (ReadyForSubmission → ApprovedForSubmission)"),
    ("Expedientes declarados técnicamente completos.", "Dossiers declared technically complete."),
    ("Expediente con estado «Aprobado internamente para sometimiento» para el Submitter.",
     "Dossier in “Approved internally for submission” status for the Submitter."),
    ("Ver expedientes «Aprobado internamente para sometimiento»",
     "View “Approved internally for submission” dossiers"),
    ("Presionar «Registrar sometimiento» (DOSSIER.SUBMIT)", "Press “Record submission” (DOSSIER.SUBMIT)"),
    ("Aprobar internamente", "Approve internally"),
    ("Registrar decisión externa / CT/RS", "Record external decision / CT/RS"),
    ("Preparar o revisar requisitos", "Prepare or review requirements"),
    ("Sometimiento (ApprovedForSubmission → Submitted)", "Submission (ApprovedForSubmission → Submitted)"),
    ("Expedientes con aprobación interna del Approver.", "Dossiers with Approver internal clearance."),
    ("Expediente «Sometido ante autoridad» para seguimiento del Manager.",
     "“Submitted to authority” dossier for Manager follow-up."),
    ("Ver Dashboard, Portafolio, Pipeline, Expedientes, CT/RS, Alertas",
     "View Dashboard, Portfolio, Pipeline, Dossiers, CT/RS, Alerts"),
    ("Consultar sin modificar", "View without modifying"),
    ("Cualquier botón de mutación (Nuevo, Aprobar, Someter, Stage, Bootstrap, etc.)",
     "Any mutation button (New, Approve, Submit, Stage, Bootstrap, etc.)"),
    ("Consulta transversal (sin etapa de escritura)", "Cross-cutting inquiry (no write stage)"),
    ("Visibilidad del estado del flujo después de cada rol operativo.",
     "Visibility of flow status after each operational role."),
    ("Información; no entrega cambios al siguiente rol.",
     "Information only; does not hand off changes to the next role."),
    ("Registrar aprobación externa / CT/RS (DOSSIER.APPROVE + REGISTRATION.MANAGE)",
     "Record external approval / CT/RS (DOSSIER.APPROVE + REGISTRATION.MANAGE)"),
    ("Leer expedientes y reportes RA", "Read RA dossiers and reports"),
    ("Aprobar documentos, CAPA, riesgos y fichas técnicas (módulos QMS)",
     "Approve documents, CAPA, risks, and technical sheets (QMS modules)"),
    ("Preparar expedientes (sin CREATE/UPDATE de preparación por defecto)",
     "Prepare dossiers (no default prep CREATE/UPDATE)"),
    ("Sustituir al Regulatory Manager en supervisión diaria salvo su permiso de APPROVE",
     "Replace the Regulatory Manager in daily supervision except for APPROVE permission"),
    ("Decisión externa / CT/RS (junto o en apoyo al Manager)",
     "External decision / CT/RS (with or supporting the Manager)"),
    ("Expedientes sometidos listos para decisión de autoridad.",
     "Submitted dossiers ready for authority decision."),
    ("Registro de aprobación externa y CT/RS; trazabilidad QMS.",
     "External approval and CT/RS record; QMS traceability."),
    ("Abrir Supplier Management (#/suppliers) con SUPPLIER.READ",
     "Open Supplier Management (#/suppliers) with SUPPLIER.READ"),
    ("Crear proveedores (razón social, RUC/tax ID, país) — SUPPLIER.CREATE",
     "Create suppliers (legal name, tax ID, country) — SUPPLIER.CREATE"),
    ("Actualizar proveedores, suspender y rechazar documentos — SUPPLIER.UPDATE",
     "Update suppliers, suspend, and reject documents — SUPPLIER.UPDATE"),
    ("Validar documentos y homologar proveedores — SUPPLIER.APPROVE",
     "Validate documents and homologate suppliers — SUPPLIER.APPROVE"),
    ("Consultar documentos controlados y reportes (DOCUMENT.READ / REPORT.READ)",
     "Read controlled documents and reports (DOCUMENT.READ / REPORT.READ)"),
    ("Abrir Supplier Portal (#/supplier-portal) para colaboración con el proveedor",
     "Open Supplier Portal (#/supplier-portal) for supplier collaboration"),
    ("Preparar, revisar, aprobar o someter expedientes regulatorios (módulo RA)",
     "Prepare, review, approve, or submit regulatory dossiers (RA module)"),
    ("Aprobar CAPA/documentos QMS como Quality Manager",
     "Approve CAPA/QMS documents as Quality Manager"),
    ("Configurar providers SMTP de Alert Center (eso es Notification Administrator; «Proveedores» del canal ≠ Supplier Management)",
     "Configure Alert Center SMTP providers (Notification Administrator; channel “Providers” ≠ Supplier Management)"),
    ("Administrar Storage / usuarios del tenant", "Administer Storage / tenant users"),
    ("QMS · ciclo de vida del proveedor (alta → docs → evaluación → homologación)",
     "QMS · supplier lifecycle (create → docs → evaluation → homologation)"),
    ("Solicitudes de alta/evaluación de proveedores y documentos a validar.",
     "Supplier create/evaluation requests and documents to validate."),
    ("Proveedor registrado, documentado, evaluado y homologado (o suspendido) con trazabilidad en Audit Trail.",
     "Supplier registered, documented, evaluated, and homologated (or suspended) with Audit Trail evidence."),
    ("Razón social", "Legal name"),
    ("Identificación fiscal", "Tax identifier"),
    ("País", "Country"),
    ("Correo", "Email"),
    ("Contraseña", "Password"),
    ("Marca", "Brand"),
    ("Nombre regulatorio", "Regulatory name"),
    ("Código catálogo", "Catalog code"),
    ("Clase de riesgo", "Risk class"),
    ("Descripción de la observación", "Observation description"),
    ("Número CT/RS", "CT/RS number"),
    ("Vencimiento ISO", "ISO expiration"),
    ("Compañía", "Company"),
    ("Tipo de licencia", "License type"),
    ("Fecha máxima de recepción", "Maximum reception date"),
    ("Buscar (asunto o contenido)", "Search (subject or body)"),
    ("Código de regla", "Rule code"),
    ("Tipo de proveedor", "Provider type"),
    ("Iniciar sesion / Completar login seguro", "Sign in / Complete secure login"),
    ("Nuevo producto + expediente", "New product + dossier"),
    ("Armar", "Assemble"),
    ("Aceptar", "Accept"),
    ("Rechazar", "Reject"),
    ("Responder", "Respond"),
    ("Alta fabricante", "Create manufacturer"),
    ("Nueva licencia", "New license"),
    ("Bootstrap regulatorio", "Regulatory bootstrap"),
    ("Crear registro real", "Create live record"),
    ("Nav · Suppliers", "Nav · Suppliers"),
    ("Template Center", "Template Center"),
    ("Crear regla", "Create rule"),
    ("Configurar proveedor", "Configure provider"),
    ("Reintentar / acciones de mensaje", "Retry / message actions"),
    ("Exportar CSV", "Export CSV"),
    ("Archivar", "Archive"),
    ("Favorito", "Favorite"),
    ("Borrador", "Draft"),
    ("Homologación de proveedor", "Supplier homologation"),
    ("Supplier Management", "Supplier Management"),
    ("Registro histórico de acciones del sistema.", "Historical record of system actions."),
    ("Módulo QMS para expediente de proveedores, documentos, evaluaciones y homologación. Ruta #/suppliers. No es el Provider Center de Alert Center.",
     "QMS module for supplier dossiers, documents, evaluations, and homologation. Route #/suppliers. Not the Alert Center Provider Center."),
    ("Aprobación formal del proveedor tras validar documentos y evaluación (SUPPLIER.APPROVE).",
     "Formal supplier approval after validating documents and evaluation (SUPPLIER.APPROVE)."),
    ("Libro Excel histórico que Compliance 360 reemplaza vía importación y consola RA.",
     "Legacy Excel workbook that Compliance 360 replaces via import and the RA console."),
    ("Organización aislada en Compliance 360", "Isolated organization in Compliance 360"),
    ("Inicie sesión", "Sign in"),
    ("Abra", "Open"),
    ("Presione", "Press"),
    ("Revise", "Review"),
    ("Complete", "Complete"),
    ("Confirme", "Confirm"),
    ("Busque", "Search for"),
    ("Use", "Use"),
    ("Haga clic", "Click"),
    ("Menú lateral", "Side menu"),
    ("Menú →", "Menu →"),
    ("sin permiso", "without permission"),
    ("falta el rol", "role is missing"),
    ("vuelva a iniciar sesión", "sign in again"),
    ("Pida al Tenant Administrator", "Ask the Tenant Administrator"),
    ("No configure", "Do not configure"),
    ("No administre", "Do not administer"),
    ("No confunda", "Do not confuse"),
    ("Qué escribir", "What to enter"),
    ("Obligatorio", "Required"),
]


def tr(text: str | None) -> str:
    if text is None:
        return ""
    if not isinstance(text, str):
        return text
    out = text
    for a, b in PHRASES + SHORT:
        if a in out:
            out = out.replace(a, b)
    # Light cleanup leftovers
    replacements = [
        ("¿", ""),
        ("¡", ""),
        (" usted ", " you "),
        (" Usted ", " You "),
        (" del ", " of the "),
        (" de la ", " of the "),
        (" de los ", " of the "),
        (" de las ", " of the "),
        (" para ", " for "),
        (" con ", " with "),
        (" sin ", " without "),
        (" y ", " and "),
        (" o ", " or "),
        (" en ", " in "),
        (" al ", " to the "),
        (" a la ", " to the "),
        (" los ", " the "),
        (" las ", " the "),
        (" el ", " the "),
        (" la ", " the "),
        (" un ", " a "),
        (" una ", " a "),
        ("No ", "Do not "),
        ("Sí", "Yes"),
    ]
    # Only apply aggressive short replacements if text still looks Spanish-heavy
    spanish_markers = ("ción", "ción", "ñ", "á", "é", "í", "ó", "ú", "Que ", "Qué", "Cómo", "quién", "para qué", "Expediente", "requisito", "somet")
    if any(m.lower() in out.lower() for m in ("ción", "ñ", "á", "é", "í", "ó", "ú", "qué", "cómo", "expediente", "requisito", "sometimiento", "aprobación", "configuración")):
        # Keep technical tokens; apply only safe leftover dictionary via ROLE-level already done
        pass
    return out


def translate_obj(obj):
    if isinstance(obj, dict):
        return {k: translate_obj(v) for k, v in obj.items()}
    if isinstance(obj, list):
        return [translate_obj(x) for x in obj]
    if isinstance(obj, str):
        return tr(obj)
    return obj


ROLE_EN_OVERRIDES = {
    # Fully authored English for critical role narrative fields (applied after phrase pass if needed)
}


def polish_role(role: dict) -> dict:
    # Names already English. Ensure purpose/can/cannot look English after tr().
    return role


UI = {
    "es": {
        "lang_es": "Español",
        "lang_en": "English",
        "skip": "Saltar al contenido",
        "search_ph": "¿Cómo creo un expediente? ¿Qué es CT/RS?",
        "theme_light": "Claro",
        "theme_dark": "Oscuro",
        "theme_system": "Sistema",
        "reset": "Reiniciar aprendizaje",
        "hero_pill": "Capacitación premium · Sin backend",
        "hero_title": "Manual Interactivo por Rol",
        "hero_lead": "Aprende paso a paso a gestionar productos, expedientes, proveedores, revisiones, sometimientos, CT/RS y Alert Center. Diseñado para personas que nunca han usado Compliance 360.",
        "hero_app": "App real:",
        "btn_start": "Comenzar",
        "btn_sim": "Abrir simulador de expediente",
        "btn_errors": "Aprender con errores",
        "progress": "Progreso general:",
        "last_chapter": "Último capítulo:",
        "none_yet": "Ninguno aún",
        "flow_title": "Flujo certificado",
        "flow_text": "Preparación → Revisión técnica → Aprobación interna para sometimiento → Sometimiento → Revisión de autoridad → Observación → Respuesta → Resometimiento → Decisión externa → CT/RS → Vigencia → Renovación",
        "never_confuse": "Nunca confunda:",
        "roles_title": "¿Cuál es tu rol?",
        "roles_help": "Elija la tarjeta de su rol. Cada manual explica exactamente qué botones verá y cuáles no.",
        "sim_title": "Simulación guiada del expediente",
        "errors_title": "Aprender con errores",
        "glossary_title": "Glosario",
        "screens_title": "Inventario de pantallas",
        "fields_title": "Diccionario de campos",
        "buttons_title": "Diccionario de botones",
        "footer": "Manual autocontenido (file://). Fuentes: RoleCatalog / RbacCatalog / regulatory-affairs.js / alert-center.js. Idiomas: Español / English.",
        "can": "Puede:",
        "cannot": "No puede:",
        "stage": "Etapa:",
        "enter": "Entrar al manual",
        "home": "Inicio",
        "chapters": "Capítulos",
        "who": "1. ¿Quién soy?",
        "responsibility": "2. Responsabilidad",
        "can_q": "3. Qué puedo hacer",
        "cannot_q": "4. Qué no puedo",
        "handoff": "5–6. Recibo / Entrego",
        "daily": "7. Flujo diario",
        "screens": "8. Mis pantallas",
        "tasks": "9. Tareas frecuentes",
        "common_errors": "10. Errores comunes",
        "sim_ui": "Pantalla simulada",
        "tutorials": "Tutoriales",
        "simulator": "Simulador",
        "checklist": "Checklist",
        "real_access": "Acceso real",
        "receive": "Recibo:",
        "deliver": "Entrego:",
        "role_progress": "Progreso de este rol:",
        "responsibility_q": "¿Cuál es mi responsabilidad?",
        "can_section": "¿Qué puedo hacer?",
        "cannot_section": "¿Qué no puedo hacer?",
        "handoff_q": "¿Qué recibo y qué entrego?",
        "daily_q": "Mi flujo de trabajo diario",
        "screens_q": "Mis pantallas",
        "tasks_q": "Tareas frecuentes y campos",
        "fields_used": "Campos que usará",
        "buttons_role": "Botones de su rol",
        "errors_q": "Errores comunes",
        "sim_recreated": "Pantalla recreada (interactiva)",
        "tutorials_q": "Tutoriales paso a paso",
        "sim_guided": "Simulación guiada",
        "checklist_q": "Checklist de finalización",
        "close": "Cerrar",
        "how_to": "Cómo llegar:",
        "expected": "Resultado esperado:",
        "next": "Qué sigue:",
        "mark_tutorial": "Marcar tutorial completado",
        "checklist_items": [
            "Comprendo mi responsabilidad",
            "Sé iniciar sesión",
            "Sé encontrar mis tareas",
            "Sé completar formularios",
            "Sé qué campos son obligatorios",
            "Sé interpretar estados",
            "Sé qué acciones no puedo realizar",
            "Sé quién continúa el proceso",
            "Sé reconocer errores",
            "Sé cerrar sesión",
        ],
        "brand_sub": "Regulatory Affairs · Suppliers · Alert Center · Manual Interactivo por Rol",
        "search_label": "Buscar",
        "no_results": "Sin resultados.",
        "theme_toast": "Tema:",
        "reset_confirm": "¿Reiniciar todo el progreso de aprendizaje?",
        "reset_done": "Progreso reiniciado",
        "tutorial_saved": "Tutorial guardado en su progreso",
        "yes": "Sí",
        "no": "No",
        "required": "Oblig.",
        "example": "Ejemplo:",
        "screens_label": "Pantallas:",
        "when": "Cuándo:",
        "role": "Rol:",
        "on_use": "Al usarlo:",
        "possible_error": "Error posible:",
        "tip": "Recomendación:",
        "next_el": "Siguiente elemento",
        "why": "Qué ocurrió / por qué:",
        "fix": "Cómo corregir:",
        "who_acts": "Quién debe actuar:",
        "correction": "Corrección:",
        "who": "Quién:",
        "never_1": "Aprobado internamente para sometimiento = autorización interna (Approver).",
        "never_2": "Sometimiento registrado = envío a la autoridad (Submitter).",
        "never_3": "Aprobación registrada de MINSA/CSS (externa) + CT/RS activo = decisión de autoridad (Manager/QM).",
        "type_role": "Rol",
        "type_screen": "Pantalla",
        "type_field": "Campo",
        "type_button": "Botón",
        "type_glossary": "Glosario",
        "type_tutorial": "Tutorial",
        "type_error": "Error",
        "sim_pill": "Simulación guiada del expediente",
        "sim_acting": "Ahora actúas como",
        "sim_sod": "En el sistema real cada rol usa una cuenta distinta (SoD).",
        "sim_progress": "Progreso",
        "step_of": "Paso {id} de {n}:",
    },
    "en": {
        "lang_es": "Español",
        "lang_en": "English",
        "skip": "Skip to content",
        "search_ph": "How do I create a dossier? What is CT/RS?",
        "theme_light": "Light",
        "theme_dark": "Dark",
        "theme_system": "System",
        "reset": "Reset learning",
        "hero_pill": "Premium training · No backend",
        "hero_title": "Interactive Role-Based Manual",
        "hero_lead": "Learn step by step how to manage products, dossiers, suppliers, reviews, submissions, CT/RS, and Alert Center. Built for people who have never used Compliance 360.",
        "hero_app": "Live app:",
        "btn_start": "Get started",
        "btn_sim": "Open dossier simulator",
        "btn_errors": "Learn from errors",
        "progress": "Overall progress:",
        "last_chapter": "Last chapter:",
        "none_yet": "None yet",
        "flow_title": "Certified flow",
        "flow_text": "Preparation → Technical review → Internal approval for submission → Submission → Authority review → Observation → Response → Resubmission → External decision → CT/RS → Validity → Renewal",
        "never_confuse": "Never confuse:",
        "roles_title": "What is your role?",
        "roles_help": "Choose your role card. Each manual explains exactly which buttons you will and will not see.",
        "sim_title": "Guided dossier simulation",
        "errors_title": "Learn from errors",
        "glossary_title": "Glossary",
        "screens_title": "Screen inventory",
        "fields_title": "Field dictionary",
        "buttons_title": "Button dictionary",
        "footer": "Self-contained manual (file://). Sources: RoleCatalog / RbacCatalog / regulatory-affairs.js / alert-center.js. Languages: Español / English.",
        "can": "Can:",
        "cannot": "Cannot:",
        "stage": "Stage:",
        "enter": "Open role manual",
        "home": "Home",
        "chapters": "Chapters",
        "who": "1. Who am I?",
        "responsibility": "2. Responsibility",
        "can_q": "3. What I can do",
        "cannot_q": "4. What I cannot do",
        "handoff": "5–6. I receive / I deliver",
        "daily": "7. Daily flow",
        "screens": "8. My screens",
        "tasks": "9. Frequent tasks",
        "common_errors": "10. Common errors",
        "sim_ui": "Simulated screen",
        "tutorials": "Tutorials",
        "simulator": "Simulator",
        "checklist": "Checklist",
        "real_access": "Live access",
        "receive": "I receive:",
        "deliver": "I deliver:",
        "role_progress": "Progress for this role:",
        "responsibility_q": "What is my responsibility?",
        "can_section": "What can I do?",
        "cannot_section": "What can I not do?",
        "handoff_q": "What do I receive and deliver?",
        "daily_q": "My daily workflow",
        "screens_q": "My screens",
        "tasks_q": "Frequent tasks and fields",
        "fields_used": "Fields you will use",
        "buttons_role": "Buttons for your role",
        "errors_q": "Common errors",
        "sim_recreated": "Recreated screen (interactive)",
        "tutorials_q": "Step-by-step tutorials",
        "sim_guided": "Guided simulation",
        "checklist_q": "Completion checklist",
        "close": "Close",
        "how_to": "How to get there:",
        "expected": "Expected result:",
        "next": "What next:",
        "mark_tutorial": "Mark tutorial completed",
        "checklist_items": [
            "I understand my responsibility",
            "I know how to sign in",
            "I know how to find my tasks",
            "I know how to complete forms",
            "I know which fields are required",
            "I know how to interpret statuses",
            "I know which actions I cannot perform",
            "I know who continues the process",
            "I know how to recognize errors",
            "I know how to sign out",
        ],
        "brand_sub": "Regulatory Affairs · Suppliers · Alert Center · Interactive Role Manual",
        "search_label": "Search",
        "no_results": "No results.",
        "theme_toast": "Theme:",
        "reset_confirm": "Reset all learning progress?",
        "reset_done": "Progress reset",
        "tutorial_saved": "Tutorial saved to your progress",
        "yes": "Yes",
        "no": "No",
        "required": "Req.",
        "example": "Example:",
        "screens_label": "Screens:",
        "when": "When:",
        "role": "Role:",
        "on_use": "When used:",
        "possible_error": "Possible error:",
        "tip": "Tip:",
        "next_el": "Next element",
        "why": "What happened / why:",
        "fix": "How to fix:",
        "who_acts": "Who should act:",
        "correction": "Fix:",
        "who": "Who:",
        "never_1": "Approved internally for submission = internal authorization (Approver).",
        "never_2": "Submission recorded = filing with the authority (Submitter).",
        "never_3": "Recorded MINSA/CSS approval (external) + active CT/RS = authority decision (Manager/QM).",
        "type_role": "Role",
        "type_screen": "Screen",
        "type_field": "Field",
        "type_button": "Button",
        "type_glossary": "Glossary",
        "type_tutorial": "Tutorial",
        "type_error": "Error",
        "sim_pill": "Guided dossier simulation",
        "sim_acting": "You are now acting as",
        "sim_sod": "In the real system each role uses a different account (SoD).",
        "sim_progress": "Progress",
        "step_of": "Step {id} of {n}:",
    },
}


def write_i18n_js() -> None:
    payload = json.dumps(UI, ensure_ascii=False, indent=2)
    OUT_I18N.write_text(
        f"""/* Compliance 360 manual i18n (ES/EN) */
window.C360_MANUAL = window.C360_MANUAL || {{}};
(function () {{
  const KEY = "c360.manual.lang.v1";
  const UI = {payload};

  function detect() {{
    try {{
      const saved = localStorage.getItem(KEY);
      if (saved === "es" || saved === "en") return saved;
    }} catch (_) {{}}
    const nav = (navigator.language || "es").toLowerCase();
    return nav.startsWith("en") ? "en" : "es";
  }}

  function getLang() {{
    return window.C360_MANUAL.lang || detect();
  }}

  function t(key) {{
    const lang = getLang();
    const pack = UI[lang] || UI.es;
    return pack[key] != null ? pack[key] : (UI.es[key] != null ? UI.es[key] : key);
  }}

  function applyChrome() {{
    document.documentElement.lang = getLang();
    document.querySelectorAll("[data-i18n]").forEach((el) => {{
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (Array.isArray(val)) return;
      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {{
        if (el.hasAttribute("data-i18n-placeholder") || el.getAttribute("data-i18n") === "search_ph") {{
          el.setAttribute("placeholder", val);
        }} else {{
          el.value = val;
        }}
      }} else if (el.hasAttribute("data-i18n-html")) {{
        el.innerHTML = val;
      }} else {{
        el.textContent = val;
      }}
    }});
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {{
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    }});
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {{
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    }});
    document.querySelectorAll("[data-lang-set]").forEach((btn) => {{
      const active = btn.getAttribute("data-lang-set") === getLang();
      btn.classList.toggle("primary", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    }});
  }}

  function setDataPack() {{
    const lang = getLang();
    const packs = window.C360_MANUAL.dataByLang || {{}};
    if (packs[lang]) {{
      window.C360_MANUAL.data = packs[lang];
    }} else if (packs.es) {{
      window.C360_MANUAL.data = packs.es;
    }}
  }}

  function setLang(lang, opts) {{
    if (lang !== "es" && lang !== "en") return;
    window.C360_MANUAL.lang = lang;
    try {{ localStorage.setItem(KEY, lang); }} catch (_) {{}}
    setDataPack();
    applyChrome();
    window.dispatchEvent(new CustomEvent("c360-lang", {{ detail: {{ lang }} }}));
    if (opts && opts.reload) location.reload();
  }}

  function bindLangButtons() {{
    document.querySelectorAll("[data-lang-set]").forEach((btn) => {{
      btn.addEventListener("click", () => setLang(btn.getAttribute("data-lang-set")));
    }});
  }}

  function init() {{
    window.C360_MANUAL.lang = detect();
    setDataPack();
    applyChrome();
    bindLangButtons();
  }}

  window.C360_MANUAL.i18n = {{ UI, t, getLang, setLang, applyChrome, init, setDataPack, KEY }};
}})();
""",
        encoding="utf-8",
    )


def main() -> None:
    # Ensure ES extract exists
    if not ES_JSON.exists():
        raise SystemExit("Run extract-manual-data.py first")

    es = json.loads(ES_JSON.read_text(encoding="utf-8"))
    en = translate_obj(copy.deepcopy(es))
    en["version"] = "1.3.0-bilingual"

    # Manual polish for workflow labels that must stay crisp
    en["workflow"]["title"] = "Certified dossier workflow"
    status = {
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
        "Rejected": "External rejection by authority",
    }
    en["workflow"]["statusLabels"] = status
    step_labels = [
        ("prep", "Preparation"),
        ("review", "Technical review"),
        ("internal", "Internal approval for submission"),
        ("submit", "Submission"),
        ("authority", "Authority review"),
        ("obs", "Observation"),
        ("response", "Response"),
        ("resubmit", "Resubmission"),
        ("external", "External decision"),
        ("ctrs", "Active CT/RS"),
        ("renewal", "Renewal"),
    ]
    by_id = {s["id"]: s for s in en["workflow"]["steps"]}
    for sid, label in step_labels:
        if sid in by_id:
            by_id[sid]["label"] = label

    OUT_EN_JS.write_text(
        "/* Auto-generated English pack for Compliance 360 interactive manual */\n"
        "window.C360_MANUAL = window.C360_MANUAL || {};\n"
        "window.C360_MANUAL.dataByLang = window.C360_MANUAL.dataByLang || {};\n"
        "window.C360_MANUAL.dataByLang.en = "
        + json.dumps(en, ensure_ascii=False, indent=2)
        + ";\n",
        encoding="utf-8",
    )

    # Patch data.js to also register ES pack
    text = DATA_JS.read_text(encoding="utf-8")
    if "dataByLang.es" not in text:
        text = text.replace(
            "window.C360_MANUAL.data = {",
            "window.C360_MANUAL.dataByLang = window.C360_MANUAL.dataByLang || {};\n"
            "window.C360_MANUAL.dataByLang.es = window.C360_MANUAL.data = {",
            1,
        )
        # After assignment, ensure dataByLang.es mirrors if needed — already same object.
        DATA_JS.write_text(text, encoding="utf-8")

    # bump version in ES pack
    text = DATA_JS.read_text(encoding="utf-8")
    text = re.sub(
        r'"version":\s*"[^"]+"',
        '"version": "1.3.0-bilingual"',
        text,
        count=1,
    )
    DATA_JS.write_text(text, encoding="utf-8")

    write_i18n_js()
    print(f"Wrote {OUT_EN_JS.relative_to(ROOT)}")
    print(f"Wrote {OUT_I18N.relative_to(ROOT)}")
    print("Patched data.js for dataByLang.es")


if __name__ == "__main__":
    main()
