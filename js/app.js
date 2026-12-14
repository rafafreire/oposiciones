const CONFIG=window.oppositionConfig||{},$=s=>document.querySelector(s), KEY=CONFIG.progressKey||'opogva-progress-v2';
const fresh=()=>({done:[],wrong:[],answers:{},topicProgress:{},testHistory:[],stats:{answered:0,correct:0}});
let audioAvailable=new Set(),topicFilter='all';const audioHrefFor=n=>new URL(`assets/audio/tema-${String(n).padStart(2,'0')}.mp3`,location.href).href;
function state(){try{return {...fresh(),...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{return fresh()}}
function persist(s){if(s.activeTest){const attempt=s.testHistory?.find(item=>item.id===s.activeTest.attemptId);if(attempt)attempt.resumeData=s.activeTest}localStorage.setItem(KEY,JSON.stringify(s));renderStats();if($('#view-fallos')?.classList.contains('active-view'))renderAttemptHistory(s)}
function view(name){document.querySelectorAll('.view').forEach(x=>x.classList.remove('active-view'));$(`#view-${name}`).classList.add('active-view');document.querySelectorAll('.nav-item').forEach(x=>x.classList.toggle('active',x.dataset.view===name));if(name==='fallos')renderReview();if(name==='audios')refreshAudioLibrary();if(name==='test'||name==='examenes')showResumePrompt();window.scrollTo({top:0,behavior:'smooth'})}
document.querySelectorAll('[data-view]').forEach(x=>x.addEventListener('click',()=>view(x.dataset.view)));document.querySelector('#opposition-switch')?.addEventListener('change',e=>{if(e.target.value==='gva')window.location.href='index.html';if(e.target.value==='age')window.location.href='age.html';if(e.target.value==='admin-age')window.location.href='admin-age.html';if(e.target.value==='gsi-age')window.location.href='gsi-age.html';if(e.target.value==='admin-gva')window.location.href='admin-gva.html';if(e.target.value==='tai-age')window.location.href='tai-age.html'});
const gvaOppositionSwitch = document.querySelector('#opposition-switch');
if (gvaOppositionSwitch && ![...gvaOppositionSwitch.options].some(option => option.value === 'admin-gva')) {
  const adminOption = document.createElement('option');
  adminOption.value = 'admin-gva';
  adminOption.textContent = 'Administrativo GVA';
  gvaOppositionSwitch.append(adminOption);
}
document.querySelectorAll('[data-go]').forEach(x=>x.addEventListener('click',()=>view(x.dataset.go)));
function sourceList(t){return [['Bases · Anexo IV (DOGV)',DOGV],...t.src.map(k=>S[k]),...(t.extra||[])]}
function topicStudy(s,n){return {status:s.done.includes(n)?'done':'pending',rating:0,read:false,testAttempts:0,...(s.topicProgress?.[n]||{}),status:s.topicProgress?.[n]?.status||(s.done.includes(n)?'done':'pending')}}function renderStats(){const s=state(),completed=topics.filter(t=>topicStudy(s,t.n).status==='done').length;$('#topics-done').textContent=completed;$('#topic-progress').style.width=`${completed/topics.length*100}%`;
$('#answered-count').textContent=s.stats.answered;$('#correct-count').textContent=s.stats.correct;$('#missed-count').textContent=s.wrong.length;$('#error-badge').textContent=s.wrong.length;
$('#block-progress').innerHTML=[['Parte general',topics.filter(t=>t.b==='general')],['Parte especial',topics.filter(t=>t.b==='especial')]].map(([label,arr])=>{const n=arr.filter(t=>topicStudy(s,t.n).status==='done').length;return `<div class="block-row"><div><strong>${label}</strong><span>${n} de ${arr.length} temas</span></div><div class="progress-track"><span style="width:${n/arr.length*100}%"></span></div></div>`}).join('');const remaining=topics.filter(t=>topicStudy(s,t.n).status!=='done');$('#topic-remaining').innerHTML=remaining.length?`<p>Te quedan <strong>${remaining.length} temas</strong> por completar:</p><ul>${remaining.slice(0,6).map(t=>`<li>Tema ${String(t.n).padStart(2,'0')} · ${t.title} <span>${topicStudy(s,t.n).status==='progress'?'En curso':'Pendiente'}</span></li>`).join('')}</ul>${remaining.length>6?`<small>y ${remaining.length-6} más</small>`:''}`:'<p class="all-topics-done">✓ Has completado todos los temas.</p>'}function renderAudioList(){
 const list=$('#audio-list');if(!list)return;
 list.innerHTML=topics.map(t=>{const available=audioAvailable.has(t.n),number=String(t.n).padStart(2,'0'),file=`OpoGVA-Tema-${number}.mp3`;return `<article class="audio-card"><div class="audio-card-copy"><span class="audio-topic-number">${number}</span><div><small>${t.b==='general'?'PARTE GENERAL':'PARTE ESPECIAL'}</small><strong>${t.title}</strong><span class="audio-status ${available?'is-available':''}">${available?'MP3 disponible':'MP3 no generado'}</span></div></div>${available?`<a class="audio-download" href="${audioHrefFor(t.n)}" download="${file}">Descargar MP3</a>`:`<button class="audio-download is-unavailable" type="button" disabled>MP3 no generado</button>`}</article>`}).join('');
 const count=$('#audio-count');if(count)count.textContent=`${audioAvailable.size}/${topics.length}`;
}
async function refreshAudioLibrary(){
 const summary=$('#audio-summary');
 try{const response=await fetch(new URL('assets/audio/manifest.json',location.href),{cache:'no-store'});if(!response.ok)throw new Error('Manifest not available');const manifest=await response.json();audioAvailable=new Set((Array.isArray(manifest.available)?manifest.available:[]).map(Number).filter(n=>Number.isInteger(n)&&n>=1&&n<=topics.length));if(summary)summary.textContent=`${audioAvailable.size} de ${topics.length} audios disponibles para descargar.`}
 catch{audioAvailable=new Set();if(summary)summary.textContent='No se pudo leer la lista de audios. Abre la aplicacion desde GitHub Pages o un servidor web.'}
 renderAudioList();renderTopics(topicFilter);
}
function renderTopics(filter='all'){
 if(CONFIG.exams!==false){
 topicFilter=filter;
 const s=state(),list=topics.filter(t=>filter==='all'||t.b===filter);
 $('#topic-list').innerHTML=list.map(t=>{
  const p=topicStudy(s,t.n),status=p.status==='done'?'Estudiado':p.status==='progress'?'En curso':'Pendiente',rating=p.rating||0,number=String(t.n).padStart(2,'0');
  return '<article class="topic-card age-topic gva-study-card" data-material="'+t.n+'">'
   +'<button class="age-topic-open" type="button" data-open-topic="'+t.n+'" aria-label="Abrir el tema '+number+' en una ventana nueva"><span class="topic-number">'+number+'</span><span class="topic-title"><small>'+(t.b==='general'?'PARTE GENERAL':'PARTE ESPECIAL')+'</small><strong>'+t.title+'</strong></span><span class="topic-state '+(p.status==='done'?'is-done':'')+'">'+status+'</span><span class="age-topic-arrow" aria-hidden="true">↗</span></button>'
   +'<div class="gva-topic-toolbar"><div class="study-controls gva-study-controls"><label><span>Progreso</span><select data-topic-status="'+t.n+'"><option value="pending" '+(p.status==='pending'?'selected':'')+'>Pendiente</option><option value="progress" '+(p.status==='progress'?'selected':'')+'>En curso</option><option value="done" '+(p.status==='done'?'selected':'')+'>Estudiado</option></select></label>'
   +'<label><span>Autoevaluación</span><select data-topic-rating="'+t.n+'"><option value="0" '+(!rating?'selected':'')+'>Sin valorar</option>'+[1,2,3,4,5].map(value=>'<option value="'+value+'" '+(rating===value?'selected':'')+'>'+value+' · '+['','Inicial','Básico','En progreso','Buen dominio','Lo domino'][value]+'</option>').join('')+'</select></label></div>'
   +'<div class="gva-topic-actions"><button type="button" class="secondary-button" data-open-summary="'+t.n+'" title="Esquema e infografía">Esquema ↗</button><button type="button" class="secondary-button" data-open-test-summary="'+t.n+'" title="Resumen del test">Resumen ↗</button><button type="button" class="secondary-button" data-open-questions="'+t.n+'">Preguntas ↗</button>'+(t.n===1?'<a class="secondary-button" href="ilustraciones-constitucion.html" target="_blank" rel="noopener">Ilustraciones ↗</a>':'')+'<button type="button" class="secondary-button" data-open-topic="'+t.n+'">Tema completo ↗</button></div>'
   +'<div class="gva-study-checks"><label class="study-check"><input type="checkbox" data-topic-read="'+t.n+'" '+(p.read?'checked':'')+'><span>He leído el tema</span></label><label class="study-check"><input type="checkbox" data-topic-complete="'+t.n+'" '+(p.status==='done'?'checked':'')+'><span>Temario completado</span></label></div></div>'
   +'</article>';
 }).join('');
 }else{
 topicFilter=filter;const s=state(),openTopics=new Set([...document.querySelectorAll('#topic-list .topic-card[open]')].map(card=>card.dataset.material)),list=topics.filter(t=>filter==='all'||t.b===filter);
 $('#topic-list').innerHTML=list.map(t=>{const p=topicStudy(s,t.n),status=p.status==='done'?'Estudiado':p.status==='progress'?'En curso':'Pendiente',rating=p.rating||0;return `<details class="topic-card" data-material="${t.n}"><summary><span class="topic-number">${String(t.n).padStart(2,'0')}</span><span class="topic-title"><small>${t.b==='general'?'PARTE GENERAL':'PARTE ESPECIAL'}</small><strong>${t.title}</strong></span><span class="topic-state ${p.status==='done'?'is-done':''}">${status} · ${rating?`Nivel ${rating}/5`:'Sin valorar'}</span><button type="button" class="topic-summary-button" data-open-summary="${t.n}">Esquema e infografía ↗</button></summary><div class="topic-quick-controls"><div class="study-controls"><label>Progreso<select data-topic-status="${t.n}"><option value="pending" ${p.status==='pending'?'selected':''}>Pendiente</option><option value="progress" ${p.status==='progress'?'selected':''}>En curso</option><option value="done" ${p.status==='done'?'selected':''}>Estudiado</option></select></label><label>Autoevaluación<select data-topic-rating="${t.n}"><option value="0" ${rating===0?'selected':''}>Sin valorar</option><option value="1" ${rating===1?'selected':''}>1 · Necesito empezar</option><option value="2" ${rating===2?'selected':''}>2 · Básico</option><option value="3" ${rating===3?'selected':''}>3 · En progreso</option><option value="4" ${rating===4?'selected':''}>4 · Buen dominio</option><option value="5" ${rating===5?'selected':''}>5 · Lo domino</option></select></label></div></div><div class="topic-card-actions"><button type="button" class="topic-window-button" data-open-summary="${t.n}">Ver infografía y resumen ↗</button><button type="button" class="topic-window-button" data-open-topic="${t.n}">Abrir tema completo ↗</button></div><div class="topic-body"><p>${t.detail}</p><div class="markdown-body"><p class="loading-material">Cargando el temario completo…</p></div><div class="source-links"><strong>Fuentes oficiales</strong>${sourceList(t).map(([label,url])=>`<a href="${url}" target="_blank" rel="noopener">${label} ↗</a>`).join('')}</div><div class="topic-actions"><button class="secondary-button" data-test-topic="${t.n}">Test de este tema →</button>${audioAvailable.has(t.n)?`<a class="audio-download" href="${audioHrefFor(t.n)}" download="OpoGVA-Tema-${String(t.n).padStart(2,'0')}.mp3">Descargar MP3</a>`:`<button class="audio-download is-unavailable" type="button" disabled>MP3 no generado</button>`}</div></div></details>`}).join('');
 document.querySelectorAll('#topic-list .topic-card').forEach(card=>{if(openTopics.has(card.dataset.material))card.open=true});
 if(CONFIG.exams!==false)document.querySelectorAll('#topic-list .topic-card-actions [data-open-summary]').forEach(summaryButton=>{const testButton=document.createElement('button');testButton.type='button';testButton.className='topic-window-button topic-test-summary-button';testButton.dataset.openTestSummary=summaryButton.dataset.openSummary;testButton.textContent='Resumen test ↗';summaryButton.insertAdjacentElement('afterend',testButton)});
 document.querySelectorAll('.topic-card[data-material]').forEach(d=>d.addEventListener('toggle',()=>{if(!d.open||d.dataset.loaded)return;try{const n=Number(d.dataset.material),encoded=window.topicMaterialB64?.[n];if(!encoded)throw new Error('Falta el archivo del tema');const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0)),markdown=new TextDecoder('utf-8').decode(bytes);d.querySelector('.markdown-body').innerHTML=markdownToHtml(markdown);d.dataset.loaded='true'}catch(e){d.querySelector('.markdown-body').innerHTML='<p>No se pudo mostrar el temario de este tema.</p>'}}));
 }
 const update=(n,change)=>{const st=state();st.topicProgress=st.topicProgress||{};st.topicProgress[n]={...topicStudy(st,n),...change};if(st.topicProgress[n].status==='done'){if(!st.done.includes(n))st.done.push(n)}else st.done=st.done.filter(x=>x!==n);persist(st);renderTopics(filter)};
 document.querySelectorAll('[data-topic-status]').forEach(select=>select.addEventListener('change',()=>update(Number(select.dataset.topicStatus),{status:select.value})));
 document.querySelectorAll('[data-topic-read]').forEach(input=>input.addEventListener('change',()=>update(Number(input.dataset.topicRead),{read:input.checked})));
 document.querySelectorAll('[data-topic-complete]').forEach(input=>input.addEventListener('change',()=>update(Number(input.dataset.topicComplete),{status:input.checked?'done':'progress'})));
 document.querySelectorAll('[data-topic-rating]').forEach(select=>select.addEventListener('change',()=>update(Number(select.dataset.topicRating),{rating:Number(select.value)})));
}function openTopicFromHash(){const match=location.hash.match(/^#tema-(\d{2})$/);if(!match)return;view('temario');const card=document.querySelector(`.topic-card[data-material=\"${Number(match[1])}\"]`);if(!card)return;requestAnimationFrame(()=>card.scrollIntoView({behavior:'smooth',block:'start'}))}window.addEventListener('hashchange',openTopicFromHash);document.addEventListener('click',e=>{const questionsButton=e.target.closest('[data-open-questions]');if(questionsButton){e.preventDefault();e.stopPropagation();openTopicQuestions(Number(questionsButton.dataset.openQuestions));return}const topicLink=e.target.closest('[data-topic-link]');if(topicLink){e.preventDefault();const hash=`#tema-${String(topicLink.dataset.topicLink).padStart(2,'0')}`;if(location.hash===hash)openTopicFromHash();else location.hash=hash;return}const summaryLink=e.target.closest('[data-open-summary]');if(summaryLink){e.preventDefault();e.stopPropagation();window.openTopicSummary(Number(summaryLink.dataset.openSummary));return}const b=e.target.closest('[data-open-topic]');if(b){openTopicWindow(Number(b.dataset.openTopic));return}const summary=e.target.closest('.topic-card>summary');if(summary){e.preventDefault();openTopicWindow(Number(summary.parentElement.dataset.material))}});
function openTopicWindow(n){
 const topic=topics.find(t=>t.n===n),encoded=window.topicMaterialB64?.[n];
 if(!topic||!encoded)return;
 const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0)),markdown=new TextDecoder('utf-8').decode(bytes),content=renderArticleCards(markdownToHtml(markdown)),title=topic.title;
 const audioHref=new URL(`assets/audio/tema-${String(n).padStart(2,'0')}.mp3`,location.href).href,manifestHref=new URL('assets/audio/manifest.json',location.href).href;
 const html=`<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><style>*{box-sizing:border-box}body{margin:0;background:#f5f7f2;color:#263328;font:16px/1.8 system-ui,-apple-system,"Segoe UI",sans-serif}.bar{position:sticky;top:0;z-index:2;background:#fff;border-bottom:1px solid #e5ebe3;padding:10px 20px;font-size:12px;color:#55705a}.bar-inner{max-width:900px;margin:auto;display:flex;align-items:center;justify-content:space-between;gap:12px}.bar a{color:#286342}.back-button,.speech-button{border:1px solid #dce8da;background:#f5f8f3;color:#286342;border-radius:7px;padding:8px 11px;font:600 12px system-ui;cursor:pointer}.download-audio{background:#286342;color:#fff;border-color:#286342;text-decoration:none}.download-audio[hidden],#mp3-unavailable[hidden]{display:none}.speech-controls{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.speech-button:disabled{opacity:.5;cursor:default}.speech-status{font-size:11px;color:#6a7a6c;min-width:90px}.speech-speed-label{display:flex;align-items:center;gap:5px;font-size:11px;color:#55705a}.speech-speed{border:1px solid #dce8da;background:#fff;color:#286342;border-radius:6px;padding:6px;font:12px system-ui}.speech-progress{max-width:900px;margin:9px auto 0;display:flex;align-items:center;gap:10px}.speech-progress label{font-size:11px;white-space:nowrap}.speech-progress input{flex:1;min-width:70px;accent-color:#286342;cursor:pointer}.speech-progress output{font-size:11px;white-space:nowrap;color:#55705a}.speech-highlight{background:#fff2b8!important;color:#263328;border-radius:3px;box-shadow:inset 0 0 0 1px #e8c94e}::selection{background:#ffe27a;color:#263328}.bar-links{display:flex;gap:12px;align-items:center}main{max-width:900px;margin:30px auto;padding:30px 42px;background:#fff;border:1px solid #e7ebe4;border-radius:14px;box-shadow:0 8px 30px #233b1710}h1{font:700 28px/1.3 system-ui;color:#245c43;margin:0 0 24px}h2,h3,h4{color:#286342;line-height:1.4;margin:25px 0 8px}p{margin:10px 0}li{margin:6px 0}a{color:#286342;overflow-wrap:anywhere}hr{border:0;border-top:1px solid #e7ebe4;margin:22px 0}code{background:#f2f5f0;padding:2px 5px;border-radius:4px}.article-block{display:block;margin:18px 0;padding:0;border:1px solid #e3ebe1;border-left:4px solid #8bb497;border-radius:10px;background:#f4f8f3}.article-block:nth-of-type(4n+2){background:#f1f6fa;border-color:#e0e9f0;border-left-color:#8baec4}.article-block:nth-of-type(4n+3){background:#fbf7ec;border-color:#f0e8d2;border-left-color:#d5ba72}.article-block:nth-of-type(4n+4){background:#f6f3fa;border-color:#e9e2f1;border-left-color:#aa96c1}.article-block>summary{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 20px;cursor:pointer;list-style:none}.article-block>summary::-webkit-details-marker{display:none}.article-block>summary h1,.article-block>summary h2,.article-block>summary h3,.article-block>summary h4,.article-block>summary p{flex:1;margin:0}.article-block>summary h3:first-child{font-size:18.72px;font-weight:700}.article-block>summary p:first-child{font-weight:700;color:#45664b}.article-toggle-icon{flex:0 0 auto;color:#55705a;font-size:18px;line-height:1}.article-toggle-icon::before{content:"⌃"}.article-block:not([open]) .article-toggle-icon::before{content:"⌄"}.article-content{padding:0 20px 16px}.article-block h2,.article-block h3,.article-block h4{margin-top:8px}.article-content ul,.article-content ol{padding-left:24px}@media(max-width:700px){main{margin:12px;padding:18px 16px;border-radius:10px}h1{font-size:22px}.bar{padding:9px 12px}.bar-inner{justify-content:flex-start;flex-wrap:wrap}.speech-controls{order:3;width:100%}.speech-progress{margin-top:8px;gap:7px;flex-wrap:wrap}.speech-progress label{width:100%}.speech-progress output{font-size:10px}.speech-status{min-width:0}.bar-links{margin-left:auto}.article-block{padding:12px 13px;margin:12px 0}}.exam-reference{margin:18px 0 22px;padding:11px 14px;border:1px solid #ead7a1;border-left:4px solid #d5a32c;border-radius:8px;background:#fff9e8;color:#70591f;font-size:13px;line-height:1.55}.exam-reference>strong{display:block;margin-bottom:6px;color:#705314;font-size:12px}.exam-reference>div{display:flex;flex-wrap:wrap;gap:6px}.exam-reference-year{display:inline-flex;align-items:center;gap:5px;padding:3px 8px;border-radius:999px;background:#fff0c5;color:#604b1d;font-size:11px}.exam-reference-year b{color:#654800}.exam-reference-inline{display:inline-flex;align-items:center;gap:5px;margin-left:12px;vertical-align:middle;flex-wrap:wrap;font:500 10px/1.3 system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:0}.exam-reference-label{color:#8a6821;font-size:9px;font-weight:700}.exam-reference-pill{display:inline-flex;padding:3px 7px;border:1px solid #f0d48c;border-radius:999px;background:#fff2cc;color:#705314;font-size:9px;font-weight:600}.exam-highlight{padding:0 .12em;border-radius:3px;background:#ffe08a;color:#493400;box-shadow:inset 0 -1px 0 #d7a62d;-webkit-box-decoration-break:clone;box-decoration-break:clone}.law-block{margin:22px 0 28px}.law-heading{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:0 0 10px;border-bottom:1px solid #e3ebe1;cursor:pointer;list-style:none;color:#286342}.law-heading::-webkit-details-marker{display:none}.law-heading h2{flex:1;margin:0;font-size:24px}.law-toggle-icon{flex:0 0 auto;color:#55705a;font-size:18px;line-height:1}.law-toggle-icon::before{content:"⌃"}.law-block:not([open]) .law-toggle-icon::before{content:"⌄"}.law-content{padding-top:2px}.law-content .article-block{padding:14px 20px}.law-content .article-block h1,.law-content .article-block h2,.law-content .article-block h3,.law-content .article-block h4{margin-top:0}.law-content .article-block>p:first-child{font-weight:700;color:#286342}</style></head><body><div class="bar"><div class="bar-inner"><button class="back-button" onclick="if(window.opener){window.close()}else{history.back()}">← Volver a la aplicación</button><span>OpoGVA · Tema ${String(n).padStart(2,'0')}</span><div class="speech-controls"><button class="speech-button" id="speak-start" type="button">▶ Escuchar tema</button><label class="speech-speed-label" for="speak-speed">Velocidad<select class="speech-speed" id="speak-speed"><option value="0.7">0,7×</option><option value="0.85">0,85×</option><option value="1" selected>1×</option><option value="1.25">1,25×</option><option value="1.5">1,5×</option><option value="2">2×</option></select></label><button class="speech-button" id="speak-pause" type="button" disabled>⏸ Pausar</button><button class="speech-button" id="speak-stop" type="button" disabled>■ Detener</button><span class="speech-status" id="speak-status" aria-live="polite"></span><span class="speech-status" id="speak-duration" aria-live="polite"></span><a class="speech-button download-audio" id="download-mp3" href="${audioHref}" download="OpoGVA-Tema-${String(n).padStart(2,'0')}.mp3" hidden>Descargar MP3</a><button class="speech-button" id="mp3-unavailable" type="button" disabled>MP3 no generado</button><span class="speech-status" id="audio-status" aria-live="polite">Comprobando audio...</span></div><span class="bar-links"><a href="https://dogv.gva.es/datos/2026/03/27/pdf/2026_8071_es.pdf" target="_blank" rel="noopener">Convocatoria oficial ↗</a></span></div><div class="speech-progress"><label for="speak-progress">Progreso de lectura</label><input id="speak-progress" type="range" min="0" max="1000" value="0" aria-label="Elegir el punto del tema que quieres escuchar"><output id="speak-position" for="speak-progress">0:00 / 0:00 aprox.</output></div></div><main id="reader-content"><h1>${title}</h1>${content}</main><script>(()=>{const download=document.getElementById('download-mp3'),unavailable=document.getElementById('mp3-unavailable'),audioStatus=document.getElementById('audio-status');fetch('${manifestHref}').then(r=>r.ok?r.json():null).then(m=>{if(m?.available?.includes(${n})){download.hidden=false;unavailable.hidden=true;audioStatus.textContent=''}else audioStatus.textContent='Genera y publica el audio para descargarlo'}).catch(()=>{audioStatus.textContent='Disponible cuando el MP3 est? publicado'});const start=document.getElementById('speak-start'),pause=document.getElementById('speak-pause'),stop=document.getElementById('speak-stop'),status=document.getElementById('speak-status'),speed=document.getElementById('speak-speed'),duration=document.getElementById('speak-duration'),progress=document.getElementById('speak-progress'),position=document.getElementById('speak-position'),reader=document.getElementById('reader-content'),synth=window.speechSynthesis;let chunks=[],index=0,active=false,selectedRange=null,totalChars=0,totalWords=0,boundaryTimer=null;if(!synth){start.disabled=true;status.textContent='Lectura en voz alta no disponible';return}function reset(){active=false;pause.disabled=true;stop.disabled=true;pause.textContent='⏸ Pausar';start.disabled=false}function clearHighlight(){if(selectedRange){if(selectedRange.fallback)selectedRange.fallback.classList.remove('speech-highlight');else{const selection=window.getSelection();if(selection)selection.removeAllRanges()}selectedRange=null}}function visibleText(element){const walker=document.createTreeWalker(element,NodeFilter.SHOW_TEXT);let text='',node;const nodes=[];while(node=walker.nextNode()){const value=node.nodeValue;nodes.push({node,start:text.length,end:text.length+value.length});text+=value}return{text,nodes}}function buildChunks(){chunks=[];const selector='h1,h2,h3,h4,h5,h6,p,li,blockquote,td',blocks=[...reader.querySelectorAll(selector)].filter(el=>!el.querySelector(selector));let words=0;for(const element of blocks){const data=visibleText(element),text=data.text.trim();if(!text)continue;const leading=data.text.length-data.text.trimStart().length;words+=(text.match(/\\S+/g)||[]).length;for(let startAt=0;startAt<text.length;){let endAt=Math.min(startAt+1400,text.length);if(endAt<text.length){const space=text.lastIndexOf(' ',endAt);if(space>startAt+700)endAt=space}const part=text.slice(startAt,endAt).trim();const trimStart=text.slice(startAt,endAt).length-text.slice(startAt,endAt).trimStart().length;chunks.push({text:part,element,nodes:data.nodes,start:leading+startAt+trimStart,weight:part.length});startAt=endAt}}totalChars=chunks.reduce((sum,chunk)=>sum+chunk.weight,0);totalWords=words;return chunks}function secondsFor(chars){return Math.round((chars/5)/(155*Number(speed.value))*60)}function timeLabel(seconds){const mins=Math.floor(seconds/60),secs=seconds%60;return mins+':'+String(secs).padStart(2,'0')}function updateDuration(){const seconds=secondsFor(totalChars);duration.textContent=totalWords?'Duración aprox. '+timeLabel(seconds):'';updateProgress(index<chunks.length?0:totalChars)}function locate(charOffset,nodes){for(const entry of nodes){if(charOffset<=entry.end)return{node:entry.node,offset:Math.max(0,charOffset-entry.start)}}const last=nodes[nodes.length-1];return last?{node:last.node,offset:last.node.length}:null}function highlightChunk(chunk,charIndex,charLength,shouldScroll=false){clearHighlight();if(!chunk)return;const startAt=locate(chunk.start+Math.max(0,charIndex),chunk.nodes),endAt=locate(chunk.start+Math.max(0,charIndex)+(charLength||1),chunk.nodes);if(!startAt||!endAt)return;try{const range=document.createRange();range.setStart(startAt.node,Math.min(startAt.offset,startAt.node.length));range.setEnd(endAt.node,Math.min(endAt.offset,endAt.node.length));const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);selectedRange=range}catch(e){chunk.element.classList.add('speech-highlight');selectedRange={fallback:chunk.element}}if(shouldScroll)chunk.element.scrollIntoView({block:'center',behavior:'smooth'})}function updateProgress(offset){const bounded=Math.max(0,Math.min(totalChars,offset));progress.value=totalChars?String(Math.round(bounded/totalChars*1000)):'0';position.textContent=timeLabel(secondsFor(bounded))+' / '+timeLabel(secondsFor(totalChars))+' aprox.'}function speakNext(){if(!active)return;if(index>=chunks.length){clearHighlight();status.textContent='Lectura terminada';updateProgress(totalChars);reset();return}const chunk=chunks[index],chunkIndex=index++;const utterance=new SpeechSynthesisUtterance(chunk.text);utterance.lang='es-ES';utterance.rate=Number(speed.value);const voice=synth.getVoices().find(v=>/^es(-|_)/i.test(v.lang));if(voice)utterance.voice=voice;let prefix=chunks.slice(0,chunkIndex).reduce((sum,item)=>sum+item.weight,0);utterance.onstart=()=>{status.textContent='Leyendo…';highlightChunk(chunk,0,1,true);updateProgress(prefix);boundaryTimer=setTimeout(()=>{clearHighlight();chunk.element.classList.add('speech-highlight');selectedRange={fallback:chunk.element}},700)};utterance.onboundary=event=>{if(event.name==='word'||event.charLength){clearTimeout(boundaryTimer);boundaryTimer=null;const spokenLength=event.charLength||((chunk.text.slice(event.charIndex).match(/^\\S+/)||[''])[0].length)||1;highlightChunk(chunk,event.charIndex,spokenLength);updateProgress(prefix+Math.min(chunk.weight,event.charIndex))}};utterance.onend=()=>{clearTimeout(boundaryTimer);boundaryTimer=null;updateProgress(prefix+chunk.weight);speakNext()};utterance.onerror=()=>{status.textContent='No se pudo continuar la lectura';reset()};synth.speak(utterance)}function startFrom(target){if(!chunks.length)buildChunks();clearTimeout(boundaryTimer);boundaryTimer=null;synth.cancel();clearHighlight();let chars=totalChars*(target/1000),sum=0;index=0;while(index<chunks.length-1&&sum+chunks[index].weight<chars){sum+=chunks[index].weight;index++}active=true;pause.disabled=false;stop.disabled=false;start.disabled=true;status.textContent='Leyendo…';speakNext()}progress.addEventListener('change',()=>startFrom(Number(progress.value)));speed.addEventListener('change',()=>{if(active){const point=Number(progress.value);startFrom(point)}else updateDuration()});start.addEventListener('click',()=>startFrom(Number(progress.value)));pause.addEventListener('click',()=>{if(synth.paused){synth.resume();pause.textContent='⏸ Pausar';status.textContent='Leyendo…'}else if(synth.speaking){synth.pause();pause.textContent='▶ Continuar';status.textContent='Lectura en pausa'}});stop.addEventListener('click',()=>{clearTimeout(boundaryTimer);boundaryTimer=null;synth.cancel();clearHighlight();status.textContent='Lectura detenida';reset()});buildChunks();updateDuration();window.addEventListener('beforeunload',()=>synth.cancel())})();</script></body></html>`;
 const url=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'})),win=window.open(url,'_blank');
 if(!win){URL.revokeObjectURL(url);return}
 setTimeout(()=>URL.revokeObjectURL(url),60000)
}function renderArticleCards(html){
 const boundary=/(?=<(?:p|h[1-6])>Art(?:ículo)?\.?\s+\d+[a-z]?(?:\s|<)|<h2(?:\s|>))/i;
 const pieces=html.split(boundary),outside=[];let lawTitle='',lawParts=[],article='';
 const flushArticle=()=>{if(article){const block=`<section class="article-block">${article}</section>`;if(lawTitle)lawParts.push(block);else outside.push(block);article=''}};
 const flushLaw=()=>{flushArticle();if(lawTitle){outside.push(`<details class="law-block" open><summary class="law-heading">${lawTitle}<span class="law-toggle-icon" aria-hidden="true"></span></summary><div class="law-content">${lawParts.join('')}</div></details>`);lawTitle='';lawParts=[]}};
 for(const piece of pieces){
  if(/^<h2(?:\s|>)/i.test(piece)&&!/^<h2(?:\s[^>]*)?>Art(?:ículo)?\.?\s+\d+/i.test(piece)){flushLaw();lawTitle=piece.match(/^<h2(?:\s[^>]*)?>[\s\S]*?<\/h2>/i)?.[0]||piece;const rest=piece.slice(lawTitle.length);if(rest)lawParts.push(rest);continue}
  const header=piece.match(/^(<(p|h[1-6])(?:\s[^>]*)?>Art(?:ículo)?\.?\s+\d+[a-z]?[\s\S]*?<\/\2>)/i);
  if(header){flushArticle();article=header[1]+piece.slice(header[1].length);continue}
  if(lawTitle){if(article)article+=piece;else lawParts.push(piece)}else outside.push(piece)
 }
 flushLaw();flushArticle();return outside.join('')
}function markdownToHtml(source){const escape=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');const inline=s=>escape(s).replace(/\[\[HIGHLIGHT\]\](.+?)\[\[\/HIGHLIGHT\]\]/g,'<mark class="exam-highlight">$1</mark>').replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>').replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>').replace(/`([^`]+)`/g,'<code>$1</code>');const lines=source.replace(/\r/g,'').split('\n'),out=[];let para=[],list='';const flush=()=>{if(para.length){out.push(`<p>${inline(para.join(' '))}</p>`);para=[]}if(list){out.push(`</${list}>`);list=''}};for(const line of lines){const trim=line.trim();if(!trim){if(list!=='ol')flush();continue}const exam=trim.match(/^\[\[EXAM-REF:(.+)\]\]$/);if(exam){flush();const refs=exam[1].split('|').map(item=>{const [year,questions]=item.split(':');return `<span class="exam-reference-pill">${escape(year)} ${escape(questions)}</span>`}).join('');const badge=`<span class="exam-reference-inline"><span class="exam-reference-label">Preguntado en</span>${refs}</span>`;if(out.length&&/^<h[23]>/i.test(out[out.length-1]))out[out.length-1]=out[out.length-1].replace('</h3>',badge+'</h3>');else out.push(badge);continue}const h=trim.match(/^(#{1,6})\s+(.+)$/);if(h){flush();const n=h[1].length;out.push(`<h${n}>${inline(h[2])}</h${n}>`);continue}if(/^(-{3,}|_{3,})$/.test(trim)){flush();out.push('<hr>');continue}const li=trim.match(/^[-*]\s+(.+)$/),oi=trim.match(/^\d+[.)]\s+(.+)$/);if(li||oi){para.length&&flush();const type=li?'ul':'ol';if(list!==type){if(list)out.push(`</${list}>`);list=type;out.push(`<${list}>`)}out.push(`<li>${inline((li||oi)[1])}</li>`);continue}if(list)flush();para.push(trim)}flush();return out.join('')}
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('active',x===b));renderTopics(b.dataset.filter)}));document.querySelector('#refresh-audios')?.addEventListener('click',refreshAudioLibrary);
const availableExamYears=CONFIG.examYears||['2018','2021','2022','2023'];
const examOptions=CONFIG.exams===false?'':`<optgroup label="Exámenes oficiales anteriores"><option value="exam-all">Todos los exámenes · ${availableExamYears.join(', ')}</option>${[...availableExamYears].reverse().map(year=>`<option value="exam-${year}">Examen completo · ${year}</option>`).join('')}</optgroup>`;
$('#test-topic').insertAdjacentHTML('beforeend',`${examOptions}<optgroup label="Tests por tema">${topics.map(t=>`<option value="${t.n}">Tema ${String(t.n).padStart(2,'0')} · ${t.title}</option>`).join('')}</optgroup>`);
if($('#exam-year'))$('#exam-year').innerHTML=`<option value="all">Todos los exámenes</option>${[...availableExamYears].reverse().map(year=>`<option value="${year}">Examen ${year}</option>`).join('')}`;
$('#test-topic').addEventListener('change',()=>{const isExam=$('#test-topic').value.startsWith('exam-');$('#test-size').disabled=isExam;if(isExam)$('#test-size').value='all'});
let questions=[],idx=0,session={right:0,wrong:0},activeTestAttemptId=null,activeTestRendered=false,examClockInterval=null;
const MAX_TEST_HISTORY=20;
const EXAM_DURATION_MS=120*60*1000;
function currentTest(){return state().activeTest||null}
function saveActiveTest(change={}){
 const st=state();if(!st.activeTest)return;
 Object.assign(st.activeTest,{index:idx,right:session.right,wrong:session.wrong,ungraded:session.ungraded||0,...change});
 persist(st);
}
function formatTestTime(milliseconds){
 const seconds=Math.max(0,Math.floor(milliseconds/1000)),hours=Math.floor(seconds/3600),minutes=Math.floor(seconds%3600/60),remaining=seconds%60;
 return [hours,minutes,remaining].map(value=>String(value).padStart(2,'0')).join(':');
}
function formatTestScore(score){return new Intl.NumberFormat('es-ES',{minimumFractionDigits:2,maximumFractionDigits:2}).format(score)}
function updateExamClock(){
 const active=currentTest();if(!active){if(examClockInterval){window.clearInterval(examClockInterval);examClockInterval=null}return}
 const elapsed=Math.max(0,Date.now()-active.startedAtMs),remaining=Math.max(0,active.timeLimitMs-elapsed);
 document.querySelectorAll('[data-exam-clock]').forEach(clock=>{
  clock.querySelector('[data-clock-available]').textContent=formatTestTime(active.timeLimitMs);
  clock.querySelector('[data-clock-elapsed]').textContent=formatTestTime(elapsed);
  clock.querySelector('[data-clock-remaining]').textContent=formatTestTime(remaining);
  clock.querySelector('[data-clock-correct]').textContent=session.right;
  clock.querySelector('[data-clock-incorrect]').textContent=session.wrong;
  clock.classList.toggle('is-overtime',remaining===0);
 });
 document.querySelectorAll('[data-resume-clock]').forEach(clock=>{
  clock.querySelector('[data-clock-available]').textContent=formatTestTime(active.timeLimitMs);
  clock.querySelector('[data-clock-elapsed]').textContent=formatTestTime(elapsed);
  clock.querySelector('[data-clock-remaining]').textContent=formatTestTime(remaining);
 });
 if(remaining===0&&activeTestRendered)completeCurrentTest(active.target,true);
}
function startExamClock(){
 if(examClockInterval)return;
 examClockInterval=window.setInterval(updateExamClock,1000);
 updateExamClock();
}
function showResumePrompt(){
 const active=currentTest();if(!active||activeTestRendered)return;
 const elapsed=Math.max(0,Date.now()-active.startedAtMs),remaining=Math.max(0,active.timeLimitMs-elapsed);
 ['#quiz-area','#exam-area'].forEach(selector=>{
  const area=$(selector);if(!area)return;
  area.innerHTML=`<div class="active-exam-resume panel"><p class="eyebrow">PRUEBA GUARDADA EN ESTE DISPOSITIVO</p><h2>Tienes una prueba en curso</h2><p>${escapeHtml(active.mode)} · ${escapeHtml(active.scope)} · ${active.questions.length} preguntas.</p><p data-resume-clock>Tiempo máximo: <strong data-clock-available>${formatTestTime(active.timeLimitMs)}</strong> · Transcurrido: <strong data-clock-elapsed>${formatTestTime(elapsed)}</strong> · Te queda: <strong data-clock-remaining>${formatTestTime(remaining)}</strong></p><div class="quiz-actions"><button class="primary-button" type="button" data-resume-attempt>Retomar prueba →</button><button class="secondary-button" type="button" data-discard-attempt>Descartar prueba</button></div></div>`;
 });
 startExamClock();
}
function startTestAttempt(mode,scope,topicNumbers,target,timeLimitMs=EXAM_DURATION_MS){
 const st=state(),now=new Date().toISOString();st.testHistory=Array.isArray(st.testHistory)?st.testHistory:[];
 const previous=st.testHistory.find(attempt=>attempt.id===st.activeTest?.attemptId&&!attempt.completedAt);
 if(previous)previous.abandonedAt=now;
 const topicsToCount=[...new Set(topicNumbers.map(Number).filter(number=>Number.isInteger(number)&&number>=1&&number<=topics.length))];
 const id=`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`;
 st.testHistory.unshift({id,mode,scope,startedAt:now,topicNumbers:topicsToCount,questionCount:questions.length,answers:[]});
 st.testHistory=st.testHistory.slice(0,MAX_TEST_HISTORY);st.topicProgress=st.topicProgress||{};
 topicsToCount.forEach(number=>{const progress=topicStudy(st,number);st.topicProgress[number]={...progress,testAttempts:(progress.testAttempts||0)+1,lastTestAt:now}});
 activeTestAttemptId=id;activeTestRendered=true;
 st.activeTest={attemptId:id,mode,scope,questions,index:idx,target,startedAtMs:Date.now(),timeLimitMs,markedQuestionIds:[],answers:{},right:0,wrong:0,ungraded:0};
 persist(st);renderTopics(topicFilter);startExamClock();
}
function addTestAnswer(st,q,choice){
 const attempt=st.testHistory?.find(item=>item.id===activeTestAttemptId);if(!attempt)return;
 const correctIndex=q.correct===null||q.correct===undefined?null:q.correct;
 attempt.answers.push({questionId:q.id,question:q.q,options:q.opts,givenIndex:choice,correctIndex,isCorrect:correctIndex===null?null:choice===correctIndex,topicNumber:q.topicNumber||(!q.year?q.n:null),year:q.year||null,number:q.number||null,explanation:q.why||'',answeredAt:new Date().toISOString()});
}
function finishTestAttempt(timedOut=false){
 const st=state(),attempt=st.testHistory?.find(item=>item.id===activeTestAttemptId);if(!attempt||attempt.completedAt)return;
 attempt.completedAt=new Date().toISOString();attempt.elapsedMs=Math.max(0,Date.now()-(st.activeTest?.startedAtMs||Date.now()));attempt.timedOut=timedOut;attempt.correct=session.right;attempt.incorrect=session.wrong;attempt.score=session.right-session.wrong/3;attempt.ungraded=session.ungraded||0;delete attempt.resumeData;delete st.activeTest;activeTestAttemptId=null;activeTestRendered=false;if(examClockInterval){window.clearInterval(examClockInterval);examClockInterval=null}persist(st);
}

