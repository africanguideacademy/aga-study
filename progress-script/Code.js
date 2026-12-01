// ============================================================
// AFRICAN GUIDE ACADEMY - Study App progress submissions
// Receives "Submit progress" posts from the study app
// (https://africanguideacademy.github.io/aga-study/) and records them in
// the "AGA Study App - Student Progress" spreadsheet:
//   Submissions - one row per submission (full history)
//   Students    - one row per student (latest totals), matched to the
//                 AGA Student Profiles registry by Omang / Passport.
// Setup: run setup() once from the editor (authorises + creates the sheet).
// ============================================================

const REGISTRY_ID = '1nrPZ0Ra0-xj8wcqMvkTlC__tO1otZJKf0g-m2v4yWyc'; // AGA Student Profiles registry
const REGISTRY_SHEET = 'Students';
const REG = { StudentID: 0, Surname: 1, FirstNames: 2, OmangPassport: 6 };

const SUB_HEAD = ['Submitted', 'Surname', 'First names', 'Omang / Passport', 'Student ID (registry)', 'Session answers', 'Session correct',
  'Session accuracy', 'Total answers', 'Total accuracy', 'Practised', 'Mastered', 'Last studied', 'Per list', 'Device', 'App version'];
const STU_HEAD = ['Omang / Passport', 'Surname', 'First names', 'Student ID (registry)', 'First submission', 'Last submission', 'Submissions',
  'Total answers', 'Total accuracy', 'Practised', 'Mastered', 'Last studied', 'Per list (latest)'];

function setup() {
  const ss = getBook_();
  Logger.log('Progress sheet: ' + ss.getUrl());
  try { SpreadsheetApp.openById(REGISTRY_ID).getSheetByName(REGISTRY_SHEET).getLastRow(); Logger.log('Registry readable.'); }
  catch (e) { Logger.log('Registry NOT readable: ' + e); }
}

function getBook_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('PROGRESS_SHEET_ID');
  if (id) { try { return SpreadsheetApp.openById(id); } catch (e) { /* recreate below */ } }
  const ss = SpreadsheetApp.create('AGA Study App - Student Progress');
  props.setProperty('PROGRESS_SHEET_ID', ss.getId());
  const sub = ss.getSheets()[0];
  sub.setName('Submissions');
  sub.getRange(1, 1, 1, SUB_HEAD.length).setValues([SUB_HEAD]).setFontWeight('bold').setBackground('#fbecd2');
  sub.setFrozenRows(1);
  const st = ss.insertSheet('Students');
  st.getRange(1, 1, 1, STU_HEAD.length).setValues([STU_HEAD]).setFontWeight('bold').setBackground('#fbecd2');
  st.setFrozenRows(1);
  return ss;
}

const normId_ = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const clean_ = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n || 100);
const num_ = v => { const x = Number(v); return isFinite(x) && x >= 0 ? Math.min(x, 1e7) : 0; };

function lookupStudentId_(idNorm) {
  try {
    const sh = SpreadsheetApp.openById(REGISTRY_ID).getSheetByName(REGISTRY_SHEET);
    const rows = sh.getRange(2, 1, Math.max(0, sh.getLastRow() - 1), REG.OmangPassport + 1).getValues();
    for (const r of rows) if (normId_(r[REG.OmangPassport]) === idNorm && idNorm) return String(r[REG.StudentID]);
  } catch (e) { /* registry not available - leave blank */ }
  return '';
}

