/* Wordwise — application (vanilla JS, aucune dépendance de build) */
(() => {
'use strict';

/* =====================================================================
   1. Utilitaires
   ===================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const z2 = n => String(n).padStart(2, '0');
const dateKey = d => d.getFullYear() + '-' + z2(d.getMonth() + 1) + '-' + z2(d.getDate());
const today = () => dateKey(new Date());
const addDays = (n, from = new Date()) => { const d = new Date(from); d.setDate(d.getDate() + n); return d; };

function rng(seed) {                         // petit PRNG déterministe (mulberry32)
  let h = 2166136261;
  for (const c of String(seed)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return () => { h += 0x6D2B79F5; let t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
function shuffle(a, r = Math.random) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600); }

function md(src) {                           // mini-Markdown sûr (gras, italique, listes)
  const lines = esc(src).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*\w])\*(?!\s)([^*\n]+?)\*(?!\*)/g, '$1<i>$2</i>').split('\n');
  let out = '', inList = false;
  for (const ln of lines) {
    const m = ln.match(/^\s*(?:[-•]|\*(?=\s))\s+(.*)/);
    if (m) { if (!inList) { out += '<ul>'; inList = true; } out += '<li>' + m[1] + '</li>'; }
    else { if (inList) { out += '</ul>'; inList = false; } if (ln.trim()) out += '<p>' + ln + '</p>'; }
  }
  return out + (inList ? '</ul>' : '');
}

function norm(s) {                           // normalisation pour comparer des traductions
  s = String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/\s+/g, ' ').trim();
  s = s.replace(/\bwon't\b/g, 'will not').replace(/\bcan't\b/g, 'cannot').replace(/n't\b/g, ' not')
    .replace(/\bi'm\b/g, 'i am').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will')
    .replace(/\b(i|you|he|she|we|they)'d\b/g, '$1 would')
    .replace(/\b(it|he|she|that|there|what|who|where|here)'s\b/g, '$1 is')
    .replace(/\bcan not\b/g, 'cannot').replace(/[^a-z0-9%\s]/g, ' ').replace(/\s+/g, ' ').trim();
  return s;
}
const isMatch = (user, item) => { const u = norm(user); return !!u && [item.en, ...(item.alt || [])].some(x => norm(x) === u); };

function say(text) {
  try {
    if (!('speechSynthesis' in window)) return toast('Synthèse vocale indisponible sur cet appareil');
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text); u.lang = 'en-GB'; u.rate = .92; speechSynthesis.speak(u);
  } catch { /* ignore */ }
}

/* =====================================================================
   2. Contenu
   ===================================================================== */
const LES = {};
(window.LESSONS || []).forEach(l => { LES[l.id] = l; });
/* Parcours (curriculum.js) : chaque cours appartient à une unité ; les cours sans unité vont dans « Autres cours » */
const UNITS = (window.UNITS || []).map(u => ({ ...u, lessons: u.lessons.filter(id => LES[id]) }));
const UNIT_OF = {};
UNITS.forEach(u => u.lessons.forEach(id => { UNIT_OF[id] = u; }));
{
  const orphans = (window.LESSONS || []).filter(l => !UNIT_OF[l.id]).map(l => l.id);
  if (orphans.length) { const u = { id: 'misc', track: orphans.some(id => LES[id].cat === 'prepa') ? 'prepa' : 'daily', icon: '📦', hue: 210, title: 'Autres cours', desc: '', lessons: orphans }; UNITS.push(u); orphans.forEach(id => { UNIT_OF[id] = u; }); }
}
const CURRICULUM = UNITS.flatMap(u => u.lessons);
const DAILY = UNITS.filter(u => u.track === 'daily').flatMap(u => u.lessons);
const PREPA = UNITS.filter(u => u.track === 'prepa').flatMap(u => u.lessons);
const ORDER = (() => {                       // défi du jour : 2 cours quotidiens pour 1 cours de prépa
  const o = []; let a = 0, b = 0;
  while (a < DAILY.length || b < PREPA.length) {
    for (let k = 0; k < 2 && a < DAILY.length; k++) o.push(DAILY[a++]);
    if (b < PREPA.length) o.push(PREPA[b++]);
  }
  return o;
})();
const VOC = {};
(window.VOCAB || []).forEach(([en, fr, ex, cat]) => { VOC[en] = { id: en, en, fr, ex, cat }; });
const VIDS = Object.keys(VOC);
const CATLABEL = { daily: 'Quotidien', prepa: 'Prépa' };
const VCAT = { daily: 'Quotidien', eco: 'Économie', biz: 'Entreprise', fin: 'Finance', write: 'Rédaction', law: 'Droit', world: 'Monde', work: 'Travail', env: 'Climat' };

/* =====================================================================
   3. État, sauvegarde locale, fusion
   ===================================================================== */
const LSKEY = 'wordwise.state.v1';
const blank = () => ({ v: 1, updatedAt: 0, lessons: {}, quiz: {}, cards: {}, tr: {}, days: {} });
function loadState() { try { return Object.assign(blank(), JSON.parse(localStorage.getItem(LSKEY)) || {}); } catch { return blank(); } }
let S = loadState();
function persistLocal() { try { localStorage.setItem(LSKEY, JSON.stringify(S)); } catch { /* quota */ } }
function save() { S.updatedAt = Date.now(); persistLocal(); queuePush(); }

function merge(a, b) {
  const o = blank(); o.updatedAt = Math.max(a.updatedAt || 0, b.updatedAt || 0);
  const keys = (x, y) => Object.keys({ ...(x || {}), ...(y || {}) });
  keys(a.lessons, b.lessons).forEach(k => { const x = a.lessons?.[k], y = b.lessons?.[k]; o.lessons[k] = !x ? y : !y ? x : (x.at <= y.at ? x : y); });
  keys(a.quiz, b.quiz).forEach(k => { o.quiz[k] = Math.max(a.quiz?.[k] || 0, b.quiz?.[k] || 0); });
  keys(a.cards, b.cards).forEach(k => { const x = a.cards?.[k], y = b.cards?.[k]; o.cards[k] = !x ? y : !y ? x : ((x.last || 0) >= (y.last || 0) ? x : y); });
  keys(a.tr, b.tr).forEach(k => { const x = a.tr?.[k], y = b.tr?.[k]; o.tr[k] = !x ? y : !y ? x : ((x.t || 0) >= (y.t || 0) ? x : y); });
  keys(a.days, b.days).forEach(k => {
    const x = a.days?.[k], y = b.days?.[k];
    if (!x || !y) { o.days[k] = x || y; return; }
    const base = (x.xp || 0) >= (y.xp || 0) ? x : y;
    o.days[k] = { ...base, xp: Math.max(x.xp || 0, y.xp || 0), done: !!(x.done || y.done) };
  });
  return o;
}

/* =====================================================================
   4. Jeu : XP, série, niveau
   ===================================================================== */
const GOAL = 40, XP_PER_LEVEL = 200;
const getDay = (k = today()) => S.days[k] || (S.days[k] = { xp: 0, done: false, p: {}, ch: null });
function addXP(n) { getDay().xp += n; if (SES) SES.xp += n; }
const totalXP = () => Object.values(S.days).reduce((s, d) => s + (d.xp || 0), 0);
function streak() {
  let n = 0, d = new Date();
  if (!S.days[dateKey(d)]?.done) d = addDays(-1, d);
  while (S.days[dateKey(d)]?.done) { n++; d = addDays(-1, d); }
  return n;
}

/* =====================================================================
   5. Répétition espacée (boîtes de Leitner)
   ===================================================================== */
const INTERVALS = [0, 1, 3, 7, 16, 35, 80];
function gradeCard(id, g) {                  // g : 0 à revoir · 1 bien · 2 facile
  const c = S.cards[id] || (S.cards[id] = { box: 0, seen: 0 });
  c.seen++; c.last = Date.now();
  c.box = g === 0 ? 1 : Math.min(c.box + (g === 2 ? 2 : 1), 6);
  c.due = dateKey(addDays(INTERVALS[c.box]));
}
const isDue = id => { const c = S.cards[id]; return !!c && c.due <= today(); };
const dueIds = () => VIDS.filter(isDue).sort((a, b) => S.cards[a].due.localeCompare(S.cards[b].due));
const newIds = r => shuffle(VIDS.filter(id => !S.cards[id]), r);
const cardStep = id => ({ type: 'card', id, rev: !!(S.cards[id] && S.cards[id].box >= 3) });

/* =====================================================================
   6. Défi du jour
   ===================================================================== */
