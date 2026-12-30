/* App logic: routing, notes, quizzes, final exam and progress. Data lives in notes.js / questions.js */
'use strict';

/* ================= Storage (safe) ================= */
const STORE_KEY = 'dmExamPrep.v1';
const SESSION_KEY = 'dmExamPrep.session.v1';
const memory = {};
let storageOk = true;

function readStore(key) {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : null; }
  catch (e) { storageOk = false; return memory[key] || null; }
}
function writeStore(key, value) {
  memory[key] = value;
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    if (storageOk) toast('Your browser is blocking storage, so progress will not be saved.');
    storageOk = false;
  }
}

const freshState = () => ({ lang: 'en', completed: [], visited: [], recent: null, answered: {}, best: null, topicBest: {}, history: [] });

function loadState() {
  const s = Object.assign(freshState(), readStore(STORE_KEY) || {});
  const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
  const validTopic = (n) => Number.isInteger(n) && n >= 1 && n <= TOPICS.length;
  s.lang = s.lang === 'si' ? 'si' : 'en';
  s.completed = Array.isArray(s.completed) ? s.completed.filter(validTopic) : [];
  s.visited = Array.isArray(s.visited) ? s.visited.filter(validTopic) : [];
  s.history = Array.isArray(s.history) ? s.history.filter(isObj) : [];
  s.answered = isObj(s.answered) ? s.answered : {};
  s.topicBest = isObj(s.topicBest) ? s.topicBest : {};
  s.best = Number.isFinite(s.best) ? s.best : null;
  s.recent = validTopic(s.recent) ? s.recent : null;
  return s;
}

/* ================= Helpers ================= */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<mark>$1</mark>');
const plain = (s) => String(s).replace(/\*\*/g, '');
const pct = (part, whole) => (whole ? Math.round((part / whole) * 100) : 0);
const qById = new Map(QUESTIONS.map((q) => [q.id, q]));
const LETTERS = ['A', 'B', 'C', 'D'];

function shuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

let state = loadState();
let session = loadSession();
const save = () => writeStore(STORE_KEY, state);
const L = () => (state.lang === 'si' ? 1 : 0);
/* Pick the current language from an [en, si] pair (plain strings are shared). */
const tx = (pair) => (Array.isArray(pair) ? pair[L()] : pair);
const t = (en, si) => (L() ? si : en);

let toastTimer;
function toast(message) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
}

/* ================= Confirm dialog ================= */
let modalAction = null;
let modalReturnFocus = null;
function confirmBox(title, text, okLabel, onOk) {
  modalReturnFocus = document.activeElement;
  $('#modalTitle').textContent = title;
  $('#modalText').textContent = text;
  $('#modalOk').textContent = okLabel;
  $('#modalCancel').textContent = t('Cancel', 'අවලංගු කරන්න');
  modalAction = onOk;
  $('#modal').hidden = false;
  $('#modalCancel').focus();
}
function closeModal(run) {
  const action = modalAction;
  modalAction = null;
  $('#modal').hidden = true;
  if (run && action) action();
  else if (modalReturnFocus && modalReturnFocus.focus) modalReturnFocus.focus();
}

/* ================= Routing ================= */
const NAV = [
  ['dashboard', '🏠', 'Dashboard', 'Dashboard'],
  ['notes', '📘', 'Study Notes', 'Study Notes (සටහන්)'],
  ['practice', '✏️', 'Practice Quiz', 'Practice Quiz (පුහුණුව)'],
  ['topics', '🗂️', 'Topic-wise Quiz', 'Topic අනුව Quiz'],
  ['exam', '🎓', 'Final Exam', 'Final Exam (අවසන් විභාගය)'],
  ['progress', '📊', 'My Progress', 'මගේ ප්‍රගතිය']
];
let route = { view: 'dashboard', arg: null };
let searchTerm = '';

function parseHash() {
  const [view, arg] = location.hash.replace('#', '').split('/');
  const known = NAV.map((n) => n[0]).concat('quiz');
  return { view: known.includes(view) ? view : 'dashboard', arg: arg || null };
}
function go(hash) {
  if (location.hash === '#' + hash) onRoute();
  else location.hash = hash;
}
function onRoute() {
  if (location.hash === '#main') return;
  route = parseHash();
  closeMenu();
  render();
  window.scrollTo(0, 0);
}

