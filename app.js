const SVG_NS = "http://www.w3.org/2000/svg";
const RELATION_COLOR = "#38536b";

const LEVELS = {
  white: { key: "white", label: "Blanco", metaphor: "Nube", accent: [223, 231, 241], text: [50, 67, 87], summary: "Nivel empresarial." },
  kite: { key: "kite", label: "Cometa", metaphor: "Vision general", accent: [246, 196, 127], text: [96, 60, 11], summary: "Nivel alto de unidad o departamento." },
  blue: { key: "blue", label: "Azul", metaphor: "Nivel del mar", accent: [156, 201, 247], text: [18, 57, 95], summary: "Objetivos del usuario." },
  indigo: { key: "indigo", label: "Indigo", metaphor: "Pez", accent: [167, 162, 255], text: [34, 36, 94], summary: "Nivel funcional o subfuncional." },
  black: { key: "black", label: "Negro", metaphor: "Almeja", accent: [39, 45, 55], text: [244, 247, 251], summary: "Subfuncion tecnica detallada." }
};

const EXAMPLES = {
  white: {
    title: "Nivel Blanco - Operacion academica institucional",
    actors: ["Rectoria", "Control academico", "Tesoreria", "Coordinacion de admisiones"],
    cases: [
      ["Asegurar continuidad del servicio educativo", ["Rectoria"], "Mantiene la operacion integral del servicio educativo a nivel institucional."],
      ["Administrar oferta academica", ["Control academico"], "Orquesta la disponibilidad general de programas, jornadas y secciones."],
      ["Sostener operacion financiera", ["Tesoreria"], "Asegura liquidez y continuidad financiera del ciclo academico."],
      ["Gestionar captacion institucional", ["Coordinacion de admisiones"], "Define como la institucion atrae y convierte aspirantes."],
      ["Gestionar retencion institucional", ["Rectoria", "Control academico"], "Activa acciones opcionales para reducir desercion y sostener permanencia."],
      ["Gestionar captacion de pregrado", ["Coordinacion de admisiones"], "Especializa la captacion hacia programas de pregrado."],
      ["Gestionar captacion de posgrado", ["Coordinacion de admisiones"], "Especializa la captacion hacia programas de posgrado."]
    ],
    relations: [
      ["Asegurar continuidad del servicio educativo", "Administrar oferta academica", "include"],
      ["Asegurar continuidad del servicio educativo", "Sostener operacion financiera", "include"],
      ["Gestionar retencion institucional", "Asegurar continuidad del servicio educativo", "extend"],
      ["Gestionar captacion de pregrado", "Gestionar captacion institucional", "general"],
      ["Gestionar captacion de posgrado", "Gestionar captacion institucional", "general"]
    ]
  },
  kite: {
    title: "Nivel Cometa - Gestion de inscripcion semestral",
    actors: ["Coordinacion", "Estudiante", "Tesoreria", "Control academico"],
    cases: [
      ["Gestionar inscripcion semestral", ["Coordinacion", "Estudiante"], "Resume el objetivo departamental de habilitar y conducir la inscripcion del periodo."],
      ["Publicar secciones del periodo", ["Control academico", "Coordinacion"], "Prepara la oferta general que se pondra a disposicion del estudiante."],
      ["Coordinar cobro de inscripcion", ["Tesoreria"], "Resume la coordinacion financiera del proceso de inscripcion."],
      ["Atender solicitud especial de cupo", ["Coordinacion"], "Activa una atencion excepcional solo cuando se requiere autorizacion especial."],
      ["Gestionar inscripcion de nuevo ingreso", ["Coordinacion", "Estudiante"], "Especializa la inscripcion para estudiantes que ingresan por primera vez."],
      ["Gestionar inscripcion de reingreso", ["Coordinacion", "Estudiante"], "Especializa la inscripcion para estudiantes que retornan al ciclo."]
    ],
    relations: [
      ["Gestionar inscripcion semestral", "Publicar secciones del periodo", "include"],
      ["Gestionar inscripcion semestral", "Coordinar cobro de inscripcion", "include"],
      ["Atender solicitud especial de cupo", "Gestionar inscripcion semestral", "extend"],
      ["Gestionar inscripcion de nuevo ingreso", "Gestionar inscripcion semestral", "general"],
      ["Gestionar inscripcion de reingreso", "Gestionar inscripcion semestral", "general"]
    ]
  },
  blue: {
    title: "Nivel Azul - Objetivos del estudiante",
    actors: ["Estudiante", "Portal academico", "Coordinacion"],
    cases: [
      ["Completar inscripcion en linea", ["Estudiante", "Portal academico"], "Permite resolver el objetivo visible de quedar inscrito desde el portal."],
      ["Inscribir una seccion", ["Estudiante", "Portal academico"], "Permite completar la inscripcion de una seccion concreta en pocos minutos."],
      ["Pagar cuota academica", ["Estudiante", "Portal academico"], "Permite resolver el cobro visible para el usuario."],
      ["Aplicar codigo de beca", ["Estudiante", "Portal academico"], "Se ejecuta solo cuando el usuario posee un beneficio aplicable al pago."],
      ["Completar inscripcion de reingreso", ["Estudiante", "Portal academico"], "Especializa el objetivo para estudiantes que vuelven al sistema."],
      ["Solicitar cambio de seccion", ["Estudiante", "Coordinacion"], "Representa un objetivo completo y entendible por negocio."]
    ],
    relations: [
      ["Completar inscripcion en linea", "Inscribir una seccion", "include"],
      ["Completar inscripcion en linea", "Pagar cuota academica", "include"],
      ["Aplicar codigo de beca", "Pagar cuota academica", "extend"],
      ["Completar inscripcion de reingreso", "Completar inscripcion en linea", "general"]
    ]
  },
  indigo: {
    title: "Nivel Indigo - Validaciones funcionales de inscripcion",
    actors: ["Estudiante", "Registro academico", "Tesoreria", "Coordinador"],
    cases: [
      ["Procesar seleccion de seccion", ["Estudiante", "Registro academico"], "Agrupa las funciones necesarias para completar la seleccion funcional."],
      ["Validar requisitos de inscripcion", ["Registro academico"], "Concentra las validaciones funcionales previas a confirmar la seleccion."],
      ["Validar prerrequisitos", ["Registro academico"], "Comprueba que el estudiante cumple dependencias academicas."],
      ["Validar cupo disponible", ["Registro academico"], "Verifica si todavia existen espacios en la seccion."],
      ["Validar bloqueo financiero", ["Tesoreria"], "Confirma si existe deuda o condicion financiera que impida avanzar."],
      ["Aplicar autorizacion por sobrecupo", ["Coordinador"], "Se ejecuta solo cuando la seccion no tiene cupo y existe autorizacion especial."],
      ["Procesar seleccion con equivalencia", ["Estudiante", "Registro academico"], "Especializa la seleccion para cursos reconocidos por equivalencia."],
      ["Registrar seleccion confirmada", ["Registro academico"], "Cierra la seleccion despues de superar las validaciones funcionales."]
    ],
    relations: [
      ["Procesar seleccion de seccion", "Validar requisitos de inscripcion", "include"],
      ["Procesar seleccion de seccion", "Registrar seleccion confirmada", "include"],
      ["Validar requisitos de inscripcion", "Validar prerrequisitos", "include"],
      ["Validar requisitos de inscripcion", "Validar cupo disponible", "include"],
      ["Validar requisitos de inscripcion", "Validar bloqueo financiero", "include"],
      ["Aplicar autorizacion por sobrecupo", "Validar cupo disponible", "extend"],
      ["Procesar seleccion con equivalencia", "Procesar seleccion de seccion", "general"]
    ]
  },
  black: {
    title: "Nivel Negro - Subfunciones tecnicas de inscripcion",
    actors: ["Frontend", "API de inscripcion", "Base de datos", "Bus de eventos"],
    cases: [
      ["Orquestar confirmacion tecnica", ["API de inscripcion"], "Coordina el cierre tecnico completo de una inscripcion."],
      ["Validar solicitud tecnica", ["API de inscripcion"], "Agrupa validaciones previas antes de abrir la operacion critica."],
      ["Gestionar reserva transaccional", ["API de inscripcion", "Base de datos"], "Controla consistencia y persistencia durante la reserva."],
      ["Cerrar operacion y publicar eventos", ["API de inscripcion"], "Cierra la operacion tecnica y deja trazabilidad."],
      ["Verificar token CSRF vigente", ["Frontend"], "Valida integridad y origen de la solicitud HTTP."],
      ["Resolver reglas de prerrequisito", ["API de inscripcion"], "Evalua dependencias tecnicas antes de reservar cupo."],
      ["Bloquear cupo con concurrencia", ["Base de datos"], "Protege el cupo ante solicitudes simultaneas."],
      ["Persistir detalle en inscripcion_detalle", ["Base de datos"], "Escribe el registro tecnico final en la tabla de detalle."],
      ["Persistir confirmacion con replica", ["Base de datos"], "Especializa la persistencia cuando existe replica o replica de seguridad."],
      ["Emitir evento InscripcionConfirmada", ["Bus de eventos"], "Publica el evento para procesos posteriores."],
      ["Registrar traza de auditoria", ["Base de datos"], "Guarda evidencia tecnica de la ejecucion."],
      ["Reintentar publicacion asincrona", ["Bus de eventos"], "Se activa solo cuando la publicacion inicial necesita reintento controlado."]
    ],
    relations: [
      ["Orquestar confirmacion tecnica", "Validar solicitud tecnica", "include"],
      ["Orquestar confirmacion tecnica", "Gestionar reserva transaccional", "include"],
      ["Orquestar confirmacion tecnica", "Cerrar operacion y publicar eventos", "include"],
      ["Validar solicitud tecnica", "Verificar token CSRF vigente", "include"],
      ["Validar solicitud tecnica", "Resolver reglas de prerrequisito", "include"],
      ["Gestionar reserva transaccional", "Bloquear cupo con concurrencia", "include"],
      ["Gestionar reserva transaccional", "Persistir detalle en inscripcion_detalle", "include"],
      ["Cerrar operacion y publicar eventos", "Emitir evento InscripcionConfirmada", "include"],
      ["Cerrar operacion y publicar eventos", "Registrar traza de auditoria", "include"],
      ["Reintentar publicacion asincrona", "Emitir evento InscripcionConfirmada", "extend"],
      ["Persistir confirmacion con replica", "Persistir detalle en inscripcion_detalle", "general"]
    ]
  }
};

