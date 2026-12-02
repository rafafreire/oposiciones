(() => {
  const DATA = window.taiAgeData;
  const $ = selector => document.querySelector(selector);
  const PROGRESS_KEY = 'opogva-progress-tai-age-v1';
  const topics = DATA.blocks.flatMap(block => block.topics.map(topic => ({ ...topic, blockId: block.id, blockTitle: block.title })));
  let activeFilter = 'all';
  let quiz = { questions: [], index: 0, right: 0, wrong: 0 };

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[character]));
  }

  function freshState() {
    return { topicProgress: {}, wrong: [], stats: { answered: 0, correct: 0 } };
  }

  function state() {
    try {
      return { ...freshState(), ...JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}') };
    } catch {
      return freshState();
    }
  }

  function saveState(value) {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(value));
    renderStats();
  }

  function topicProgress(value, number) {
    return value.topicProgress?.[number] || { status: 'pending', rating: 0, read: false };
  }

  function showView(name) {
    document.querySelectorAll('.view').forEach(section => section.classList.remove('active-view'));
    $(`#tai-view-${name}`).classList.add('active-view');
    document.querySelectorAll('[data-tai-view]').forEach(button => button.classList.toggle('active', button.dataset.taiView === name));
    if (name === 'fallos') renderReview();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderStats() {
    const value = state();
    const done = topics.filter(topic => topicProgress(value, topic.n).status === 'done').length;
    const pending = topics.filter(topic => topicProgress(value, topic.n).status !== 'done');
    $('#tai-topics-done').textContent = done;
    $('#tai-topic-progress').style.width = `${done / topics.length * 100}%`;
    $('#tai-answered-count').textContent = value.stats.answered;
    $('#tai-correct-count').textContent = value.stats.correct;
    $('#tai-missed-count').textContent = value.wrong.length;
    $('#tai-error-badge').textContent = value.wrong.length;
    $('#tai-remaining').innerHTML = pending.length
      ? `<p>Te quedan <strong>${pending.length} temas</strong> por completar:</p><ul>${pending.slice(0, 6).map(topic => {
        const status = topicProgress(value, topic.n).status === 'progress' ? 'En curso' : 'Pendiente';
        return `<li>Tema ${String(topic.n).padStart(2, '0')} · ${escapeHtml(topic.title)} <span>${status}</span></li>`;
      }).join('')}</ul>${pending.length > 6 ? `<small>y ${pending.length - 6} más</small>` : ''}`
      : '<p class="all-topics-done">✓ Has completado todos los temas.</p>';
  }

  function renderStructure() {
    $('#tai-block-overview').innerHTML = DATA.blocks.map(block => `<article class="panel">
      <div class="panel-heading"><div><p class="eyebrow">BLOQUE ${escapeHtml(block.id)}</p><h2>${escapeHtml(block.title)}</h2></div><span>${block.topics.length} temas</span></div>
      <p class="panel-description">${block.topics.map(topic => `Tema ${topic.n}: ${escapeHtml(topic.title)}`).join('<br>')}</p>
      <button class="secondary-button" type="button" data-tai-block="${escapeHtml(block.id)}">Estudiar este bloque →</button>
    </article>`).join('');
    document.querySelectorAll('[data-tai-block]').forEach(button => button.addEventListener('click', () => {
      showView('temario');
      renderTopics(button.dataset.taiBlock);
    }));
  }

  function renderFilters() {
    const buttons = [
      `<button class="filter-button ${activeFilter === 'all' ? 'active' : ''}" data-tai-filter="all">Todos <span>${topics.length}</span></button>`,
      ...DATA.blocks.map(block => `<button class="filter-button ${activeFilter === block.id ? 'active' : ''}" data-tai-filter="${escapeHtml(block.id)}">Bloque ${escapeHtml(block.id)} <span>${block.topics.length}</span></button>`)
    ];
    $('#tai-topic-filters').innerHTML = buttons.join('');
    $('#tai-topic-filters').querySelectorAll('[data-tai-filter]').forEach(button => button.addEventListener('click', () => {
      activeFilter = button.dataset.taiFilter;
      renderTopics(activeFilter);
    }));
  }

  function renderTopics(filter = activeFilter) {
    activeFilter = filter;
    const value = state();
    const filtered = topics.filter(topic => filter === 'all' || topic.blockId === filter);
    $('#tai-topic-list').innerHTML = filtered.map(topic => {
      const progress = topicProgress(value, topic.n);
      const label = progress.status === 'done' ? 'Estudiado' : progress.status === 'progress' ? 'En curso' : 'Pendiente';
      const url = encodeURI(topic.path);
      return `<details class="topic-card">
        <summary><span class="topic-number">${String(topic.n).padStart(2, '0')}</span><span class="topic-title"><small>BLOQUE ${escapeHtml(topic.blockId)} · ${escapeHtml(topic.blockTitle).toUpperCase()}</small><strong>${escapeHtml(topic.title)}</strong></span><span class="topic-state ${progress.status === 'done' ? 'is-done' : ''}">${label}</span></summary>
        <div class="topic-body"><p>Apuntes completos disponibles en el archivo Markdown del tema.</p>
          <div class="study-controls"><label>Progreso<select data-tai-status="${topic.n}"><option value="pending" ${progress.status === 'pending' ? 'selected' : ''}>Pendiente</option><option value="progress" ${progress.status === 'progress' ? 'selected' : ''}>En curso</option><option value="done" ${progress.status === 'done' ? 'selected' : ''}>Estudiado</option></select></label>
          <label>Autoevaluación<select data-tai-rating="${topic.n}"><option value="0" ${!progress.rating ? 'selected' : ''}>Sin valorar</option>${[1, 2, 3, 4, 5].map(rating => `<option value="${rating}" ${Number(progress.rating) === rating ? 'selected' : ''}>${rating} · ${['', 'Inicial', 'Básico', 'En progreso', 'Buen dominio', 'Lo domino'][rating]}</option>`).join('')}</select></label></div>
          <label class="study-check"><input type="checkbox" data-tai-read="${topic.n}" ${progress.read ? 'checked' : ''}><span>He leído el tema</span></label>
          <div class="topic-actions"><a class="material-link" href="${url}" target="_blank" rel="noopener">Abrir apuntes completos ↗</a><button type="button" class="secondary-button" data-tai-practice="${topic.n}">Test de este tema →</button></div>
        </div>
      </details>`;
    }).join('');
    renderFilters();

    $('#tai-topic-list').querySelectorAll('[data-tai-status], [data-tai-rating], [data-tai-read]').forEach(control => {
      control.addEventListener('change', () => {
        const number = Number(control.dataset.taiStatus || control.dataset.taiRating || control.dataset.taiRead);
        const updated = state();
        updated.topicProgress[number] = {
          ...topicProgress(updated, number),
          ...(control.dataset.taiStatus ? { status: control.value } : {}),
          ...(control.dataset.taiRating ? { rating: Number(control.value) } : {}),
          ...(control.dataset.taiRead ? { read: control.checked } : {})
        };
        saveState(updated);
        renderTopics(activeFilter);
      });
    });
    $('#tai-topic-list').querySelectorAll('[data-tai-practice]').forEach(button => button.addEventListener('click', () => {
      showView('test');
      $('#tai-test-topic').value = `topic-${button.dataset.taiPractice}`;
      startTest();
    }));
  }

  function renderAudioList() {
    $('#tai-audio-list').innerHTML = DATA.blocks.map(block => `<section class="panel">
      <div class="panel-heading"><div><p class="eyebrow">BLOQUE ${escapeHtml(block.id)}</p><h2>${escapeHtml(block.title)}</h2></div></div>
      <div class="source-links">${block.topics.map(topic => `<span class="audio-card-copy"><span class="audio-topic-number">${String(topic.n).padStart(2, '0')}</span><span>${escapeHtml(topic.title)}</span><button class="audio-download is-unavailable" type="button" disabled>MP3 no generado</button></span>`).join('')}</div>
    </section>`).join('');
  }

  function examPath(filename) {
    return encodeURI(`OPOSICIONES/TAI AGE/EXAMENES/${filename}`);
  }

  function renderExams() {
    $('#tai-exam-list').innerHTML = DATA.exams.map(exam => `<article class="panel">
      <div class="panel-heading"><div><p class="eyebrow">CUESTIONARIO Y PLANTILLA</p><h2>Convocatoria ${exam.year}</h2></div></div>
      <p class="panel-description">Material PDF archivado en la carpeta TAI AGE.</p>
      <div class="source-links"><a href="${examPath(exam.question)}" target="_blank" rel="noopener">Abrir cuestionario ↗</a><a href="${examPath(exam.answers)}" target="_blank" rel="noopener">Abrir respuestas ↗</a></div>
    </article>`).join('');
  }

  function renderTestSelect() {
    $('#tai-test-topic').innerHTML = '<option value="all">Todos los temas · 34 preguntas</option>'
      + DATA.blocks.map(block => `<optgroup label="Bloque ${escapeHtml(block.id)} · ${escapeHtml(block.title)}"><option value="block-${escapeHtml(block.id)}">Todo el bloque · ${block.topics.length} preguntas</option>${block.topics.map(topic => `<option value="topic-${topic.n}">Tema ${String(topic.n).padStart(2, '0')} · ${escapeHtml(topic.title)}</option>`).join('')}</optgroup>`).join('');
  }

  function shuffle(items) {
    const shuffled = [...items];
    for (let index = shuffled.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
    }
    return shuffled;
  }

  function startTest() {
    const selection = $('#tai-test-topic').value;
    const size = $('#tai-test-size').value;
    let pool = topics.flatMap(topic => topic.qs.map((item, index) => ({
      ...item,
      id: `tai-${topic.n}-${index}`,
      topicNumber: topic.n,
      topicTitle: topic.title,
      source: topic.path
    })));
    if (selection.startsWith('topic-')) pool = pool.filter(item => item.topicNumber === Number(selection.slice(6)));
    else if (selection.startsWith('block-')) pool = pool.filter(item => topics.find(topic => topic.n === item.topicNumber)?.blockId === selection.slice(6));
    quiz = { questions: shuffle(pool).slice(0, size === 'all' ? pool.length : Number(size)), index: 0, right: 0, wrong: 0 };
    $('#tai-quiz-source').innerHTML = `<span>Banco didáctico · ${quiz.questions.length} pregunta${quiz.questions.length === 1 ? '' : 's'} · no oficial</span>`;
    renderQuestion();
  }

  function renderQuestion() {
    window.stopQuizSpeech();
    const area = $('#tai-quiz-area');
    if (quiz.index >= quiz.questions.length) {
      area.innerHTML = `<div class="result-card panel"><span class="stat-icon green">✓</span><h2>Test terminado</h2><p>Has acertado <strong>${quiz.right}</strong> y fallado <strong>${quiz.wrong}</strong> de ${quiz.questions.length} preguntas.</p><button class="primary-button" id="tai-test-again">Hacer otro test →</button></div>`;
      $('#tai-test-again').addEventListener('click', startTest);
      return;
    }
    const item = quiz.questions[quiz.index];
    area.innerHTML = `<div class="quiz-card panel">
      <div class="quiz-meta"><span>TEMA ${String(item.topicNumber).padStart(2, '0')} · ${escapeHtml(item.topicTitle)} · ${quiz.index + 1} / ${quiz.questions.length}</span><span>PREGUNTA DE PRÁCTICA</span></div>
      <div class="quiz-progress"><span style="width:${(quiz.index + 1) / quiz.questions.length * 100}%"></span></div>
      <div class="quiz-question"><h2>${escapeHtml(item.q)}</h2><button class="secondary-button read-question" type="button" data-read-question aria-pressed="false" ${window.quizSpeechAvailable() ? '' : 'disabled title="La lectura en voz alta no está disponible en este navegador"'}>🔊 Escuchar pregunta y respuestas</button></div>
      <div class="answers">${item.opts.map((option, index) => `<button class="answer" data-tai-answer="${index}"><b>${String.fromCharCode(65 + index)}</b>${escapeHtml(option)}</button>`).join('')}</div>
      <div class="feedback-slot"></div><div class="quiz-actions"><button class="secondary-button" id="tai-next-question" disabled>${quiz.index + 1 === quiz.questions.length ? 'Ver resultado' : 'Siguiente pregunta →'}</button></div>
    </div>`;
    area.querySelectorAll('[data-tai-answer]').forEach(button => button.addEventListener('click', () => respond(item, Number(button.dataset.taiAnswer), area)));
    $('#tai-next-question').addEventListener('click', () => { quiz.index++; renderQuestion(); });
  }

  function respond(item, choice, area) {
    const updated = state();
    const correct = choice === item.correct;
    updated.stats.answered++;
    if (correct) {
      updated.stats.correct++;
      quiz.right++;
      updated.wrong = updated.wrong.filter(question => question.id !== item.id);
    } else {
      quiz.wrong++;
      if (!updated.wrong.some(question => question.id === item.id)) updated.wrong.push(item);
    }
    saveState(updated);
    area.querySelectorAll('.answer').forEach((button, index) => {
      button.disabled = true;
      if (index === item.correct) button.classList.add('correct');
      else if (index === choice) button.classList.add('incorrect');
    });
    area.querySelector('.feedback-slot').innerHTML = `<div class="feedback ${correct ? 'good' : 'bad'}"><strong>${correct ? '¡Correcto!' : 'Respuesta incorrecta'}</strong><p>${escapeHtml(item.why)} Respuesta: ${String.fromCharCode(65 + item.correct)}.</p>${correct ? '' : '<small>Se ha añadido a Repasar fallos.</small>'}</div>`;
    $('#tai-next-question').disabled = false;
  }

  function renderReview() {
    const area = $('#tai-review-area');
    const wrong = state().wrong;
    if (!wrong.length) {
      area.innerHTML = '<div class="empty-review panel"><span>✦</span><h2>¡Todo al día!</h2><p>Las preguntas que falles aparecerán aquí para que puedas repasarlas.</p></div>';
      return;
    }
    area.innerHTML = wrong.map(item => `<article class="review-card panel">
      <div class="quiz-meta"><span>TEMA ${String(item.topicNumber).padStart(2, '0')} · REPASO PENDIENTE</span><span>BANCO DIDÁCTICO</span></div>
      <h2>${escapeHtml(item.q)}</h2><div class="answers">${item.opts.map((option, index) => `<button class="answer" data-tai-review="${escapeHtml(item.id)}" data-answer="${index}">${String.fromCharCode(65 + index)}. ${escapeHtml(option)}</button>`).join('')}</div>
      <div class="review-feedback" id="tai-review-${escapeHtml(item.id)}"></div><p>${escapeHtml(item.why)}</p>
    </article>`).join('');
    area.querySelectorAll('[data-tai-review]').forEach(button => button.addEventListener('click', () => {
      const current = state();
      const item = current.wrong.find(question => question.id === button.dataset.taiReview);
      if (!item) return;
      const choice = Number(button.dataset.answer);
      const correct = choice === item.correct;
      area.querySelectorAll(`[data-tai-review="${item.id}"]`).forEach((answer, index) => {
        answer.disabled = true;
        if (index === item.correct) answer.classList.add('correct');
        else if (index === choice) answer.classList.add('incorrect');
      });
      if (correct) {
        current.wrong = current.wrong.filter(question => question.id !== item.id);
        saveState(current);
        $(`#tai-review-${item.id}`).innerHTML = '<p class="feedback good">¡Bien! Pregunta repasada y retirada de pendientes.</p>';
        setTimeout(renderReview, 700);
      } else {
        $(`#tai-review-${item.id}`).innerHTML = '<p class="feedback bad">Revisa la opción correcta y vuelve a intentarlo.</p>';
      }
    }));
  }

  document.querySelectorAll('[data-tai-view]').forEach(button => button.addEventListener('click', () => showView(button.dataset.taiView)));
  document.querySelectorAll('[data-tai-go]').forEach(button => button.addEventListener('click', () => showView(button.dataset.taiGo)));
  $('#opposition-switch-tai').addEventListener('change', event => {
    const destinations = {
      gva: 'index.html', 'admin-gva': 'admin-gva.html', age: 'age.html',
      'admin-age': 'admin-age.html', valencia: 'valencia.html',
      'gsi-age': 'gsi-age.html', 'tai-age': 'tai-age.html'
    };
    window.location.href = destinations[event.target.value];
  });
  $('#tai-start-test').addEventListener('click', startTest);

  renderStructure();
  renderTopics();
  renderAudioList();
  renderExams();
  renderTestSelect();
  renderStats();
})();
