const form = document.querySelector('#lead-form');
const nameInput = document.querySelector('#nombre');
const emailInput = document.querySelector('#email');
const estadoInput = document.querySelector('#estado');
const instrumentoInput = document.querySelector('#instrumento');
const nivelInput = document.querySelector('#nivel');
const ageInput = form.elements.edad;
const ageUnitInput = form.elements.edadUnidad;
const assigneeInput = document.querySelector('#asignadoA');
const legacyAssigneeHint = document.querySelector('#asignacion-anterior');
const disponibilidadTextoInput = document.querySelector('#disponibilidad-texto');
const interpretAvailabilityButton = document.querySelector('#interpret-availability-button');
const clearAvailabilitySummaryButton = document.querySelector('#clear-availability-summary-button');
const availabilityPreview = document.querySelector('#availability-preview');
const availabilityMessage = document.querySelector('#availability-message');
const familyToggle = document.querySelector('#family-toggle');
const familyEditor = document.querySelector('#family-editor');
const familyRows = document.querySelector('#family-rows');
const familyRowTemplate = document.querySelector('#family-row-template');
const addFamilyButton = document.querySelector('#add-family-member');
const submitButton = document.querySelector('#submit-button');
const formMessage = document.querySelector('#form-message');
const tableBody = document.querySelector('#leads-table-body');
const emptyState = document.querySelector('#empty-state');
const listMessage = document.querySelector('#list-message');
const refreshButton = document.querySelector('#refresh-button');
const formTitle = document.querySelector('#form-title');
const cancelEditButton = document.querySelector('#cancel-edit-button');
const leadSearchInput = document.querySelector('#lead-search');
const instrumentFilter = document.querySelector('#instrument-filter');
const statusFilter = document.querySelector('#status-filter');
const ageFilter = document.querySelector('#age-filter');
const levelFilter = document.querySelector('#level-filter');
const clearFiltersButton = document.querySelector('#clear-filters-button');
const leadFilters = [leadSearchInput, instrumentFilter, statusFilter, ageFilter, levelFilter];
const foldersView = document.querySelector('#lead-folders-view');
const foldersGrid = document.querySelector('#lead-folders');
const foldersTitle = document.querySelector('#lead-folders-title');
const leadListView = document.querySelector('#lead-list-view');
const activeFolderTitle = document.querySelector('#active-folder-title');
const backToFolders = document.querySelector('#back-to-folders');
const instrumentFilterField = document.querySelector('#instrument-filter-field');
const visibleLeadCount = document.querySelector('#visible-lead-count');
const exportButton = document.querySelector('#export-button');
const gmailSyncButton = document.querySelector('#gmail-sync-button');
const gmailMessage = document.querySelector('#gmail-message');
const loginPanel = document.querySelector('#login-panel');
const loginForm = document.querySelector('#login-form');
const loginUsername = document.querySelector('#login-username');
const loginPassword = document.querySelector('#login-password');
const loginButton = document.querySelector('#login-button');
const loginMessage = document.querySelector('#login-message');
const logoutButton = document.querySelector('#logout-button');
const userBar = document.querySelector('#user-bar');
const currentUser = document.querySelector('#current-user');
const protectedContent = document.querySelectorAll('.intro, .form-panel, .leads-section, footer');
const leadStatValues = {
  total: document.querySelector('#stat-total'),
  noContesta: document.querySelector('#stat-no-contesta'),
  enEspera: document.querySelector('#stat-en-espera'),
  inscrito: document.querySelector('#stat-inscrito'),
  perdido: document.querySelector('#stat-perdido'),
};
let editingLeadId = null;
let legacyAssignee = '';
let allLeads = [];
let activeFolder = null;
let availabilitySummaryDraft = emptyAvailabilitySummary();
let familyChanged = false;

function showFamilyEditor(open) {
  familyToggle.checked = open;
  familyEditor.hidden = !open;
  familyEditor.disabled = !open;
}

function defaultAgeUnit(instrument) {
  return slugify(instrument).startsWith('musica-para-bebes') ? 'meses' : 'años';
}

function formatAge(age, unit) {
  if (age == null) return '';
  if (unit === 'meses') return `${age} ${age === 1 ? 'mes' : 'meses'}`;
  return `${age} ${age === 1 ? 'año' : 'años'}`;
}