// The app posts JSON as text/plain (avoids a CORS pre-flight). Nothing from the registry is sent back.
function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (x) { return out_({ ok: false, error: 'bad json' }); }
  if (!d || d.app !== 'aga-study') return out_({ ok: false, error: 'unknown sender' });
  if (d.type === 'photo') return out_(savePhoto_(d));
  if (d.type === 'sighting') return out_(saveSighting_(d));
  const surname = clean_(d.surname), first = clean_(d.first), idRaw = clean_(d.idno, 40), idNorm = normId_(idRaw);
  if (!surname || !first || idNorm.length < 5) return out_({ ok: false, error: 'missing details' });

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = getBook_();
    const studentId = lookupStudentId_(idNorm);
    const s = d.session || {}, t = d.totals || {};
    const lists = (Array.isArray(d.lists) ? d.lists : []).slice(0, 40)
      .map(l => `${clean_(l.title, 60)}: ${num_(l.practised)}/${num_(l.total)} practised, ${num_(l.mastered)} mastered`).join('; ');
    const now = new Date();
    const sessAcc = num_(s.answers) ? Math.round(100 * num_(s.correct) / num_(s.answers)) + '%' : '';
    const totAcc = num_(t.answered) ? Math.round(100 * num_(t.correct) / num_(t.answered)) + '%' : '';
    const last = t.last ? new Date(num_(t.last)) : '';
    ss.getSheetByName('Submissions').appendRow([now, surname, first, idRaw, studentId, num_(s.answers), num_(s.correct), sessAcc,
      num_(t.answered), totAcc, num_(t.practised), num_(t.mastered), last, lists, clean_(d.device, 40), clean_(d.version, 20)]);

    // Upsert the per-student summary row (matched on normalised Omang / Passport)
    const st = ss.getSheetByName('Students');
    const ids = st.getLastRow() > 1 ? st.getRange(2, 1, st.getLastRow() - 1, 1).getValues().map(r => normId_(r[0])) : [];
    const i = ids.indexOf(idNorm);
    if (i < 0) {
      st.appendRow([idRaw, surname, first, studentId, now, now, 1, num_(t.answered), totAcc, num_(t.practised), num_(t.mastered), last, lists]);
    } else {
      const row = i + 2;
      const prev = st.getRange(row, 1, 1, STU_HEAD.length).getValues()[0];
      st.getRange(row, 1, 1, STU_HEAD.length).setValues([[idRaw, surname, first, studentId || prev[3], prev[4] || now, now, (Number(prev[6]) || 0) + 1,
        num_(t.answered), totAcc, num_(t.practised), num_(t.mastered), last, lists]]);
    }
    recordExtras_(ss, d, now, idRaw, surname, first, studentId);
  } finally {
    lock.releaseLock();
  }
  return out_({ ok: true });
}

// ============================================================
// SIGHTINGS (camp lists: Kwapa / Kalahari / Other) and EXAM PRACTICE results, sent with a progress submission
// ============================================================
const SIGHT_HEAD = ['Submitted', 'Surname', 'First names', 'Omang / Passport', 'Student ID (registry)', 'Camp', 'Date seen', 'Species', 'Subject', 'How many', 'Note',
  'Time seen', 'Latitude', 'Longitude', 'Accuracy (m)', 'With young', 'Location hidden', 'Key', 'Sent'];