const state = {
  pages: [],
  currentPageId: null,
  activeNodeId: null,
  relationMode: false,
  selectedNodeId: null,
  confirmAction: null,
  history: {
    undo: [],
    redo: [],
    pending: null,
    isApplying: false,
    limit: 80
  }
};
const dom = {};

function initializeApp() {
  cacheDom();
  bindEvents();
  refreshUI();
  addPage();
  resetHistoryState();
}

function runHistoryAction(action, successMessage = "") {
  if (typeof action !== "function") return null;
  const before = captureProjectSnapshot();
  const result = action();
  commitSnapshotIfChanged(before);
  if (successMessage) setStatus(successMessage, "success");
  return result;
}

function beginHistoryTransaction() {
  if (state.history.isApplying || state.history.pending) return;
  state.history.pending = captureProjectSnapshot();
}

function commitHistoryTransaction() {
  if (!state.history.pending) return;
  const before = state.history.pending;
  state.history.pending = null;
  commitSnapshotIfChanged(before);
}

function commitSnapshotIfChanged(before) {
  if (state.history.isApplying || !before) return false;
  const after = captureProjectSnapshot();
  if (snapshotHash(before) === snapshotHash(after)) return false;
  state.history.undo.push(before);
  if (state.history.undo.length > state.history.limit) state.history.undo.shift();
  state.history.redo = [];
  updateHistoryButtons();
  return true;
}

function resetHistoryState() {
  state.history.undo = [];
  state.history.redo = [];
  state.history.pending = null;
  updateHistoryButtons();
}

function captureProjectSnapshot() {
  return {
    currentPageId: state.currentPageId,
    activeNodeId: state.activeNodeId,
    pages: state.pages.map((page) => ({
      id: page.id,
      index: page.index,
      title: page.title,
      themeLevel: page.themeLevel,
      nodes: page.nodes.map((node) => ({
        id: node.id,
        type: node.type,
        label: node.label,
        defaultLabel: node.defaultLabel,
        x: node.x,
        y: node.y,
        w: node.w || node.el.offsetWidth,
        h: node.h || node.el.offsetHeight,
        level: node.level || null,
        doc: node.doc ? cloneData(node.doc) : null
      })),
      relations: page.relations.map((relation) => ({ ...relation }))
    }))
  };
}

function snapshotHash(snapshot) { return JSON.stringify(snapshot); }

function undoHistory() {
  if (!state.history.undo.length || state.history.isApplying) return;
  const previous = state.history.undo.pop();
  state.history.redo.push(captureProjectSnapshot());
  applyProjectSnapshot(previous);
  setStatus("Cambio deshecho.", "success");
}

function redoHistory() {
  if (!state.history.redo.length || state.history.isApplying) return;
  const next = state.history.redo.pop();
  state.history.undo.push(captureProjectSnapshot());
  applyProjectSnapshot(next);
  setStatus("Cambio rehecho.", "success");
}

function applyProjectSnapshot(snapshot) {
  state.history.isApplying = true;
  closeConfirmDialog();
  state.relationMode = false;
  state.selectedNodeId = null;
  state.activeNodeId = null;
  dom.pageList.innerHTML = "";
  dom.pages.innerHTML = "";
  state.pages = [];
  snapshot.pages.forEach((pageData, pageIndex) => {
    const page = addPage({
      id: pageData.id,
      index: pageData.index || pageIndex + 1,
      title: pageData.title,
      level: pageData.themeLevel,
      quiet: true,
      select: false
    });
    pageData.nodes.forEach((nodeData) => {
      createNode(page, nodeData.type, nodeData.x, nodeData.y, nodeData.label, {
        id: nodeData.id,
        defaultLabel: nodeData.defaultLabel,
        level: nodeData.level,
        doc: nodeData.doc ? cloneData(nodeData.doc) : {},
        width: nodeData.w,
        height: nodeData.h,
        quiet: true,
        deferRefresh: true
      });
    });
    page.relations = pageData.relations.map((relation) => ({ ...relation }));
    applyPageTheme(page, pageData.themeLevel);
    syncPageCard(page);
  });
  state.currentPageId = null;
  const targetPageId = snapshot.currentPageId && findPage(snapshot.currentPageId) ? snapshot.currentPageId : state.pages[0]?.id || null;
  if (targetPageId) setCurrentPage(targetPageId, { quiet: true });
  else refreshUI();
  state.activeNodeId = snapshot.activeNodeId && getCurrentPage() && findNode(getCurrentPage(), snapshot.activeNodeId) ? snapshot.activeNodeId : null;
  applyNodeStates();
  refreshUI();
  state.history.pending = null;
  state.history.isApplying = false;
  updateHistoryButtons();
}

function updateHistoryButtons() {
  if (dom.undoBtn) dom.undoBtn.disabled = !state.history.undo.length;
  if (dom.redoBtn) dom.redoBtn.disabled = !state.history.redo.length;
}

function cacheDom() {
  [
    "pageList", "pages", "emptyState", "workspaceTitle", "elementCounter", "relationCounter", "statusBar",
    "relationType", "pageLevel", "examplePreset", "addPageBtn", "deletePageBtn", "addActorBtn",
    "addUseCaseBtn", "activateRelationBtn", "deleteNodeBtn", "undoBtn", "redoBtn", "autoLayoutBtn", "exportPdfBtn",
    "loadExamplesBtn", "selectionChip", "selectionSummary", "relationCountTag", "relationList",
    "documentLevelTag", "documentHint", "documentFields", "docCode", "docLevel", "docActor", "docTrigger",
    "docSummary", "docSteps", "docPreconditions", "docAssumptions", "docQuestions", "generateDocumentBtn",
    "confirmModal", "confirmTitle", "confirmMessage", "confirmCancelBtn", "confirmAcceptBtn"
  ].forEach((id) => { dom[id] = document.getElementById(id); });
}

function bindEvents() {
  dom.addPageBtn.addEventListener("click", () => runHistoryAction(() => addPage({ quiet: true, level: dom.pageLevel.value }), "Pagina creada."));
  dom.deletePageBtn.addEventListener("click", deleteCurrentPage);
  dom.addActorBtn.addEventListener("click", addActor);
  dom.addUseCaseBtn.addEventListener("click", addUseCase);
  dom.activateRelationBtn.addEventListener("click", toggleRelationMode);
  dom.deleteNodeBtn.addEventListener("click", deleteActiveNode);
  dom.undoBtn.addEventListener("click", undoHistory);
  dom.redoBtn.addEventListener("click", redoHistory);
  dom.autoLayoutBtn.addEventListener("click", autoLayoutCurrentPage);
  dom.exportPdfBtn.addEventListener("click", exportDiagramPDF);
  dom.loadExamplesBtn.addEventListener("click", loadExamplePreset);
  dom.generateDocumentBtn.addEventListener("click", generateReferenceDocumentPDF);
  dom.pageLevel.addEventListener("change", handlePageLevelChange);
  dom.confirmCancelBtn.addEventListener("click", closeConfirmDialog);
  dom.confirmAcceptBtn.addEventListener("click", confirmDialogAction);
  dom.confirmModal.addEventListener("click", (event) => {
    if (event.target instanceof HTMLElement && event.target.dataset.closeModal === "true") closeConfirmDialog();
  });
  [dom.docCode, dom.docLevel, dom.docActor, dom.docTrigger, dom.docSummary, dom.docSteps, dom.docPreconditions, dom.docAssumptions, dom.docQuestions].forEach((field) => {
    field.addEventListener("focus", beginHistoryTransaction);
    field.addEventListener("input", persistDocumentForm);
    field.addEventListener("change", persistDocumentForm);
    field.addEventListener("blur", commitHistoryTransaction);
  });
  document.addEventListener("keydown", handleKeydown);
  updateHistoryButtons();
}

function handleKeydown(event) {
  const target = event.target;
  const isEditableTarget = Boolean(target && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)));
  if (!dom.confirmModal.hidden) {
    if (event.key === "Escape") closeConfirmDialog();
    return;
  }
  if ((event.ctrlKey || event.metaKey) && !event.altKey && !isEditableTarget) {
    const key = event.key.toLowerCase();
    if (key === "z" && !event.shiftKey) {
      event.preventDefault();
      undoHistory();
      return;
    }
    if (key === "y" || (key === "z" && event.shiftKey)) {
      event.preventDefault();
      redoHistory();
      return;
    }
  }
  if (isEditableTarget) return;
  if (event.key === "Escape" && state.relationMode) {
    state.relationMode = false;
    state.selectedNodeId = null;
    applyNodeStates();
    setStatus("Modo relacion cancelado.", "warning");
  }
  if (event.key === "Delete" && getActiveNode()) deleteActiveNode();
}