function addFamilyRow(familiar = {}) {
  const row = familyRowTemplate.content.firstElementChild.cloneNode(true);
  if (familiar.id !== undefined) row.dataset.id = familiar.id;
  const name = row.querySelector('[name="familiarNombre"]');
  const age = row.querySelector('[name="familiarEdad"]');
  const ageUnit = row.querySelector('[name="familiarEdadUnidad"]');
  const instrument = row.querySelector('[name="familiarInstrumento"]');
  const level = row.querySelector('[name="familiarNivel"]');
  for (const [source, target] of [[instrumentoInput, instrument], [nivelInput, level]]) {
    for (const option of source.options) {
      if (option.value) target.append(option.cloneNode(true));
    }
  }
  name.value = familiar.nombre ?? '';
  age.value = familiar.edad ?? '';
  instrument.value = familiar.instrumento ?? '';
  ageUnit.value = familiar.edadUnidad ?? (familiar.id === undefined ? defaultAgeUnit(instrument.value) : 'años');
  instrument.addEventListener('change', () => {
    if (familiar.id === undefined && !age.value && !ageUnit.dataset.manual) {
      ageUnit.value = defaultAgeUnit(instrument.value);
    }
  });
  ageUnit.addEventListener('change', () => {
    ageUnit.dataset.manual = 'true';
    familyChanged = true;
  });
  level.value = familiar.nivel ?? '';
  row.querySelector('button').addEventListener('click', () => {
    row.remove();
    familyChanged = true;
    if (familyRows.children.length === 0) {
      showFamilyEditor(false);
      familyToggle.focus();
    } else {
      addFamilyButton.focus();
    }
  });
  familyRows.append(row);
  return name;
}

function loadFamilyEditor(familiares = []) {
  familyRows.replaceChildren();
  for (const familiar of familiares) addFamilyRow(familiar);
  familyChanged = false;
  showFamilyEditor(familiares.length > 0);
}

function familyPayload() {
  if (!familyChanged || (!familyToggle.checked && familyRows.children.length)) return undefined;
  return Array.from(familyRows.children, (row) => {
    const edad = row.querySelector('[name="familiarEdad"]').value;
    return {
      id: row.dataset.id ? Number(row.dataset.id) : undefined,
      nombre: row.querySelector('[name="familiarNombre"]').value.trim(),
      edad: edad === '' ? null : Number(edad),
      edadUnidad: row.querySelector('[name="familiarEdadUnidad"]').value,
      instrumento: row.querySelector('[name="familiarInstrumento"]').value || null,
      nivel: row.querySelector('[name="familiarNivel"]').value || null,
    };
  }).filter(({ id, nombre, edad, instrumento, nivel }) => id !== undefined || nombre || edad !== null || instrumento || nivel);
}

function appendFamilySummary(cell, familiares = []) {
  if (!familiares.length) return;
  const format = ({ nombre, edad, edadUnidad, instrumento, nivel }) =>
    [nombre, formatAge(edad, edadUnidad), instrumento, nivel].filter(Boolean).join(' · ');
  const extra = familiares.length - 1;
  const details = document.createElement('details');
  details.className = 'family-summary';
  const summary = document.createElement('summary');
  summary.textContent = `Familia: ${format(familiares[0])}${extra ? ` + ${extra}` : ''}`;
  const list = document.createElement('ul');
  for (const familiar of familiares) {
    const item = document.createElement('li');
    item.textContent = format(familiar);
    list.append(item);
  }
  details.append(summary, list);
  cell.append(details);
}

function addCell(row, value, label) {
  const cell = document.createElement('td');
  cell.dataset.label = label;
  cell.textContent = value;
  row.append(cell);
  return cell;
}

function addTagCell(row, value, type, label) {
  const cell = document.createElement('td');
  cell.dataset.label = label;
  if (!value) {
    cell.textContent = '—';
  } else {
    const tag = document.createElement('span');
    tag.className = `data-tag ${type}-tag tag-${slugify(value)}`;
    tag.textContent = value;
    cell.append(tag);
  }
  row.append(cell);
}

