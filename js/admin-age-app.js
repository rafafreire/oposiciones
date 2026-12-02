(() => {
  const KEY = 'opogva-progress-admin-age-v1';
  const BOE = 'https://boe.es/buscar/doc.php?id=BOE-A-2026-24839';
  const topics = window.adminAgeBlocks.flatMap(block => block.topics);
  let activeSyllabusBlocks = window.adminAgeBlocks;
  let selectedSyllabusYear = '2026';
  const $ = selector => document.querySelector(selector);
  const fresh = () => ({ progress: {} });
  const state = () => {
    try { return { ...fresh(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; }
    catch { return fresh(); }
  };
  const save = value => localStorage.setItem(KEY, JSON.stringify(value));
  const progress = (value, n) => value.progress?.[n] || { status: 'pending', rating: 0, read: false, notes: '' };
  const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char]);

  function showView(name) {
    document.querySelectorAll('.view').forEach(section => section.classList.remove('active-view'));
    $(`#admin-view-${name}`).classList.add('active-view');
    document.querySelectorAll('[data-admin-view]').forEach(button => button.classList.toggle('active', button.dataset.adminView === name));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  document.querySelectorAll('[data-admin-view]').forEach(button => button.addEventListener('click', () => showView(button.dataset.adminView)));
  document.querySelectorAll('[data-admin-go]').forEach(button => button.addEventListener('click', () => showView(button.dataset.adminGo)));
  $('#admin-opposition-switch').addEventListener('change', event => {
    const pages = { gva:'index.html', 'admin-gva':'admin-gva.html', age:'age.html', 'admin-age':'admin-age.html', valencia:'valencia.html', 'gsi-age':'gsi-age.html', 'tai-age':'tai-age.html' };
    window.location.href = pages[event.target.value];
  });

  function renderStats() {
    const value = state();
    const done = topics.filter(topic => progress(value, topic.n).status === 'done').length;
    const inProgress = topics.filter(topic => progress(value, topic.n).status === 'progress').length;
    $('#admin-done').textContent = done;
    $('#admin-in-progress').textContent = inProgress;
    $('#admin-progress').style.width = `${done / topics.length * 100}%`;
    const pending = topics.filter(topic => progress(value, topic.n).status !== 'done');
    $('#admin-next-topics').innerHTML = pending.length
      ? `<p>Te quedan <strong>${pending.length} temas</strong> por completar:</p><ul>${pending.slice(0, 5).map(topic => `<li>Tema ${String(topic.n).padStart(2, '0')} · ${escapeHtml(topic.title)} <span>${progress(value, topic.n).status === 'progress' ? 'En curso' : 'Pendiente'}</span></li>`).join('')}</ul>`
      : '<p class="all-topics-done">✓ Has completado todos los temas.</p>';
  }

  function renderTopics(filter = 'all') {
    const value = state();
    const blocks = activeSyllabusBlocks.filter((block, index) => filter === 'all' || String(index) === filter);
    $('#admin-topic-list').innerHTML = blocks.map(block => `<section class="admin-topic-block"><h2>${escapeHtml(block.name)}</h2>${block.topics.map(topic => {
      const p = progress(value, topic.n), number = String(topic.n).padStart(2, '0');
      const officialSource = selectedSyllabusYear === '2025' ? 'https://boe.es/buscar/doc.php?id=BOE-A-2025-26262' : BOE;
      return `<details class="topic-card admin-study-card"><summary><span class="topic-number">${number}</span><span class="topic-title"><small>${escapeHtml(block.name)}</small><strong>${escapeHtml(topic.title)}</strong></span><span class="topic-state ${p.status === 'done' ? 'is-done' : ''}">${p.status === 'done' ? 'Estudiado' : p.status === 'progress' ? 'En curso' : 'Pendiente'}</span></summary><div class="topic-body"><p>${escapeHtml(topic.scope)}</p><div class="admin-study-controls"><label>Progreso <select data-admin-status="${topic.n}"><option value="pending" ${p.status === 'pending' ? 'selected' : ''}>Pendiente</option><option value="progress" ${p.status === 'progress' ? 'selected' : ''}>En curso</option><option value="done" ${p.status === 'done' ? 'selected' : ''}>Estudiado</option></select></label><label>Autoevaluación <select data-admin-rating="${topic.n}"><option value="0" ${!p.rating ? 'selected' : ''}>Sin valorar</option>${[1,2,3,4,5].map(rating => `<option value="${rating}" ${Number(p.rating) === rating ? 'selected' : ''}>${rating} · ${['','Inicial','Básico','En progreso','Buen dominio','Lo domino'][rating]}</option>`).join('')}</select></label><label class="study-check"><input type="checkbox" data-admin-read="${topic.n}" ${p.read ? 'checked' : ''}><span>He leído el tema</span></label><label class="study-check"><input type="checkbox" data-admin-complete="${topic.n}" ${p.status === 'done' ? 'checked' : ''}><span>Temario completado</span></label></div><div class="age-topic-actions"><button type="button" class="secondary-button" data-admin-aid="outline" data-topic="${topic.n}">Esquema ↗</button><button type="button" class="secondary-button" data-admin-aid="summary" data-topic="${topic.n}">Resumen ↗</button><button type="button" class="secondary-button" data-admin-aid="questions" data-topic="${topic.n}">Preguntas ↗</button>${topic.n === 1 ? '<a class="secondary-button" href="ilustraciones-constitucion.html" target="_blank" rel="noopener">Ilustraciones ↗</a>' : ''}<button type="button" class="secondary-button" data-admin-aid="full" data-topic="${topic.n}">Tema completo ↗</button></div><label class="admin-notes-label">Mis notas<textarea data-admin-notes="${topic.n}" rows="3" placeholder="Añade aquí tus apuntes o dudas…">${escapeHtml(p.notes || '')}</textarea></label><div class="source-links"><strong>Fuente oficial</strong><a href="${officialSource}" target="_blank" rel="noopener">Programa · BOE ${selectedSyllabusYear} ↗</a></div></div></details>`;
    }).join('')}</section>`).join('');
    $('#admin-topic-list').querySelectorAll('[data-admin-status], [data-admin-rating], [data-admin-read], [data-admin-complete], [data-admin-notes]').forEach(control => {
      const eventName = control.matches('textarea') ? 'input' : 'change';
      control.addEventListener(eventName, () => {
        const updated = state(), number = control.dataset.adminStatus || control.dataset.adminRating || control.dataset.adminRead || control.dataset.adminComplete || control.dataset.adminNotes;
        const current = progress(updated, number);
        updated.progress[number] = {
          ...current,
          ...(control.dataset.adminStatus ? { status: control.value } : {}),
          ...(control.dataset.adminRating ? { rating: Number(control.value) } : {}),
          ...(control.dataset.adminRead ? { read: control.checked } : {}),
          ...(control.dataset.adminComplete ? { status: control.checked ? 'done' : 'progress' } : {}),
          ...(control.dataset.adminNotes ? { notes: control.value } : {})
        };
        save(updated);
        if (control.dataset.adminStatus || control.dataset.adminComplete) {
          const card = control.closest('details');
          const label = card.querySelector('.topic-state');
          const status = control.dataset.adminStatus ? control.value : updated.progress[number].status;
          label.textContent = status === 'done' ? 'Estudiado' : status === 'progress' ? 'En curso' : 'Pendiente';
          label.classList.toggle('is-done', status === 'done');
          const complete = card.querySelector(`[data-admin-complete="${number}"]`);
          if (complete) complete.checked = status === 'done';
          const progressSelect = card.querySelector(`[data-admin-status="${number}"]`);
          if (progressSelect) progressSelect.value = status;
        }
        renderStats();
      });
    });
    $('#admin-topic-list').querySelectorAll('[data-admin-aid]').forEach(button => button.addEventListener('click', () => {
      openTopicAid(Number(button.dataset.topic), button.dataset.adminAid);
    }));
  }

  function openTopicAid(number, kind) {
    const topic = topics.find(item => item.n === number);
    if (!topic) return;
    const popup = window.open('about:blank', '_blank');
    if (!popup) return;
    const headings = topic.scope.split(/;\s*/).filter(Boolean);
    const title = kind === 'outline' ? `Esquema · ${topic.title}` : kind === 'summary' ? `Resumen · ${topic.title}` : kind === 'questions' ? `Preguntas · ${topic.title}` : `Tema ${String(number).padStart(2, '0')} · ${topic.title}`;
    const body = kind === 'outline'
      ? `<ol>${headings.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ol>`
      : `<p>${escapeHtml(topic.scope)}</p>`;
    const questionNote = kind === 'questions'
      ? '<p>El banco de 2025 contiene preguntas oficiales organizadas por parte y supuesto, pero no asignadas a temas. Puedes practicarlo sin atribuir preguntas a un tema incorrectamente.</p><button id="open-practice" type="button">Abrir cuestionario oficial ↗</button>'
      : '';
    popup.document.open();
    popup.document.write(`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(title)}</title><style>body{max-width:820px;margin:32px auto;padding:0 18px;color:#263328;font:16px/1.7 system-ui;background:#f5f7f2}main{background:white;padding:24px;border:1px solid #e5ebe3;border-radius:8px}h1{font-size:23px;color:#245c43}button,a{display:inline-block;margin:8px 8px 0 0;padding:9px 12px;border:1px solid #dce8da;border-radius:6px;background:#f5f8f3;color:#286342;font:600 13px system-ui;text-decoration:none;cursor:pointer}</style><main><p>${escapeHtml(topic.block)} · Tema ${String(number).padStart(2, '0')}</p><h1>${escapeHtml(title)}</h1>${body}<p>Alcance del programa oficial; no sustituye unos apuntes desarrollados.</p><a href="${selectedSyllabusYear === '2025' ? 'https://boe.es/buscar/doc.php?id=BOE-A-2025-26262' : BOE}" target="_blank" rel="noopener">Programa oficial ↗</a>${questionNote}</main></html>`);
    popup.document.close();
    if (kind === 'questions') popup.document.querySelector('#open-practice')?.addEventListener('click', () => {
      popup.opener?.document.querySelector('[data-admin-view="examenes"]')?.click();
      popup.opener?.document.querySelector('#admin-exam-start')?.click();
    });
  }

  function renderFilters() {
    $('#admin-topic-filters').innerHTML = `<button class="filter-button active" data-block="all">Todos <span>${activeSyllabusBlocks.reduce((sum, block) => sum + block.topics.length, 0)}</span></button>${activeSyllabusBlocks.map((block, index) => `<button class="filter-button" data-block="${index}">${escapeHtml(block.name.split(' · ')[0])} <span>${block.topics.length}</span></button>`).join('')}`;
    $('#admin-topic-filters').querySelectorAll('[data-block]').forEach(button => button.addEventListener('click', () => {
      $('#admin-topic-filters').querySelectorAll('.filter-button').forEach(item => item.classList.toggle('active', item === button));
      renderTopics(button.dataset.block);
    }));
  }

  async function renderResources() {
    const container = $('#admin-local-resources');
    try {
      const response = await fetch('OPOSICIONES/ADMIN%20AGE/recursos.json', { cache: 'no-store' });
      if (!response.ok) throw new Error('No hay manifiesto publicado');
      const manifest = await response.json();
      const items = Array.isArray(manifest.resources) ? manifest.resources : [];
      if (!items.length) throw new Error('El manifiesto todavía no contiene recursos');
      container.innerHTML = `<section class="panel"><div class="panel-heading"><div><p class="eyebrow">ARCHIVOS LOCALES</p><h2>Material añadido</h2></div></div><div class="source-links">${items.map(item => {
        const path = String(item.path || '');
        if (!path.startsWith('OPOSICIONES/ADMIN AGE/')) return '';
        return `<a href="${encodeURI(path)}" target="_blank" rel="noopener">${escapeHtml(item.title || path.split('/').pop())} ↗</a>`;
      }).join('')}</div></section>`;
    } catch {
      container.innerHTML = '<div class="panel"><p class="panel-description">Aún no hay archivos locales listados. Al añadir material, incorpóralo al manifiesto <code>recursos.json</code> de la carpeta ADMIN AGE.</p></div>';
    }
  }

  $('#admin-syllabus-version').addEventListener('change', async event => {
    const year = event.target.value;
    if (year === '2025') {
      try {
        const response = await fetch('OPOSICIONES/ADMIN%20AGE/TEMARIO/temario-2025.json', { cache: 'no-store' });
        if (!response.ok) throw new Error('No se pudo cargar el programa 2025');
        const syllabus = await response.json();
        const grouped = new Map();
        syllabus.topics.forEach(topic => {
          if (!grouped.has(topic.block)) grouped.set(topic.block, []);
          grouped.get(topic.block).push({ n: topic.number, title: topic.title, scope: topic.scope });
        });
        activeSyllabusBlocks = [...grouped].map(([name, blockTopics]) => ({ name, topics: blockTopics }));
        selectedSyllabusYear = '2025';
        $('#admin-syllabus-notice').textContent = 'Programa extraído del Anexo III de la convocatoria 2025. Sus ocho temas de ofimática incluyen la configuración entonces publicada de Windows 11 y Microsoft 365. Contrasta siempre las normas con el texto vigente.';
        renderFilters();
        renderTopics();
      } catch {
        event.target.value = '2026';
        $('#admin-syllabus-notice').textContent = 'No se pudo cargar el temario 2025. El programa vigente de 2026 sigue seleccionado.';
      }
    } else {
      activeSyllabusBlocks = window.adminAgeBlocks;
      selectedSyllabusYear = '2026';
      $('#admin-syllabus-notice').textContent = 'Programa del Anexo III de la convocatoria de ingreso libre de 2026. El ejercicio combina 40 preguntas de los bloques I–V y 30 de informática y ofimática (bloque VI); la parte práctica comprende 20 preguntas sobre los bloques II–V. Contrasta siempre las normas con el texto vigente.';
      renderFilters();
      renderTopics();
    }
  });

  let examBank = null, currentQuestions = [], questionIndex = 0, examScore = { right: 0, wrong: 0, annulled: 0 };
  const sectionNames = {
    primeraParte: 'Primera parte',
    reservaPrimeraParte: 'Reserva · primera parte',
    supuestoI: 'Supuesto I',
    reservaSupuestoI: 'Reserva · supuesto I',
    supuestoII: 'Supuesto II',
    reservaSupuestoII: 'Reserva · supuesto II'
  };
  const modelPdf = model => `OPOSICIONES/ADMIN%20AGE/EXAMENES/ADVO_2025_${model}.pdf`;
  const examArchive = [
    ['Examen 2018 · Modelo A', 'Examen_ADMAGE_2018A.pdf'], ['Examen 2018 · Modelo B', 'Examen_ADMAGE_2018B.pdf'],
    ['Examen 2019', 'Ejercicio_ADMAGE_2019.pdf'], ['Examen 2022', 'Examen_ADMAGE_2022.pdf'], ['Examen 2022 · ampliación', 'Examen_ADMAGE_2022_Ext.pdf'],
    ['Examen 2024 · Modelo A', 'Examen_ADMAGE_2024A.pdf'], ['Examen 2024 · Modelo B', 'Examen_ADMAGE_2024B.pdf'],
    ['Examen 2025 · Modelo A', 'ADVO_2025_A.pdf'], ['Examen 2025 · Modelo B', 'ADVO_2025_B.pdf'],
    ['Plantilla 2010', 'Plantilla_ADMAGE_2010.pdf'], ['Plantilla 2015 · Modelo B', 'Plantilla_ADMAGE_2015B.pdf'],
    ['Plantilla 2018 · Modelo A', 'Plantilla_ADMAGE_2018A.pdf'], ['Plantilla 2018 · Modelo B', 'Plantilla_ADMAGE_2018B.pdf'],
    ['Plantilla 2020', 'Plantilla_ADMAGE_2020.pdf'], ['Plantilla 2022', 'Plantilla_ADMAGE_2022.pdf'],
    ['Plantilla 2022 · ampliación', 'Plantilla_ADMAGE_2022_Ext.pdf'], ['Plantilla 2024 · Modelo A', 'Plantilla_ADMAGE_2024A.pdf'],
    ['Plantilla 2024 · Modelo B', 'Plantilla_ADMAGE_2024B.pdf'], ['Plantilla 2025 · Modelo A', 'ADVO_2025_A_respuestas_provisionales.pdf'],
    ['Plantilla 2025 · Modelo B', 'ADVO_2025_B_respuestas_provisionales.pdf']
  ];
  $('#admin-exam-archive').innerHTML = `<strong>Archivo de cuestionarios y plantillas</strong>${examArchive.map(([title, filename]) => `<a href="OPOSICIONES/ADMIN%20AGE/EXAMENES/${encodeURIComponent(filename).replace(/%2F/g, '/')}">${escapeHtml(title)} ↗</a>`).join('')}`;

  async function loadExamBank() {
    try {
      const response = await fetch('OPOSICIONES/ADMIN%20AGE/EXAMENES/preguntas-2025.json', { cache: 'no-store' });
      if (!response.ok) throw new Error('No se pudo leer el banco de preguntas');
      examBank = await response.json();
      $('#admin-exam-source').innerHTML = `<a class="material-link" href="${modelPdf('A')}" target="_blank" rel="noopener">Cuestionario A · PDF ↗</a> <a class="material-link" href="${modelPdf('B')}" target="_blank" rel="noopener">Cuestionario B · PDF ↗</a><span>Clave cargada: provisional INAP</span>`;
      $('#admin-exam-start').disabled = false;
    } catch {
      $('#admin-exam-source').textContent = 'No se pudieron cargar los cuestionarios. Abre la aplicación desde GitHub Pages o desde un servidor web.';
      $('#admin-exam-start').disabled = true;
    }
  }

  function startOfficialExam() {
    if (!examBank) return;
    const model = $('#admin-exam-model').value;
    const section = $('#admin-exam-section').value;
    currentQuestions = examBank.models[model].sections[section] || [];
    questionIndex = 0;
    examScore = { right: 0, wrong: 0, annulled: 0 };
    if (!currentQuestions.length) {
      $('#admin-exam-area').innerHTML = '<div class="panel">No hay preguntas en esta parte.</div>';
      return;
    }
    $('#admin-exam-source').innerHTML = `<a class="material-link" href="${modelPdf(model)}" target="_blank" rel="noopener">Abrir cuestionario oficial · Modelo ${model} ↗</a><a class="material-link" href="OPOSICIONES/ADMIN%20AGE/EXAMENES/ADVO_2025_${model}_respuestas_provisionales.pdf" target="_blank" rel="noopener">Plantilla provisional ↗</a><span>${sectionNames[section]} · ${currentQuestions.length} preguntas · corrección provisional</span>`;
    renderOfficialQuestion(model, section);
  }

  function renderOfficialQuestion(model, section) {
    const area = $('#admin-exam-area');
    if (questionIndex >= currentQuestions.length) {
      const scored = examScore.right + examScore.wrong;
      area.innerHTML = `<div class="result-card panel"><span class="stat-icon green">✓</span><h2>Parte terminada</h2><p>${examScore.right} aciertos · ${examScore.wrong} fallos${examScore.annulled ? ` · ${examScore.annulled} anuladas/sin corrección` : ''}${scored ? ` · ${Math.round(examScore.right / scored * 100)} % de acierto` : ''}</p><button class="primary-button" id="admin-exam-again">Repetir esta parte →</button></div>`;
      $('#admin-exam-again').addEventListener('click', startOfficialExam);
      return;
    }
    const question = currentQuestions[questionIndex];
    const labels = Object.keys(question.options);
    const shownNumber = question.printedNumber === question.number ? question.number : `${question.number} (PDF: ${question.printedNumber})`;
    area.innerHTML = `<div class="quiz-card panel"><div class="quiz-meta"><span>MODELO ${model} · ${escapeHtml(sectionNames[section]).toUpperCase()} · PREGUNTA ${shownNumber} / ${currentQuestions.length}</span><span>${question.correct ? 'CON CLAVE' : 'ANULADA / SIN CLAVE'}</span></div><a class="material-link" href="${modelPdf(model)}#page=${question.sourcePage || 1}" target="_blank" rel="noopener">Ver página ${question.sourcePage || 1} del cuestionario oficial ↗</a><div class="quiz-progress"><span style="width:${(questionIndex + 1) / currentQuestions.length * 100}%"></span></div><h2>${escapeHtml(question.question)}</h2><div class="answers">${labels.map((key, index) => `<button class="answer" data-official-answer="${key}"><b>${String.fromCharCode(65 + index)}</b>${escapeHtml(question.options[key])}</button>`).join('')}</div><div class="feedback-slot"></div><div class="quiz-actions"><button class="secondary-button" id="admin-exam-next" disabled>${questionIndex + 1 === currentQuestions.length ? 'Ver resultado' : 'Siguiente pregunta →'}</button></div></div>`;
    area.querySelectorAll('[data-official-answer]').forEach(button => button.addEventListener('click', () => {
      const selected = button.dataset.officialAnswer;
      area.querySelectorAll('[data-official-answer]').forEach(option => {
        option.disabled = true;
        if (question.correct && option.dataset.officialAnswer === question.correct.toLowerCase()) option.classList.add('correct');
        else if (option.dataset.officialAnswer === selected) option.classList.add('incorrect');
      });
      if (!question.correct) {
        examScore.annulled++;
        area.querySelector('.feedback-slot').innerHTML = '<div class="feedback">Esta pregunta no se puntúa: la plantilla provisional no contiene una respuesta válida.</div>';
      } else {
        const correct = selected.toLowerCase() === question.correct.toLowerCase();
        examScore[correct ? 'right' : 'wrong']++;
        area.querySelector('.feedback-slot').innerHTML = `<div class="feedback ${correct ? 'good' : 'bad'}"><strong>${correct ? 'Correcto' : 'Incorrecto'}</strong><p>La plantilla provisional indica la opción ${question.correct}.</p></div>`;
      }
      $('#admin-exam-next').disabled = false;
    }));
    $('#admin-exam-next').addEventListener('click', () => { questionIndex++; renderOfficialQuestion(model, section); });
  }
  $('#admin-exam-start').addEventListener('click', startOfficialExam);

  renderFilters();
  renderTopics();
  renderStats();
  renderResources();
  loadExamBank();
})();