function addPage(options = {}) {
  const id = options.id || createId("page");
  const index = options.index || state.pages.length + 1;
  const title = options.title || `Sistema ${index}`;
  const themeLevel = getLevelInfo(options.level || dom.pageLevel?.value || "blue").key;
  const pageEl = document.createElement("section");
  pageEl.className = "page-sheet";
  pageEl.hidden = true;
  const boundary = document.createElement("div");
  boundary.className = "system-boundary";
  const titleEl = document.createElement("div");
  titleEl.className = "system-title";
  titleEl.contentEditable = "true";
  titleEl.spellcheck = false;
  titleEl.textContent = title;
  titleEl.addEventListener("mousedown", stopInteraction);
  const svgEl = document.createElementNS(SVG_NS, "svg");
  svgEl.classList.add("relation-layer");
  const listEl = document.createElement("button");
  listEl.type = "button";
  listEl.className = "page-item";
  const eyebrow = document.createElement("span");
  eyebrow.className = "page-item-eyebrow";
  const listTitle = document.createElement("strong");
  listTitle.className = "page-item-title";
  const listMeta = document.createElement("span");
  listMeta.className = "page-item-meta";
  listEl.append(eyebrow, listTitle, listMeta);
  boundary.appendChild(titleEl);
  pageEl.append(boundary, svgEl);
  const page = { id, index, title, themeLevel, pageEl, boundary, titleEl, svgEl, listEl, eyebrow, listTitle, listMeta, nodes: [], relations: [] };
  titleEl.addEventListener("focus", beginHistoryTransaction);
  titleEl.addEventListener("input", () => syncPageCard(page));
  titleEl.addEventListener("blur", () => { normalizePageTitle(page); commitHistoryTransaction(); });
  listEl.addEventListener("click", () => setCurrentPage(id));
  state.pages.push(page);
  dom.pageList.appendChild(listEl);
  dom.pages.appendChild(pageEl);
  applyPageTheme(page, themeLevel);
  syncPageCard(page);
  if (options.select !== false) setCurrentPage(id, { quiet: true });
  if (!options.quiet) setStatus(`Pagina ${index} lista para editar.`, "success");
  return page;
}

function setCurrentPage(id, options = {}) {
  const page = findPage(id);
  if (!page) return;
  state.currentPageId = id;
  state.activeNodeId = null;
  state.relationMode = false;
  state.selectedNodeId = null;
  state.pages.forEach((entry) => {
    const active = entry.id === id;
    entry.pageEl.hidden = !active;
    entry.listEl.classList.toggle("active", active);
  });
  applyNodeStates();
  drawRelations(page);
  refreshUI();
  if (dom.pageLevel) dom.pageLevel.value = page.themeLevel || "blue";
  if (!options.quiet) setStatus(`Trabajando en ${page.title}.`);
}

function handlePageLevelChange() {
  const page = getCurrentPage();
  if (!page || state.history.isApplying) return;
  runHistoryAction(() => {
    applyPageTheme(page, dom.pageLevel.value);
    refreshUI();
  }, "Color de pagina actualizado.");
}

function deleteCurrentPage() {
  const page = getCurrentPage();
  if (!page) return setStatus("No hay una pagina activa para eliminar.", "warning");
  requestConfirmDialog({
    title: "Eliminar pagina",
    message: `Se eliminara la pagina "${page.title}" con todos sus nodos y relaciones.`,
    confirmLabel: "Eliminar pagina",
    onConfirm: () => runHistoryAction(() => performDeletePage(page.id), "Pagina eliminada.")
  });
}

function performDeletePage(pageId) {
  const page = findPage(pageId);
  if (!page) return;
  const index = state.pages.findIndex((entry) => entry.id === page.id);
  page.pageEl.remove();
  page.listEl.remove();
  state.pages = state.pages.filter((entry) => entry.id !== page.id);
  state.activeNodeId = null;
  state.selectedNodeId = null;
  state.relationMode = false;
  if (state.pages.length) setCurrentPage(state.pages[Math.max(0, index - 1)].id, { quiet: true });
  else { state.currentPageId = null; refreshUI(); }
}

function addActor() {
  const page = getCurrentPage();
  if (!page) return setStatus("Crea una pagina primero.", "warning");
  runHistoryAction(() => {
    const position = getSuggestedPosition(page, "actor");
    const count = page.nodes.filter((node) => node.type === "actor").length + 1;
    createNode(page, "actor", position.x, position.y, `Actor ${count}`);
  }, "Actor agregado.");
}

function addUseCase() {
  const page = getCurrentPage();
  if (!page) return setStatus("Crea una pagina primero.", "warning");
  runHistoryAction(() => {
    const position = getSuggestedPosition(page, "usecase");
    const count = page.nodes.filter((node) => node.type === "usecase").length + 1;
    createNode(page, "usecase", position.x, position.y, `Caso de uso ${count}`, { level: page.themeLevel || "blue" });
  }, "Caso de uso agregado.");
}
function createNode(page, type, x, y, label, options = {}) {
  const el = document.createElement("article");
  el.className = `diagram-node ${type}`;
  const labelEl = document.createElement("div");
  labelEl.className = "node-label";
  labelEl.contentEditable = "true";
  labelEl.spellcheck = false;
  labelEl.textContent = label;
  labelEl.addEventListener("mousedown", stopInteraction);
  let level = null;
  let doc = null;
  if (type === "actor") {
    el.append(createActorFigure(), labelEl);
  } else {
    const body = document.createElement("div");
    body.className = "usecase-body";
    body.appendChild(labelEl);
    el.appendChild(body);
    level = options.level || page.themeLevel || "blue";
    doc = createDocumentData(label, level, options.doc || {});
  }
  const resizeHandle = document.createElement("span");
  resizeHandle.className = "node-resizer";
  resizeHandle.title = "Redimensionar nodo";
  el.appendChild(resizeHandle);
  const node = {
    id: options.id || createId(type),
    pageId: page.id,
    type,
    label,
    defaultLabel: options.defaultLabel || label,
    x,
    y,
    el,
    labelEl,
    resizeHandle,
    level,
    doc
  };
  el.dataset.id = node.id;
  labelEl.addEventListener("focus", beginHistoryTransaction);
  labelEl.addEventListener("input", () => syncNodeLabel(node));
  labelEl.addEventListener("blur", () => { normalizeNodeLabel(node); commitHistoryTransaction(); });
  el.addEventListener("click", (event) => {
    if (event.target.isContentEditable) return;
    event.stopPropagation();
    handleNodeClick(node.id);
  });
  page.pageEl.appendChild(el);
  page.nodes.push(node);
  if (type === "usecase") applyUseCaseLevel(node, level);
  initializeNodeSize(node);
  if (options.width || options.height) setNodeSize(node, options.width || node.w, options.height || node.h);
  setNodePosition(node, x, y);
  makeDraggable(node, page);
  makeResizable(node, page);
  updatePageTheme(page);
  syncPageCard(page);
  if (!options.deferRefresh) {
    drawRelations(page);
    refreshUI();
  }
  return node;
}

function createActorFigure() {
  const figure = document.createElement("div");
  figure.className = "actor-figure";
  ["actor-head", "actor-body", "actor-arms", "actor-leg-left", "actor-leg-right"].forEach((className) => {
    const part = document.createElement("span");
    part.className = className;
    figure.appendChild(part);
  });
  return figure;
}

function createDocumentData(label, level, data = {}) {
  const info = getLevelInfo(level);
  return {
    code: data.code || "",
    level: info.key,
    actor: data.actor || "",
    trigger: data.trigger || "",
    summary: data.summary || `${label} corresponde al nivel ${info.label.toLowerCase()}.`,
    steps: toMultiline(data.steps || ["Iniciar el caso.", "Validar la informacion.", "Confirmar el resultado."]),
    preconditions: data.preconditions || "Datos disponibles y acceso autorizado.",
    assumptions: data.assumptions || info.summary,
    questions: data.questions || "Definir excepciones y reglas pendientes."
  };
}

function syncNodeLabel(node) {
  const page = findPage(node.pageId);
  if (!page) return;
  node.label = collapseWhitespace(node.labelEl.textContent);
  syncPageCard(page);
  if (node.id === state.activeNodeId) updateDocumentPanel();
  refreshUI();
}

function normalizeNodeLabel(node) {
  const page = findPage(node.pageId);
  if (!page) return;
  const value = collapseWhitespace(node.labelEl.textContent) || node.defaultLabel;
  node.label = value;
  node.labelEl.textContent = value;
  syncPageCard(page);
  refreshUI();
}

function normalizePageTitle(page) {
  page.title = collapseWhitespace(page.titleEl.textContent) || `Sistema ${page.index}`;
  page.titleEl.textContent = page.title;
  syncPageCard(page);
  refreshUI();
}

function syncPageCard(page) {
  page.title = collapseWhitespace(page.titleEl.textContent) || `Sistema ${page.index}`;
  page.eyebrow.textContent = `Pagina ${page.index}`;
  page.listTitle.textContent = page.title;
  page.listMeta.textContent = `${page.nodes.length} elementos - ${page.relations.length} relaciones`;
}

function handleNodeClick(nodeId) {
  const page = getCurrentPage();
  if (!page) return;
  if (!state.relationMode) {
    state.activeNodeId = nodeId;
    applyNodeStates();
    refreshUI();
    return setStatus("Elemento seleccionado. Puedes editarlo o eliminarlo.");
  }
  if (!state.selectedNodeId) {
    state.selectedNodeId = nodeId;
    applyNodeStates();
    return setStatus("Ahora selecciona el nodo destino.");
  }
  if (state.selectedNodeId === nodeId) return setStatus("Selecciona un nodo distinto como destino.", "warning");
  const before = captureProjectSnapshot();
  if (createRelation(page, state.selectedNodeId, nodeId, dom.relationType.value)) {
    commitSnapshotIfChanged(before);
    state.relationMode = false;
    state.selectedNodeId = null;
    state.activeNodeId = nodeId;
    applyNodeStates();
    refreshUI();
  }
}