function slugify(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function removeLegacyAutomaticContact(entry, instrumento) {
  const prefix = /^\[[^\]]+\]\s+Ha vuelto a contactar mediante el formulario:\s*Música de los Ríos Cañaveral[\s\u00a0]+/u;
  const withoutPrefix = entry.replace(prefix, '');
  if (withoutPrefix === entry || !instrumento) return entry;

  const instrument = new RegExp(`^${escapeRegExp(instrumento)}`, 'iu');
  if (!instrument.test(withoutPrefix)) return entry;
  return withoutPrefix.replace(instrument, '').trim();
}

function latestConversationEntry(conversation, instrumento) {
  if (!conversation || !conversation.trim()) return '—';
  const entries = conversation.trim().split('\n')
    .map((entry) => removeLegacyAutomaticContact(entry.trim(), instrumento))
    .filter(Boolean);
  return entries.at(-1) || '—';
}

function emptyAvailabilitySummary() {
  return { franjas: [], restricciones: [], nota: '', pendiente: false };
}

function hasAvailabilitySummary(summary) {
  return summary && (summary.franjas?.length || summary.restricciones?.length || summary.nota || summary.pendiente);
}

function availabilityLabels(summary) {
  if (!hasAvailabilitySummary(summary)) return [];
  const dayNames = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  const dayCodes = {
    Lunes: 'L',
    Martes: 'M',
    Miércoles: 'X',
    Jueves: 'J',
    Viernes: 'V',
    Sábado: 'S',
    Domingo: 'D',
  };
  const labels = [];
  for (const franja of summary.franjas || []) {
    const days = franja.dias?.length === dayNames.length
      ? 'Todos los días'
      : (franja.dias || []).map((day) => dayCodes[day]).filter(Boolean).join(' ');
    const hours = franja.inicio && franja.fin
      ? `De ${franja.inicio} a ${franja.fin}`
      : franja.inicio
        ? `A partir de las ${franja.inicio}`
        : franja.momento || '';
    if (days) labels.push({ text: hours ? `${days}\n${hours}` : days, type: '' });
  }
  for (const restriction of summary.restricciones || []) labels.push({ text: restriction, type: 'restriction' });
  if (summary.pendiente) labels.push({ text: 'Pendiente de concretar', type: 'pending' });
  if (summary.nota) labels.push({ text: summary.nota, type: 'note' });
  return labels;
}

function renderAvailabilityPreview(message = '', error = false) {
  const labels = availabilityLabels(availabilitySummaryDraft);
  availabilityPreview.replaceChildren();
  availabilityPreview.hidden = labels.length === 0;
  for (const label of labels) {
    const tag = document.createElement('span');
    tag.className = `availability-tag ${label.type}`.trim();
    tag.textContent = label.text;
    availabilityPreview.append(tag);
  }
  clearAvailabilitySummaryButton.hidden = labels.length === 0;
  availabilityMessage.textContent = message;
  availabilityMessage.classList.toggle('error', error);
}

function addAvailabilityCell(row, lead) {
  const cell = document.createElement('td');
  cell.dataset.label = 'Disponibilidad';
  const labels = availabilityLabels(lead.disponibilidadResumen);
  if (labels.length) {
    const container = document.createElement('div');
    container.className = 'availability-preview';
    for (const label of labels.slice(0, 3)) {
      const tag = document.createElement('span');
      tag.className = `availability-tag ${label.type}`.trim();
      tag.textContent = label.text;
      container.append(tag);
    }
    cell.append(container);
  } else if (lead.disponibilidadTexto) {
    const text = document.createElement('span');
    text.className = 'availability-text';
    text.textContent = lead.disponibilidadTexto;
    cell.append(text);
  } else {
    cell.textContent = '—';
  }
  row.append(cell);
}

async function readResponse(response) {
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) return response.json();
  const body = await response.text();
  throw new Error(response.ok
    ? 'El servidor devolvió una respuesta no válida.'
    : `El servidor no tiene disponible esta operación (${response.status}). Reinicia el backend.`);
}

function showAuthenticatedUser(user) {
  loginPanel.hidden = true;
  userBar.hidden = false;
  currentUser.textContent = user.displayName;
  protectedContent.forEach((element) => { element.hidden = false; });
}