function confirmReplaceActiveTest(){const active=currentTest();return !active||confirm('Hay una prueba sin terminar. Si comienzas otra, la actual quedará interrumpida. ¿Quieres continuar?')}
function beginTest(){const pick=$('#test-topic').value;if(pick.startsWith('exam-'))return beginPastExam(pick.slice(5),'#quiz-area',$('#test-size').value,'#quiz-source');if(!confirmReplaceActiveTest())return;let pool=topics.filter(t=>pick==='all'||t.n===Number(pick)).flatMap(t=>t.qs.map((q,i)=>({id:`${t.n}-${i}`,n:t.n,title:t.title,q:q.q,opts:q.opts,correct:q.correct,why:q.why,source:sourceList(t)[0]})));pool.sort(()=>Math.random()-.5);const size=$('#test-size').value;questions=pool.slice(0,size==='all'?pool.length:Number(size));idx=0;session={right:0,wrong:0};$('#exam-area').innerHTML='';$('#exam-source').innerHTML='';$('#quiz-source').innerHTML='';const scope=pick==='all'?'Todos los temas':`Tema ${pick}`;startTestAttempt('Test',scope,questions.map(q=>q.n),'#quiz-area');renderQuestion()}
const examPdf=CONFIG.examYears
 ?Object.fromEntries(CONFIG.examYears.map(year=>[year,`${CONFIG.examPdfPrefix||CONFIG.examPrefix}${year}${CONFIG.examPdfSuffix||'.pdf'}`]))
 :{2018:'EXAMEN_AUXADMGVA_2018_L.pdf',2021:'EXAMEN_AUXADMGVA_2021_L.pdf',2022:'EXAMEN_AUXADMGVA_2022_L.pdf',2023:'EXAMEN_AUXADMGVA_2023_L.pdf',2026:'EXAMEN_AUXADMGVA_2026_L.pdf'};