function toggleRelationMode() {
  const page = getCurrentPage();
  if (!page) return setStatus("Crea una pagina antes de conectar elementos.", "warning");
  if (page.nodes.length < 2) return setStatus("Necesitas al menos dos elementos para crear una relacion.", "warning");
  state.relationMode = !state.relationMode;
  state.selectedNodeId = null;
  state.activeNodeId = null;
  applyNodeStates();
  refreshUI();
  setStatus(state.relationMode ? "Modo relacion activo. Selecciona el origen." : "Modo relacion cancelado.", state.relationMode ? "info" : "warning");
}

function createRelation(page, fromId, toId, type, options = {}) {
  const from = findNode(page, fromId);
  const to = findNode(page, toId);
  const validation = validateRelation(type, from, to);
  if (!validation.ok) { if (!options.quiet) setStatus(validation.message, "warning"); return null; }
  const duplicate = page.relations.some((relation) => relation.from === from.id && relation.to === to.id && relation.type === type);
  if (duplicate) { if (!options.quiet) setStatus("Esa relacion ya existe en esta pagina.", "warning"); return null; }
  const relation = { id: createId("relation"), from: from.id, to: to.id, type };
  page.relations.push(relation);
  syncPageCard(page);
  if (options.refresh !== false) { drawRelations(page); refreshUI(); }
  if (!options.quiet) setStatus(`Relacion ${getRelationLabel(type)} creada.`, "success");
  return relation;
}

function validateRelation(type, from, to) {
  if (!from || !to) return { ok: false, message: "No se pudieron leer los nodos seleccionados." };
  if (type === "association") return from.type !== to.type ? { ok: true } : { ok: false, message: "La asociacion debe unir actor y caso de uso." };
  if (type === "include" || type === "extend") return (from.type === "usecase" && to.type === "usecase") ? { ok: true } : { ok: false, message: "Include y Extend solo conectan casos de uso." };
  if (type === "general") return from.type === to.type ? { ok: true } : { ok: false, message: "La generalizacion solo une elementos del mismo tipo." };
  return { ok: false, message: "Tipo de relacion no soportado." };
}

function deleteActiveNode() {
  const page = getCurrentPage();
  const node = getActiveNode();
  if (!page || !node) return setStatus("Selecciona un nodo para eliminarlo.", "warning");
  requestConfirmDialog({
    title: "Eliminar nodo",
    message: `Se eliminara "${node.label}" y tambien se borraran sus relaciones asociadas.`,
    confirmLabel: "Eliminar nodo",
    onConfirm: () => runHistoryAction(() => performDeleteNode(page.id, node.id), "Nodo eliminado.")
  });
}

function performDeleteNode(pageId, nodeId) {
  const page = findPage(pageId);
  const node = page ? findNode(page, nodeId) : null;
  if (!page || !node) return;
  node.el.remove();
  page.nodes = page.nodes.filter((entry) => entry.id !== node.id);
  page.relations = page.relations.filter((relation) => relation.from !== node.id && relation.to !== node.id);
  state.activeNodeId = null;
  state.selectedNodeId = null;
  state.relationMode = false;
  updatePageTheme(page);
  syncPageCard(page);
  applyNodeStates();
  drawRelations(page);
  refreshUI();
}

function requestConfirmDialog({ title, message, confirmLabel = "Eliminar", onConfirm }) {
  state.confirmAction = typeof onConfirm === "function" ? onConfirm : null;
  dom.confirmTitle.textContent = title;
  dom.confirmMessage.textContent = `${message} Puedes deshacerlo con Ctrl+Z si lo necesitas.`;
  dom.confirmAcceptBtn.textContent = confirmLabel;
  dom.confirmModal.hidden = false;
  document.body.style.overflow = "hidden";
  dom.confirmAcceptBtn.focus();
}

function closeConfirmDialog() {
  state.confirmAction = null;
  dom.confirmModal.hidden = true;
  document.body.style.overflow = "";
}

function confirmDialogAction() {
  const action = state.confirmAction;
  closeConfirmDialog();
  if (action) action();
}

function deleteRelation(relationId) {
  const page = getCurrentPage();
  if (!page) return;
  runHistoryAction(() => {
    page.relations = page.relations.filter((relation) => relation.id !== relationId);
    syncPageCard(page);
    drawRelations(page);
    refreshUI();
  }, "Relacion eliminada.");
}

function drawRelations(page) {
  if (!page) return;
  page.svgEl.innerHTML = "";
  page.relations.forEach((relation) => {
    const from = findNode(page, relation.from);
    const to = findNode(page, relation.to);
    if (!from || !to) return;
    const points = getConnectionPoints(from.el, to.el);
    const geometry = getRelationGeometry(points, relation.type);
    const line = document.createElementNS(SVG_NS, "line");
    line.setAttribute("x1", String(geometry.lineStart.x));
    line.setAttribute("y1", String(geometry.lineStart.y));
    line.setAttribute("x2", String(geometry.lineEnd.x));
    line.setAttribute("y2", String(geometry.lineEnd.y));
    line.setAttribute("stroke", RELATION_COLOR);
    line.setAttribute("stroke-width", relation.type === "general" ? "2.4" : "2");
    line.setAttribute("stroke-linecap", "round");
    if (relation.type === "include" || relation.type === "extend") line.setAttribute("stroke-dasharray", "9 7");
    page.svgEl.appendChild(line);
    if (relation.type === "include" || relation.type === "extend") {
      page.svgEl.appendChild(createOpenArrow(geometry.arrow.tip, geometry.arrow.left, geometry.arrow.right));
    }
    if (relation.type === "general") {
      page.svgEl.appendChild(createTriangleArrow(geometry.arrow.tip, geometry.arrow.left, geometry.arrow.right));
    }
    if (relation.type === "include" || relation.type === "extend") {
      const text = document.createElementNS(SVG_NS, "text");
      text.setAttribute("x", String(geometry.label.x));
      text.setAttribute("y", String(geometry.label.y));
      text.textContent = `<<${relation.type}>>`;
      page.svgEl.appendChild(text);
    }
  });
}

function getRelationGeometry(points, type) {
  const dx = points.x2 - points.x1;
  const dy = points.y2 - points.y1;
  const length = Math.hypot(dx, dy) || 1;
  const ux = dx / length;
  const uy = dy / length;
  const px = -uy;
  const py = ux;
  const midX = (points.x1 + points.x2) / 2;
  const midY = (points.y1 + points.y2) / 2;
  if (type === "association") {
    return {
      lineStart: { x: points.x1, y: points.y1 },
      lineEnd: { x: points.x2, y: points.y2 },
      label: { x: midX, y: midY - 12 }
    };
  }
  const arrowDepth = Math.min(type === "general" ? 16 : 12, Math.max(8, length * 0.35));
  const arrowWidth = type === "general" ? 7 : 6;
  const tip = { x: points.x2, y: points.y2 };
  const base = { x: tip.x - ux * arrowDepth, y: tip.y - uy * arrowDepth };
  const left = { x: base.x + px * arrowWidth, y: base.y + py * arrowWidth };
  const right = { x: base.x - px * arrowWidth, y: base.y - py * arrowWidth };
  return {
    lineStart: { x: points.x1, y: points.y1 },
    lineEnd: { x: base.x, y: base.y },
    arrow: { tip, left, right },
    label: { x: midX + px * 12, y: midY + py * 12 }
  };
}

function createOpenArrow(tip, left, right) {
  const path = document.createElementNS(SVG_NS, "path");
  path.setAttribute("d", `M ${left.x} ${left.y} L ${tip.x} ${tip.y} L ${right.x} ${right.y}`);
  path.setAttribute("fill", "none");
  path.setAttribute("stroke", RELATION_COLOR);
  path.setAttribute("stroke-width", "1.8");
  path.setAttribute("stroke-linecap", "round");
  path.setAttribute("stroke-linejoin", "round");
  return path;
}

function createTriangleArrow(tip, left, right) {
  const triangle = document.createElementNS(SVG_NS, "polygon");
  triangle.setAttribute("points", `${tip.x},${tip.y} ${left.x},${left.y} ${right.x},${right.y}`);
  triangle.setAttribute("fill", "#fffdf8");
  triangle.setAttribute("stroke", RELATION_COLOR);
  triangle.setAttribute("stroke-width", "1.6");
  triangle.setAttribute("stroke-linejoin", "round");
  return triangle;
}

function getConnectionPoints(fromEl, toEl) {
  const a = rect(fromEl);
  const b = rect(toEl);
  const ac = { x: a.x + a.w / 2, y: a.y + a.h / 2 };
  const bc = { x: b.x + b.w / 2, y: b.y + b.h / 2 };
  const p1 = edge(a, ac, bc);
  const p2 = edge(b, bc, ac);
  return { x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y };
}

function rect(el) { return { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight }; }

function edge(r, from, to) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  if (!dx && !dy) return { x: from.x, y: from.y };
  if (!dx) return { x: from.x, y: from.y + Math.sign(dy || 1) * (r.h / 2) };
  if (!dy) return { x: from.x + Math.sign(dx || 1) * (r.w / 2), y: from.y };
  const scale = Math.abs(dx) * (r.h / 2) > Math.abs(dy) * (r.w / 2) ? (r.w / 2) / Math.abs(dx) : (r.h / 2) / Math.abs(dy);
  return { x: from.x + dx * scale, y: from.y + dy * scale };
}