function showLogin(message = '') {
  loginPanel.hidden = false;
  userBar.hidden = true;
  protectedContent.forEach((element) => { element.hidden = true; });
  loginMessage.textContent = message;
  loginMessage.classList.toggle('error', Boolean(message));
  loginUsername.focus();
}

function setAssignee(value = '') {
  assigneeInput.value = value;
  legacyAssignee = assigneeInput.selectedIndex === -1 ? value : '';
  if (legacyAssignee) assigneeInput.value = '';
  updateAssigneeHint();
}

function updateAssigneeHint() {
  const showPrevious = legacyAssignee && !assigneeInput.value;
  legacyAssigneeHint.textContent = showPrevious ? `Se conserva la asignación actual: ${legacyAssignee}` : '';
  legacyAssigneeHint.hidden = !showPrevious;
  assigneeInput.options[0].textContent = legacyAssignee ? 'Conservar asignación actual' : 'Sin asignar';
}

function startEditing(lead) {
  editingLeadId = lead.id;
  formTitle.textContent = 'Editar lead';
  nameInput.value = lead.nombre || '';
  emailInput.value = lead.email || '';
  estadoInput.value = lead.estado || 'No contesta';
  instrumentoInput.value = lead.instrumento || '';
  nivelInput.value = lead.nivel || '';
  setAssignee(lead.asignadoA || '');
  form.elements.telefono.value = lead.telefono || '';
  ageInput.value = lead.edad ?? '';
  ageUnitInput.value = lead.edadUnidad === 'meses' ? 'meses' : 'años';
  form.elements.conversacion.value = lead.conversacion || '';
  disponibilidadTextoInput.value = lead.disponibilidadTexto || '';
  availabilitySummaryDraft = lead.disponibilidadResumen || emptyAvailabilitySummary();
  loadFamilyEditor(lead.familiares);
  renderAvailabilityPreview('Resumen guardado. Puedes reinterpretarlo si cambia la disponibilidad.');
  submitButton.innerHTML = 'Guardar cambios <span aria-hidden="true">↗</span>';
  cancelEditButton.hidden = false;
  formMessage.textContent = 'Editando este lead.';
  formMessage.classList.remove('error');
  nameInput.focus();
  window.scrollTo({ top: form.closest('.panel').offsetTop - 20, behavior: 'smooth' });
}

function cancelEditing() {
  editingLeadId = null;
  form.reset();
  delete ageUnitInput.dataset.manual;
  setAssignee();
  formTitle.textContent = 'Añadir un lead';
  submitButton.innerHTML = 'Guardar lead <span aria-hidden="true">↗</span>';
  cancelEditButton.hidden = true;
  availabilitySummaryDraft = emptyAvailabilitySummary();
  loadFamilyEditor();
  renderAvailabilityPreview();
  formMessage.textContent = '';
  formMessage.classList.remove('error', 'success');
}

function phoneSearchKey(value) {
  const compact = (value || '').replace(/[\s\p{Cf}().-]/gu, '');
  const international = compact.replace(/^00(?=[1-9])/, '+');
  const spanish = international.match(/^(?:\+34)?([0-9]{9})$/);
  if (spanish) return spanish[1];
  return /^\+[1-9][0-9]{6,14}$/.test(international) ? international : '';
}

function matchesAgeFilter(lead, range) {
  if (!range) return true;
  const hasAge = Number.isFinite(lead.edad) && lead.edad >= 0;
  if (range === 'unknown') return !hasAge;
  if (!hasAge) return false;

  const ageInMonths = lead.edadUnidad === 'meses' ? lead.edad : lead.edad * 12;
  const [min, max] = range.split(':');
  return ageInMonths >= Number(min) && (!max || ageInMonths < Number(max));
}

