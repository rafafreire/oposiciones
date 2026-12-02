(() => {
  const DATA = window.taiAgeData;
  const $ = selector => document.querySelector(selector);
  const PROGRESS_KEY = 'opogva-progress-tai-age-v1';
  const topics = DATA.blocks.flatMap(block => block.topics.map(topic => ({ ...topic, blockId: block.id, blockTitle: block.title })));
  let activeFilter = 'all';
  let quiz = { questions: [], index: 0, right: 0, wrong: 0 };
  let officialBankPromise = null;

  function officialExamPath(year) {
    return `OPOSICIONES/TAI AGE/EXAMENES/JSON/EXAMEN_TAIAGE_${year}.json`;
  }

  function normalizeOfficialQuestion(record, year, index) {
    const rawOptions = record.opciones || {};
    const normalizedOptions = ['A', 'B', 'C', 'D'].map(letter =>
      record.opciones?.[letter] ?? record.opciones?.[letter.toLowerCase()] ?? ''
    );
    const rawAnswer = record.respuesta_correcta ?? record.respuesta_correcta?.toString();
    const answer = String(rawAnswer || '').trim().toUpperCase();
    const correct = ['A', 'B', 'C', 'D'].includes(answer) ? answer.charCodeAt(0) - 65 : null;
    const topicNumber = Number(record.tema_numero);
    const questionText = `${record.pregunta || record.enunciado || ''} ${record.explicacion || record.texto_respuesta_correcta || ''}`;
    const articleMatch = questionText.match(/(?:art(?:ículo)?\.?\s*)(\d+(?:\.\d+)*)/i);
    const lawMatch = questionText.match(/(?:Ley|Ley Orgánica|Real Decreto Legislativo|Reglamento)\s+(?:Orgánica\s+)?(?:n(?:ú|u)mero\s+)?(?:\d{1,4}\/\d{4})/i);
    const studyReference = articleMatch
      ? `${lawMatch ? `${lawMatch[0]} · ` : 'Constitución Española · '}Artículo ${articleMatch[1]}`
      : '';
    return {
      id: `tai-official-${year}-${record.numero ?? record.id ?? index}`,
      q: record.pregunta || record.enunciado || 'Enunciado no disponible',
      opts: normalizedOptions,
      correct,
      why: record.explicacion || record.texto_respuesta_correcta || (record.anulada ? 'Pregunta anulada.' : 'Consulta la plantilla oficial para confirmar la respuesta.'),
      topicNumber: Number.isInteger(topicNumber) && topicNumber >= 1 && topicNumber <= 34 ? topicNumber : null,
      topicTitle: record.seccion || `Convocatoria ${year}`,
      source: officialExamPath(year),
      year,
      questionNumber: record.numero ?? null,
      studyReference,
      annulled: answer === 'ANULADA' || record.anulada === true || record.respuesta_correcta == null
    };
  }

  async function loadOfficialBank(year) {
    if (!officialBankPromise) {
      officialBankPromise = {};
    }
    if (officialBankPromise[year]) return officialBankPromise[year];
    const response = await fetch(officialExamPath(year), { cache: 'no-store' });
    if (!response.ok) throw new Error(`No se pudo cargar el examen de ${year}`);
    const data = await response.json();
    const records = Array.isArray(data) ? data : (Array.isArray(data.preguntas) ? data.preguntas : []);
    officialBankPromise[year] = records
      .map((record, index) => normalizeOfficialQuestion(record, year, index))
      .filter(record => record.opts.every(option => option) && !record.annulled);
    return officialBankPromise[year];
  }

  async function loadAllOfficialBanks() {
    const banks = await Promise.all(DATA.exams.map(exam => loadOfficialBank(exam.year).catch(error => {
      console.error(error);
      return [];
    })));
    return banks.flat();
  }

  const taiStudyArticleCache = new Map();

  window.getTaiStudyArticleText = async function(topicNumber, reference) {
    const topic = topics.find(item => item.n === Number(topicNumber));
    if (!topic) return '';
    let markdown = taiStudyArticleCache.get(topicNumber);
    if (!markdown) {
      const response = await fetch(topic.path, { cache: 'no-store' });
      if (!response.ok) throw new Error(`No se pudo cargar el tema ${topicNumber}`);
      markdown = await response.text();
      taiStudyArticleCache.set(topicNumber, markdown);
    }

    const articleMatch = String(reference || '').match(/art(?:ículo)?\.?\s*(\d+(?:\.\d+)*)/i);
    if (!articleMatch) return '';
    const requested = articleMatch[1];
    const lines = markdown.split(/\r?\n/);
    const start = lines.findIndex(line => {
      const match = line.match(/^Art(?:ículo)?\.?\s*(\d+(?:\.\d+)*)\b/i);
      return match && match[1] === requested;
    });
    if (start < 0) return '';

    let end = lines.findIndex((line, index) =>
      index > start && /^Art(?:ículo)?\.?\s*\d+(?:\.\d+)*\b/i.test(line)
    );
    if (end < 0) end = lines.findIndex((line, index) =>
      index > start && /^(?:Elegir cuántas|Hacer test|Configurar|Escuchar|Subir|CE$|LO\s)/i.test(line)
    );
    if (end < 0) end = Math.min(lines.length, start + 30);

    return lines.slice(start, end)
      .join('\n')
      .replace(/^Art(?:ículo)?\.?\s*\d+(?:\.\d+)*\s*/i, '')
      .replace(/^(?:Elegir cuántas.*|Hacer test.*|Configurar.*|Escuchar.*|Subir.*)$/gim, '')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  };

  async function refreshTopicQuestionCounts() {
    try {
      const bank = await loadAllOfficialBanks();
      document.querySelectorAll('[data-tai-practice-count]').forEach(element => {
        const topicNumber = Number(element.dataset.taiPracticeCount);
        const count = bank.filter(question => question.topicNumber === topicNumber).length;
        element.textContent = count ? `Preguntas · ${count} ↗` : 'Preguntas ↗';
      });
      document.querySelectorAll('#tai-test-topic option[value^="topic-"]').forEach(option => {
        const topicNumber = Number(option.value.slice(6));
        const count = bank.filter(question => question.topicNumber === topicNumber).length;
        const label = option.textContent.replace(/ · \d+ oficiales$/, '');
        option.textContent = `${label}${count ? ` · ${count} oficiales` : ''}`;
      });
      document.querySelectorAll('#tai-test-topic option[value^="block-"]').forEach(option => {
        const blockId = option.value.slice(6);
        const topicNumbers = new Set(topics.filter(topic => topic.blockId === blockId).map(topic => topic.n));
        const count = bank.filter(question => topicNumbers.has(question.topicNumber)).length;
        option.textContent = `${option.textContent.replace(/ · \d+ oficiales$/, '')}${count ? ` · ${count} oficiales` : ''}`;
      });
    } catch (error) {
      console.error('No se pudieron recopilar las preguntas por tema.', error);
    }
  }

  async function exportTaiQuestionBank(format, scope, topicNumber, statusNode) {
    if (statusNode) statusNode.textContent = 'Preparando preguntas...';
    const bank = (await Promise.all(DATA.exams.map(exam => loadOfficialBank(exam.year)))).flat();
    const records = scope === 'topic'
      ? bank.filter(question => question.topicNumber === Number(topicNumber))
      : bank;
    const topic = topics.find(item => item.n === Number(topicNumber));
    const title = scope === 'topic' && topic
      ? `Tema ${String(topic.n).padStart(2, '0')} — ${topic.title}`
      : 'Banco de preguntas — TAI AGE';
    const filename = scope === 'topic'
      ? `OpoTAI-tema-${String(topicNumber).padStart(2, '0')}-preguntas`
      : 'OpoTAI-preguntas-examenes';
    const answerFor = question => question.correct === null
      ? 'Anulada'
      : String.fromCharCode(65 + question.correct);
    const plain = value => String(value ?? '').replace(/\[\[HIGHLIGHT\]\]|\[\[\/HIGHLIGHT\]\]/g, '').trim();
    const markdown = [`# ${title}`, '', `${records.length} preguntas oficiales.`, ''];
    const text = [title.toUpperCase(), '', `${records.length} preguntas oficiales.`, ''];
    const html = [];

    records.forEach(question => {
      const questionTitle = `Pregunta ${question.questionNumber || ''} · ${question.year}`;
      const options = question.opts.map((option, index) => [String.fromCharCode(65 + index), plain(option)]);
      const studyReference = question.studyReference || 'Sin referencia de artículo';
      markdown.push(`## ${questionTitle}`, '', plain(question.q), '', ...options.map(([letter, option]) => `- **${letter}:** ${option}`), '', `**Respuesta correcta:** ${answerFor(question)}`, '', `**Explicación:** ${plain(question.why)}`, '', `**Artículo o apartado para estudiar:** ${studyReference}`, '');
      text.push('', questionTitle, plain(question.q), ...options.map(([letter, option]) => `${letter}) ${option}`), '', `Respuesta correcta: ${answerFor(question)}`, `Explicación: ${plain(question.why)}`, `Artículo o apartado para estudiar: ${studyReference}`, '-'.repeat(72));
      html.push(`<article><h2>${escapeHtml(questionTitle)}</h2><p>${escapeHtml(question.q)}</p><ul>${options.map(([letter, option]) => `<li><strong>${letter}.</strong> ${escapeHtml(option)}</li>`).join('')}</ul><p><strong>Respuesta correcta:</strong> ${escapeHtml(answerFor(question))}</p><p><strong>Explicación:</strong> ${escapeHtml(question.why)}</p><p><strong>Artículo o apartado para estudiar:</strong> ${escapeHtml(studyReference)}</p></article>`);
    });

    let content;
    let mime;
    let extension;
    if (format === 'md') {
      content = markdown.join('\n');
      mime = 'text/markdown;charset=utf-8';
      extension = 'md';
    } else if (format === 'txt') {
      content = `\uFEFF${text.join('\n')}`;
      mime = 'text/plain;charset=utf-8';
      extension = 'txt';
    } else if (format === 'doc') {
      content = `\uFEFF<!doctype html><html lang="es"><head><meta charset="utf-8"><title>${escapeHtml(title)}</title><style>body{font:11pt/1.5 Arial,sans-serif;color:#222}h1{font-size:20pt}article{margin:18px 0 25px;page-break-inside:avoid}li{margin:4px 0}</style></head><body><h1>${escapeHtml(title)}</h1>${html.join('')}</body></html>`;
      mime = 'application/msword;charset=utf-8';
      extension = 'doc';
    } else {
      throw new Error('Formato de exportación no válido.');
    }

    const url = URL.createObjectURL(new Blob([content], { type: mime }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `${filename}.${extension}`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    if (statusNode) statusNode.textContent = `${records.length} preguntas preparadas.`;
  }

  window.exportTaiQuestionBank = exportTaiQuestionBank;

  async function openTopicOfficialQuestions(topicNumber) {
    const topic = topics.find(item => item.n === topicNumber);
    const popup = window.open('', '_blank');
    if (!popup) {
      alert('El navegador ha bloqueado la ventana. Permite las ventanas emergentes para ver las preguntas.');
      return;
    }

    popup.document.open();
    popup.document.write(`<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Preguntas · Tema ${String(topicNumber).padStart(2, '0')}</title><style>
      *{box-sizing:border-box}body{margin:0;background:#f5f7f2;color:#263328;font:15px/1.65 system-ui,-apple-system,"Segoe UI",sans-serif}.bar{position:sticky;top:0;z-index:10;background:#fff;border-bottom:1px solid #e5ebe3;padding:10px max(18px,calc((100vw - 900px)/2));display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;color:#55705a;font-size:12px}.bar button{border:1px solid #dce8da;background:#f5f8f3;color:#286342;border-radius:7px;padding:8px 11px;font-weight:600;cursor:pointer}main{max-width:900px;margin:30px auto;padding:0 18px 50px}.eyebrow{color:#718071;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase}h1{font-size:30px;line-height:1.2;margin:6px 0}header p:last-child{color:#718071}.question{background:#fff;border:1px solid #e5ebe3;border-radius:12px;padding:20px;margin:12px 0}.meta{font-size:10px;color:#718071;letter-spacing:.5px}.question h2{font-size:16px;line-height:1.5;margin:10px 0 14px}.options{list-style:none;padding:0;margin:0;display:grid;gap:7px}.options li{padding:10px 12px;border:1px solid #e7ebe4;border-radius:8px}.letter{display:inline-grid;place-items:center;width:22px;height:22px;margin-right:7px;border-radius:6px;background:#f0f5ee;color:#34764d;font-weight:700;font-size:11px}.answer{margin-top:12px;border-top:1px solid #eff1ec;padding-top:10px}.answer summary{cursor:pointer;color:#286342;font-size:12px;font-weight:700}.answer p{margin:8px 0 0;font-size:13px;color:#566256}.empty{padding:16px;background:#fff5ee;border-radius:9px;color:#805b34}.study-reference{display:block;width:100%;margin-top:12px;padding:10px 12px;border:1px solid #dce8da;border-left:3px solid #78a47b;border-radius:7px;background:#f1f6ef;color:#405943;text-align:left;font:inherit;cursor:pointer}.study-reference strong{display:block;color:#286342;font-size:10px;text-transform:uppercase;letter-spacing:.45px}.study-reference small{display:block;margin-top:4px;color:#708572;font-size:10px}.study-reference:hover{background:#e9f2e8}.article-tooltip{position:fixed;z-index:20;max-width:calc(100vw - 24px);max-height:min(60vh,520px);overflow:auto;padding:14px 16px;border:1px solid #cbdcc9;border-radius:10px;background:#fff;box-shadow:0 10px 32px #2633282b;color:#334336;font-size:13px;line-height:1.65}.article-tooltip[hidden]{display:none}.article-tooltip>strong{display:block;margin-bottom:8px;color:#286342;font-size:12px}.article-tooltip p{margin:7px 0}.question-export-tools{display:flex;align-items:end;gap:9px;flex-wrap:wrap;margin:0}.question-export-tools label{display:grid;gap:4px;color:#6d7b6e;font-size:10px}.question-export-tools select,.question-export-tools button{min-height:36px;border:1px solid #dce8da;border-radius:7px;background:#f5f8f3;color:#286342;padding:7px 10px;font:600 11px system-ui}.question-export-tools button{cursor:pointer}.question-export-tools button:disabled{opacity:.55;cursor:wait}#question-export-status{min-height:17px;color:#708572;font-size:10px}@media(max-width:600px){.bar{padding:10px 12px}.question-export-tools{order:3;width:100%}main{margin:20px auto;padding:0 12px 35px}h1{font-size:24px}.question{padding:15px}}
    </style></head><body><div class="bar"><span>OpoTAI · Preguntas del temario</span><div class="question-export-tools"><label>Contenido<select id="question-export-scope"><option value="topic">Este tema</option><option value="all">Todo el temario</option></select></label><label>Formato<select id="question-export-format"><option value="md">Markdown (.md)</option><option value="doc">Word (.doc)</option><option value="txt">Texto (.txt)</option></select></label><button type="button" id="question-export-submit">Exportar</button></div><button onclick="if(window.opener&&!window.opener.closed){window.opener.focus();window.close()}else{window.close()}">Volver al temario</button></div><main><header><p class="eyebrow">BLOQUE ${escapeHtml(topic?.blockId || '')} · Tema ${String(topicNumber).padStart(2, '0')}</p><h1>${escapeHtml(topic?.title || `Tema ${topicNumber}`)}</h1><p id="status">Recopilando preguntas oficiales de todos los exámenes...</p><p id="question-export-status" aria-live="polite"></p></header><div id="questions"></div></main></body></html>`);
    popup.document.close();
    const exportButton = popup.document.querySelector('#question-export-submit');
    exportButton?.addEventListener('click', () => {
      const format = popup.document.querySelector('#question-export-format').value;
      const scope = popup.document.querySelector('#question-export-scope').value;
      const status = popup.document.querySelector('#question-export-status');
      const exportTask = popup.opener?.exportTaiQuestionBank?.(format, scope, topicNumber, status);
      if (!exportTask?.finally) {
        if (status) status.textContent = 'No se pudo iniciar la exportación.';
        return;
      }
      exportButton.disabled = true;
      exportTask.catch(error => {
        console.error('No se pudieron exportar las preguntas TAI.', error);
        if (status) status.textContent = error.message;
      }).finally(() => { exportButton.disabled = false; });
    });

    try {
      const bank = await loadAllOfficialBanks();
      const questions = bank.filter(question => question.topicNumber === topicNumber);
      const status = popup.document.querySelector('#status');
      const container = popup.document.querySelector('#questions');
      if (!status || !container) return;
      status.textContent = `${questions.length} pregunta${questions.length === 1 ? '' : 's'} oficial${questions.length === 1 ? '' : 'es'} de todos los exámenes disponibles`;
      if (!questions.length) {
        container.innerHTML = '<p class="empty">Todavía no hay preguntas oficiales asignadas a este tema.</p>';
        return;
      }
      container.innerHTML = questions
        .sort((first, second) => Number(first.year) - Number(second.year))
        .map((question, index) => {
          const options = question.opts.map((option, optionIndex) => `<li><span class="letter">${String.fromCharCode(65 + optionIndex)}</span>${escapeHtml(option)}</li>`).join('');
          const answerLetter = question.correct === null ? 'Anulada' : String.fromCharCode(65 + question.correct);
          const explanation = question.why ? `<p>${escapeHtml(question.why)}</p>` : '';
          const originalNumber = question.questionNumber ? ` · Pregunta ${escapeHtml(question.questionNumber)}` : '';
          const studyReference = question.studyReference
            ? `<button type="button" class="study-reference" data-tai-study-article="${escapeHtml(question.studyReference)}" aria-haspopup="true"><strong>Artículo para estudiar:</strong>${escapeHtml(question.studyReference)}<small>Pulsar para leerlo</small></button>`
            : '';
          return `<article class="question"><div class="meta">${escapeHtml(question.year)} · ${escapeHtml(question.topicTitle)}${originalNumber}</div><h2>${escapeHtml(question.q)}</h2><ul class="options">${options}</ul>${studyReference}<details class="answer"><summary>Ver respuesta y explicación</summary><p><strong>Respuesta correcta: ${escapeHtml(answerLetter)}</strong></p>${explanation}</details></article>`;
        }).join('');

      const tooltip = popup.document.createElement('aside');
      tooltip.className = 'article-tooltip';
      tooltip.setAttribute('role', 'tooltip');
      tooltip.hidden = true;
      popup.document.body.appendChild(tooltip);

      let hideTimer;
      let activeButton = null;
      const hideTooltip = () => {
        popup.clearTimeout(hideTimer);
        hideTimer = popup.setTimeout(() => {
          tooltip.hidden = true;
          activeButton?.setAttribute('aria-expanded', 'false');
        }, 120);
      };
      const showTooltip = async button => {
        activeButton = button;
        popup.clearTimeout(hideTimer);
        tooltip.hidden = false;
        tooltip.replaceChildren();
        const title = popup.document.createElement('strong');
        title.textContent = button.dataset.taiStudyArticle;
        tooltip.appendChild(title);
        const loading = popup.document.createElement('p');
        loading.textContent = 'Cargando el texto del artículo…';
        tooltip.appendChild(loading);

        try {
          const text = await popup.opener?.getTaiStudyArticleText?.(topicNumber, button.dataset.taiStudyArticle) || '';
          loading.remove();
          if (!text) {
            const empty = popup.document.createElement('p');
            empty.textContent = 'No se ha encontrado el texto literal de este artículo en el tema.';
            tooltip.appendChild(empty);
          } else {
            text.split(/\n{2,}/).forEach(part => {
              const paragraph = popup.document.createElement('p');
              paragraph.textContent = part.trim();
              tooltip.appendChild(paragraph);
            });
          }
        } catch {
          loading.remove();
          const error = popup.document.createElement('p');
          error.textContent = 'No se pudo cargar el texto del artículo.';
          tooltip.appendChild(error);
        }

        const rect = button.getBoundingClientRect();
        const width = Math.min(480, popup.innerWidth - 24);
        tooltip.style.width = `${width}px`;
        tooltip.style.left = `${Math.max(12, Math.min(rect.left, popup.innerWidth - width - 12))}px`;
        tooltip.style.top = `${Math.max(12, Math.min(rect.bottom + 8, popup.innerHeight - tooltip.offsetHeight - 12))}px`;
        button.setAttribute('aria-expanded', 'true');
      };

      container.querySelectorAll('[data-tai-study-article]').forEach(button => {
        button.addEventListener('mouseenter', () => showTooltip(button));
        button.addEventListener('mouseleave', hideTooltip);
        button.addEventListener('focus', () => showTooltip(button));
        button.addEventListener('blur', hideTooltip);
        button.addEventListener('click', () => showTooltip(button));
      });
      tooltip.addEventListener('mouseenter', () => popup.clearTimeout(hideTimer));
      tooltip.addEventListener('mouseleave', hideTooltip);
      popup.document.addEventListener('keydown', event => {
        if (event.key === 'Escape') hideTooltip();
      });
    } catch (error) {
      console.error('No se pudieron abrir las preguntas oficiales del tema.', error);
      const status = popup.document.querySelector('#status');
      const container = popup.document.querySelector('#questions');
      if (status) status.textContent = 'No se pudieron cargar las preguntas.';
      if (container) container.innerHTML = '<p class="empty">Comprueba que los archivos JSON están disponibles y vuelve a intentarlo desde un servidor web.</p>';
    }
  }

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

  function cleanStudyText(line) {
    return line
      .replace(/^\s*(?:[-*+]|\d+\.)\s+/, '')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/[*_`>#]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function studySections(markdown, topic) {
    const sections = [];
    let current = null;
    const ignored = /^(?:escuchar|configurar|subir|elegir cuántas|hacer test|actualizado a?\b|temario de este tema actualizado\b|regístrate para recibir actualizaciones\b|\d+\s+(?:ley|art[ií]culos?)\b|\d+\s+de\s+\d+\s+art[ií]culos?\b|aa$|ce$)/i;
    const isHeading = line => {
      if (line.length < 9 || line.length > 90 || ignored.test(line)) return false;
      if (/\t|\|/.test(line)) return false;
      return /^#{1,6}\s+/.test(line)
        || /^(?:art(?:ículo)?\.?\s*\d+|título\b|capítulo\b|sección\b|parte\b|estructura(?:\s|$))/i.test(line)
        || (/^[A-ZÁÉÍÓÚÜÑ0-9][A-ZÁÉÍÓÚÜÑ0-9 .,:;()/-]{7,}$/.test(line) && !/[,.!?;]$/.test(line))
        || (line.length <= 70 && /^[A-ZÁÉÍÓÚÜÑ]/.test(line) && !/[.,!?;:]$/.test(line) && !/\b(?:y|o|de|a|el|la|los|las|un|una|en|por|con)$/i.test(line));
    };

    markdown.split(/\r?\n/).forEach(rawLine => {
      const line = cleanStudyText(rawLine);
      if (!line || ignored.test(line) || /^tema\s+\d+\s*:/i.test(line)) return;
      if (isHeading(rawLine.trim())) {
        const title = cleanStudyText(rawLine.replace(/^#{1,6}\s+/, ''));
        if (title) {
          current = { title, text: [] };
          sections.push(current);
        }
      } else if (current && current.text.join(' ').length < 520) {
        current.text.push(line);
      }
    });

    const useful = sections.filter(section =>
      section.text.join(' ').trim().length >= 30
      || /^(?:título|capítulo|sección|parte|estructura)\b/i.test(section.title)
    );
    const seen = new Set();
    const unique = useful.filter(section => {
      const key = section.title.toLowerCase().replace(/[.,:;()]/g, '').replace(/\s+/g, ' ').trim();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
    if (unique.length) return unique.slice(0, 40);

    const excerpt = markdown.split(/\r?\n/)
      .map(cleanStudyText)
      .filter(line => line && !ignored.test(line) && !/^tema\s+\d+\s*:/i.test(line))
      .join(' ')
      .slice(0, 520);
    return [{ title: topic.title, text: excerpt ? [excerpt] : [] }];
  }

  function openTopicStudyPage(topic, mode) {
    const popup = window.open('', '_blank');
    if (!popup) {
      alert('El navegador ha bloqueado la ventana. Permite las ventanas emergentes para abrir este material.');
      return;
    }

    popup.document.write('<!doctype html><html lang="es"><meta charset="utf-8"><title>Abriendo material…</title><p style="font:16px sans-serif;padding:24px">Cargando los apuntes del tema…</p></html>');
    fetch(topic.path)
      .then(response => {
        if (!response.ok) throw new Error(`No se pudo cargar el archivo (${response.status})`);
        return response.text();
      })
      .then(markdown => {
        const sections = studySections(markdown, topic);
        const content = sections.map((section, index) => `<article class="section"><span>${String(index + 1).padStart(2, '0')}</span><div><h2>${escapeHtml(section.title)}</h2>${mode === 'summary' && section.text.length ? `<p>${escapeHtml(section.text.join(' ').slice(0, 420))}</p>` : ''}</div></article>`).join('');
        const heading = mode === 'outline' ? 'Esquema' : 'Resumen';
        popup.document.open();
        popup.document.write(`<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${heading} · Tema ${String(topic.n).padStart(2, '0')}</title><style>*{box-sizing:border-box}body{margin:0;background:#f5f7f2;color:#263328;font:15px/1.65 system-ui,-apple-system,"Segoe UI",sans-serif}main{max-width:900px;margin:32px auto;padding:0 20px 48px}.panel{background:#fff;border:1px solid #e3eae1;border-radius:14px;padding:22px;margin-bottom:14px}.eyebrow{margin:0 0 7px;color:#718879;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase}h1{margin:0;color:#173d2e;font-size:clamp(24px,4vw,34px);line-height:1.25}.subtitle{margin:8px 0 0;color:#66776b;font-size:13px}.sections{display:grid;gap:9px}.section{display:flex;gap:13px;align-items:flex-start;padding:15px;border:1px solid #e5ebe3;border-radius:11px;background:#fff}.section>span{display:grid;place-items:center;flex:none;width:30px;height:30px;border-radius:9px;background:#edf5ee;color:#286342;font-size:11px;font-weight:700}.section h2{margin:2px 0 5px;color:#245c43;font-size:15px;line-height:1.4}.section p{margin:0;color:#4f6053;font-size:13px}.note{margin-top:15px;color:#758378;font-size:12px}@media(max-width:600px){main{margin:18px auto;padding:0 12px 30px}.panel{padding:17px}.section{padding:12px}}</style></head><body><main><header class="panel"><p class="eyebrow">${heading} · TEMA ${String(topic.n).padStart(2, '0')}</p><h1>${escapeHtml(topic.title)}</h1><p class="subtitle">${mode === 'outline' ? 'Apartados detectados en los apuntes del tema.' : 'Puntos clave extraídos de los apuntes del tema.'}</p></header><div class="sections">${content}</div><p class="note">Material de orientación generado a partir de los apuntes locales; consulta el tema completo para estudiar todos los detalles.</p></main></body></html>`);
        popup.document.close();
      })
      .catch(error => {
        console.error('No se pudo cargar el material del tema TAI.', error);
        popup.document.open();
        popup.document.write(`<!doctype html><html lang="es"><meta charset="utf-8"><title>Error al cargar el material</title><p style="font:16px/1.5 sans-serif;padding:24px">No se pudo cargar el material de este tema. Comprueba que la página se ha abierto desde un servidor web y vuelve a intentarlo.</p></html>`);
        popup.document.close();
      });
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
      const ratingLabel = ['', 'Inicial', 'Básico', 'En progreso', 'Buen dominio', 'Lo domino'][Number(progress.rating)] || 'Sin valorar';
      const url = encodeURI(topic.path);
      return `<details class="topic-card">
        <summary><span class="topic-number">${String(topic.n).padStart(2, '0')}</span><span class="topic-title"><small>BLOQUE ${escapeHtml(topic.blockId)} · ${escapeHtml(topic.blockTitle).toUpperCase()}</small><strong>${escapeHtml(topic.title)}</strong></span><span class="topic-state ${progress.status === 'done' ? 'is-done' : ''}">${label} · ${escapeHtml(ratingLabel)}</span></summary>
        <div class="topic-body"><p>Apuntes completos disponibles en el archivo Markdown del tema.</p>
          <div class="study-controls"><label>Progreso<select data-tai-status="${topic.n}"><option value="pending" ${progress.status === 'pending' ? 'selected' : ''}>Pendiente</option><option value="progress" ${progress.status === 'progress' ? 'selected' : ''}>En curso</option><option value="done" ${progress.status === 'done' ? 'selected' : ''}>Estudiado</option></select></label>
          <label>Autoevaluación<select data-tai-rating="${topic.n}"><option value="0" ${!progress.rating ? 'selected' : ''}>Sin valorar</option>${[1, 2, 3, 4, 5].map(rating => `<option value="${rating}" ${Number(progress.rating) === rating ? 'selected' : ''}>${rating} · ${['', 'Inicial', 'Básico', 'En progreso', 'Buen dominio', 'Lo domino'][rating]}</option>`).join('')}</select></label></div>
          <div class="gva-study-checks"><label class="study-check"><input type="checkbox" data-tai-read="${topic.n}" ${progress.read ? 'checked' : ''}><span>He leído el tema</span></label><label class="study-check"><input type="checkbox" data-tai-complete="${topic.n}" ${progress.status === 'done' ? 'checked' : ''}><span>Temario completado</span></label></div>
          <div class="gva-topic-actions"><button type="button" class="secondary-button" data-tai-outline="${topic.n}">Esquema ↗</button><button type="button" class="secondary-button" data-tai-summary="${topic.n}">Resumen ↗</button><button type="button" class="secondary-button" data-tai-practice="${topic.n}" data-tai-practice-count="${topic.n}">Preguntas ↗</button>${topic.n === 1 ? '<a class="secondary-button" href="ilustraciones-constitucion.html" target="_blank" rel="noopener">Ilustraciones ↗</a>' : ''}<a class="secondary-button" href="${url}" target="_blank" rel="noopener">Tema completo ↗</a></div>
        </div>
      </details>`;
    }).join('');
    renderFilters();

    $('#tai-topic-list').querySelectorAll('[data-tai-status], [data-tai-rating], [data-tai-read], [data-tai-complete]').forEach(control => {
      control.addEventListener('change', () => {
        const number = Number(control.dataset.taiStatus || control.dataset.taiRating || control.dataset.taiRead || control.dataset.taiComplete);
        const updated = state();
        updated.topicProgress[number] = {
          ...topicProgress(updated, number),
          ...(control.dataset.taiStatus ? { status: control.value } : {}),
          ...(control.dataset.taiRating ? { rating: Number(control.value) } : {}),
          ...(control.dataset.taiRead ? { read: control.checked } : {}),
          ...(control.dataset.taiComplete ? { status: control.checked ? 'done' : 'progress' } : {})
        };
        saveState(updated);
        renderTopics(activeFilter);
      });
    });
    $('#tai-topic-list').querySelectorAll('[data-tai-outline], [data-tai-summary]').forEach(button => button.addEventListener('click', () => {
      const topic = topics.find(item => item.n === Number(button.dataset.taiOutline || button.dataset.taiSummary));
      if (topic) openTopicStudyPage(topic, button.dataset.taiOutline ? 'outline' : 'summary');
    }));
    $('#tai-topic-list').querySelectorAll('[data-tai-practice]').forEach(button => button.addEventListener('click', () => {
        openTopicOfficialQuestions(Number(button.dataset.taiPractice));
    }));
    refreshTopicQuestionCounts();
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
      <button type="button" class="primary-button" data-tai-exam-test="${exam.year}" style="margin-top:14px">Hacer test de ${exam.year} →</button>
    </article>`).join('');
    document.querySelectorAll('[data-tai-exam-test]').forEach(button => button.addEventListener('click', () => {
      showView('test');
      $('#tai-test-topic').value = `year-${button.dataset.taiExamTest}`;
      startTest();
    }));
  }

  function renderTestSelect() {
    $('#tai-test-topic').innerHTML = '<option value="all-official">Banco oficial completo · todos los años</option><option value="all">Preguntas didácticas por tema · 34 preguntas</option>'
      + `<optgroup label="Exámenes oficiales">${DATA.exams.map(exam => `<option value="year-${exam.year}">Convocatoria ${exam.year}</option>`).join('')}</optgroup>`
      + DATA.blocks.map(block => `<optgroup label="Bloque ${escapeHtml(block.id)} · ${escapeHtml(block.title)}"><option value="block-${escapeHtml(block.id)}">Todo el bloque · ${block.topics.length} preguntas</option>${block.topics.map(topic => `<option value="topic-${topic.n}">Tema ${String(topic.n).padStart(2, '0')} · ${escapeHtml(topic.title)}</option>`).join('')}</optgroup>`).join('');
    refreshTopicQuestionCounts();
  }

  function shuffle(items) {
    const shuffled = [...items];
    for (let index = shuffled.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
    }
    return shuffled;
  }

  async function startTest() {
    const selection = $('#tai-test-topic').value;
    const size = $('#tai-test-size').value;
    let pool;
    if (selection === 'all-official') {
      pool = await loadAllOfficialBanks();
    } else if (selection.startsWith('year-')) {
      pool = await loadOfficialBank(selection.slice(5));
    } else {
      pool = topics.flatMap(topic => topic.qs.map((item, index) => ({
        ...item,
        id: `tai-${topic.n}-${index}`,
        topicNumber: topic.n,
        topicTitle: topic.title,
        source: topic.path
      })));
      if (selection.startsWith('topic-')) {
        const topicNumber = Number(selection.slice(6));
        const official = (await loadAllOfficialBanks()).filter(item => item.topicNumber === topicNumber);
        pool = official.length ? official : pool.filter(item => item.topicNumber === topicNumber);
      } else if (selection.startsWith('block-')) {
        const blockId = selection.slice(6);
        const official = (await loadAllOfficialBanks()).filter(item =>
          topics.find(topic => topic.n === item.topicNumber)?.blockId === blockId
        );
        pool = official.length ? official : pool.filter(item =>
          topics.find(topic => topic.n === item.topicNumber)?.blockId === blockId
        );
      }
    }
    if (!pool.length) {
      $('#tai-quiz-source').innerHTML = '<span>No se pudieron cargar preguntas oficiales</span>';
      $('#tai-quiz-area').innerHTML = '<div class="empty-review panel"><h2>No hay preguntas disponibles</h2><p>Comprueba que los archivos JSON estén publicados y vuelve a intentarlo desde un servidor web.</p></div>';
      return;
    }
    quiz = { questions: shuffle(pool).slice(0, size === 'all' ? pool.length : Number(size)), index: 0, right: 0, wrong: 0 };
    const officialMode = selection === 'all-official' || selection.startsWith('year-') || (selection.startsWith('topic-') && quiz.questions.some(question => question.year));
    $('#tai-quiz-source').innerHTML = `<span>${officialMode ? 'Banco oficial TAI · respuestas de plantilla' : 'Banco didáctico'} · ${quiz.questions.length} pregunta${quiz.questions.length === 1 ? '' : 's'}${officialMode ? '' : ' · no oficial'}</span>`;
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
      <div class="quiz-meta"><span>${item.topicNumber ? `TEMA ${String(item.topicNumber).padStart(2, '0')} · ` : ''}${escapeHtml(item.topicTitle)} · ${quiz.index + 1} / ${quiz.questions.length}</span><span>${item.year ? `EXAMEN OFICIAL ${item.year}` : 'PREGUNTA DE PRÁCTICA'}</span></div>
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