// Anti-poaching / disturbance: rhino and pangolin locations are never stored; a lion seen with cubs
// is stored for AGA staff but never shown on the live map. (The app applies the same rules.)
const NO_LOCATION = /rhino|pangolin/i;
const HIDE_WITH_YOUNG = /^lion$/i;
function sightRow_(who, s, source) {
  const lat = Number(s.lat), lng = Number(s.lng), name = clean_(s.name, 80), young = s.young === true;
  const noLoc = NO_LOCATION.test(name) || !isFinite(lat) || !isFinite(lng) || (!lat && !lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180;
  const hidden = noLoc || (young && HIDE_WITH_YOUNG.test(name));
  return who.concat([clean_(s.camp, 20), clean_(s.date, 10), name, clean_(s.sub, 40), num_(s.n) || '', clean_(s.note, 120),
    clean_(s.time, 5), noLoc ? '' : Math.round(lat * 1e5) / 1e5, noLoc ? '' : Math.round(lng * 1e5) / 1e5, noLoc ? '' : Math.round(num_(s.acc)) || '',
    young ? 'Yes' : '', hidden ? 'Yes' : '', clean_(s.k, 20), source]);
}
// One sighting, sent the moment the student saves it (app: "I saw this" / Sightings tab). Shows on the live map.
function saveSighting_(d) {
  const surname = clean_(d.surname), first = clean_(d.first), idRaw = clean_(d.idno, 40), idNorm = normId_(idRaw);
  const s = d.sighting || {};
  if (!surname || !first || idNorm.length < 5 || !clean_(s.name)) return { ok: false, error: 'missing details' };
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = tab_(getBook_(), 'Sightings', SIGHT_HEAD);
    const key = clean_(s.k, 20);
    // the app retries when the signal drops: never add the same sighting twice
    if (key && sh.getLastRow() > 1) {
      const keyCol = SIGHT_HEAD.indexOf('Key') + 1, n = Math.min(sh.getLastRow() - 1, 3000);
      if (sh.getRange(sh.getLastRow() - n + 1, keyCol, n, 1).getValues().some(r => String(r[0]) === key)) return { ok: true, dup: true };
    }
    sh.appendRow(sightRow_([new Date(), surname, first, idRaw, lookupStudentId_(idNorm)], s, 'Live'));
    CacheService.getScriptCache().remove('live');
  } finally {
    lock.releaseLock();
  }
  return { ok: true };
}
// GET ?action=live -> the last 14 days of sightings for the live page. First name + surname initial only;
// hidden locations (rhino, pangolin, lion with cubs) are sent without coordinates.
function liveSightings_() {
  const cache = CacheService.getScriptCache(), hit = cache.get('live');
  if (hit) return JSON.parse(hit);
  const sh = getBook_().getSheetByName('Sightings');
  const out = [];
  if (sh && sh.getLastRow() > 1) {
    const n = Math.min(sh.getLastRow() - 1, 2500), cols = Math.max(sh.getLastColumn(), SIGHT_HEAD.length);
    const rows = sh.getRange(sh.getLastRow() - n + 1, 1, n, cols).getValues();
    const since = Date.now() - 14 * 864e5, H = {}; SIGHT_HEAD.forEach((h, i) => { H[h] = i; });
    for (let i = rows.length - 1; i >= 0 && out.length < 400; i--) {
      const r = rows[i], t = r[0] instanceof Date ? r[0].getTime() : 0;
      if (t < since || /^TEST/i.test(normId_(r[H['Omang / Passport']]))) continue;
      const hidden = r[H['Location hidden']] === 'Yes' || NO_LOCATION.test(String(r[H.Species]));
      const date = r[H['Date seen']] instanceof Date ? Utilities.formatDate(r[H['Date seen']], 'Africa/Gaborone', 'yyyy-MM-dd') : String(r[H['Date seen']] || '');
      out.push({ ts: t, who: `${String(r[H['First names']]).trim().split(/\s+/)[0]} ${String(r[H.Surname]).trim().charAt(0)}.`,
        name: String(r[H.Species]), sub: String(r[H.Subject]), camp: String(r[H.Camp]), date, time: String(r[H['Time seen']] || ''),
        n: Number(r[H['How many']]) || 0, note: String(r[H.Note] || ''), young: r[H['With young']] === 'Yes',
        lat: hidden || r[H.Latitude] === '' ? null : Number(r[H.Latitude]), lng: hidden || r[H.Longitude] === '' ? null : Number(r[H.Longitude]), hidden });
    }
  }
  const res = { ok: true, sightings: out, at: Date.now() };
  try { cache.put('live', JSON.stringify(res), 60); } catch (e) { /* too big to cache */ }
  return res;
}
const EXAM_HEAD = ['Submitted', 'Surname', 'First names', 'Omang / Passport', 'Student ID (registry)', 'Exam date', 'Questions', 'Correct', 'Score', 'Minutes', 'Time ran out', 'By subject'];
function tab_(ss, name, head) {
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold').setBackground('#fbecd2');
    sh.setFrozenRows(1);
  } else if (sh.getLastColumn() < head.length) {   // columns added later (e.g. sighting GPS): add their headings
    sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold').setBackground('#fbecd2');
  }
  return sh;
}
function recordExtras_(ss, d, now, idRaw, surname, first, studentId) {
  const who = [now, surname, first, idRaw, studentId];
  const sights = (Array.isArray(d.sightings) ? d.sightings : []).slice(0, 500).map(s => sightRow_(who, s, 'With progress'));
  if (sights.length) { const sh = tab_(ss, 'Sightings', SIGHT_HEAD); sh.getRange(sh.getLastRow() + 1, 1, sights.length, SIGHT_HEAD.length).setValues(sights); }
  const exams = (Array.isArray(d.exams) ? d.exams : []).slice(0, 50).map(x => {
    const by = Object.entries(x.by || {}).slice(0, 20).map(([k, v]) => `${clean_(k, 40)}: ${num_(v && v[0])}/${num_(v && v[1])}`).join('; ');
    return who.concat([x.date ? new Date(num_(x.date)) : '', num_(x.n), num_(x.score), num_(x.n) ? Math.round(100 * num_(x.score) / num_(x.n)) + '%' : '',
      Math.round(num_(x.secs) / 60), x.timeUp ? 'Yes' : '', by]);
  });
  if (exams.length) { const sh = tab_(ss, 'Exams', EXAM_HEAD); sh.getRange(sh.getLastRow() + 1, 1, exams.length, EXAM_HEAD.length).setValues(exams); }
}