function filterLeads() {
  const search = leadSearchInput.value.trim().toLocaleLowerCase('es');
  const searchedPhone = phoneSearchKey(search);
  const instrument = instrumentFilter.value;
  const status = statusFilter.value;
  const age = ageFilter.value;
  const level = levelFilter.value;
  clearFiltersButton.hidden = !leadFilters.some((input) => input.value.trim());

  return allLeads.filter((lead) => {
    if (activeFolder?.kind === 'instrument' && (lead.instrumento || '') !== activeFolder.instrument) return false;
    const matchesSearch = !search
      || [lead.nombre, lead.email].some((value) => (value || '').toLocaleLowerCase('es').includes(search))
      || (searchedPhone && phoneSearchKey(lead.telefono) === searchedPhone);
    const matchesInstrument = !instrument || lead.instrumento === instrument;
    const matchesStatus = !status || (lead.estado || 'No contesta') === status;
    const matchesLevel = !level || lead.nivel === level;
    return matchesSearch && matchesInstrument && matchesStatus && matchesLevel && matchesAgeFilter(lead, age);
  }).sort((firstLead, secondLead) => {
    const firstDate = Date.parse(firstLead.ultimoContactoEn || firstLead.creadoEn || '');
    const secondDate = Date.parse(secondLead.ultimoContactoEn || secondLead.creadoEn || '');

    if (Number.isNaN(firstDate) && Number.isNaN(secondDate)) {
      return (secondLead.id || 0) - (firstLead.id || 0);
    }
    if (Number.isNaN(firstDate)) return 1;
    if (Number.isNaN(secondDate)) return -1;
    return secondDate - firstDate;
  });
}

const folderIcons = {
  'musica-para-bebes-desde-6-meses': '👶',
  'musica-y-movimiento-3-y-4-anos': '🤸',
  'expresion-y-educacion-musical-5-y-6-anos': '🎶',
  piano: '🎹',
  canto: '🎤',
  violin: '🎻',
  guitarra: '🎸',
  percusion: '🥁',
};

function renderFolders() {
  const counts = new Map();
  for (const lead of allLeads) {
    const instrument = lead.instrumento || '';
    counts.set(instrument, (counts.get(instrument) || 0) + 1);
  }
  const folders = [{ kind: 'all', title: 'Todos los leads', count: allLeads.length }];
  const configuredInstruments = Array.from(instrumentFilter.options, (option) => option.value).filter(Boolean);
  const instruments = [...new Set([...configuredInstruments, ...counts.keys()])]
    .filter(Boolean).sort((a, b) => a.localeCompare(b, 'es'));
  if (counts.has('')) instruments.push('');
  for (const instrument of instruments) {
    folders.push({ kind: 'instrument', instrument, title: instrument || 'Sin instrumento', count: counts.get(instrument) ?? 0 });
  }
  foldersGrid.replaceChildren(...folders.map((folder) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'lead-folder';
    const icon = document.createElement('span');
    icon.className = 'lead-folder-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = folder.kind === 'all' ? '🗂️' : (folderIcons[slugify(folder.instrument)] || '📁');
    const title = document.createElement('strong');
    title.textContent = folder.title;
    const count = document.createElement('span');
    count.textContent = `${folder.count} ${folder.count === 1 ? 'lead' : 'leads'}`;
    button.append(icon, title, count);
    button.addEventListener('click', () => openFolder(folder));
    return button;
  }));
}

function openFolder(folder) {
  activeFolder = folder;
  for (const filter of leadFilters) filter.value = '';
  foldersView.hidden = true;
  leadListView.hidden = false;
  instrumentFilterField.hidden = folder.kind !== 'all';
  activeFolderTitle.textContent = folder.title;
  renderLeads(filterLeads());
  activeFolderTitle.focus();
}

function showFolders() {
  activeFolder = null;
  leadListView.hidden = true;
  foldersView.hidden = false;
}

function updateLeadStats() {
  const stats = {
    total: allLeads.length,
    noContesta: 0,
    enEspera: 0,
    inscrito: 0,
    perdido: 0,
  };

  for (const lead of allLeads) {
    const status = slugify(lead.estado || 'No contesta');
    if (status === 'no-contesta') stats.noContesta += 1;
    if (status === 'en-espera') stats.enEspera += 1;
    if (status === 'inscrito') stats.inscrito += 1;
    if (status === 'perdido') stats.perdido += 1;
  }

  for (const [key, element] of Object.entries(leadStatValues)) {
    element.textContent = String(stats[key]);
  }
}