const readIds = () => ORDER.filter(id => S.lessons[id]);
function pool() { const r = readIds(); return r.length ? r : [ORDER[0]]; }
function challenge() {
  const d = getDay(); if (d.ch) return d.ch;
  const r = rng('ch' + today());
  const due = dueIds().slice(0, 5);
  d.ch = {
    lesson: ORDER.find(id => !S.lessons[id]) || null,
    cards: [...due, ...newIds(r)].slice(0, 5),
    quiz: null, tr: null,
    free: VIDS[Math.floor(r() * VIDS.length)]
  };
  save();
  return d.ch;
}
function ensureQuiz() {
  const ch = challenge(); if (ch.quiz) return ch.quiz;
  const r = rng('q' + today() + Object.keys(S.lessons).length);
  // les cours les moins bien réussis d'abord ; une question par cours, puis on complète
  const ls = pool().map(l => [l, (S.quiz[l] || 0) + r() * 30]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
  const out = [], seen = new Set();
  for (let round = 0; round < 4 && out.length < 3; round++) {
    for (const l of ls) {
      if (out.length >= 3) break;
      const free = LES[l].quiz.map((_, i) => i).filter(i => !seen.has(l + ':' + i));
      if (!free.length) continue;
      const i = free[Math.floor(r() * free.length)]; seen.add(l + ':' + i); out.push({ type: 'quiz', l, i });
    }
  }
  ch.quiz = out; save(); return out;
}
function trCandidates(ls, r, n) {
  const cand = [];
  ls.forEach(l => LES[l].tr.forEach((_, i) => { const t = S.tr[l + ':' + i]; cand.push({ l, i, w: (t ? (t.r === 'ok' ? 2 : 1) : 0) + r() * .9 }); }));
  cand.sort((a, b) => a.w - b.w);
  const out = [], used = new Set();
  for (const c of cand) { if (out.length >= n) break; if (used.has(c.l)) continue; used.add(c.l); out.push({ type: 'tr', l: c.l, i: c.i }); }   // 1re passe : cours distincts
  for (const c of cand) { if (out.length >= n) break; if (!out.some(o => o.l === c.l && o.i === c.i)) out.push({ type: 'tr', l: c.l, i: c.i }); }   // 2e passe : on complète
  return out;
}
function ensureTr() {
  const ch = challenge(); if (ch.tr) return ch.tr;
  ch.tr = trCandidates(pool(), rng('t' + today() + Object.keys(S.lessons).length), 2); save(); return ch.tr;
}
function tasks() {
  const d = getDay(), ch = challenge(), p = d.p || (d.p = {});
  const T = [];
  if (ch.lesson) T.push({ k: 'lesson', ic: '📖', t: 'Leçon du jour', sub: LES[ch.lesson].title, done: !!S.lessons[ch.lesson], req: true });
  T.push({ k: 'cards', ic: '🃏', t: 'Cartes de vocabulaire', sub: `${Math.min(p.cards || 0, ch.cards.length)}/${ch.cards.length} cartes`, done: (p.cards || 0) >= ch.cards.length, req: true });
  T.push({ k: 'quiz', ic: '❓', t: 'Quiz éclair', sub: `${Math.min(p.quiz || 0, 3)}/3 questions sur tes cours`, done: (p.quiz || 0) >= 3, req: true });
  T.push({ k: 'tr', ic: '✍️', t: 'Traductions', sub: `${Math.min(p.tr || 0, 2)}/2 phrases à traduire`, done: (p.tr || 0) >= 2, req: true });
  T.push({ k: 'free', ic: '💬', t: 'Défi libre (bonus)', sub: 'Écris 2 phrases avec un mot du jour', done: !!p.free, req: false });
  return T;
}
function checkDone() {
  const d = getDay(); if (d.done) return;
  if (tasks().filter(t => t.req).every(t => t.done)) { d.done = true; addXP(20); if (SES) SES.justDone = true; }
}

/* =====================================================================
   7. IA (Gemini) — la clé reste dans le navigateur de l'appareil
   ===================================================================== */
const LK = { key: 'wordwise.gkey', model: 'wordwise.gmodel', profile: 'wordwise.profile', chat: 'wordwise.chat', mode: 'wordwise.tmode', seed: 'wordwise.seed' };
const lget = (k, d = '') => { try { return localStorage.getItem(k) ?? d; } catch { return d; } };
const lset = (k, v) => { try { localStorage.setItem(k, v); } catch { /* ignore */ } };
const hasKey = () => !!lget(LK.key);
const learner = () => lget(LK.profile, "Francophone de niveau B1 en anglais, étudiant en classe préparatoire économique et commerciale (prépa ECT), qui veut aussi progresser pour la vie de tous les jours.");

async function ai(messages, system, max = 1200) {
  const key = lget(LK.key); if (!key) throw new Error('NO_KEY');
  const model = lget(LK.model) || window.WORDWISE_DEFAULT_MODEL || 'gemini-3.5-flash-lite';
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: messages.map(m => ({ role: m.role === 'user' ? 'user' : 'model', parts: [{ text: m.text }] })),
      generationConfig: { temperature: .5, maxOutputTokens: max }
    })
  });
  let data = {}; try { data = await r.json(); } catch { /* ignore */ }
  if (!r.ok) {
    const msg = data?.error?.message || ('HTTP ' + r.status);
    if (r.status === 429) throw new Error("Quota gratuit atteint pour le moment (réessaie dans une minute, ou demain). " + msg);
    if (r.status === 400 && /API key/i.test(msg)) throw new Error('Clé API invalide. Vérifie-la dans Profil.');
    if (r.status === 404) throw new Error('Modèle introuvable : change le nom du modèle dans Profil. ' + msg);
    throw new Error(msg);
  }
  const txt = (data.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('').trim();
  if (!txt) throw new Error("Réponse vide de l'IA (réessaie).");
  return txt;
}
const SYS = {
  ask: () => `Tu es un professeur d'anglais bienveillant, précis et concret. Profil de l'élève : ${learner()} Réponds en français, de façon courte (environ 150 mots maximum sauf demande contraire), avec des exemples en anglais traduits. Utilise un Markdown léger (gras, listes courtes). Si la question est ambiguë, pose une question de clarification.`,
  fix: () => `Tu es un correcteur d'anglais. Profil de l'élève : ${learner()} Réponds en français avec : **Version corrigée** (en anglais), puis **Erreurs** (liste courte : erreur → correction → règle en une ligne), puis une version plus naturelle seulement si utile. Reste concis ; si le texte est déjà correct, dis-le simplement.`,
  talk: () => `Tu es un partenaire de conversation en anglais pour un apprenant de niveau B1. Réponds en anglais simple et naturel (2 à 4 phrases) et termine par une question pour relancer. Si le dernier message de l'élève contient une erreur, ajoute à la fin une ligne « ✏️ Correction : » en français avec la phrase corrigée et la règle en une ligne ; sinon n'ajoute rien.`,
  tr: () => `Tu corriges une traduction français → anglais. Profil : ${learner()} Réponds en français, très court : 1re ligne = verdict (✅ correct, 🟡 presque, ❌ faux). Puis « Correction : » suivie de la phrase anglaise corrigée. Puis 1 à 3 puces expliquant les erreurs avec la règle en une ligne. Si la traduction est correcte même formulée autrement, dis-le.`
};

/* =====================================================================
   8. Synchronisation Firebase (optionnelle)
   ===================================================================== */
const FB = { cfg: window.WORDWISE_FIREBASE || null, ready: false, user: null, status: '', m: null, t: null };
async function fbInit() {
  if (!FB.cfg || FB.ready) return;
  try {
    const V = '10.14.1', base = `https://www.gstatic.com/firebasejs/${V}/`;
    const [A, Au, F] = await Promise.all([import(base + 'firebase-app.js'), import(base + 'firebase-auth.js'), import(base + 'firebase-firestore.js')]);
    const app = A.initializeApp(FB.cfg);
    FB.m = { Au, F, auth: Au.getAuth(app), db: F.getFirestore(app) };
    FB.ready = true;
    Au.onAuthStateChanged(FB.m.auth, async u => { FB.user = u; if (u) await pullMerge(); if (route().r === 'profile') render(); });
  } catch (e) { FB.status = 'Erreur Firebase : ' + (e.code || e.message); }
}
const fbRef = () => FB.m.F.doc(FB.m.db, 'users', FB.user.uid, 'wordwise', 'state');
function queuePush() { if (!FB.user || !FB.ready) return; clearTimeout(FB.t); FB.t = setTimeout(pushNow, 1500); }
async function pushNow() {
  if (!FB.user) return;
  try { FB.status = 'Synchronisation…'; await FB.m.F.setDoc(fbRef(), { state: JSON.stringify(S), updatedAt: Date.now() }); FB.status = 'Synchronisé ✓ ' + new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }); }
  catch (e) { FB.status = 'Hors ligne ou erreur (' + (e.code || e.message) + ')'; }
}
async function pullMerge() {
  try {
    const snap = await FB.m.F.getDoc(fbRef());
    if (snap.exists()) { S = Object.assign(blank(), merge(S, JSON.parse(snap.data().state))); persistLocal(); }
    await pushNow();
  } catch (e) { FB.status = 'Erreur de lecture (' + (e.code || e.message) + ')'; }
}
const FBERR = {
  'auth/invalid-credential': 'Email ou mot de passe incorrect.', 'auth/wrong-password': 'Mot de passe incorrect.', 'auth/user-not-found': 'Aucun compte avec cet email.',
  'auth/email-already-in-use': 'Cet email a déjà un compte : utilise « Se connecter ».', 'auth/weak-password': 'Mot de passe trop court (6 caractères minimum).',
  'auth/invalid-email': 'Adresse email invalide.', 'auth/network-request-failed': 'Pas de connexion internet.', 'auth/too-many-requests': 'Trop d\'essais, réessaie plus tard.'
};

/* =====================================================================
   9. Routage et vues
   ===================================================================== */