// ============================================================
// PHOTO SUBMISSIONS - students send photos for the Pocket Guide.
// Each photo is saved in the Drive folder "AGA Pocket Guide - Photo Submissions" and listed on the
// "Photos" tab of the progress sheet with Status = Pending. A trainer sets Status to Approved
// (or Rejected). Approved photos are pulled into the app by tools/sync-photos.js.
// ============================================================
const PHOTO_HEAD = ['Submitted', 'Species', 'Scientific name', 'App list', 'Item ID', 'First names', 'Surname', 'Omang / Passport',
  'Student ID (registry)', 'Where taken', 'Photo', 'File ID', 'Status', 'Notes', 'Label', 'Alerted', 'Shared'];
// Shared = the approved photo's Drive file is "anyone with the link can view", so the app can show it straight away.
// Label = what the photo shows (Male, Female, Sub-adult...), shown under the photo in the app.
// Alerted = when the alert email went out (set by the AGA Public API, PocketGuide.js).
const PHOTO_COL = { species: 2, sci: 3, module: 4, item: 5, first: 6, surname: 7, fileId: 12, status: 13, label: 15 };
const PHOTO_LABELS = ['Adult male', 'Adult female', 'Adult', 'Sub-adult', 'Juvenile', 'Young / baby', 'Breeding plumage', 'Non-breeding', 'In flight', 'Close-up', 'Habitat', 'Other'];
const MAX_PHOTO_BYTES = 6 * 1024 * 1024;

function photoSheet_() {
  const ss = getBook_();
  let sh = ss.getSheetByName('Photos');
  if (!sh) {
    sh = ss.insertSheet('Photos');
    sh.getRange(1, 1, 1, PHOTO_HEAD.length).setValues([PHOTO_HEAD]).setFontWeight('bold').setBackground('#fbecd2');
    sh.setFrozenRows(1);
  } else if (sh.getLastColumn() < PHOTO_HEAD.length) {
    sh.getRange(1, 1, 1, PHOTO_HEAD.length).setValues([PHOTO_HEAD]).setFontWeight('bold').setBackground('#fbecd2');
  }
  // Approved = add to the species' photo gallery; Approved (main photo) = replace its main photo
  sh.getRange(2, PHOTO_COL.status, 2000, 1).setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(['Pending', 'Approved', 'Approved (main photo)', 'Rejected'], true).build());
  return sh;
}
function photoFolder_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('PHOTO_FOLDER_ID');
  if (id) { try { return DriveApp.getFolderById(id); } catch (e) { /* recreate */ } }
  const f = DriveApp.createFolder('AGA Pocket Guide - Photo Submissions');
  props.setProperty('PHOTO_FOLDER_ID', f.getId());
  return f;
}
// Run once from the editor after updating the script: authorises Drive and creates the folder + Photos tab.
function setupPhotos() {
  Logger.log('Photos tab: ' + photoSheet_().getParent().getUrl());
  Logger.log('Photo folder: ' + photoFolder_().getUrl());
}

function savePhoto_(d) {
  const first = clean_(d.first), surname = clean_(d.surname), species = clean_(d.species, 80);
  if (!first || !surname || !species) return { ok: false, error: 'missing details' };
  if (d.consent !== true) return { ok: false, error: 'no consent' };
  const mime = /^image\/(jpeg|png|webp)$/.test(d.mime) ? d.mime : 'image/jpeg';
  let bytes;
  try { bytes = Utilities.base64Decode(String(d.image || '')); } catch (e) { return { ok: false, error: 'bad image' }; }
  if (!bytes.length || bytes.length > MAX_PHOTO_BYTES) return { ok: false, error: 'image too large' };
  const idRaw = clean_(d.idno, 40), idNorm = normId_(idRaw);
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const stamp = Utilities.formatDate(new Date(), 'Africa/Gaborone', 'yyyy-MM-dd HHmm');
    const name = `${species} - ${first} ${surname} - ${stamp}.${mime.split('/')[1].replace('jpeg', 'jpg')}`;
    const file = photoFolder_().createFile(Utilities.newBlob(bytes, mime, name));
    file.setDescription(`Pocket Guide photo of ${species} by ${first} ${surname}. Where: ${clean_(d.where, 120)}`);
    photoSheet_().appendRow([new Date(), species, clean_(d.sci, 80), clean_(d.module, 40), clean_(d.itemId, 80), first, surname, idRaw,
      idNorm ? lookupStudentId_(idNorm) : '', clean_(d.where, 120), file.getUrl(), file.getId(), 'Pending', '',
      PHOTO_LABELS.indexOf(d.label) >= 0 ? d.label : '', '', '']);
  } finally {
    lock.releaseLock();
  }
  return { ok: true };
}