function renderLeads(leads) {
  updateLeadStats();
  tableBody.replaceChildren();
  visibleLeadCount.textContent = String(leads.length);
  emptyState.hidden = leads.length > 0;
  const hasFilters = leadFilters.some((input) => input.value.trim());
  emptyState.querySelector('h3').textContent = hasFilters ? 'No hay coincidencias' : 'Aún no hay leads';
  emptyState.querySelector('p').textContent = hasFilters
    ? 'Prueba a cambiar o limpiar los filtros.'
    : 'Cuando haya contactos en esta vista, aparecerán aquí.';

  for (const lead of leads) {
    const row = document.createElement('tr');
    const nameCell = document.createElement('td');
    nameCell.dataset.label = 'Nombre';
    const nameContent = document.createElement('div');
    nameContent.textContent = lead.nombre || '—';
    appendFamilySummary(nameContent, lead.familiares);
    nameCell.append(nameContent);
    row.append(nameCell);

    const emailCell = document.createElement('td');
    emailCell.dataset.label = 'Email';
    if (lead.email) {
      const emailLink = document.createElement('a');
      emailLink.href = `mailto:${lead.email}`;
      emailLink.textContent = lead.email;
      emailCell.append(emailLink);
    } else {
      emailCell.textContent = '—';
    }
    row.append(emailCell);

    const stateCell = document.createElement('td');
    stateCell.dataset.label = 'Estado';
    const statePill = document.createElement('span');
    statePill.className = `state-pill tag-${slugify(lead.estado || 'No contesta')}`;
    statePill.textContent = lead.estado || 'No contesta';
    stateCell.append(statePill);
    row.append(stateCell);

    addTagCell(row, lead.instrumento, 'instrumento', 'Instrumento');
    addTagCell(row, lead.nivel, 'nivel', 'Nivel');
    addAvailabilityCell(row, lead);
    addCell(row, lead.asignadoA || '—', 'Asignado a');
    addCell(row, lead.telefono || '—', 'Teléfono');
    addCell(row, formatAge(lead.edad, lead.edadUnidad) || '—', 'Edad');
    addCell(row, latestConversationEntry(lead.conversacion, lead.instrumento), 'Última actividad');

    const date = lead.creadoEn ? new Date(lead.creadoEn) : null;
    addCell(row, date && !Number.isNaN(date.getTime())
      ? new Intl.DateTimeFormat('es-ES', { day: '2-digit', month: 'short', year: 'numeric' }).format(date)
      : '—', 'Fecha de alta');

    const actionsCell = document.createElement('td');
    actionsCell.className = 'actions-cell';
    actionsCell.dataset.label = 'Acciones';
    const editButton = document.createElement('button');
    editButton.className = 'row-action edit-action';
    editButton.type = 'button';
    editButton.textContent = 'Editar';
    editButton.addEventListener('click', () => startEditing(lead));
    const deleteButton = document.createElement('button');
    deleteButton.className = 'row-action delete-action';
    deleteButton.type = 'button';
    deleteButton.textContent = 'Eliminar';
    deleteButton.addEventListener('click', () => deleteLead(lead));
    actionsCell.append(editButton, deleteButton);
    row.append(actionsCell);
    tableBody.append(row);
  }
}

async function deleteLead(lead) {
  if (!window.confirm(`¿Eliminar el lead de ${lead.nombre}?`)) return;
  listMessage.textContent = '';
  try {
    const response = await fetch(`/leads/${lead.id}`, { method: 'DELETE' });
    const result = await readResponse(response);
    if (!response.ok) throw new Error(result.error || 'No se pudo eliminar el lead.');
    if (editingLeadId === lead.id) cancelEditing();
    await loadLeads();
    listMessage.textContent = 'Lead eliminado correctamente.';
  } catch (error) {
    listMessage.textContent = error.message || 'No se pudo conectar con el servidor.';
    listMessage.classList.add('error');
  }
}

async function loadOptions() {
  try {
    const response = await fetch('/options');
    if (!response.ok) throw new Error('No se pudieron cargar las opciones.');
    const options = await response.json();

    for (const estado of options.estados || []) {
      const option = document.createElement('option');
      option.value = estado;
      option.textContent = estado;
      estadoInput.append(option);

      statusFilter.append(option.cloneNode(true));
    }
    for (const [input, filter, values] of [
      [instrumentoInput, instrumentFilter, options.instrumentos],
      [nivelInput, levelFilter, options.niveles],
    ]) {
      const selectedFilter = filter.value;
      input.options.length = 1;
      filter.options.length = 1;
      for (const value of values || []) {
        const option = document.createElement('option');
        option.value = value;
        option.textContent = value;
        input.append(option);
        filter.append(option.cloneNode(true));
      }
      filter.value = values?.includes(selectedFilter) ? selectedFilter : '';
    }
  } catch (error) {
    formMessage.textContent = error.message || 'No se pudieron cargar las opciones.';
    formMessage.classList.add('error');
  }
}