function questionReferences(q){const topic=q.topicNumber?`<a class="material-link" href="#tema-${String(q.topicNumber).padStart(2,'0')}" data-topic-link="${q.topicNumber}">Consultar Tema ${String(q.topicNumber).padStart(2,'0')} en el temario</a>`:'';const official=q.officialSource?`<a class="material-link" href="${q.officialSource}" target="_blank" rel="noopener">Abrir norma oficial \u2197</a>`:'';return `<div class="answer-references">${topic}${official}</div>`}
async function beginPastExam(year=$('#exam-year').value,target='#exam-area',sizeValue=$('#exam-size').value,sourceSelector='#exam-source'){
 if(typeof year!=='string'||!year)year=$('#exam-year')?.value||'';
 if(!confirmReplaceActiveTest())return;
 const years=String(year)==='all'?Object.keys(examPdf):[String(year)],letters=['A','B','C','D'];
 let recordsByYear;
 try{
  recordsByYear=await Promise.all(years.map(async examYear=>{
   if(!CONFIG.examYears)return window.pastExams?.[examYear]||[];
  const path=`${CONFIG.examQuestionDirectory||CONFIG.examDirectory}/${CONFIG.examPrefix}${examYear}.json`;
   const response=await fetch(new URL(path,location.href),{cache:'no-store'});
   if(!response.ok)throw new Error(`No se pudo cargar el examen ${examYear}`);
   const records=await response.json();
   return records.map(item=>({number:item.numero,question:item.pregunta||item.enunciado,options:item.opciones,correct:item.respuesta_correcta,explanation:item.explicacion,topicNumber:item.tema_numero||item.topicNumber||null,officialSource:item.fuente_oficial||item.officialSource||null}));
  }));
 }catch(error){
  $(target).innerHTML=`<div class="panel">No se pudieron cargar los exámenes oficiales: ${escapeHtml(error.message)}</div>`;
  return;
 }
 const pool=years.flatMap((examYear,yearIndex)=>(recordsByYear[yearIndex]||[]).filter(x=>x.options).map(x=>{
  const answer=String(x.correct).toUpperCase(),correct=letters.indexOf(answer),optionMap=Object.fromEntries(Object.entries(x.options).map(([key,value])=>[key.toUpperCase(),value])),opts=letters.map(key=>optionMap[key]).filter(value=>typeof value==='string');
  const sourcePath=`${CONFIG.examDirectory||'OPOSICIONES/AUX ADM GVA/EXAMENES'}/${examPdf[examYear]}`;
  return {id:`exam-${examYear}-${x.number}`,n:x.number,year:examYear,number:x.number,q:x.question,opts,correct:correct>=0?correct:null,topicNumber:x.topicNumber||null,officialSource:x.officialSource||null,why:x.explanation||(correct>=0?`La plantilla de respuestas de este examen señala la opción ${answer}.`:'Este examen no incluye la respuesta correcta en la plantilla; esta pregunta no se puntuará.'),source:[`PDF del examen ${examYear}`,encodeURI(sourcePath)]}
 }).filter(x=>x.opts.length===4));
 questions=pool.slice(0,sizeValue==='all'?pool.length:Number(sizeValue));idx=0;session={right:0,wrong:0};
 const other=target==='#exam-area'?'#quiz-area':'#exam-area';$(other).innerHTML='';$(target).innerHTML='';$(target==='#exam-area'?'#quiz-source':'#exam-source').innerHTML='';
 const links=years.map(examYear=>`<a class="material-link" href="${encodeURI(`OPOSICIONES/AUX ADM GVA/EXAMENES/${examPdf[examYear]}`)}" target="_blank" rel="noopener">PDF examen ${examYear} ↗</a>`).join(' ');
 $(sourceSelector).innerHTML=`${links}<span>${pool.length} preguntas; ${pool.filter(question=>question.correct!==null).length} con respuesta en plantilla</span>`;
 if(!pool.length){$(target).innerHTML='<div class="empty-review panel"><h2>No hay preguntas con respuesta disponible</h2><p>Revisa los JSON de los exámenes o consulta los PDF originales.</p></div>';return}
 const durationMinutes=Number($('#exam-duration')?.value||120);
 const timeLimitMs=Number.isFinite(durationMinutes)&&durationMinutes>0?durationMinutes*60*1000:EXAM_DURATION_MS;
 startTestAttempt('Examen',years.join(', '),questions.map(q=>q.topicNumber).filter(Boolean),target,timeLimitMs);
 renderQuestion(target)
}
function resumeActiveTest(attemptId=null){
 let active=currentTest();
 if(attemptId&&active?.attemptId!==attemptId){
  const st=state(),attempt=st.testHistory?.find(item=>item.id===attemptId);
  if(!attempt||attempt.completedAt||!attempt.resumeData)return;
  if(active&&!confirmReplaceActiveTest())return;
  if(active){const previous=st.testHistory.find(item=>item.id===active.attemptId);if(previous)previous.abandonedAt=new Date().toISOString()}
  st.activeTest={...attempt.resumeData,attemptId:attempt.id};delete attempt.abandonedAt;persist(st);active=st.activeTest;
 }
 if(!active)return;
 questions=active.questions;idx=active.index||0;session={right:active.right||0,wrong:active.wrong||0,ungraded:active.ungraded||0};activeTestAttemptId=active.attemptId;activeTestRendered=true;
 const target=active.target==='#exam-area'?'#exam-area':'#quiz-area';
 $('#quiz-area').innerHTML='';$('#exam-area').innerHTML='';
 const source=target==='#exam-area'?'#exam-source':'#quiz-source';
 $(source).innerHTML=`<span>Prueba reanudada · ${questions.length} preguntas · límite de 120 minutos</span>`;
 view(target==='#exam-area'?'examenes':'test');startExamClock();renderQuestion(target);
}
function renderQuestion(target=currentTest()?.target||'#quiz-area'){
 window.stopQuizSpeech();const area=$(target),active=currentTest();
 if(!active)return;
 if(Date.now()-active.startedAtMs>=active.timeLimitMs){completeCurrentTest(target,true);return}
 if(idx>=questions.length){
  const pending=(active.markedQuestionIds||[]).filter(id=>!Object.hasOwn(active.answers||{},id));
  if(pending.length){
   area.innerHTML=`<div class="result-card panel"><span class="stat-icon yellow">↻</span><h2>Preguntas pendientes</h2><p>Tienes <strong>${pending.length}</strong> pregunta${pending.length===1?'':'s'} marcada${pending.length===1?'':'s'} para responder. Puedes volver a ellas o terminar la prueba ahora.</p><div class="quiz-actions"><button class="primary-button" id="review-pending">Revisar pendientes →</button><button class="secondary-button" id="finish-with-pending">Finalizar prueba</button></div></div>`;
   $('#review-pending').addEventListener('click',()=>{idx=questions.findIndex(question=>question.id===pending[0]);saveActiveTest();renderQuestion(target)});
   $('#finish-with-pending').addEventListener('click',()=>completeCurrentTest(target,false));
   return;
  }
  completeCurrentTest(target,false);return;
 }
 activeTestRendered=true;saveActiveTest({target});
 const q=questions[idx],marked=(active.markedQuestionIds||[]).includes(q.id),answered=Object.hasOwn(active.answers||{},q.id),savedChoice=active.answers?.[q.id],markedOptions=new Set((active.markedOptions?.[q.id]||[]).map(Number));
 area.innerHTML=`<div class="quiz-card panel"><div class="exam-clock" data-exam-clock role="timer" aria-live="off"><span>Tiempo máximo: <strong data-clock-available>02:00:00</strong></span><span>Transcurrido: <strong data-clock-elapsed>00:00:00</strong></span><span>Te queda: <strong data-clock-remaining>02:00:00</strong></span><span class="clock-correct">Aciertos: <strong data-clock-correct>0</strong></span><span class="clock-incorrect">Fallos: <strong data-clock-incorrect>0</strong></span><button class="exam-finish-button" type="button" data-finish-test>Finalizar prueba</button></div><div class="quiz-meta"><span>${q.year?`EXAMEN ${q.year} · `:''}PREGUNTA ${q.year?q.number:idx+1} ${q.year?'':`/ ${questions.length}`}</span><span>${q.year?'CUESTIONARIO OFICIAL':'TEMA '+String(q.n).padStart(2,'0')}</span></div><div class="quiz-progress"><span style="width:${(idx+1)/questions.length*100}%"></span></div><div class="quiz-question"><h2>${q.q}</h2><button class="secondary-button read-question" type="button" data-read-question aria-pressed="false" ${window.quizSpeechAvailable()?'':'disabled title="La lectura en voz alta no está disponible en este navegador"'}>🔊 Escuchar pregunta y respuestas</button></div><p class="option-mark-hint">Marca «Recordar opción» en todas las respuestas que quieras revisar. No se puntúan hasta que elijas una como respuesta definitiva.</p><div class="answers">${q.opts.map((a,i)=>`<div class="answer-row"><button class="answer" data-answer="${i}" ${answered?'disabled':''}><b>${String.fromCharCode(65+i)}</b>${a}</button><label class="answer-option-mark ${markedOptions.has(i)?'is-marked':''}"><input type="checkbox" data-mark-option="${i}" ${markedOptions.has(i)?'checked':''} ${answered?'disabled':''}><span>Recordar opción</span></label></div>`).join('')}</div><div class="feedback-slot"></div><div class="quiz-actions"><button class="secondary-button" type="button" data-mark-question aria-pressed="${marked}">${marked?'✓ Marcada para después':'Dejar pregunta para después'}</button><button class="secondary-button" type="button" data-next>${idx+1===questions.length?'Ver pendientes / resultado':'Siguiente pregunta →'}</button></div></div>`;
 const next=area.querySelector('[data-next]');
 area.querySelectorAll('.answer').forEach(button=>button.addEventListener('click',()=>respond(q,Number(button.dataset.answer),area,target)));
 area.querySelectorAll('[data-mark-option]').forEach(input=>input.addEventListener('change',()=>{
  const st=state(),test=st.activeTest;if(!test||Object.hasOwn(test.answers||{},q.id))return;
  test.markedOptions=test.markedOptions||{};
  const indices=new Set(test.markedOptions[q.id]||[]),option=Number(input.dataset.markOption);
  if(input.checked)indices.add(option);else indices.delete(option);
  if(indices.size)test.markedOptions[q.id]=[...indices];else delete test.markedOptions[q.id];
  input.closest('.answer-option-mark').classList.toggle('is-marked',input.checked);
  persist(st);
 }));
 area.querySelector('[data-mark-question]').addEventListener('click',event=>{
  const st=state(),test=st.activeTest;if(!test)return;
  const ids=new Set(test.markedQuestionIds||[]);
  if(ids.has(q.id))ids.delete(q.id);else ids.add(q.id);
  test.markedQuestionIds=[...ids];persist(st);
  const isMarked=ids.has(q.id),markButton=area.querySelector('[data-mark-question]');
  markButton.textContent=isMarked?'✓ Marcada para después':'Dejar pregunta para después';markButton.setAttribute('aria-pressed',String(isMarked));
 });
 next.addEventListener('click',()=>{
  const st=state(),test=st.activeTest;
  if(test&&!Object.hasOwn(test.answers||{},q.id)){
   const ids=new Set(test.markedQuestionIds||[]);ids.add(q.id);test.markedQuestionIds=[...ids];persist(st);
  }
  idx++;saveActiveTest();renderQuestion(target)
 });
 area.querySelector('[data-finish-test]').addEventListener('click',()=>completeCurrentTest(target,false));
 if(answered){
  area.querySelectorAll('.answer').forEach((button,index)=>{if(q.correct!==null&&q.correct!==undefined&&index===q.correct)button.classList.add('correct');else if(index===savedChoice)button.classList.add('incorrect')});
  area.querySelector('.feedback-slot').innerHTML=testFeedback(q,savedChoice);
  next.disabled=false;
 }
 updateExamClock();
}
function testFeedback(q,choice){
 const hasKey=q.correct!==null&&q.correct!==undefined,ok=hasKey&&choice===q.correct;
 if(!hasKey)return `<div class="feedback"><strong>Pregunta sin respuesta en la plantilla</strong><p>${q.why}</p>${questionReferences(q)}<a href="${q.source[1]}" target="_blank" rel="noopener">Abrir PDF del examen &#8599;</a></div>`;
 return `<div class="feedback ${ok?'good':'bad'}"><strong>${ok?'&#161;Correcto!':'Respuesta incorrecta'}</strong><p>${q.why}</p>${questionReferences(q)}<a href="${q.source[1]}" target="_blank" rel="noopener">${q.year?'Abrir PDF del examen':'Consultar fuente oficial'} &#8599;</a>${ok?'':'<small>Se ha a&#241;adido a Repasar fallos.</small>'}</div>`;
}
function completeCurrentTest(target,timedOut){
 const active=currentTest();if(!active)return;
 timedOut=timedOut||Date.now()-active.startedAtMs>=active.timeLimitMs;
 const unanswered=questions.filter(question=>!Object.hasOwn(active.answers||{},question.id)).length,elapsed=Math.max(0,Date.now()-active.startedAtMs),score=session.right-session.wrong/3;
 finishTestAttempt(timedOut);
 $(target).innerHTML=`<div class="result-card panel"><span class="stat-icon ${timedOut?'yellow':'green'}">${timedOut?'◷':'✓'}</span><h2>${timedOut?'Tiempo agotado':'Test terminado'}</h2><p>Has acertado <strong>${session.right}</strong> y fallado <strong>${session.wrong}</strong> de ${questions.length} preguntas.${session.ungraded?` ${session.ungraded} no tenían respuesta en la plantilla y no se han puntuado.`:''}${unanswered?` ${unanswered} quedaron sin responder.`:''}</p><p>Puntuación del examen: <strong>${formatTestScore(score)}</strong> puntos <small>(aciertos − fallos × 1/3; las no contestadas no puntúan).</small></p><p>Tiempo empleado: <strong>${formatTestTime(elapsed)}</strong> de ${formatTestTime(active?.timeLimitMs||EXAM_DURATION_MS)}.</p><button class="primary-button" id="again-test">Hacer otro test →</button></div>`;
 $('#again-test').addEventListener('click',()=>target==='#exam-area'?beginPastExam():beginTest());
}
function respond(q,choice,area,target){
 const st=state(),hasKey=q.correct!==null&&q.correct!==undefined,ok=hasKey&&choice===q.correct;
 if(!hasKey)session.ungraded=(session.ungraded||0)+1;
 else{st.stats.answered++;if(ok){st.stats.correct++;session.right++;st.wrong=st.wrong.filter(item=>item.id!==q.id)}else{session.wrong++;if(!st.wrong.some(item=>item.id===q.id))st.wrong.push({id:q.id,n:q.n,year:q.year,number:q.number,q:q.q,opts:q.opts,correct:q.correct,why:q.why,topicNumber:q.topicNumber,officialSource:q.officialSource,source:q.source})}}
 st.answers[q.id]=choice;if(st.activeTest){st.activeTest.answers[q.id]=choice;st.activeTest.markedQuestionIds=(st.activeTest.markedQuestionIds||[]).filter(id=>id!==q.id);if(st.activeTest.markedOptions)delete st.activeTest.markedOptions[q.id];st.activeTest.right=session.right;st.activeTest.wrong=session.wrong;st.activeTest.ungraded=session.ungraded||0}addTestAnswer(st,q,choice);persist(st);
 area.querySelectorAll('.answer').forEach((button,index)=>{button.disabled=true;if(hasKey&&index===q.correct)button.classList.add('correct');else if(index===choice)button.classList.add('incorrect')});
 area.querySelectorAll('[data-mark-option]').forEach(input=>{input.disabled=true;input.checked=false;input.closest('.answer-option-mark').classList.remove('is-marked')});
 area.querySelector('.feedback-slot').innerHTML=testFeedback(q,choice);
 const markButton=area.querySelector('[data-mark-question]');markButton.textContent='Dejar pregunta para después';markButton.setAttribute('aria-pressed','false');
 area.querySelector('[data-next]').disabled=false;
 updateExamClock();
}
document.addEventListener('click',event=>{
 if(event.target.closest('[data-resume-attempt]')){resumeActiveTest();return}
 const resumeButton=event.target.closest('[data-resume-history]');
 if(resumeButton){resumeActiveTest(resumeButton.dataset.resumeHistory);return}
 const deleteButton=event.target.closest('[data-delete-attempt]');
 if(deleteButton){
  const id=deleteButton.dataset.deleteAttempt;
  if(!confirm('¿Quieres borrar este intento del historial?'))return;
  const st=state();st.testHistory=(st.testHistory||[]).filter(attempt=>attempt.id!==id);
  if(st.activeTest?.attemptId===id){
   delete st.activeTest;activeTestAttemptId=null;activeTestRendered=false;
   if(examClockInterval){window.clearInterval(examClockInterval);examClockInterval=null}
   $('#quiz-area').innerHTML='';$('#exam-area').innerHTML='';
  }
  persist(st);renderAttemptHistory(st);return;
 }
 if(event.target.closest('[data-discard-attempt]')){
  const st=state(),attempt=st.testHistory?.find(item=>item.id===st.activeTest?.attemptId);if(attempt)attempt.abandonedAt=new Date().toISOString();delete st.activeTest;persist(st);activeTestAttemptId=null;activeTestRendered=false;if(examClockInterval){window.clearInterval(examClockInterval);examClockInterval=null}$('#quiz-area').innerHTML='';$('#exam-area').innerHTML='';return;
 }
});
$('#start-test').addEventListener('click',beginTest);$('#start-exam').addEventListener('click',()=>beginPastExam());
function renderAttemptHistory(st=state()){
 const container=$('#attempt-history');if(!container)return;
 const history=Array.isArray(st.testHistory)?st.testHistory:[];
 if(!history.length){container.innerHTML='<div class="panel audit-empty">A&#250;n no has realizado tests desde que se activ&#243; el historial.</div>';return}
 container.innerHTML=history.map(attempt=>{
  const when=new Date(attempt.startedAt).toLocaleString('es-ES'),answers=attempt.answers||[],right=attempt.correct??answers.filter(item=>item.isCorrect===true).length,wrong=attempt.incorrect??answers.filter(item=>item.isCorrect===false).length,ungraded=attempt.ungraded??answers.filter(item=>item.isCorrect===null).length;
  const isActive=st.activeTest?.attemptId===attempt.id,canResume=!attempt.completedAt&&(isActive||Boolean(attempt.resumeData)),stateLabel=attempt.completedAt?'Completado':isActive?'En curso':canResume?'Sin finalizar':'Interrumpido';
  const detail=answers.length?answers.map((item,index)=>{
   const given=item.options?.[item.givenIndex]??'Sin respuesta',correct=item.correctIndex===null?'No disponible':item.options?.[item.correctIndex]??'No disponible';
   const label=item.year?`Examen ${item.year} &#183; pregunta ${item.number}`:`Pregunta ${index+1}${item.topicNumber?` &#183; tema ${String(item.topicNumber).padStart(2,'0')}`:''}`;
   return `<article class="audit-answer ${item.isCorrect===true?'is-correct':item.isCorrect===false?'is-wrong':'is-ungraded'}"><strong>${escapeHtml(label)}</strong><p>${escapeHtml(item.question||'Enunciado no disponible')}</p><div><span>Tu respuesta: <b>${String.fromCharCode(65+item.givenIndex)}. ${escapeHtml(given)}</b></span><span>Correcta: <b>${item.correctIndex===null?'Sin plantilla':`${String.fromCharCode(65+item.correctIndex)}. ${escapeHtml(correct)}`}</b></span></div>${item.explanation?`<small>${escapeHtml(item.explanation)}</small>`:''}</article>`;
  }).join(''):'<p class="audit-empty">No se registraron respuestas en este intento.</p>';
  const elapsed=attempt.elapsedMs?` &#183; ${formatTestTime(attempt.elapsedMs)}`:'',score=attempt.score??right-wrong/3;
  return `<article class="attempt-card panel"><header class="attempt-summary"><div class="attempt-title"><strong>${escapeHtml(attempt.mode)} &#183; ${escapeHtml(attempt.scope)}</strong><small>${escapeHtml(when)} &#183; ${stateLabel} &#183; ${answers.length}/${attempt.questionCount} respondidas${elapsed}</small><span class="attempt-score">${attempt.completedAt?'Puntuación final':'Puntuación provisional'}: <b>${formatTestScore(score)} puntos</b></span><span class="attempt-tally">${right} aciertos &#183; ${wrong} fallos${ungraded?` &#183; ${ungraded} sin plantilla`:''}</span></div><div class="attempt-actions">${canResume?`<button class="primary-button" type="button" data-resume-history="${escapeHtml(attempt.id)}">Seguir respondiendo</button>`:''}<button class="secondary-button" type="button" data-delete-attempt="${escapeHtml(attempt.id)}">Eliminar</button></div></header><details class="attempt-details"><summary>Ver respuestas del intento</summary><div class="attempt-answers">${detail}</div></details></article>`;
 }).join('');
}
function renderReview(){const area=$('#review-area'),s=state();renderAttemptHistory(s);if(!s.wrong.length){area.innerHTML='<div class="empty-review panel"><span>✦</span><h2>¡Todo al día!</h2><p>Las preguntas que falles aparecerán aquí para que puedas repasarlas.</p></div>';return}area.innerHTML=`<p class="review-count">${s.wrong.length} pregunta${s.wrong.length===1?'':'s'} pendiente${s.wrong.length===1?'':'s'}</p>`+s.wrong.map(q=>`<article class="review-card panel"><div class="quiz-meta"><span>${q.year?`EXAMEN ${q.year} · PREGUNTA ${q.number}`:`TEMA ${String(q.n).padStart(2,'0')}`}</span><span>REPASO PENDIENTE</span></div><h2>${q.q}</h2><p class="review-last-answer">${s.answers[q.id]!==undefined?`&#218;ltima respuesta registrada: ${String.fromCharCode(65+s.answers[q.id])}. ${escapeHtml(q.opts[s.answers[q.id]])}`:'No hay una respuesta anterior registrada.'}</p><div class="answers">${q.opts.map((a,i)=>`<button class="answer" data-review="${q.id}" data-answer="${i}">${String.fromCharCode(65+i)}. &nbsp;${a}</button>`).join('')}</div><div class="review-feedback" id="review-${q.id}"></div><details class="review-source"><summary>Ver explicación y fuente</summary><p>${q.why}</p>${questionReferences(q)}<a href="${q.source[1]}" target="_blank" rel="noopener">${q.source[0]} ↗</a></details></article>`).join('');
document.querySelectorAll('[data-review]').forEach(b=>b.addEventListener('click',()=>{const q=state().wrong.find(x=>x.id===b.dataset.review),choice=Number(b.dataset.answer),ok=choice===q.correct;document.querySelectorAll(`[data-review="${q.id}"]`).forEach((x,i)=>{x.disabled=true;if(i===q.correct)x.classList.add('correct');else if(i===choice)x.classList.add('incorrect')});if(ok){const st=state();st.wrong=st.wrong.filter(x=>x.id!==q.id);persist(st);$(`#review-${q.id}`).innerHTML='<p class="feedback good">¡Bien! Pregunta repasada y retirada de pendientes.</p>';setTimeout(renderReview,900)}else $(`#review-${q.id}`).innerHTML='<p class="feedback bad">Todavía no. Revisa la explicación y vuelve a intentarlo en otro repaso.</p>'}))}
renderTopics();renderStats();if(CONFIG.audios!==false)refreshAudioLibrary();openTopicFromHash();

if (gvaOppositionSwitch && ![...gvaOppositionSwitch.options].some(option => option.value === 'admin-age')) {
  const administrativeOption = document.createElement('option');
  administrativeOption.value = 'admin-age';
  administrativeOption.textContent = 'Administrativo AGE';
  gvaOppositionSwitch.append(administrativeOption);
}
if (gvaOppositionSwitch && ![...gvaOppositionSwitch.options].some(option => option.value === 'valencia')) {
  const valenciaOption = document.createElement('option');
  valenciaOption.value = 'valencia';
  valenciaOption.textContent = 'Ayuntamiento de València';
  gvaOppositionSwitch.append(valenciaOption);
}
gvaOppositionSwitch?.addEventListener('change', event => {
  if (event.target.value === 'valencia') window.location.href = 'valencia.html';
});

document.addEventListener('click', event => {
  const button = event.target.closest('[data-open-test-summary]');
  if (!button) return;
  event.preventDefault();
  event.stopPropagation();
  window.openTopicTestSummary(Number(button.dataset.openTestSummary));
});


const studyArticleMarkdownCache = new Map();
function getStudyTopicMarkdown(number) {
  if (studyArticleMarkdownCache.has(number)) return studyArticleMarkdownCache.get(number);
  const encoded = window.topicMaterialB64?.[number];
  if (!encoded) return '';
  const bytes = Uint8Array.from(atob(encoded), character => character.charCodeAt(0));
  const markdown = new TextDecoder('utf-8').decode(bytes);
  studyArticleMarkdownCache.set(number, markdown);
  return markdown;
}

window.getStudyArticleText = function(topicNumber, reference) {
  const citation = String(reference || '');
  const articleMatches = [...citation.matchAll(/arts?\.?\s*(\d+(?:\.\d+)*)/gi)];
  if (!articleMatches.length) return '';
  const lawName = citation.slice(0, articleMatches[0].index).replace(/[,;\s]+$/, '');
  const normalize = value => String(value || '').toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const lawNumber = lawName.match(/\d{1,4}\/\d{4}/);
  const normalizedLaw = normalize(lawName);
  const topicOrder = [Number(topicNumber), ...Array.from({length:24}, (_, index) => index + 1).filter(number => number !== Number(topicNumber))];
  const matchingSections = [];
  for (const number of topicOrder) {
    const markdown = getStudyTopicMarkdown(number);
    if (!markdown) continue;
    const sections = markdown.split(/(?=^##\s+)/m);
    const documentTitle = normalize((markdown.match(/^#\s+(.+)$/m) || [,''])[1]);
    const matching = sections.filter(part => {
      const heading = (part.match(/^##\s+(.+)$/m) || [,''])[1];
      const normalizedHeading = normalize(heading);
      if (lawNumber) return normalizedHeading.includes(normalize(lawNumber[0])) || documentTitle.includes(normalize(lawNumber[0]));
      if (normalizedLaw.includes('constituci')) return normalizedHeading.includes('constituci');
      if (normalizedLaw.includes('estatuto') || normalizedLaw.includes('estatut')) return normalizedHeading.includes('estatut') || normalizedHeading.includes('autonomia');
      if (normalizedLaw.includes('tfue')) return normalizedHeading.includes('funcionamiento') || normalizedHeading.includes('tfue');
      if (normalizedLaw.includes('tue')) return normalizedHeading.includes('union europea') || /\btue\b/i.test(normalizedHeading);
      return normalizedHeading.includes(normalizedLaw.slice(0, 24));
    });
    if (!matching.length && !lawNumber && normalizedLaw.includes('estatut')) matching.push(markdown);
    for (const section of matching) matchingSections.push({number, section});
  }
  const bodies = articleMatches.map(articleMatch => {
    const requested = articleMatch[1].replace(/\s/g, '');
    for (const {section} of matchingSections) {
      const lines = section.split(/\r?\n/);
      let target = requested;
      const findArticle = article => lines.findIndex(line => {
        const match = line.match(/^###\s+Art.{0,3}culo\s+(\d+(?:\.\d+)*)/i);
        return match && match[1] === article;
      });
      let start = findArticle(target);
      while (start < 0 && target.includes('.')) {
        target = target.slice(0, target.lastIndexOf('.'));
        start = findArticle(target);
      }
      if (start < 0) continue;
      let end = lines.findIndex((line, index) => index > start && (/^###\s+Art.{0,3}culo\s+\d+/i.test(line) || /^##\s+/.test(line)));
      if (end < 0) end = lines.length;
      const body = lines.slice(start, end).join('\n')
        .replace(/^###\s+Art.{0,3}culo\s+\d+(?:\.\d+)*\s*$/im, '')
        .replace(/\[\[HIGHLIGHT\]\]|\[\[\/HIGHLIGHT\]\]/g, '')
        .replace(/\[\[EXAM-REF:[^\]]+\]\]/g, '')
        .trim();
      const fallbackLabel = target !== requested ? ` completo (incluye apartado ${requested})` : '';
      return articleMatches.length > 1 || fallbackLabel ? `Art\u00EDculo ${target}${fallbackLabel}\n${body}` : body;
    }
    return '';
  }).filter(Boolean);
  return bodies.join('\n\n');
};

function auxGva2026QuestionRecords(records){
  return records.map(item=>({
    tema_numero:Number(item.tema_numero),
    anio:2026,
    examen_origen:'EXAMEN_AUXADMGVA_2026',
    numero_original:item.numero,
    enunciado:item.pregunta,
    opciones:item.opciones,
    respuesta_correcta:item.respuesta_correcta,
    explicacion:item.explicacion,
    fuente_oficial:item.fuente_oficial
  }));
}
function addAuxGva2026Questions(temas,records){
  const questions=auxGva2026QuestionRecords(records);
  temas.forEach(topic=>{
    const additional=questions.filter(question=>question.tema_numero===Number(topic.tema_numero));
    topic.preguntas=[...(topic.preguntas||[]),...additional];
    topic.numero_preguntas=topic.preguntas.length;
  });
  return questions;
}
function openTopicQuestions(number) {
  const popup = window.open('', '_blank');
  if (!popup) return;

  const topic = topics.find(item => item.n === number);
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  popup.document.open();
  popup.document.write(`<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Preguntas &#183; Tema ${String(number).padStart(2,'0')}</title><style>
    *{box-sizing:border-box}body{margin:0;background:#f5f7f2;color:#263328;font:15px/1.65 system-ui,-apple-system,"Segoe UI",sans-serif}.bar{position:sticky;top:0;z-index:10;background:#fff;border-bottom:1px solid #e5ebe3;padding:10px max(18px,calc((100vw - 900px)/2));display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;color:#55705a;font-size:12px}.bar button{border:1px solid #dce8da;background:#f5f8f3;color:#286342;border-radius:7px;padding:8px 11px;font-weight:600;cursor:pointer}main{max-width:900px;margin:30px auto;padding:0 18px 50px}.eyebrow{color:#718071;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase}h1{font-size:30px;line-height:1.2;margin:6px 0}header p:last-child{color:#718071}.question{background:#fff;border:1px solid #e5ebe3;border-radius:12px;padding:20px;margin:12px 0}.meta{font-size:10px;color:#718071;letter-spacing:.5px}.question h2{font-size:16px;line-height:1.5;margin:10px 0 14px}.options{list-style:none;padding:0;margin:0;display:grid;gap:7px}.options li{padding:10px 12px;border:1px solid #e7ebe4;border-radius:8px}.letter{display:inline-grid;place-items:center;width:22px;height:22px;margin-right:7px;border-radius:6px;background:#f0f5ee;color:#34764d;font-weight:700;font-size:11px}.answer{margin-top:12px;border-top:1px solid #eff1ec;padding-top:10px}.answer summary{cursor:pointer;color:#286342;font-size:12px;font-weight:700}.answer p{font-size:13px;color:#566256}.empty{padding:16px;background:#fff5ee;border-radius:9px;color:#805b34}.study-reference{display:block;width:100%;margin-top:12px;padding:10px 12px;border:1px solid #dce8da;border-left:3px solid #78a47b;border-radius:7px;background:#f1f6ef;color:#405943;text-align:left;font:inherit;cursor:help}.study-reference strong{display:block;color:#286342;font-size:10px;text-transform:uppercase;letter-spacing:.45px}.study-reference small{display:block;margin-top:4px;color:#708572;font-size:10px}.study-reference:hover{background:#e9f2e8}.article-tooltip{position:fixed;z-index:20;max-width:calc(100vw - 24px);max-height:min(60vh,520px);overflow:auto;padding:14px 16px;border:1px solid #cbdcc9;border-radius:10px;background:#fff;box-shadow:0 10px 32px #2633282b;color:#334336;font-size:13px;line-height:1.65}.article-tooltip[hidden]{display:none}.article-tooltip>strong{display:block;margin-bottom:8px;color:#286342;font-size:12px}.article-tooltip p{margin:7px 0}.question-export-tools{display:flex;align-items:end;gap:9px;flex-wrap:wrap;margin:0}.question-export-tools label{display:grid;gap:4px;color:#6d7b6e;font-size:10px}.question-export-tools select,.question-export-tools button{min-height:36px;border:1px solid #dce8da;border-radius:7px;background:#f5f8f3;color:#286342;padding:7px 10px;font:600 11px system-ui}.question-export-tools button{cursor:pointer}.question-export-tools button:disabled{opacity:.55;cursor:wait}#question-export-status{min-height:17px;color:#708572;font-size:10px}@media(max-width:600px){.bar{padding:10px 12px}.question-export-tools{order:3;width:100%}main{margin:20px auto;padding:0 12px 35px}h1{font-size:24px}.question{padding:15px}}
  </style></head><body><div class="bar"><span>OpoGVA &#183; Preguntas del temario</span><div class="question-export-tools"><label>Contenido<select id="question-export-scope"><option value="topic">Este tema</option><option value="all">Todo el temario</option></select></label><label>Formato<select id="question-export-format"><option value="md">Markdown (.md)</option><option value="doc">Word (.doc)</option><option value="txt">Texto (.txt)</option></select></label><button type="button" id="question-export-submit">Exportar</button></div><button onclick="if(window.opener&&!window.opener.closed){window.opener.focus();window.close()}else{window.close()}">Volver al temario</button></div><main><header><p class="eyebrow">${topic ? escape(topic.b === 'general' ? 'Parte general' : 'Parte especial') + ' \u00B7 ' : ''}Tema ${String(number).padStart(2,'0')}</p><h1>${escape(topic?.title || `Tema ${number}`)}</h1><p id="status">Cargando preguntas...</p><p id="question-export-status" aria-live="polite"></p></header><div id="questions"></div></main></body></html>`);
  popup.document.close();
  const exportButton=popup.document.querySelector('#question-export-submit');
  exportButton?.addEventListener('click',()=>{
    const format=popup.document.querySelector('#question-export-format').value;
    const scope=popup.document.querySelector('#question-export-scope').value;
    const status=popup.document.querySelector('#question-export-status');
    const exportTask=CONFIG.localTopicQuestions
      ? popup.opener?.exportLocalTopicQuestionBank?.(format,scope,number,status)
      : popup.opener?.exportQuestionBank?.(format,scope,number,status);
    if(exportTask?.finally){
      exportButton.disabled=true;
      exportTask.catch(error=>{
        console.error('No se pudieron exportar las preguntas.',error);
        if(status)status.textContent=error.message;
      }).finally(()=>{exportButton.disabled=false;});
    }else if(status)status.textContent='No se pudo iniciar la exportación.';
  });

  if(CONFIG.localTopicQuestions){
    const questions=topic?.qs||[];
    const status=popup.document.querySelector('#status'),container=popup.document.querySelector('#questions');
    status.textContent=`${questions.length} preguntas de repaso · banco local ADMIN GVA`;
    container.innerHTML=questions.length?questions.map((question,index)=>{
      const questionText=`${question.q} ${question.why||''}`;
      const articleMatch=questionText.match(/art(?:ículo)?\.?\s*(\d+(?:\.\d+)*)/i);
      const sourceLabels=(topic?.src||[]).map(key=>S[key]?.[0]).filter(Boolean);
      const lawMatch=questionText.match(/(?:Constitución(?: Española)?|Estatut d['’]Autonomia|(?:Ley|Ley Orgánica|Real Decreto Legislativo)\s+\d{1,4}\/\d{4}|LO\s+\d+\/\d{4})/i);
      const law=lawMatch?.[0]||sourceLabels[0]||'Normativa del tema';
      const reference=articleMatch
        ? `<button type="button" class="study-reference" data-study-article="${number}" data-reference="${escape(`${law} artículo ${articleMatch[1]}`)}" aria-haspopup="true"><strong>Artículo para estudiar:</strong> ${escape(`${law} · Artículo ${articleMatch[1]}`)}<small>Pulsa para leerlo</small></button>`
        : '';
      return `<article class="question"><div class="meta">ADMIN GVA · Tema ${String(number).padStart(2,'0')} · Pregunta ${index+1}</div><h2>${escape(question.q)}</h2><ul class="options">${question.opts.map((option,optionIndex)=>`<li><span class="letter">${String.fromCharCode(65+optionIndex)}</span>${escape(option)}</li>`).join('')}</ul>${reference}<details class="answer"><summary>Ver respuesta y explicación</summary><p><strong>Respuesta correcta: ${String.fromCharCode(65+question.correct)}</strong></p><p>${escape(question.why)}</p></details></article>`;
    }).join(''):'<p class="empty">Todavía no hay preguntas de repaso para este tema.</p>';
    const tooltip=popup.document.createElement('aside');
    tooltip.className='article-tooltip';
    tooltip.setAttribute('role','tooltip');
    tooltip.hidden=true;
    popup.document.body.appendChild(tooltip);
    let hideTimer,activeButton;
    const hideTooltip=force=>{
      if(!force&&activeButton?.dataset.pinned==='true')return;
      hideTimer=popup.setTimeout(()=>{
        tooltip.hidden=true;
        activeButton?.setAttribute('aria-expanded','false');
      },160);
    };
    const showTooltip=button=>{
      activeButton=button;
      popup.clearTimeout(hideTimer);
      let text='';
      try{text=popup.opener?.getStudyArticleText?.(number,button.dataset.reference)||''}
      catch(error){
        console.error('No se pudo cargar el artículo para estudiar.',error);
        text='No se pudo cargar el texto del artículo. Comprueba que los apuntes están disponibles.';
      }
      const escapedText=escape(text||'No se ha encontrado el texto literal de este artículo en los apuntes de ninguno de los temas.');
      const paragraphs=escapedText.split(/\n{2,}/).map(part=>`<p>${part.replace(/(^|\n)#{1,6}\s+/g,'$1').replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\n/g,'<br>')}</p>`).join('');
      tooltip.innerHTML=`<strong>${escape(button.dataset.reference)}</strong>${paragraphs}`;
      tooltip.hidden=false;
      const rect=button.getBoundingClientRect(),width=Math.min(480,popup.innerWidth-24);
      tooltip.style.width=`${width}px`;
      tooltip.style.left=`${Math.max(12,Math.min(rect.left,popup.innerWidth-width-12))}px`;
      tooltip.style.top=`${Math.max(12,Math.min(rect.bottom+8,popup.innerHeight-tooltip.offsetHeight-12))}px`;
      button.setAttribute('aria-expanded','true');
    };
    container.querySelectorAll('[data-study-article]').forEach(button=>{
      button.dataset.pinned='false';
      button.addEventListener('mouseenter',()=>{button.dataset.pinned='false';showTooltip(button)});
      button.addEventListener('focus',()=>showTooltip(button));
      button.addEventListener('mouseleave',()=>hideTooltip(false));
      button.addEventListener('blur',()=>hideTooltip(false));
      button.addEventListener('click',()=>{
        button.dataset.pinned=button.dataset.pinned==='true'?'false':'true';
        if(button.dataset.pinned==='true')showTooltip(button);
        else hideTooltip(true);
      });
    });
    tooltip.addEventListener('mouseenter',()=>popup.clearTimeout(hideTimer));
    tooltip.addEventListener('mouseleave',()=>hideTooltip(false));
    popup.document.addEventListener('keydown',event=>{if(event.key==='Escape')hideTooltip(true)});
    return;
  }
  Promise.all([
    fetch(new URL('OPOSICIONES/AUX ADM GVA/EXAMENES/banco_agrupado_por_temario.json', location.href), {cache:'no-store'}),
    fetch(new URL('OPOSICIONES/AUX ADM GVA/EXAMENES/JSON/EXAMEN_AUXADMGVA_2026.json', location.href), {cache:'no-store'})
  ])
    .then(async([bankResponse,examResponse])=>{
      if(!bankResponse.ok)throw new Error('No se pudo cargar el banco de preguntas.');
      if(!examResponse.ok)throw new Error('No se pudieron cargar las preguntas del examen 2026.');
      const [bank,examQuestions]=await Promise.all([bankResponse.json(),examResponse.json()]);
      if(Array.isArray(bank.temas))addAuxGva2026Questions(bank.temas,examQuestions);
      return {bank,examQuestions};
    })
    .then(({bank,examQuestions}) => {
      const group = Array.isArray(bank.temas) ? bank.temas.find(item => Number(item.tema_numero) === number) : null;
      const legacyQuestions = group?.preguntas || (Array.isArray(bank) ? bank.filter(item => Number(item.tema_numero) === number) : []);
      const questions = Array.isArray(bank.temas)
        ? legacyQuestions
        : [...legacyQuestions,...auxGva2026QuestionRecords(examQuestions).filter(item=>item.tema_numero===number)];
      const addedCount=questions.filter(question=>Number(question.anio)===2026).length;
      const status = popup.document.querySelector('#status');
      const container = popup.document.querySelector('#questions');
      if (!status || !container) return;
      status.textContent = `${questions.length} pregunta${questions.length === 1 ? '' : 's'} · ${addedCount} del examen 2026 incluidas`;
      if (!questions.length) {
        container.innerHTML = '<p class="empty">Todav\u00EDa no hay preguntas asignadas a este tema en el banco.</p>';
        return;
      }
      container.innerHTML = questions.map((question, index) => {
        const options = Object.entries(question.opciones || {}).map(([letter, text]) => `<li><span class="letter">${escape(letter.toUpperCase())}</span>${escape(text)}</li>`).join('');
        const answer = escape(question.respuesta_correcta || 'Sin respuesta');
        const explanation = question.explicacion ? `<p>${escape(question.explicacion)}</p>` : '';
        const reference = question.referencia_tematica ? (question.referencia_tematica_tipo === 'articulo'
          ? `<button type="button" class="study-reference" data-study-article="${number}" data-reference="${escape(question.referencia_tematica)}" aria-haspopup="true"><strong>Art\u00EDculo para estudiar:</strong> ${escape(question.referencia_tematica)}<small>Pasa el cursor para leerlo</small></button>`
          : `<div class="study-reference"><strong>Apartado para estudiar:</strong> ${escape(question.referencia_tematica)}</div>`) : '';
        const officialSource=question.fuente_oficial?`<a class="study-reference" href="${escape(question.fuente_oficial)}" target="_blank" rel="noopener"><strong>Fuente oficial</strong>Consulta la norma vinculada ↗</a>`:'';
        return `<article class="question"><div class="meta">${escape(question.anio || '')} \u00B7 ${escape(question.examen_origen || '')} \u00B7 Pregunta ${escape(question.numero_original || index + 1)}</div><h2>${escape(question.enunciado || 'Enunciado no disponible')}</h2><ul class="options">${options}</ul>${reference}${officialSource}<details class="answer"><summary>Ver respuesta y explicaci\u00F3n</summary><p><strong>Respuesta correcta: ${answer}</strong></p>${explanation}</details></article>`;
      }).join('');
      const tooltip = popup.document.createElement('aside');
      tooltip.className = 'article-tooltip';
      tooltip.setAttribute('role','tooltip');
      tooltip.hidden = true;
      popup.document.body.appendChild(tooltip);
      let hideTimer, activeButton;
      const hideTooltip = force => {
        if (!force && activeButton?.dataset.pinned === 'true') return;
        hideTimer = popup.setTimeout(() => {
          tooltip.hidden = true;
          activeButton?.setAttribute('aria-expanded','false');
        }, 160);
      };
      const showTooltip = button => {
        activeButton = button;
        popup.clearTimeout(hideTimer);
        let text = '';
        try { text = popup.opener?.getStudyArticleText?.(number, button.dataset.reference) || ''; } catch {}
        const escapedText = escape(text || 'No se ha encontrado el texto literal de este art\u00EDculo en los apuntes de ninguno de los temas.');
        const paragraphs = escapedText.split(/\n{2,}/).map(part => `<p>${part.replace(/(^|\n)#{1,6}\s+/g,'$1').replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\n/g,'<br>')}</p>`).join('');
        tooltip.innerHTML = `<strong>${escape(button.dataset.reference)}</strong>${paragraphs}`;
        tooltip.hidden = false;
        const rect = button.getBoundingClientRect();
        const width = Math.min(480, popup.innerWidth - 24);
        tooltip.style.width = `${width}px`;
        tooltip.style.left = `${Math.max(12, Math.min(rect.left, popup.innerWidth - width - 12))}px`;
        tooltip.style.top = `${Math.max(12, Math.min(rect.bottom + 8, popup.innerHeight - tooltip.offsetHeight - 12))}px`;
        button.setAttribute('aria-expanded','true');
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
      popup.document.addEventListener('click', event => {
        if (!event.target.closest('[data-study-article]') && !tooltip.contains(event.target)) {
          if (activeButton) activeButton.dataset.pinned = 'false';
          hideTooltip(true);
        }
      });
    })
    .catch(error=>{
      console.error('No se pudieron cargar las preguntas del tema.',error);
      const status=popup.document.querySelector('#status'),container=popup.document.querySelector('#questions');
      if(status)status.textContent='No se pudieron cargar las preguntas.';
      if(container)container.innerHTML=`<p class="empty">${escape(error.message)} Abre la aplicación desde su servidor o GitHub Pages para acceder al banco.</p>`;
    });
}


function exportQuestionText(value) {
  return String(value ?? '').replace(/\[\[HIGHLIGHT\]\]|\[\[\/HIGHLIGHT\]\]/g,'').replace(/\[\[EXAM-REF:[^\]]+\]\]/g,'').trim();
}

function exportLocalTopicQuestionBank(format,scope='topic',topicNumber=null,statusNode=null) {
  const selectedTopics=scope==='topic'
    ? topics.filter(topic=>Number(topic.n)===Number(topicNumber))
    : topics;
  const records=selectedTopics.flatMap(topic=>(topic.qs||[]).map((question,index)=>({topic,question,index})));
  const topicInfo=selectedTopics[0];
  const title=scope==='topic'&&topicInfo
    ? `Tema ${String(topicInfo.n).padStart(2,'0')} — ${exportQuestionText(topicInfo.title)}`
    : 'Banco de preguntas — Administrativo GVA';
  const filename=scope==='topic'
    ? `OpoGVA-admin-tema-${String(topicNumber).padStart(2,'0')}-preguntas`
    : 'OpoGVA-admin-preguntas-temario';
  const plain=exportQuestionText;
  const markdown=[`# ${title}`,'',`${records.length} preguntas de repaso del banco local ADMIN GVA.`,''];
  const text=[title.toUpperCase(),'',`${records.length} preguntas de repaso del banco local ADMIN GVA.`,''];
  const htmlQuestions=[];
  records.forEach(({topic,question,index})=>{
    const heading=`Tema ${String(topic.n).padStart(2,'0')} · Pregunta ${index+1}`;
    const options=(question.opts||[]).map((option,optionIndex)=>[String.fromCharCode(65+optionIndex),plain(option)]);
    markdown.push(`## ${heading}`,'',plain(question.q),'',...options.map(([letter,option])=>`- **${letter}:** ${option}`),'',`**Respuesta correcta:** ${String.fromCharCode(65+question.correct)}`,'',`**Explicación:** ${plain(question.why)}`,'');
    text.push('',heading,plain(question.q),...options.map(([letter,option])=>`${letter}) ${option}`),'',`Respuesta correcta: ${String.fromCharCode(65+question.correct)}`,`Explicación: ${plain(question.why)}`,'-'.repeat(72));
    htmlQuestions.push(`<article><h2>${escapeHtml(heading)}</h2><p>${escapeHtml(question.q)}</p><ul>${options.map(([letter,option])=>`<li><strong>${letter}.</strong> ${escapeHtml(option)}</li>`).join('')}</ul><p><strong>Respuesta correcta:</strong> ${String.fromCharCode(65+question.correct)}</p><p><strong>Explicación:</strong> ${escapeHtml(question.why)}</p></article>`);
  });

  if(statusNode)statusNode.textContent='Preparando preguntas...';
  let content,mime,extension;
  if(format==='md'){content=markdown.join('\n');mime='text/markdown;charset=utf-8';extension='md'}
  else if(format==='txt'){content='\uFEFF'+text.join('\n');mime='text/plain;charset=utf-8';extension='txt'}
  else if(format==='doc'){
    content=`\uFEFF<!doctype html><html lang="es"><head><meta charset="utf-8"><title>${escapeHtml(title)}</title><style>body{font:11pt/1.5 Arial,sans-serif;color:#222}h1{font-size:20pt}article{margin:18px 0 25px;page-break-inside:avoid}li{margin:4px 0}</style></head><body><h1>${escapeHtml(title)}</h1>${htmlQuestions.join('')}</body></html>`;
    mime='application/msword;charset=utf-8';extension='doc';
  }else throw new Error('Formato de exportación no válido.');
  downloadQuestionFile(`${filename}.${extension}`,content,mime);
  if(statusNode)statusNode.textContent=`${records.length} preguntas preparadas.`;
  return Promise.resolve();
}

function exportQuestionBank(format, scope='all', topicNumber=null, statusNode=null) {
  const status=statusNode||document.querySelector('#question-export-status');
  let printWindow=null;
  if(format==='print') {
    printWindow=window.open('','_blank');
    if(!printWindow) { if(status)status.textContent='Permite las ventanas emergentes para imprimir.'; return; }
    printWindow.document.write('<!doctype html><html lang="es"><meta charset="utf-8"><title>Preparando impresi\u00F3n</title><body>Preparando las preguntas...</body></html>');
    printWindow.document.close();
  }
  if(status)status.textContent='Preparando preguntas...';
  return Promise.all([
    fetch(new URL('OPOSICIONES/AUX ADM GVA/EXAMENES/banco_agrupado_por_temario.json',location.href),{cache:'no-store'}),
    fetch(new URL('OPOSICIONES/AUX ADM GVA/EXAMENES/JSON/EXAMEN_AUXADMGVA_2026.json',location.href),{cache:'no-store'})
  ])
    .then(async([bankResponse,examResponse])=>{
      if(!bankResponse.ok)throw new Error('No se pudo cargar el banco de preguntas.');
      if(!examResponse.ok)throw new Error('No se pudieron cargar las preguntas del examen 2026.');
      const [bank,examQuestions]=await Promise.all([bankResponse.json(),examResponse.json()]);
      if(!Array.isArray(bank.temas))throw new Error('El banco de preguntas no contiene temas.');
      addAuxGva2026Questions(bank.temas,examQuestions);
      return bank;
    })
    .then(bank=>{
      const selectedTopics=scope==='topic'?(bank.temas||[]).filter(topic=>Number(topic.tema_numero)===Number(topicNumber)):(bank.temas||[]);
      const records=selectedTopics.flatMap(topic=>(topic.preguntas||[]).map(question=>({topic,question,articleText:question.referencia_tematica_tipo==='articulo'?window.getStudyArticleText(topic.tema_numero,question.referencia_tematica):''})));
      const plain=value=>exportQuestionText(value);
      const topicInfo=selectedTopics[0];
      const exportTitle=scope==='topic'&&topicInfo?`Tema ${String(topicInfo.tema_numero).padStart(2,'0')} \u2014 ${plain(topicInfo.titulo)}`:'Banco de preguntas \u2014 Auxiliar Administrativo GVA';
      const filename=scope==='topic'?`OpoGVA-tema-${String(topicNumber).padStart(2,'0')}-preguntas`:'OpoGVA-preguntas-temario';
      const markdown=[`# ${exportTitle}`,'',`${records.length} preguntas ordenadas por tema y art\u00EDculo.`,''];
      const text=[exportTitle.toUpperCase(),'',`${records.length} preguntas ordenadas por tema y art\u00EDculo.`,''];
      const htmlQuestions=[];
      let currentTopic=null;
      records.forEach(({topic,question,articleText},index)=>{
        if(currentTopic!==topic.tema_numero){
          currentTopic=topic.tema_numero;
          markdown.push(`## Tema ${String(currentTopic).padStart(2,'0')} \u2014 ${plain(topic.titulo)}`,'');
          text.push('',`TEMA ${String(currentTopic).padStart(2,'0')} - ${plain(topic.titulo)}`,'='.repeat(76));
          htmlQuestions.push(`<h2>Tema ${String(currentTopic).padStart(2,'0')} \u2014 ${escapeHtml(topic.titulo)}</h2>`);
        }
        const questionTitle=`Pregunta ${question.numero_original||index+1} \u00B7 ${question.anio||''}`;
        const options=Object.entries(question.opciones||{});
        const reference=question.referencia_tematica||'Sin referencia disponible';
        markdown.push(`### ${questionTitle}`,'',plain(question.enunciado),'',...options.map(([key,value])=>`- **${key.toUpperCase()}:** ${plain(value)}`),'',`**Respuesta correcta:** ${plain(question.respuesta_correcta||'Sin respuesta')}`,'',`**Explicaci\u00F3n:** ${plain(question.explicacion||'Sin explicaci\u00F3n disponible')}`,'',`**Art\u00EDculo o apartado para estudiar:** ${plain(reference)}`,'');
        text.push('',`${questionTitle}`,plain(question.enunciado),...options.map(([key,value])=>`${key.toUpperCase()}) ${plain(value)}`),'',`Respuesta correcta: ${plain(question.respuesta_correcta||'Sin respuesta')}`,`Explicaci\u00F3n: ${plain(question.explicacion||'Sin explicaci\u00F3n disponible')}`,`Art\u00EDculo o apartado para estudiar: ${plain(reference)}`);
        if(articleText){markdown.push('**Texto del art\u00EDculo:**','',articleText,'');text.push('Texto del art\u00EDculo:',plain(articleText));}else if(question.referencia_tematica_tipo==='articulo'){markdown.push('_Texto del art\u00EDculo no encontrado en los apuntes disponibles._','');text.push('Texto del art\u00EDculo no encontrado en los apuntes disponibles.');}
        text.push('-'.repeat(76));
        const articleHtml=articleText?`<h4>Texto del art\u00EDculo</h4><div class="article-text">${escapeHtml(plain(articleText)).replace(/\n/g,'<br>')}</div>`:question.referencia_tematica_tipo==='articulo'?'<p><strong>Texto del art\u00EDculo:</strong> No encontrado en los apuntes disponibles.</p>':'';
        htmlQuestions.push(`<article><h3>${escapeHtml(questionTitle)}</h3><p>${escapeHtml(plain(question.enunciado))}</p><ul>${options.map(([key,value])=>`<li><strong>${escapeHtml(key.toUpperCase())}.</strong> ${escapeHtml(plain(value))}</li>`).join('')}</ul><p><strong>Respuesta correcta:</strong> ${escapeHtml(plain(question.respuesta_correcta||'Sin respuesta'))}</p><p><strong>Explicaci\u00F3n:</strong> ${escapeHtml(plain(question.explicacion||'Sin explicaci\u00F3n disponible'))}</p><p><strong>Art\u00EDculo o apartado para estudiar:</strong> ${escapeHtml(plain(reference))}</p>${articleHtml}</article>`);
      });
      if(format==='md') downloadQuestionFile(`${filename}.md`,markdown.join('\n'),'text/markdown;charset=utf-8');
      if(format==='txt') downloadQuestionFile(`${filename}.txt`,'\uFEFF'+text.join('\n'),'text/plain;charset=utf-8');
      const html=`<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Preguntas Auxiliar Administrativo GVA</title><style>body{font:11pt/1.5 Arial,sans-serif;color:#222}h1{font-size:20pt}h2{margin-top:28px;border-bottom:2px solid #6d9271;padding-bottom:5px}article{margin:18px 0 25px;page-break-inside:avoid}h3{font-size:12pt}li{margin:4px 0}.article-text{border-left:3px solid #78a47b;padding:8px 12px;background:#f3f7f1}.article-text p{margin:5px 0}@media print{article{page-break-inside:avoid}}</style></head><body><h1>${escapeHtml(exportTitle)}</h1>${htmlQuestions.join('')}</body></html>`;
      if(format==='doc') downloadQuestionFile(`${filename}.doc`,'\uFEFF'+html,'application/msword;charset=utf-8');
      if(format==='print'&&printWindow){printWindow.document.open();printWindow.document.write(html);printWindow.document.close();setTimeout(()=>{try{printWindow.focus();printWindow.print()}catch{}},500);}
      if(status)status.textContent=`${records.length} preguntas preparadas${format==='print'?' para imprimir':'.'}`;
    })
    .catch(error=>{if(status)status.textContent=error.message;if(printWindow)printWindow.close();})
    ;
}

function escapeHtml(value) {
  return String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}

function downloadQuestionFile(filename,content,type) {
  const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),link=document.createElement('a');
  link.href=url;link.download=filename;document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
}

window.exportQuestionBank=exportQuestionBank;
window.exportLocalTopicQuestionBank=exportLocalTopicQuestionBank;







