/* AGA Study - African Guide Academy. Reads window.AGA_DATA (generated from the content sheet). */
(function () {
  'use strict';
  const DATA = window.AGA_DATA;
  const $ = id => document.getElementById(id);
  const view = $('view'), backBtn = $('backBtn'), topRight = $('topRight'), barTitle = $('barTitle');
  const quizProgress = $('quizProgress'), tabbar = $('tabbar'), netBadge = $('netBadge');
  const STORE_KEY = 'aga-study-progress-v1';
  const SETTINGS_KEY = 'aga-study-settings-v1';
  const MASTERED = 3;

  // ---------- icons (inline SVG, inherit text colour) ----------
  const P = {
    pin: '<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.8-4M4 4v4h4M4 13a8 8 0 0 0 14.8 4M20 20v-4h-4"/>',
    left: '<path d="M15 18l-6-6 6-6"/>',
    right: '<path d="M9 18l6-6-6-6"/>',
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h5v-6h4v6h5V9.5"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 19h16"/>',
    camera: '<rect x="3" y="7" width="18" height="13" rx="2.5"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8.5 7 10 4.5h4L15.5 7"/>',
    sound: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>',
    match: '<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><rect x="2.5" y="13.5" width="4.5" height="7" rx="1.5"/><rect x="17" y="13.5" width="4.5" height="7" rx="1.5"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.8-4.8"/>',
    cards: '<rect x="6.5" y="3.5" width="13" height="16" rx="2.5"/><path d="M4.5 7v11a3 3 0 0 0 3 3h8"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    chev: '<path d="m9 5 7 7-7 7"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    x: '<path d="M7 7l10 10M17 7 7 17"/>',
    play: '<path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/>',
    stop: '<rect x="7" y="7" width="10" height="10" rx="1.5" fill="currentColor" stroke="none"/>',
    phone: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    bolt: '<path d="M13 2.5 5 13.5h6l-1 8 8-11h-6z"/>',
    // subject icons for the manual chapters
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    star: '<path d="m12 3 2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
    mountain: '<path d="m3 20 6.5-11 4 6.5 2.5-4L21 20z"/>',
    cloud: '<path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18z"/>',
    cycle: '<path d="M20 12a8 8 0 0 1-14 5.3M4 12A8 8 0 0 1 18 6.7"/><path d="M18 3v4h-4M6 21v-4h4"/>',
    leaf: '<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15"/><path d="M5 19 14 10"/>',
    bug: '<ellipse cx="12" cy="13" rx="5" ry="7"/><path d="M12 6V3M9 4 7 2M15 4l2-2M7 10H3M17 10h4M7 15H3M17 15h4M12 6v14"/>',
    snake: '<path d="M4 18c3 0 3-4 6-4s3 4 6 4 4-2 4-5-2-5-5-5H9a3 3 0 0 1 0-6h7"/>',
    paw: '<circle cx="7" cy="9" r="2"/><circle cx="12" cy="6" r="2"/><circle cx="17" cy="9" r="2"/><path d="M8 17c0-3 2-5 4-5s4 2 4 5a2.5 2.5 0 0 1-4 2 2.5 2.5 0 0 1-4-2z"/>',
    scale: '<path d="M12 3v18M5 7h14M7 7l-3 7a3 3 0 0 0 6 0zM17 7l-3 7a3 3 0 0 0 6 0zM8 21h8"/>',
    feather: '<path d="M20 4c-7 0-13 5-13 13"/><path d="M7 17c5 0 11-3 13-13"/><path d="M4 20l3-3"/><path d="M10 12h6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
  };
  const icon = (n, cls) => `<svg class="ico${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;

  // ---------- storage (progress lives in this browser only) ----------
  function load(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch (e) { return fallback; } }
  function save(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* private mode */ } }
  let progress = load(STORE_KEY, {});
  let settings = Object.assign({ length: 10, scope: {} }, load(SETTINGS_KEY, {}));
  function rec(modId, itemId) { return (progress[modId] && progress[modId][itemId]) || { box: 0, right: 0, wrong: 0 }; }
  // Carry progress over from lists that were merged (e.g. FGASA 80 / BQA 40 / Kwapa -> Beginner / Intermediate / Botswana):
  // an item's "was" lists the old "list:item" it came from; the best old record is copied once.
  (function migrate() {
    let changed = false;
    DATA.modules.forEach(m => m.items.forEach(i => {
      if (!i.was || (progress[m.id] && progress[m.id][i.id])) return;
      const olds = i.was.map(w => { const [mid, iid] = w.split(':'); return progress[mid] && progress[mid][iid]; }).filter(Boolean);
      if (!olds.length) return;
      const best = olds.reduce((a, b) => ((b.box || 0) > (a.box || 0) || ((b.box || 0) === (a.box || 0) && (b.last || 0) > (a.last || 0)) ? b : a));
      progress[m.id] = progress[m.id] || {};
      progress[m.id][i.id] = Object.assign({}, best);
      changed = true;
    }));
    if (changed) save(STORE_KEY, progress);
  })();
  // ---------- progress submission to AGA (Google Apps Script -> "AGA Study App - Student Progress" sheet) ----------
  const PROGRESS_URL = 'https://script.google.com/macros/s/AKfycbyJ3sijfiw4uparWC1Di-WnlNS7rl7-HzI6ACw2VhGJPtrzCqvwa4MiM8Wuf1iqcrWgZw/exec';
  const STUDENT_KEY = 'aga-study-student-v1', SESSION_KEY = 'aga-study-session-v1', QUEUE_KEY = 'aga-study-queue-v1', DEVICE_KEY = 'aga-study-device-v1';
  let session = load(SESSION_KEY, { answers: 0, correct: 0, since: Date.now() });
  function deviceId() {
    let d = load(DEVICE_KEY, ''); if (!d) { d = Math.random().toString(36).slice(2, 10); save(DEVICE_KEY, d); } return d;
  }
  function record(modId, itemId, correct) {
    session.answers++; if (correct) session.correct++; save(SESSION_KEY, session);
    progress[modId] = progress[modId] || {};
    const r = Object.assign({}, rec(modId, itemId));
    if (correct) { r.right++; r.box = Math.min(5, r.box + 1); } else { r.wrong++; r.box = 0; }
    r.last = Date.now();
    progress[modId][itemId] = r;
    save(STORE_KEY, progress);
  }
  const masteredCount = (mod, items) => items.filter(i => rec(mod.id, i.id).box >= MASTERED).length;
  const practisedCount = (mod, items) => items.filter(i => { const r = rec(mod.id, i.id); return r.right + r.wrong > 0; }).length;
  // Two-tone bar: light = practised at least once, green = mastered (3 right in a row)
  const progBar = (pr, ms, n) => `<div class="bar bar2"><span class="pr" style="width:${n ? 100 * pr / n : 0}%"></span><span class="ms" style="width:${n ? 100 * ms / n : 0}%"></span></div>`;

  // ---------- helpers ----------
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const modById = id => DATA.modules.find(m => m.id === id);
  // a species can have up to 5 photos (main + 4 in the gallery, e.g. male, female, sub-adult); quizzes and cards show a random one
  // Photos approved since the last app update are loaded from Google Drive (https://...); with no signal they are skipped.
  const allPhotos = i => [{ photo: i.photo, credit: i.credit, license: i.license, src: i.src, label: i.label }].concat(i.photos || [])
    .filter(p => p.photo && (navigator.onLine || !/^https?:/.test(p.photo)));
  const pickPhoto = i => { const a = allPhotos(i); return a.length ? a[Math.floor(Math.random() * a.length)].photo : i.photo; };
  const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const BANNERS = { 'birds-intermediate': 'media/birds/racket-tailed-roller.jpg', calls: 'media/birds/pels-fishing-owl.jpg' };
  const isQ = mod => mod.kind === 'questions';
  function bannerFor(mod) {
    if (mod.photo) return mod.photo;
    const want = BANNERS[mod.id];
    return (want && mod.items.concat(DATA.modules[0].items).some(i => i.photo === want)) ? want : (mod.items.find(i => i.photo) || DATA.modules[0].items[0]).photo;
  }

  // Weighted pick: birds you don't know yet come up more often (simple spaced repetition).
  function pickItems(mod, items, n) {
    const pool = items.map(i => ({ i, w: 6 - rec(mod.id, i.id).box + Math.random() * 2 }));
    pool.sort((a, b) => b.w - a.w);
    return shuffle(pool.slice(0, Math.min(n, pool.length)).map(p => p.i));
  }
  // Wrong answers: prefer the same group (other cuckoos, other larks...), then anything.
  function distractors(answer, pool, n) {
    let others = pool.filter(i => i.id !== answer.id && i.name !== answer.name);
    // items of a kind (rocks, clouds, habitats, ideas, places...) only get wrong answers of the same kind
    if (answer.kind) { const k = others.filter(i => i.kind === answer.kind); if (k.length >= n) others = k; }
    const same = shuffle(others.filter(i => i.group && i.group === answer.group));
    const rest = shuffle(others.filter(i => !(i.group && i.group === answer.group)));
    return same.slice(0, 2).concat(rest, same.slice(2)).slice(0, n);
  }

  // ---------- audio ----------
  const audio = new Audio();
  audio.preload = 'auto';
  let audioBtn = null;
  audio.addEventListener('ended', () => setPlaying(false));
  audio.addEventListener('pause', () => setPlaying(false));
  function setPlaying(on) {
    if (!audioBtn) return;
    audioBtn.classList.toggle('playing', on);
    const i = audioBtn.querySelector('.pi'); if (i) i.innerHTML = icon(on ? 'stop' : 'play');
    const l = audioBtn.querySelector('.lbl'); if (l) l.textContent = on ? 'Stop' : (audioBtn.dataset.label || 'Play');
  }
  function playCall(src, btn) {
    if (!src) return;
    if (audioBtn === btn && !audio.paused) { audio.pause(); return; }
    audio.pause(); setPlaying(false);
    audioBtn = btn || null;
    audio.src = src; audio.currentTime = 0;
    audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }
  function stopAudio() { audio.pause(); audioBtn = null; }
  // Warm the browser cache for an upcoming call (keeps one hidden Audio element loading in the background)
  const preloader = new Audio(); preloader.preload = 'auto'; preloader.muted = true;
  function preloadCall(item) { if (item && item.call && navigator.onLine) { try { preloader.src = item.call; preloader.load(); } catch (e) { /* ignore */ } } }
  const playBtnHtml = (id, label, big) => big
    ? `<button class="play" id="${id}" aria-label="Play call"><span class="pi">${icon('play')}</span></button>`
    : `<button class="mini-play" id="${id}" data-label="${label}"><span class="pi">${icon('play')}</span><span class="lbl">${label}</span></button>`;

  // ---------- offline ----------
  const MEDIA_CACHE = 'aga-media-v2'; // must match sw.js
  const hasCaches = 'caches' in window;
  let cachedSet = new Set();
  const abs = u => new URL(u, location.href).href;
  async function refreshCached() {
    if (!hasCaches) return;
    try { const c = await caches.open(MEDIA_CACHE); cachedSet = new Set((await c.keys()).map(r => r.url)); } catch (e) { /* ignore */ }
  }
  // Offline, a call can only be used if it has been downloaded.
  const callOk = i => !!i.call && (navigator.onLine || cachedSet.has(abs(i.call)));
  function updateNet() { netBadge.hidden = navigator.onLine; }
  window.addEventListener('online', () => { updateNet(); if (!inFocus()) route(); });
  window.addEventListener('offline', () => { updateNet(); if (!inFocus()) route(); });
  let installPrompt = null;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installPrompt = e; if (location.hash === '#/offline') route(); });
  const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const mb = b => (b / 1048576).toFixed(b < 10485760 ? 1 : 0) + ' MB';
  let downloading = null;
  const callList = mods => [...new Set(mods.flatMap(m => m.items.map(i => i.call)).filter(Boolean))];

  // ---------- modes ----------
  const MODES = {
    photo2name: { icon: 'camera', title: 'Name the bird', desc: 'See a photo, pick the right name', needs: i => i.photo },
    call2name: { icon: 'sound', title: 'Whose call is this?', desc: 'Listen, then pick the bird', needs: callOk },
    call2photo: { icon: 'match', title: 'Match call to photo', desc: 'Listen, then tap the right photo', needs: i => callOk(i) && i.photo },
    name2photo: { icon: 'search', title: 'Find the bird', desc: 'Read the name, tap the right photo', needs: i => i.photo },
    mcq: { icon: 'book', title: 'Manual quiz', desc: 'Multiple choice, with explanations', needs: i => !!i.q },
  };
  function scopedItems(mod) {
    const sc = settings.scope[mod.id] || mod.defaultScope || 'all'; // bird calls default to the FGASA 80 ("featured")
    if (sc === 'all') return mod.items;
    if (sc === 'featured' || sc === 'fgasa') { const f = mod.items.filter(i => i.f); return f.length ? f : mod.items; }
    if (sc === 'other') { const f = mod.items.filter(i => !i.f); return f.length ? f : mod.items; } // e.g. frogs not found in Botswana
    const g = mod.items.filter(i => i.group === sc);
    return g.length ? g : mod.items;
  }
  const modesFor = mod => { const items = scopedItems(mod); return Object.keys(MODES).filter(k => items.filter(MODES[k].needs).length >= 4); };

  // ---------- chrome (header / tab bar) ----------
  ['home', 'manual', 'sightings', 'progress', 'offline'].forEach(t => {
    const a = tabbar.querySelector(`[data-tab="${t}"]`);
    if (!a) return;
    a.innerHTML = icon({ home: 'home', manual: 'book', sightings: 'eye', progress: 'chart', offline: 'download' }[t]) + `<span>${{ home: 'Home', manual: 'Manual', sightings: 'Sightings', progress: 'Progress', offline: 'Offline' }[t]}</span>`;
  });
  let backTarget = '#/';
  function chrome(o) {
    o = o || {};
    document.body.classList.toggle('focus', !!o.focus);
    document.body.classList.toggle('titled', !!o.title);
    backBtn.hidden = !o.back;
    backBtn.innerHTML = icon(o.focus ? 'close' : 'back');
    backBtn.setAttribute('aria-label', o.focus ? 'Quit' : 'Back');
    backTarget = o.back || '#/';
    barTitle.textContent = o.title || '';
    topRight.textContent = '';
    quizProgress.hidden = !o.progress;
    tabbar.querySelectorAll('a').forEach(a => {
      const on = a.dataset.tab === o.tab;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }
  const inFocus = () => document.body.classList.contains('focus');
  const setQuizProgress = f => { quizProgress.firstElementChild.style.width = (100 * f) + '%'; };
  backBtn.addEventListener('click', () => {
    if (inFocus() && view.dataset.dirty === '1' && !confirm('Quit this round? Answers so far are saved.')) return;
    go(backTarget);
  });

  // ---------- routing ----------
  function go(hash) { if (location.hash === hash) route(); else location.hash = hash; }
  window.addEventListener('hashchange', route);
  let keyHandler = null;
  let usingKeyboard = false; // only move focus to buttons for keyboard users (avoids focus rings on phones)
  document.addEventListener('pointerdown', () => { usingKeyboard = false; }, true);
  document.addEventListener('keydown', e => {
    usingKeyboard = true;
    if (keyHandler && !e.ctrlKey && !e.metaKey && !e.altKey && !/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) keyHandler(e);
  });
  function route() {
    stopAudio(); keyHandler = null; view.dataset.dirty = '';
    document.querySelectorAll('.sheet').forEach(s => s.remove());
    const p = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    if (p[0] === 'offline') return renderOffline();
    if (p[0] === 'progress') return renderProgress();
    if (p[0] === 'submit') return renderSubmit();
    if (p[0] === 'credits') return renderCredits();
    if (p[0] === 'exam') return renderExam();
    if (p[0] === 'weak') return renderWeak();
    if (p[0] === 'sightings') return p[1] === 'live' ? renderLive() : renderSightings();
    if (p[0] === 'manual') {
      if (p[1] === 'p' && p[2]) return openManualPage(+p[2]);
      return p[1] ? renderManualChapter(p[1], +p[2] || 0) : renderManual();
    }
    if (p[0] === 'photo') { const m = modById(p[1]); return renderSharePhoto(m, m && m.items.find(i => i.id === p[2])); }
    if (p[0] === 's' && SUBJECTS.find(x => x.id === p[1])) return renderSubject(SUBJECTS.find(x => x.id === p[1]));
    if (p[0] === 'm' && modById(p[1])) {
      const mod = modById(p[1]);
      if (p[2] === 'quiz' && MODES[p[3]]) return startQuiz(mod, p[3], p[4] === 'review' ? reviewItems : null);
      if (p[2] === 'flash') return startFlash(mod, p[3] === 'calls');
      if (p[2] === 'browse') return renderBrowse(mod);
      if (p[2] === 'sp' && mod.items.find(i => i.id === p[3])) return renderSpecies(mod, p[3]);
      return renderSubject(subjectOf(mod));
    }
    renderHome();
  }
  function show(html) { view.innerHTML = html; view.focus({ preventScroll: true }); window.scrollTo(0, 0); }
  function sheet(html, cls) {
    document.querySelectorAll('.sheet').forEach(s => s.remove());
    const s = document.createElement('div');
    s.className = 'sheet ' + (cls || '');
    s.innerHTML = `<div class="sheet-inner">${html}</div>`;
    document.body.appendChild(s);
    return s;
  }
  const footer = () => `<div class="foot"><img src="brand/logo-colour.png" alt="African Guide Academy">Pocket Guide &middot; for AGA students
    <div class="foot-links"><a href="#/photo">Share a photo</a> &middot; <a href="#/credits">Photo credits</a></div></div>`;

  // ---------- subjects (one per manual chapter; each groups a photo, a call and a manual-question module) ----------
  const SUBJECTS = [
    { id: 'birds', title: 'Birds', noun: 'bird', blurb: 'Photos, calls and manual questions', photo: 'media/birds/racket-tailed-roller.jpg',
      photoSets: ['birds-beginner', 'birds-intermediate', 'birds-botswana'], setLabel: 'Level', calls: 'level', manual: 'q-birds' }, // calls come with the chosen level
    { id: 'amphibians', title: 'Amphibians', noun: 'frog', blurb: 'Frogs - calls and manual questions', photo: 'media/frogs/f-angolan-reed-frog.jpg',
      photoSets: ['amphibians-photos'], calls: 'frog-calls', manual: 'q-amphibians' },
  ];
  if (modById('amphibians-photos')) SUBJECTS[1].blurb = 'Frogs - photos, calls and manual questions';
  const PHOTO_NOUN = { mammals: 'mammal', reptiles: 'reptile', arthropods: 'creature', plants: 'plant', astronomy: 'sky object',
    geology: 'feature', 'weather-and-climate': 'feature', ecology: 'habitat', 'tourism-and-legislation': 'place' };
  // Every other manual chapter that has questions becomes its own (manual-only) subject automatically.
  const CHAPTER_ICON = { 'Guiding Principles': 'compass', 'Astronomy': 'star', 'Geology': 'mountain', 'Weather and Climate': 'cloud', 'Ecology': 'cycle',
    'Plants': 'leaf', 'Arthropods': 'bug', 'Reptiles': 'snake', 'Mammals': 'paw', 'Tourism and Legislation': 'scale' };
  DATA.modules.filter(m => m.kind === 'questions' && !SUBJECTS.some(s => s.manual === m.id)).forEach(m => {
    const ch = m.chapter || m.title.replace(/ - manual$/, '');
    const id = m.id.replace(/^q-/, ''), pm = modById(id + '-photos');
    if (pm) { // chapters with a species photo set get the full subject page (photo quizzes, photo cards, browse)
      const manualPics = pm.items.filter(i => i.f && i.photo);
      SUBJECTS.push({ id, title: ch, noun: PHOTO_NOUN[id] || 'species', blurb: `${pm.items.length} photos and ${m.items.length} manual questions`,
        photo: m.photo && /banners\//.test(m.photo) ? m.photo : (manualPics[0] || pm.items[0]).photo, icon: CHAPTER_ICON[ch] || 'book', photoSets: [pm.id], manual: m.id });
      return;
    }
    SUBJECTS.push({ id, title: ch, noun: 'answer', blurb: `${m.items.length} questions from the manual`, photo: m.photo || '',
      icon: CHAPTER_ICON[ch] || 'book', manual: m.id, compact: !m.photo }); // a chapter with a banner photo gets a big tile
  });
  // Banner photos must be landscape ("wide") so they fit the wide tile without cutting the animal off.
  // Keep the chosen photo if it is wide; otherwise use the first wide photo of a manual species, then any wide photo.
  // Preferred banner species per subject (used if its photo is landscape).
  const BANNER = { amphibians: ['Painted Reed Frog', 'Long Reed Frog', 'Bubbling Kassina'], mammals: ['Elephant', 'Leopard', 'African Wild Dog'],
    reptiles: ['Southern African python', 'Black mamba'], arthropods: ['Golden orb-web spider', 'Ball-rolling dung beetle (Scarabaeus)', 'Praying mantis (Mantodea)'],
    plants: ['Leadwood', 'Knob-thorn', 'Kalahari apple-leaf'], astronomy: ['Milky Way', 'The Milky Way', 'Southern Cross', 'Orion'] };
  SUBJECTS.forEach(s => {
    const items = (s.photoSets || []).map(modById).filter(Boolean).flatMap(m => m.items).filter(i => i.photo);
    if (!items.length) return;
    if (/media\/banners\//.test(s.photo || '')) return; // a chosen banner photo stays
    const cur = items.find(i => i.photo === s.photo);
    const pick = (BANNER[s.id] || []).map(n => items.find(i => i.name === n && i.wide)).find(Boolean)
      || (cur && cur.wide ? cur : null) || items.find(i => i.wide && i.f) || items.find(i => i.wide);
    if (pick) s.photo = pick.photo;
  });
  const ALL_CHAPTERS = ['Guiding Principles', 'Astronomy', 'Geology', 'Weather and Climate', 'Ecology', 'Plants', 'Arthropods', 'Reptiles', 'Mammals', 'Tourism and Legislation'];
  const COMING_SOON = ALL_CHAPTERS.filter(c => !SUBJECTS.some(s => s.title === c));
  const photoSetsOf = s => (s.photoSets || [s.photos]).filter(id => id && modById(id) && modById(id).items.length);
  // the photo set chosen in the subject's "Bird list" setting (first one by default)
  const currentPhotoMod = s => { const ids = photoSetsOf(s); const want = (settings.photoSet || {})[s.id]; return modById(ids.includes(want) ? want : ids[0]); };
  const subjectModIds = s => [...photoSetsOf(s), s.calls === 'level' ? null : s.calls, s.manual].filter(Boolean);
  const subjectOf = mod => SUBJECTS.find(s => subjectModIds(s).includes(mod.id)) || SUBJECTS[0];
  const homeOf = mod => '#/s/' + subjectOf(mod).id;
  const subjectMods = s => subjectModIds(s).map(modById).filter(Boolean);
  function subjectProgress(s) {
    let d = 0, n = 0;
    let pr = 0;
    subjectMods(s).forEach(m => { d += masteredCount(m, m.items); pr += practisedCount(m, m.items); n += m.items.length; });
    return { d, n, pr };
  }
  // Quiz wording per subject ("Name the bird" / "Name the frog")
  const modeTitle = (k, mod) => {
    const noun = subjectOf(mod).noun || 'bird';
    return ({ photo2name: `Name the ${noun}`, name2photo: `Find the ${noun}` })[k] || MODES[k].title;
  };

  // ---------- home ----------
  function renderHome() {
    chrome({ tab: 'home' });
    const fg = modById('birds-intermediate') || DATA.modules.find(m => m.items.some(i => i.photo));
    const wide = fg.items.filter(i => i.photo && i.wide);
    const heroPhoto = homeBanner || shuffle(wide.length ? wide : fg.items.filter(i => i.photo))[0].photo;
    // big photo tiles for the media subjects (Birds, Amphibians); compact icon tiles for manual-only chapters
    const compactTiles = SUBJECTS.filter(s => s.compact && subjectMods(s).length).map(s => {
      const { d, n, pr } = subjectProgress(s);
      return `<a class="card subject-sm" href="#/s/${s.id}"><div class="tile-ico">${icon(s.icon || 'book')}</div>
        <strong>${esc(s.title)}</strong>${progBar(pr, d, n)}<span class="small">${pr ? `${pr}/${n} practised` : `${n} questions`}</span></a>`;
    }).join('');
    const tiles = SUBJECTS.filter(s => !s.compact && subjectMods(s).length).map(s => {
      const { d, n, pr } = subjectProgress(s);
      return `<a class="card subject" href="#/s/${s.id}">
        <div class="subject-img" style="background-image:url('${esc(s.photo)}')"></div>
        <div class="subject-body"><h3>${esc(s.title)}</h3><p>${esc(s.blurb)}</p>
          ${progBar(pr, d, n)}
          <div class="bar-label"><span>${pr ? `${pr} practised &middot; ${d} mastered` : 'Not started yet'}</span><span class="go">Open ${icon('chev')}</span></div></div></a>`;
    }).join('');
    const soon = COMING_SOON.map(t => `<span class="soon">${esc(t)}</span>`).join('');
    const savedCalls = callList(DATA.modules).filter(u => cachedSet.has(abs(u))).length;
    const nudge = hasCaches && !savedCalls ? `<a class="card nudge" href="#/offline"><div class="tile-ico">${icon('download')}</div>
      <div><strong>Studying in camp?</strong><span class="small">Download the calls so the app works with no signal.</span></div>${icon('chev', 'chev')}</a>` : '';
    const previewNote = DATA.preview ? `<div class="alert" style="margin-bottom:14px"><strong>Preview mode</strong> - includes Draft questions that are still being reviewed.</div>` : '';
    show(`${previewNote}<section class="hero compact" style="background-image:url('${esc(heroPhoto)}')">
        <div class="eyebrow">African Guide Academy</div>
        <h1>Pocket Guide</h1>
        <p>Choose a subject to practise for your guiding exams.</p>
      </section>
      <div class="section-title">Subjects</div>
      <div class="subject-list">${tiles}</div>
      ${compactTiles ? `<div class="section-title">Manual chapters</div><div class="subject-grid">${compactTiles}</div>` : ''}
      <div class="section-title">Practise for the exam</div>
      <div class="act-grid"><a class="card act" href="#/exam"><div class="tile-ico">${icon('clock')}</div><strong>Exam practice</strong><span>Timed, mixed chapters</span></a>
        <a class="card act" href="#/weak"><div class="tile-ico">${icon('target')}</div><strong>Weak spots</strong><span>${(() => { const n = weakSpots(999).length; return n ? `${n} to practise` : 'What you keep getting wrong'; })()}</span></a></div>
      ${COMING_SOON.length ? `<div class="card coming"><div class="small" style="margin-bottom:8px">Coming soon</div><div class="soon-wrap">${soon}</div></div>` : ''}
      ${nudge}${footer()}`);
  }

  // ---------- subject page: every quiz and study tool for one subject ----------
  function renderSubject(s) {
    chrome({ tab: 'home', back: '#/' });
    const pm = currentPhotoMod(s), qm = modById(s.manual);
    const levelCalls = s.calls === 'level';
    const cm = levelCalls ? (pm && pm.items.some(i => i.call) ? pm : null) : modById(s.calls);
    const sets = photoSetsOf(s).map(modById);
    // photo sets with a "featured" subset (species in the manual) get a Show setting: in the manual / all / one group
    const psc = pm ? (settings.scope[pm.id] || pm.defaultScope || 'all') : 'all';
    const pgroups = pm && pm.featured ? [...new Set(pm.items.map(i => i.group).filter(Boolean))].sort() : [];
    const showSel = pm && pm.featured ? `<div class="setting-row"><label for="photoScope">Show</label><select class="select" id="photoScope">
        <option value="all"${psc === 'all' ? ' selected' : ''}>All ${pm.items.length} ${esc(pm.short ? pm.short.toLowerCase() : 'species')}</option>
        <option value="featured"${psc === 'featured' ? ' selected' : ''}>${esc(pm.featured)} (${pm.items.filter(i => i.f).length})</option>
        <optgroup label="One group">${pgroups.map(g => `<option value="${esc(g)}"${psc === g ? ' selected' : ''}>${esc(g)} (${pm.items.filter(i => i.group === g).length})</option>`).join('')}</optgroup>
      </select></div>` : '';
    const setSel = sets.length > 1 ? `<div class="setting-row"><label for="photoSet">${esc(s.setLabel || (s.noun || 'bird').replace(/^./, c => c.toUpperCase()) + ' list')}</label><select class="select" id="photoSet">
        ${sets.map(m => `<option value="${esc(m.id)}"${pm && pm.id === m.id ? ' selected' : ''}>${esc(m.short || m.title)} (${m.items.length})</option>`).join('')}
      </select></div>` : '';
    const { d, n, pr } = subjectProgress(s);
    const lens = [10, 20, 0].map(x => `<button data-len="${x}" aria-pressed="${settings.length === x}">${x || 'All'}</button>`).join('');
    // calls setting: featured set / all / one group
    const csc = cm ? (settings.scope[cm.id] || cm.defaultScope || 'all') : 'all';
    const cgroups = cm ? [...new Set(cm.items.map(i => i.group).filter(Boolean))].sort() : [];
    const callSel = cm && !levelCalls ? `<div class="setting-row"><label for="callScope">Calls</label><select class="select" id="callScope">
        ${cm.featured ? `<option value="featured"${csc === 'featured' || csc === 'fgasa' ? ' selected' : ''}>${esc(cm.featured)} (${cm.items.filter(i => i.f).length})</option>` : ''}
        ${cm.notFeatured ? `<option value="other"${csc === 'other' ? ' selected' : ''}>${esc(cm.notFeatured)} (${cm.items.filter(i => !i.f).length})</option>` : ''}
        <option value="all"${csc === 'all' ? ' selected' : ''}>All ${cm.items.length} calls</option>
        <optgroup label="One group">${cgroups.map(g => `<option value="${esc(g)}"${csc === g ? ' selected' : ''}>${esc(g)} (${cm.items.filter(i => i.group === g).length})</option>`).join('')}</optgroup>
      </select></div>` : '';
    const qsc = qm ? (settings.scope[qm.id] || 'all') : 'all';
    const topicSel = qm ? `<div class="setting-row"><label for="qScope">Manual topic</label><select class="select" id="qScope">
        <option value="all"${qsc === 'all' ? ' selected' : ''}>All topics (${qm.items.length})</option>
        ${[...new Set(qm.items.map(i => i.group).filter(Boolean))].map(g => `<option value="${esc(g)}"${qsc === g ? ' selected' : ''}>${esc(g)} (${qm.items.filter(i => i.group === g).length})</option>`).join('')}
      </select></div>` : '';

    const tile = (href, ic, title, sub, ok = true) => ok
      ? `<a class="card act" href="${href}"><div class="tile-ico">${icon(ic)}</div><strong>${title}</strong><span>${sub}</span></a>`
      : `<div class="card act off"><div class="tile-ico">${icon(ic)}</div><strong>${title}</strong><span>${navigator.onLine ? 'Not enough in this selection' : 'Download calls to use offline'}</span></div>`;
    const has = (m, k) => m && modesFor(m).includes(k);
    // "12 practised · 3 mastered" for a section header (or "0 of 40" before starting)
    const mp = m => { if (!m) return ''; const p = practisedCount(m, m.items), x = masteredCount(m, m.items); return p ? `${p} practised &middot; ${x} mastered` : `0 of ${m.items.length} practised`; };
    const section = (title, sub, tiles) => tiles ? `<div class="section-title">${title}${sub ? `<span class="sec-sub">${sub}</span>` : ''}</div><div class="act-grid">${tiles}</div>` : '';
    // call-to-photo uses the photo module if its items have calls (birds), else the call library's items that have photos (frogs)
    const both = m => m ? m.items.filter(i => i.call && i.photo).length : 0;
    const matchMod = both(pm) >= 4 ? pm : both(cm) >= 4 ? cm : (pm || cm);
    const noun = s.noun || 'bird';

    show(`<section class="mod-head${s.photo ? '' : ' plain'}" style="${s.photo ? `background-image:url('${esc(s.photo)}')` : ''}">
        ${s.photo ? '' : `<div class="head-ico">${icon(s.icon || 'book')}</div>`}
        <h1>${esc(s.title)}</h1><p>${esc(s.blurb)}</p>
        ${progBar(pr, d, n)}
        <div class="bar-label"><span>${pr} of ${n} practised &middot; ${d} mastered</span><span>${pct(d, n)}%</span></div>
      </section>
      <div class="section-title">Settings</div>
      <div class="card"><div class="setting-row"><label>Questions per round</label><div class="seg">${lens}</div></div>${setSel}${showSel}${callSel}${topicSel}</div>
      ${pm ? section('By sight', mp(pm),
        tile(`#/m/${pm.id}/quiz/photo2name`, 'camera', `Name the ${noun}`, 'See a photo, pick the name') +
        tile(`#/m/${pm.id}/quiz/name2photo`, 'search', `Find the ${noun}`, 'Read a name, tap the photo')) : ''}
      ${cm ? section('By sound', mp(cm),
        tile(`#/m/${cm.id}/quiz/call2name`, 'sound', 'Whose call is this?', `Listen, pick the ${noun}`, has(cm, 'call2name')) +
        (matchMod && matchMod.items.filter(i => i.call && i.photo).length >= 4
          ? tile(`#/m/${matchMod.id}/quiz/call2photo`, 'match', 'Match call to photo', 'Listen, tap the photo', has(matchMod, 'call2photo')) : '')) : ''}
      ${qm ? section('Manual knowledge', mp(qm),
        tile(`#/m/${qm.id}/quiz/mcq`, 'book', 'Manual quiz', 'Multiple choice with explanations') +
        tile(`#/m/${qm.id}/browse`, 'list', 'Study list', 'Every question and answer')) : ''}
      ${section('Flashcards', '',
        (pm ? tile(`#/m/${pm.id}/flash`, 'camera', 'Photo cards', 'Who is this?') : '') +
        (cm ? tile(`#/m/${cm.id}/flash${levelCalls ? '/calls' : ''}`, 'sound', 'Call cards', 'Whose call?') : '') +
        (qm ? tile(`#/m/${qm.id}/flash`, 'cards', 'Question cards', 'From the manual') : '') +
        ((pm || cm) ? tile(`#/m/${(pm || cm).id}/browse`, 'grid', `Browse ${s.title.toLowerCase()}`, pm ? (cm || pm.items.some(i => i.call) ? 'Photos and calls' : 'Photos and facts') : 'Listen to every call') : ''))}
      ${(() => { const mc = (DATA.manual || { chapters: [] }).chapters.find(x => x.title === s.title); return mc ? `<a class="card mrow" style="margin-top:14px" href="#/manual/${mc.id}"><div class="tile-ico">${icon('book')}</div><div class="mtxt"><strong>Read the ${esc(s.title)} chapter</strong><span class="small">Manual pages ${mc.from}-${mc.to}</span></div>${icon('chev', 'chev')}</a>` : ''; })()}
      <p class="small" style="margin:14px 4px 0">An item counts as mastered after 3 right answers in a row. Anything you get wrong comes up more often.</p>`);
    view.querySelectorAll('[data-len]').forEach(b => b.addEventListener('click', () => {
      settings.length = +b.dataset.len; save(SETTINGS_KEY, settings);
      view.querySelectorAll('[data-len]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    }));
    const ps = $('photoSet'); if (ps) ps.addEventListener('change', () => { settings.photoSet = Object.assign({}, settings.photoSet, { [s.id]: ps.value }); save(SETTINGS_KEY, settings); renderSubject(s); });
    const pss = $('photoScope'); if (pss) pss.addEventListener('change', () => { settings.scope[pm.id] = pss.value; save(SETTINGS_KEY, settings); renderSubject(s); });
    const cs = $('callScope'); if (cs) cs.addEventListener('change', () => { settings.scope[cm.id] = cs.value; save(SETTINGS_KEY, settings); renderSubject(s); });
    const qs = $('qScope'); if (qs) qs.addEventListener('change', () => { settings.scope[qm.id] = qs.value; save(SETTINGS_KEY, settings); renderSubject(s); });
  }


  // ---------- quiz ----------
  let reviewItems = null;
  function startQuiz(mod, modeKey, onlyItems) {
    const mode = MODES[modeKey];
    chrome({ focus: true, back: homeOf(mod), title: modeTitle(modeKey, mod), progress: true });
    const pool = scopedItems(mod).filter(mode.needs);
    const n = settings.length || pool.length;
    const questions = onlyItems ? shuffle(onlyItems.filter(mode.needs)) : pickItems(mod, pool, n);
    const optPool = pool.length >= 4 ? pool : mod.items.filter(mode.needs);
    const state = { i: 0, score: 0, missed: [] };
    if (!questions.length) { show('<p class="empty">Nothing to practise here yet.</p>'); return; }

    function ask() {
      const q = questions[state.i];
      if (modeKey === 'mcq') return askText(q);
      const opts = shuffle([q].concat(distractors(q, optPool, 3)));
      topRight.textContent = `${state.i + 1} / ${questions.length}`;
      setQuizProgress(state.i / questions.length);
      const pics = modeKey === 'call2photo' || modeKey === 'name2photo';
      let prompt;
      const noun = subjectOf(mod).noun || 'bird'; // "bird" / "frog"
      if (modeKey === 'photo2name') prompt = `<img class="main" src="${esc(pickPhoto(q))}" alt="Photo"><div class="q">${esc(q.ask || `Which ${noun} is this?`)}</div>`;
      else if (modeKey === 'name2photo') prompt = `<div class="hint">${q.kind ? 'Tap the photo that shows' : 'Tap the photo of the'}</div><div class="big-name">${esc(q.name)}</div>`;
      else prompt = `${playBtnHtml('playQ', '', true)}<div class="q">${modeKey === 'call2photo' ? `Tap the ${noun} that makes this call` : 'Whose call is this?'}</div><div class="hint">Tap the button to play it again</div>`;
      const optHtml = opts.map((o, k) => pics
        ? `<button class="opt" data-id="${esc(o.id)}" aria-label="Option ${k + 1}"><img src="${esc(o.photo)}" alt=""><span class="cap"></span></button>`
        : `<button class="opt" data-id="${esc(o.id)}"><span class="k">${'ABCD'[k]}</span><span>${esc(o.name)}</span></button>`).join('');
      show(`<div class="card prompt">${prompt}</div><div class="options ${pics ? 'pics' : 'text'}">${optHtml}</div>`);
      document.querySelectorAll('.sheet').forEach(s => s.remove());
      const pb = $('playQ');
      if (pb) { pb.addEventListener('click', () => playCall(q.call, pb)); playCall(q.call, pb); }
      preloadCall(questions[state.i + 1]); // start loading the next question's call now, so it plays instantly
      const buttons = [...view.querySelectorAll('.opt')];
      buttons.forEach(b => b.addEventListener('click', () => answer(q, b.dataset.id, buttons, opts, pics)));
      keyHandler = e => {
        const k = { 1: 0, 2: 1, 3: 2, 4: 3, a: 0, b: 1, c: 2, d: 3 }[e.key.toLowerCase()];
        if (k != null && buttons[k] && !buttons[0].disabled) buttons[k].click();
        else if (e.key.toLowerCase() === 'r' && pb) playCall(q.call, pb);
      };
    }

    // Manual question: the right answer + the sheet's wrong answers, shuffled.
    function askText(q) {
      const opts = shuffle([{ id: q.id, name: q.a }].concat(q.w.map((w, k) => ({ id: q.id + '~' + k, name: w }))));
      topRight.textContent = `${state.i + 1} / ${questions.length}`;
      setQuizProgress(state.i / questions.length);
      show(`<div class="card prompt qprompt">
          <div class="qmeta">${esc(q.group || '')}${q.draft ? ' <span class="draft">Draft</span>' : ''}</div>
          <div class="qtext">${esc(q.q)}</div></div>
        <div class="options text one">${opts.map((o, k) => `<button class="opt" data-id="${esc(o.id)}"><span class="k">${'ABCD'[k]}</span><span>${esc(o.name)}</span></button>`).join('')}</div>`);
      document.querySelectorAll('.sheet').forEach(s => s.remove());
      const buttons = [...view.querySelectorAll('.opt')];
      buttons.forEach(b => b.addEventListener('click', () => answer(q, b.dataset.id, buttons, opts, false)));
      keyHandler = e => {
        const k = { 1: 0, 2: 1, 3: 2, 4: 3, a: 0, b: 1, c: 2, d: 3 }[e.key.toLowerCase()];
        if (k != null && buttons[k] && !buttons[0].disabled) buttons[k].click();
      };
    }

    function answer(q, chosenId, buttons, opts, pics) {
      view.dataset.dirty = '1';
      const correct = chosenId === q.id;
      record(mod.id, q.id, correct);
      if (correct) state.score++; else { state.missed.push({ item: q, chose: opts.find(o => o.id === chosenId) }); if (navigator.vibrate) navigator.vibrate(60); }
      buttons.forEach(b => {
        b.disabled = true;
        if (b.dataset.id === q.id) b.classList.add('right');
        else if (b.dataset.id === chosenId) b.classList.add('wrong');
        else b.classList.add('dim');
        if (pics) b.querySelector('.cap').textContent = opts.find(o => o.id === b.dataset.id).name;
      });
      setQuizProgress((state.i + 1) / questions.length);
      const last = state.i === questions.length - 1;
      const img = q.photo && modeKey !== 'photo2name' && !pics ? `<img src="${esc(q.photo)}" alt="">` : '';
      const hear = q.call && (modeKey === 'photo2name' || modeKey === 'name2photo') ? playBtnHtml('fbPlay', 'Hear call') : '';
      const ansLine = modeKey === 'mcq' ? (correct ? esc(q.a) : 'Answer: ' + esc(q.a)) : (correct ? esc(q.name) : 'It is the ' + esc(q.name));
      const explain = modeKey === 'mcq' && (q.ex || q.page) ? `<div class="explain">${esc(q.ex || '')}${q.page ? ` <span class="pg">Manual p.${esc(q.page)}</span>` : ''}</div>` : '';
      const s = sheet(`<div class="verdict"><div class="mark">${icon(correct ? 'check' : 'x')}</div>
          <div class="msg"><strong>${correct ? pickPraise() : 'Not quite'}</strong><span class="ans">${ansLine}</span></div>${img}</div>${explain}
        <div class="actions">${hear}<button class="btn" id="next">${last ? 'See results' : 'Next'}</button></div>`, correct ? 'good' : 'bad');
      const fp = s.querySelector('#fbPlay');
      if (fp) fp.addEventListener('click', () => playCall(q.call, fp));
      const nx = s.querySelector('#next');
      if (usingKeyboard) nx.focus({ preventScroll: true });
      const advance = () => { stopAudio(); state.i++; last ? results() : ask(); };
      nx.addEventListener('click', advance);
      keyHandler = e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); advance(); }
        else if (e.key.toLowerCase() === 'r' && q.call) playCall(q.call, $('playQ') || fp);
      };
    }

    function results() {
      document.querySelectorAll('.sheet').forEach(s => s.remove());
      view.dataset.dirty = '';
      chrome({ focus: true, back: homeOf(mod), title: 'Results' });
      const p = pct(state.score, questions.length);
      const msg = p === 100 ? 'Perfect round!' : p >= 80 ? 'Great work!' : p >= 50 ? 'Getting there - keep practising.' : 'Keep at it - try the flashcards first.';
      const C = 2 * Math.PI * 64;
      const list = state.missed.map((m, k) => modeKey === 'mcq'
        ? `<li class="qreview"><div class="nm"><span class="qq">${esc(m.item.q)}</span>${esc(m.item.a)}<span class="yours">You chose: ${esc(m.chose ? m.chose.name : '-')}</span>${pageLink(m.item.page)}</div></li>`
        : `<li>${m.item.photo ? `<img src="${esc(m.item.photo)}" alt="">` : `<div class="ph">${icon('sound')}</div>`}
        <div class="nm">${esc(m.item.name)}<span class="yours">You chose: ${esc(m.chose ? m.chose.name : '-')}</span></div>
        ${m.item.call ? `<button class="mini-play" data-call="${esc(m.item.call)}" data-label="Play"><span class="pi">${icon('play')}</span><span class="lbl">Play</span></button>` : ''}</li>`).join('');
      show(`<div class="card result">
          <div class="ring"><svg viewBox="0 0 150 150"><circle cx="75" cy="75" r="64" fill="none" stroke="var(--line)" stroke-width="12"/>
            <circle cx="75" cy="75" r="64" fill="none" stroke="${p >= 50 ? 'var(--good)' : 'var(--accent)'}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - p / 100)}"/></svg>
            <div class="pct">${p}%</div></div>
          <div class="score-line">${state.score} of ${questions.length} correct &middot; ${esc(MODES[modeKey].title)}</div>
          <div class="msg">${msg}</div></div>
        <div class="btn-stack">
          ${state.missed.length ? `<button class="btn" id="again">${state.missed.length === 1 ? 'Practise the one I missed' : `Practise the ${state.missed.length} I missed`}</button>` : ''}
          <button class="btn ${state.missed.length ? 'ghost' : ''}" id="new">New round</button>
          <button class="btn ghost" id="done">Back to ${esc(subjectOf(mod).title)}</button>
          <a class="btn ghost" href="#/submit">${icon('check')} Finished? Submit my progress</a></div>
        ${list ? `<div class="section-title">To review</div><ul class="card review">${list}</ul>` : ''}`);
      const a = $('again');
      if (a) a.addEventListener('click', () => { reviewItems = state.missed.map(m => m.item); go(`#/m/${mod.id}/quiz/${modeKey}/review`); });
      $('new').addEventListener('click', () => go(`#/m/${mod.id}/quiz/${modeKey}`));
      $('done').addEventListener('click', () => go(homeOf(mod)));
      view.querySelectorAll('[data-call]').forEach(b => b.addEventListener('click', () => playCall(b.dataset.call, b)));
    }
    ask();
  }
  const PRAISE = ['Correct!', 'Well done!', 'Spot on!', 'Nice one!', 'Great!'];
  const pickPraise = () => PRAISE[Math.floor(Math.random() * PRAISE.length)];

  // ---------- flashcards ----------
  function startFlash(mod, callCards) {
    const isCallMod = callCards || mod.id === subjectOf(mod).calls;
    const cardTitle = isQ(mod) ? 'Question cards' : isCallMod ? 'Call cards' : 'Photo cards';
    chrome({ focus: true, back: homeOf(mod), title: cardTitle, progress: true });
    const pool = isCallMod ? scopedItems(mod).filter(i => i.call) : scopedItems(mod);
    let deck = pickItems(mod, pool, settings.length || pool.length).map(i => Object.assign({}, i));
    let seen = 0, known = 0;
    const total = deck.length;
    function card() {
      if (!deck.length) {
        document.querySelectorAll('.sheet').forEach(s => s.remove());
        view.dataset.dirty = '';
        chrome({ focus: true, back: homeOf(mod), title: cardTitle });
        show(`<div class="card result"><div class="big-name">${known} / ${total}</div><div class="score-line">cards you knew first time</div></div>
          <div class="btn-stack"><button class="btn" id="new">Another deck</button><button class="btn ghost" id="done">Back to ${esc(subjectOf(mod).title)}</button></div>`);
        $('new').addEventListener('click', () => startFlash(mod, callCards));
        $('done').addEventListener('click', () => go(homeOf(mod)));
        return;
      }
      const c = deck[0];
      topRight.textContent = `${Math.min(seen + 1, total)} / ${total}`;
      setQuizProgress(seen / total);
      const soundFront = isCallMod || !c.photo; // call cards: listen first, photo on the back
      const cph = pickPhoto(c);
      if (c.q) { textCard(c); return; }
      const front = soundFront
        ? `${playBtnHtml('fPlay', '', true)}<div class="hint">Whose call is this? Tap the card to check.</div>`
        : `<img src="${esc(cph)}" alt="Photo"><div class="hint">${esc(c.ask || `Which ${subjectOf(mod).noun || 'species'} is this?`)} Tap the card to check.</div>`;
      const back = `${c.photo ? `<img src="${esc(cph)}" alt="">` : ''}<div class="big-name">${esc(c.name)}</div>
        <div class="small" style="margin-bottom:12px">${esc(c.group || '')}</div>
        ${c.call ? playBtnHtml('bPlay', 'Play call') : (subjectOf(mod).calls ? '<div class="small">No call recording in the library</div>' : '')}
        ${infoFor(c.name, mod) && infoFor(c.name, mod).titbit ? `<div class="titbit small-tb">${esc(infoFor(c.name, mod).titbit)}</div>` : ''}`;
      show(`<div class="flash" id="flash"><div class="flash-inner"><div class="card face front">${front}</div><div class="card face back">${back}</div></div></div>`);
      const flash = $('flash');
      const fp = $('fPlay'), bp = $('bPlay');
      if (fp) { fp.addEventListener('click', () => playCall(c.call, fp)); playCall(c.call, fp); }
      preloadCall(deck[1]);
      if (bp) bp.addEventListener('click', () => playCall(c.call, bp));
      let flipped = false;
      const showGrade = () => {
        const s = sheet(`<div class="grade"><button class="btn again" id="gAgain">${icon('x')} Again</button><button class="btn know" id="gKnow">${icon('check')} I knew it</button></div>`);
        s.querySelector('#gAgain').addEventListener('click', () => mark(false));
        s.querySelector('#gKnow').addEventListener('click', () => mark(true));
      };
      const showReveal = () => {
        const s = sheet(`<button class="btn block" id="reveal">Show answer</button>`);
        s.querySelector('#reveal').addEventListener('click', flip);
      };
      function flip() { flipped = !flipped; flash.classList.toggle('flipped', flipped); if (flipped) showGrade(); else showReveal(); }
      flash.addEventListener('click', e => { if (!e.target.closest('button')) flip(); });
      showReveal();
      const mark = ok => markCard(c, ok);
      keyHandler = e => {
        if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); }
        else if (flipped && (e.key === '1' || e.key === 'ArrowLeft')) mark(false);
        else if (flipped && (e.key === '2' || e.key === 'ArrowRight')) mark(true);
        else if (e.key.toLowerCase() === 'r' && c.call) playCall(c.call, fp || bp);
      };
    }
    function markCard(c, ok) {
      view.dataset.dirty = '1';
      stopAudio();
      if (!c._seen) { record(mod.id, c.id, ok); seen++; if (ok) known++; c._seen = true; }
      deck.shift();
      if (!ok) deck.splice(Math.min(deck.length, 3), 0, c); // comes back in a few cards
      card();
    }
    // Manual question flashcard: question on the front, answer + explanation on the back
    function textCard(c) {
      show(`<div class="flash" id="flash"><div class="flash-inner">
          <div class="card face front qface"><div class="qmeta">${esc(c.group || '')}</div><div class="qtext">${esc(c.q)}</div><div class="hint">Think of your answer, then tap the card.</div></div>
          <div class="card face back qface"><div class="qmeta">Answer</div><div class="big-name">${esc(c.a)}</div>
            ${c.ex ? `<div class="explain">${esc(c.ex)}</div>` : ''}${c.page ? `<div class="small" style="margin-top:8px">${pageLink(c.page)}</div>` : ''}</div>
        </div></div>`);
      const flash = $('flash');
      let flipped = false;
      const showGrade = () => {
        const s = sheet(`<div class="grade"><button class="btn again" id="gAgain">${icon('x')} Again</button><button class="btn know" id="gKnow">${icon('check')} I knew it</button></div>`);
        s.querySelector('#gAgain').addEventListener('click', () => markCard(c, false));
        s.querySelector('#gKnow').addEventListener('click', () => markCard(c, true));
      };
      const showReveal = () => { const s = sheet(`<button class="btn block" id="reveal">Show answer</button>`); s.querySelector('#reveal').addEventListener('click', flip); };
      function flip() { flipped = !flipped; flash.classList.toggle('flipped', flipped); if (flipped) showGrade(); else showReveal(); }
      flash.addEventListener('click', e => { if (!e.target.closest('a')) flip(); });
      showReveal();
      keyHandler = e => {
        if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); }
        else if (flipped && (e.key === '1' || e.key === 'ArrowLeft')) markCard(c, false);
        else if (flipped && (e.key === '2' || e.key === 'ArrowRight')) markCard(c, true);
      };
    }
    card();
  }

  // ---------- browse ----------
  function renderBrowse(mod) {
    const subj = subjectOf(mod);
    chrome({ tab: 'home', back: homeOf(mod), title: isQ(mod) ? 'Study list' : 'Browse ' + subj.title.toLowerCase() });
    if (isQ(mod)) return renderStudyList(mod);
    const items = scopedItems(mod).slice().sort((a, b) => a.name.localeCompare(b.name));
    show(`<div class="search-wrap" style="position:sticky">${icon('search')}<input class="search" id="q" type="search" placeholder="Search ${items.length} ${esc(subj.title.toLowerCase())}" autocomplete="off" aria-label="Search"></div>
      <div class="grid" id="grid"></div>
      <p class="small" style="margin:16px 4px 0">Tap a photo for facts. Missing a species, or have a better photo? <a href="#/photo/${mod.id}">Share a photo</a>.</p>`);
    const grid = $('grid');
    function draw(filter) {
      const f = (filter || '').toLowerCase();
      const list = items.filter(i => !f || i.name.toLowerCase().includes(f) || (i.group || '').toLowerCase().includes(f));
      grid.innerHTML = list.map(i => {
        const box = rec(mod.id, i.id).box;
        const dots = [0, 1, 2].map(k => `<i class="${k < box ? 'on' : ''}"></i>`).join('');
        return `<div class="card tile"><a class="tile-link" href="#/m/${mod.id}/sp/${esc(i.id)}" aria-label="About the ${esc(i.name)}">${i.photo ? `<img loading="lazy" src="${esc(i.photo)}" alt="">` : `<div class="ph">${icon('sound')}</div>`}
          ${infoFor(i.name, mod) ? `<span class="info-dot" aria-hidden="true">i</span>` : ''}
          <div class="nm">${esc(i.name)}</div></a>
          <div class="row"><span class="dots" title="Progress">${dots}</span>
          ${i.call ? `<button class="mini-play" data-call="${esc(i.call)}" data-label="Play" aria-label="Play call of ${esc(i.name)}"><span class="pi">${icon('play')}</span><span class="lbl">Play</span></button>` : ''}</div></div>`;
      }).join('') || '<p class="empty">Nothing matches your search.</p>';
      grid.querySelectorAll('[data-call]').forEach(b => b.addEventListener('click', () => playCall(b.dataset.call, b)));
    }
    const q = $('q');
    q.value = browseFilter[mod.id] || '';
    q.addEventListener('input', e => { browseFilter[mod.id] = e.target.value; draw(e.target.value); });
    draw(q.value);
  }
  const browseFilter = {};

  // ---------- species page (tap a tile in Browse) ----------
  const INFO = DATA.info || {};
  const infoFor = (name, mod) => { const s = mod && subjectOf(mod); return (s && INFO[s.title + '|' + name]) || INFO[name]; };
  const FACTS = [['size', 'Size'], ['habitat', 'Where it lives'], ['food', 'Food'], ['breeding', 'Breeding']];
  function renderSpecies(mod, id) {
    const subj = subjectOf(mod);
    const items = scopedItems(mod).slice().sort((a, b) => a.name.localeCompare(b.name));
    const k = items.findIndex(i => i.id === id);
    const it = k >= 0 ? items[k] : mod.items.find(i => i.id === id);
    const info = infoFor(it.name, mod);
    chrome({ tab: 'home', back: `#/m/${mod.id}/browse`, title: it.name });
    const nav = (j, dir) => j >= 0 && j < items.length ? `<a class="btn ghost sp-nav ${dir > 0 ? 'nx' : ''}" href="#/m/${mod.id}/sp/${esc(items[j].id)}">${dir < 0 ? '&lsaquo; ' : ''}${esc(items[j].name)}${dir > 0 ? ' &rsaquo;' : ''}</a>` : '<span></span>';
    const LABELS = { plants: { size: 'Size and form', food: 'Uses', breeding: 'Flowers and fruit' },
      astronomy: { size: 'What it is', habitat: 'Where and when to look', food: 'How to find it', breeding: 'Stories and beliefs' } };
    ['geology', 'weather-and-climate', 'ecology', 'tourism-and-legislation'].forEach(k => { LABELS[k] = { size: 'What it is', habitat: k === 'tourism-and-legislation' ? 'Where it is' : 'Where to see it', food: 'Why it matters', breeding: 'Guide tip' }; });
    const label = (f, l) => (LABELS[subj.id] || {})[f] || l;
    const facts = info ? FACTS.filter(([f]) => info[f]).map(([f, l]) => `<div class="fact"><div class="fl">${label(f, l)}</div><div class="fv">${esc(info[f])}</div></div>`).join('') : '';
    show(`<div class="card species">
        ${(() => { const ph = allPhotos(it); if (!ph.length) return '';
          // the whole photo always shows (portrait photos too); a blurred copy fills the sides
          const fig = (p, k) => `<figure class="sp-fig" style="--bg:url('${esc(p.photo)}')"><img class="sp-photo" src="${esc(p.photo)}" alt="${esc(it.name)}${p.label ? ' - ' + esc(p.label) : ''}"${k ? ' loading="lazy"' : ''}>${p.label ? `<figcaption>${esc(p.label)}</figcaption>` : ''}</figure>`;
          if (ph.length === 1) return fig(ph[0], 0);
          return `<div class="sp-gal-wrap"><div class="sp-gallery" id="spGal">${ph.map(fig).join('')}</div>
            <button class="gal-btn prev" id="galPrev" aria-label="Previous photo" hidden>${icon('left')}</button><button class="gal-btn next" id="galNext" aria-label="Next photo">${icon('right')}</button>
            <div class="sp-dots" id="spDots">${ph.map((p, k) => `<i class="${k ? '' : 'on'}"></i>`).join('')}</div></div>`; })()}
        <div class="sp-body">
          <h1 class="sp-name">${esc(it.name)}</h1>
          ${it.group ? `<div class="small">${esc(it.group)}${it.sci ? ` &middot; <i>${esc(it.sci)}</i>` : ''}</div>` : ''}
          ${it.call ? `<div style="margin-top:12px">${playBtnHtml('spPlay', 'Play call')}</div>` : ''}
          ${info && info.titbit ? `<div class="titbit"><div class="fl">Did you know?</div>${esc(info.titbit)}</div>` : ''}
          ${facts ? `<div class="facts">${facts}</div>` : ''}
          ${!info ? `<p class="small" style="margin-top:14px">No fact card for this ${esc(subj.noun || 'species')} yet.</p>` : ''}
          ${info && info.draft ? `<p class="small draft-note"><span class="draft">Draft</span> Facts still being checked by AGA trainers.</p>` : ''}
          <p class="small credit" id="spCredit"></p>
          <button class="btn block" style="margin-top:14px" id="sawIt">${icon('eye')} I saw this</button>
          <a class="btn ghost block" style="margin-top:10px" href="#/photo/${mod.id}/${esc(it.id)}">${icon('camera')} ${it.photo ? 'Send a better photo' : 'Send a photo'}</a>
        </div></div>
      ${k >= 0 ? `<div class="sp-pager">${nav(k - 1, -1)}${nav(k + 1, 1)}</div>` : ''}`);
    const b = $('spPlay');
    if (b) b.addEventListener('click', () => playCall(it.call, b));
    const ph = allPhotos(it), credit = k => { const p = ph[k]; const el = $('spCredit'); if (!el) return; el.innerHTML = p && p.credit ? `Photo${ph.length > 1 ? ` ${k + 1} of ${ph.length}` : ''}: ${esc(p.credit)}${p.license && p.license !== 'AGA' ? ` (${esc(p.license)})` : ''}${p.src ? ` &middot; <a href="${esc(p.src)}" target="_blank" rel="noopener">source</a>` : ''}` : (ph.length > 1 ? `Photo ${k + 1} of ${ph.length}` : ''); };
    credit(0);
    const gal = $('spGal');
    if (gal) {
      const at = () => Math.round(gal.scrollLeft / gal.clientWidth);
      const to = k => gal.scrollTo({ left: Math.max(0, Math.min(ph.length - 1, k)) * gal.clientWidth, behavior: 'smooth' });
      gal.addEventListener('scroll', () => { const k = at(); credit(k); $('spDots').querySelectorAll('i').forEach((d, j) => d.classList.toggle('on', j === k));
        $('galPrev').hidden = k === 0; $('galNext').hidden = k >= ph.length - 1; }, { passive: true });
      $('galPrev').addEventListener('click', () => to(at() - 1));
      $('galNext').addEventListener('click', () => to(at() + 1));
      $('spDots').querySelectorAll('i').forEach((d, j) => d.addEventListener('click', () => to(j)));
    }
    $('sawIt').addEventListener('click', () => logSighting({ name: it.name, sub: subj.id, subTitle: subj.title, mod: mod.id, id: it.id, photo: it.photo }, settings.camp || 'Kwapa',
      () => { const sb = $('sawIt'); if (sb) { sb.innerHTML = icon('check') + ' Saved to your sightings'; sb.disabled = true; } }));
    keyHandler = e => {
      if (e.key === 'ArrowLeft' && k > 0) go(`#/m/${mod.id}/sp/${items[k - 1].id}`);
      else if (e.key === 'ArrowRight' && k >= 0 && k < items.length - 1) go(`#/m/${mod.id}/sp/${items[k + 1].id}`);
    };
  }

  // Study list for manual questions: grouped by topic, tap a question to show the answer.
  function renderStudyList(mod) {
    const items = scopedItems(mod);
    const groups = [...new Set(items.map(i => i.group || 'General'))];
    show(`<div class="search-wrap" style="position:sticky">${icon('search')}<input class="search" id="q" type="search" placeholder="Search ${items.length} questions" autocomplete="off" aria-label="Search questions"></div>
      <div id="qlist"></div>`);
    const list = $('qlist');
    function draw(filter) {
      const f = (filter || '').toLowerCase();
      list.innerHTML = groups.map(g => {
        const qs = items.filter(i => (i.group || 'General') === g && (!f || (i.q + ' ' + i.a + ' ' + (i.ex || '')).toLowerCase().includes(f)));
        if (!qs.length) return '';
        return `<div class="section-title">${esc(g)}</div><div class="card list">${qs.map(i => `<details class="qa">
            <summary><span>${esc(i.q)}</span>${i.draft ? '<span class="draft">Draft</span>' : ''}</summary>
            <div class="qa-body"><strong>${esc(i.a)}</strong>${i.ex ? `<p>${esc(i.ex)}</p>` : ''}${pageLink(i.page)}</div></details>`).join('')}</div>`;
      }).join('') || '<p class="empty">No questions match your search.</p>';
    }
    $('q').addEventListener('input', e => draw(e.target.value));
    draw('');
  }

  // ---------- progress ----------
  function renderProgress() {
    chrome({ tab: 'progress' });
    let answered = 0, right = 0, mastered = 0, practised = 0, last = 0;
    DATA.modules.forEach(m => Object.values(progress[m.id] || {}).forEach(r => {
      answered += r.right + r.wrong; right += r.right; if (r.right + r.wrong) practised++; if (r.box >= MASTERED) mastered++; if (r.last > last) last = r.last;
    }));
    const modRows = DATA.modules.map(m => {
      const recs = m.items.map(i => ({ i, r: rec(m.id, i.id) }));
      const d = recs.filter(x => x.r.box >= MASTERED).length;
      const pr = recs.filter(x => x.r.right + x.r.wrong > 0).length;
      const weak = recs.filter(x => x.r.wrong > 0 && x.r.box < MASTERED).sort((a, b) => (b.r.wrong - b.r.right) - (a.r.wrong - a.r.right)).slice(0, 10).map(x => x.i);
      const mode = isQ(m) ? 'mcq' : weak.every(i => i.photo) ? 'photo2name' : 'call2name';
      return { m, d, pr, weak, mode };
    });
    const ago = t => { const mins = Math.round((Date.now() - t) / 60000); return mins < 1 ? 'just now' : mins < 60 ? `${mins} min ago` : mins < 1440 ? `${Math.round(mins / 60)} h ago` : `${Math.round(mins / 1440)} days ago`; };
    // group the lists under their subject (Birds, Amphibians)
    const cards = SUBJECTS.map(s => {
      const rows = modRows.filter(x => subjectModIds(s).includes(x.m.id));
      if (!rows.length) return '';
      return `<div class="section-title">${esc(s.title)}</div><div class="card">${rows.map(({ m, d, pr, weak, mode }) => `<div class="pad">
        <h3>${esc(m.short || m.title)}</h3>
        ${progBar(pr, d, m.items.length)}
        <div class="bar-label"><span>${pr} of ${m.items.length} practised &middot; ${d} mastered</span><span>${pct(d, m.items.length)}%</span></div>
        ${weak.length ? `<p style="margin:12px 0 8px">${isQ(m) ? `${plural(weak.length, 'question')} to work on, e.g. "${esc(weak[0].q)}"` : `To work on: ${weak.slice(0, 5).map(i => esc(i.name)).join(', ')}${weak.length > 5 ? '...' : ''}`}</p>
          <button class="btn ghost" data-weak="${m.id}" data-mode="${mode}">Practise these ${weak.length}</button>` : ''}
      </div>`).join('')}</div>`;
    }).join('');
    const st = load(STUDENT_KEY, {});
    const pending = load(QUEUE_KEY, []).length;
    const submitCard = `<a class="card nudge" href="#/submit" style="margin:0 0 14px"><div class="tile-ico">${icon('check')}</div>
      <div><strong>Submit my progress to AGA</strong><span class="small">${pending ? `${pending} submission waiting for signal` : st.lastSent ? `Last submitted ${ago(st.lastSent)}` : 'Send your results to your instructors'}${session.answers ? ` &middot; ${session.answers} new answers` : ''}</span></div>${icon('chev', 'chev')}</a>`;
    show(`<h1>Your progress</h1><p class="sub">${last ? `Last studied ${ago(last)}.` : 'You have not started yet.'}</p>${submitCard}
      <div class="stat-grid four"><div class="card stat"><b>${practised}</b><span>practised</span></div>
        <div class="card stat"><b>${mastered}</b><span>mastered</span></div>
        <div class="card stat"><b>${answered}</b><span>answers</span></div>
        <div class="card stat"><b>${answered ? pct(right, answered) + '%' : '-'}</b><span>accuracy</span></div></div>
      <p class="small" style="margin:10px 4px 0"><span class="legend pr"></span> practised &nbsp; <span class="legend ms"></span> mastered (right 3 times in a row)</p>
      ${cards}
      <div class="card pad" style="margin-top:16px"><h3>Where is my progress saved?</h3>
        <p style="margin:0">On this phone, in this browser. The installed app, Safari/Chrome and links opened inside WhatsApp each keep their own progress - so always study from the same place (the installed app is best).</p></div>
      ${answered ? '<button class="linkish" id="reset">Reset all progress on this device</button>' : ''}
      ${footer()}`);
    view.querySelectorAll('[data-weak]').forEach(b => b.addEventListener('click', () => {
      const r = modRows.find(x => x.m.id === b.dataset.weak);
      reviewItems = r.weak; go(`#/m/${r.m.id}/quiz/${b.dataset.mode}/review`);
    }));
    const rs = $('reset');
    if (rs) rs.addEventListener('click', () => { if (confirm('Reset all your progress on this device? This cannot be undone.')) { progress = {}; save(STORE_KEY, progress); renderProgress(); } });
  }

  // ---------- submit progress ----------
  function progressSummary() {
    let answered = 0, correct = 0, practised = 0, mastered = 0, last = 0;
    const lists = DATA.modules.map(m => {
      let pr = 0, ms = 0;
      m.items.forEach(i => { const r = rec(m.id, i.id); const n = r.right + r.wrong; answered += n; correct += r.right; if (n) { pr++; practised++; } if (r.box >= MASTERED) { ms++; mastered++; } if (r.last > last) last = r.last; });
      return { title: (subjectOf(m).title + ' - ' + (m.short || m.title)), practised: pr, mastered: ms, total: m.items.length };
    }).filter(l => l.practised);
    return { totals: { answered, correct, practised, mastered, last }, lists };
  }
  async function postProgress(payload) {
    const body = JSON.stringify(payload);
    // Only a confirmed {ok:true} from the AGA script counts as sent; anything else is kept and retried later.
    try {
      const r = await fetch(PROGRESS_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body });
      const j = await r.json();
      return j && j.ok ? 'ok' : (j && j.error === 'missing details' ? 'rejected' : 'offline');
    } catch (e) {
      return 'offline';
    }
  }
  async function flushQueue() {
    const q = load(QUEUE_KEY, []);
    if (!q.length || !navigator.onLine) return;
    const left = [];
    for (const p of q) { if ((await postProgress(p)) === 'offline') left.push(p); }
    save(QUEUE_KEY, left);
    if (left.length < q.length) { const st = load(STUDENT_KEY, {}); st.lastSent = Date.now(); save(STUDENT_KEY, st); }
  }
  window.addEventListener('online', () => flushQueue());
  setInterval(() => flushQueue(), 5 * 60 * 1000); // retry waiting submissions every 5 minutes while the app is open
  // ---------- share a photo (students send photos for the Pocket Guide; a trainer approves them first) ----------
  // Shrinks the photo on the phone (max 1600 px, JPEG) before sending, so it uploads quickly on a weak signal.
  function shrinkPhoto(file) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const k = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
        const c = document.createElement('canvas');
        c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(img.src);
        resolve(c.toDataURL('image/jpeg', 0.85));
      };
      img.onerror = () => reject(new Error('not an image'));
      img.src = URL.createObjectURL(file);
    });
  }
  // what a photo shows: listed in the gallery under the photo (same list as the AGA script)
  const PHOTO_LABELS = ['Adult male', 'Adult female', 'Adult', 'Sub-adult', 'Juvenile', 'Young / baby', 'Breeding plumage', 'Non-breeding', 'In flight', 'Close-up', 'Habitat', 'Other'];
  function renderSharePhoto(mod, it) {
    const back = it ? `#/m/${mod.id}/sp/${it.id}` : '#/';
    chrome({ tab: 'home', back, title: 'Share a photo' });
    const st = load(STUDENT_KEY, {});
    show(`<h1>Share a photo</h1>
      <p class="sub">Took a good photo${it ? ` of ${/^[aeiou]/i.test(it.name) ? 'an' : 'a'} ${esc(it.name)}` : ''}? Send it to African Guide Academy. If a trainer approves it, it can be used in the Pocket Guide with your name as the credit.</p>
      ${it && it.photo ? `<div class="card share-now"><img src="${esc(it.photo)}" alt=""><div><strong>${esc(it.name)}</strong><span class="small">Current photo${it.credit ? ` &middot; ${esc(it.credit)}` : ''}</span></div></div>` : ''}
      <form class="card pad form" id="pform">
        ${it ? '' : `<label>What is in the photo? (species name)<input name="species" required maxlength="80" placeholder="e.g. Red lechwe"></label>`}
        <label>Photo<input type="file" name="photo" accept="image/*" required id="pfile"></label>
        <img id="pprev" class="share-prev" alt="" hidden>
        <label>What does it show? (optional)<select name="label"><option value="">Choose...</option>${PHOTO_LABELS.map(l => `<option>${l}</option>`).join('')}</select></label>
        <label>Where was it taken? (optional)<input name="where" maxlength="120" placeholder="e.g. Khwai, Moremi Game Reserve"></label>
        <label>First name(s)<input name="first" required maxlength="80" autocomplete="given-name" value="${esc(st.first || '')}"></label>
        <label>Surname<input name="surname" required maxlength="80" autocomplete="family-name" value="${esc(st.surname || '')}"></label>
        <label>Omang / Passport number (optional, links it to your student profile)<input name="idno" maxlength="40" autocomplete="off" value="${esc(st.idno || '')}"></label>
        <label class="check"><input type="checkbox" name="consent" required> I took this photo myself, and AGA may use it in its study materials with my name as the credit.</label>
        <button class="btn block" type="submit" id="pbtn">${icon('camera')} Send photo</button>
        <p class="small" style="margin:10px 0 0">You need signal to send a photo. Photos are checked by a trainer before they appear in the app.</p>
      </form>`);
    let dataUrl = '';
    $('pfile').addEventListener('change', async e => {
      const f = e.target.files[0]; const prev = $('pprev');
      if (!f) { prev.hidden = true; dataUrl = ''; return; }
      try { dataUrl = await shrinkPhoto(f); prev.src = dataUrl; prev.hidden = false; }
      catch (x) { dataUrl = ''; prev.hidden = true; alert('That file could not be opened as a photo. Please choose a JPG or PNG photo.'); }
    });
    $('pform').addEventListener('submit', async e => {
      e.preventDefault();
      const f = new FormData(e.target);
      const first = String(f.get('first')).trim(), surname = String(f.get('surname')).trim(), idno = String(f.get('idno') || '').trim();
      const species = it ? it.name : String(f.get('species') || '').trim();
      if (!dataUrl) { alert('Please choose a photo first.'); return; }
      if (!navigator.onLine) { alert('No signal right now. Please send the photo when you are back online.'); return; }
      Object.assign(st, { first, surname }); if (idno) st.idno = idno; save(STUDENT_KEY, st);
      const btn = $('pbtn'); btn.disabled = true; btn.textContent = 'Sending...';
      const payload = { app: 'aga-study', type: 'photo', version: DATA.generated, device: deviceId(), first, surname, idno, species,
        sci: it && it.sci || '', module: mod ? mod.id : '', itemId: it ? it.id : '', where: String(f.get('where') || '').trim(), label: String(f.get('label') || ''),
        consent: true, mime: 'image/jpeg', image: dataUrl.split(',')[1] };
      const res = await postProgress(payload);
      if (res === 'ok') {
        show(`<div class="card pad done-card"><span class="done">${icon('check')} Photo sent - thank you, ${esc(first)}!</span>
          <p class="small" style="margin:8px 0 0">A trainer will look at it. If it is approved, it will appear in the Pocket Guide with your name.</p></div>
          <div class="btn-stack"><a class="btn" href="${back}">Done</a><button class="btn ghost" id="another">Send another photo</button></div>`);
        $('another').addEventListener('click', () => renderSharePhoto(mod, it));
      } else {
        btn.disabled = false; btn.innerHTML = icon('camera') + ' Send photo';
        alert(res === 'offline' ? 'Could not reach AGA. Please check your signal and try again.' : 'Sorry, the photo was not accepted. Please check your details and try again.');
      }
    });
  }

  // ---------- mixed quizzes: exam practice and weak-spot review ----------
  // A question is { mod, item, mode } with mode mcq (manual), photo2name (photo) or call2name (call only).
  const EXAMS_KEY = 'aga-study-exams-v1';
  const modeFor = item => item.q ? 'mcq' : item.photo ? 'photo2name' : item.call ? 'call2name' : null;
  function runMixed(o) { // o: { title, back, questions, exam (no feedback until the end), seconds (time limit), onDone(result) }
    const qs = o.questions;
    if (!qs.length) { show(`<p class="empty">${o.empty || 'Nothing to practise here yet.'}</p>`); return; }
    chrome({ focus: true, back: o.back, title: o.title, progress: true });
    const st = { i: 0, score: 0, answers: [], start: Date.now() };
    let timer = null;
    const left = () => Math.max(0, o.seconds - Math.round((Date.now() - st.start) / 1000));
    const clock = () => { const s = left(); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
    if (o.seconds) timer = setInterval(() => {
      if (!document.body.contains(view) || !inFocus()) { clearInterval(timer); return; }
      topRight.textContent = `${st.i + 1}/${qs.length} · ${clock()}`;
      if (left() <= 0) { clearInterval(timer); finish(true); }
    }, 1000);
    function ask() {
      const { mod, item: q, mode } = qs[st.i];
      topRight.textContent = `${st.i + 1}/${qs.length}${o.seconds ? ' · ' + clock() : ''}`;
      setQuizProgress(st.i / qs.length);
      document.querySelectorAll('.sheet').forEach(s => s.remove());
      const subj = subjectOf(mod);
      let opts, prompt;
      if (mode === 'mcq') {
        opts = shuffle([{ id: q.id, name: q.a }].concat(q.w.map((w, k) => ({ id: q.id + '~' + k, name: w }))));
        prompt = `<div class="card prompt qprompt"><div class="qmeta">${esc(subj.title)}${q.group ? ' · ' + esc(q.group) : ''}</div><div class="qtext">${esc(q.q)}</div></div>`;
      } else {
        const pool = mod.items.filter(MODES[mode].needs);
        opts = shuffle([q].concat(distractors(q, pool, 3)));
        prompt = mode === 'photo2name'
          ? `<div class="card prompt"><img class="main" src="${esc(pickPhoto(q))}" alt="Photo"><div class="q">${esc(q.ask || `Which ${subj.noun || 'species'} is this?`)}</div></div>`
          : `<div class="card prompt">${playBtnHtml('playQ', '', true)}<div class="q">Whose call is this?</div></div>`;
      }
      show(`${prompt}<div class="options text${mode === 'mcq' ? ' one' : ''}">${opts.map((x, k) => `<button class="opt" data-id="${esc(x.id)}"><span class="k">${'ABCD'[k]}</span><span>${esc(x.name)}</span></button>`).join('')}</div>`);
      const pb = $('playQ'); if (pb) { pb.addEventListener('click', () => playCall(q.call, pb)); playCall(q.call, pb); }
      const buttons = [...view.querySelectorAll('.opt')];
      buttons.forEach(b => b.addEventListener('click', () => answer(b.dataset.id, buttons, opts)));
      keyHandler = e => { const k = { 1: 0, 2: 1, 3: 2, 4: 3, a: 0, b: 1, c: 2, d: 3 }[e.key.toLowerCase()]; if (k != null && buttons[k] && !buttons[0].disabled) buttons[k].click(); };
    }
    function answer(chosen, buttons, opts) {
      view.dataset.dirty = '1';
      const { mod, item: q, mode } = qs[st.i];
      const ok = chosen === q.id;
      record(mod.id, q.id, ok);
      if (ok) st.score++;
      st.answers.push({ k: st.i, ok, chose: (opts.find(x => x.id === chosen) || {}).name });
      buttons.forEach(b => { b.disabled = true; });
      const last = st.i === qs.length - 1;
      const next = () => { stopAudio(); st.i++; last ? finish(false) : ask(); };
      if (o.exam) { // exam: no right/wrong shown until the end
        buttons.find(b => b.dataset.id === chosen).classList.add('picked');
        setTimeout(next, 250);
        return;
      }
      buttons.forEach(b => { if (b.dataset.id === q.id) b.classList.add('right'); else if (b.dataset.id === chosen) b.classList.add('wrong'); else b.classList.add('dim'); });
      const ans = mode === 'mcq' ? q.a : q.name;
      const s = sheet(`<div class="verdict"><div class="mark">${icon(ok ? 'check' : 'x')}</div><div class="msg"><strong>${ok ? pickPraise() : 'Not quite'}</strong><span class="ans">${ok ? esc(ans) : 'Answer: ' + esc(ans)}</span></div></div>
        ${mode === 'mcq' && (q.ex || q.page) ? `<div class="explain">${esc(q.ex || '')} ${pageLink(q.page)}</div>` : ''}
        <div class="actions"><button class="btn" id="next">${last ? 'See results' : 'Next'}</button></div>`, ok ? 'good' : 'bad');
      s.querySelector('#next').addEventListener('click', next);
      keyHandler = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); next(); } };
    }
    function finish(timeUp) {
      if (timer) clearInterval(timer);
      document.querySelectorAll('.sheet').forEach(s => s.remove());
      view.dataset.dirty = '';
      chrome({ focus: true, back: o.back, title: 'Results' });
      const done = st.answers.length, secs = Math.round((Date.now() - st.start) / 1000);
      const by = {};
      st.answers.forEach(a => { const t = subjectOf(qs[a.k].mod).title; by[t] = by[t] || [0, 0]; by[t][1]++; if (a.ok) by[t][0]++; });
      qs.slice(done).forEach(x => { const t = subjectOf(x.mod).title; by[t] = by[t] || [0, 0]; by[t][1]++; }); // unanswered count as wrong
      const p = pct(st.score, qs.length);
      const result = { date: Date.now(), n: qs.length, score: st.score, secs, timeUp, by };
      if (o.onDone) o.onDone(result);
      const wrong = st.answers.filter(a => !a.ok).map(a => {
        const { item: q, mode } = qs[a.k];
        return `<li class="qreview"><div class="nm"><span class="qq">${mode === 'mcq' ? esc(q.q) : (mode === 'photo2name' ? `<img src="${esc(q.photo)}" alt="" style="width:64px;height:48px;object-fit:cover;border-radius:6px;vertical-align:middle;margin-right:8px">Photo` : 'Call')}</span>${esc(mode === 'mcq' ? q.a : q.name)}<span class="yours">You chose: ${esc(a.chose || '-')}</span>${mode === 'mcq' ? pageLink(q.page) : ''}</div></li>`;
      }).join('');
      show(`<div class="card result"><div class="big-name">${p}%</div>
          <div class="score-line">${st.score} of ${qs.length} correct${o.seconds ? ` · ${Math.floor(secs / 60)} min ${secs % 60} s` : ''}</div>
          ${timeUp ? `<div class="msg">Time is up - ${qs.length - done} question${qs.length - done === 1 ? '' : 's'} not answered.</div>` : `<div class="msg">${p >= 75 ? 'Exam ready - well done!' : p >= 50 ? 'Getting there - review the ones you missed.' : 'Keep studying - use Weak spots to practise what you missed.'}</div>`}</div>
        <div class="section-title">By subject</div>
        <div class="card pad">${Object.entries(by).map(([t, [r, n]]) => `<div class="setting-row"><span>${esc(t)}</span><strong>${r}/${n} (${pct(r, n)}%)</strong></div>`).join('')}</div>
        <div class="btn-stack"><a class="btn" href="${o.back}">Done</a><a class="btn ghost" href="#/submit">${icon('check')} Submit my progress</a></div>
        ${wrong ? `<div class="section-title">To review</div><ul class="card review">${wrong}</ul>` : ''}`);
    }
    ask();
  }

  // Exam practice: a timed, mixed test across the chapters the student picks, with no feedback until the end.
  function renderExam() {
    chrome({ tab: 'home', back: '#/' });
    const subs = SUBJECTS.filter(s => modById(s.manual));
    const ex = load(EXAMS_KEY, { choice: {}, history: [] });
    const ch = Object.assign({ subjects: subs.map(s => s.id), n: 50, mins: 60, photos: true }, ex.choice);
    const hist = ex.history.slice(-5).reverse().map(h => `<div class="setting-row"><span>${new Date(h.date).toLocaleDateString()} · ${h.n} questions</span><strong>${pct(h.score, h.n)}%</strong></div>`).join('');
    show(`<h1>Exam practice</h1>
      <p class="sub">A mixed test like the real exam: questions from the chapters you pick, against the clock. You only see the answers at the end.</p>
      <div class="card pad"><div class="setting-row"><label>Questions</label><div class="seg" id="exN">${[25, 50, 100].map(x => `<button data-v="${x}" aria-pressed="${ch.n === x}">${x}</button>`).join('')}</div></div>
        <div class="setting-row"><label>Time</label><div class="seg" id="exT">${[30, 60, 0].map(x => `<button data-v="${x}" aria-pressed="${ch.mins === x}">${x ? x + ' min' : 'None'}</button>`).join('')}</div></div>
        <label class="check-row"><input type="checkbox" id="exP"${ch.photos ? ' checked' : ''}> Include photo identification (about 1 in 5)</label></div>
      <div class="section-title" style="display:flex;justify-content:space-between;align-items:center">Chapters <button class="linkish" id="exAll">All / none</button></div>
      <div class="card pad chips">${subs.map(s => `<label class="chip"><input type="checkbox" value="${s.id}"${ch.subjects.includes(s.id) ? ' checked' : ''}> ${esc(s.title)}</label>`).join('')}</div>
      <button class="btn block" id="exGo" style="margin-top:14px">${icon('book')} Start exam</button>
      ${hist ? `<div class="section-title">Your last exams</div><div class="card pad">${hist}</div>` : ''}`);
    const seg = (id, key) => view.querySelectorAll(`#${id} button`).forEach(b => b.addEventListener('click', () => { ch[key] = +b.dataset.v; view.querySelectorAll(`#${id} button`).forEach(x => x.setAttribute('aria-pressed', String(x === b))); }));
    seg('exN', 'n'); seg('exT', 'mins');
    $('exAll').addEventListener('click', () => { const boxes = [...view.querySelectorAll('.chips input')]; const on = !boxes.every(b => b.checked); boxes.forEach(b => { b.checked = on; }); });
    $('exGo').addEventListener('click', () => {
      ch.subjects = [...view.querySelectorAll('.chips input:checked')].map(b => b.value);
      ch.photos = $('exP').checked;
      if (!ch.subjects.length) { alert('Pick at least one chapter.'); return; }
      ex.choice = ch; save(EXAMS_KEY, ex);
      const chosen = subs.filter(s => ch.subjects.includes(s.id));
      const nPhoto = ch.photos ? Math.round(ch.n / 5) : 0;
      const photoQs = shuffle(chosen.flatMap(s => { const pm = currentPhotoMod(s); return pm ? pm.items.filter(i => i.photo).map(i => ({ mod: pm, item: i, mode: 'photo2name' })) : []; })).slice(0, nPhoto);
      const manualQs = shuffle(chosen.flatMap(s => modById(s.manual).items.map(i => ({ mod: modById(s.manual), item: i, mode: 'mcq' })))).slice(0, ch.n - photoQs.length);
      runMixed({ title: 'Exam practice', back: '#/exam', exam: true, seconds: ch.mins * 60, questions: shuffle(manualQs.concat(photoQs)),
        onDone: r => { const e = load(EXAMS_KEY, { choice: ch, history: [] }); e.history.push(Object.assign(r, { sent: false })); e.history = e.history.slice(-30); save(EXAMS_KEY, e); } });
    });
  }

  // Weak spots: the questions, photos and calls a student keeps getting wrong, from every subject.
  function weakSpots(max) {
    const out = [];
    DATA.modules.forEach(m => Object.entries(progress[m.id] || {}).forEach(([id, r]) => {
      if (!r.wrong || r.box >= 3) return;
      const item = m.items.find(i => i.id === id), mode = item && modeFor(item);
      if (mode && (mode !== 'call2name' || callOk(item))) out.push({ mod: m, item, mode, w: (r.wrong - (r.right || 0)) * 2 + (3 - r.box) });
    }));
    return out.sort((a, b) => b.w - a.w).slice(0, max);
  }
  function renderWeak() {
    const qs = shuffle(weakSpots(20));
    runMixed({ title: 'Weak spots', back: '#/', questions: qs, empty: 'No weak spots yet - everything you have answered wrong has since been mastered. Keep practising!' });
  }

  // ---------- sightings: a personal list per camp (Kwapa / Kalahari), sent to AGA with the progress ----------
  const SIGHT_KEY = 'aga-study-sightings-v1';
  const CAMPS = ['Kwapa', 'Kalahari', 'Other'];
  let sightings = load(SIGHT_KEY, []);
  const saveSightings = () => save(SIGHT_KEY, sightings);
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  // every species that can be logged: one entry per name, from the photo lists (and frog calls)
  let speciesIndex = null;
  function allSpecies() {
    if (speciesIndex) return speciesIndex;
    const seen = new Map();
    SUBJECTS.forEach(s => {
      const mods = [...(s.photoSets || []).slice().reverse(), s.calls && s.calls !== 'level' ? s.calls : null].map(modById).filter(Boolean);
      mods.forEach(m => m.items.forEach(i => { if (!seen.has(i.name)) seen.set(i.name, { name: i.name, sub: s.id, subTitle: s.title, mod: m.id, id: i.id, photo: i.photo || '' }); }));
    });
    return (speciesIndex = [...seen.values()].sort((a, b) => a.name.localeCompare(b.name)));
  }
  // Anti-poaching / disturbance (the AGA script applies the same rules): rhino and pangolin locations are
  // never recorded; a lion seen with cubs is recorded for AGA but never shown on the live map.
  const NO_LOCATION = /rhino|pangolin/i, HIDE_WITH_YOUNG = /^lion$/i;
  const nowTime = () => { const d = new Date(); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
  const whoKnown = st => st.first && st.surname && normIdno(st.idno).length >= 5;
  const normIdno = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  function logSighting(sp, camp, after) {
    const st = load(STUDENT_KEY, {}), needWho = !whoKnown(st), noLoc = NO_LOCATION.test(sp.name);
    const s = sheet(`<div class="sight-form"><strong>${esc(sp.name)}</strong>
        <div class="seg" id="sCamp">${CAMPS.map(c => `<button data-c="${c}" aria-pressed="${c === camp}">${c}</button>`).join('')}</div>
        <div class="loc-row" id="sLoc">${noLoc ? `${icon('lock')}<span>No location is recorded for ${esc(sp.name.toLowerCase())} (anti-poaching).</span>` : `${icon('pin')}<span>Finding your location...</span>`}</div>
        <div class="two"><label>Date<input type="date" id="sDate" value="${today()}"></label><label>Time<input type="time" id="sTime" value="${nowTime()}"></label></div>
        <label>How many? (optional)<input type="number" id="sN" min="1" inputmode="numeric"></label>
        <label class="check-row"><input type="checkbox" id="sYoung"> With young (cubs, calves, chicks)</label>
        <div class="small" id="sYoungNote" hidden>${icon('lock')} A lion with cubs is kept off the live map. AGA staff still see it.</div>
        <label>Note (optional)<input id="sNote" maxlength="120" placeholder="e.g. at the waterhole, calling at dawn"></label>
        ${needWho ? `<div class="who-box"><div class="small">Share it on the live map: fill this in once. Others see your first name and surname initial only.</div>
          <div class="two"><label>First name<input id="sFirst" autocomplete="given-name" value="${esc(st.first || '')}"></label><label>Surname<input id="sSur" autocomplete="family-name" value="${esc(st.surname || '')}"></label></div>
          <label>Omang / Passport number<input id="sId" autocomplete="off" value="${esc(st.idno || '')}"></label></div>` : ''}
        <div class="actions"><button class="btn ghost" id="sCancel">Cancel</button><button class="btn" id="sSave">${icon('check')} Save sighting</button></div></div>`);
    let c = camp, pos = null, locOff = false;
    const locEl = s.querySelector('#sLoc');
    const showLoc = () => {
      if (noLoc) return;
      if (locOff) { locEl.innerHTML = `${icon('pin')}<span>Saved without a map pin.</span><button class="linkish" id="sLocOn">Add location</button>`; s.querySelector('#sLocOn').addEventListener('click', () => { locOff = false; getLoc(); }); return; }
      if (!pos) return;
      locEl.classList.add('ok');
      locEl.innerHTML = `${icon('pin')}<span>Location added (&plusmn;${Math.round(pos.acc)} m)</span><button class="linkish" id="sLocOff">Remove</button>`;
      s.querySelector('#sLocOff').addEventListener('click', () => { locOff = true; locEl.classList.remove('ok'); showLoc(); });
    };
    const getLoc = () => {
      if (noLoc) return;
      if (!navigator.geolocation) { locEl.innerHTML = `${icon('pin')}<span>This phone can't share its location. The sighting is saved without a map pin.</span>`; return; }
      locEl.innerHTML = `${icon('pin')}<span>Finding your location...</span>`;
      navigator.geolocation.getCurrentPosition(p => { pos = { lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy }; showLoc(); },
        () => { if (!locOff) locEl.innerHTML = `${icon('pin')}<span>Location is off. Allow location for the Pocket Guide to put this on the map.</span><button class="linkish" id="sLocRetry">Try again</button>`;
          const r = s.querySelector('#sLocRetry'); if (r) r.addEventListener('click', getLoc); },
        { enableHighAccuracy: true, timeout: 20000, maximumAge: 120000 });
    };
    getLoc();
    s.querySelectorAll('#sCamp button').forEach(b => b.addEventListener('click', () => { c = b.dataset.c; s.querySelectorAll('#sCamp button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); }));
    s.querySelector('#sYoung').addEventListener('change', e => { s.querySelector('#sYoungNote').hidden = !(e.target.checked && HIDE_WITH_YOUNG.test(sp.name)); });
    s.querySelector('#sCancel').addEventListener('click', () => s.remove());
    s.querySelector('#sSave').addEventListener('click', () => {
      if (needWho) {
        const first = s.querySelector('#sFirst').value.trim(), surname = s.querySelector('#sSur').value.trim(), idno = s.querySelector('#sId').value.trim();
        if (first || surname || idno) {
          if (!first || !surname || normIdno(idno).length < 5) { alert('Please fill in your first name, surname and Omang / passport number, or leave all three empty to keep this sighting on your phone only.'); return; }
          Object.assign(st, { first, surname, idno }); save(STUDENT_KEY, st);
        }
      }
      const loc = !noLoc && !locOff && pos ? { lat: Math.round(pos.lat * 1e5) / 1e5, lng: Math.round(pos.lng * 1e5) / 1e5, acc: Math.round(pos.acc) } : {};
      const x = Object.assign({ k: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), name: sp.name, sub: sp.subTitle, mod: sp.mod, id: sp.id, camp: c,
        date: s.querySelector('#sDate').value || today(), time: s.querySelector('#sTime').value || '', n: +s.querySelector('#sN').value || 0,
        young: s.querySelector('#sYoung').checked, note: s.querySelector('#sNote').value.trim().slice(0, 120), sent: false }, loc);
      sightings.push(x);
      saveSightings(); settings.camp = c; save(SETTINGS_KEY, settings);
      s.remove(); if (after) after();
      sendSightings();
    });
  }
  // ---------- export: the student's sightings list as a PDF (print), a spreadsheet (CSV) or a shared summary ----------
  function exportSheet(camp) {
    const s = sheet(`<div class="sight-form"><strong>Export my sightings</strong>
        <label>Which camp<div class="seg wide" id="eCamp">${['All camps'].concat(CAMPS).map(c => `<button data-c="${c}" aria-pressed="${c === camp}">${c}</button>`).join('')}</div></label>
        <label>Period<div class="seg wide" id="ePer">${[['all', 'All time'], ['30', 'Last 30 days'], ['year', 'This year']].map(([k, l]) => `<button data-p="${k}" aria-pressed="${k === 'all'}">${l}</button>`).join('')}</div></label>
        <div class="ex-btns">
          <button class="btn" id="ePdf">${icon('book')} Save as PDF</button>
          <button class="btn ghost" id="eCsv">${icon('download')} Spreadsheet (CSV)</button>
          <button class="btn ghost" id="eShare">${icon('check')} Share my list</button></div>
        <p class="small" style="margin:0">PDF: choose "Save as PDF" as the printer. The spreadsheet opens in Excel or Google Sheets.</p>
        <div class="actions"><button class="btn ghost" id="eClose">Close</button></div></div>`);
    let c = camp, per = 'all';
    s.querySelectorAll('#eCamp button').forEach(b => b.addEventListener('click', () => { c = b.dataset.c; s.querySelectorAll('#eCamp button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); }));
    s.querySelectorAll('#ePer button').forEach(b => b.addEventListener('click', () => { per = b.dataset.p; s.querySelectorAll('#ePer button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); }));
    s.querySelector('#eClose').addEventListener('click', () => s.remove());
    const pick = () => {
      const from = per === '30' ? new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10) : per === 'year' ? new Date().getFullYear() + '-01-01' : '';
      const list = sightings.filter(x => (c === 'All camps' || x.camp === c) && (!from || x.date >= from)).sort((a, b) => (a.date + (a.time || '')).localeCompare(b.date + (b.time || '')));
      return { list, label: `${c === 'All camps' ? 'All camps' : c}${per === '30' ? ' · last 30 days' : per === 'year' ? ' · ' + new Date().getFullYear() : ''}` };
    };
    const none = () => { alert('No sightings for that camp and period.'); };
    s.querySelector('#ePdf').addEventListener('click', () => { const p = pick(); if (!p.list.length) return none(); s.remove(); printSightings(p.list, p.label); });
    s.querySelector('#eCsv').addEventListener('click', () => {
      const p = pick(); if (!p.list.length) return none();
      const q = v => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`;
      const rows = [['Date', 'Time', 'Species', 'Group', 'Camp', 'How many', 'With young', 'Note', 'Latitude', 'Longitude']]
        .concat(p.list.map(x => [x.date, x.time || '', x.name, x.sub, x.camp, x.n || '', x.young ? 'Yes' : '', x.note || '', x.lat != null ? x.lat : '', x.lng != null ? x.lng : '']));
      const blob = new Blob(['﻿' + rows.map(r => r.map(q).join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `My sightings - ${p.label.replace(/[^\w -]/g, '')}.csv`;
      document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    });
    s.querySelector('#eShare').addEventListener('click', async () => {
      const p = pick(); if (!p.list.length) return none();
      const sp = [...new Set(p.list.map(x => x.name))];
      const text = `I've logged ${sp.length} species (${p.list.length} sightings) at ${p.label} with the African Guide Academy Pocket Guide: ${sp.slice(0, 12).join(', ')}${sp.length > 12 ? ' and more' : ''}.`;
      try { if (navigator.share) await navigator.share({ title: 'My sightings', text, url: 'https://www.guidetrainingcourses.com' }); else { await navigator.clipboard.writeText(text); alert('Copied. Paste it into WhatsApp, Facebook or Instagram.'); } } catch (e) { /* cancelled */ }
    });
  }
  // Printable species list (grouped by subject) in its own print area; the rest of the app is hidden while printing
  function printSightings(list, label) {
    const st = load(STUDENT_KEY, {}), by = new Map();
    list.forEach(x => { const e = by.get(x.name) || { x, n: 0, max: 0, first: x.date, last: x.date, camps: new Set() }; e.n++; e.max = Math.max(e.max, x.n || 0); if (x.date < e.first) e.first = x.date; if (x.date > e.last) e.last = x.date; e.camps.add(x.camp); by.set(x.name, e); });
    const groups = {}; [...by.values()].forEach(e => (groups[e.x.sub] = groups[e.x.sub] || []).push(e));
    const fmt = d => { const t = new Date(d + 'T00:00:00'); return isNaN(t) ? d : t.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); };
    let pa = $('printArea'); if (!pa) { pa = document.createElement('div'); pa.id = 'printArea'; document.body.appendChild(pa); }
    pa.innerHTML = `<div class="pr-head"><img src="brand/logo-colour.png" alt="African Guide Academy"><div><h1>Sightings list</h1>
        <p>${esc([st.first, st.surname].filter(Boolean).join(' ') || 'My sightings')} · ${esc(label)} · ${fmt(list[0].date)} – ${fmt(list[list.length - 1].date)}</p></div></div>
      <div class="pr-stats"><div><b>${by.size}</b>species</div><div><b>${list.length}</b>sightings</div><div><b>${Object.keys(groups).length}</b>groups</div></div>
      ${Object.keys(groups).sort().map(g => `<h2>${esc(g)} <span>${groups[g].length}</span></h2><table><thead><tr><th>Species</th><th>Times seen</th><th>Most at once</th><th>First seen</th><th>Last seen</th><th>Camp</th></tr></thead><tbody>
        ${groups[g].sort((a, b) => a.x.name.localeCompare(b.x.name)).map(e => `<tr><td>${esc(e.x.name)}</td><td>${e.n}</td><td>${e.max || ''}</td><td>${fmt(e.first)}</td><td>${fmt(e.last)}</td><td>${esc([...e.camps].join(', '))}</td></tr>`).join('')}</tbody></table>`).join('')}
      <p class="pr-foot">Logged with the African Guide Academy Pocket Guide · guidetrainingcourses.com</p>`;
    document.body.classList.add('printing');
    const done = () => { document.body.classList.remove('printing'); window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    setTimeout(() => window.print(), 150);
  }
  // Sightings go to AGA the moment they are saved (they show on the live map); with no signal they wait and are retried.
  const sightPayload = x => ({ k: x.k, camp: x.camp, date: x.date, time: x.time || '', name: x.name, sub: x.sub, n: x.n, note: x.note,
    young: !!x.young, lat: x.lat, lng: x.lng, acc: x.acc });
  let sendingSightings = false;
  async function sendSightings() {
    const st = load(STUDENT_KEY, {});
    if (sendingSightings || !navigator.onLine || !whoKnown(st)) return;
    sendingSightings = true;
    try {
      for (const x of sightings.filter(x => !x.sent).slice(0, 25)) {
        const r = await postProgress({ app: 'aga-study', type: 'sighting', version: DATA.generated, device: deviceId(),
          first: st.first, surname: st.surname, idno: st.idno, sighting: sightPayload(x) });
        if (r === 'ok') { x.sent = true; x.live = true; saveSightings(); } else break;
      }
    } finally { sendingSightings = false; }
    if (location.hash === '#/sightings' && !document.querySelector('.sheet')) renderSightings();
  }
  window.addEventListener('online', () => sendSightings());
  setInterval(() => sendSightings(), 3 * 60 * 1000);
  setTimeout(() => sendSightings(), 4000);

  // ---------- live sightings: everyone's sightings of the last 14 days, on a map and in a feed ----------
  const LIVE_KEY = 'aga-study-live-v1';
  let leafletP = null, liveMap = null, liveTimer = null, liveLayer = 'sat';
  function loadLeaflet() {
    if (window.L) return Promise.resolve();
    if (!leafletP) leafletP = new Promise((res, rej) => {
      const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'media/vendor/leaflet/leaflet.css'; document.head.appendChild(css);
      const js = document.createElement('script'); js.src = 'media/vendor/leaflet/leaflet.js'; js.onload = res; js.onerror = () => { leafletP = null; rej(new Error('map')); };
      document.head.appendChild(js);
    });
    return leafletP;
  }
  const SUB_COLOUR = { Birds: '#c06a1a', Mammals: '#6e1e10', Reptiles: '#4d7c3a', Amphibians: '#2b7a78', Arthropods: '#8a5a9e', Plants: '#3f8f4f' };
  const subColour = s => SUB_COLOUR[s] || '#54463d';
  function ago(ts) {
    const m = Math.round((Date.now() - ts) / 60000);
    if (m < 1) return 'just now'; if (m < 60) return `${m} min ago`;
    const h = Math.round(m / 60); if (h < 24) return `${h} h ago`;
    const d = Math.round(h / 24); return d === 1 ? 'yesterday' : `${d} days ago`;
  }
  function renderLive() {
    chrome({ tab: 'sightings' });
    const f = { camp: settings.liveCamp || 'All', sub: '' };
    show(`<h1>Sightings</h1>
      <div class="seg wide" id="sView"><button data-v="mine" aria-pressed="false">My sightings</button><button data-v="live" aria-pressed="true"><span class="live-dot"></span> Live</button></div>
      <div class="live-head"><div><strong>What students are seeing</strong><span class="small" id="lvMeta">Last 14 days</span></div><button class="icon-btn ghost" id="lvRefresh" aria-label="Refresh">${icon('refresh')}</button></div>
      <div class="seg wide" id="lvCamp">${['All'].concat(CAMPS).map(c => `<button data-c="${c}" aria-pressed="${c === f.camp}">${c}</button>`).join('')}</div>
      <div class="chips" id="lvSubs"></div>
      <div class="live-map card" id="lvMapWrap"><div id="lvMap"></div><div class="map-switch"><button data-l="sat">Satellite</button><button data-l="map">Map</button></div></div>
      <div id="lvFeed"><p class="empty">Loading sightings...</p></div>
      <p class="small" style="margin:14px 4px">${icon('lock')} Rhino and pangolin locations are never recorded, and a lion with cubs stays off the map.</p>`);
    view.querySelector('#sView [data-v="mine"]').addEventListener('click', () => go('#/sightings'));
    let data = load(LIVE_KEY, null);
    const draw = () => {
      if (!data) return;
      const all = data.sightings || [];
      const inCamp = all.filter(x => f.camp === 'All' || x.camp === f.camp);
      const subs = [...new Set(inCamp.map(x => x.sub).filter(Boolean))].sort();
      $('lvSubs').innerHTML = `<button class="chip ${f.sub ? '' : 'on'}" data-s="">All (${inCamp.length})</button>` +
        subs.map(s => `<button class="chip ${f.sub === s ? 'on' : ''}" data-s="${esc(s)}"><i style="background:${subColour(s)}"></i>${esc(s)} (${inCamp.filter(x => x.sub === s).length})</button>`).join('');
      $('lvSubs').querySelectorAll('[data-s]').forEach(b => b.addEventListener('click', () => { f.sub = b.dataset.s; draw(); }));
      const list = inCamp.filter(x => !f.sub || x.sub === f.sub);
      $('lvMeta').textContent = `Last 14 days · updated ${ago(data.at)}${navigator.onLine ? '' : ' · offline'}`;
      const photoOf = name => (allSpecies().find(s => s.name === name) || {}).photo || '';
      const linkOf = name => { const s = allSpecies().find(x => x.name === name); return s ? `#/m/${s.mod}/sp/${s.id}` : ''; };
      // feed, grouped by day
      let lastDay = '';
      $('lvFeed').innerHTML = list.length ? `<div class="card sight-list live-feed">${list.slice(0, 150).map((x, k) => {
        const day = x.date === today() ? 'Today' : x.date;
        const head = day !== lastDay ? `<div class="feed-day">${esc(day)}</div>` : ''; lastDay = day;
        const ph = photoOf(x.name);
        return `${head}<button class="sight-row live-row" data-k="${k}">${ph ? `<img src="${esc(ph)}" alt="">` : `<span class="dot" style="background:${subColour(x.sub)}"></span>`}
          <span><span><b>${esc(x.name)}</b>${x.n > 1 ? ` <span class="small">&times;${x.n}</span>` : ''}${x.young ? ' <span class="small">· with young</span>' : ''}</span>
          <span class="small">${esc(x.who)} · ${esc(x.camp)}${x.time ? ' · ' + esc(x.time) : ''}${x.note ? ' · ' + esc(x.note) : ''}</span></span>
          <span class="small live-when">${x.lat != null ? icon('pin') : x.hidden ? icon('lock') : ''}${esc(ago(x.ts))}</span></button>`;
      }).join('')}</div>` : `<p class="empty">No sightings ${f.camp === 'All' ? '' : 'at ' + esc(f.camp) + ' '}in the last 14 days yet. Log one from the My sightings tab.</p>`;
      // map
      if (!window.L || !$('lvMap')) return;
      if (liveMap) { liveMap.remove(); liveMap = null; }
      liveMap = L.map('lvMap', { zoomControl: true, attributionControl: true });
      liveMap.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>');
      const tiles = liveLayer === 'sat'
        ? L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { maxZoom: 18, attribution: 'Imagery &copy; Esri' })
        : L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; OpenStreetMap contributors' });
      tiles.addTo(liveMap);
      view.querySelectorAll('.map-switch button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.l === liveLayer)));
      const pts = [], markers = {};
      list.forEach((x, k) => {
        if (x.lat == null || x.lng == null) return;
        const ph = photoOf(x.name), href = linkOf(x.name);
        const m = L.circleMarker([x.lat, x.lng], { radius: 8, color: '#fff', weight: 2, fillColor: subColour(x.sub), fillOpacity: .95 }).addTo(liveMap)
          .bindPopup(`<div class="pop">${ph ? `<img src="${esc(ph)}" alt="">` : ''}<b>${esc(x.name)}</b>${x.n > 1 ? ' &times;' + x.n : ''}<br><span>${esc(x.who)} · ${esc(x.date)}${x.time ? ' ' + esc(x.time) : ''}</span>${x.note ? `<br><span>${esc(x.note)}</span>` : ''}${href ? `<br><a href="${href}">About the ${esc(x.name.toLowerCase())}</a>` : ''}</div>`);
        markers[k] = m; pts.push([x.lat, x.lng]);
      });
      if (pts.length) liveMap.fitBounds(pts, { padding: [28, 28], maxZoom: 14 }); else liveMap.setView([-20.3, 23.6], 6); // northern Botswana
      // the page may still be settling when the map is made: measure again so every tile loads
      const mapNow = liveMap;
      [150, 600].forEach(ms => setTimeout(() => { if (liveMap === mapNow && document.body.contains(mapNow.getContainer())) mapNow.invalidateSize(); }, ms));
      $('lvFeed').querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => {
        const m = markers[+b.dataset.k];
        if (m) { $('lvMapWrap').scrollIntoView({ behavior: 'smooth', block: 'center' }); liveMap.flyTo(m.getLatLng(), 15, { duration: .6 }); setTimeout(() => m.openPopup(), 650); }
        else { const h = linkOf(list[+b.dataset.k].name); if (h) go(h); }
      }));
    };
    view.querySelectorAll('#lvCamp button').forEach(b => b.addEventListener('click', () => {
      f.camp = b.dataset.c; settings.liveCamp = f.camp; save(SETTINGS_KEY, settings);
      view.querySelectorAll('#lvCamp button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); f.sub = ''; draw();
    }));
    view.querySelectorAll('.map-switch button').forEach(b => b.addEventListener('click', () => { liveLayer = b.dataset.l; draw(); }));
    const fetchLive = async () => {
      if (!navigator.onLine) { if (!data) $('lvFeed').innerHTML = '<p class="empty">Live sightings need signal. They will load when you are back online.</p>'; return; }
      try {
        const j = await (await fetch(PROGRESS_URL + '?action=live', { cache: 'no-store' })).json();
        if (j && j.ok) { data = { sightings: j.sightings, at: Date.now() }; save(LIVE_KEY, data); }
      } catch (e) { if (!data) $('lvFeed').innerHTML = '<p class="empty">Could not load live sightings. Check your signal and tap refresh.</p>'; }
      if (location.hash === '#/sightings/live') draw();
    };
    $('lvRefresh').addEventListener('click', () => { sendSightings(); fetchLive(); });
    loadLeaflet().then(draw).catch(() => { const w = $('lvMapWrap'); if (w) w.hidden = true; });
    draw(); fetchLive();
    clearInterval(liveTimer);
    liveTimer = setInterval(() => { if (location.hash === '#/sightings/live') fetchLive(); else clearInterval(liveTimer); }, 60000);
  }
  function renderSightings() {
    chrome({ tab: 'sightings' });
    const camp = settings.camp || 'Kwapa';
    const mine = sightings.filter(x => x.camp === camp);
    const bySp = new Map();
    mine.forEach(x => { const e = bySp.get(x.name) || { x, count: 0, last: '' }; e.count++; if (x.date > e.last) e.last = x.date; bySp.set(x.name, e); });
    const groups = {};
    [...bySp.values()].forEach(e => { (groups[e.x.sub] = groups[e.x.sub] || []).push(e); });
    const lifers = new Set(sightings.map(x => x.name)).size;
    const list = Object.entries(groups).sort().map(([sub, es]) => `<div class="section-title">${esc(sub)} <span class="sec-sub">${es.length}</span></div>
      <div class="card sight-list">${es.sort((a, b) => a.x.name.localeCompare(b.x.name)).map(e => `<a class="sight-row" href="#/m/${esc(e.x.mod)}/sp/${esc(e.x.id)}"><span>${esc(e.x.name)}</span><span class="small">${e.count > 1 ? e.count + ' times · ' : ''}${esc(e.last)}</span></a>`).join('')}</div>`).join('');
    const recent = mine.slice(-5).reverse().map(x => `<div class="sight-row"><span>${esc(x.name)}${x.n ? ` (${x.n})` : ''}${x.note ? `<span class="small"> - ${esc(x.note)}</span>` : ''}</span><span class="small">${x.lat != null ? `<span title="On the map">${icon('pin')}</span>` : ''}${x.sent ? '' : '<span title="Waiting for signal">&#9203;</span> '}${esc(x.date)} <button class="linkish" data-del="${x.k}" aria-label="Delete">${icon('x')}</button></span></div>`).join('');
    const waiting = sightings.filter(x => !x.sent).length, known = whoKnown(load(STUDENT_KEY, {}));
    show(`<h1>Sightings</h1>
      <div class="seg wide" id="sView" style="margin-bottom:10px"><button data-v="mine" aria-pressed="true">My sightings</button><button data-v="live" aria-pressed="false"><span class="live-dot"></span> Live</button></div>
      <div class="seg wide" id="campSeg">${CAMPS.map(c => `<button data-c="${c}" aria-pressed="${c === camp}">${c}</button>`).join('')}</div>
      <div class="stat-grid" style="margin:14px 0"><div class="card stat"><b>${bySp.size}</b><span>species at ${esc(camp)}</span></div><div class="card stat"><b>${mine.length}</b><span>sightings here</span></div><div class="card stat"><b>${lifers}</b><span>species in total</span></div></div>
      <div class="search-wrap">${icon('search')}<input class="search" id="sq" type="search" placeholder="Add a sighting: type a name" autocomplete="off"></div>
      <div class="card sight-list" id="sres" hidden></div>
      ${recent ? `<div class="section-title">Latest at ${esc(camp)}</div><div class="card sight-list">${recent}</div>` : `<p class="small" style="margin:12px 4px">No sightings at ${esc(camp)} yet. Type a bird, mammal, reptile, frog, insect or plant above to log one.</p>`}
      ${list}
      <p class="small" style="margin:14px 4px">${known
        ? `Your sightings go to AGA and the live map as soon as you have signal${waiting ? ` (${waiting} waiting for signal)` : ''}. The pin is where your phone was when you saved it.`
        : `Your sightings stay on this phone until you add your name: log a sighting and fill in your details, or use <a href="#/submit">Submit my progress</a>.`}</p>
      ${sightings.length ? `<button class="btn ghost block" id="sExport" style="margin-top:6px">${icon('download')} Export my list</button>` : ''}`);
    view.querySelector('#sView [data-v="live"]').addEventListener('click', () => go('#/sightings/live'));
    const ex = $('sExport'); if (ex) ex.addEventListener('click', () => exportSheet(camp));
    view.querySelectorAll('#campSeg button').forEach(b => b.addEventListener('click', () => { settings.camp = b.dataset.c; save(SETTINGS_KEY, settings); renderSightings(); }));
    view.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', () => { if (confirm('Delete this sighting?')) { sightings = sightings.filter(x => x.k !== b.dataset.del); saveSightings(); renderSightings(); } }));
    const res = $('sres');
    $('sq').addEventListener('input', e => {
      const f = e.target.value.trim().toLowerCase();
      if (f.length < 2) { res.hidden = true; return; }
      const hits = allSpecies().filter(s => s.name.toLowerCase().includes(f)).slice(0, 8);
      res.hidden = false;
      res.innerHTML = hits.map((s, k) => `<button class="sight-row" data-k="${k}">${s.photo ? `<img src="${esc(s.photo)}" alt="">` : ''}<span>${esc(s.name)}<span class="small"> · ${esc(s.subTitle)}</span></span>${icon('plus')}</button>`).join('') || '<p class="empty">No match.</p>';
      res.querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => logSighting(hits[+b.dataset.k], camp, renderSightings)));
    });
  }

  // ---------- the manual (chapter PDFs made by tools/pdf/make-manual.mjs, shown with pdf.js) ----------
  const MANUAL = DATA.manual || { chapters: [] };
  const manualChapterOf = n => MANUAL.chapters.find(c => c.views.some(v => v[2] === n));
  const MANUAL_ICON = Object.assign({ Introduction: 'book', Birds: 'feather', Amphibians: 'leaf' }, CHAPTER_ICON);
  let pdfjsLib = null;
  async function loadPdfjs() {
    if (!pdfjsLib) {
      pdfjsLib = await import(new URL('media/vendor/pdfjs/pdf.min.mjs', location.href).href);
      pdfjsLib.GlobalWorkerOptions.workerSrc = new URL('media/vendor/pdfjs/pdf.worker.min.mjs', location.href).href;
    }
    return pdfjsLib;
  }
  function renderManual() {
    chrome({ tab: 'manual' });
    const rows = MANUAL.chapters.map(c => {
      const saved = cachedSet.has(abs(c.file));
      return `<a class="card mrow" href="#/manual/${c.id}"><div class="tile-ico">${icon(MANUAL_ICON[c.title] || 'book')}</div>
        <div class="mtxt"><strong>${esc(c.title)}</strong><span class="small">${c.from ? `Pages ${c.from}-${c.to}` : 'Cover and contents'} &middot; ${mb(c.bytes)}${saved ? ` &middot; ${icon('check')} saved` : ''}</span></div>${icon('chev', 'chev')}</a>`;
    }).join('');
    show(`<h1>The manual</h1>
      <p class="sub">Botswana Guide Training Manual, ${esc(MANUAL.edition || '')}. Tap a chapter to read it. Chapters you open are saved on your phone for offline reading.</p>
      ${rows || '<p class="empty">The manual is not available yet.</p>'}${footer()}`);
  }
  function openManualPage(n) {
    const c = manualChapterOf(n);
    if (!c) { renderManual(); return; }
    location.replace(`#/manual/${c.id}/${n}`);
  }
  let manualZoom = 1;
  async function renderManualChapter(id, goTo) {
    const c = MANUAL.chapters.find(x => x.id === id);
    if (!c) return renderManual();
    const i = MANUAL.chapters.indexOf(c), prev = MANUAL.chapters[i - 1], next = MANUAL.chapters[i + 1];
    chrome({ tab: 'manual', back: '#/manual', title: c.title });
    const subj = SUBJECTS.find(s => s.title === c.title);
    const practise = subj ? `<div class="mpractise"><a class="btn" href="#/s/${subj.id}">${icon('book')} Practise ${esc(c.title)}</a>${modById(subj.manual) ? `<a class="btn ghost" href="#/m/${subj.manual}/quiz/mcq">Quick quiz</a>` : ''}</div>` : '';
    show(`${practise}<div class="mtools"><span class="small">${c.from ? `Pages ${c.from}-${c.to}` : ''}</span>
        <span><button class="icon-btn mz" data-z="-1" aria-label="Smaller">A&minus;</button><button class="icon-btn mz" data-z="1" aria-label="Bigger">A+</button></span></div>
      <div class="mpages" id="mpages"><p class="empty" id="mload">Opening ${esc(c.title)}...</p></div>
      ${practise}
      <div class="sp-pager">${prev ? `<a class="btn ghost sp-nav" href="#/manual/${prev.id}">&lsaquo; ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a class="btn ghost sp-nav nx" href="#/manual/${next.id}">${esc(next.title)} &rsaquo;</a>` : '<span></span>'}</div>`);
    const box = $('mpages');
    let pdf;
    try {
      const lib = await loadPdfjs();
      pdf = await lib.getDocument({ url: c.file, disableRange: true, disableStream: true }).promise;
    } catch (e) {
      const m = $('mload'); if (m) m.textContent = navigator.onLine ? 'Sorry, the manual could not be opened.' : 'This chapter is not saved on your phone yet. Open it once with signal (or download it on the Offline page).';
      return;
    }
    if (!document.body.contains(box)) return; // the student moved on
    // one placeholder per page (half a spread or a whole page), drawn when it scrolls into view
    const first = await pdf.getPage(1);
    const v1 = first.getViewport({ scale: 1 });
    box.innerHTML = c.views.map(([pg, half, num], k) => `<figure class="mpage" data-k="${k}"><canvas></canvas>${num ? `<figcaption>p. ${num}</figcaption>` : ''}</figure>`).join('');
    const figs = [...box.querySelectorAll('.mpage')];
    const pageCache = new Map(); // pdf page number -> rendered full-page canvas (both halves of a spread use it)
    async function renderFull(pg, width) {
      const key = pg + '@' + width;
      if (pageCache.has(key)) return pageCache.get(key);
      const page = await pdf.getPage(pg);
      const vp0 = page.getViewport({ scale: 1 });
      const spread = vp0.width > vp0.height * 1.2;
      const scale = width * (spread ? 2 : 1) / vp0.width;
      const vp = page.getViewport({ scale });
      const cv = document.createElement('canvas');
      cv.width = Math.round(vp.width); cv.height = Math.round(vp.height);
      await page.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise;
      pageCache.set(key, cv);
      if (pageCache.size > 6) pageCache.delete(pageCache.keys().next().value);
      return cv;
    }
    async function draw(fig) {
      if (fig.dataset.done === String(manualZoom)) return;
      fig.dataset.done = String(manualZoom);
      const [pg, half] = c.views[+fig.dataset.k];
      const cssW = box.clientWidth * manualZoom, px = Math.round(cssW * Math.min(2, window.devicePixelRatio || 1));
      const full = await renderFull(pg, px);
      const w = half ? full.width / 2 : full.width, sx = half === 'R' ? full.width / 2 : 0;
      const cv = fig.querySelector('canvas');
      cv.width = Math.round(w); cv.height = full.height;
      cv.style.width = cssW + 'px';
      cv.getContext('2d').drawImage(full, sx, 0, w, full.height, 0, 0, w, full.height);
    }
    // placeholder heights so scrolling to a page works before it is drawn
    const ratio = (v1.width > v1.height * 1.2 ? v1.width / 2 : v1.width) / v1.height;
    const sizeAll = () => figs.forEach(f => { const cv = f.querySelector('canvas'); if (!f.dataset.done) { cv.style.width = box.clientWidth * manualZoom + 'px'; cv.style.height = 'auto'; cv.width = 10; cv.height = Math.round(10 / ratio); } else cv.style.width = box.clientWidth * manualZoom + 'px'; });
    sizeAll();
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) draw(e.target).catch(() => {}); }), { rootMargin: '600px 0px' });
    figs.forEach(f => io.observe(f));
    view.querySelectorAll('.mz').forEach(b => b.addEventListener('click', () => {
      manualZoom = Math.max(1, Math.min(2.5, manualZoom + 0.5 * +b.dataset.z));
      figs.forEach(f => { delete f.dataset.done; });
      sizeAll(); figs.forEach(f => { io.unobserve(f); io.observe(f); });
    }));
    refreshCached();
    if (goTo) {
      const k = c.views.findIndex(v => v[2] === goTo);
      // scroll below the sticky header; again once nearby pages have been drawn (their size can shift slightly)
      const jump = () => { if (k >= 0 && document.body.contains(figs[k])) window.scrollTo(0, figs[k].getBoundingClientRect().top + window.scrollY - 70); };
      jump(); setTimeout(jump, 700); setTimeout(jump, 1600);
    }
  }
  // "Manual p.42" in questions becomes a link to that page
  const pageLink = p => p && manualChapterOf(+p) ? `<a class="pg" href="#/manual/p/${esc(p)}">Manual p.${esc(p)}</a>` : (p ? `<span class="pg">Manual p.${esc(p)}</span>` : '');

  // ---------- photo credits (free-licence photos must name the photographer) ----------
  function renderCredits() {
    chrome({ tab: 'home', back: '#/', title: 'Photo credits' });
    const seen = new Set(), rows = [];
    DATA.modules.forEach(m => m.items.forEach(i => {
      if (!i.credit || seen.has(i.photo)) return; seen.add(i.photo);
      rows.push(`<li><strong>${esc(i.name)}</strong> &middot; ${esc(i.credit)}${i.license ? ` &middot; ${esc(i.license)}` : ''}${i.src ? ` &middot; <a href="${esc(i.src)}" target="_blank" rel="noopener">source</a>` : ''}</li>`);
    }));
    show(`<h1>Photo credits</h1>
      <p class="sub">Bird photos are AGA's own. Other species photos come from <a href="https://www.inaturalist.org" target="_blank" rel="noopener">iNaturalist</a> photographers who share them under free licences (CC0, CC BY, CC BY-SA), from Wikimedia Commons and NASA, and from AGA students and staff. The star charts are drawn by AGA from the Hipparcos star catalogue (via d3-celestial, BSD licence). Thank you!</p>
      <ul class="card pad credits">${rows.join('')}</ul>`);
  }

  function renderSubmit(message) {
    chrome({ tab: 'progress', back: '#/progress', title: 'Submit progress' });
    const st = load(STUDENT_KEY, {});
    const sum = progressSummary();
    const pending = load(QUEUE_KEY, []).length;
    show(`<h1>Submit progress</h1>
      <p class="sub">Send your study results to African Guide Academy so your instructors can follow your progress.</p>
      ${message || ''}
      <div class="card pad"><h3>What will be sent</h3>
        <p style="margin:0">This session: <strong>${session.answers}</strong> answers${session.answers ? ` (${pct(session.correct, session.answers)}% right)` : ''}.<br>
        Overall: <strong>${sum.totals.practised}</strong> practised, <strong>${sum.totals.mastered}</strong> mastered, ${sum.totals.answered} answers${sum.totals.answered ? ` (${pct(sum.totals.correct, sum.totals.answered)}% right)` : ''}.</p></div>
      <form class="card pad form" id="sform" autocomplete="on">
        <label>First name(s)<input name="first" required maxlength="80" autocomplete="given-name" value="${esc(st.first || '')}"></label>
        <label>Surname<input name="surname" required maxlength="80" autocomplete="family-name" value="${esc(st.surname || '')}"></label>
        <label>Omang / Passport number<input name="idno" required maxlength="40" autocomplete="off" value="${esc(st.idno || '')}"></label>
        <p class="small" style="margin:4px 0 12px">Your details are remembered on this phone and are only sent to African Guide Academy, to link your results to your student profile.</p>
        <button class="btn block" type="submit" id="sbtn">${icon('check')} Submit progress</button>
        ${pending ? `<p class="small" style="margin:10px 0 0">${pending} earlier submission is waiting for signal and will be sent automatically.</p>` : ''}
      </form>`);
    $('sform').addEventListener('submit', async e => {
      e.preventDefault();
      const f = new FormData(e.target);
      const first = String(f.get('first')).trim(), surname = String(f.get('surname')).trim(), idno = String(f.get('idno')).trim();
      if (!first || !surname || idno.replace(/[^A-Za-z0-9]/g, '').length < 5) { alert('Please fill in your name, surname and a valid Omang / passport number.'); return; }
      Object.assign(st, { first, surname, idno }); save(STUDENT_KEY, st);
      const btn = $('sbtn'); btn.disabled = true; btn.textContent = 'Sending...';
      const payload = Object.assign({ app: 'aga-study', version: DATA.generated, device: deviceId(), first, surname, idno, sentAt: Date.now(),
        session: { answers: session.answers, correct: session.correct, since: session.since } }, progressSummary());
      const newSightings = sightings.filter(x => !x.sent).slice(0, 300), exState = load(EXAMS_KEY, { choice: {}, history: [] }), newExams = exState.history.filter(x => !x.sent);
      payload.sightings = newSightings.map(sightPayload);
      payload.exams = newExams.map(x => ({ date: x.date, n: x.n, score: x.score, secs: x.secs, timeUp: !!x.timeUp, by: x.by }));
      const res = await postProgress(payload);
      if (res === 'ok' || res === 'offline') {
        newSightings.forEach(x => { x.sent = true; }); saveSightings(); newExams.forEach(x => { x.sent = true; }); save(EXAMS_KEY, exState);
        if (res === 'offline') { const q = load(QUEUE_KEY, []); q.push(payload); save(QUEUE_KEY, q); }
        else { st.lastSent = Date.now(); save(STUDENT_KEY, st); }
        session = { answers: 0, correct: 0, since: Date.now() }; save(SESSION_KEY, session);
        renderSubmit(res === 'ok'
          ? `<div class="card pad done-card"><span class="done">${icon('check')} Submitted - thank you, ${esc(first)}!</span></div>`
          : `<div class="alert">Couldn't reach AGA right now (no signal?). Your progress is saved on this phone and will be sent automatically later.</div>`);
      } else {
        btn.disabled = false; btn.innerHTML = icon('check') + ' Submit progress';
        alert('Sorry, the submission was not accepted. Please check your details and try again.');
      }
    });
  }

  // ---------- offline page ----------
  function bytesOf(urls) {
    const size = {};
    DATA.modules.forEach(m => m.items.forEach(i => { if (i.call) size[i.call] = i.bytes || 0; if (i.photo && i.pb) size[i.photo] = i.pb; }));
    if (DATA.manual) { DATA.manual.chapters.forEach(c => { size[c.file] = c.bytes; }); (DATA.manual.vendor || []).forEach(v => { size[v.file] = v.bytes; }); }
    return urls.reduce((s, u) => s + (size[u] || 0), 0);
  }
  async function download(key, urls) {
    if (downloading) return;
    try { if (navigator.storage && navigator.storage.persist) await navigator.storage.persist(); } catch (e) { /* ignore */ }
    const cache = await caches.open(MEDIA_CACHE);
    const todo = urls.filter(u => !cachedSet.has(abs(u)));
    downloading = { key, done: urls.length - todo.length, total: urls.length, failed: 0, cancelled: false };
    renderOffline();
    let next = 0;
    async function worker() {
      while (next < todo.length && !downloading.cancelled) {
        const u = todo[next++];
        try {
          const res = await fetch(u, { cache: 'no-store' });
          if (!res.ok) throw new Error(res.status);
          await cache.put(abs(u), res);
          cachedSet.add(abs(u));
          downloading.done++;
        } catch (e) { downloading.failed++; }
        paintProgress();
      }
    }
    await Promise.all([worker(), worker(), worker(), worker()]);
    const result = downloading; downloading = null;
    await refreshCached();
    if (location.hash === '#/offline') renderOffline(result.failed && !result.cancelled ? `${result.failed} files could not be downloaded. Check your connection and tap Download again.` : '');
  }
  function paintProgress() {
    const el = $('dlProg');
    if (!el || !downloading) return;
    el.querySelector('span').style.width = pct(downloading.done, downloading.total) + '%';
    $('dlText').textContent = `Downloading... ${downloading.done} of ${downloading.total}`;
  }
  async function removeCalls() {
    const cache = await caches.open(MEDIA_CACHE);
    for (const r of await cache.keys()) if (r.url.includes('/media/calls/')) await cache.delete(r);
    await refreshCached(); renderOffline();
  }
  function renderOffline(message) {
    chrome({ tab: 'offline' });
    if (!hasCaches) { show(`<h1>Use offline</h1><p class="sub">This browser can't save content for offline use. Try Chrome on Android or Safari on iPhone.</p>`); return; }
    const packs = [
      ...(DATA.manual ? [{ key: 'manual', title: 'The manual - all chapters', unit: 'files', urls: [...(DATA.manual.vendor || []).map(v => v.file), ...DATA.manual.chapters.map(c => c.file)] }] : []),
      { key: 'beginner', title: 'Birds - Beginner calls', urls: callList([modById('birds-beginner')].filter(Boolean)) },
      { key: 'intermediate', title: 'Birds - Intermediate calls', urls: callList([modById('birds-intermediate')].filter(Boolean)) },
      { key: 'botswana', title: 'Birds - Botswana calls', urls: callList([modById('birds-botswana')].filter(Boolean)) },
      { key: 'botswana-photos', title: 'Birds - Botswana photos', photos: true, urls: [...new Set((modById('birds-botswana') || { items: [] }).items.map(i => i.photo).filter(p => p && !/^media\/(birds|prominent40|kwapa63)\//.test(p)))] },
      { key: 'frogs', title: 'Amphibians - frog calls', urls: callList([modById('frog-calls')].filter(Boolean)) },
      ...DATA.modules.filter(m => /-photos$/.test(m.id)).map(m => ({ key: m.id, title: `${m.short || m.title} - photos`, photos: true,
        urls: [...new Set(m.items.map(i => i.photo).filter(Boolean))] })),
    ];
    const photos = [...new Set(DATA.modules.flatMap(m => m.items.map(i => i.photo)).filter(Boolean))];
    const photosSaved = photos.filter(u => cachedSet.has(abs(u))).length;
    const packHtml = packs.map(p => {
      const have = p.urls.filter(u => cachedSet.has(abs(u))).length;
      const left = p.urls.filter(u => !cachedSet.has(abs(u)));
      const busy = downloading && downloading.key === p.key;
      let action;
      if (busy) action = `<div class="bar" id="dlProg"><span style="width:${pct(downloading.done, downloading.total)}%"></span></div>
          <div class="bar-label"><span id="dlText">Downloading... ${downloading.done} of ${downloading.total}</span><button class="linkish" id="dlCancel" style="padding:0">Cancel</button></div>`;
      else if (!left.length) action = `<span class="done">${icon('check')} Saved on this device</span>`;
      else action = `<button class="btn" data-dl="${p.key}"${downloading || !navigator.onLine ? ' disabled' : ''}>${icon('download')} ${have ? 'Download the rest' : 'Download'} (${mb(bytesOf(left))})</button>`;
      return `<div class="pad"><h3>${esc(p.title)}</h3><p>${p.urls.length} ${p.unit || (p.photos ? 'photos' : 'calls')} &middot; ${mb(bytesOf(p.urls))}${have ? ` &middot; ${have} saved` : ''}</p>${action}</div>`;
    }).join('');

    let install;
    if (isStandalone()) install = `<span class="done">${icon('check')} Installed on this device</span>`;
    else if (installPrompt) install = `<p>Put Pocket Guide on your home screen so it opens like a normal app.</p><button class="btn" id="installBtn">${icon('phone')} Install app</button>`;
    else if (isIOS) install = `<ol class="steps"><li>Open this page in <strong>Safari</strong>.</li><li>Tap the <strong>Share</strong> button (the square with an arrow).</li><li>Scroll down and tap <strong>Add to Home Screen</strong>, then <strong>Add</strong>.</li></ol>`;
    else install = `<ol class="steps"><li>Open this page in <strong>Chrome</strong>.</li><li>Tap the <strong>&#8942;</strong> menu (top right).</li><li>Tap <strong>Add to Home screen</strong> or <strong>Install app</strong>.</li></ol>`;

    show(`<h1>Use offline</h1>
      <p class="sub">${navigator.onLine ? 'Get set up before you go to camp. Everything you download keeps working with no signal.' : 'You are offline. The app uses the photos and calls already saved on this phone.'}</p>
      ${message ? `<div class="alert">${esc(message)}</div>` : ''}
      <div class="section-title">Step 1 - Install on your phone</div><div class="card pad">${install}</div>
      <div class="section-title">Step 2 - Download content</div>
      <div class="card">
        <div class="pad"><h3>App and all photos</h3><p>Saved automatically the first time you open the app.</p>
          ${photosSaved >= photos.length ? `<span class="done">${icon('check')} Saved on this device</span>` : `<span class="small">${photosSaved} of ${photos.length} photos saved - keep the app open on Wi-Fi for a moment.</span>`}</div>
        ${packHtml}
      </div>
      <p class="small" style="margin:12px 4px 0">Tip: download on Wi-Fi. Most students only need the FGASA 80 calls.</p>
      ${[...cachedSet].some(u => u.includes('/media/calls/')) && !downloading ? '<button class="linkish" id="rmCalls">Remove downloaded calls to free up space</button>' : ''}`);
    view.querySelectorAll('[data-dl]').forEach(b => b.addEventListener('click', () => download(b.dataset.dl, packs.find(p => p.key === b.dataset.dl).urls)));
    const c = $('dlCancel'); if (c) c.addEventListener('click', () => { downloading.cancelled = true; });
    const ib = $('installBtn');
    if (ib) ib.addEventListener('click', async () => { installPrompt.prompt(); try { await installPrompt.userChoice; } catch (e) { /* ignore */ } installPrompt = null; renderOffline(); });
    const rm = $('rmCalls');
    if (rm) rm.addEventListener('click', () => { if (confirm('Remove all downloaded calls from this phone? You can download them again later.')) removeCalls(); });
  }

  // ---------- live gallery: photos AGA approved since this app version (no app update needed) ----------
  // The AGA script lists approved photos (?action=gallery); they are merged into the species here.
  // The original (built-in) photo is kept: a newer "main" photo moves it into the gallery.
  const GAL_KEY = 'aga-study-gallery-v1';
  // drive.google.com/thumbnail works when loaded from another site (lh3.googleusercontent.com/d/ refuses it)
  const driveImg = id => `https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w1200`;
  const baseline = new Map();   // species item -> its built-in photos, so a re-merge always starts clean
  function applyGallery(g) {
    if (!g || !Array.isArray(g.photos)) return;
    const byName = new Map();
    DATA.modules.forEach(m => { if (!isQ(m)) m.items.forEach(i => { if (i.photo || m.id !== 'calls') (byName.get(i.name) || byName.set(i.name, []).get(i.name)).push(i); }); });
    byName.forEach(items => items.forEach(i => { if (!baseline.has(i)) baseline.set(i, { photo: i.photo, credit: i.credit, license: i.license, src: i.src, label: i.label, photos: i.photos }); }));
    const has = (i, id) => [i.photo].concat((i.photos || []).map(p => p.photo)).some(p => p && (p.includes(id.slice(0, 8)) || p.includes(id)));
    const list = g.photos.slice().sort((a, b) => a.at - b.at);
    byName.forEach((items, name) => {
      const mine = list.filter(p => p.species === name); if (!mine.length) return;
      items.forEach(i => {
        const b = baseline.get(i);
        Object.assign(i, { photo: b.photo, credit: b.credit, license: b.license, src: b.src, label: b.label, photos: b.photos ? b.photos.map(x => Object.assign({}, x)) : undefined });
        const mains = mine.filter(p => p.main), newest = mains[mains.length - 1];
        // labels changed on the sheet also apply to photos already in the app
        mine.forEach(p => { if (i.photo && i.photo.includes(p.id.slice(0, 8))) i.label = p.label || i.label; (i.photos || []).forEach(x => { if (x.photo.includes(p.id.slice(0, 8))) x.label = p.label || x.label; }); });
        if (newest && !(i.photo && i.photo.includes(newest.id.slice(0, 8)))) {
          if (i.photo) i.photos = [{ photo: i.photo, credit: i.credit, license: i.license, src: i.src, label: i.label }].concat(i.photos || []);
          Object.assign(i, { photo: driveImg(newest.id), credit: newest.credit, license: 'AGA', src: '', label: newest.label });
        }
        mine.filter(p => p !== newest && !has(i, p.id)).forEach(p => { (i.photos = i.photos || []).push({ photo: driveImg(p.id), credit: p.credit, license: 'AGA', src: '', label: p.label }); });
        if (i.photos && i.photos.length > 4) i.photos = i.photos.slice(-4);
      });
    });
    // Photos AGA removed (built-in or approved): taken out; a removed main photo is replaced by the next one
    const gone = (g.hidden || []).map(h => ({ sp: h.species, key: String(h.photo || '') })).filter(h => h.key);
    if (gone.length) byName.forEach((items, name) => {
      const mine = gone.filter(h => h.sp === name); if (!mine.length) return;
      // a built-in photo is matched by its path; a Drive photo by its file id (built-in copies carry the id's first 8 characters)
      const isGone = p => p && mine.some(h => p === h.key || (!/[\/.]/.test(h.key) && (p.includes(h.key) || p.includes(h.key.slice(0, 8)))));
      items.forEach(i => {
        i.photos = (i.photos || []).filter(p => !isGone(p.photo));
        if (isGone(i.photo) && i.photos.length) { const n = i.photos.shift(); Object.assign(i, { photo: n.photo, credit: n.credit, license: n.license, src: n.src, label: n.label }); }
        if (!i.photos.length) delete i.photos;
      });
    });
    // Topic pictures chosen by AGA for the home page tiles
    SUBJECTS.forEach(s => { if (!subjBase.has(s)) subjBase.set(s, s.photo); s.photo = subjBase.get(s); });
    Object.entries(g.banners || {}).forEach(([id, v]) => { const s = SUBJECTS.find(x => x.id === id); if (s && v) s.photo = /^media\//.test(v) ? v : driveImg(v); });
    // the home page banner, chosen by AGA in Student Profiles (Topic pictures → Pocket Guide home banner)
    homeBanner = g.banners && g.banners.home ? (/^media\//.test(g.banners.home) ? g.banners.home : driveImg(g.banners.home)) : '';
    speciesIndex = null;
  }
  const subjBase = new Map();
  let homeBanner = '';
  async function fetchGallery() {
    if (!navigator.onLine) return;
    try {
      const j = await (await fetch(PROGRESS_URL + '?action=gallery', { cache: 'no-store' })).json();
      if (!j || !j.ok) return;
      const old = load(GAL_KEY, null), sig = x => JSON.stringify(x ? [x.photos, x.hidden, x.banners] : null);
      const changed = sig(j) !== sig(old);
      save(GAL_KEY, j); applyGallery(j);
      if (changed && /^(#\/?|#\/m\/[^/]+\/(sp|browse).*|#\/s\/.*)?$/.test(location.hash) && !document.querySelector('.sheet') && !inFocus()) route();
    } catch (e) { /* keep the saved list */ }
  }
  applyGallery(load(GAL_KEY, null));

  updateNet();
  route();
  fetchGallery();
  flushQueue();
  // Once we know what is saved on this device, refresh the screen (counts, offline-only calls).
  refreshCached().then(() => { if (!downloading && !inFocus()) route(); });
  if (navigator.serviceWorker) navigator.serviceWorker.addEventListener('controllerchange', () => refreshCached());
})();