async function loadLeads() {
  listMessage.textContent = '';
  listMessage.classList.remove('error');
  refreshButton.disabled = true;

  try {
    const response = await fetch('/leads');
    if (!response.ok) throw new Error('No se pudo cargar la lista de leads.');
    allLeads = await response.json();
    renderFolders();
    if (activeFolder) renderLeads(filterLeads());
    else updateLeadStats();
  } catch (error) {
    listMessage.textContent = error.message || 'No se pudo conectar con el servidor.';
    listMessage.classList.add('error');
  } finally {
    refreshButton.disabled = false;
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  formMessage.textContent = '';
  formMessage.classList.remove('error', 'success');
  submitButton.disabled = true;
  submitButton.textContent = 'Guardando…';

  try {
    const response = await fetch(editingLeadId ? `/leads/${editingLeadId}` : '/leads', {
      method: editingLeadId ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nombre: nameInput.value.trim(),
        email: emailInput.value.trim(),
        estado: estadoInput.value,
        instrumento: instrumentoInput.value || undefined,
        nivel: nivelInput.value || undefined,
        asignadoA: assigneeInput.value || legacyAssignee,
        telefono: form.elements.telefono.value.trim(),
        edad: ageInput.value === '' ? undefined : Number(ageInput.value),
        edadUnidad: ageUnitInput.value,
        conversacion: form.elements.conversacion.value.trim(),
        disponibilidadTexto: disponibilidadTextoInput.value.trim(),
        disponibilidadResumen: availabilitySummaryDraft,
        familiares: familyPayload(),
      }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'No se pudo guardar el lead.');

    const wasEditing = editingLeadId !== null;
    cancelEditing();
    formMessage.textContent = wasEditing ? 'Lead actualizado correctamente.' : 'Lead guardado correctamente.';
    formMessage.classList.add('success');
    await loadLeads();
    nameInput.focus();
  } catch (error) {
    formMessage.textContent = error.message || 'No se pudo conectar con el servidor.';
    formMessage.classList.add('error');
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Guardar lead <span aria-hidden="true">↗</span>';
  }
});

refreshButton.addEventListener('click', loadLeads);
instrumentoInput.addEventListener('change', () => {
  if (editingLeadId === null && !ageInput.value && !ageUnitInput.dataset.manual) {
    ageUnitInput.value = defaultAgeUnit(instrumentoInput.value);
  }
});
ageUnitInput.addEventListener('change', () => { ageUnitInput.dataset.manual = 'true'; });
assigneeInput.addEventListener('change', updateAssigneeHint);
familyToggle.addEventListener('change', () => {
  showFamilyEditor(familyToggle.checked);
  if (familyToggle.checked && !familyRows.children.length) addFamilyRow().focus();
});
familyRows.addEventListener('input', () => { familyChanged = true; });
addFamilyButton.addEventListener('click', () => addFamilyRow().focus());
gmailSyncButton.addEventListener('click', syncGmail);
interpretAvailabilityButton.addEventListener('click', interpretAvailability);
clearAvailabilitySummaryButton.addEventListener('click', () => {
  availabilitySummaryDraft = emptyAvailabilitySummary();
  renderAvailabilityPreview('Resumen eliminado. El texto original se conserva.');
});
disponibilidadTextoInput.addEventListener('input', () => {
  if (!hasAvailabilitySummary(availabilitySummaryDraft)) return;
  availabilitySummaryDraft = emptyAvailabilitySummary();
  renderAvailabilityPreview('El texto ha cambiado. Interprétalo de nuevo antes de guardar si quieres etiquetas actualizadas.');
});
exportButton.addEventListener('click', () => {
  window.location.href = '/leads/export.csv';
});
logoutButton.addEventListener('click', async () => {
  await fetch('/logout', { method: 'POST', credentials: 'same-origin' });
  allLeads = [];
  showFolders();
  showLogin('Sesión cerrada.');
});
cancelEditButton.addEventListener('click', cancelEditing);
backToFolders.addEventListener('click', () => {
  showFolders();
  foldersTitle.focus();
});
leadSearchInput.addEventListener('input', () => renderLeads(filterLeads()));
for (const filter of [instrumentFilter, statusFilter, ageFilter, levelFilter]) {
  filter.addEventListener('change', () => renderLeads(filterLeads()));
}
clearFiltersButton.addEventListener('click', () => {
  for (const filter of leadFilters) filter.value = '';
  renderLeads(filterLeads());
  leadSearchInput.focus();
});

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  loginButton.disabled = true;
  loginMessage.textContent = '';
  loginMessage.classList.remove('error');
  try {
    const response = await fetch('/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ username: loginUsername.value.trim(), password: loginPassword.value }),
    });
    const result = await readResponse(response);
    if (!response.ok) throw new Error(result.error || 'No se pudo iniciar sesión.');
    loginPassword.value = '';
    showAuthenticatedUser(result.user);
    await loadOptions();
    await loadLeads();
    syncGmail({ automatic: true });
  } catch (error) {
    loginMessage.textContent = error.message || 'No se pudo conectar con el servidor.';
    loginMessage.classList.add('error');
  } finally {
    loginButton.disabled = false;
  }
});