function renderNav() {
  const active = route.view === 'quiz' && session ? { practice: 'practice', topics: 'topics', exam: 'exam' }[session.source] : route.view;
  $('#nav').innerHTML = NAV.map(([id, icon, en, si]) =>
    `<a href="#${id}" class="${id === active ? 'active' : ''}" ${id === active ? 'aria-current="page"' : ''}><span aria-hidden="true">${icon}</span>${t(en, si)}</a>`).join('');
  $$('[data-action="lang"]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === state.lang)));
}

function render() {
  document.documentElement.lang = state.lang;
  renderNav();
  const views = { dashboard: viewDashboard, notes: viewNotes, practice: viewPractice, topics: viewTopicQuiz, exam: viewExam, progress: viewProgress, quiz: viewQuiz };
  const banner = session && !session.submitted && route.view !== 'quiz' ? resumeBanner() : '';
  $('#main').innerHTML = `<div class="page">${banner}${views[route.view]()}</div>`;
  if (route.view === 'notes' && searchTerm) runSearch(searchTerm);
  updateTimerDisplay();
}

function resumeBanner() {
  const done = session.items.filter(isDone).length;
  return `<div class="banner">
    <div><strong>${session.mode === 'exam' ? t('Exam in progress', 'විභාගයක් පවතී') : t('Quiz in progress', 'Quiz එකක් පවතී')}</strong>
    <span>${esc(session.title)} · ${done}/${session.items.length} ${t('answered', 'පිළිතුරු දී ඇත')}</span></div>
    <span class="timer" data-timer></span>
    <button class="btn" data-action="resume">${t('Resume', 'දිගටම කරන්න')}</button>
  </div>`;
}

/* ================= Progress numbers ================= */
function stats() {
  const answered = Object.keys(state.answered).filter((id) => qById.has(id)).length;
  return {
    completed: state.completed.length,
    notesPct: pct(state.completed.length, TOPICS.length),
    answered,
    quizPct: pct(answered, QUESTIONS.length),
    studyPct: Math.round((pct(state.completed.length, TOPICS.length) + pct(answered, QUESTIONS.length)) / 2)
  };
}
const bar = (value, label) => `<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${value}" aria-label="${esc(label)}"><i style="width:${value}%"></i></div>`;
const ring = (value) => `<div class="ring" style="--p:${value}"><span>${value}%</span></div>`;

/* ================= Dashboard ================= */
function viewDashboard() {
  const s = stats();
  const recent = state.recent ? TOPICS[state.recent - 1] : null;
  const nextTopic = TOPICS.findIndex((_, i) => !state.completed.includes(i + 1)) + 1 || 1;
  return `
  <section class="hero">
    <div>
      <p class="eyebrow">${t('Digital Marketing · Exam preparation', 'Digital Marketing · විභාග සූදානම')}</p>
      <h1>${t('Welcome, ready to study?', 'ආයුබෝවන්, පාඩම් කරන්න සූදානම්ද?')}</h1>
      <p>${t('Read the notes, test yourself, then sit a mock exam.', 'සටහන් කියවන්න, ඔබව පරීක්ෂා කරගන්න, පසුව mock exam එකක් කරන්න.')}</p>
      <div class="btn-row">
        <button class="btn" data-action="open-topic" data-topic="${nextTopic}">${state.visited.length ? t('Continue studying', 'දිගටම ඉගෙනගන්න') : t('Start studying', 'ඉගෙනීම අරඹන්න')}</button>
        <button class="btn ghost" data-action="go" data-to="exam">${t('Take a mock exam', 'Mock exam එකක් කරන්න')}</button>
      </div>
    </div>
    <div class="hero-ring">${ring(s.studyPct)}<small>${t('Overall study progress', 'සමස්ත ප්‍රගතිය')}</small></div>
  </section>
  <section class="grid stats">
    <article class="card stat"><span>📚</span><b>${TOPICS.length}</b><small>${t('Study topics', 'පාඩම් මාතෘකා')}</small></article>
    <article class="card stat"><span>❓</span><b>${QUESTIONS.length}</b><small>${t('Quiz questions', 'Quiz ප්‍රශ්න')}</small></article>
    <article class="card stat"><span>🏆</span><b>${state.best === null ? '—' : state.best + '%'}</b><small>${t('Best quiz score', 'හොඳම ලකුණු')}</small></article>
    <article class="card stat"><span>📝</span><b>${state.history.length}</b><small>${t('Quizzes finished', 'අවසන් කළ quiz')}</small></article>
  </section>
  <section class="grid two">
    <article class="card"><h2>${t('Notes completion', 'Notes ප්‍රගතිය')}</h2><p class="big">${s.completed}/${TOPICS.length}</p>${bar(s.notesPct, 'Notes completion')}<small>${s.notesPct}% ${t('completed', 'සම්පූර්ණයි')}</small></article>
    <article class="card"><h2>${t('Quiz completion', 'Quiz ප්‍රගතිය')}</h2><p class="big">${s.answered}/${QUESTIONS.length}</p>${bar(s.quizPct, 'Quiz completion')}<small>${s.quizPct}% ${t('of questions attempted', 'ප්‍රශ්න උත්සාහ කර ඇත')}</small></article>
  </section>
  <article class="card recent">
    <div><h2>${t('Recently studied', 'මෑතකදී ඉගෙනගත්')}</h2>
    <p>${recent ? `${recent.icon} ${esc(tx(recent.title))}` : t('Nothing yet. Open Topic 1 to begin.', 'තවම නැත. Topic 1 විවෘත කරන්න.')}</p></div>
    <button class="btn ghost" data-action="open-topic" data-topic="${state.recent || 1}">${recent ? t('Open again', 'නැවත විවෘත කරන්න') : t('Open Topic 1', 'Topic 1 විවෘත කරන්න')}</button>
  </article>
  <h2 class="section-title">${t('Quick navigation', 'ඉක්මන් මෙනුව')}</h2>
  <section class="grid quick">
    ${NAV.slice(1).map(([id, icon, en, si]) => `<button class="card tile" data-action="go" data-to="${id}"><span>${icon}</span>${t(en, si)}</button>`).join('')}
  </section>`;
}

/* ================= Notes ================= */
let blockSeq = 0;
/* English mode shows English plus an optional Sinhala panel; Sinhala mode shows Sinhala only. */
function bilingual(renderIn) {
  if (L()) return `<div class="block">${renderIn(1)}</div>`;
  const en = renderIn(0), si = renderIn(1);
  if (en === si) return `<div class="block">${en}</div>`;
  const id = 'si' + (++blockSeq);
  return `<div class="block">${en}
    <button class="si-toggle" data-action="toggle-si" aria-expanded="false" aria-controls="${id}">Show Sinhala Explanation</button>
    <div class="si-panel" id="${id}" lang="si" hidden>${si}</div></div>`;
}
const cell = (value, i) => md(Array.isArray(value) ? value[i] : value);

function renderBlock(b) {
  switch (b.t) {
    case 'h': return `<h3>${esc(tx(b.en))}</h3>`;
    case 'p': return bilingual((i) => `<p>${md(b.en[i])}</p>`);
    case 'tip': return `<aside class="tip"><span aria-hidden="true">💡</span>${bilingual((i) => `<p>${md(b.en[i])}</p>`)}</aside>`;
    case 'ul':
    case 'ol': return bilingual((i) => `<${b.t}>${b.items.map((x) => `<li>${md(x[i])}</li>`).join('')}</${b.t}>`);
    case 'table': return bilingual((i) => {
      const heads = b.head.map((h) => cell(h, i));
      return `<div class="table-wrap"><table><thead><tr>${heads.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead>
        <tbody>${b.rows.map((r) => `<tr>${r.map((c, k) => `<td data-label="${plain(heads[k])}">${cell(c, i)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    });
    case 'example': return `<div class="example"><span class="tag">${t('Practical example', 'ප්‍රායෝගික උදාහරණය')}</span>${b.blocks.map(renderBlock).join('')}</div>`;
    case 'visual': return `<figure class="visual">${VISUALS[b.name]()}</figure>`;
    case 'calculator': return calculatorHtml();
    default: return '';
  }
}

/* Diagrams are built with HTML/CSS so their text stays readable on small screens. */
const node = (title, sub, cls = '') => `<div class="node ${cls}"><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</div>`;
const flow = (items, cls = '') => `<div class="flow ${cls}">${items.join('<span class="arrow" aria-hidden="true">➜</span>')}</div>`;
const caption = (en, si) => `<figcaption>${t(en, si)}</figcaption>`;
const art = {
  tv: '<svg viewBox="0 0 64 48" aria-hidden="true"><rect x="4" y="10" width="56" height="34" rx="4"/><path d="M22 2l10 8 10-8M12 18h30v18H12zM50 20h2M50 28h2"/></svg>',
  phone: '<svg viewBox="0 0 64 48" aria-hidden="true"><rect x="20" y="2" width="24" height="44" rx="5"/><path d="M28 8h8M30 40h4M6 18h9M6 30h9M58 18h-9M58 30h-9"/></svg>'
};
const VISUALS = {
  compare: () => `<div class="versus">
      <div class="vs-side old">${art.tv}<b>Traditional</b><small>TV · Radio · Newspaper · Leaflet</small><em>${t('Brand ➜ Audience (one-way)', 'Brand ➜ Audience (එක පැත්තට)')}</em></div>
      <span class="vs">VS</span>
      <div class="vs-side new">${art.phone}<b>Digital</b><small>Social · Search · Email · Web</small><em>${t('Brand ⇄ Audience (two-way)', 'Brand ⇄ Audience (දෙපැත්තට)')}</em></div>
    </div>${caption('One-way offline promotion compared with two-way online marketing.', 'One-way offline ප්‍රවර්ධනය සහ two-way online marketing.')}`,
  sostac: () => `<div class="steps">${[['S', 'Situation', 'Where are we now?', 'දැන් කොහෙද?'], ['O', 'Objectives', 'Where to go?', 'කොහෙටද?'], ['S', 'Strategy', 'How to get there?', 'කොහොමද?'], ['T', 'Tactics', 'Which tools?', 'මොන tools?'], ['A', 'Action', 'Who and when?', 'කවුද, කවදාද?'], ['C', 'Control', 'Did it work?', 'සාර්ථකද?']]
      .map(([l, n, en, si], i) => `<div class="step c${i}"><i>${l}</i><b>${n}</b><small>${t(en, si)}</small></div>`).join('')}</div>${caption('The six SOSTAC stages in order.', 'SOSTAC අදියර හය අනුපිළිවෙළින්.')}`,
  smart: () => `<div class="steps five">${[['S', 'Specific', 'What exactly?', 'හරියටම මොකක්ද?'], ['M', 'Measurable', 'What number?', 'කීයද?'], ['A', 'Achievable', 'Realistic?', 'කළ හැකිද?'], ['R', 'Relevant', 'Helps the business?', 'Business එකට උදව්ද?'], ['T', 'Time-bound', 'By when?', 'කවදාටද?']]
      .map(([l, n, en, si], i) => `<div class="step c${i}"><i>${l}</i><b>${n}</b><small>${t(en, si)}</small></div>`).join('')}</div>${caption('A SMART objective answers all five questions.', 'SMART objective එකක් ප්‍රශ්න පහටම පිළිතුරු දෙයි.')}`,
  media: () => `<div class="trio">${node('🏠 Owned', t('You control it: website, blog, app, email', 'ඔයා පාලනය කරයි: website, blog, app, email'), 'c0')}${node('💬 Earned', t('Others talk: reviews, shares, press', 'අනිත් අය කතා කරයි: reviews, shares, press'), 'c2')}${node('💳 Paid', t('You pay: social ads, search ads, banners', 'ඔයා ගෙවයි: social ads, search ads, banners'), 'c4')}</div>
      <div class="hub">${t('One consistent message · wider reach · more trust', 'එකම පණිවිඩය · වැඩි reach · වැඩි විශ්වාසය')}</div>${caption('The three media types work together.', 'Media වර්ග තුන එකට ක්‍රියා කරයි.')}`,
  journey: () => flow([['Plan', 'Know audience', 'Audience හඳුනාගැනීම'], ['Reach', 'Create awareness', 'දැනුවත් කිරීම'], ['Act', 'Spark interest', 'උනන්දු කිරීම'], ['Convert', 'Purchase', 'මිලදී ගැනීම'], ['Engage', 'Repeat business', 'නැවත මිලදී ගැනීම']]
      .map(([n, en, si], i) => node(n, t(en, si), 'c' + i))) + `<div class="hub">↻ ${t('Feedback from Engage improves the next Plan', 'Engage වල feedback ඊළඟ Plan එක වැඩිදියුණු කරයි')}</div>${caption('The customer journey is a repeating cycle.', 'Customer journey නැවත සිදුවන චක්‍රයකි.')}`,
  research: () => `<div class="trio two-col">${node('🙋 Primary', t('NEW data you collect: surveys, interviews, focus groups, own analytics, A/B tests', 'ඔයාම එකතු කරන අලුත් data: surveys, interviews, focus groups, analytics, A/B tests'), 'c0')}${node('📚 Secondary', t('EXISTING data from others: reports, platform insights, Google Trends, reviews', 'අනිත් අයගේ තිබෙන data: reports, platform insights, Google Trends, reviews'), 'c4')}</div>
      <div class="hub">${t('Quantitative: how many? + Qualitative: why?', 'Quantitative: කීයද? + Qualitative: ඇයි?')}</div>${caption('Primary and secondary research side by side.', 'Primary සහ secondary research.')}`,
  listening: () => flow([['👂 Monitor', 'Keywords & hashtags', 'Keywords, hashtags'], ['🙂 Analyse', 'Positive / neutral / negative', 'Positive / neutral / negative'], ['⚖️ Compare', 'Competitors & community', 'Competitors, community'], ['🔧 Improve', 'Product, service, message', 'Product, service, message']]
      .map(([n, en, si], i) => node(n, t(en, si), 'c' + i))) + caption('From online conversations to better decisions.', 'Online කතාබහෙන් හොඳ තීරණ වෙත.'),
  funnel: () => `<div class="funnel">
      <div style="--w:100%"><b>10,000</b> Impressions</div><span>CTR 5%</span>
      <div style="--w:72%"><b>500</b> Clicks</div><span>Conversion Rate 5%</span>
      <div style="--w:48%"><b>25</b> Orders</div></div>${caption('The worked example as a funnel.', 'විසඳූ උදාහරණය funnel එකක් ලෙස.')}`,
  ab: () => `<div class="ab">
      <div class="ad"><span class="tag">Version A · 50%</span><div class="ad-img">🎂</div><b>${t('“Fresh cakes daily”', '“දිනපතා නැවුම් cakes”')}</b><span class="ad-btn">Order now</span></div>
      <span class="vs">VS</span>
      <div class="ad alt"><span class="tag">Version B · 50%</span><div class="ad-img">🎂</div><b>${t('“Cakes for your big day”', '“ඔබේ විශේෂ දිනයට cakes”')}</b><span class="ad-btn">Order now</span></div>
    </div>${caption('Only the headline changes. The winner is chosen by a measure fixed in advance.', 'වෙනස් වන්නේ headline පමණි. කලින් තීරණය කළ මිනුමෙන් ජයග්‍රාහකයා තෝරයි.')}`,
  answer: () => flow(['Identify', 'Choose', 'Explain', 'Apply', 'Benefit'].map((n, i) => node(`${i + 1}. ${n}`, '', 'c' + i))) + caption('Five steps for scenario answers.', 'Scenario පිළිතුරු සඳහා පියවර පහ.')
};

/* Practice calculator for the six formulas in Topic 8. */
const CALCS = {
  CTR: ['Clicks', 'Impressions', (a, b) => (a / b) * 100, (v) => v + '%', '({a} ÷ {b}) × 100'],
  CPC: ['Ad spend (Rs.)', 'Clicks', (a, b) => a / b, (v) => 'Rs. ' + v, '{a} ÷ {b}'],
  'CPR / CPA': ['Ad spend (Rs.)', 'Results', (a, b) => a / b, (v) => 'Rs. ' + v, '{a} ÷ {b}'],
  'Conversion Rate': ['Conversions', 'Clicks', (a, b) => (a / b) * 100, (v) => v + '%', '({a} ÷ {b}) × 100'],
  'Engagement Rate': ['Interactions', 'Reach', (a, b) => (a / b) * 100, (v) => v + '%', '({a} ÷ {b}) × 100'],
  ROAS: ['Revenue (Rs.)', 'Ad spend (Rs.)', (a, b) => a / b, (v) => String(v), '{a} ÷ {b}']
};
function calculatorHtml() {
  const first = CALCS.CTR;
  return `<div class="calc"><h3>${t('Try it: campaign calculator', 'පුහුණු වන්න: campaign calculator')}</h3>
    <label>Metric<select id="calcMetric">${Object.keys(CALCS).map((k) => `<option>${k}</option>`).join('')}</select></label>
    <div class="calc-row"><label><span id="calcL1">${first[0]}</span><input id="calcA" type="number" inputmode="decimal" min="0" placeholder="500"></label>
    <label><span id="calcL2">${first[1]}</span><input id="calcB" type="number" inputmode="decimal" min="0" placeholder="10000"></label></div>
    <output id="calcOut" aria-live="polite">${t('Enter both numbers to see the working.', 'ගණනය බලන්න ඉලක්කම් දෙකම ඇතුළත් කරන්න.')}</output></div>`;
}
function updateCalc() {
  const [l1, l2, fn, format, formula] = CALCS[$('#calcMetric').value];
  $('#calcL1').textContent = l1;
  $('#calcL2').textContent = l2;
  const a = parseFloat($('#calcA').value), b = parseFloat($('#calcB').value);
  const out = $('#calcOut');
  if (!Number.isFinite(a) || !Number.isFinite(b)) out.textContent = t('Enter both numbers to see the working.', 'ගණනය බලන්න ඉලක්කම් දෙකම ඇතුළත් කරන්න.');
  else if (a < 0 || b <= 0) out.textContent = t('Use positive numbers. The second number cannot be zero.', 'ධන ඉලක්කම් යොදන්න. දෙවැන්න බිංදුව විය නොහැක.');
  else out.textContent = `${formula.replace('{a}', a.toLocaleString('en-US')).replace('{b}', b.toLocaleString('en-US'))} = ${format(Math.round(fn(a, b) * 100) / 100)}`;
}

function markStudied(n) {
  if (!state.visited.includes(n)) state.visited.push(n);
  state.recent = n;
  save();
}

function viewNotes() {
  const n = Math.min(Math.max(parseInt(route.arg, 10) || state.recent || 1, 1), TOPICS.length);
  markStudied(n);
  const topic = TOPICS[n - 1];
  const done = state.completed.includes(n);
  blockSeq = 0;
  return `
  <header class="page-head"><h1>${t('Study Notes', 'පාඩම් සටහන්')}</h1>
    <label class="search"><span aria-hidden="true">🔎</span><input id="search" type="search" placeholder="${t('Search notes (e.g. CTR, survey)', 'සටහන් සොයන්න (උදා: CTR, survey)')}" aria-label="Search notes" value="${esc(searchTerm)}" autocomplete="off"></label>
  </header>
  <div id="searchResults" hidden></div>
  <div id="topicArea">
    <div class="topic-progress"><span>${t('Topic', 'Topic')} ${n} / ${TOPICS.length}</span><span>${state.completed.length} ${t('completed', 'සම්පූර්ණයි')}</span></div>
    ${bar(pct(state.completed.length, TOPICS.length), 'Topics completed')}
    <div class="chips" role="navigation" aria-label="Topics">${TOPICS.map((x, i) => `<button class="chip ${i + 1 === n ? 'active' : ''} ${state.completed.includes(i + 1) ? 'done' : ''}" data-action="open-topic" data-topic="${i + 1}" title="${esc(x.title[0])}">${state.completed.includes(i + 1) ? '✓ ' : ''}${i + 1}. ${x.short}</button>`).join('')}</div>
    <article class="note">
      <h2><span aria-hidden="true">${topic.icon}</span> ${esc(tx(topic.title))}</h2>
      <section class="definition"><span class="tag">${t('Definition', 'අර්ථ දැක්වීම')}</span>${bilingual((i) => `<p>${md(topic.definition[i])}</p>`)}</section>
      ${topic.blocks.map(renderBlock).join('')}
      <section class="points"><h3>⭐ ${t('Important exam points', 'වැදගත් විභාග කරුණු')}</h3>${renderBlock({ t: 'ul', items: topic.points })}</section>
      <div class="btn-row note-actions">
        <button class="btn ${done ? 'success' : ''}" data-action="complete" data-topic="${n}" aria-pressed="${done}">${done ? '✓ ' + t('Completed (tap to undo)', 'සම්පූර්ණයි (ඉවත් කිරීමට ඔබන්න)') : t('Mark as Completed', 'සම්පූර්ණ ලෙස සලකුණු කරන්න')}</button>
        <button class="btn ghost" data-action="topic-quiz" data-topic="${n}">${t('Quiz this topic', 'මේ topic එකේ quiz')}</button>
      </div>
      <div class="pager">
        <button class="btn ghost" data-action="open-topic" data-topic="${n - 1}" ${n === 1 ? 'disabled' : ''}>← ${t('Previous Topic', 'පෙර Topic')}</button>
        <button class="btn ghost" data-action="open-topic" data-topic="${n + 1}" ${n === TOPICS.length ? 'disabled' : ''}>${t('Next Topic', 'ඊළඟ Topic')} →</button>
      </div>
    </article>
  </div>`;
}

/* Flatten a topic into searchable lines in both languages. */
function topicLines(topic) {
  const lines = [topic.title, topic.definition, ...topic.points];
  const walk = (b) => {
    if (b.t === 'p' || b.t === 'h' || b.t === 'tip') lines.push(b.en);
    else if (b.items) lines.push(...b.items);
    else if (b.t === 'table') [b.head, ...b.rows].forEach((r) => lines.push([0, 1].map((i) => r.map((c) => (Array.isArray(c) ? c[i] : c)).join(' · '))));
    else if (b.blocks) b.blocks.forEach(walk);
  };
  topic.blocks.forEach(walk);
  return lines.map((pair) => [plain(pair[0]), plain(pair[1])]);
}
const SEARCH_INDEX = TOPICS.map(topicLines);

function highlight(text, term) {
  const i = text.toLowerCase().indexOf(term);
  if (i < 0) return esc(text);
  const start = Math.max(0, i - 50);
  return (start ? '…' : '') + esc(text.slice(start, i)) + `<mark>${esc(text.slice(i, i + term.length))}</mark>` + esc(text.slice(i + term.length, i + term.length + 90)) + (text.length > i + term.length + 90 ? '…' : '');
}
function runSearch(value) {
  searchTerm = value;
  const term = value.trim().toLowerCase();
  const box = $('#searchResults');
  box.hidden = !term;
  $('#topicArea').hidden = !!term;
  if (!term) return;
  const results = [];
  SEARCH_INDEX.forEach((lines, t_) => {
    const hits = [];
    lines.forEach((pair) => {
      const own = pair[L()], other = pair[1 - L()];
      const match = own.toLowerCase().includes(term) ? own : other.toLowerCase().includes(term) ? other : null;
      if (match && !hits.includes(match)) hits.push(match);
    });
    if (hits.length) results.push({ n: t_ + 1, hits });
  });
  box.innerHTML = results.length
    ? `<p>${results.length} ${t('topic(s) found', 'topic හමු විය')}</p>` + results.map((r) => `<button class="card result" data-action="open-result" data-topic="${r.n}">
        <strong>${TOPICS[r.n - 1].icon} ${r.n}. ${esc(tx(TOPICS[r.n - 1].title))}</strong>
        ${r.hits.slice(0, 3).map((h) => `<span>${highlight(h, term)}</span>`).join('')}
        ${r.hits.length > 3 ? `<small>+${r.hits.length - 3} ${t('more matches', 'තවත් ගැළපීම්')}</small>` : ''}</button>`).join('')
    : `<div class="card empty">${t('No notes match that search. Try a shorter word such as “media” or “test”.', 'ගැළපෙන සටහන් නැත. “media” හෝ “test” වැනි කෙටි වචනයක් උත්සාහ කරන්න.')}</div>`;
}

/* ================= Quiz setup pages ================= */
const radio = (name, value, label, checked) => `<label class="choice"><input type="radio" name="${name}" value="${value}" ${checked ? 'checked' : ''}><span>${label}</span></label>`;
const modeChooser = () => `<fieldset><legend>${t('Mode', 'ක්‍රමය')}</legend><div class="choices">
  ${radio('mode', 'practice', t('<b>Practice Mode</b><small>Answer shown right after each question</small>', '<b>Practice Mode</b><small>ප්‍රශ්නයකට පසු වහාම පිළිතුර පෙන්වයි</small>'), true)}
  ${radio('mode', 'exam', t('<b>Exam Mode</b><small>Answers hidden until you submit</small>', '<b>Exam Mode</b><small>Submit කරන තුරු පිළිතුරු නොපෙන්වයි</small>'))}
</div></fieldset>`;
const randomToggle = () => `<label class="switch"><input type="checkbox" name="random" checked> ${t('Random question mode (shuffle order)', 'Random ප්‍රශ්න අනුපිළිවෙළ')}</label>`;
const topicOptions = () => TOPICS.map((x, i) => `<option value="${i + 1}">${i + 1}. ${esc(x.short)}</option>`).join('');

function viewPractice() {
  return `<header class="page-head"><h1>${t('Practice Quiz', 'පුහුණු Quiz')}</h1><p>${t('Build a quiz from any topic or from all 100 questions.', 'ඕනෑම topic එකකින් හෝ ප්‍රශ්න 100න්ම quiz එකක් හදන්න.')}</p></header>
  <form class="card setup" id="practiceForm">
    <label class="field">${t('Topic selection', 'Topic තේරීම')}<select name="topic"><option value="0">${t('All topics (mixed)', 'සියලු topics (මිශ්‍ර)')}</option>${topicOptions()}</select></label>
    <label class="field">${t('Number of questions', 'ප්‍රශ්න ගණන')}<select name="count"><option value="5">5</option><option value="10" selected>10</option><option value="20">20</option><option value="0">${t('All available', 'තිබෙන සියල්ල')}</option></select></label>
    ${modeChooser()}
    ${randomToggle()}
    <button class="btn wide" type="submit">${t('Start quiz', 'Quiz අරඹන්න')}</button>
  </form>`;
}

function viewTopicQuiz() {
  const chosen = parseInt(route.arg, 10) || 0;
  return `<header class="page-head"><h1>${t('Topic-wise Quiz', 'Topic අනුව Quiz')}</h1><p>${t('10 questions per topic. Choose a mode, then a topic.', 'සෑම topic එකකටම ප්‍රශ්න 10. Mode එක තෝරා topic එකක් ඔබන්න.')}</p></header>
  <form class="card setup" id="topicForm" onsubmit="return false">${modeChooser()}${randomToggle()}</form>
  <section class="grid topics">${TOPICS.map((x, i) => {
    const ids = QUESTIONS.filter((q) => q.topic === i + 1);
    const tried = ids.filter((q) => state.answered[q.id]).length;
    const best = state.topicBest[i + 1];
    return `<button class="card topic-card ${chosen === i + 1 ? 'chosen' : ''}" data-action="start-topic" data-topic="${i + 1}">
      <span class="topic-icon" aria-hidden="true">${x.icon}</span>
      <strong>${i + 1}. ${esc(tx(x.title))}</strong>
      <small>${tried}/${ids.length} ${t('attempted', 'උත්සාහ කළා')} · ${t('Best', 'හොඳම')}: ${Number.isFinite(best) ? best + '%' : '—'}</small>
      ${bar(pct(tried, ids.length), 'Questions attempted')}
    </button>`;
  }).join('')}</section>`;
}

function viewExam() {
  return `<header class="page-head"><h1>${t('Final Exam', 'අවසන් විභාගය')}</h1><p>${t('A mock examination with questions picked at random from all topics.', 'සියලු topics වලින් අහඹු ලෙස තෝරන ප්‍රශ්න සහිත mock exam එකක්.')}</p></header>
  <form class="card setup" id="examForm">
    <fieldset><legend>${t('Number of questions', 'ප්‍රශ්න ගණන')}</legend><div class="choices four">${[10, 20, 50, 100].map((n) => radio('count', n, `<b>${n}</b>`, n === 20)).join('')}</div></fieldset>
    <label class="field">${t('Optional timer', 'Timer (අවශ්‍ය නම්)')}<select name="minutes">
      <option value="0">${t('No timer', 'Timer නැත')}</option><option value="auto">${t('1 minute per question', 'ප්‍රශ්නයකට මිනිත්තු 1')}</option>
      ${[10, 20, 30, 60, 90].map((m) => `<option value="${m}">${m} ${t('minutes', 'මිනිත්තු')}</option>`).join('')}</select></label>
    <ul class="rules">
      <li>${t('Answers stay hidden until you submit.', 'Submit කරන තුරු පිළිතුරු නොපෙන්වයි.')}</li>
      <li>${t('Your exam is saved as you go, so a refresh will not lose it.', 'විභාගය save වන නිසා refresh කළත් නැති නොවේ.')}</li>
      <li>${t('With a timer, the exam is submitted when time ends. The clock keeps running if you leave.', 'Timer එක අවසන් වූ විට auto submit වේ. ඔබ පිටවුවත් කාලය ගෙවේ.')}</li>
    </ul>
    <button class="btn wide" type="submit">${t('Start exam', 'විභාගය අරඹන්න')}</button>
  </form>`;
}

/* ================= Quiz engine ================= */
function loadSession() {
  const s = readStore(SESSION_KEY);
  const valid = s && Array.isArray(s.items) && s.items.length &&
    s.items.every((it) => it && qById.has(it.id) && Array.isArray(it.order) && it.order.length === 4) &&
    Number.isInteger(s.index) && s.index >= 0 && s.index < s.items.length;
  return valid ? s : null;
}
const saveSession = () => writeStore(SESSION_KEY, session);
const newItem = (id) => ({ id, order: shuffle([0, 1, 2, 3]), choice: null, locked: false });
const isDone = (it) => (session.mode === 'practice' ? it.locked : it.choice !== null);

function createSession({ ids, mode, title, source, minutes = 0, topic = 0 }) {
  if (!ids.length) { toast(t('No questions available for that choice.', 'ඒ තේරීමට ප්‍රශ්න නැත.')); return; }
  session = {
    items: ids.map(newItem), index: 0, mode, title, source, topic, minutes, submitted: false, review: 'all',
    startedAt: Date.now(), deadline: minutes ? Date.now() + minutes * 60000 : null, result: null
  };
  saveSession();
  go('quiz');
}

/* Never silently replace a quiz that is still running. */
function startGuarded(options) {
  if (session && !session.submitted && session.items.some((it) => it.choice !== null || session.mode === 'exam')) {
    confirmBox(t('Replace the quiz in progress?', 'දැනට පවතින quiz එක ඉවත් කරනවද?'),
      t('You have an unfinished quiz. Starting a new one will discard its answers.', 'අවසන් නොකළ quiz එකක් ඇත. අලුත් එකක් ඇරඹුවොත් එහි පිළිතුරු නැති වේ.'),
      t('Discard and start new', 'ඉවත් කර අලුතින් අරඹන්න'), () => createSession(options));
  } else createSession(options);
}

function pickIds(topic, count, random) {
  let ids = QUESTIONS.filter((q) => !topic || q.topic === topic).map((q) => q.id);
  if (random) ids = shuffle(ids);
  return count ? ids.slice(0, count) : ids;
}

function startTopicQuiz(topic, mode, random) {
  startGuarded({ ids: pickIds(topic, 0, random), mode, title: TOPICS[topic - 1].short, source: 'topics', topic });
}

const siToggle = (id, html, label) => `<button class="si-toggle" data-action="toggle-si" aria-expanded="false" aria-controls="${id}">${label}</button><div class="si-panel" id="${id}" lang="si" hidden>${html}</div>`;

function viewQuiz() {
  if (!session) {
    return `<div class="card empty"><h1>${t('No quiz running', 'දැනට quiz එකක් නැත')}</h1><p>${t('Choose a practice quiz, a topic quiz or the final exam.', 'Practice quiz, topic quiz හෝ final exam එකක් තෝරන්න.')}</p>
      <div class="btn-row center"><button class="btn" data-action="go" data-to="practice">Practice Quiz</button><button class="btn ghost" data-action="go" data-to="exam">Final Exam</button></div></div>`;
  }
  return session.submitted ? viewResults() : viewQuestion();
}

function viewQuestion() {
  const { items, index, mode } = session;
  const item = items[index];
  const q = qById.get(item.id);
  const lang = state.lang;
  const reveal = mode === 'practice' && item.locked;
  const done = items.filter(isDone).length;
  const correct = item.order[item.choice] === q.answer;

  const options = item.order.map((orig, pos) => {
    let cls = item.choice === pos ? 'selected' : '';
    let mark = '';
    if (reveal && orig === q.answer) { cls += ' correct'; mark = '✓'; }
    else if (reveal && item.choice === pos) { cls += ' wrong'; mark = '✗'; }
    return `<button class="option ${cls}" data-action="choose" data-pos="${pos}" aria-pressed="${item.choice === pos}" ${reveal ? 'disabled' : ''}>
      <i>${LETTERS[pos]}</i><span>${esc(q.options[lang][orig])}</span><em>${mark}</em></button>`;
  }).join('');

  const translation = lang === 'en' ? siToggle('qsi', `<p><b>${esc(q.q[1])}</b></p><ol type="A">${item.order.map((o) => `<li>${esc(q.options.si[o])}</li>`).join('')}</ol>`, 'Show Sinhala Translation') : '';

  return `
  <div class="quiz">
    <header class="quiz-head">
      <div><p class="eyebrow">${mode === 'exam' ? 'Exam Mode' : 'Practice Mode'} · ${esc(session.title)}</p>
      <h1>${t('Question', 'ප්‍රශ්නය')} ${index + 1} / ${items.length}</h1></div>
      <span class="timer" data-timer></span>
    </header>
    ${bar(pct(done, items.length), 'Questions answered')}
    <p class="muted">${done} ${t('answered', 'පිළිතුරු දී ඇත')} · ${items.length - done} ${t('remaining', 'ඉතිරිව ඇත')}</p>
    <article class="card question">
      <span class="level ${q.level}">${q.level}</span>
      <h2>${esc(q.q[L()])}</h2>
      <div class="options">${options}</div>
      ${translation}
      ${mode === 'practice' && !item.locked ? `<button class="btn wide" data-action="check" ${item.choice === null ? 'disabled' : ''}>${t('Submit answer', 'පිළිතුර යවන්න')}</button>` : ''}
      ${reveal ? `<div class="feedback ${correct ? 'ok' : 'no'}" role="status">
        <strong>${correct ? '✓ ' + t('Correct!', 'නිවැරදියි!') : '✗ ' + t('Incorrect.', 'වැරදියි.') + ' ' + t('Correct answer:', 'නිවැරදි පිළිතුර:') + ' ' + LETTERS[item.order.indexOf(q.answer)] + '. ' + esc(q.options[lang][q.answer])}</strong>
        <p>${esc(q.explain[L()])}</p>
        ${lang === 'en' ? siToggle('esi', `<p>${esc(q.explain[1])}</p>`, 'Show Sinhala Explanation') : ''}</div>` : ''}
    </article>
    <div class="pager">
      <button class="btn ghost" data-action="move" data-step="-1" ${index === 0 ? 'disabled' : ''}>← ${t('Previous', 'පෙර')}</button>
      <button class="btn ghost" data-action="move" data-step="1" ${index === items.length - 1 ? 'disabled' : ''}>${t('Next', 'ඊළඟ')} →</button>
    </div>
    <details class="navigator" ${window.matchMedia('(min-width: 900px)').matches ? 'open' : ''}><summary>${t('Question navigator', 'ප්‍රශ්න අංක')}</summary>
      <div class="dots">${items.map((it, i) => {
        let cls = i === index ? 'current' : '';
        if (isDone(it)) cls += mode === 'exam' ? ' answered' : it.order[it.choice] === qById.get(it.id).answer ? ' good' : ' bad';
        return `<button class="${cls}" data-action="jump" data-index="${i}" aria-label="Question ${i + 1}${isDone(it) ? ', answered' : ''}">${i + 1}</button>`;
      }).join('')}</div></details>
    <div class="btn-row">
      <button class="btn submit" data-action="submit">${mode === 'exam' ? t('Submit exam', 'විභාගය submit කරන්න') : t('Finish quiz', 'Quiz අවසන් කරන්න')}</button>
      <button class="btn ghost" data-action="restart">${t('Restart quiz', 'මුල සිට අරඹන්න')}</button>
      <button class="btn ghost danger" data-action="quit">${t('Quit', 'ඉවත් වන්න')}</button>
    </div>
  </div>`;
}

function score(items) {
  let correct = 0, unanswered = 0;
  items.forEach((it) => {
    if (it.choice === null) unanswered++;
    else if (it.order[it.choice] === qById.get(it.id).answer) correct++;
  });
  return { total: items.length, correct, unanswered, incorrect: items.length - correct - unanswered, percent: pct(correct, items.length) };
}

function finishQuiz(timedOut) {
  if (!session || session.submitted) return;
  /* A choice that was never submitted in practice mode still counts at the end. */
  session.submitted = true;
  session.index = 0;
  const result = score(session.items);
  result.timedOut = !!timedOut;
  result.seconds = Math.round((Math.min(Date.now(), session.deadline || Date.now()) - session.startedAt) / 1000);
  session.result = result;
  if (result.total - result.unanswered > 0) {
    session.items.forEach((it) => { if (it.choice !== null) state.answered[it.id] = true; });
    state.best = state.best === null ? result.percent : Math.max(state.best, result.percent);
    if (session.topic && session.items.length === QUESTIONS.filter((q) => q.topic === session.topic).length) {
      state.topicBest[session.topic] = Math.max(state.topicBest[session.topic] || 0, result.percent);
    }
    state.history.unshift({ date: Date.now(), title: session.title, source: session.source, mode: session.mode, correct: result.correct, total: result.total, percent: result.percent });
    state.history = state.history.slice(0, 50);
    save();
  }
  saveSession();
  closeModal(false);
  go('quiz');
}

function viewResults() {
  const r = session.result || score(session.items);
  const verdict = r.percent >= 80 ? t('Excellent work!', 'ඉතා විශිෂ්ටයි!') : r.percent >= 50 ? t('Good. Review the mistakes and try again.', 'හොඳයි. වැරදි බලා නැවත උත්සාහ කරන්න.') : t('Keep going. Re-read the notes, then retake it.', 'අත්නොහරින්න. සටහන් නැවත කියවා යළි කරන්න.');
  const shown = session.items.map((it, i) => ({ it, i })).filter(({ it }) => session.review === 'all' || it.order[it.choice] !== qById.get(it.id).answer);
  const mins = Math.floor((r.seconds || 0) / 60), secs = (r.seconds || 0) % 60;
  return `
  <section class="hero results">
    <div><p class="eyebrow">${t('Final results', 'අවසන් ප්‍රතිඵල')} · ${esc(session.title)}</p>
      <h1>${t('Final score', 'අවසන් ලකුණු')}: ${r.correct} / ${r.total}</h1>
      <p>${r.timedOut ? '⏰ ' + t('Time ran out, so it was submitted automatically. ', 'කාලය අවසන් වූ නිසා auto submit විය. ') : ''}${verdict}</p>
      <p class="muted">${t('Time taken', 'ගත වූ කාලය')}: ${mins}m ${secs}s</p></div>
    <div class="hero-ring">${ring(r.percent)}<small>${t('Percentage', 'ප්‍රතිශතය')}</small></div>
  </section>
  <section class="grid stats three">
    <article class="card stat good"><b>${r.correct}</b><small>${t('Correct', 'නිවැරදි')}</small></article>
    <article class="card stat bad"><b>${r.incorrect}</b><small>${t('Incorrect', 'වැරදි')}</small></article>
    <article class="card stat"><b>${r.unanswered}</b><small>${t('Unanswered', 'පිළිතුරු නැති')}</small></article>
  </section>
  <div class="btn-row">
    <button class="btn" data-action="retake">${t('Retake quiz (same questions)', 'එම ප්‍රශ්න නැවත කරන්න')}</button>
    <button class="btn ghost" data-action="new-quiz">${t('New quiz', 'අලුත් quiz එකක්')}</button>
    <button class="btn ghost" data-action="go" data-to="progress">${t('My Progress', 'මගේ ප්‍රගතිය')}</button>
  </div>
  <div class="review-head"><h2>${t('Review all answers', 'සියලු පිළිතුරු බලන්න')}</h2>
    <div class="seg"><button data-action="review" data-filter="all" aria-pressed="${session.review === 'all'}">${t('All', 'සියල්ල')}</button><button data-action="review" data-filter="wrong" aria-pressed="${session.review === 'wrong'}">${t('Mistakes only', 'වැරදි පමණක්')}</button></div></div>
  ${shown.length ? shown.map(({ it, i }) => reviewCard(it, i)).join('') : `<div class="card empty">${t('No mistakes to review. Every answer was correct.', 'වැරදි නැත. සියලු පිළිතුරු නිවැරදියි.')}</div>`}`;
}

function reviewCard(it, i) {
  const q = qById.get(it.id), lang = state.lang;
  const ok = it.choice !== null && it.order[it.choice] === q.answer;
  const si = `<p><b>${esc(q.q[1])}</b></p><ol type="A">${it.order.map((o) => `<li>${esc(q.options.si[o])}</li>`).join('')}</ol><p>${esc(q.explain[1])}</p>`;
  return `<article class="card review ${ok ? 'ok' : 'no'}">
    <p class="muted">${t('Question', 'ප්‍රශ්නය')} ${i + 1} · ${ok ? '✓ ' + t('Correct', 'නිවැරදි') : it.choice === null ? '– ' + t('Not answered', 'පිළිතුරු නැත') : '✗ ' + t('Incorrect', 'වැරදි')}</p>
    <h3>${esc(q.q[L()])}</h3>
    <ul class="answers">${it.order.map((orig, pos) => {
      const isRight = orig === q.answer, mine = it.choice === pos;
      return `<li class="${isRight ? 'correct' : mine ? 'wrong' : ''}"><b>${LETTERS[pos]}.</b> ${esc(q.options[lang][orig])}${isRight ? ` <em>✓ ${t('Correct answer', 'නිවැරදි පිළිතුර')}</em>` : ''}${mine ? ` <em>(${t('your answer', 'ඔබේ පිළිතුර')})</em>` : ''}</li>`;
    }).join('')}</ul>
    <p class="why"><b>${t('Why:', 'හේතුව:')}</b> ${esc(q.explain[L()])}</p>
    ${lang === 'en' ? siToggle('r' + i, si, 'Show Sinhala Translation') : ''}
  </article>`;
}

/* Re-render the current question without jumping to the top. */
function refreshQuiz(focusSelector) {
  const y = window.scrollY;
  render();
  window.scrollTo(0, y);
  const el = focusSelector && $(focusSelector);
  if (el) el.focus({ preventScroll: true });
}

function updateTimerDisplay() {
  const running = session && !session.submitted && session.deadline;
  if (running && Date.now() >= session.deadline) { finishQuiz(true); return; }
  $$('[data-timer]').forEach((el) => {
    if (!running) { el.textContent = ''; return; }
    const left = Math.ceil((session.deadline - Date.now()) / 1000);
    el.textContent = `⏱ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
    el.classList.toggle('low', left <= 60);
  });
}

/* ================= Progress ================= */
function viewProgress() {
  const s = stats();
  const dates = (ms) => new Date(ms).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  return `<header class="page-head"><h1>${t('My Progress', 'මගේ ප්‍රගතිය')}</h1>
    <p>${storageOk ? t('Saved in this browser on this device.', 'මේ device එකේ, මේ browser එකේ save වේ.') : t('Storage is blocked, so progress will be lost when you close the page.', 'Storage block කර ඇති නිසා progress save නොවේ.')}</p></header>
  <section class="grid stats">
    <article class="card stat"><b>${s.studyPct}%</b><small>${t('Study progress', 'ඉගෙනීමේ ප්‍රගතිය')}</small></article>
    <article class="card stat"><b>${s.completed}/${TOPICS.length}</b><small>${t('Topics completed', 'සම්පූර්ණ topics')}</small></article>
    <article class="card stat"><b>${s.answered}/${QUESTIONS.length}</b><small>${t('Questions attempted', 'උත්සාහ කළ ප්‍රශ්න')}</small></article>
    <article class="card stat"><b>${state.best === null ? '—' : state.best + '%'}</b><small>${t('Best score', 'හොඳම ලකුණු')}</small></article>
  </section>
  <article class="card"><h2>${t('Topics', 'Topics')}</h2><ul class="topic-list">${TOPICS.map((x, i) => {
    const best = state.topicBest[i + 1];
    return `<li><button data-action="open-topic" data-topic="${i + 1}"><span>${state.completed.includes(i + 1) ? '✅' : state.visited.includes(i + 1) ? '📖' : '○'}</span><strong>${i + 1}. ${esc(x.short)}</strong>
      <small>${state.completed.includes(i + 1) ? t('Completed', 'සම්පූර්ණයි') : state.visited.includes(i + 1) ? t('Studying', 'ඉගෙනගනිමින්') : t('Not started', 'අරඹා නැත')} · Quiz: ${Number.isFinite(best) ? best + '%' : '—'}</small></button></li>`;
  }).join('')}</ul></article>
  <article class="card"><h2>${t('Quiz history', 'Quiz ඉතිහාසය')}</h2>${state.history.length
    ? `<ul class="history">${state.history.map((h) => `<li><div><strong>${esc(h.title || 'Quiz')}</strong><small>${esc(dates(h.date))} · ${h.mode === 'exam' ? 'Exam' : 'Practice'}</small></div><b>${Number(h.correct) || 0}/${Number(h.total) || 0} · ${Number(h.percent) || 0}%</b></li>`).join('')}</ul>`
    : `<p class="empty">${t('No quizzes finished yet. Your scores will appear here.', 'තවම quiz අවසන් කර නැත. ලකුණු මෙහි පෙන්වයි.')}</p>`}</article>
  <button class="btn ghost danger" data-action="reset">${t('Reset progress', 'ප්‍රගතිය reset කරන්න')}</button>`;
}

/* ================= Events ================= */
function closeMenu() {
  $('#sidebar').classList.remove('open');
  $('#backdrop').hidden = true;
  $('#menuBtn').setAttribute('aria-expanded', 'false');
}
function toggleMenu() {
  const open = !$('#sidebar').classList.contains('open');
  $('#sidebar').classList.toggle('open', open);
  $('#backdrop').hidden = !open;
  $('#menuBtn').setAttribute('aria-expanded', String(open));
}

const formChoice = (form) => ({ mode: form.elements.mode.value, random: form.elements.random.checked });

const ACTIONS = {
  lang(el) {
    state.lang = el.dataset.lang === 'si' ? 'si' : 'en';
    save();
    refreshQuiz();
  },
  go: (el) => go(el.dataset.to),
  'open-topic'(el) { searchTerm = ''; go('notes/' + el.dataset.topic); },
  'open-result'(el) {
    const term = searchTerm.trim().toLowerCase();
    searchTerm = '';
    go('notes/' + el.dataset.topic);
    /* Wait for the route to render, then jump to the first match. */
    setTimeout(() => {
      const hit = $$('.note p, .note li, .note td, .note h3').find((n) => n.textContent.toLowerCase().includes(term));
      if (!hit) return;
      const panel = hit.closest('.si-panel');
      if (panel && panel.hidden) $(`[aria-controls="${panel.id}"]`).click();
      hit.classList.add('found');
      hit.scrollIntoView({ block: 'center' });
    }, 80);
  },
  complete(el) {
    const n = Number(el.dataset.topic);
    const at = state.completed.indexOf(n);
    if (at >= 0) state.completed.splice(at, 1); else state.completed.push(n);
    save();
    toast(at >= 0 ? t('Marked as not completed', 'සම්පූර්ණ සලකුණ ඉවත් කළා') : t('Topic completed. Well done!', 'Topic එක සම්පූර්ණයි!'));
    refreshQuiz('[data-action="complete"]');
  },
  'toggle-si'(el) {
    const panel = document.getElementById(el.getAttribute('aria-controls'));
    panel.hidden = !panel.hidden;
    el.setAttribute('aria-expanded', String(!panel.hidden));
    el.textContent = el.textContent.replace(panel.hidden ? 'Hide' : 'Show', panel.hidden ? 'Show' : 'Hide');
  },
  'topic-quiz'(el) { go('topics/' + el.dataset.topic); },
  'start-topic'(el) {
    const { mode, random } = formChoice($('#topicForm'));
    startTopicQuiz(Number(el.dataset.topic), mode, random);
  },
  choose(el) {
    const item = session.items[session.index];
    if (item.locked) return;
    item.choice = Number(el.dataset.pos);
    saveSession();
    refreshQuiz(`[data-action="choose"][data-pos="${item.choice}"]`);
  },
  check() {
    const item = session.items[session.index];
    if (item.choice === null) { toast(t('Choose an answer first.', 'මුලින් පිළිතුරක් තෝරන්න.')); return; }
    item.locked = true;
    state.answered[item.id] = true;
    save();
    saveSession();
    refreshQuiz('[data-action="move"][data-step="1"]');
  },
  move(el) { jumpTo(session.index + Number(el.dataset.step)); },
  jump(el) { jumpTo(Number(el.dataset.index)); },
  submit() {
    const left = session.items.filter((it) => it.choice === null).length;
    const exam = session.mode === 'exam';
    confirmBox(exam ? t('Submit your exam?', 'විභාගය submit කරනවද?') : t('Finish this quiz?', 'Quiz එක අවසන් කරනවද?'),
      left ? t(`${left} question(s) are still unanswered. You cannot change answers after submitting.`, `ප්‍රශ්න ${left}කට තවම පිළිතුරු නැත. Submit කළ පසු වෙනස් කළ නොහැක.`)
        : t('You have answered every question. You cannot change answers after submitting.', 'සියලු ප්‍රශ්නවලට පිළිතුරු දී ඇත. Submit කළ පසු වෙනස් කළ නොහැක.'),
      t('Submit', 'Submit කරන්න'), () => finishQuiz(false));
  },
  restart() {
    confirmBox(t('Restart this quiz?', 'මුල සිට අරඹනවද?'), t('All answers in this attempt will be cleared and the timer reset.', 'මේ උත්සාහයේ පිළිතුරු මැකී timer එක reset වේ.'), t('Restart', 'අරඹන්න'), retake);
  },
  retake: () => retake(),
  quit() {
    confirmBox(t('Quit this quiz?', 'Quiz එකෙන් ඉවත් වෙනවද?'), t('Your answers will be discarded and no score will be saved.', 'පිළිතුරු ඉවත් වන අතර ලකුණු save නොවේ.'), t('Quit', 'ඉවත් වන්න'), () => {
      const back = session.source;
      session = null;
      saveSession();
      go(back);
    });
  },
  'new-quiz'() {
    const back = session.source;
    session = null;
    saveSession();
    go(back);
  },
  review(el) { session.review = el.dataset.filter; saveSession(); refreshQuiz(`[data-filter="${el.dataset.filter}"]`); },
  resume: () => go('quiz'),
  reset() {
    confirmBox(t('Reset all progress?', 'සියලු ප්‍රගතිය මකනවද?'), t('Completed topics, scores, history and any unfinished quiz will be deleted. This cannot be undone.', 'සම්පූර්ණ කළ topics, ලකුණු, history සහ අවසන් නොකළ quiz මැකේ. ආපසු ගත නොහැක.'), t('Reset', 'Reset කරන්න'), () => {
      const lang = state.lang;
      state = Object.assign(freshState(), { lang });
      session = null;
      searchTerm = '';
      saveSession();
      save();
      render();
      toast(t('Progress reset.', 'ප්‍රගතිය reset කළා.'));
    });
  }
};

function jumpTo(index) {
  if (index < 0 || index >= session.items.length) return;
  session.index = index;
  saveSession();
  render();
  const head = $('.quiz-head');
  if (head && head.getBoundingClientRect().top < 0) head.scrollIntoView();
}

function retake() {
  const ids = session.items.map((it) => it.id);
  const { mode, title, source, minutes, topic } = session;
  createSession({ ids, mode, title, source, minutes, topic });
}

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-action]');
  if (el && !el.disabled && ACTIONS[el.dataset.action]) ACTIONS[el.dataset.action](el);
});
document.addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.target;
  if (form.id === 'practiceForm') {
    const topic = Number(form.elements.topic.value), count = Number(form.elements.count.value);
    const { mode, random } = formChoice(form);
    /* A fixed-size quiz over all topics is always a random sample, so it is not just Topic 1. */
    const ids = !topic && count && !random ? shuffle(pickIds(0, 0, true).slice(0, count)).sort((a, b) => QUESTIONS.indexOf(qById.get(a)) - QUESTIONS.indexOf(qById.get(b))) : pickIds(topic, count, random);
    startGuarded({ ids, mode, title: topic ? TOPICS[topic - 1].short : 'Mixed practice', source: 'practice', topic });
  } else if (form.id === 'examForm') {
    const count = Number(form.elements.count.value);
    const choice = form.elements.minutes.value;
    startGuarded({ ids: pickIds(0, count, true), mode: 'exam', title: `Final Exam (${count})`, source: 'exam', minutes: choice === 'auto' ? count : Number(choice) });
  }
});
document.addEventListener('input', (e) => {
  if (e.target.id === 'search') runSearch(e.target.value);
  if (e.target.id === 'calcA' || e.target.id === 'calcB' || e.target.id === 'calcMetric') updateCalc();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { if (!$('#modal').hidden) closeModal(false); else closeMenu(); }
  if (e.key === 'Tab' && !$('#modal').hidden) {
    e.preventDefault();
    (document.activeElement === $('#modalOk') ? $('#modalCancel') : $('#modalOk')).focus();
  }
});
$('#menuBtn').addEventListener('click', toggleMenu);
$('#backdrop').addEventListener('click', closeMenu);
$('#modalOk').addEventListener('click', () => closeModal(true));
$('#modalCancel').addEventListener('click', () => closeModal(false));
$('.skip').addEventListener('click', (e) => { e.preventDefault(); $('#main').focus(); });
window.addEventListener('hashchange', onRoute);
window.addEventListener('beforeunload', (e) => {
  if (session && !session.submitted && session.mode === 'exam') { e.preventDefault(); e.returnValue = ''; }
});
setInterval(updateTimerDisplay, 500);
onRoute();
