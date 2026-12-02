(() => {
  const content = document.getElementById('reader-content');
  const errorMessage = document.getElementById('reader-error');
  const titleLabel = document.getElementById('reader-title');
  const examQuestionCache = new Map();

  function showError(message) {
    errorMessage.textContent = message;
    errorMessage.hidden = false;
    content.replaceChildren();
  }

  function findTopic(number) {
    let nextNumber = 1;
    for (const block of window.gsiAgeData.blocks) {
      for (let index = 0; index < block.topics.length; index++) {
        if (nextNumber === number) {
          return {
            block,
            title: block.topics[index],
            path: `OPOSICIONES/GSI AGE/TEMARIO/BLOQUE ${block.id}/TEMA ${String(number).padStart(2, '0')}.md`
          };
        }
        nextNumber++;
      }
    }
    return null;
  }

  function escapeHtml(text) {
    return String(text ?? '').replace(/[&<>"']/g, character => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[character]));
  }

  function questionArticleReference(question) {
    const text = `${question.pregunta || ''} ${question.explicacion || ''}`;
    const article = text.match(/art(?:ículo)?\.?\s*(\d+(?:\.\d+)*)/i);
    if (!article) return '';
    const law = text.match(/(?:Constitución(?: Española)?|Ley Orgánica\s+\d{1,4}\/\d{4}|Ley\s+\d{1,4}\/\d{4}|Real Decreto(?: Legislativo)?\s+\d{1,4}\/\d{4}|Reglamento\s+\(UE\)\s+\d{4}\/\d+)/i);
    return `${law?.[0] || 'Artículo'}${law ? ' · ' : ' '}${law ? 'artículo ' : ''}${article[1]}`;
  }

  window.getGsiStudyArticleText = function(reference) {
    const article = String(reference || '').match(/art(?:ículo)?\.?\s*(\d+(?:\.\d+)*)/i);
    if (!article || typeof window.gsiTopicMarkdown !== 'string') return '';
    const numberPattern = new RegExp(`(?:art(?:í|i)culo|art\\.?)\\s*${article[1].replace(/\./g, '\\.')}\\b`, 'i');
    const lines = window.gsiTopicMarkdown.split(/\r?\n/);
    const matchingLines = lines
      .map((line, index) => ({ line: line.trim(), index }))
      .filter(({ line }) => numberPattern.test(line));
    if (!matchingLines.length) return '';
    const { index } = matchingLines[0];
    return lines.slice(Math.max(0, index - 1), Math.min(lines.length, index + 4))
      .map(line => line.replace(/^#{1,6}\s*/, '').replace(/^\s*[-*]\s*/, '').trim())
      .filter(Boolean)
      .join('\n\n');
  };

  async function loadExamQuestions(exam) {
    if (!examQuestionCache.has(exam.year)) {
      examQuestionCache.set(exam.year, fetch(new URL(encodeURI(exam.path), location.href))
        .then(response => {
          if (!response.ok) throw new Error(`No se pudo cargar el examen ${exam.year}: HTTP ${response.status}`);
          return response.json();
        })
        .then(records => {
          if (!Array.isArray(records)) throw new Error(`El examen ${exam.year} tiene un formato no válido.`);
          return records.map(record => ({ ...record, anio: exam.year }));
        })
        .catch(error => {
          examQuestionCache.delete(exam.year);
          throw error;
        }));
    }
    return examQuestionCache.get(exam.year);
  }

  function exportGsiQuestionBank(format, scope, topicNumber, questions, status) {
    const records = scope === 'topic'
      ? questions.filter(question => Number(question.tema_numero) === topicNumber)
      : questions;
    const title = scope === 'topic'
      ? `Preguntas GSI AGE · Tema ${String(topicNumber).padStart(2, '0')}`
      : 'Banco de preguntas GSI AGE';
    const filename = scope === 'topic'
      ? `OpoGSI-tema-${String(topicNumber).padStart(2, '0')}-preguntas`
      : 'OpoGSI-preguntas-examenes';
    const answerOf = question => {
      const answer = String(question.respuesta_correcta || '').trim().toUpperCase();
      return ['A', 'B', 'C', 'D'].includes(answer) ? answer : answer === 'ANULADA' ? 'Anulada' : 'Sin plantilla';
    };
    const markdown = [`# ${title}`, '', `${records.length} preguntas oficiales clasificadas por tema.`, ''];
    const plain = [title, '', `${records.length} preguntas oficiales clasificadas por tema.`, ''];
    const html = [];
    records.forEach(question => {
      const heading = `Examen ${question.anio} · Pregunta ${question.numero}`;
      const options = Object.entries(question.opciones || {});
      markdown.push(`## ${heading}`, '', question.pregunta, '', ...options.map(([letter, text]) => `- **${letter.toUpperCase()}:** ${text}`), '', `**Respuesta correcta:** ${answerOf(question)}`, '', `**Explicación:** ${question.explicacion || 'Sin explicación disponible.'}`, '');
      plain.push('', heading, question.pregunta, ...options.map(([letter, text]) => `${letter.toUpperCase()}) ${text}`), '', `Respuesta correcta: ${answerOf(question)}`, `Explicación: ${question.explicacion || 'Sin explicación disponible.'}`, '-'.repeat(72));
      html.push(`<article><h2>${escapeHtml(heading)}</h2><p>${escapeHtml(question.pregunta)}</p><ul>${options.map(([letter, text]) => `<li><strong>${escapeHtml(letter.toUpperCase())}.</strong> ${escapeHtml(text)}</li>`).join('')}</ul><p><strong>Respuesta correcta:</strong> ${escapeHtml(answerOf(question))}</p><p><strong>Explicación:</strong> ${escapeHtml(question.explicacion || 'Sin explicación disponible.')}</p></article>`);
    });

    let data;
    let mime;
    let extension;
    if (format === 'md') {
      data = markdown.join('\n');
      mime = 'text/markdown;charset=utf-8';
      extension = 'md';
    } else if (format === 'txt') {
      data = `\uFEFF${plain.join('\n')}`;
      mime = 'text/plain;charset=utf-8';
      extension = 'txt';
    } else if (format === 'doc') {
      data = `\uFEFF<!doctype html><html lang="es"><head><meta charset="utf-8"><title>${escapeHtml(title)}</title><style>body{font:11pt/1.5 Arial,sans-serif;color:#222}article{margin:18px 0 25px;page-break-inside:avoid}li{margin:4px 0}</style></head><body><h1>${escapeHtml(title)}</h1>${html.join('')}</body></html>`;
      mime = 'application/msword;charset=utf-8';
      extension = 'doc';
    } else {
      throw new Error('Formato de exportación no válido.');
    }
    const url = URL.createObjectURL(new Blob([data], { type: mime }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `${filename}.${extension}`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    status.textContent = `${records.length} preguntas preparadas.`;
  }

  function openTopicQuestions(number, topic) {
    const popup = window.open('', '_blank');
    if (!popup) {
      alert('El navegador ha bloqueado la ventana. Permite las ventanas emergentes para ver las preguntas.');
      return;
    }
    popup.document.open();
    popup.document.write(`<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Preguntas · GSI AGE · Tema ${String(number).padStart(2, '0')}</title><style>
      *{box-sizing:border-box}body{margin:0;background:#f5f7f2;color:#263328;font:15px/1.65 system-ui,-apple-system,"Segoe UI",sans-serif}.bar{position:sticky;top:0;z-index:10;background:#fff;border-bottom:1px solid #e5ebe3;padding:10px max(18px,calc((100vw - 900px)/2));display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;color:#55705a;font-size:12px}.bar button{border:1px solid #dce8da;background:#f5f8f3;color:#286342;border-radius:7px;padding:8px 11px;font-weight:600;cursor:pointer}.tools{display:flex;align-items:end;gap:9px;flex-wrap:wrap}.tools label{display:grid;gap:4px;color:#6d7b6e;font-size:10px}.tools select,.tools button{min-height:36px;border:1px solid #dce8da;border-radius:7px;background:#f5f8f3;color:#286342;padding:7px 10px;font:600 11px system-ui}.tools button:disabled{opacity:.55;cursor:wait}main{max-width:900px;margin:30px auto;padding:0 18px 50px}.eyebrow{color:#718071;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase}h1{font-size:30px;line-height:1.2;margin:6px 0}header p{color:#718071}.question{background:#fff;border:1px solid #e5ebe3;border-radius:12px;padding:20px;margin:12px 0}.meta{font-size:10px;color:#718071;letter-spacing:.5px}.question h2{font-size:16px;line-height:1.5;margin:10px 0 14px}.options{list-style:none;padding:0;margin:0;display:grid;gap:7px}.options li{padding:10px 12px;border:1px solid #e7ebe4;border-radius:8px}.letter{display:inline-grid;place-items:center;width:22px;height:22px;margin-right:7px;border-radius:6px;background:#f0f5ee;color:#34764d;font-weight:700;font-size:11px}.answer{margin-top:12px;border-top:1px solid #eff1ec;padding-top:10px}.answer summary{cursor:pointer;color:#286342;font-size:12px;font-weight:700}.answer p{font-size:13px;color:#566256}.empty{padding:16px;background:#fff5ee;border-radius:9px;color:#805b34}.study-reference{display:block;width:100%;margin-top:12px;padding:10px 12px;border:1px solid #dce8da;border-left:3px solid #78a47b;border-radius:7px;background:#f1f6ef;color:#405943;text-align:left;font:inherit;cursor:pointer}.study-reference strong{display:block;color:#286342;font-size:10px;text-transform:uppercase;letter-spacing:.45px}.study-reference small{display:block;margin-top:4px;color:#708572;font-size:10px}.article-tooltip{position:fixed;z-index:20;max-width:calc(100vw - 24px);max-height:min(60vh,520px);overflow:auto;padding:14px 16px;border:1px solid #cbdcc9;border-radius:10px;background:#fff;box-shadow:0 10px 32px #2633282b;color:#334336;font-size:13px;line-height:1.65}.article-tooltip[hidden]{display:none}.article-tooltip strong{display:block;margin-bottom:8px;color:#286342;font-size:12px}.article-tooltip p{margin:7px 0}@media(max-width:600px){.bar{padding:10px 12px}.tools{width:100%}main{margin:20px auto;padding:0 12px 35px}h1{font-size:24px}.question{padding:15px}}
    </style></head><body><div class="bar"><span>OpoGSI · Preguntas del temario</span><div class="tools"><label>Contenido<select id="scope"><option value="topic">Este tema</option><option value="all">Todo el banco clasificado</option></select></label><label>Formato<select id="format"><option value="md">Markdown (.md)</option><option value="doc">Word (.doc)</option><option value="txt">Texto (.txt)</option></select></label><button type="button" id="export">Exportar</button></div><button type="button" id="back">Volver al tema</button></div><main><header><p class="eyebrow">BLOQUE ${escapeHtml(topic.block.id)} · Tema ${String(number).padStart(2, '0')}</p><h1>${escapeHtml(topic.title)}</h1><p id="status">Cargando las preguntas clasificadas de los exámenes GSI...</p><p id="export-status" aria-live="polite"></p></header><div id="questions"></div></main></body></html>`);
    popup.document.close();
    popup.document.querySelector('#back').addEventListener('click', () => popup.close());
    popup.document.querySelector('#export').addEventListener('click', () => {
      const status = popup.document.querySelector('#export-status');
      const button = popup.document.querySelector('#export');
      try {
        button.disabled = true;
        exportGsiQuestionBank(popup.document.querySelector('#format').value, popup.document.querySelector('#scope').value, number, popup.gsiQuestions || [], status);
      } catch (error) {
        console.error('No se pudieron exportar las preguntas GSI.', error);
        status.textContent = error.message;
      } finally {
        button.disabled = false;
      }
    });

    const exportButton = popup.document.querySelector('#export');
    exportButton.disabled = true;
    Promise.all(window.gsiAgeData.testExams.map(loadExamQuestions))
      .then(questionSets => {
        if (popup.closed) return;
        const allQuestions = questionSets.flat();
        popup.gsiQuestions = allQuestions.filter(question => Number.isInteger(Number(question.tema_numero)) && Number(question.tema_numero) >= 1 && Number(question.tema_numero) <= 57);
        const questions = popup.gsiQuestions.filter(question => Number(question.tema_numero) === number);
        const status = popup.document.querySelector('#status');
        const container = popup.document.querySelector('#questions');
        status.textContent = `${questions.length} preguntas para este tema · ${popup.gsiQuestions.length} de ${allQuestions.length} preguntas oficiales clasificadas (${allQuestions.length - popup.gsiQuestions.length} sin clasificar automáticamente)`;
        exportButton.disabled = false;
        if (!questions.length) {
          container.innerHTML = '<p class="empty">No se han encontrado preguntas clasificadas para este tema. La clasificación automática puede dejar preguntas sin asignar.</p>';
          return;
        }

        container.innerHTML = questions
          .sort((first, second) => Number(first.anio) - Number(second.anio) || Number(first.numero) - Number(second.numero))
          .map(question => {
            const options = Object.entries(question.opciones || {}).map(([letter, value]) => `<li><span class="letter">${escapeHtml(letter.toUpperCase())}</span>${escapeHtml(value)}</li>`).join('');
            const answer = String(question.respuesta_correcta || '').toUpperCase();
            const answerLabel = ['A', 'B', 'C', 'D'].includes(answer) ? answer : answer === 'ANULADA' ? 'Anulada' : 'Sin plantilla';
            const articleReference = questionArticleReference(question);
            const reference = articleReference
              ? `<button type="button" class="study-reference" data-study-article="${escapeHtml(articleReference)}"><strong>Artículo para estudiar:</strong> ${escapeHtml(articleReference)}<small>Pulsa para consultar el tema</small></button>`
              : '';
            const explanation = question.explicacion ? `<p>${escapeHtml(question.explicacion)}</p>` : '';
            return `<article class="question"><div class="meta">${escapeHtml(question.anio)} · Examen oficial · Pregunta ${escapeHtml(question.numero)}</div><h2>${escapeHtml(question.pregunta)}</h2><ul class="options">${options}</ul>${reference}<details class="answer"><summary>Ver respuesta y explicación</summary><p><strong>Respuesta correcta: ${escapeHtml(answerLabel)}</strong></p>${explanation}</details></article>`;
          }).join('');

        const tooltip = popup.document.createElement('aside');
        tooltip.className = 'article-tooltip';
        tooltip.setAttribute('role', 'tooltip');
        tooltip.hidden = true;
        popup.document.body.append(tooltip);
        let hideTimer;
        let activeButton;
        const hideTooltip = force => {
          if (!force && activeButton?.dataset.pinned === 'true') return;
          hideTimer = popup.setTimeout(() => {
            tooltip.hidden = true;
            activeButton?.setAttribute('aria-expanded', 'false');
          }, 160);
        };
        const showTooltip = button => {
          activeButton = button;
          popup.clearTimeout(hideTimer);
          const text = popup.opener?.getGsiStudyArticleText?.(button.dataset.studyArticle) || '';
          const body = text || 'El tema no incluye el texto literal de este artículo. Consulta el programa y la normativa desde las fuentes oficiales.';
          tooltip.innerHTML = `<strong>${escapeHtml(button.dataset.studyArticle)}</strong><p>${escapeHtml(body).replace(/\n/g, '<br>')}</p>`;
          tooltip.hidden = false;
          const rect = button.getBoundingClientRect();
          const width = Math.min(480, popup.innerWidth - 24);
          tooltip.style.width = `${width}px`;
          tooltip.style.left = `${Math.max(12, Math.min(rect.left, popup.innerWidth - width - 12))}px`;
          tooltip.style.top = `${Math.max(12, Math.min(rect.bottom + 8, popup.innerHeight - tooltip.offsetHeight - 12))}px`;
          button.setAttribute('aria-expanded', 'true');
        };
        container.querySelectorAll('[data-study-article]').forEach(button => {
          button.dataset.pinned = 'false';
          button.addEventListener('mouseenter', () => { button.dataset.pinned = 'false'; showTooltip(button); });
          button.addEventListener('focus', () => showTooltip(button));
          button.addEventListener('mouseleave', () => hideTooltip(false));
          button.addEventListener('blur', () => hideTooltip(false));
          button.addEventListener('click', () => {
            button.dataset.pinned = button.dataset.pinned === 'true' ? 'false' : 'true';
            if (button.dataset.pinned === 'true') showTooltip(button);
            else hideTooltip(true);
          });
        });
        tooltip.addEventListener('mouseenter', () => popup.clearTimeout(hideTimer));
        tooltip.addEventListener('mouseleave', () => hideTooltip(false));
        popup.document.addEventListener('keydown', event => { if (event.key === 'Escape') hideTooltip(true); });
      })
      .catch(error => {
        console.error('No se pudieron cargar las preguntas oficiales GSI.', error);
        if (!popup.closed) {
          exportButton.disabled = true;
          popup.document.querySelector('#status').textContent = 'No se pudieron cargar los exámenes.';
          popup.document.querySelector('#questions').innerHTML = `<p class="empty">${escapeHtml(error.message)}</p>`;
        }
      });
  }

  function inlineMarkdown(text) {
    return escapeHtml(text)
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1 ↗</a>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');
  }

  function markdownToHtml(markdown) {
    const output = [];
    let listType = '';

    function closeList() {
      if (listType) {
        output.push(`</${listType}>`);
        listType = '';
      }
    }

    for (const rawLine of markdown.replace(/\r/g, '').split('\n')) {
      const line = rawLine.trim();
      if (!line) {
        closeList();
        continue;
      }

      const heading = line.match(/^(#{1,6})\s+(.+)$/);
      if (heading) {
        closeList();
        const level = heading[1].length;
        output.push(`<h${level}>${inlineMarkdown(heading[2])}</h${level}>`);
        continue;
      }

      const unordered = line.match(/^[-*+]\s+(.+)$/);
      const ordered = line.match(/^\d+[.)]\s+(.+)$/);
      if (unordered || ordered) {
        const nextType = unordered ? 'ul' : 'ol';
        if (listType !== nextType) {
          closeList();
          output.push(`<${nextType}>`);
          listType = nextType;
        }
        output.push(`<li>${inlineMarkdown((unordered || ordered)[1])}</li>`);
        continue;
      }

      const quote = line.match(/^>\s?(.*)$/);
      if (quote) {
        closeList();
        output.push(`<blockquote>${inlineMarkdown(quote[1])}</blockquote>`);
        continue;
      }

      if (/^(?:---+|\*\*\*|___+)$/.test(line)) {
        closeList();
        output.push('<hr>');
        continue;
      }

      closeList();
      output.push(`<p>${inlineMarkdown(line)}</p>`);
    }

    closeList();
    return output.join('');
  }

  function loadSpeechControls() {
    const script = document.createElement('script');
    script.src = new URL('js/topic-reader-speech.js', location.href).href;
    script.onerror = () => {
      document.getElementById('speak-start').disabled = true;
      document.getElementById('speak-status').textContent = 'No se pudieron cargar los controles de lectura';
    };
    document.body.append(script);
  }

  document.getElementById('reader-back').addEventListener('click', () => {
    if (window.opener) {
      window.close();
    } else if (history.length > 1) {
      history.back();
    } else {
      location.href = 'gsi-age.html#temario';
    }
  });

  const number = Number(new URLSearchParams(location.search).get('tema'));
  if (!Number.isInteger(number) || number < 1 || number > 57) {
    showError('El número de tema no es válido.');
    return;
  }

  const topic = findTopic(number);
  if (!topic) {
    showError('No se encontró el tema solicitado.');
    return;
  }

  document.title = `GSI AGE · Tema ${String(number).padStart(2, '0')}`;
  titleLabel.textContent = `GSI AGE · Bloque ${topic.block.id} · Tema ${String(number).padStart(2, '0')}`;
  const questionsButton = document.getElementById('reader-questions');
  questionsButton.disabled = false;
  questionsButton.addEventListener('click', () => openTopicQuestions(number, topic));
  const encodedPath = topic.path.split('/').map(encodeURIComponent).join('/');

  fetch(new URL(encodedPath, location.href), { cache: 'no-cache' })
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return response.text();
    })
    .then(markdown => {
      window.gsiTopicMarkdown = markdown;
      content.innerHTML = markdownToHtml(markdown);
      loadSpeechControls();
    })
    .catch(error => {
      console.error(`No se pudo cargar el tema GSI ${number}:`, error);
      showError('No se pudo cargar el contenido del tema. Comprueba que la aplicación se sirve desde un servidor web e inténtalo de nuevo.');
    });
})();