async function initializeAuthentication() {
  try {
    const response = await fetch('/auth/me', { credentials: 'same-origin' });
    if (!response.ok) return showLogin();
    const result = await response.json();
    showAuthenticatedUser(result.user);
    await loadOptions();
    await loadLeads();
    syncGmail({ automatic: true });
  } catch (error) {
    showLogin('No se pudo conectar con el servidor.');
  }
}

initializeAuthentication();

async function interpretAvailability() {
  const texto = disponibilidadTextoInput.value.trim();
  if (!texto) {
    renderAvailabilityPreview('Escribe primero la disponibilidad comunicada.', true);
    disponibilidadTextoInput.focus();
    return;
  }
  interpretAvailabilityButton.disabled = true;
  interpretAvailabilityButton.textContent = 'Interpretando…';
  renderAvailabilityPreview('Preparando una propuesta para que la revises.');
  try {
    const response = await fetch('/availability/interpret', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ texto }),
    });
    const result = await readResponse(response);
    if (!response.ok) throw new Error(result.error || 'No se pudo interpretar la disponibilidad.');
    availabilitySummaryDraft = result.summary || emptyAvailabilitySummary();
    renderAvailabilityPreview('Propuesta lista. Revísala y guarda el lead para conservarla.');
  } catch (error) {
    renderAvailabilityPreview(error.message || 'No se pudo interpretar la disponibilidad.', true);
  } finally {
    interpretAvailabilityButton.disabled = false;
    interpretAvailabilityButton.textContent = '✦ Interpretar disponibilidad';
  }
}

async function syncGmail({ automatic = false } = {}) {
  gmailSyncButton.disabled = true;
  gmailMessage.className = 'list-message';
  if (!automatic) gmailMessage.textContent = 'Comprobando Gmail…';
  try {
    const statusResponse = await fetch('/gmail/status');
    const status = await statusResponse.json();
    if (!status.configured) {
      if (automatic) return;
      throw new Error('Falta configurar el acceso de Gmail en el servidor.');
    }
    if (!status.authorized) {
      if (automatic) return;
      const authResponse = await fetch('/gmail/auth-url');
      const auth = await authResponse.json();
      if (!authResponse.ok) throw new Error(auth.error || 'No se pudo preparar la autorización de Gmail.');
      window.location.href = auth.url;
      return;
    }
    const response = await fetch('/gmail/sync', { method: 'POST' });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'No se pudo sincronizar Gmail.');
    await loadLeads();
    gmailMessage.textContent = `Gmail sincronizado: ${result.created} nuevos, ${result.updated} actualizados.`;
  } catch (error) {
    if (automatic) return;
    gmailMessage.textContent = error.message || 'No se pudo sincronizar Gmail.';
    gmailMessage.classList.add('error');
  } finally {
    gmailSyncButton.disabled = false;
  }
}
