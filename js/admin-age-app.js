(() => {
  const KEY = 'opogva-progress-admin-age-v1';
  const BOE = 'https://boe.es/buscar/doc.php?id=BOE-A-2026-24839';
  const topics = window.adminAgeBlocks.flatMap(block => block.topics);
  let activeSyllabusBlocks = window.adminAgeBlocks;
  let selectedSyllabusYear = '2026';
  const $ = selector => document.querySelector(selector);
  const fresh = () => ({ progress: {}, activeExam: null, testHistory: [] });
  const state = () => {
    try { return { ...fresh(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; }
    catch { return fresh(); }
  };
  const save = value => {
    if (value.activeExam) {
      const attempt = value.testHistory?.find(item => item.id === value.activeExam.attemptId);
      if (attempt) attempt.resumeData = value.activeExam;
    }
    localStorage.setItem(KEY, JSON.stringify(value));
  };
  const progress = (value, n) => value.progress?.[n] || { status: 'pending', rating: 0, read: false, notes: '' };
  const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char]);

  function showView(name) {
    document.querySelectorAll('.view').forEach(section => section.classList.remove('active-view'));
    $(`#admin-view-${name}`).classList.add('active-view');
    document.querySelectorAll('[data-admin-view]').forEach(button => button.classList.toggle('active', button.dataset.adminView === name));
    if (name === 'test' || name === 'examenes') showResumePrompt();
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

  let examBank = null, questions = [], questionIndex = 0, session = { right: 0, wrong: 0, ungraded: 0 };
  let activeExamRendered = false, examClockInterval = null, activeAttemptId = null;
  const sectionNames = {
    primeraParte: 'Primera parte',
    reservaPrimeraParte: 'Reserva · primera parte',
    supuestoI: 'Supuesto I',
    reservaSupuestoI: 'Reserva · supuesto I',
    supuestoII: 'Supuesto II',
    reservaSupuestoII: 'Reserva · supuesto II'
  };
  const modelPdf = model => `OPOSICIONES/ADMIN%20AGE/EXAMENES/ADVO_2025_${model}.pdf`;
  const EXAM_DURATION_MS = 120 * 60 * 1000;
  const MAX_TEST_HISTORY = 20;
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
      $('#admin-test-start').disabled = false;
    } catch {
      $('#admin-exam-source').textContent = 'No se pudieron cargar los cuestionarios. Abre la aplicación desde GitHub Pages o desde un servidor web.';
      $('#admin-exam-start').disabled = true;
      $('#admin-test-start').disabled = true;
    }
  }

  const formatTestTime = milliseconds => {
    const seconds = Math.max(0, Math.floor(milliseconds / 1000));
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor(seconds % 3600 / 60);
    const remaining = seconds % 60;
    return [hours, minutes, remaining].map(value => String(value).padStart(2, '0')).join(':');
  };
  const formatTestScore = score => new Intl.NumberFormat('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(score);
  const currentExam = () => state().activeExam;
  const saveActiveExam = change => {
    const value = state();
    if (!value.activeExam) return;
    Object.assign(value.activeExam, { index: questionIndex, right: session.right, wrong: session.wrong, ungraded: session.ungraded, ...change });
    save(value);
  };

  function buildQuestions(model, section) {
    const sections = examBank?.models?.[model]?.sections || {};
    const records = section === 'all'
      ? Object.values(sections).flat()
      : sections[section] || [];
    return records.map((question, index) => {
      const labels = Object.keys(question.options);
      const correctIndex = question.correct ? labels.indexOf(question.correct.toLowerCase()) : null;
      return {
        id: `${model}-${section}-${question.number}-${index}`,
        model,
        section,
        number: question.number,
        printedNumber: question.printedNumber,
        sourcePage: question.sourcePage,
        q: question.question,
        opts: labels.map(key => question.options[key]),
        correct: correctIndex >= 0 ? correctIndex : null,
        correctKey: question.correct || null
      };
    });
  }

  function confirmReplaceActiveExam() {
    return !currentExam() || confirm('Hay una prueba sin terminar. Si comienzas otra, la actual quedará interrumpida. ¿Quieres continuar?');
  }

  function startAdminAttempt(mode, model, section, pool, target, durationMs = EXAM_DURATION_MS) {
    if (!confirmReplaceActiveExam()) return;
    questions = pool;
    questionIndex = 0;
    session = { right: 0, wrong: 0, ungraded: 0 };
    const value = state(), now = new Date().toISOString();
    value.testHistory = Array.isArray(value.testHistory) ? value.testHistory : [];
    const previous = value.testHistory.find(attempt => attempt.id === value.activeExam?.attemptId && !attempt.completedAt);
    if (previous) previous.abandonedAt = now;
    const attemptId = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    value.testHistory.unshift({ id: attemptId, mode, scope: `Modelo ${model} · ${section === 'all' ? 'Todas las partes' : sectionNames[section]}`, startedAt: now, questionCount: questions.length, answers: [] });
    value.testHistory = value.testHistory.slice(0, MAX_TEST_HISTORY);
    activeAttemptId = attemptId;
    value.activeExam = {
      attemptId,
      mode,
      model,
      section,
      questions,
      index: 0,
      target,
      startedAtMs: Date.now(),
      timeLimitMs: durationMs,
      markedQuestionIds: [],
      markedOptions: {},
      answers: {},
      right: 0,
      wrong: 0,
      ungraded: 0
    };
    save(value);
    activeExamRendered = true;
    startExamClock();
    renderQuestion(target);
    renderAttemptHistory();
  }

  function startTest() {
    if (!examBank) return;
    const model = $('#admin-test-model').value;
    const section = $('#admin-test-section').value;
    const size = $('#admin-test-size').value;
    const pool = buildQuestions(model, section).sort(() => Math.random() - .5);
    const selected = pool.slice(0, size === 'all' ? pool.length : Number(size));
    if (!selected.length) {
      $('#admin-test-area').innerHTML = '<div class="panel">No hay preguntas disponibles para esta selección.</div>';
      return;
    }
    const durationMs = Number($('#admin-test-duration').value) * 60 * 1000;
    $('#admin-test-source').innerHTML = `<span>Modelo ${model} · ${section === 'all' ? 'Todas las partes' : sectionNames[section]} · ${selected.length} preguntas · límite de ${Math.round(durationMs / 60000)} minutos</span>`;
    startAdminAttempt('Test', model, section, selected, '#admin-test-area', durationMs);
  }

  function startOfficialExam() {
    if (!examBank) return;
    const model = $('#admin-exam-model').value;
    const section = $('#admin-exam-section').value;
    const durationMs = Number($('#admin-exam-duration').value) * 60 * 1000;
    const selected = buildQuestions(model, section);
    if (!selected.length) {
      $('#admin-exam-area').innerHTML = '<div class="panel">No hay preguntas en esta parte.</div>';
      return;
    }
    $('#admin-exam-source').innerHTML = `<a class="material-link" href="${modelPdf(model)}" target="_blank" rel="noopener">Abrir cuestionario oficial · Modelo ${model} ↗</a><a class="material-link" href="OPOSICIONES/ADMIN%20AGE/EXAMENES/ADVO_2025_${model}_respuestas_provisionales.pdf" target="_blank" rel="noopener">Plantilla provisional ↗</a><span>${sectionNames[section]} · ${selected.length} preguntas · corrección provisional</span>`;
    startAdminAttempt('Examen', model, section, selected, '#admin-exam-area', durationMs);
  }

  function updateExamClock() {
    const active = currentExam();
    if (!active) {
      if (examClockInterval) window.clearInterval(examClockInterval);
      examClockInterval = null;
      return;
    }
    const elapsed = Math.max(0, Date.now() - active.startedAtMs);
    const remaining = Math.max(0, active.timeLimitMs - elapsed);
    document.querySelectorAll('[data-admin-exam-clock]').forEach(clock => {
      clock.querySelector('[data-clock-available]').textContent = formatTestTime(active.timeLimitMs);
      clock.querySelector('[data-clock-elapsed]').textContent = formatTestTime(elapsed);
      clock.querySelector('[data-clock-remaining]').textContent = formatTestTime(remaining);
      clock.querySelector('[data-clock-correct]').textContent = session.right;
      clock.querySelector('[data-clock-incorrect]').textContent = session.wrong;
      clock.classList.toggle('is-overtime', remaining === 0);
    });
    document.querySelectorAll('[data-admin-resume-clock]').forEach(clock => {
      clock.querySelector('[data-clock-available]').textContent = formatTestTime(active.timeLimitMs);
      clock.querySelector('[data-clock-elapsed]').textContent = formatTestTime(elapsed);
      clock.querySelector('[data-clock-remaining]').textContent = formatTestTime(remaining);
    });
    if (remaining === 0 && activeExamRendered) completeCurrentExam(true);
  }

  function startExamClock() {
    if (examClockInterval) return;
    examClockInterval = window.setInterval(updateExamClock, 1000);
    updateExamClock();
  }

  function showResumePrompt() {
    const active = currentExam();
    if (!active || activeExamRendered) return;
    const elapsed = Math.max(0, Date.now() - active.startedAtMs);
    const remaining = Math.max(0, active.timeLimitMs - elapsed);
    const target = active.target === '#admin-exam-area' ? '#admin-exam-area' : '#admin-test-area';
    $(target).innerHTML = `<div class="active-exam-resume panel"><p class="eyebrow">PRUEBA GUARDADA EN ESTE DISPOSITIVO</p><h2>Tienes una prueba en curso</h2><p>${escapeHtml(active.mode)} · Modelo ${active.model} · ${active.questions.length} preguntas.</p><p data-admin-resume-clock>Tiempo máximo: <strong data-clock-available>${formatTestTime(active.timeLimitMs)}</strong> · Transcurrido: <strong data-clock-elapsed>${formatTestTime(elapsed)}</strong> · Te queda: <strong data-clock-remaining>${formatTestTime(remaining)}</strong></p><div class="quiz-actions"><button class="primary-button" type="button" data-admin-resume>Retomar prueba →</button><button class="secondary-button" type="button" data-admin-discard>Descartar prueba</button></div></div>`;
    startExamClock();
  }

  function resumeActiveExam(attemptId = null) {
    let active = currentExam();
    if (attemptId && active?.attemptId !== attemptId) {
      const value = state(), attempt = value.testHistory?.find(item => item.id === attemptId);
      if (!attempt || attempt.completedAt || !attempt.resumeData) return;
      if (active && !confirmReplaceActiveExam()) return;
      if (active) {
        const previous = value.testHistory.find(item => item.id === active.attemptId);
        if (previous) previous.abandonedAt = new Date().toISOString();
      }
      value.activeExam = { ...attempt.resumeData, attemptId: attempt.id };
      delete attempt.abandonedAt;
      save(value);
      active = value.activeExam;
    }
    if (!active) return;
    questions = active.questions;
    questionIndex = active.index || 0;
    session = { right: active.right || 0, wrong: active.wrong || 0, ungraded: active.ungraded || 0 };
    activeAttemptId = active.attemptId;
    activeExamRendered = true;
    showView(active.target === '#admin-exam-area' ? 'examenes' : 'test');
    startExamClock();
    renderQuestion(active.target);
  }

  function renderQuestion(target = currentExam()?.target || '#admin-test-area') {
    const active = currentExam();
    const area = $(target);
    if (!active || !area) return;
    if (Date.now() - active.startedAtMs >= active.timeLimitMs) {
      completeCurrentExam(true);
      return;
    }
    if (questionIndex >= questions.length) {
      const pending = (active.markedQuestionIds || []).filter(id => !Object.hasOwn(active.answers || {}, id));
      if (pending.length) {
        area.innerHTML = `<div class="result-card panel"><span class="stat-icon yellow">↻</span><h2>Preguntas pendientes</h2><p>Tienes <strong>${pending.length}</strong> pregunta${pending.length === 1 ? '' : 's'} marcada${pending.length === 1 ? '' : 's'} para responder. Puedes volver a ellas o terminar ahora.</p><div class="quiz-actions"><button class="primary-button" type="button" data-admin-review-pending>Revisar pendientes →</button><button class="secondary-button" type="button" data-admin-finish-pending>Finalizar prueba</button></div></div>`;
        area.querySelector('[data-admin-review-pending]').addEventListener('click', () => {
          questionIndex = questions.findIndex(question => question.id === pending[0]);
          saveActiveExam();
          renderQuestion(target);
        });
        area.querySelector('[data-admin-finish-pending]').addEventListener('click', () => completeCurrentExam(false));
        return;
      }
      completeCurrentExam(false);
      return;
    }
    activeExamRendered = true;
    saveActiveExam({ target });
    const question = questions[questionIndex];
    const answered = Object.hasOwn(active.answers || {}, question.id);
    const savedChoice = active.answers?.[question.id];
    const marked = (active.markedQuestionIds || []).includes(question.id);
    const markedOptions = new Set((active.markedOptions?.[question.id] || []).map(Number));
    const shownNumber = question.printedNumber === question.number ? question.number : `${question.number} (PDF: ${question.printedNumber})`;
    area.innerHTML = `<div class="quiz-card panel"><div class="exam-clock" data-admin-exam-clock role="timer" aria-live="off"><span>Tiempo máximo: <strong data-clock-available>02:00:00</strong></span><span>Transcurrido: <strong data-clock-elapsed>00:00:00</strong></span><span>Te queda: <strong data-clock-remaining>02:00:00</strong></span><span class="clock-correct">Aciertos: <strong data-clock-correct>0</strong></span><span class="clock-incorrect">Fallos: <strong data-clock-incorrect>0</strong></span><button class="exam-finish-button" type="button" data-admin-finish>Finalizar prueba</button></div><div class="quiz-meta"><span>MODELO ${question.model} · ${escapeHtml(sectionNames[question.section] || 'Todas las partes').toUpperCase()} · PREGUNTA ${shownNumber}</span><span>${question.correctKey ? 'CON CLAVE' : 'ANULADA / SIN CLAVE'}</span></div><a class="material-link" href="${modelPdf(question.model)}#page=${question.sourcePage || 1}" target="_blank" rel="noopener">Ver página ${question.sourcePage || 1} del cuestionario oficial ↗</a><div class="quiz-progress"><span style="width:${(questionIndex + 1) / questions.length * 100}%"></span></div><h2>${escapeHtml(question.q)}</h2><p class="option-mark-hint">Marca «Recordar opción» en todas las respuestas que quieras revisar. No se puntúan hasta que elijas una como respuesta definitiva.</p><div class="answers">${question.opts.map((option, index) => `<div class="answer-row"><button class="answer" data-admin-answer="${index}" ${answered ? 'disabled' : ''}><b>${String.fromCharCode(65 + index)}</b>${escapeHtml(option)}</button><label class="answer-option-mark ${markedOptions.has(index) ? 'is-marked' : ''}"><input type="checkbox" data-admin-mark-option="${index}" ${markedOptions.has(index) ? 'checked' : ''} ${answered ? 'disabled' : ''}><span>Recordar opción</span></label></div>`).join('')}</div><div class="feedback-slot"></div><div class="quiz-actions"><button class="secondary-button" type="button" data-admin-mark-question aria-pressed="${marked}">${marked ? '✓ Marcada para después' : 'Dejar pregunta para después'}</button><button class="secondary-button" type="button" data-admin-next>${questionIndex + 1 === questions.length ? 'Ver pendientes / resultado' : 'Siguiente pregunta →'}</button></div></div>`;
    area.querySelectorAll('[data-admin-answer]').forEach(button => button.addEventListener('click', () => respond(Number(button.dataset.adminAnswer), area, target)));
    area.querySelectorAll('[data-admin-mark-option]').forEach(input => input.addEventListener('change', () => {
      const value = state();
      const test = value.activeExam;
      if (!test || Object.hasOwn(test.answers || {}, question.id)) return;
      test.markedOptions = test.markedOptions || {};
      const indices = new Set(test.markedOptions[question.id] || []);
      const option = Number(input.dataset.adminMarkOption);
      if (input.checked) indices.add(option);
      else indices.delete(option);
      if (indices.size) test.markedOptions[question.id] = [...indices];
      else delete test.markedOptions[question.id];
      input.closest('.answer-option-mark').classList.toggle('is-marked', input.checked);
      save(value);
    }));
    area.querySelector('[data-admin-mark-question]').addEventListener('click', event => {
      const value = state();
      const test = value.activeExam;
      if (!test) return;
      const ids = new Set(test.markedQuestionIds || []);
      if (ids.has(question.id)) ids.delete(question.id);
      else ids.add(question.id);
      test.markedQuestionIds = [...ids];
      save(value);
      const isMarked = ids.has(question.id);
      event.currentTarget.textContent = isMarked ? '✓ Marcada para después' : 'Dejar pregunta para después';
      event.currentTarget.setAttribute('aria-pressed', String(isMarked));
    });
    area.querySelector('[data-admin-next]').addEventListener('click', () => {
      const value = state();
      const test = value.activeExam;
      if (test && !Object.hasOwn(test.answers || {}, question.id)) {
        const ids = new Set(test.markedQuestionIds || []);
        ids.add(question.id);
        test.markedQuestionIds = [...ids];
        save(value);
      }
      questionIndex++;
      saveActiveExam();
      renderQuestion(target);
    });
    area.querySelector('[data-admin-finish]').addEventListener('click', () => completeCurrentExam(false));
    if (answered) {
      area.querySelectorAll('[data-admin-answer]').forEach((button, index) => {
        if (question.correct !== null && index === question.correct) button.classList.add('correct');
        else if (question.correct !== null && index === savedChoice) button.classList.add('incorrect');
      });
      area.querySelector('.feedback-slot').innerHTML = testFeedback(question, savedChoice);
      area.querySelector('[data-admin-next]').disabled = false;
    } else {
      area.querySelector('[data-admin-next]').disabled = false;
    }
    updateExamClock();
  }

  function testFeedback(question, choice) {
    if (question.correct === null) {
      return '<div class="feedback"><strong>Pregunta sin respuesta en la plantilla</strong><p>La plantilla provisional no contiene una respuesta válida; esta pregunta no se puntúa.</p></div>';
    }
    const correct = choice === question.correct;
    return `<div class="feedback ${correct ? 'good' : 'bad'}"><strong>${correct ? 'Correcto' : 'Incorrecto'}</strong><p>La plantilla provisional indica la opción ${question.correctKey}.</p><a href="${modelPdf(question.model)}#page=${question.sourcePage || 1}" target="_blank" rel="noopener">Ver página del cuestionario oficial ↗</a></div>`;
  }

  function respond(choice, area, target) {
    const active = currentExam();
    const question = questions[questionIndex];
    if (!active || !question || Object.hasOwn(active.answers || {}, question.id)) return;
    const value = state();
    const hasKey = question.correct !== null;
    const correct = hasKey && choice === question.correct;
    if (!hasKey) session.ungraded++;
    else if (correct) session.right++;
    else session.wrong++;
    value.activeExam.answers[question.id] = choice;
    value.activeExam.markedQuestionIds = (value.activeExam.markedQuestionIds || []).filter(id => id !== question.id);
    if (value.activeExam.markedOptions) delete value.activeExam.markedOptions[question.id];
    value.activeExam.right = session.right;
    value.activeExam.wrong = session.wrong;
    value.activeExam.ungraded = session.ungraded;
    addTestAnswer(value, question, choice);
    save(value);
    area.querySelectorAll('[data-admin-answer]').forEach((button, index) => {
      button.disabled = true;
      if (hasKey && index === question.correct) button.classList.add('correct');
      else if (hasKey && index === choice) button.classList.add('incorrect');
    });
    area.querySelectorAll('[data-admin-mark-option]').forEach(input => {
      input.disabled = true;
      input.checked = false;
      input.closest('.answer-option-mark').classList.remove('is-marked');
    });
    area.querySelector('.feedback-slot').innerHTML = testFeedback(question, choice);
    const markButton = area.querySelector('[data-admin-mark-question]');
    markButton.textContent = 'Dejar pregunta para después';
    markButton.setAttribute('aria-pressed', 'false');
    updateExamClock();
  }

  function completeCurrentExam(timedOut) {
    const active = currentExam();
    if (!active) return;
    timedOut = timedOut || Date.now() - active.startedAtMs >= active.timeLimitMs;
    const unanswered = questions.filter(question => !Object.hasOwn(active.answers || {}, question.id)).length;
    const elapsed = Math.max(0, Date.now() - active.startedAtMs);
    const score = session.right - session.wrong / 3;
    const target = active.target;
    finishTestAttempt(timedOut);
    activeExamRendered = false;
    if (examClockInterval) window.clearInterval(examClockInterval);
    examClockInterval = null;
    $(target).innerHTML = `<div class="result-card panel"><span class="stat-icon ${timedOut ? 'yellow' : 'green'}">${timedOut ? '◷' : '✓'}</span><h2>${timedOut ? 'Tiempo agotado' : `${active.mode} terminado`}</h2><p>Has acertado <strong>${session.right}</strong> y fallado <strong>${session.wrong}</strong> de ${questions.length} preguntas.${session.ungraded ? ` ${session.ungraded} no tenían respuesta en la plantilla y no se han puntuado.` : ''}${unanswered ? ` ${unanswered} quedaron sin responder.` : ''}</p><p>Puntuación: <strong>${formatTestScore(score)}</strong> puntos <small>(aciertos − fallos × 1/3).</small></p><p>Tiempo empleado: <strong>${formatTestTime(elapsed)}</strong> de ${formatTestTime(active.timeLimitMs)}.</p><button class="primary-button" type="button" data-admin-again>Repetir →</button></div>`;
    $(target).querySelector('[data-admin-again]').addEventListener('click', () => {
      if (active.mode === 'Test') startTest();
      else startOfficialExam();
    });
  }

  function addTestAnswer(value, question, choice) {
    const attempt = value.testHistory?.find(item => item.id === activeAttemptId);
    if (!attempt) return;
    const correctIndex = question.correct === null ? null : question.correct;
    attempt.answers.push({
      questionId: question.id,
      question: question.q,
      options: question.opts,
      givenIndex: choice,
      correctIndex,
      isCorrect: correctIndex === null ? null : choice === correctIndex,
      model: question.model,
      section: question.section,
      number: question.number,
      explanation: '',
      answeredAt: new Date().toISOString()
    });
  }

  function finishTestAttempt(timedOut = false) {
    const value = state(), attempt = value.testHistory?.find(item => item.id === activeAttemptId);
    if (attempt && !attempt.completedAt) {
      attempt.completedAt = new Date().toISOString();
      attempt.elapsedMs = Math.max(0, Date.now() - (value.activeExam?.startedAtMs || Date.now()));
      attempt.timedOut = timedOut;
      attempt.correct = session.right;
      attempt.incorrect = session.wrong;
      attempt.score = session.right - session.wrong / 3;
      attempt.ungraded = session.ungraded;
      delete attempt.resumeData;
    }
    delete value.activeExam;
    activeAttemptId = null;
    activeExamRendered = false;
    if (examClockInterval) window.clearInterval(examClockInterval);
    examClockInterval = null;
    save(value);
    renderAttemptHistory(value);
  }

  function renderAttemptHistory(value = state()) {
    const container = $('#admin-attempt-history');
    if (!container) return;
    const history = Array.isArray(value.testHistory) ? value.testHistory : [];
    if (!history.length) {
      container.innerHTML = '<div class="panel audit-empty">Aún no has realizado tests desde que se activó el historial.</div>';
      return;
    }
    container.innerHTML = history.map(attempt => {
      const when = new Date(attempt.startedAt).toLocaleString('es-ES');
      const answers = attempt.answers || [];
      const right = attempt.correct ?? answers.filter(item => item.isCorrect === true).length;
      const wrong = attempt.incorrect ?? answers.filter(item => item.isCorrect === false).length;
      const ungraded = attempt.ungraded ?? answers.filter(item => item.isCorrect === null).length;
      const isActive = value.activeExam?.attemptId === attempt.id;
      const canResume = !attempt.completedAt && (isActive || Boolean(attempt.resumeData));
      const stateLabel = attempt.completedAt ? 'Completado' : isActive ? 'En curso' : canResume ? 'Sin finalizar' : 'Interrumpido';
      const detail = answers.length ? answers.map((item, index) => {
        const given = item.options?.[item.givenIndex] ?? 'Sin respuesta';
        const correct = item.correctIndex === null ? 'No disponible' : item.options?.[item.correctIndex] ?? 'No disponible';
        return `<article class="audit-answer ${item.isCorrect === true ? 'is-correct' : item.isCorrect === false ? 'is-wrong' : 'is-ungraded'}"><strong>Modelo ${item.model} · pregunta ${item.number || index + 1}</strong><p>${escapeHtml(item.question || 'Enunciado no disponible')}</p><div><span>Tu respuesta: <b>${String.fromCharCode(65 + item.givenIndex)}. ${escapeHtml(given)}</b></span><span>Correcta: <b>${item.correctIndex === null ? 'Sin plantilla' : `${String.fromCharCode(65 + item.correctIndex)}. ${escapeHtml(correct)}`}</b></span></div></article>`;
      }).join('') : '<p class="audit-empty">No se registraron respuestas en este intento.</p>';
      const elapsed = attempt.elapsedMs ? ` · ${formatTestTime(attempt.elapsedMs)}` : '';
      const score = attempt.score ?? right - wrong / 3;
      return `<article class="attempt-card panel"><header class="attempt-summary"><div class="attempt-title"><strong>${escapeHtml(attempt.mode)} · ${escapeHtml(attempt.scope)}</strong><small>${escapeHtml(when)} · ${stateLabel} · ${answers.length}/${attempt.questionCount} respondidas${elapsed}</small><span class="attempt-score">${attempt.completedAt ? 'Puntuación final' : 'Puntuación provisional'}: <b>${formatTestScore(score)} puntos</b></span><span class="attempt-tally">${right} aciertos · ${wrong} fallos${ungraded ? ` · ${ungraded} sin plantilla` : ''}</span></div><div class="attempt-actions">${canResume ? `<button class="primary-button" type="button" data-admin-resume-history="${escapeHtml(attempt.id)}">Seguir respondiendo</button>` : ''}<button class="secondary-button" type="button" data-admin-delete-attempt="${escapeHtml(attempt.id)}">Eliminar</button></div></header><details class="attempt-details"><summary>Ver respuestas del intento</summary><div class="attempt-answers">${detail}</div></details></article>`;
    }).join('');
  }

  $('#admin-test-start').addEventListener('click', startTest);
  $('#admin-exam-start').addEventListener('click', startOfficialExam);
  document.addEventListener('click', event => {
    if (event.target.closest('[data-admin-resume]')) { resumeActiveExam(); return; }
    const resumeHistory = event.target.closest('[data-admin-resume-history]');
    if (resumeHistory) { resumeActiveExam(resumeHistory.dataset.adminResumeHistory); return; }
    const deleteAttempt = event.target.closest('[data-admin-delete-attempt]');
    if (deleteAttempt) {
      const id = deleteAttempt.dataset.adminDeleteAttempt;
      if (!confirm('¿Quieres borrar este intento del historial?')) return;
      const value = state();
      value.testHistory = (value.testHistory || []).filter(attempt => attempt.id !== id);
      if (value.activeExam?.attemptId === id) {
        delete value.activeExam;
        activeAttemptId = null;
        activeExamRendered = false;
        if (examClockInterval) window.clearInterval(examClockInterval);
        examClockInterval = null;
        $('#admin-test-area').innerHTML = '';
        $('#admin-exam-area').innerHTML = '';
      }
      save(value);
      renderAttemptHistory(value);
      return;
    }
    if (event.target.closest('[data-admin-discard]')) {
      const value = state(), attempt = value.testHistory?.find(item => item.id === value.activeExam?.attemptId);
      if (attempt) attempt.abandonedAt = new Date().toISOString();
      delete value.activeExam;
      save(value);
      activeAttemptId = null;
      activeExamRendered = false;
      if (examClockInterval) window.clearInterval(examClockInterval);
      examClockInterval = null;
      $('#admin-test-area').innerHTML = '';
      $('#admin-exam-area').innerHTML = '';
    }
  });

  renderFilters();
  renderTopics();
  renderStats();
  renderResources();
  renderAttemptHistory();
  loadExamBank();
})();