const V = () => document.getElementById('view');
function view(html, keep) { V().innerHTML = html; if (!keep) window.scrollTo(0, 0); }
function route() { const h = (location.hash || '#/today').replace(/^#\/?/, '').split('/'); return { r: h[0] || 'today', id: h.slice(1).join('/') }; }
function render() {
  const { r, id } = route();
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.dataset.r === r || (r === 'lesson' && a.dataset.r === 'lessons') || (r === 'free' && a.dataset.r === 'today')));
  const fn = { today: vToday, lessons: vLessons, lesson: () => vLesson(id), review: vReview, tutor: vTutor, profile: vProfile, free: vFree }[r] || vToday;
  fn();
  updateChrome();
  const rp = $('#rp'); if (rp) rp.style.width = '0';
}
const go = h => { SES = null; if (location.hash === h) render(); else location.hash = h; };

/* ---------- Barre du haut, pastille de révision, thème ---------- */
function updateChrome() {
  const d = getDay(), st = streak(), due = dueIds().length, xp = totalXP(), lv = Math.floor(xp / XP_PER_LEVEL) + 1;
  const tb = $('#tb'); if (tb) tb.innerHTML = `<span class="chipstat ${st ? 'hot' : ''}" title="Série">${st ? '🔥' : '🌱'} ${st}</span><span class="chipstat" title="XP du jour">⭐ ${d.xp}/${GOAL}</span>`;
  const nf = $('#navfoot'); if (nf) nf.innerHTML = `${st ? '🔥' : '🌱'} <b>${st}</b> jour${st > 1 ? 's' : ''} de série<br>⭐ <b>${d.xp}</b>/${GOAL} XP aujourd'hui<br>Niveau <b>${lv}</b>`;
  try { checkBadges(); } catch { /* ignore */ }
  const b = $('#dueBadge'); if (b) { b.hidden = !due; b.textContent = due > 99 ? '99+' : due; }
}
const LKTHEME = 'wordwise.theme';
function applyTheme(t) {
  const r = document.documentElement;
  if (t === 'light' || t === 'dark') r.setAttribute('data-theme', t); else r.removeAttribute('data-theme');
  lset(LKTHEME, t || 'auto');
}
const LKACC = 'wordwise.accent', LKFS = 'wordwise.fs';
const ACCENTS = [['indigo', '#3550E8', 'Indigo'], ['violet', '#7C4DDB', 'Violet'], ['rose', '#E0386B', 'Rose'], ['amber', '#D97706', 'Ambre'], ['emerald', '#0E9F6E', 'Émeraude'], ['teal', '#0E8FA6', 'Turquoise']];
function applyAccent(k) { const r = document.documentElement; if (!k || k === 'indigo') r.removeAttribute('data-accent'); else r.setAttribute('data-accent', k); lset(LKACC, k || 'indigo'); }
function applyFs(k) { const r = document.documentElement; if (!k || k === 'm') r.removeAttribute('data-fs'); else r.setAttribute('data-fs', k); lset(LKFS, k || 'm'); }

/* ---------- Badges (calculés à partir de la progression) ---------- */
const nCards = () => Object.keys(S.cards || {}).length;
const nTrOk = () => Object.values(S.tr || {}).filter(x => x.r === 'ok').length;
const BADGES = [
  ['🌱', 'Premier pas', 'Lire un cours', () => readIds().length >= 1],
  ['📚', 'Studieux', '10 cours lus', () => readIds().length >= 10],
  ['🎓', 'Érudit', '30 cours lus', () => readIds().length >= 30],
  ['🏆', 'Diplômé', 'Tous les cours lus', () => readIds().length >= ORDER.length],
  ['🔥', 'Régulier', '3 jours de série', () => streak() >= 3],
  ['⚡', 'Semaine parfaite', '7 jours de série', () => streak() >= 7],
  ['🌋', 'Inarrêtable', '30 jours de série', () => streak() >= 30],
  ['🃏', 'Collectionneur', '25 cartes apprises', () => nCards() >= 25],
  ['🧠', 'Mémoire d\'éléphant', '100 cartes apprises', () => nCards() >= 100],
  ['✍️', 'Traducteur', '10 traductions réussies', () => nTrOk() >= 10],
  ['📝', 'Plume', '50 traductions réussies', () => nTrOk() >= 50],
  ['⭐', 'Niveau 5', 'Atteindre le niveau 5', () => totalXP() >= 4 * XP_PER_LEVEL],
  ['💎', 'Niveau 10', 'Atteindre le niveau 10', () => totalXP() >= 9 * XP_PER_LEVEL]
];
function checkBadges() {
  const have = BADGES.filter(b => b[3]()).map(b => b[1]), raw = lget('wordwise.badges');
  if (!raw) { lset('wordwise.badges', JSON.stringify(have)); return; }
  let old = []; try { old = JSON.parse(raw); } catch { /* ignore */ }
  const nu = BADGES.filter(b => have.includes(b[1]) && !old.includes(b[1]));
  if (nu.length) { lset('wordwise.badges', JSON.stringify(have)); setTimeout(() => toast(`🏅 Badge débloqué : ${nu[0][0]} ${nu[0][1]}`), 700); }
}
function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('div'); c.className = 'confetti'; const em = ['🎉', '✨', '🔥', '⭐', '💙'];
  for (let i = 0; i < 22; i++) { const s = document.createElement('span'); s.textContent = em[i % em.length]; s.style.left = Math.random() * 100 + '%'; s.style.animationDelay = Math.random() * .6 + 's'; s.style.fontSize = (1 + Math.random()) + 'rem'; c.appendChild(s); }
  document.body.appendChild(c); setTimeout(() => c.remove(), 3200);
}