function makeDraggable(node, page) {
  node.el.addEventListener("mousedown", (event) => {
    if (event.button !== 0 || event.target.isContentEditable || event.target.closest(".node-resizer") || state.relationMode) return;
    event.preventDefault();
    state.activeNodeId = node.id;
    applyNodeStates();
    refreshUI();
    const before = captureProjectSnapshot();
    const nodeRect = node.el.getBoundingClientRect();
    const pageRect = page.pageEl.getBoundingClientRect();
    const ox = event.clientX - nodeRect.left;
    const oy = event.clientY - nodeRect.top;
    const onMove = (moveEvent) => {
      const bounds = getNodeDragBounds(page, node, node.el.offsetWidth, node.el.offsetHeight);
      setNodePosition(
        node,
        clamp(moveEvent.clientX - pageRect.left - ox, bounds.minX, Math.max(bounds.minX, bounds.maxX)),
        clamp(moveEvent.clientY - pageRect.top - oy, bounds.minY, Math.max(bounds.minY, bounds.maxY))
      );
      drawRelations(page);
    };
    const onUp = () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup", onUp);
      commitSnapshotIfChanged(before);
    };
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);
  });
}

function makeResizable(node, page) {
  node.resizeHandle.addEventListener("mousedown", (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();
    state.activeNodeId = node.id;
    applyNodeStates();
    refreshUI();
    const before = captureProjectSnapshot();
    const limits = getNodeSizeLimits(node);
    const pageLimits = getNodePageSizeLimits(page, node);
    const startX = event.clientX;
    const startY = event.clientY;
    const startWidth = node.el.offsetWidth;
    const startHeight = node.el.offsetHeight;
    const onMove = (moveEvent) => {
      const width = clamp(startWidth + (moveEvent.clientX - startX), limits.minWidth, Math.min(limits.maxWidth, pageLimits.maxWidth));
      const height = clamp(startHeight + (moveEvent.clientY - startY), limits.minHeight, Math.min(limits.maxHeight, pageLimits.maxHeight));
      setNodeSize(node, width, height);
      const bounds = getNodeDragBounds(page, node, node.el.offsetWidth, node.el.offsetHeight);
      setNodePosition(node, clamp(node.x, bounds.minX, Math.max(bounds.minX, bounds.maxX)), clamp(node.y, bounds.minY, Math.max(bounds.minY, bounds.maxY)));
      drawRelations(page);
    };
    const onUp = () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup", onUp);
      commitSnapshotIfChanged(before);
    };
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);
  });
}

function initializeNodeSize(node) {
  const limits = getNodeSizeLimits(node);
  setNodeSize(node, node.el.offsetWidth || limits.minWidth, node.el.offsetHeight || limits.minHeight);
}

function getNodeSizeLimits(node) {
  if (node.type === "actor") return { minWidth: 106, maxWidth: 220, minHeight: 122, maxHeight: 280 };
  return { minWidth: 128, maxWidth: 360, minHeight: 72, maxHeight: 220 };
}

function setNodeSize(node, width, height) {
  node.w = Math.round(width);
  node.h = Math.round(height);
  node.el.style.width = `${node.w}px`;
  node.el.style.height = `${node.h}px`;
  updateNodeDensityClass(node);
}

function updateNodeDensityClass(node) {
  const compact = node.type === "actor"
    ? node.w <= 118 || node.h <= 134
    : node.w <= 170 || node.h <= 90;
  const tight = node.type === "actor"
    ? node.w <= 110 || node.h <= 126
    : node.w <= 146 || node.h <= 78;
  node.el.classList.toggle("is-compact", compact);
  node.el.classList.toggle("is-tight", tight);
}

function setNodePosition(node, x, y) {
  node.x = Math.round(x);
  node.y = Math.round(y);
  node.el.style.left = `${node.x}px`;
  node.el.style.top = `${node.y}px`;
}

function getNodeDragBounds(page, node, width, height) {
  if (node.type === "usecase") {
    const box = getLayoutBox(page);
    return {
      minX: box.innerLeft,
      maxX: box.innerRight - width,
      minY: box.innerTop,
      maxY: box.innerBottom - height
    };
  }
  return {
    minX: 24,
    maxX: page.pageEl.clientWidth - width - 24,
    minY: 24,
    maxY: page.pageEl.clientHeight - height - 24
  };
}

function getNodePageSizeLimits(page, node) {
  if (node.type === "usecase") {
    const box = getLayoutBox(page);
    return { maxWidth: box.innerWidth, maxHeight: box.innerHeight };
  }
  return {
    maxWidth: page.pageEl.clientWidth - 48,
    maxHeight: page.pageEl.clientHeight - 48
  };
}

function autoLayoutCurrentPage() {
  const page = getCurrentPage();
  if (!page) return setStatus("No hay una pagina activa para ordenar.", "warning");
  if (!page.nodes.length) return setStatus("Agrega elementos antes de ordenar.", "warning");
  runHistoryAction(() => autoLayout(page), "El diagrama se ordeno automaticamente.");
}

function autoLayout(page) {
  const actors = page.nodes.filter((node) => node.type === "actor");
  const usecases = page.nodes.filter((node) => node.type === "usecase");
  const pageWidth = page.pageEl.clientWidth || 1340;
  const layoutBox = getLayoutBox(page);
  const columns = buildUseCaseColumns(page, usecases);
  const usecaseLayout = calculateUseCaseLayout(columns, layoutBox);
  columns.forEach((column, columnIndex) => {
    column.forEach((node) => setNodeSize(node, usecaseLayout.width, usecaseLayout.height));
    const totalHeight = column.length * usecaseLayout.height + Math.max(0, column.length - 1) * usecaseLayout.gapY;
    const startY = layoutBox.innerTop + Math.max(0, (layoutBox.innerHeight - totalHeight) / 2);
    column.forEach((node, rowIndex) => {
      const x = usecaseLayout.startX + columnIndex * (usecaseLayout.width + usecaseLayout.gapX);
      const y = startY + rowIndex * (usecaseLayout.height + usecaseLayout.gapY);
      setNodePosition(node, x, y);
    });
  });
  sizeActorsForLayout(actors, layoutBox);
  positionActorsForLayout(page, actors, pageWidth, layoutBox);
  drawRelations(page);
}

async function exportDiagramPDF() {
  if (!state.pages.length) return setStatus("No hay paginas para exportar.", "warning");
  if (!window.jspdf || !window.html2canvas) return setStatus("No se pudieron cargar las librerias de exportacion.", "warning");
  const original = state.currentPageId;
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF({ orientation: "landscape", unit: "pt", format: "a4" });
  setStatus("Generando PDF del diagrama...", "success");
  try {
    for (let i = 0; i < state.pages.length; i += 1) {
      const page = state.pages[i];
      setCurrentPage(page.id, { quiet: true });
      await nextPaint();
      drawRelations(page);
      const canvas = await html2canvas(page.pageEl, { backgroundColor: "#fffdf8", scale: 2, useCORS: true });
      const pw = pdf.internal.pageSize.getWidth();
      const ph = pdf.internal.pageSize.getHeight();
      const margin = 24;
      const scale = Math.min((pw - margin * 2) / canvas.width, (ph - margin * 2) / canvas.height);
      const iw = canvas.width * scale;
      const ih = canvas.height * scale;
      if (i) pdf.addPage();
      pdf.addImage(canvas.toDataURL("image/png"), "PNG", (pw - iw) / 2, (ph - ih) / 2, iw, ih, undefined, "FAST");
    }
    pdf.save("casos-de-uso-diagrama.pdf");
    setStatus("PDF del diagrama exportado.", "success");
  } catch (error) {
    console.error(error);
    setStatus("No se pudo exportar el diagrama.", "warning");
  } finally {
    if (original) setCurrentPage(original, { quiet: true });
  }
}

function loadExamplePreset() {
  runHistoryAction(() => {
    const keys = dom.examplePreset.value === "all" ? Object.keys(EXAMPLES) : [dom.examplePreset.value];
    const created = [];
    keys.forEach((key) => {
      const example = EXAMPLES[key];
      if (!example) return;
      const page = addPage({ title: example.title, quiet: true, level: key });
      const actors = new Map();
      const cases = new Map();
      example.actors.forEach((name, index) => actors.set(name, createNode(page, "actor", 58, 132 + index * 118, name, { quiet: true, deferRefresh: true })));
      example.cases.forEach(([label, actorNames, summary], index) => {
        const col = index % 2;
        const row = Math.floor(index / 2);
        const node = createNode(page, "usecase", 324 + col * 290, 154 + row * 148, label, {
          level: key,
          quiet: true,
          deferRefresh: true,
          doc: buildExampleDocument(key, label, actorNames, summary)
        });
        cases.set(label, node);
        actorNames.forEach((actorName) => {
          const actor = actors.get(actorName);
          if (actor) createRelation(page, actor.id, node.id, "association", { quiet: true, refresh: false });
        });
      });
      example.relations.forEach(([from, to, type]) => {
        const fromNode = cases.get(from) || actors.get(from);
        const toNode = cases.get(to) || actors.get(to);
        if (fromNode && toNode) createRelation(page, fromNode.id, toNode.id, type, { quiet: true, refresh: false });
      });
      autoLayout(page);
      updatePageTheme(page);
      drawRelations(page);
      syncPageCard(page);
      created.push(page);
    });
    if (created.length) setCurrentPage(created[created.length - 1].id, { quiet: true });
  }, "Plantillas cargadas.");
}

function updateWorkspace() {
  const page = getCurrentPage();
  dom.emptyState.hidden = Boolean(page);
  dom.workspaceTitle.textContent = page ? page.title : "Diagrama sin titulo";
  dom.elementCounter.textContent = page ? String(page.nodes.length) : "0";
  dom.relationCounter.textContent = page ? String(page.relations.length) : "0";
}