// GET ?action=photos       -> list of Approved photos (no personal details except the credit name)
// GET ?action=photo&id=..  -> one Approved photo as base64 (Pending/Rejected photos are never served)
function approvedPhotos_() {
  const sh = photoSheet_();
  if (sh.getLastRow() < 2) return [];
  return sh.getRange(2, 1, sh.getLastRow() - 1, PHOTO_HEAD.length).getValues()
    .filter(r => /^Approved/.test(String(r[PHOTO_COL.status - 1]).trim()) && r[PHOTO_COL.fileId - 1] && !isTestPhoto_(r))
    .map(r => ({ fileId: String(r[PHOTO_COL.fileId - 1]), species: String(r[PHOTO_COL.species - 1]), sci: String(r[PHOTO_COL.sci - 1]),
      module: String(r[PHOTO_COL.module - 1]), itemId: String(r[PHOTO_COL.item - 1]),
      credit: `${r[PHOTO_COL.first - 1]} ${r[PHOTO_COL.surname - 1]}`.trim(), submitted: r[0], main: /main/i.test(String(r[PHOTO_COL.status - 1])),
      label: String(r[PHOTO_COL.label - 1] || '') }));
}
// Test uploads (name or Omang containing TEST) never reach the app, even if approved by mistake
function isTestPhoto_(r) {
  return /(^|\s)test(\s|$)/i.test(`${r[PHOTO_COL.first - 1]} ${r[PHOTO_COL.surname - 1]}`) || /^TEST/i.test(normId_(r[7]));
}
// GET ?action=gallery -> approved photos for the app to show straight away (no app update needed).
// Each approved file is made "anyone with the link can view" once (column Shared), so phones can load it.
function liveGallery_() {
  const cache = CacheService.getScriptCache(), hit = cache.get('gallery');
  if (hit) return JSON.parse(hit);
  const sh = photoSheet_(), sharedCol = PHOTO_HEAD.indexOf('Shared') + 1, out = [];
  if (sh.getLastRow() > 1) {
    const rows = sh.getRange(2, 1, sh.getLastRow() - 1, PHOTO_HEAD.length).getValues();
    rows.forEach((r, i) => {
      const id = String(r[PHOTO_COL.fileId - 1] || ''), st = String(r[PHOTO_COL.status - 1]).trim();
      if (!id || !/^Approved/.test(st) || isTestPhoto_(r)) return;
      if (r[sharedCol - 1] !== 'Yes') {
        try { DriveApp.getFileById(id).setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); sh.getRange(i + 2, sharedCol).setValue('Yes'); }
        catch (e) { return; }   // not shareable: leave it for tools/sync-photos.js
      }
      out.push({ id, species: String(r[PHOTO_COL.species - 1]), main: /main/i.test(st), label: String(r[PHOTO_COL.label - 1] || ''),
        credit: `${String(r[PHOTO_COL.first - 1]).trim()} ${String(r[PHOTO_COL.surname - 1]).trim()} (AGA)`, at: r[0] instanceof Date ? r[0].getTime() : 0 });
    });
  }
  // "App Photo Settings" tab (set from Student Profiles): Type hide = take a photo out of the app
  // (Key = species, Value = photo path or Drive file id); Type banner = topic picture on the home page
  // (Key = topic id, e.g. mammals; Value = Drive file id or media/... path)
  const hidden = [], banners = {};
  const set = getBook_().getSheetByName('App Photo Settings');
  if (set && set.getLastRow() > 1) set.getRange(2, 1, set.getLastRow() - 1, 3).getValues().forEach(r => {
    const t = String(r[0]).trim().toLowerCase(), k = String(r[1]).trim(), v = String(r[2]).trim();
    if (!k || !v) return;
    if (t === 'hide') hidden.push({ species: k, photo: v });
    if (t === 'banner') banners[k] = v;
  });
  const res = { ok: true, photos: out, hidden, banners, at: Date.now() };
  cache.put('gallery', JSON.stringify(res), 120);
  return res;
}
function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.action === 'gallery') return out_(liveGallery_());
  if (p.action === 'photos') return out_({ ok: true, photos: approvedPhotos_() });
  if (p.action === 'live') return out_(liveSightings_());
  if (p.action === 'photo' && p.id) {
    if (!approvedPhotos_().some(x => x.fileId === p.id)) return out_({ ok: false, error: 'not approved' });
    const b = DriveApp.getFileById(p.id).getBlob();
    return out_({ ok: true, mime: b.getContentType(), b64: Utilities.base64Encode(b.getBytes()) });
  }
  return out_({ ok: true, service: 'AGA Study App progress' });
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