/* ---------- Aujourd'hui ---------- */
function ringSvg(p) {
  const c = 2 * Math.PI * 34;
  return `<svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true"><circle class="trk" cx="42" cy="42" r="34" fill="none" stroke-width="8"/>${p > 0 ? `<circle class="val" cx="42" cy="42" r="34" fill="none" stroke-width="8" stroke-dasharray="${(c * Math.min(1, p)).toFixed(1)} ${c.toFixed(1)}"/>` : ''}</svg>`;
}
function weekHtml() {
  const L = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
  return '<div class="week" aria-label="7 derniers jours">' + [...Array(7)].map((_, i) => {
    const dt = addDays(i - 6), dd = S.days[dateKey(dt)], done = !!dd?.done, part = !done && (dd?.xp || 0) > 0;
    return `<div class="wd ${done ? 'done' : part ? 'part' : ''} ${i === 6 ? 'now' : ''}"><i>${done ? '✓' : ''}</i><span>${L[dt.getDay()]}</span></div>`;
  }).join('') + '</div>';
}
const wotdId = () => { const k = today(); let h = 0; for (const c of k) h = (h * 31 + c.charCodeAt(0)) >>> 0; return VIDS[h % VIDS.length]; };
function xpChartHtml() {
  const L = ['D', 'L', 'M', 'M', 'J', 'V', 'S'], pts = [...Array(7)].map((_, i) => { const dt = addDays(i - 6); return { l: L[dt.getDay()], xp: S.days[dateKey(dt)]?.xp || 0, now: i === 6 }; });
  const mx = Math.max(GOAL, ...pts.map(p => p.xp));
  return `<div class="xpchart" role="img" aria-label="XP sur 7 jours">${pts.map(p => `<div class="col ${p.xp >= GOAL ? 'goal' : ''} ${p.now ? 'now' : ''}"><span>${p.xp || ''}</span><i style="height:${Math.max(4, p.xp / mx * 100)}%"></i><span>${p.l}</span></div>`).join('')}</div>`;
}
function vToday() {
  const d = getDay(), T = tasks(), req = T.filter(t => t.req), n = req.filter(t => t.done).length;
  const st = streak(), h = new Date().getHours(), due = dueIds().length, ch = challenge();
  const hello = h < 5 ? 'Bonne nuit' : h < 12 ? 'Bonjour' : h < 18 ? 'Bon après-midi' : 'Bonsoir';
  const msg = d.done ? 'Défi du jour validé. Série protégée !' : `${n}/${req.length} étapes faites. Environ 10 minutes pour valider ta journée.`;
  const nextId = CURRICULUM.find(id => !S.lessons[id]), nu = nextId ? UNIT_OF[nextId] : null, totalDone = readIds().length;
  const xp = totalXP(), lv = Math.floor(xp / XP_PER_LEVEL) + 1, into = xp % XP_PER_LEVEL, wv = VOC[wotdId()];
  view(`<div class="home"><div class="col-main">
  <div class="hero"><div><h1>${hello} 👋</h1><p>${esc(msg)}</p></div><div class="ring">${ringSvg(n / req.length)}<b>${d.done ? '🔥' : n + '/' + req.length}<small>${d.done ? 'validé' : 'étapes'}</small></b></div></div>
  <div class="stats">
    <div class="stat"><b>${st}</b><span>jour${st > 1 ? 's' : ''} de série</span></div>
    <div class="stat"><b>${d.xp}</b><span>XP aujourd'hui</span></div>
    <div class="stat"><b>${totalDone}</b><span>cours lus</span></div>
  </div>
  ${due ? `<div class="dueline"><span style="font-size:1.5rem">🃏</span><div class="grow"><b>${due} carte${due > 1 ? 's' : ''}</b> à revoir aujourd'hui</div><button class="btn sm primary" data-a="rv" data-k="due">Réviser</button></div>` : ''}
  <div class="sec"><h2>Défi du jour</h2><span class="small muted">≈ 10 min</span></div>
  ${T.map(t => `
    <div class="task ${t.done ? 'done' : ''}">
      <div class="tk">${t.done ? '✓' : ''}</div><div class="ti">${t.ic}</div>
      <div class="grow"><h3>${esc(t.t)}${t.req ? '' : ' <span class="pill mid">bonus</span>'}</h3><p>${esc(t.sub)}</p></div>
      <button class="btn ${t.done ? 'ghost' : 'primary'} sm" data-a="task" data-k="${t.k}">${t.done ? 'Refaire' : (t.sub.startsWith('0/') || t.k === 'lesson' || t.k === 'free') ? 'Commencer' : 'Reprendre'}</button>
    </div>`).join('')}
  ${d.done ? `<div class="card done-box"><div class="big">🎉</div><h2>Journée validée !</h2><p class="muted">Tu peux continuer : plus tu pratiques, plus tu progresses.</p>
     <div class="row" style="justify-content:center"><button class="btn" data-a="goto" data-h="#/review">Réviser plus</button><button class="btn" data-a="goto" data-h="#/tutor">Parler à l'IA</button></div></div>` : ''}
  </div><div class="col-side">
  ${nu ? `<div class="sec"><h2>Continuer</h2><a class="small" href="#/lessons">Tous les cours →</a></div>
  <a class="card cont" style="--h:${nu.hue}" href="#/lesson/${nextId}"><div class="ci">${LES[nextId].icon}</div><div class="grow"><h3>${esc(LES[nextId].title)}</h3><p class="small muted" style="margin:0">${nu.icon} ${esc(nu.title)} · ${LES[nextId].time}</p></div><span class="muted">›</span></a>` : ''}
  <div class="sec"><h2>Mot du jour</h2></div>
  <div class="card wotd"><div class="grow"><div class="tg">${esc(VCAT[wv.cat] || '')}</div><p class="w">${esc(wv.en)}</p><p class="fr">${esc(wv.fr)}</p><div class="exs">“${esc(wv.ex)}”</div></div><button class="btn sm" data-a="say" data-t="${esc(wv.en + '. ' + wv.ex)}" aria-label="Écouter">🔊</button></div>
  <div class="card lvl"><div class="badge-lv">${lv}</div><div class="grow"><div class="row sp"><b>Niveau ${lv}</b><span class="small muted">${into}/${XP_PER_LEVEL} XP</span></div><div class="bar" style="margin-top:6px"><i style="width:${into / XP_PER_LEVEL * 100}%"></i></div></div></div>
  <div class="card"><div class="row sp"><b>Cette semaine</b><span class="small muted">objectif ${GOAL} XP / jour</span></div>${xpChartHtml()}</div>
  <div class="card"><div class="row sp"><b>${totalDone}/${CURRICULUM.length} cours terminés</b><span class="small muted">${Math.round(totalDone / CURRICULUM.length * 100)} %</span></div>
    <div class="bar" style="margin:10px 0 0"><i style="width:${totalDone / CURRICULUM.length * 100}%"></i></div></div>
  </div></div>`);
}

/* ---------- Liste des cours (parcours) ---------- */
const fold = x => String(x).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const SEARCHTXT = {};
const searchText = id => SEARCHTXT[id] || (SEARCHTXT[id] = fold(LES[id].title + ' ' + LES[id].intro + ' ' + LES[id].body.replace(/<[^>]+>/g, ' ')));
let LFILTER = 'all', LQ = '';
function uring(done, tot, hue, ic) {
  const c = 2 * Math.PI * 21, p = tot ? done / tot : 0;
  return `<div class="uring" aria-hidden="true"><svg width="46" height="46" viewBox="0 0 46 46"><circle cx="23" cy="23" r="21" fill="none" stroke="var(--line)" stroke-width="3"/>${p > 0 ? `<circle cx="23" cy="23" r="21" fill="none" stroke="hsl(${hue} 70% 52%)" stroke-width="3" stroke-linecap="round" stroke-dasharray="${(c * p).toFixed(1)} ${c.toFixed(1)}"/>` : ''}</svg><b>${ic}</b></div>`;
}
function lessonCard(id, u, isNext) {
  const l = LES[id], done = !!S.lessons[id], q = S.quiz[id];
  return `<a class="lcard ${done ? 'done' : ''} ${isNext ? 'next' : ''}" style="--h:${u.hue}" href="#/lesson/${id}"><div class="li">${l.icon}</div><div class="grow"><h3>${esc(l.title)}</h3><p>${esc(l.intro)}</p></div>
    <div class="st">${done ? `<span class="ok">✓ lu</span>${q != null ? `<br><span class="muted">${q} %</span>` : ''}` : isNext ? '<span class="pill">À suivre</span>' : `<span class="muted">${l.time}</span>`}</div></a>`;
}
function lessonsHtml() {
  const q = fold(LQ.trim()), nextId = CURRICULUM.find(id => !S.lessons[id]), filtering = !!q || LFILTER !== 'all';
  const groups = { daily: '', prepa: '' };
  UNITS.forEach(u => {
    const ids = u.lessons.filter(id => {
      const l = LES[id];
      if (LFILTER === 'todo' && S.lessons[id]) return false;
      if ((LFILTER === 'daily' || LFILTER === 'prepa') && l.cat !== LFILTER) return false;
      if (q && !searchText(id).includes(q)) return false;
      return true;
    });
    if (!ids.length) return;
    const done = u.lessons.filter(id => S.lessons[id]).length, open = filtering || u.lessons.includes(nextId);
    groups[u.track] += `<details class="unit" style="--h:${u.hue}" ${open ? 'open' : ''}>
      <summary>${uring(done, u.lessons.length, u.hue, u.icon)}<div class="grow"><h2>${esc(u.title)}</h2><p class="ud">${esc(u.desc)}</p><div class="bar"><i style="width:${done / u.lessons.length * 100}%"></i></div></div><span class="cnt">${done}/${u.lessons.length}</span><span class="chev">›</span></summary>
      <div class="ulist">${ids.map(id => lessonCard(id, u, id === nextId)).join('')}</div></details>`;
  });
  const out = (groups.daily ? `<div class="sec"><h2>Anglais courant</h2></div>${groups.daily}` : '') + (groups.prepa ? `<div class="sec"><h2>Prépa ECT</h2></div>${groups.prepa}` : '');
  return out || '<p class="muted" style="text-align:center;padding:30px 0">Aucun cours ne correspond. 🎉</p>';
}
function vLessons() {
  const n = readIds().length;
  view(`
  <h1>Cours</h1>
  <div class="row sp"><span class="muted">${n} sur ${CURRICULUM.length} terminés</span><span class="small muted">${Math.round(n / CURRICULUM.length * 100)} %</span></div>
  <div class="bar" style="margin:8px 0 12px"><i style="width:${n / CURRICULUM.length * 100}%"></i></div>
  <div class="search"><input id="lq" type="search" placeholder="Rechercher un cours (ex : since, passif, marketing…)" value="${esc(LQ)}" autocomplete="off"></div>
  <div class="chips scroll">${[['all', 'Tous'], ['todo', 'À faire'], ['daily', 'Quotidien'], ['prepa', 'Prépa']].map(([k, l]) => `<button class="chip ${LFILTER === k ? 'on' : ''}" data-a="lf" data-k="${k}">${l}</button>`).join('')}</div>
  <div id="llist">${lessonsHtml()}</div>`);
}

/* ---------- Un cours ---------- */
function markRead(id) { if (!S.lessons[id]) { S.lessons[id] = { at: Date.now() }; addXP(10); } }
function vLesson(id) {
  const l = LES[id]; if (!l) return go('#/lessons');
  const u = UNIT_OF[id], idx = CURRICULUM.indexOf(id), prev = CURRICULUM[idx - 1], next = CURRICULUM[idx + 1];
  const done = !!S.lessons[id], pos = u.lessons.indexOf(id) + 1;
  view(`
  <button class="back" data-a="goto" data-h="#/lessons">← Tous les cours</button>
  <div class="row"><span class="pill">${u.icon} ${esc(u.title)}</span><span class="pill">Cours ${pos}/${u.lessons.length}</span><span class="pill mid">${l.time}</span>${done ? '<span class="pill ok">✓ lu</span>' : ''}</div>
  <div class="lhead"><div class="li">${l.icon}</div><div><h1>${esc(l.title)}</h1><p class="muted" style="margin:2px 0 0">${esc(l.intro)}</p></div></div>
  <div class="lesson">${l.body}</div>
  <div class="card" style="margin-top:24px">
    <h2>À toi de jouer</h2>
    <p class="muted small">Le quiz valide le cours (+10 XP la première fois) et ajoute ses phrases à tes révisions.</p>
    <button class="btn primary block" data-a="lquiz" data-id="${id}">Faire le quiz (${l.quiz.length} questions)</button>
    <div class="row" style="margin-top:10px">
      <button class="btn grow" data-a="ltr" data-id="${id}">✍️ Traduire ${l.tr.length} phrases</button>
      <button class="btn grow" data-a="lask" data-id="${id}">💬 Demander à l'IA</button>
    </div>
    ${done ? '' : `<button class="btn ghost block" style="margin-top:10px" data-a="lread" data-id="${id}">Marquer comme lu sans quiz</button>`}
  </div>
  <div class="pager">
    ${prev ? `<a class="btn" href="#/lesson/${prev}"><small>← Précédent</small>${esc(LES[prev].title)}</a>` : '<span style="flex:1"></span>'}
    ${next ? `<a class="btn nx" href="#/lesson/${next}"><small>Suivant →</small>${esc(LES[next].title)}</a>` : '<span style="flex:1"></span>'}
  </div>`);
}

/* ---------- Réviser ---------- */
let GCAT = 'all';
const gchipsHtml = () => ['all', ...Object.keys(VCAT)].map(k => `<button class="chip ${GCAT === k ? 'on' : ''}" data-a="gcat" data-k="${k}">${k === 'all' ? 'Tous' : VCAT[k]}</button>`).join('');
function vReview() {
  const due = dueIds().length, seen = Object.keys(S.cards).length, mastered = VIDS.filter(id => (S.cards[id]?.box || 0) >= 4).length;
  const boxes = [1, 2, 3, 4, 5, 6].map(b => VIDS.filter(id => S.cards[id]?.box === b).length);
  const maxB = Math.max(1, ...boxes);
  view(`
  <h1>Réviser</h1>
  <div class="stats">
    <div class="stat"><b>${due}</b><span>à revoir aujourd'hui</span></div>
    <div class="stat"><b>${seen}/${VIDS.length}</b><span>mots découverts</span></div>
    <div class="stat"><b>${mastered}</b><span>mots maîtrisés</span></div>
  </div>
  <div class="card">
    <h3 style="margin-top:0">Choisis ta séance</h3>
    <div class="row" style="flex-direction:column;align-items:stretch">
      <button class="btn primary" data-a="rv" data-k="due" ${due ? '' : 'disabled'}>🃏 Cartes à revoir (${Math.min(due, 20)}${due > 20 ? '+' : ''})</button>
      <button class="btn" data-a="rv" data-k="new">✨ Apprendre 5 nouveaux mots</button>
      <button class="btn" data-a="rv" data-k="tr">✍️ 5 traductions (cours déjà vus)</button>
      <button class="btn" data-a="rv" data-k="quiz">❓ Quiz express (6 questions)</button>
    </div>
    ${readIds().length === 0 ? '<p class="hint">Astuce : lis d\'abord un cours pour débloquer les traductions et le quiz.</p>' : ''}
  </div>
  <div class="card"><h3 style="margin-top:0">Ta mémoire</h3>
    ${boxes.map((n, i) => `<div class="row" style="margin:6px 0;flex-wrap:nowrap"><span class="small muted" style="width:70px">Niveau ${i + 1}</span><div class="bar ok grow"><i style="width:${n / maxB * 100}%"></i></div><b class="small" style="width:30px;text-align:right">${n}</b></div>`).join('')}
    <p class="hint">Plus un mot monte de niveau, plus son retour est espacé (1, 3, 7, 16, 35 jours…).</p></div>
  <details class="card"><summary>📚 Glossaire (${VIDS.length} mots)</summary>
    <div class="chips scroll" id="gchips" style="margin-top:10px">${gchipsHtml()}</div>
    <input id="vq" type="search" placeholder="Rechercher un mot…" style="margin:2px 0 8px" autocomplete="off">
    <button class="btn sm block" data-a="rv" data-k="cat" style="margin-bottom:6px">🃏 Réviser cette catégorie (10 cartes)</button>
    <div id="vlist">${vocabList('')}</div></details>`);
}
function vocabList(q) {
  q = fold(q.trim());
  const rows = VIDS.filter(id => (GCAT === 'all' || VOC[id].cat === GCAT) && (!q || fold(id).includes(q) || fold(VOC[id].fr).includes(q))).slice(0, 150);
  return rows.map(id => `<div class="row sp" style="padding:7px 0;border-bottom:1px solid var(--line);flex-wrap:nowrap"><div class="grow"><b>${esc(VOC[id].en)}</b> <span class="muted">— ${esc(VOC[id].fr)}</span><div class="small muted"><i>${esc(VOC[id].ex)}</i></div></div><button class="x" data-a="say" data-t="${esc(VOC[id].en)}" aria-label="Écouter">🔊</button></div>`).join('') || '<p class="muted">Aucun résultat.</p>';
}

/* ---------- Défi libre ---------- */
function vFree() {
  const ch = challenge(), v = VOC[ch.free], p = getDay().p;
  view(`
  <button class="back" data-a="goto" data-h="#/today">← Aujourd'hui</button>
  <h1>💬 Défi libre</h1>
  <div class="card"><div class="pill warm">Mot du jour</div><p class="qtext" style="margin-bottom:6px">${esc(v.en)}</p><p class="muted" style="margin:0">${esc(v.fr)}</p>
    <p class="ref small" style="margin-top:10px">“${esc(v.ex)}”</p></div>
  <p>Écris <b>2 phrases</b> en anglais avec ce mot : une sur ta vie quotidienne, une sur un sujet de prépa (économie, entreprise…).</p>
  <textarea id="freein" placeholder="Write your sentences here…" spellcheck="false"></textarea>
  <div class="row" style="margin-top:10px"><button class="btn primary grow" data-a="freeai">${hasKey() ? '💡 Corriger avec l\'IA' : '💡 Correction IA (clé requise)'}</button>
  <button class="btn grow" data-a="freedone">${p.free ? 'Terminé ✓' : 'J\'ai terminé (+10 XP)'}</button></div>
  <div id="freeout"></div>`);
}

/* ---------- Tuteur IA ---------- */
let CHAT = (() => { try { return JSON.parse(lget(LK.chat, '[]')); } catch { return []; } })();
let TBUSY = false;
const saveChat = () => lset(LK.chat, JSON.stringify(CHAT.slice(-30)));
function vTutor() {
  const mode = lget(LK.mode, 'ask'), seed = (() => { const s = lget(LK.seed); if (s) lset(LK.seed, ''); return s; })();
  const ph = { ask: 'Pose ta question (ex : différence entre « much » et « many »)', fix: 'Colle ici ton texte anglais à corriger…', talk: 'Write in English, I will answer and correct you…' }[mode];
  const sug = { ask: ['Explique-moi « since » et « for » avec un truc simple', 'Quelle différence entre « economic » et « economical » ?', 'Donne-moi 5 phrases à traduire sur la finance'], fix: [], talk: ['Let\'s talk about my day.', 'Can we discuss the economy?'] }[mode];
  view(`
  <h1>Tuteur IA</h1>
  <div class="chips">${[['ask', '❓ Question'], ['fix', '✏️ Corrige-moi'], ['talk', '🗣️ Conversation']].map(([k, l]) => `<button class="chip ${mode === k ? 'on' : ''}" data-a="tmode" data-k="${k}">${l}</button>`).join('')}
    <button class="chip" data-a="tclear">🗑️ Nouvelle conversation</button></div>
  ${hasKey() ? '' : `<div class="card"><b>Active le tuteur en 2 minutes (gratuit)</b><p class="small">1. Crée une clé sur <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Google AI Studio</a>.<br>2. Colle-la dans l'onglet <a href="#/profile">Profil</a>. Elle reste uniquement sur cet appareil.</p></div>`}
  <div class="chat" id="chat">${chatHtml()}</div>
  ${!CHAT.length && sug.length ? `<div class="chips">${sug.map(s => `<button class="chip" data-a="tsug" data-t="${esc(s)}">${esc(s)}</button>`).join('')}</div>` : ''}
  <div class="composer"><div class="row"><textarea id="tin" rows="1" placeholder="${esc(ph)}">${esc(seed)}</textarea><button class="btn primary" data-a="tsend" aria-label="Envoyer">Envoyer</button></div></div>`);
  window.scrollTo(0, document.body.scrollHeight);
}
const chatHtml = () => CHAT.map(m => `<div class="msg ${m.role === 'user' ? 'u' : 'a'}">${m.role === 'user' ? '<p>' + esc(m.text).replace(/\n/g, '<br>') + '</p>' : md(m.text)}</div>`).join('') + (TBUSY ? '<div class="msg a"><span class="spinner"></span></div>' : '');
async function tutorSend(text) {
  text = text.trim(); if (!text || TBUSY) return;
  if (!hasKey()) { toast('Ajoute ta clé dans Profil pour activer le tuteur'); return; }
  CHAT.push({ role: 'user', text }); TBUSY = true; saveChat();
  if (route().r === 'tutor') { $('#chat').innerHTML = chatHtml(); $('#tin').value = ''; window.scrollTo(0, document.body.scrollHeight); }
  try {
    const out = await ai(CHAT.slice(-12), SYS[lget(LK.mode, 'ask')]());
    CHAT.push({ role: 'model', text: out });
  } catch (e) { CHAT.push({ role: 'model', text: '⚠️ ' + (e.message === 'NO_KEY' ? 'Clé manquante.' : e.message) }); }
  TBUSY = false; saveChat();
  if (route().r === 'tutor') { $('#chat').innerHTML = chatHtml(); window.scrollTo(0, document.body.scrollHeight); }
}

/* ---------- Profil ---------- */
function vProfile() {
  const days = [...Array(56)].map((_, i) => { const k = dateKey(addDays(i - 55)); const d = S.days[k]; const c = !d ? '' : d.done ? 'l3' : d.xp >= 20 ? 'l2' : d.xp > 0 ? 'l1' : ''; return `<i class="${c} ${i === 55 ? 'now' : ''}" title="${k} · ${d?.xp || 0} XP"></i>`; }).join('');
  const xp = totalXP(), lv = Math.floor(xp / XP_PER_LEVEL) + 1, into = xp % XP_PER_LEVEL;
  const fbBlock = !FB.cfg
    ? `<p class="small muted">Mode local : tes données restent sur cet appareil. Pour les retrouver sur ton téléphone <b>et</b> ton PC, active la synchronisation (étapes dans le README, 5 minutes, gratuit).</p>`
    : FB.user
      ? `<p class="small">Connecté : <b>${esc(FB.user.email)}</b><br><span class="muted">${esc(FB.status || '')}</span></p><div class="row"><button class="btn sm" data-a="fbsync">Synchroniser maintenant</button><button class="btn sm ghost" data-a="fbout">Se déconnecter</button></div>`
      : `<label for="fbmail">Email</label><input id="fbmail" type="email" autocomplete="email"><label for="fbpass">Mot de passe</label><input id="fbpass" type="password" autocomplete="current-password">
         <div class="row" style="margin-top:12px"><button class="btn primary sm" data-a="fbin">Se connecter</button><button class="btn sm" data-a="fbup">Créer un compte</button></div><p class="hint" id="fberr">${esc(FB.status || '')}</p>`;
  view(`
  <h1>Profil</h1>
  <div class="stats"><div class="stat"><b>${streak()}</b><span>série en cours</span></div><div class="stat"><b>Niv. ${lv}</b><span>${into}/${XP_PER_LEVEL} XP</span></div><div class="stat"><b>${readIds().length}/${ORDER.length}</b><span>cours lus</span></div></div>
  <div class="card"><h3 style="margin-top:0">8 dernières semaines</h3><div class="heat">${days}</div><p class="hint">Case pleine = défi du jour validé.</p></div>
  <div class="card"><h3 style="margin-top:0">Progression par parcours</h3>
    ${UNITS.map(u => { const d = u.lessons.filter(id => S.lessons[id]).length; return `<div class="upg" style="--h:${u.hue}"><span class="nm">${u.icon} ${esc(u.title)}</span><div class="bar"><i style="width:${d / u.lessons.length * 100}%;background:hsl(${u.hue} 70% 52%)"></i></div><b class="small">${d}/${u.lessons.length}</b></div>`; }).join('')}</div>
  <div class="card"><h3 style="margin-top:0">Badges <span class="small muted">${BADGES.filter(b => b[3]()).length}/${BADGES.length}</span></h3>
    <div class="badges">${BADGES.map(b => `<div class="bdg ${b[3]() ? '' : 'off'}" title="${esc(b[2])}"><span class="e">${b[0]}</span><b>${esc(b[1])}</b>${esc(b[2])}</div>`).join('')}</div></div>
  <div class="card"><h3 style="margin-top:0">Apparence</h3>
    <label style="margin-top:0">Thème</label>
    <div class="chips" style="margin:4px 0 10px">${[['auto', '🌗 Auto'], ['light', '☀️ Clair'], ['dark', '🌙 Sombre']].map(([k, l]) => `<button class="chip ${(lget(LKTHEME, 'auto') === k) ? 'on' : ''}" data-a="theme" data-k="${k}">${l}</button>`).join('')}</div>
    <label>Couleur</label>
    <div class="swatches">${ACCENTS.map(([k, hex, nm]) => `<button class="sw ${(lget(LKACC, 'indigo') === k) ? 'on' : ''}" style="background:${hex}" data-a="accent" data-k="${k}" aria-label="${nm}" title="${nm}"></button>`).join('')}</div>
    <label>Taille du texte des cours</label>
    <div class="chips" style="margin:4px 0 0">${[['s', 'A−'], ['m', 'A'], ['l', 'A+'], ['xl', 'A++']].map(([k, l]) => `<button class="chip ${(lget(LKFS, 'm') === k) ? 'on' : ''}" data-a="fs" data-k="${k}">${l}</button>`).join('')}</div></div>

  <details class="card" open><summary>🤖 Tuteur IA (Gemini)</summary>
    <label for="gk">Clé API Gemini</label><input id="gk" type="password" autocomplete="off" placeholder="AIza…" value="${esc(lget(LK.key))}">
    <p class="hint">Gratuite sur <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a>. Stockée uniquement dans ce navigateur : à saisir une fois par appareil. Avec l'offre gratuite, Google peut utiliser tes échanges pour améliorer ses produits : n'y mets rien de confidentiel.</p>
    <label for="gm">Modèle</label><input id="gm" type="text" value="${esc(lget(LK.model) || window.WORDWISE_DEFAULT_MODEL || '')}" placeholder="gemini-3.5-flash-lite">
    <label for="gp">Ton profil (aide l'IA à s'adapter)</label><textarea id="gp" rows="3">${esc(learner())}</textarea>
    <div class="row" style="margin-top:12px"><button class="btn primary sm" data-a="saveai">Enregistrer</button><button class="btn sm" data-a="testai">Tester la connexion</button></div><p class="hint" id="aistat"></p>
  </details>

  <details class="card"><summary>☁️ Synchronisation téléphone ↔ PC</summary><div style="margin-top:8px">${fbBlock}</div></details>

  <details class="card"><summary>💾 Mes données</summary>
    <div class="row" style="margin-top:10px"><button class="btn sm" data-a="export">Exporter (JSON)</button><label class="btn sm" style="margin:0">Importer<input type="file" id="imp" accept="application/json" hidden></label><button class="btn sm bad" data-a="reset">Tout effacer</button></div>
    <p class="hint">L'import fusionne avec tes données actuelles. Pour installer l'app : sur iPhone, Partager → « Sur l'écran d'accueil » ; sur PC (Chrome/Edge), icône « Installer » dans la barre d'adresse.</p>
  </details>`);
}

/* =====================================================================
   10. Séances (cartes, quiz, traductions)
   ===================================================================== */
let SES = null;
const cur = () => SES.steps[SES.i];
function startSession(title, steps, meta = {}) {
  if (!steps.length) return toast('Rien à faire ici pour le moment 🎉');
  SES = { t0: Date.now(), title, steps, i: 0, ok: 0, n: 0, xp: 0, meta, justDone: false };
  renderSession();
}
function renderSession() {
  const st = cur(); if (!st) return finishSession();
  const pct = Math.round(SES.i / SES.steps.length * 100);
  view(`<div class="sesbar"><button class="x" data-a="quit" aria-label="Quitter la séance">✕</button><div class="bar"><i style="width:${pct}%"></i></div><span class="small muted">${SES.i + 1}/${SES.steps.length}</span></div><div id="stepbox"></div>`);
  renderStep();
}
function renderStep() { const st = cur(); ({ card: stepCard, quiz: stepQuiz, tr: stepTr })[st.type](st); }
function answered(ok, st) { SES.n++; if (ok) SES.ok++; SES.meta.onStep?.(st, ok); checkDone(); save(); }
function finishSession() {
  SES.meta.onFinish?.(SES); checkDone(); save();
  const nx = SES.meta.next, acc = SES.n ? Math.round(SES.ok / SES.n * 100) : null, mins = Math.max(1, Math.round((Date.now() - (SES.t0 || Date.now())) / 60000));
  const em = SES.justDone ? '🔥' : acc == null ? '✅' : acc >= 90 ? '🏆' : acc >= 60 ? '👏' : '💪';
  const sub = SES.justDone ? 'Défi du jour validé !' : acc == null ? 'Séance terminée' : acc >= 90 ? 'Excellent !' : acc >= 60 ? 'Bien joué !' : 'Continue, ça rentre !';
  view(`<div class="card done-box"><div class="big">${em}</div><h2>${sub}</h2><p class="muted">${esc(SES.title || '')}</p>
    <div class="sumgrid">${acc != null ? `<div class="stat"><b>${acc} %</b><span>${SES.ok}/${SES.n} réussis</span></div>` : '<div class="stat"><b>✓</b><span>terminé</span></div>'}<div class="stat"><b>+${SES.xp}</b><span>XP${SES.justDone ? ' (dont 20 bonus)' : ''}</span></div><div class="stat"><b>${mins}′</b><span>durée</span></div></div>
    <div class="row" style="justify-content:center;flex-direction:column;align-items:stretch">${nx ? `<button class="btn primary" data-a="sesnext">${esc(nx.label)}</button>` : ''}<button class="btn ${nx ? '' : 'primary'}" data-a="sesback">${esc(SES.meta.backLabel || 'Retour')}</button></div></div>`);
  updateChrome();
  if (SES.justDone || (acc != null && acc >= 90 && SES.n >= 3)) confetti();
}

function stepCard(st) {
  const v = VOC[st.id], box = $('#stepbox');
  if (!st.flipped) {
    box.innerHTML = `<div class="fc"><div class="fc-face" data-a="flip" role="button" tabindex="0"><div class="tag">${st.rev ? 'Français → English' : 'English → Français'}</div><p class="w">${esc(st.rev ? v.fr : v.en)}</p><div class="hint">Touche la carte pour voir la réponse</div></div></div><button class="btn primary block" data-a="flip">Retourner</button><p class="kbd"><kbd>Espace</kbd> pour retourner</p>`;
  } else {
    box.innerHTML = `<div class="fc"><div class="fc-face back flipin" role="group"><div class="tag">Réponse</div><p class="w">${esc(st.rev ? v.en : v.fr)}</p><div class="ex">“${esc(v.ex)}”</div>
      <button class="btn sm ghost" style="margin-top:12px" data-a="say" data-t="${esc(v.en + '. ' + v.ex)}">🔊 Écouter</button></div></div>
      <div class="grades"><button class="btn bad" data-a="grade" data-g="0">À revoir</button><button class="btn" data-a="grade" data-g="1">Bien</button><button class="btn ok" data-a="grade" data-g="2">Facile</button></div><p class="kbd"><kbd>1</kbd> à revoir · <kbd>2</kbd> bien · <kbd>3</kbd> facile</p>`;
  }
}
function stepQuiz(st) {
  const L = LES[st.l], q = L.quiz[st.i], box = $('#stepbox');
  if (!st.order) st.order = shuffle(q.o.map((_, i) => i));
  const has = st.answered != null, ok = st.answered === q.a;
  box.innerHTML = `<div class="pill">${esc(L.title)}</div><div class="qtext">${esc(q.q)}</div>` +
    st.order.map((i, k) => `<button class="opt ${has ? (i === q.a ? 'good' : i === st.answered ? 'wrong' : '') : ''}" data-a="opt" data-i="${i}" ${has ? 'disabled' : ''}><span class="n">${k + 1}</span><span>${esc(q.o[i])}</span></button>`).join('') +
    (has ? `<div class="feedback ${ok ? 'ok' : 'ko'}"><b>${ok ? 'Bien joué !' : 'Pas tout à fait.'}</b>${esc(q.e || '')}</div><button class="btn primary block" data-a="next">Continuer</button><p class="kbd"><kbd>Entrée</kbd> pour continuer</p>` : `<p class="kbd"><kbd>1</kbd> à <kbd>${st.order.length}</kbd> pour répondre</p>`);
}
function recTr(st, verdict) {
  st.verdict = verdict;
  const key = st.l + ':' + st.i, prev = S.tr[key] || {};
  S.tr[key] = { r: verdict, t: Date.now(), n: (prev.n || 0) + 1 };
  addXP(verdict === 'ok' ? 10 : verdict === 'almost' ? 5 : 1);
  answered(verdict === 'ok', st);
}
function stepTr(st) {
  const L = LES[st.l], t = L.tr[st.i], box = $('#stepbox');
  if (!st.phase) {
    box.innerHTML = `<div class="pill">${esc(L.title)}</div><div class="qtext">${esc(t.fr)}</div>
      <textarea id="trin" placeholder="Écris ta traduction en anglais…" autocapitalize="sentences" spellcheck="false">${esc(st.user || '')}</textarea>
      <button class="btn primary block" style="margin-top:10px" data-a="trcheck">Vérifier</button>
      <button class="btn ghost block" style="margin-top:6px" data-a="trskip">Je ne sais pas : voir la correction</button>`;
    return;
  }
  const refBlock = `<p class="small muted" style="margin-bottom:2px">Correction type</p><p class="ref">${esc(t.en)} <button class="x" style="min-width:36px;min-height:36px" data-a="say" data-t="${esc(t.en)}" aria-label="Écouter">🔊</button></p>`;
  let fb;
  if (st.auto) fb = `<div class="feedback ok"><b>Correct !</b>Ta traduction correspond.</div>`;
  else if (!st.verdict) fb = `<div class="feedback mid"><b>Compare avec la correction.</b>Une autre formulation peut être juste. Évalue-toi honnêtement :</div>${refBlock}<div class="grades" style="margin-top:8px"><button class="btn ok" data-a="trv" data-v="ok">Équivalent</button><button class="btn" data-a="trv" data-v="almost">Presque</button><button class="btn bad" data-a="trv" data-v="ko">Faux</button></div>`;
  else fb = `<div class="feedback ${st.verdict === 'ok' ? 'ok' : st.verdict === 'almost' ? 'mid' : 'ko'}"><b>${st.verdict === 'ok' ? 'Noté : équivalent' : st.verdict === 'almost' ? 'Noté : presque' : 'Noté : à retravailler'}</b></div>${refBlock}`;
  const ai = st.aiLoading ? '<div class="ai-out"><span class="spinner"></span> Correction en cours…</div>' : st.ai ? `<div class="ai-out">${md(st.ai)}</div>` : '';
  box.innerHTML = `<div class="pill">${esc(L.title)}</div><div class="qtext">${esc(t.fr)}</div>
    ${st.user ? `<p class="small muted" style="margin-bottom:2px">Ta réponse</p><p class="ref" style="margin-top:0">${esc(st.user)}</p>` : ''}
    ${fb}${ai}
    ${st.user && hasKey() && !st.ai && !st.aiLoading ? '<button class="btn sm block" style="margin-bottom:10px" data-a="aitr">💡 Correction détaillée par l\'IA</button>' : ''}
    ${st.verdict ? '<button class="btn primary block" data-a="next">Continuer</button>' : ''}`;
}

/* ---------- Lancement des différentes séances ---------- */
function runChallenge(kind) {
  const d = getDay(), ch = challenge(), p = d.p || (d.p = {});
  const common = { back: '#/today', backLabel: 'Retour au défi' };
  if (kind === 'cards') {
    const redo = (p.cards || 0) >= ch.cards.length, from = redo ? 0 : (p.cards || 0);
    startSession('Cartes du jour', ch.cards.slice(from).map(cardStep), { ...common, onStep: (st) => { if (!redo && !st.retry) p.cards = (p.cards || 0) + 1; } });
  } else if (kind === 'quiz') {
    const q = ensureQuiz(), redo = (p.quiz || 0) >= q.length, from = redo ? 0 : (p.quiz || 0);
    startSession('Quiz éclair', q.slice(from).map(x => ({ ...x })), { ...common, onStep: () => { if (!redo) p.quiz = (p.quiz || 0) + 1; } });
  } else if (kind === 'tr') {
    const t = ensureTr(), redo = (p.tr || 0) >= t.length, from = redo ? 0 : (p.tr || 0);
    startSession('Traductions', t.slice(from).map(x => ({ ...x })), { ...common, onStep: () => { if (!redo) p.tr = (p.tr || 0) + 1; } });
  }
}
function runReview(kind) {
  const back = { back: '#/review', backLabel: 'Retour' };
  if (kind === 'due') startSession('Cartes à revoir', dueIds().slice(0, 20).map(cardStep), back);
  else if (kind === 'new') startSession('Nouveaux mots', newIds(Math.random).slice(0, 5).map(cardStep), back);
  else if (kind === 'cat') {
    const ids = VIDS.filter(id => GCAT === 'all' || VOC[id].cat === GCAT);
    const due = ids.filter(isDue).slice(0, 6), fresh = shuffle(ids.filter(id => !S.cards[id])).slice(0, 10);
    const pick = [...due, ...fresh]; if (pick.length < 10) pick.push(...shuffle(ids.filter(id => !pick.includes(id))).slice(0, 10 - pick.length));
    startSession('Vocabulaire : ' + (GCAT === 'all' ? 'tout' : VCAT[GCAT]), pick.slice(0, 10).map(cardStep), back);
  }
  else if (kind === 'tr') startSession('Traductions', trCandidates(pool(), Math.random, 5), back);
  else if (kind === 'quiz') {
    const all = []; pool().forEach(l => LES[l].quiz.forEach((_, i) => all.push({ type: 'quiz', l, i })));
    startSession('Quiz express', shuffle(all).slice(0, 6), back);
  }
}
function lessonQuiz(id) {
  const l = LES[id];
  startSession('Quiz : ' + l.title, l.quiz.map((_, i) => ({ type: 'quiz', l: id, i })), {
    back: '#/lesson/' + id, backLabel: 'Retour au cours',
    onFinish: s => { const pct = s.n ? Math.round(s.ok / s.n * 100) : 0; S.quiz[id] = Math.max(S.quiz[id] || 0, pct); markRead(id); },
    next: { label: '✍️ S\'entraîner à traduire', run: () => lessonTr(id) }
  });
}
function lessonTr(id) {
  const l = LES[id];
  startSession('Traductions : ' + l.title, l.tr.map((_, i) => ({ type: 'tr', l: id, i })), { back: '#/lesson/' + id, backLabel: 'Retour au cours', onFinish: () => markRead(id) });
}

/* =====================================================================
   11. Actions (délégation d'événements)
   ===================================================================== */
const ACT = {
  goto: t => go(t.dataset.h),
  lf: t => { LFILTER = t.dataset.k; vLessons(); },
  say: t => say(t.dataset.t),
  task: t => { const k = t.dataset.k; if (k === 'lesson') go('#/lesson/' + challenge().lesson); else if (k === 'free') go('#/free'); else runChallenge(k); },
  rv: t => runReview(t.dataset.k),
  lquiz: t => lessonQuiz(t.dataset.id),
  ltr: t => lessonTr(t.dataset.id),
  lread: t => { markRead(t.dataset.id); checkDone(); save(); toast('Cours marqué comme lu (+10 XP)'); vLesson(t.dataset.id); },
  lask: t => { lset(LK.seed, `Je lis le cours « ${LES[t.dataset.id].title} » et j'ai une question : `); lset(LK.mode, 'ask'); go('#/tutor'); },
  quit: () => { if (confirm('Quitter la séance ? Ta progression déjà validée est conservée.')) { const b = SES.meta.back || '#/today'; go(b); } },
  sesback: () => go(SES.meta.back || '#/today'),
  sesnext: () => { const n = SES.meta.next; SES = null; n.run(); },
  next: () => { SES.i++; renderSession(); },
  flip: () => { const st = cur(); st.flipped = true; renderStep(); },
  grade: t => {
    const st = cur(), g = +t.dataset.g; gradeCard(st.id, g); addXP(g === 0 ? 1 : g === 1 ? 2 : 3);
    if (g === 0 && !st.retry) SES.steps.push({ ...st, retry: true, flipped: false });
    answered(g > 0, st); SES.i++; renderSession();
  },
  opt: t => {
    const st = cur(); if (st.answered != null) return;
    const q = LES[st.l].quiz[st.i]; st.answered = +t.dataset.i; const ok = st.answered === q.a;
    addXP(ok ? 5 : 1); answered(ok, st); renderStep();
  },
  trcheck: () => {
    const st = cur(), v = ($('#trin').value || '').trim(); if (!v) return toast('Écris une traduction, même approximative');
    st.user = v; st.phase = 1; st.auto = isMatch(v, LES[st.l].tr[st.i]);
    if (st.auto) recTr(st, 'ok');
    renderStep();
  },
  trskip: () => { const st = cur(); st.user = ''; st.phase = 1; recTr(st, 'ko'); renderStep(); },
  trv: t => { const st = cur(); if (st.verdict) return; recTr(st, t.dataset.v); renderStep(); },
  aitr: async () => {
    const st = cur(), t = LES[st.l].tr[st.i]; st.aiLoading = true; renderStep();
    try { st.ai = await ai([{ role: 'user', text: `Phrase française : ${t.fr}\nTraduction de l'élève : ${st.user}\nCorrection type : ${t.en}` }], SYS.tr(), 700); }
    catch (e) { st.ai = '⚠️ ' + e.message; }
    st.aiLoading = false; if (SES && cur() === st) renderStep();
  },
  freeai: async t => {
    const v = ($('#freein').value || '').trim(), out = $('#freeout');
    if (!v) return toast('Écris d\'abord tes phrases');
    if (!hasKey()) { out.innerHTML = '<div class="feedback mid">Ajoute ta clé Gemini dans <a href="#/profile">Profil</a> pour une correction détaillée. En attendant, compare avec l\'exemple ci-dessus.</div>'; return; }
    out.innerHTML = '<div class="ai-out"><span class="spinner"></span> Correction en cours…</div>'; t.disabled = true;
    try { out.innerHTML = `<div class="ai-out">${md(await ai([{ role: 'user', text: `Consigne : écrire 2 phrases avec « ${VOC[challenge().free].en} ».\nTexte de l'élève :\n${v}` }], SYS.fix(), 900))}</div>`; }
    catch (e) { out.innerHTML = `<div class="feedback ko">${esc(e.message)}</div>`; }
    t.disabled = false;
  },
  freedone: () => { const p = getDay().p; if (!p.free) { p.free = true; addXP(10); checkDone(); save(); toast('+10 XP, beau travail !'); } go('#/today'); },
  theme: t => { applyTheme(t.dataset.k); vProfile(); },
  accent: t => { applyAccent(t.dataset.k); vProfile(); },
  fs: t => { applyFs(t.dataset.k); vProfile(); },
  gcat: t => { GCAT = t.dataset.k; $('#gchips').innerHTML = gchipsHtml(); $('#vlist').innerHTML = vocabList($('#vq').value); },
  tmode: t => { lset(LK.mode, t.dataset.k); vTutor(); },
  tclear: () => { CHAT = []; saveChat(); vTutor(); },
  tsug: t => { $('#tin').value = t.dataset.t; $('#tin').focus(); },
  tsend: () => tutorSend($('#tin').value),
  saveai: () => { lset(LK.key, $('#gk').value.trim()); lset(LK.model, $('#gm').value.trim()); lset(LK.profile, $('#gp').value.trim()); toast('Réglages IA enregistrés'); },
  testai: async () => {
    ACT.saveai(); const el = $('#aistat'); el.textContent = 'Test en cours…';
    try { const r = await ai([{ role: 'user', text: 'Reply with exactly: OK' }], 'You are a connectivity test.', 60); el.textContent = '✅ Connexion OK (' + r.slice(0, 20) + ')'; }
    catch (e) { el.textContent = '❌ ' + (e.message === 'NO_KEY' ? 'Aucune clé saisie.' : e.message); }
  },
  fbin: () => fbAuth('in'), fbup: () => fbAuth('up'),
  fbout: async () => { await FB.m.Au.signOut(FB.m.auth); FB.status = ''; vProfile(); },
  fbsync: async () => { await pullMerge(); render(); toast(FB.status); },
  export: () => {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' }));
    a.download = 'wordwise-sauvegarde-' + today() + '.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  },
  reset: () => {
    if (!confirm('Effacer TOUTE ta progression sur cet appareil ?' + (FB.user ? '\n(La synchro est active : les données du cloud reviendront à la prochaine connexion.)' : ''))) return;
    S = blank(); save(); toast('Progression effacée'); go('#/today');
  }
};
async function fbAuth(kind) {
  const em = $('#fbmail').value.trim(), pw = $('#fbpass').value, el = $('#fberr');
  if (!FB.ready) { el.textContent = 'Firebase pas encore prêt, réessaie dans un instant.'; return; }
  if (!em || !pw) { el.textContent = 'Saisis ton email et ton mot de passe.'; return; }
  el.textContent = 'Connexion…';
  try { await (kind === 'up' ? FB.m.Au.createUserWithEmailAndPassword : FB.m.Au.signInWithEmailAndPassword)(FB.m.auth, em, pw); }
  catch (e) { el.textContent = FBERR[e.code] || ('Erreur : ' + (e.code || e.message)); }
}

document.addEventListener('click', e => {
  const t = e.target.closest('[data-a]'); if (!t) return;
  if (t.tagName === 'A') e.preventDefault();
  const f = ACT[t.dataset.a]; if (f) f(t, e);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && (e.target.matches('.fc-face[data-a=flip]'))) { ACT.flip(); }
  if (e.key === 'Enter' && !e.shiftKey && e.target.id === 'tin') { e.preventDefault(); ACT.tsend(); }
  if (e.key === 'Enter' && e.target.id === 'trin' && !e.shiftKey) { e.preventDefault(); ACT.trcheck(); }
  /* Raccourcis clavier en séance (PC) */
  if (SES && cur() && !e.target.matches('textarea,input,select') && !e.ctrlKey && !e.metaKey && !e.altKey) {
    const st = cur(), k = e.key, go2 = k === 'Enter' || k === ' ';
    if (go2 && e.target.closest('button,a')) return;           // laisse le bouton focalisé réagir lui-même
    if (st.type === 'card') {
      if (!st.flipped && go2) { e.preventDefault(); ACT.flip(); }
      else if (st.flipped && ['1', '2', '3'].includes(k)) document.querySelector(`[data-a=grade][data-g="${+k - 1}"]`)?.click();
    } else if (st.type === 'quiz') {
      if (st.answered == null && /^[1-9]$/.test(k)) document.querySelectorAll('.opt')[+k - 1]?.click();
      else if (st.answered != null && go2) { e.preventDefault(); document.querySelector('[data-a=next]')?.click(); }
    } else if (st.type === 'tr' && st.phase && st.verdict && go2) { e.preventDefault(); document.querySelector('[data-a=next]')?.click(); }
  }
});
document.addEventListener('input', e => {
  if (e.target.id === 'vq') $('#vlist').innerHTML = vocabList(e.target.value);
  if (e.target.id === 'lq') { LQ = e.target.value; $('#llist').innerHTML = lessonsHtml(); }
});
window.addEventListener('scroll', () => {            // barre de lecture des cours
  const rp = $('#rp'); if (!rp) return;
  if (route().r !== 'lesson') { rp.style.width = '0'; return; }
  const h = document.documentElement, max = h.scrollHeight - h.clientHeight;
  rp.style.width = (max > 0 ? Math.min(100, h.scrollTop / max * 100) : 0) + '%';
}, { passive: true });
document.addEventListener('change', e => {
  if (e.target.id !== 'imp' || !e.target.files[0]) return;
  const rd = new FileReader();
  rd.onload = () => { try { S = Object.assign(blank(), merge(S, JSON.parse(rd.result))); save(); toast('Sauvegarde importée'); render(); } catch { toast('Fichier invalide'); } };
  rd.readAsText(e.target.files[0]);
});
$('#nav').addEventListener('click', () => { if (SES) { SES = null; setTimeout(render, 0); } });
window.addEventListener('hashchange', () => { SES = null; render(); });

/* =====================================================================
   12. Démarrage
   ===================================================================== */
if (VIDS.length !== (window.VOCAB || []).length) console.warn('Wordwise : doublon dans vocab.js');
render();
fbInit();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => { });
window.__ww = { S: () => S, merge, norm, isMatch, ORDER, CURRICULUM, UNITS, VOC, LES, tasks, challenge, streak };
})();
