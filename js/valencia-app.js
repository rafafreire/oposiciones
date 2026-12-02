const VALENCIA_KEY = 'opogva-progress-ayuntamiento-valencia-v1';
const VALENCIA_EXAM_PATH = 'OPOSICIONES/AUX ADM AYUNT VALENCIA/EXAMENES/EXAMEN_AUXADMVAL_2025.json';
const VALENCIA_EXAM_PDF = 'OPOSICIONES/AUX ADM AYUNT VALENCIA/EXAMENES/EXAMENES_AUXILIAR_ADMINISTRATIVO.pdf';
const VALENCIA_ARTICLE_STYLES = `
body{font:16px/1.8 system-ui,-apple-system,"Segoe UI",sans-serif}
main{margin:30px auto;box-shadow:0 8px 30px #233b1710}
h1{font:700 28px/1.3 system-ui,-apple-system,"Segoe UI",sans-serif;color:#245c43;margin:0 0 24px}
h2,h3,h4{color:#286342;line-height:1.4;margin:25px 0 8px}
h2{font-size:24px}
h3{font-size:18.72px}
h4{font-size:16px}
li{margin:6px 0}
.article-block{margin:18px 0;padding:16px 20px;border:1px solid #e3ebe1;border-left:4px solid #8bb497;border-radius:10px;background:#f4f8f3}
.article-tone-1{border-color:#e0e9f0;border-left-color:#8baec4;background:#f1f6fa}
.article-tone-2{border-color:#f0e8d2;border-left-color:#d5ba72;background:#fbf7ec}
.article-tone-3{border-color:#e9e2f1;border-left-color:#aa96c1;background:#f6f3fa}
.article-block h2,.article-block h3,.article-block h4{margin-top:8px}
.article-block>h3:first-child{font-size:18.72px;font-weight:700}
.article-block>p:first-child{font-weight:700;color:#45664b}
.article-block ul,.article-block ol{padding-left:24px}
.exam-reference-inline{display:inline-flex;align-items:center;gap:5px;margin-left:12px;vertical-align:middle;flex-wrap:wrap;font:500 10px/1.3 system-ui,-apple-system,"Segoe UI",sans-serif}
.exam-reference-label{color:#8a6821;font-size:9px;font-weight:700}
.exam-reference-pill{display:inline-flex;padding:3px 7px;border:1px solid #f0d48c;border-radius:999px;background:#fff2cc;color:#705314;font-size:9px;font-weight:600}
.exam-highlight{padding:0 .12em;border-radius:3px;background:#ffe08a;color:#493400;box-shadow:inset 0 -1px 0 #d7a62d;-webkit-box-decoration-break:clone;box-decoration-break:clone}
@media(max-width:700px){main{margin:12px;padding:18px 16px;border-radius:10px;box-shadow:none}h1{font-size:22px}.article-block{padding:12px 13px;margin:12px 0}}
`;
const valenciaTopics = [
  { n: 1, block: 'BLOQUE I', title: 'La Constitución Española de 1978. Derechos y libertades fundamentales' },
  { n: 2, block: 'BLOQUE I', title: 'La Corona. Las Cortes Generales. El Tribunal Constitucional' },
  { n: 3, block: 'BLOQUE I', title: 'El Gobierno, la Administración y la protección de datos' },
  { n: 4, block: 'BLOQUE I', title: 'La organización territorial del Estado y el Estatuto de Autonomía' },
  { n: 5, block: 'BLOQUE I', title: 'Fuentes del derecho público' },
  { n: 6, block: 'BLOQUE I', title: 'El procedimiento administrativo. Ley 39/2015' },
  { n: 7, block: 'BLOQUE I', title: 'Fases del procedimiento. Terminación y silencio administrativo' },
  { n: 8, block: 'BLOQUE I', title: 'Validez de los actos administrativos y recursos' },
  { n: 9, block: 'BLOQUE I', title: 'Prevención de riesgos laborales' },
  { n: 10, block: 'BLOQUE I', title: 'Régimen Jurídico del Sector Público. Ley 40/2015' },
  { n: 11, block: 'BLOQUE II', title: 'Régimen Local Español. La Provincia' },
  { n: 12, block: 'BLOQUE II', title: 'El Municipio, población y participación ciudadana' },
  { n: 13, block: 'BLOQUE II', title: 'Competencias y órganos municipales' },
  { n: 14, block: 'BLOQUE II', title: 'Ordenanzas y Reglamentos de las Entidades Locales' },
  { n: 15, block: 'BLOQUE II', title: 'Funcionamiento de los órganos colegiados locales' },
  { n: 16, block: 'BLOQUE II', title: 'Personal al servicio de la Administración Local' },
  { n: 17, block: 'BLOQUE II', title: 'Contratación del sector público' },
  { n: 18, block: 'BLOQUE II', title: 'Licencias y servicios públicos locales' },
  { n: 19, block: 'BLOQUE II', title: 'Haciendas Locales y ordenanzas fiscales' },
  { n: 20, block: 'BLOQUE II', title: 'Igualdad efectiva y protección frente a la violencia de género' },
  { n: 21, block: 'BLOQUE II', title: 'Plataforma Integral de Administración Electrónica (PIAE)' }
];
const $vlc = selector => document.querySelector(selector);
const valenciaFreshState = () => ({
  topicProgress: {},
  wrong: [],
  answers: {},
  stats: { answered: 0, correct: 0 }
});
let valenciaQuestions = [];
let valenciaTest = [];
let valenciaIndex = 0;
let valenciaSession = { right: 0, wrong: 0 };
let valenciaTopicCache = new Map();
let valenciaMarkdownCache = new Map();

function valenciaState() {
  try {
    return { ...valenciaFreshState(), ...JSON.parse(localStorage.getItem(VALENCIA_KEY) || '{}') };
  } catch {
    return valenciaFreshState();
  }
}

function valenciaEscape(text) {
  return String(text).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
}

function valenciaSave(state) {
  localStorage.setItem(VALENCIA_KEY, JSON.stringify(state));
  valenciaRenderStats();
}

function valenciaTopicProgress(state, number) {
  return state.topicProgress?.[number] || { status: 'pending', rating: 0 };
}