function renderRelationList() {
  const page = getCurrentPage();
  dom.relationCountTag.textContent = page ? String(page.relations.length) : "0";
  dom.relationList.innerHTML = "";
  if (!page || !page.relations.length) {
    const empty = document.createElement("div");
    empty.className = "relation-empty";
    empty.textContent = "No hay relaciones en esta pagina.";
    dom.relationList.appendChild(empty);
    return;
  }
  page.relations.forEach((relation) => {
    const from = findNode(page, relation.from);
    const to = findNode(page, relation.to);
    if (!from || !to) return;
    const card = document.createElement("div");
    card.className = "relation-card";
    const group = document.createElement("div");
    const strong = document.createElement("strong");
    strong.textContent = `${from.label} -> ${to.label}`;
    const span = document.createElement("span");
    span.textContent = getRelationLabel(relation.type);
    group.append(strong, span);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tool-button danger-action";
    button.textContent = "Eliminar";
    button.addEventListener("click", () => deleteRelation(relation.id));
    card.append(group, button);
    dom.relationList.appendChild(card);
  });
}
function updateSelectionPanel() {
  const page = getCurrentPage();
  const node = getActiveNode();
  dom.deletePageBtn.disabled = !page;
  dom.deleteNodeBtn.disabled = !node;
  if (node) {
    dom.selectionChip.textContent = node.type === "actor" ? "Actor" : "Caso";
    dom.selectionSummary.textContent = node.type === "actor"
      ? `Seleccionado: ${node.label}. Puedes eliminar el actor y sus asociaciones.`
      : `Seleccionado: ${node.label}. Puedes editar su ficha o eliminarlo con sus relaciones.`;
  } else if (page) {
    dom.selectionChip.textContent = "Pagina";
    dom.selectionSummary.textContent = `Pagina activa: ${page.title}. Puedes eliminarla si ya no la necesitas.`;
  } else {
    dom.selectionChip.textContent = "Sin seleccion";
    dom.selectionSummary.textContent = "Crea una pagina o selecciona un nodo para comenzar.";
  }
}

function updateDocumentPanel() {
  const node = getSelectedUseCase();
  if (!node) {
    dom.documentFields.disabled = true;
    dom.documentLevelTag.textContent = "Sin caso";
    dom.documentHint.textContent = "Selecciona un caso de uso para editar su ficha y generar el PDF de referencia.";
    clearDocumentForm();
    return;
  }
  dom.documentFields.disabled = false;
  dom.documentLevelTag.textContent = getLevelInfo(node.level).label;
  dom.documentHint.textContent = `Editando la ficha de "${node.label}".`;
  dom.docCode.value = node.doc.code || "";
  dom.docLevel.value = node.level;
  dom.docActor.value = node.doc.actor || "";
  dom.docTrigger.value = node.doc.trigger || "";
  dom.docSummary.value = node.doc.summary || "";
  dom.docSteps.value = node.doc.steps || "";
  dom.docPreconditions.value = node.doc.preconditions || "";
  dom.docAssumptions.value = node.doc.assumptions || "";
  dom.docQuestions.value = node.doc.questions || "";
}

function clearDocumentForm() {
  dom.docCode.value = "";
  dom.docLevel.value = "blue";
  dom.docActor.value = "";
  dom.docTrigger.value = "";
  dom.docSummary.value = "";
  dom.docSteps.value = "";
  dom.docPreconditions.value = "";
  dom.docAssumptions.value = "";
  dom.docQuestions.value = "";
}

function persistDocumentForm() {
  const node = getSelectedUseCase();
  if (!node) return;
  node.doc.code = collapseWhitespace(dom.docCode.value);
  applyUseCaseLevel(node, dom.docLevel.value);
  node.doc.actor = collapseWhitespace(dom.docActor.value);
  node.doc.trigger = collapseWhitespace(dom.docTrigger.value);
  node.doc.summary = collapseWhitespace(dom.docSummary.value);
  node.doc.steps = normalizeMultiline(dom.docSteps.value);
  node.doc.preconditions = normalizeMultiline(dom.docPreconditions.value);
  node.doc.assumptions = normalizeMultiline(dom.docAssumptions.value);
  node.doc.questions = normalizeMultiline(dom.docQuestions.value);
  dom.documentLevelTag.textContent = getLevelInfo(node.level).label;
}

function generateReferenceDocumentPDF() {
  const page = getCurrentPage();
  const node = getSelectedUseCase();
  if (!page || !node) return setStatus("Selecciona un caso de uso para generar su documento.", "warning");
  if (!window.jspdf) return setStatus("La libreria jsPDF no esta disponible.", "warning");
  persistDocumentForm();
  const info = getLevelInfo(node.level);
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF({ orientation: "portrait", unit: "pt", format: "a4" });
  const docMeta = {
    title: "Ficha de Caso de Uso",
    system: page.title,
    useCase: node.label,
    code: node.doc.code || "Pendiente",
    level: `${info.label} (${info.metaphor})`,
    actor: node.doc.actor || "No definido",
    trigger: node.doc.trigger || "No definido",
    date: formatDocumentDate(new Date())
  };
  let y = drawExecutiveHeader(pdf, docMeta);
  y = drawExecutiveMetaTable(pdf, [
    ["Correlativo", docMeta.code],
    ["Sistema", docMeta.system],
    ["Caso de uso", docMeta.useCase],
    ["Nivel", docMeta.level],
    ["Actor principal", docMeta.actor],
    ["Iniciador", docMeta.trigger]
  ], y);
  y = drawExecutiveBlock(pdf, "Resumen ejecutivo", node.doc.summary || "Sin resumen registrado.", y);
  const steps = parseMultiline(node.doc.steps);
  y = drawExecutiveNumberedBlock(pdf, "Flujo principal", steps.length ? steps : ["Sin pasos documentados."], y);
  y = drawExecutiveBlock(pdf, "Precondiciones", node.doc.preconditions || "No definidas.", y);
  y = drawExecutiveBlock(pdf, "Suposiciones", node.doc.assumptions || "No definidas.", y);
  y = drawExecutiveBlock(pdf, "Observaciones y preguntas abiertas", node.doc.questions || "No registradas.", y);
  finalizeExecutiveDocument(pdf, docMeta, info);
  pdf.save(`${slugify(node.doc.code || page.title)}-${slugify(node.label)}.pdf`);
  setStatus("Documento PDF generado.", "success");
}

function drawExecutiveHeader(pdf, meta) {
  const pw = pdf.internal.pageSize.getWidth();
  pdf.setFillColor(248, 250, 252);
  pdf.rect(0, 0, pw, 92, "F");
  pdf.setDrawColor(31, 52, 74);
  pdf.setLineWidth(1.2);
  pdf.line(48, 78, pw - 48, 78);
  pdf.setTextColor(24, 39, 56);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(20);
  pdf.text(meta.title, 48, 42);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(10);
  pdf.text("Documento ejecutivo de especificacion funcional", 48, 60);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(10);
  pdf.text(`Correlativo: ${meta.code}`, pw - 48, 38, { align: "right" });
  pdf.setFont("helvetica", "normal");
  pdf.text(`Fecha: ${meta.date}`, pw - 48, 56, { align: "right" });
  return 108;
}

function drawExecutiveMetaTable(pdf, entries, y) {
  const pageWidth = pdf.internal.pageSize.getWidth();
  const margin = 48;
  const tableWidth = pageWidth - margin * 2;
  const columnWidth = tableWidth / 2;
  const rowHeight = 52;
  const rows = Math.ceil(entries.length / 2);
  y = ensureExecutiveSpace(pdf, y, rows * rowHeight + 12);
  pdf.setDrawColor(189, 198, 208);
  pdf.setFillColor(255, 255, 255);
  pdf.rect(margin, y, tableWidth, rows * rowHeight, "FD");
  for (let row = 0; row < rows; row += 1) {
    const top = y + row * rowHeight;
    if (row) pdf.line(margin, top, margin + tableWidth, top);
    pdf.line(margin + columnWidth, top, margin + columnWidth, top + rowHeight);
    drawExecutiveMetaCell(pdf, entries[row * 2], margin, top, columnWidth, rowHeight);
    drawExecutiveMetaCell(pdf, entries[row * 2 + 1], margin + columnWidth, top, columnWidth, rowHeight);
  }
  return y + rows * rowHeight + 18;
}

function drawExecutiveMetaCell(pdf, entry, x, y, width, height) {
  if (!entry) return;
  const [label, value] = entry;
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(9);
  pdf.setTextColor(84, 99, 117);
  pdf.text(label.toUpperCase(), x + 12, y + 14);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(11);
  pdf.setTextColor(24, 39, 56);
  const lines = pdf.splitTextToSize(value || "-", width - 24);
  pdf.text(lines, x + 12, y + 30);
}

function drawExecutiveBlock(pdf, title, text, y) {
  const margin = 48;
  const width = pdf.internal.pageSize.getWidth() - margin * 2;
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(11);
  const lines = pdf.splitTextToSize(text || "-", width - 28);
  const height = 34 + lines.length * 15 + 14;
  y = ensureExecutiveSpace(pdf, y, height);
  drawExecutiveSectionBox(pdf, title, y, width, height);
  pdf.setTextColor(24, 39, 56);
  pdf.text(lines, margin + 14, y + 50);
  return y + height + 16;
}