function valenciaRenderStats() {
  const state = valenciaState();
  const complete = valenciaTopics.filter(topic => valenciaTopicProgress(state, topic.n).status === 'done').length;
  $vlc('#vlc-topics-done').textContent = complete;
  $vlc('#vlc-topic-progress').style.width = `${complete / valenciaTopics.length * 100}%`;
  $vlc('#vlc-answered-count').textContent = state.stats.answered;
  $vlc('#vlc-correct-count').textContent = state.stats.correct;
  $vlc('#vlc-missed-count').textContent = state.wrong.length;
  $vlc('#vlc-error-badge').textContent = state.wrong.length;

  const remaining = valenciaTopics.filter(topic => valenciaTopicProgress(state, topic.n).status !== 'done');
  $vlc('#vlc-remaining').innerHTML = remaining.length
    ? `<p>Te quedan <strong>${remaining.length} temas</strong> por completar:</p><ul>${remaining.slice(0, 6).map(topic => {
      const progress = valenciaTopicProgress(state, topic.n);
      return `<li>Tema ${String(topic.n).padStart(2, '0')} · ${valenciaEscape(topic.title)} <span>${progress.status === 'progress' ? 'En curso' : 'Pendiente'}</span></li>`;
    }).join('')}</ul>${remaining.length > 6 ? `<small>y ${remaining.length - 6} más</small>` : ''}`
    : '<p class="all-topics-done">✓ Has completado todos los temas.</p>';
}

function valenciaSetView(name) {
  document.querySelectorAll('.view').forEach(section => section.classList.remove('active-view'));
  $vlc(`#vlc-view-${name}`).classList.add('active-view');
  document.querySelectorAll('[data-vlc-view]').forEach(button => button.classList.toggle('active', button.dataset.vlcView === name));
  if (name === 'fallos') valenciaRenderReview();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('[data-vlc-view]').forEach(button => button.addEventListener('click', () => valenciaSetView(button.dataset.vlcView)));
document.querySelectorAll('[data-vlc-go]').forEach(button => button.addEventListener('click', () => valenciaSetView(button.dataset.vlcGo)));
if (![...$vlc('#opposition-switch-valencia').options].some(option => option.value === 'admin-age')) {
  const administrativeOption = document.createElement('option');
  administrativeOption.value = 'admin-age';
  administrativeOption.textContent = 'Administrativo AGE';
  $vlc('#opposition-switch-valencia').append(administrativeOption);
}
$vlc('#opposition-switch-valencia').addEventListener('change', event => {
  if (event.target.value === 'gva') window.location.href = 'index.html';
  if (event.target.value === 'age') window.location.href = 'age.html';
  if (event.target.value === 'admin-age') window.location.href = 'admin-age.html';
  if (event.target.value === 'gsi-age') window.location.href = 'gsi-age.html';
  if (event.target.value === 'admin-gva') window.location.href = 'admin-gva.html';
  if (event.target.value === 'tai-age') window.location.href = 'tai-age.html';
});
const valenciaOppositionSwitch = document.querySelector('#opposition-switch-valencia');
if (valenciaOppositionSwitch && ![...valenciaOppositionSwitch.options].some(option => option.value === 'admin-gva')) {
  const adminOption = document.createElement('option');
  adminOption.value = 'admin-gva';
  adminOption.textContent = 'Administrativo GVA';
  valenciaOppositionSwitch.append(adminOption);
}

function valenciaRenderTopics() {
  const state = valenciaState();
  $vlc('#vlc-topic-list').innerHTML = valenciaTopics.map(topic => {
    const progress = valenciaTopicProgress(state, topic.n);
    const status = progress.status === 'done' ? 'Estudiado' : progress.status === 'progress' ? 'En curso' : 'Pendiente';
    return `<article class="topic-card">
      <button class="topic-open" type="button" data-vlc-open="${topic.n}" aria-label="Abrir el tema ${String(topic.n).padStart(2, '0')} en una ventana nueva">
        <span class="topic-number">${String(topic.n).padStart(2, '0')}</span>
        <span class="topic-title"><small>${topic.block}</small><strong>${valenciaEscape(topic.title)}</strong></span>
        <span class="topic-state ${progress.status === 'done' ? 'is-done' : ''}">${status} · ${progress.rating ? `Nivel ${progress.rating}/5` : 'Sin valorar'}</span>
        <span class="age-topic-arrow" aria-hidden="true">↗</span>
      </button>
      <div class="study-controls">
        <label>Progreso<select data-vlc-status="${topic.n}"><option value="pending" ${progress.status === 'pending' ? 'selected' : ''}>Pendiente</option><option value="progress" ${progress.status === 'progress' ? 'selected' : ''}>En curso</option><option value="done" ${progress.status === 'done' ? 'selected' : ''}>Estudiado</option></select></label>
        <label>Autoevaluación<select data-vlc-rating="${topic.n}"><option value="0" ${!progress.rating ? 'selected' : ''}>Sin valorar</option>${[1, 2, 3, 4, 5].map(rating => `<option value="${rating}" ${progress.rating === rating ? 'selected' : ''}>${rating} · ${['', 'Inicial', 'Básico', 'En progreso', 'Buen dominio', 'Lo domino'][rating]}</option>`).join('')}</select></label>
      </div>
      <div class="topic-card-actions">
        <button type="button" class="secondary-button" data-vlc-open="${topic.n}">Abrir tema completo ↗</button>
        <button type="button" class="secondary-button" data-vlc-open-questions="${topic.n}" ${valenciaQuestions.length ? '' : 'disabled'}>Preguntas${valenciaQuestions.length ? ` · ${valenciaQuestions.filter(question => question.topicNumber === topic.n).length}` : ''} ↗</button>
      </div>
    </article>`;
  }).join('');

  document.querySelectorAll('[data-vlc-status]').forEach(select => select.addEventListener('change', () => {
    const next = valenciaState();
    const number = Number(select.dataset.vlcStatus);
    next.topicProgress[number] = { ...valenciaTopicProgress(next, number), status: select.value };
    valenciaSave(next);
    valenciaRenderTopics();
  }));
  document.querySelectorAll('[data-vlc-rating]').forEach(select => select.addEventListener('change', () => {
    const next = valenciaState();
    const number = Number(select.dataset.vlcRating);
    next.topicProgress[number] = { ...valenciaTopicProgress(next, number), rating: Number(select.value) };
    valenciaSave(next);
    valenciaRenderTopics();
  }));
  document.querySelectorAll('[data-vlc-open]').forEach(button => button.addEventListener('click', () => valenciaOpenTopic(Number(button.dataset.vlcOpen))));
  document.querySelectorAll('[data-vlc-open-questions]').forEach(button => button.addEventListener('click', () => valenciaOpenTopicQuestions(Number(button.dataset.vlcOpenQuestions))));
}

function valenciaInlineMarkdown(text) {
  return valenciaEscape(text)
    .replace(/\[\[HIGHLIGHT\]\](.+?)\[\[\/HIGHLIGHT\]\]/g, '<mark class="exam-highlight">$1</mark>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}

function valenciaMarkdownToHtml(markdown) {
  const lines = markdown.replace(/\r/g, '').split('\n');
  const output = [];
  let paragraph = [];
  let list = '';

  const closeList = () => {
    if (!list) return;
    output.push(`</${list}>`);
    list = '';
  };
  const flushParagraph = () => {
    if (!paragraph.length) return;
    output.push(`<p>${paragraph.map(valenciaInlineMarkdown).join(' ')}</p>`);
    paragraph = [];
  };
  const flush = () => {
    flushParagraph();
    closeList();
  };
  const tableCells = line => line.trim().replace(/^\||\|$/g, '').split('|').map(cell => cell.trim());
  const isTableLine = line => /^\|.*\|$/.test(line.trim());

  for (let index = 0; index < lines.length; index++) {
    const line = lines[index].trim();
    if (!line) {
      flush();
      continue;
    }
    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      flush();
      const level = Math.min(heading[1].length, 4);
      output.push(`<h${level}>${valenciaInlineMarkdown(heading[2])}</h${level}>`);
      continue;
    }
    if (/^(-{3,}|_{3,})$/.test(line)) {
      flush();
      output.push('<hr>');
      continue;
    }
    const examReference = line.match(/^\[\[EXAM-REF:(.+)\]\]$/);
    if (examReference) {
      flush();
      const references = examReference[1].split('|').map(reference => {
        const [year, questions] = reference.split(':');
        return `<span class="exam-reference-pill">${valenciaEscape(year)} ${valenciaEscape(questions)}</span>`;
      }).join('');
      const badge = `<span class="exam-reference-inline"><span class="exam-reference-label">Preguntado en</span>${references}</span>`;
      const lastOutput = output.length - 1;
      if (lastOutput >= 0 && /^<h[23]>/i.test(output[lastOutput])) {
        output[lastOutput] = output[lastOutput].replace(/<\/h([23])>$/, `${badge}</h$1>`);
      } else {
        output.push(badge);
      }
      continue;
    }
    if (isTableLine(line)) {
      flush();
      const rows = [];
      while (index < lines.length && isTableLine(lines[index])) {
        const cells = tableCells(lines[index]);
        if (!cells.every(cell => /^:?-{3,}:?$/.test(cell))) rows.push(cells);
        index++;
      }
      index--;
      if (rows.length) {
        output.push(`<table><thead><tr>${rows[0].map(cell => `<th>${valenciaInlineMarkdown(cell)}</th>`).join('')}</tr></thead><tbody>${rows.slice(1).map(row => `<tr>${row.map(cell => `<td>${valenciaInlineMarkdown(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>`);
      }
      continue;
    }
    const quote = line.match(/^>\s?(.*)$/);
    if (quote) {
      flush();
      output.push(`<blockquote>${valenciaInlineMarkdown(quote[1])}</blockquote>`);
      continue;
    }
    const unordered = line.match(/^[-*]\s+(.+)$/);
    const ordered = line.match(/^\d+[.)]\s+(.+)$/);
    if (unordered || ordered) {
      flushParagraph();
      const nextList = unordered ? 'ul' : 'ol';
      if (list !== nextList) {
        closeList();
        list = nextList;
        output.push(`<${list}>`);
      }
      output.push(`<li>${valenciaInlineMarkdown((unordered || ordered)[1])}</li>`);
      continue;
    }
    if (list) closeList();
    paragraph.push(line);
  }
  flush();
  return output.join('');
}

function valenciaRenderArticleCards(html) {
  const articleStart = /(?=<h[1-6]>Art(?:ículo)?\.?\s+\d+[a-z]?(?:\s|<|\.|$))/i;
  const articleHeading = /^<h[1-6]>Art(?:ículo)?\.?\s+\d+/i;
  const articleTones = [
    'background:#f4f8f3;border:1px solid #e3ebe1;border-left:4px solid #8bb497',
    'background:#f1f6fa;border:1px solid #e0e9f0;border-left:4px solid #8baec4',
    'background:#fbf7ec;border:1px solid #f0e8d2;border-left:4px solid #d5ba72',
    'background:#f6f3fa;border:1px solid #e9e2f1;border-left:4px solid #aa96c1'
  ];
  let articleIndex = 0;
  return html.split(articleStart).map(part => {
    if (!articleHeading.test(part)) return part;
    const tone = articleIndex++ % articleTones.length;
    return `<section class="article-block article-tone-${tone}" style="${articleTones[tone]}">${part}</section>`;
  }).join('');
}

async function valenciaLoadTopicMarkdown(number) {
  if (valenciaMarkdownCache.has(number)) return valenciaMarkdownCache.get(number);
  const block = number <= 10 ? 'BLOQUE I' : 'BLOQUE II';
  const file = `OPOSICIONES/AUX ADM AYUNT VALENCIA/TEMARIO/${block}/TEMA ${String(number).padStart(2, '0')}.md`;
  const response = await fetch(new URL(file, location.href), { cache: 'no-cache' });
  if (!response.ok) throw new Error(`No se pudo cargar el Tema ${number}: HTTP ${response.status}`);
  const markdown = await response.text();
  valenciaMarkdownCache.set(number, markdown);
  return markdown;
}

async function valenciaLoadTopic(number) {
  if (valenciaTopicCache.has(number)) return valenciaTopicCache.get(number);
  const markdown = await valenciaLoadTopicMarkdown(number);
  const cleanMarkdown = markdown.replace(/^# Tema \d+:[^\r\n]*\r?\n+/, '');
  const html = valenciaRenderArticleCards(valenciaMarkdownToHtml(cleanMarkdown));
  valenciaTopicCache.set(number, html);
  return html;
}

function valenciaQuestionArticleReference(question) {
  const prompt = String(question.q || '');
  const text = `${prompt} ${question.why || ''}`;
  const article = text.match(/\b(?:art(?:í|i)culo|arts?\.?)\s*(\d+(?:\.\d+)*)/i);
  if (!article) return '';
  const law = prompt.match(/Constitución(?: Española)?|Ley Orgánica\s+\d{1,4}\/\d{4}|Ley\s+\d{1,4}\/\d{4}|Real Decreto(?: Legislativo)?\s+\d{1,4}\/\d{4}|Estatuto de Autonomía(?: de la Comunidad Valenciana)?|Reglamento Municipal de Participación Ciudadana|Reglamento Orgánico(?: Municipal)?/i);
  const fallbackLaws = {
    1: 'Constitución Española',
    2: 'Constitución Española',
    4: 'Estatuto de Autonomía de la Comunidad Valenciana',
    6: 'Ley 39/2015',
    7: 'Ley 39/2015',
    8: 'Ley 39/2015',
    10: 'Ley 40/2015'
  };
  const lawName = law?.[0] || fallbackLaws[question.topicNumber];
  return lawName ? `${lawName} · Artículo ${article[1]}` : `Artículo ${article[1]}`;
}

function valenciaNormalizeText(text) {
  return String(text || '').toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

window.getValenciaStudyArticleText = async function(topicNumbers, reference) {
  const article = String(reference || '').match(/art(?:í|i)culo\.?\s*(\d+(?:\.\d+)*)/i);
  if (!article) return '';
  const lawName = String(reference).split(/\s*[·–-]\s*art/i)[0].trim();
  const lawNumber = lawName.match(/\d{1,4}\/\d{4}/);
  const normalizedLaw = valenciaNormalizeText(lawName);
  const requested = article[1];
  const numbers = [...new Set((Array.isArray(topicNumbers) ? topicNumbers : [topicNumbers])
    .map(Number).filter(number => Number.isInteger(number) && number >= 1 && number <= valenciaTopics.length))];

  for (const number of numbers) {
    const markdown = await valenciaLoadTopicMarkdown(number);
    const sections = markdown.split(/(?=^##\s+)/m);
    const matchingSections = sections.filter(section => {
      const heading = valenciaNormalizeText((section.match(/^##\s+(.+)$/m) || ['', ''])[1]);
      if (lawNumber) return heading.includes(valenciaNormalizeText(lawNumber[0]));
      if (normalizedLaw.includes('constituci')) return heading.includes('constituci');
      if (normalizedLaw.includes('estatuto')) return heading.includes('estatuto') || heading.includes('autonomia');
      if (normalizedLaw.includes('reglamento')) return heading.includes('reglamento') || heading.includes('participacion');
      return heading.includes(normalizedLaw);
    });

    for (const section of matchingSections) {
      const lines = section.split(/\r?\n/);
      let target = requested;
      const findArticle = numberText => lines.findIndex(line => {
        const match = line.match(/^#{3,6}\s*Art(?:í|i)culo\.?\s*(\d+(?:\.\d+)*)\b/i);
        return match && match[1] === numberText;
      });
      let start = findArticle(target);
      while (start < 0 && target.includes('.')) {
        target = target.slice(0, target.lastIndexOf('.'));
        start = findArticle(target);
      }
      if (start < 0) continue;
      let end = lines.findIndex((line, index) => index > start && (
        /^#{3,6}\s*Art(?:í|i)culo\.?\s*\d+/i.test(line) || /^##\s+/.test(line)
      ));
      if (end < 0) end = lines.length;
      return lines.slice(start, end)
        .join('\n')
        .replace(/^#{3,6}\s*Art(?:í|i)culo\.?\s*\d+(?:\.\d+)*\s*/im, '')
        .trim();
    }
  }
  return '';
};

function valenciaReaderPage(topic, content) {
  const speechScript = new URL('js/topic-reader-speech.js', location.href).href;
  const title = valenciaEscape(topic.title);
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><style>*{box-sizing:border-box}body{margin:0;background:#f5f7f2;color:#263328;font:16px/1.8 system-ui,sans-serif}.bar{position:sticky;top:0;z-index:2;background:#fff;border-bottom:1px solid #e5ebe3;padding:10px 18px}.bar-inner{max-width:900px;margin:auto;display:flex;align-items:center;gap:10px;flex-wrap:wrap}.bar button{border:1px solid #dce8da;border-radius:7px;padding:8px 11px;background:#f5f8f3;color:#286342;font:600 12px system-ui;cursor:pointer}.bar button:disabled{opacity:.5;cursor:default}.reader-title{font-size:12px;color:#55705a}.speech-controls{display:flex;align-items:center;gap:7px;flex-wrap:wrap}.speech-status{font-size:11px;color:#657665}.speech-speed-label{display:flex;align-items:center;gap:5px;color:#55705a;font-size:11px}.speech-speed{border:1px solid #dce8da;border-radius:6px;background:#fff;color:#286342;padding:6px;font:12px system-ui}.speech-progress{max-width:900px;margin:9px auto 0;display:flex;align-items:center;gap:10px}.speech-progress label{font-size:11px;white-space:nowrap}.speech-progress input{flex:1;min-width:70px;accent-color:#286342;cursor:pointer}.speech-progress output{color:#55705a;font-size:11px;white-space:nowrap}.speech-highlight{border-radius:3px;background:#fff2b8!important;color:#263328;box-shadow:inset 0 0 0 1px #e8c94e}::selection{background:#ffe27a;color:#263328}main{max-width:900px;margin:26px auto;padding:30px 42px;background:#fff;border:1px solid #e7ebe4;border-radius:14px}h1{font:700 26px/1.4 system-ui;color:#245c43}h2,h3,h4{color:#286342;line-height:1.45}h2{font-size:20px}h3{font-size:17px}p{margin:10px 0}li{margin:7px 0}table{width:100%;border-collapse:collapse;margin:15px 0;font-size:14px}th,td{border:1px solid #dfe7dd;padding:8px 10px;text-align:left}th{background:#f2f7f1;color:#286342}blockquote{margin:14px 0;padding:12px 15px;border-left:3px solid #83a98a;background:#f4f8f3;color:#526453}a{color:#286342;overflow-wrap:anywhere}code{background:#f2f5f0;padding:2px 5px;border-radius:4px}@media(max-width:700px){main{margin:12px;padding:18px 15px}.bar{padding:9px 11px}.bar-inner{align-items:flex-start}.speech-controls{width:100%}.reader-title{width:100%}.speech-progress{margin-top:8px;gap:7px;flex-wrap:wrap}.speech-progress label{width:100%}.speech-progress output{font-size:10px}}</style></head><body><header class="bar"><div class="bar-inner"><button type="button" id="back">← Volver a OpoGVA</button><span class="reader-title">Auxiliar Administrativo · València · Tema ${String(topic.n).padStart(2, '0')}</span><div class="speech-controls"><button type="button" id="speak-start">▶ Escuchar tema</button><label class="speech-speed-label" for="speak-speed">Velocidad<select class="speech-speed" id="speak-speed"><option value="0.7">0,7×</option><option value="0.85">0,85×</option><option value="1" selected>1×</option><option value="1.25">1,25×</option><option value="1.5">1,5×</option><option value="2">2×</option></select></label><button type="button" id="speak-pause" disabled>⏸ Pausar</button><button type="button" id="speak-stop" disabled>■ Detener</button><span id="speak-status" class="speech-status" aria-live="polite"></span><span id="speak-duration" class="speech-status" aria-live="polite"></span></div></div><div class="speech-progress"><label for="speak-progress">Progreso de lectura</label><input id="speak-progress" type="range" min="0" max="1000" value="0" aria-label="Elegir el punto del tema que quieres escuchar"><output id="speak-position" for="speak-progress">0:00 / 0:00 aprox.</output></div></header><main id="reader-content"><h1>${title}</h1>${content}</main><script src="${speechScript}"></script><script>document.getElementById('back').addEventListener('click',()=>{if(window.opener)window.close();else history.back()});</script></body></html>`;
}

function valenciaOpenTopic(number) {
  const topic = valenciaTopics.find(item => item.n === number);
  if (!topic) return;
  const reader = window.open('about:blank', '_blank');
  if (!reader) return;
  reader.document.open();
  reader.document.write(`<!doctype html><html lang="es"><meta charset="utf-8"><body><p style="font:16px system-ui;padding:24px">Cargando el tema…</p></body></html>`);
  reader.document.close();
  valenciaLoadTopic(number).then(content => {
    if (reader.closed) return;
    const readerHtml = valenciaReaderPage(topic, content).replace('</style>', `${VALENCIA_ARTICLE_STYLES}</style>`);
    reader.document.open();
    reader.document.write(readerHtml);
    reader.document.close();
  }).catch(error => {
    console.error(error);
    if (reader.closed) return;
    reader.document.open();
    reader.document.write(`<!doctype html><html lang="es"><meta charset="utf-8"><body><p style="font:16px system-ui;padding:24px">No se pudo cargar el tema. Comprueba la conexión e inténtalo de nuevo.</p></body></html>`);
    reader.document.close();
  });
}

function valenciaOpenTopicQuestions(topicNumber, returnWindow = window) {
  const topic = valenciaTopics.find(item => item.n === topicNumber);
  if (!topic) return;
  const popup = window.open('', '_blank');
  if (!popup) {
    alert('El navegador ha bloqueado la ventana. Permite las ventanas emergentes para ver las preguntas.');
    return;
  }

  popup.document.open();
  popup.document.write(`<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Preguntas · València · Tema ${String(topicNumber).padStart(2, '0')}</title><style>
    *{box-sizing:border-box}body{margin:0;background:#f5f7f2;color:#263328;font:15px/1.65 system-ui,-apple-system,"Segoe UI",sans-serif}.bar{position:sticky;top:0;z-index:10;background:#fff;border-bottom:1px solid #e5ebe3;padding:10px max(18px,calc((100vw - 900px)/2));display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;color:#55705a;font-size:12px}.bar button{border:1px solid #dce8da;background:#f5f8f3;color:#286342;border-radius:7px;padding:8px 11px;font-weight:600;cursor:pointer}.bar button:disabled{opacity:.55;cursor:wait}.tools{display:flex;align-items:end;gap:9px;flex-wrap:wrap}.tools label{display:grid;gap:4px;color:#6d7b6e;font-size:10px}.tools select,.tools button{min-height:36px;border:1px solid #dce8da;border-radius:7px;background:#f5f8f3;color:#286342;padding:7px 10px;font:600 11px system-ui}.tools button{cursor:pointer}.tools button:disabled{opacity:.55;cursor:wait}main{max-width:900px;margin:30px auto;padding:0 18px 50px}.eyebrow{color:#718071;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase}h1{font-size:30px;line-height:1.2;margin:6px 0}header p{color:#718071}.question{background:#fff;border:1px solid #e5ebe3;border-radius:12px;padding:20px;margin:12px 0}.meta{font-size:10px;color:#718071;letter-spacing:.5px}.question h2{font-size:16px;line-height:1.5;margin:10px 0 14px}.options{list-style:none;padding:0;margin:0;display:grid;gap:7px}.options li{padding:10px 12px;border:1px solid #e7ebe4;border-radius:8px}.letter{display:inline-grid;place-items:center;width:22px;height:22px;margin-right:7px;border-radius:6px;background:#f0f5ee;color:#34764d;font-weight:700;font-size:11px}.answer{margin-top:12px;border-top:1px solid #eff1ec;padding-top:10px}.answer summary{cursor:pointer;color:#286342;font-size:12px;font-weight:700}.answer p{font-size:13px;color:#566256}.empty{padding:16px;background:#fff5ee;border-radius:9px;color:#805b34}.study-reference{display:block;width:100%;margin-top:12px;padding:10px 12px;border:1px solid #dce8da;border-left:3px solid #78a47b;border-radius:7px;background:#f1f6ef;color:#405943;text-align:left;font:inherit;cursor:pointer}.study-reference strong{display:block;color:#286342;font-size:10px;text-transform:uppercase;letter-spacing:.45px}.study-reference small{display:block;margin-top:4px;color:#708572;font-size:10px}.article-tooltip{position:fixed;z-index:20;max-width:calc(100vw - 24px);max-height:min(60vh,520px);overflow:auto;padding:14px 16px;border:1px solid #cbdcc9;border-radius:10px;background:#fff;box-shadow:0 10px 32px #2633282b;color:#334336;font-size:13px;line-height:1.65}.article-tooltip[hidden]{display:none}.article-tooltip strong{display:block;margin-bottom:8px;color:#286342;font-size:12px}.article-tooltip p{margin:7px 0}#export-status{min-height:17px;font-size:10px}@media(max-width:600px){.bar{padding:10px 12px}.tools{width:100%}main{margin:20px auto;padding:0 12px 35px}h1{font-size:24px}.question{padding:15px}}
  </style></head><body><div class="bar"><span>OpoGVA · Preguntas del temario</span><div class="tools"><label>Contenido<select id="scope"><option value="topic">Este tema</option><option value="all">Todo el banco</option></select></label><label>Formato<select id="format"><option value="md">Markdown (.md)</option><option value="doc">Word (.doc)</option><option value="txt">Texto (.txt)</option></select></label><button type="button" id="export" disabled>Exportar</button></div><button type="button" id="back">Volver al tema</button></div><main><header><p class="eyebrow">${valenciaEscape(topic.block)} · Tema ${String(topicNumber).padStart(2, '0')}</p><h1>${valenciaEscape(topic.title)}</h1><p id="status">Cargando las preguntas clasificadas automáticamente…</p><p id="export-status" aria-live="polite"></p></header><div id="questions"></div></main></body></html>`);
  popup.document.close();
  popup.document.querySelector('#back').addEventListener('click', () => {
    if (!returnWindow.closed) returnWindow.focus();
    popup.close();
  });
  const exportButton = popup.document.querySelector('#export');
  exportButton.addEventListener('click', async () => {
    try {
      exportButton.disabled = true;
      await popup.opener.exportValenciaQuestionBank(
        popup.document.querySelector('#format').value,
        popup.document.querySelector('#scope').value,
        topicNumber,
        popup.document.querySelector('#export-status')
      );
    } catch (error) {
      console.error('No se pudieron exportar las preguntas de València.', error);
      popup.document.querySelector('#export-status').textContent = error.message;
    } finally {
      exportButton.disabled = false;
    }
  });

  const questions = valenciaQuestions.filter(question => question.topicNumber === topicNumber);
  const unclassified = valenciaQuestions.filter(question => question.topicNumber === null).length;
  popup.document.querySelector('#status').textContent = `${questions.length} preguntas asignadas a este tema · ${unclassified} de ${valenciaQuestions.length} preguntas siguen sin clasificar`;
  const container = popup.document.querySelector('#questions');
  if (!questions.length) {
    container.innerHTML = '<p class="empty">No se han encontrado preguntas para este tema. La clasificación automática puede dejar preguntas sin asignar.</p>';
    exportButton.disabled = false;
    return;
  }

  container.innerHTML = questions.map(question => {
    const options = question.opts.map((option, index) => `<li><span class="letter">${String.fromCharCode(65 + index)}</span>${valenciaEscape(option)}</li>`).join('');
    const answer = String.fromCharCode(65 + question.correct);
    const reference = question.studyReference
      ? `<button type="button" class="study-reference" data-study-article="${valenciaEscape(question.studyReference)}" data-topic-number="${question.topicNumber}" aria-haspopup="true"><strong>Artículo para estudiar:</strong> ${valenciaEscape(question.studyReference)}<small>Pulsa para consultar los apuntes</small></button>`
      : '';
    return `<article class="question"><div class="meta">Examen Ayuntamiento de València 2025 · Pregunta ${valenciaEscape(question.number)}</div><h2>${valenciaEscape(question.q)}</h2><ul class="options">${options}</ul>${reference}<details class="answer"><summary>Ver respuesta y explicación</summary><p><strong>Respuesta correcta: ${answer}</strong></p><p>${valenciaEscape(question.why)}</p></details></article>`;
  }).join('');

  exportButton.disabled = false;
  const tooltip = popup.document.createElement('aside');
  tooltip.className = 'article-tooltip';
  tooltip.setAttribute('role', 'tooltip');
  tooltip.hidden = true;
  popup.document.body.append(tooltip);
  let hideTimer;
  let activeButton;
  const hideTooltip = force => {
    if (!force && activeButton?.dataset.pinned === 'true') return;
    popup.clearTimeout(hideTimer);
    hideTimer = popup.setTimeout(() => {
      tooltip.hidden = true;
      activeButton?.setAttribute('aria-expanded', 'false');
    }, 140);
  };
  const showTooltip = async button => {
    activeButton = button;
    popup.clearTimeout(hideTimer);
    tooltip.replaceChildren();
    const title = popup.document.createElement('strong');
    title.textContent = button.dataset.studyArticle;
    const message = popup.document.createElement('p');
    message.textContent = 'Cargando el texto desde los apuntes…';
    tooltip.append(title, message);
    tooltip.hidden = false;
    try {
      const text = await popup.opener.getValenciaStudyArticleText(
        [Number(button.dataset.topicNumber)],
        button.dataset.studyArticle
      );
      if (activeButton !== button || popup.closed) return;
      message.textContent = text || 'No se encontró el texto literal de este artículo en los apuntes de este tema. Consulta la normativa oficial.';
    } catch (error) {
      console.error('No se pudo cargar el artículo para estudiar.', error);
      if (activeButton === button) message.textContent = 'No se pudo cargar el texto del artículo. Comprueba que los apuntes estén disponibles.';
    }
    if (activeButton !== button || popup.closed) return;
    const rect = button.getBoundingClientRect();
    const width = Math.min(480, popup.innerWidth - 24);
    tooltip.style.width = `${width}px`;
    tooltip.style.left = `${Math.max(12, Math.min(rect.left, popup.innerWidth - width - 12))}px`;
    tooltip.style.top = `${Math.max(12, Math.min(rect.bottom + 8, popup.innerHeight - tooltip.offsetHeight - 12))}px`;
    button.setAttribute('aria-expanded', 'true');
  };
  container.querySelectorAll('[data-study-article]').forEach(button => {
    button.dataset.pinned = 'false';
    button.addEventListener('mouseenter', () => showTooltip(button));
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
  popup.document.addEventListener('keydown', event => {
    if (event.key === 'Escape') hideTooltip(true);
  });
}

async function exportValenciaQuestionBank(format, scope, topicNumber, statusNode) {
  if (statusNode) statusNode.textContent = 'Preparando preguntas…';
  const records = scope === 'topic'
    ? valenciaQuestions.filter(question => question.topicNumber === topicNumber)
    : valenciaQuestions;
  const topic = valenciaTopics.find(item => item.n === topicNumber);
  const title = scope === 'topic' && topic
    ? `Preguntas Auxiliar Administrativo València · Tema ${String(topicNumber).padStart(2, '0')} — ${topic.title}`
    : 'Banco de preguntas Auxiliar Administrativo · Ayuntamiento de València';
  const filename = scope === 'topic'
    ? `OpoValencia-tema-${String(topicNumber).padStart(2, '0')}-preguntas`
    : 'OpoValencia-preguntas-examen-2025';
  const unclassified = scope === 'all' ? records.filter(question => question.topicNumber === null).length : 0;
  const summary = `${records.length} preguntas${unclassified ? `; ${unclassified} sin clasificar por tema` : ''}.`;
  const answerFor = question => String.fromCharCode(65 + question.correct);
  const markdown = [`# ${title}`, '', summary, ''];
  const plain = [title, '', summary, ''];
  const html = [];
  records.forEach(question => {
    const heading = `Pregunta ${question.number} · Examen 2025`;
    const options = question.opts.map((option, index) => [String.fromCharCode(65 + index), option]);
    markdown.push(`## ${heading}`, '', question.q, '', ...options.map(([letter, option]) => `- **${letter}:** ${option}`), '', `**Respuesta correcta:** ${answerFor(question)}`, '', `**Explicación:** ${question.why}`, '', `**Artículo para estudiar:** ${question.studyReference || 'Sin referencia de artículo'}`, '');
    plain.push('', heading, question.q, ...options.map(([letter, option]) => `${letter}) ${option}`), '', `Respuesta correcta: ${answerFor(question)}`, `Explicación: ${question.why}`, `Artículo para estudiar: ${question.studyReference || 'Sin referencia de artículo'}`, '-'.repeat(72));
    html.push(`<article><h2>${valenciaEscape(heading)}</h2><p>${valenciaEscape(question.q)}</p><ul>${options.map(([letter, option]) => `<li><strong>${letter}.</strong> ${valenciaEscape(option)}</li>`).join('')}</ul><p><strong>Respuesta correcta:</strong> ${answerFor(question)}</p><p><strong>Explicación:</strong> ${valenciaEscape(question.why)}</p><p><strong>Artículo para estudiar:</strong> ${valenciaEscape(question.studyReference || 'Sin referencia de artículo')}</p></article>`);
  });

  let content;
  let mime;
  let extension;
  if (format === 'md') {
    content = markdown.join('\n');
    mime = 'text/markdown;charset=utf-8';
    extension = 'md';
  } else if (format === 'txt') {
    content = `\uFEFF${plain.join('\n')}`;
    mime = 'text/plain;charset=utf-8';
    extension = 'txt';
  } else if (format === 'doc') {
    content = `\uFEFF<!doctype html><html lang="es"><head><meta charset="utf-8"><title>${valenciaEscape(title)}</title><style>body{font:11pt/1.5 Arial,sans-serif;color:#222}article{margin:18px 0 25px;page-break-inside:avoid}li{margin:4px 0}</style></head><body><h1>${valenciaEscape(title)}</h1><p>${valenciaEscape(summary)}</p>${html.join('')}</body></html>`;
    mime = 'application/msword;charset=utf-8';
    extension = 'doc';
  } else {
    throw new Error('Formato de exportación no válido.');
  }
  const url = URL.createObjectURL(new Blob([content], { type: mime }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}.${extension}`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  if (statusNode) statusNode.textContent = `${records.length} preguntas preparadas.`;
}

window.openValenciaTopicQuestions = valenciaOpenTopicQuestions;
window.exportValenciaQuestionBank = exportValenciaQuestionBank;

function valenciaRenderReview() {
  const wrong = valenciaState().wrong;
  if (!wrong.length) {
    $vlc('#vlc-review-area').innerHTML = '<div class="empty-review panel"><span>✦</span><h2>¡Todo al día!</h2><p>Las preguntas que falles aparecerán aquí para repasarlas.</p></div>';
    return;
  }
  $vlc('#vlc-review-area').innerHTML = `<p class="review-count">${wrong.length} pregunta${wrong.length === 1 ? '' : 's'} pendiente${wrong.length === 1 ? '' : 's'}</p>${wrong.map(question => `<article class="review-card panel"><div class="quiz-meta"><span>EXAMEN 2025 · PREGUNTA ${question.number}</span><span>REPASO PENDIENTE</span></div><h2>${valenciaEscape(question.q)}</h2><div class="answers">${question.opts.map((option, index) => `<button class="answer" data-vlc-review="${valenciaEscape(question.id)}" data-answer="${index}">${String.fromCharCode(65 + index)}. ${valenciaEscape(option)}</button>`).join('')}</div><div id="vlc-review-${valenciaEscape(question.id)}"></div><details class="review-source"><summary>Ver explicación</summary><p>${valenciaEscape(question.why)}</p><a href="${VALENCIA_EXAM_PDF}" target="_blank" rel="noopener">PDF del cuestionario ↗</a></details></article>`).join('')}`;
  document.querySelectorAll('[data-vlc-review]').forEach(button => button.addEventListener('click', () => {
    const state = valenciaState();
    const question = state.wrong.find(item => item.id === button.dataset.vlcReview);
    if (!question) return;
    const choice = Number(button.dataset.answer);
    const correct = choice === question.correct;
    document.querySelectorAll(`[data-vlc-review="${CSS.escape(question.id)}"]`).forEach((option, index) => {
      option.disabled = true;
      if (index === question.correct) option.classList.add('correct');
      else if (index === choice) option.classList.add('incorrect');
    });
    if (correct) {
      state.wrong = state.wrong.filter(item => item.id !== question.id);
      valenciaSave(state);
      $vlc(`#vlc-review-${CSS.escape(question.id)}`).innerHTML = '<p class="feedback good">¡Bien! Pregunta repasada y retirada de pendientes.</p>';
      setTimeout(valenciaRenderReview, 800);
    } else {
      $vlc(`#vlc-review-${CSS.escape(question.id)}`).innerHTML = '<p class="feedback bad">Todavía no. Revisa la respuesta correcta e inténtalo otra vez más tarde.</p>';
    }
  }));
}

function valenciaRenderQuestion() {
  window.stopQuizSpeech();
  const area = $vlc('#vlc-quiz-area');
  if (valenciaIndex >= valenciaTest.length) {
    area.innerHTML = `<div class="result-card panel"><span class="stat-icon green">✓</span><h2>Test terminado</h2><p>Has acertado <strong>${valenciaSession.right}</strong> y fallado <strong>${valenciaSession.wrong}</strong> de ${valenciaTest.length} preguntas.</p><button class="primary-button" id="vlc-again">Hacer otro test →</button></div>`;
    $vlc('#vlc-again').addEventListener('click', valenciaBeginTest);
    return;
  }
  const question = valenciaTest[valenciaIndex];
  area.innerHTML = `<div class="quiz-card panel"><div class="quiz-meta"><span>EXAMEN AUXILIAR 2025 · PREGUNTA ${question.number}</span><span>PREGUNTA ${valenciaIndex + 1} / ${valenciaTest.length}</span></div><div class="quiz-progress"><span style="width:${(valenciaIndex + 1) / valenciaTest.length * 100}%"></span></div><div class="quiz-question"><h2>${valenciaEscape(question.q)}</h2><button class="secondary-button read-question" type="button" data-read-question aria-pressed="false" ${window.quizSpeechAvailable() ? '' : 'disabled title="La lectura en voz alta no está disponible en este navegador"'}>🔊 Escuchar pregunta y respuestas</button></div><div class="answers">${question.opts.map((option, index) => `<button class="answer" type="button" data-vlc-answer="${index}"><b>${String.fromCharCode(65 + index)}</b>${valenciaEscape(option)}</button>`).join('')}</div><div class="feedback-slot"></div><div class="quiz-actions"><button class="secondary-button" id="vlc-next" disabled>${valenciaIndex + 1 === valenciaTest.length ? 'Ver resultado' : 'Siguiente pregunta →'}</button></div></div>`;
  area.querySelectorAll('[data-vlc-answer]').forEach(button => button.addEventListener('click', () => valenciaRespond(question, Number(button.dataset.vlcAnswer), area)));
  $vlc('#vlc-next').addEventListener('click', () => {
    valenciaIndex++;
    valenciaRenderQuestion();
  });
}

function valenciaRespond(question, choice, area) {
  const state = valenciaState();
  const correct = choice === question.correct;
  state.stats.answered++;
  if (correct) {
    state.stats.correct++;
    valenciaSession.right++;
    state.wrong = state.wrong.filter(item => item.id !== question.id);
  } else {
    valenciaSession.wrong++;
    if (!state.wrong.some(item => item.id === question.id)) state.wrong.push(question);
  }
  state.answers[question.id] = choice;
  valenciaSave(state);
  area.querySelectorAll('.answer').forEach((button, index) => {
    button.disabled = true;
    if (index === question.correct) button.classList.add('correct');
    else if (index === choice) button.classList.add('incorrect');
  });
  area.querySelector('.feedback-slot').innerHTML = `<div class="feedback ${correct ? 'good' : 'bad'}"><strong>${correct ? '¡Correcto!' : 'Respuesta incorrecta'}</strong><p>${valenciaEscape(question.why)}</p><a href="${VALENCIA_EXAM_PDF}" target="_blank" rel="noopener">Consultar el PDF del cuestionario ↗</a>${correct ? '' : '<small>Se ha añadido a Repasar fallos.</small>'}</div>`;
  $vlc('#vlc-next').disabled = false;
}

function valenciaBeginTest() {
  if (!valenciaQuestions.length) return;
  const size = $vlc('#vlc-test-size').value;
  const ordered = [...valenciaQuestions];
  if (size !== 'all') {
    for (let index = ordered.length - 1; index > 0; index--) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [ordered[index], ordered[swapIndex]] = [ordered[swapIndex], ordered[index]];
    }
  }
  valenciaTest = ordered.slice(0, size === 'all' ? ordered.length : Number(size));
  valenciaIndex = 0;
  valenciaSession = { right: 0, wrong: 0 };
  $vlc('#vlc-quiz-source').innerHTML = `<a class="material-link" href="${VALENCIA_EXAM_PDF}" target="_blank" rel="noopener">PDF del cuestionario Auxiliar Administrativo ↗</a><span>${valenciaQuestions.length} preguntas con respuesta</span>`;
  valenciaRenderQuestion();
}

async function valenciaLoadQuestionBank() {
  const response = await fetch(new URL(VALENCIA_EXAM_PATH, location.href), { cache: 'no-cache' });
  if (!response.ok) throw new Error(`No se pudo cargar el banco de preguntas: HTTP ${response.status}`);
  const data = await response.json();
  if (!Array.isArray(data.preguntas) || !data.preguntas.length) throw new Error('El archivo del cuestionario no contiene preguntas.');
  valenciaQuestions = data.preguntas.map(item => {
    const options = Object.entries(item.opciones || {}).sort(([a], [b]) => a.localeCompare(b));
    const correctKey = String(item.respuesta_correcta || '').toLowerCase();
    if (!item.pregunta || options.length < 2 || !options.some(([key]) => key === correctKey)) {
      throw new Error(`La pregunta ${item.numero} tiene opciones o respuesta incorrectas en el JSON.`);
    }
    const topicNumber = Number.isInteger(item.tema_numero) && item.tema_numero >= 1 && item.tema_numero <= valenciaTopics.length
      ? item.tema_numero
      : null;
    const question = {
      id: `valencia-2025-${item.numero}`,
      number: item.numero,
      q: item.pregunta.replace(/^T\d+(?:\+\d+)*\s*[-–:]?\s*/i, '').trim(),
      opts: options.map(([, text]) => text),
      correct: options.findIndex(([key]) => key === correctKey),
      why: item.explicacion || 'Consulta el PDF original y las bases de la convocatoria.',
      topicNumber
    };
    question.studyReference = valenciaQuestionArticleReference(question);
    return question;
  });
  $vlc('#vlc-test-size').querySelector('[value="all"]').textContent = `Cuestionario completo · ${valenciaQuestions.length}`;
  $vlc('#vlc-start-test').disabled = false;
  $vlc('#vlc-start-test').textContent = 'Comenzar test →';
  $vlc('#vlc-start-full-exam').disabled = false;
  $vlc('#vlc-exam-status').textContent = `${valenciaQuestions.length} preguntas cargadas; todas incluyen una respuesta indicada y una explicación.`;
  valenciaRenderTopics();
}

$vlc('#vlc-start-test').addEventListener('click', valenciaBeginTest);
$vlc('#vlc-start-full-exam').addEventListener('click', () => {
  $vlc('#vlc-test-size').value = 'all';
  valenciaSetView('test');
  valenciaBeginTest();
});
$vlc('#vlc-exam-links').innerHTML = `<a class="material-link" href="${VALENCIA_EXAM_PDF}" target="_blank" rel="noopener">PDF de exámenes Auxiliar Administrativo ↗</a> <a class="material-link" href="OPOSICIONES/AUX ADM AYUNT VALENCIA/TEMARIO/bop 134_bases convocatoria.pdf" target="_blank" rel="noopener">Bases de la convocatoria ↗</a>`;

valenciaRenderStats();
valenciaRenderTopics();
valenciaLoadQuestionBank().catch(error => {
  console.error(error);
  const message = `No se pudo cargar el banco de preguntas. ${error.message}`;
  $vlc('#vlc-exam-status').textContent = message;
  $vlc('#vlc-start-test').textContent = 'Preguntas no disponibles';
});