function drawExecutiveNumberedBlock(pdf, title, items, y) {
  const margin = 48;
  const width = pdf.internal.pageSize.getWidth() - margin * 2;
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(11);
  const lines = [];
  items.forEach((item, index) => {
    lines.push(...pdf.splitTextToSize(`${index + 1}. ${item}`, width - 28));
    lines.push("");
  });
  if (lines[lines.length - 1] === "") lines.pop();
  const height = 34 + lines.length * 15 + 14;
  y = ensureExecutiveSpace(pdf, y, height);
  drawExecutiveSectionBox(pdf, title, y, width, height);
  let textY = y + 50;
  pdf.setTextColor(24, 39, 56);
  lines.forEach((line) => {
    if (!line) {
      textY += 6;
      return;
    }
    pdf.text(line, margin + 14, textY);
    textY += 15;
  });
  return y + height + 16;
}

function drawExecutiveSectionBox(pdf, title, y, width, height) {
  const margin = 48;
  pdf.setFillColor(255, 255, 255);
  pdf.setDrawColor(202, 210, 219);
  pdf.roundedRect(margin, y, width, height, 8, 8, "FD");
  pdf.setFillColor(241, 245, 249);
  pdf.roundedRect(margin, y, width, 28, 8, 8, "F");
  pdf.setDrawColor(31, 52, 74);
  pdf.setLineWidth(0.8);
  pdf.line(margin, y + 28, margin + width, y + 28);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(11);
  pdf.setTextColor(31, 52, 74);
  pdf.text(title, margin + 14, y + 18);
}

function ensureExecutiveSpace(pdf, y, neededHeight) {
  const pageHeight = pdf.internal.pageSize.getHeight();
  const top = 58;
  const bottom = 52;
  if (y + neededHeight <= pageHeight - bottom) return y;
  pdf.addPage();
  return top;
}

function finalizeExecutiveDocument(pdf, meta, info) {
  const pages = pdf.getNumberOfPages();
  for (let index = 1; index <= pages; index += 1) {
    pdf.setPage(index);
    const pw = pdf.internal.pageSize.getWidth();
    const ph = pdf.internal.pageSize.getHeight();
    pdf.setDrawColor(210, 216, 224);
    pdf.setLineWidth(0.8);
    pdf.line(48, ph - 34, pw - 48, ph - 34);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(9);
    pdf.setTextColor(98, 112, 128);
    pdf.text(`${meta.useCase} | ${info.label}`, 48, ph - 18);
    pdf.text(`Pagina ${index} de ${pages}`, pw - 48, ph - 18, { align: "right" });
  }
}

function applyUseCaseLevel(node, level) {
  const info = getLevelInfo(level);
  node.level = info.key;
  node.el.dataset.level = info.key;
  if (node.doc) node.doc.level = info.key;
  updatePageTheme(findPage(node.pageId));
}

function refreshUI() {
  updateWorkspace();
  renderRelationList();
  updateSelectionPanel();
  updateDocumentPanel();
}

function applyNodeStates() {
  state.pages.forEach((page) => page.nodes.forEach((node) => {
    node.el.classList.toggle("is-active", node.id === state.activeNodeId);
    node.el.classList.toggle("is-selected", state.relationMode && node.id === state.selectedNodeId);
  }));
  dom.activateRelationBtn.classList.toggle("is-active", state.relationMode);
}

function getSuggestedPosition(page, type) {
  if (type === "actor") {
    const count = page.nodes.filter((node) => node.type === "actor").length;
    return { x: 58, y: 132 + count * 118 };
  }
  const count = page.nodes.filter((node) => node.type === "usecase").length;
  return { x: 324 + (count % 2) * 290, y: 154 + Math.floor(count / 2) * 148 };
}

function getCurrentPage() { return findPage(state.currentPageId); }
function findPage(id) { return state.pages.find((page) => page.id === id) || null; }
function findNode(page, id) { return page.nodes.find((node) => node.id === id) || null; }
function getActiveNode() { const page = getCurrentPage(); return page && state.activeNodeId ? findNode(page, state.activeNodeId) : null; }
function getSelectedUseCase() { const node = getActiveNode(); return node && node.type === "usecase" ? node : null; }
function getLevelInfo(level) { return LEVELS[level] || LEVELS.blue; }
function getRelationLabel(type) { return ({ association: "Asociacion", include: "Include", extend: "Extend", general: "Generalizacion" }[type] || type); }
function setStatus(message, tone = "info") { dom.statusBar.textContent = message; dom.statusBar.classList.remove("is-success", "is-warning"); if (tone === "success") dom.statusBar.classList.add("is-success"); if (tone === "warning") dom.statusBar.classList.add("is-warning"); }
function nextPaint() { return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))); }
function clamp(value, min, max) { return Math.min(Math.max(value, min), max); }
function stopInteraction(event) { event.stopPropagation(); }
function createId(prefix) { return window.crypto && window.crypto.randomUUID ? `${prefix}_${window.crypto.randomUUID()}` : `${prefix}_${Date.now()}_${Math.floor(Math.random() * 100000)}`; }
function collapseWhitespace(value) { return (value || "").replace(/\s+/g, " ").trim(); }
function parseMultiline(value) { return (value || "").split(/\r?\n/).map((line) => collapseWhitespace(line)).filter(Boolean); }
function normalizeMultiline(value) { return parseMultiline(value).join("\n"); }
function toMultiline(value) { return Array.isArray(value) ? value.join("\n") : String(value || ""); }
function cloneData(value) {
  if (typeof structuredClone === "function") return structuredClone(value);
  return JSON.parse(JSON.stringify(value));
}
function formatDocumentDate(value) {
  try {
    return new Intl.DateTimeFormat("es-GT", { day: "2-digit", month: "long", year: "numeric" }).format(value);
  } catch {
    return value.toLocaleDateString();
  }
}
function slugify(value) { return (value || "caso-de-uso").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""); }

function applyPageTheme(page, level) {
  if (!page) return;
  const info = getLevelInfo(level);
  page.themeLevel = info.key;
  page.pageEl.dataset.level = info.key;
}

function updatePageTheme(page) {
  if (!page) return;
  applyPageTheme(page, page.themeLevel || "blue");
}

function sortUseCasesForLayout(page) {
  const actors = page.nodes.filter((node) => node.type === "actor");
  const actorOrder = new Map(actors.map((actor, index) => [actor.id, index]));
  return [...page.nodes.filter((node) => node.type === "usecase")].sort((left, right) => {
    const leftScore = averageActorIndex(page, left, actorOrder);
    const rightScore = averageActorIndex(page, right, actorOrder);
    if (leftScore !== rightScore) return leftScore - rightScore;
    const leftDegree = relationDegree(page, left.id);
    const rightDegree = relationDegree(page, right.id);
    if (leftDegree !== rightDegree) return rightDegree - leftDegree;
    return left.label.localeCompare(right.label, "es");
  });
}

function averageActorIndex(page, usecase, actorOrder) {
  const indices = page.relations
    .filter((relation) => relation.type === "association" && (relation.from === usecase.id || relation.to === usecase.id))
    .map((relation) => relation.from === usecase.id ? relation.to : relation.from)
    .map((actorId) => actorOrder.get(actorId))
    .filter((value) => value !== undefined);
  if (!indices.length) return Number.MAX_SAFE_INTEGER;
  return indices.reduce((sum, value) => sum + value, 0) / indices.length;
}

function relationDegree(page, nodeId) {
  return page.relations.filter((relation) => relation.from === nodeId || relation.to === nodeId).length;
}

function buildUseCaseColumns(page, usecases) {
  if (!usecases.length) return [];
  const usecaseRelations = page.relations.filter((relation) => relation.type !== "association");
  if (!usecaseRelations.length) {
    return distributeUseCasesEvenly(sortUseCasesForLayout(page), suggestedUseCaseColumnCount(usecases.length));
  }
  const actors = page.nodes.filter((node) => node.type === "actor");
  const actorOrder = new Map(actors.map((actor, index) => [actor.id, index]));
  const nodeMap = new Map(usecases.map((node) => [node.id, node]));
  const adjacency = new Map(usecases.map((node) => [node.id, []]));
  const indegree = new Map(usecases.map((node) => [node.id, 0]));
  usecaseRelations.forEach((relation) => {
      if (!nodeMap.has(relation.from) || !nodeMap.has(relation.to) || relation.from === relation.to) return;
      adjacency.get(relation.from).push(relation.to);
      indegree.set(relation.to, indegree.get(relation.to) + 1);
    });
  const remaining = new Set(nodeMap.keys());
  const columns = [];
  while (remaining.size) {
    let layer = [...remaining]
      .filter((nodeId) => indegree.get(nodeId) === 0)
      .map((nodeId) => nodeMap.get(nodeId));
    if (!layer.length) layer = [chooseUseCaseCycleBreaker(page, remaining, nodeMap, actorOrder)];
    layer.sort((left, right) => compareUseCasesForLayout(page, left, right, actorOrder));
    columns.push(layer);
    layer.forEach((node) => {
      remaining.delete(node.id);
      adjacency.get(node.id).forEach((targetId) => indegree.set(targetId, indegree.get(targetId) - 1));
    });
  }
  const maxColumns = suggestedUseCaseColumnCount(usecases.length);
  const compressed = compressUseCaseColumns(columns, maxColumns, page, actorOrder);
  const tallestColumn = Math.max(...compressed.map((column) => column.length));
  if (tallestColumn > 4 && compressed.length < maxColumns) {
    return distributeUseCasesEvenly(sortUseCasesForLayout(page), suggestedUseCaseColumnCount(usecases.length));
  }
  return compressed;
}

function chooseUseCaseCycleBreaker(page, remaining, nodeMap, actorOrder) {
  return [...remaining]
    .map((nodeId) => nodeMap.get(nodeId))
    .sort((left, right) => compareUseCasesForLayout(page, left, right, actorOrder))[0];
}

function compareUseCasesForLayout(page, left, right, actorOrder) {
  const leftScore = averageActorIndex(page, left, actorOrder);
  const rightScore = averageActorIndex(page, right, actorOrder);
  if (leftScore !== rightScore) return leftScore - rightScore;
  const leftDegree = relationDegree(page, left.id);
  const rightDegree = relationDegree(page, right.id);
  if (leftDegree !== rightDegree) return rightDegree - leftDegree;
  return left.label.localeCompare(right.label, "es");
}

function compressUseCaseColumns(columns, maxColumns, page, actorOrder) {
  if (columns.length <= maxColumns) return columns;
  const merged = Array.from({ length: maxColumns }, () => []);
  columns.forEach((column, index) => {
    const target = Math.round((index * (maxColumns - 1)) / Math.max(1, columns.length - 1));
    merged[target].push(...column);
  });
  return merged
    .map((column) => column.sort((left, right) => compareUseCasesForLayout(page, left, right, actorOrder)))
    .filter((column) => column.length);
}

function suggestedUseCaseColumnCount(count) {
  if (count <= 3) return 1;
  if (count <= 6) return 2;
  if (count <= 9) return 3;
  if (count <= 14) return 4;
  return 5;
}

function distributeUseCasesEvenly(usecases, columnCount) {
  const columns = Array.from({ length: Math.max(1, columnCount) }, () => []);
  const rows = Math.ceil(usecases.length / columns.length);
  usecases.forEach((node, index) => {
    const columnIndex = Math.floor(index / rows);
    columns[Math.min(columnIndex, columns.length - 1)].push(node);
  });
  return columns.filter((column) => column.length);
}

function getLayoutBox(page) {
  const left = page.boundary.offsetLeft;
  const top = page.boundary.offsetTop;
  const width = page.boundary.offsetWidth;
  const height = page.boundary.offsetHeight;
  return {
    left,
    top,
    right: left + width,
    bottom: top + height,
    width,
    height,
    innerLeft: left + 18,
    innerTop: top + 60,
    innerRight: left + width - 18,
    innerBottom: top + height - 18,
    innerWidth: Math.max(320, width - 36),
    innerHeight: Math.max(280, height - 78)
  };
}

function calculateUseCaseLayout(columns, layoutBox) {
  const flatNodes = columns.flat();
  const total = Math.max(1, flatNodes.length);
  const columnCount = Math.max(1, columns.length);
  const maxRows = Math.max(1, ...columns.map((column) => column.length));
  const longestLabel = Math.max(16, ...flatNodes.map((node) => node.label.length));
  const density = Math.max(0, total - 4);
  const preferredWidth = clamp(170 + Math.min(34, longestLabel * 1.05) - density * 7, 128, 214);
  const preferredHeight = clamp(90 + Math.min(12, Math.floor(longestLabel / 18) * 6) - density * 2, 72, 112);
  const maxWidth = Math.floor((layoutBox.innerWidth - Math.max(0, columnCount - 1) * 18) / columnCount);
  const maxHeight = Math.floor((layoutBox.innerHeight - Math.max(0, maxRows - 1) * 12) / maxRows);
  const width = clamp(Math.min(preferredWidth, maxWidth), 128, 214);
  const height = clamp(Math.min(preferredHeight, maxHeight), 72, 112);
  const gapX = columnCount === 1 ? 0 : clamp((layoutBox.innerWidth - columnCount * width) / (columnCount - 1), 12, 26);
  const gapY = maxRows === 1 ? 0 : clamp((layoutBox.innerHeight - maxRows * height) / (maxRows - 1), 10, 18);
  const totalWidth = columnCount * width + (columnCount - 1) * gapX;
  return {
    width,
    height,
    gapX,
    gapY,
    startX: layoutBox.innerLeft + Math.max(0, (layoutBox.innerWidth - totalWidth) / 2),
    startY: layoutBox.innerTop
  };
}

function sizeActorsForLayout(actors, layoutBox) {
  if (!actors.length) return;
  const lanes = actors.length === 1 ? 1 : 2;
  const maxPerLane = Math.ceil(actors.length / lanes);
  const preferredGap = maxPerLane === 1 ? 0 : 14;
  const rawHeight = (layoutBox.innerHeight - preferredGap * (maxPerLane - 1)) / maxPerLane;
  const height = clamp(rawHeight, 122, 154);
  const width = clamp(height * 0.78, 106, 140);
  actors.forEach((actor) => setNodeSize(actor, width, height));
}

function positionActorsForLayout(page, actors, pageWidth, layoutBox) {
  if (!actors.length) return;
  const leftX = clamp(layoutBox.left - actors[0].el.offsetWidth - 28, 28, pageWidth - actors[0].el.offsetWidth - 28);
  const rightX = clamp(layoutBox.right + 28, 28, pageWidth - actors[0].el.offsetWidth - 28);
  const sides = { left: [], right: [] };
  actors.forEach((actor) => {
    const side = actorPreferredSide(page, actor, layoutBox, sides);
    sides[side].push({ actor, target: actorTargetY(page, actor) });
  });
  layoutActorSide(sides.left, leftX, layoutBox);
  layoutActorSide(sides.right, rightX, layoutBox);
}

function actorTargetY(page, actor) {
  const relatedUsecases = page.relations
    .filter((relation) => relation.type === "association" && (relation.from === actor.id || relation.to === actor.id))
    .map((relation) => relation.from === actor.id ? relation.to : relation.from)
    .map((nodeId) => findNode(page, nodeId))
    .filter((node) => node && node.type === "usecase");
  if (!relatedUsecases.length) return actor.y + actor.el.offsetHeight / 2 || 180;
  return relatedUsecases.reduce((sum, node) => sum + node.y + node.el.offsetHeight / 2, 0) / relatedUsecases.length;
}

function actorPreferredSide(page, actor, layoutBox, grouped) {
  const relatedUsecases = page.relations
    .filter((relation) => relation.type === "association" && (relation.from === actor.id || relation.to === actor.id))
    .map((relation) => relation.from === actor.id ? relation.to : relation.from)
    .map((nodeId) => findNode(page, nodeId))
    .filter((node) => node && node.type === "usecase");
  if (!relatedUsecases.length) return grouped.left.length <= grouped.right.length ? "left" : "right";
  const center = layoutBox.left + layoutBox.width / 2;
  const averageX = relatedUsecases.reduce((sum, node) => sum + node.x + node.el.offsetWidth / 2, 0) / relatedUsecases.length;
  return averageX <= center ? "left" : "right";
}

function layoutActorSide(entries, x, layoutBox) {
  if (!entries.length) return;
  entries.sort((left, right) => left.target - right.target || left.actor.label.localeCompare(right.actor.label, "es"));
  const actorHeight = entries[0].actor.el.offsetHeight;
  const gap = entries.length === 1
    ? 0
    : clamp((layoutBox.innerHeight - entries.length * actorHeight) / Math.max(1, entries.length - 1), 10, 20);
  let cursor = layoutBox.innerTop;
  entries.forEach((entry) => {
    const desired = clamp(entry.target - entry.actor.el.offsetHeight / 2, layoutBox.innerTop, layoutBox.innerBottom - entry.actor.el.offsetHeight);
    const y = clamp(Math.max(desired, cursor), layoutBox.innerTop, layoutBox.innerBottom - entry.actor.el.offsetHeight);
    setNodePosition(entry.actor, x, y);
    cursor = y + entry.actor.el.offsetHeight + gap;
  });
}

function buildExampleDocument(level, label, actorNames, summary) {
  const templates = {
    white: {
      steps: [
        "Revisar indicadores institucionales del ciclo.",
        "Alinear metas de operacion, oferta y finanzas.",
        "Definir decisiones marco para el periodo."
      ],
      preconditions: "Lineamientos institucionales y proyecciones disponibles.",
      questions: "Confirmar indicadores de exito y responsables por area."
    },
    kite: {
      steps: [
        "Preparar la gestion general del periodo.",
        "Coordinar areas responsables del proceso.",
        "Confirmar que el servicio quede listo para operar."
      ],
      preconditions: "Calendario academico y recursos del departamento aprobados.",
      questions: "Precisar excepciones del flujo por carrera o jornada."
    },
    blue: {
      steps: [
        "El usuario inicia la accion desde el portal.",
        "El sistema valida los datos principales.",
        "El usuario confirma y obtiene el resultado esperado."
      ],
      preconditions: "Usuario autenticado y con acceso al portal.",
      questions: "Definir mensajes de error y tiempos de respuesta esperados."
    },
    indigo: {
      steps: [
        "Ejecutar la validacion funcional requerida.",
        "Consultar reglas de negocio asociadas.",
        "Entregar el resultado funcional a la operacion principal."
      ],
      preconditions: "Datos academicos consistentes y servicios internos disponibles.",
      questions: "Determinar reglas de prioridad cuando varias validaciones fallen."
    },
    black: {
      steps: [
        "Recibir la solicitud tecnica con datos y contexto.",
        "Aplicar validaciones internas y control transaccional.",
        "Persistir cambios y registrar eventos tecnicos."
      ],
      preconditions: "Infraestructura, credenciales y transaccion tecnica habilitadas.",
      questions: "Definir reintentos, observabilidad y manejo de concurrencia."
    }
  };
  const template = templates[level] || templates.blue;
  return {
    actor: actorNames.join(", "),
    summary,
    steps: template.steps,
    preconditions: template.preconditions,
    assumptions: LEVELS[level].summary,
    questions: template.questions,
    trigger: `${label} solicitado por ${actorNames[0] || "el actor principal"}.`
  };
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initializeApp);
else initializeApp();
