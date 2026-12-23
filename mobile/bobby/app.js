(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (t, cls, txt) => { const n = document.createElement(t); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; };
const svg = (d, fill) => { const n = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); n.setAttribute('viewBox', '0 0 24 24'); n.setAttribute('aria-hidden', 'true'); p.setAttribute('d', d); if (fill) p.setAttribute('fill', 'currentColor'); n.append(p); return n; };
const ICON = { approved: 'M5 13l5 5L19 7', changes: 'M4 20l1-4L16 5l3 3L8 19z', hold: 'M9 6v12M15 6v12', noted: 'M4 5h16v11H11l-4 4v-4H4z', song: 'M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0a3 3 0 0 1 6 0M20 16a3 3 0 1 1-6 0a3 3 0 0 1 6 0' };
const PLAY = 'M8 5l11 7-11 7z', PAUSE = 'M7 5h3v14H7zM14 5h3v14h-3z';

/* The gallery list and the saved decisions are shared with /clients/bobby/, so both pages always show the same work. */
const GALLERY = '/clients/bobby/', DECISIONS = 'elettro-bobby-rompe-review-v1', KEY = 'elettro-bobby-mobile-v1';
const LABEL = { approved: 'Approved', changes: 'Changes requested', hold: 'On hold' };
const FEATURED = ['LIM-15', 'LIM-17', 'LIM-04'];
const SETS = [
  { id: 'dec22-bam-bam', name: 'Bam Bam Viral' }, { id: 'dec22-husband-wife', name: 'Husband Dumb Wife Smart' },
  { id: 'dec22-sexy-dj', name: 'Sexy DJ Rave' }, { id: 'dec22-spanish-rap', name: 'Spanish Rap Viral' },
  { id: 'angry-wife', name: 'Angry Wife', can: 'limoncito' }, { id: 'fun', name: 'Just for Fun' },
  { id: 'rompe', name: 'This Is Rompe', photo: 'img/trio.webp' }, { id: 'limoncito', name: 'Limoncito', can: 'limoncito' },
  { id: 'mojito-magico', name: 'Mojito Mágico', can: 'mojito' }, { id: 'pop-that-pina', name: 'Pop That Piña', can: 'pina' },
];
let ALL = [], BY = {};
const part = i => i.type === 'audio' ? 'Songs' : i.role === 'reference' ? 'Reference videos' : 'Videos';
function build(data) {
  for (const i of data) {
    const id = FEATURED.includes(i.id) ? 'angry-wife' : i.section;
    let s = SETS.find(x => x.id === id);
    if (!s) SETS.push(s = { id, name: id.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) });
    (s.items ||= []).push({ ...i, set: s, poster: i.poster ? GALLERY + i.poster : '' });
  }
  for (let k = SETS.length; k--;) if (!SETS[k].items) SETS.splice(k, 1);
  const order = ['Reference videos', 'Videos', 'Songs'];
  for (const s of SETS) s.items.sort((a, b) => order.indexOf(part(a)) - order.indexOf(part(b)));
  ALL = SETS.flatMap(s => s.items); BY = Object.fromEntries(ALL.map((i, n) => [i.id, { ...i, n }]));
}

/* ---- Saved state ---- */
const read = k => { try { const v = JSON.parse(localStorage.getItem(k)); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch { return {}; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
let D = read(DECISIONS), S = { name: '', note: '', last: '', ...read(KEY) }, date = null, blob = null;
const save = () => write(KEY, S);
const mark = id => { const m = D[id] || {}; return { status: LABEL[m.status] ? m.status : '', notes: typeof m.notes === 'string' ? m.notes : '' }; };
function setMark(id, patch) {
  const now = read(DECISIONS), next = { ...(Object.keys(now).length ? now : D) };
  next[id] = { status: 'pending', notes: '', ...next[id], ...patch, updatedAt: new Date().toISOString() };
  D = next; write(DECISIONS, D);
}
const state = id => mark(id).status || (mark(id).notes.trim() ? 'noted' : '');
const marked = () => ALL.filter(i => state(i.id)).map(i => ({ ...i, status: mark(i.id).status, notes: mark(i.id).notes.trim() }));
const tag = id => LABEL[mark(id).status] || 'Comment only';
const GROUPS = [['approved', 'Approved'], ['changes', 'Changes requested'], ['hold', 'On hold'], ['noted', 'Comments']];
const group = () => { const m = marked(); return GROUPS.map(([k, t]) => [k, t, m.filter(i => (i.status || 'noted') === k)]).filter(g => g[2].length); };
const count = (n, one) => `${n} ${one}${n === 1 ? '' : 's'}`;
const kinds = list => { const a = list.filter(i => i.type === 'audio').length, v = list.length - a; return [v && count(v, 'video'), a && count(a, 'song')].filter(Boolean).join(', '); };
const day = iso => iso ? new Date(iso + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '';
const clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/* ---- Lists ---- */
function thumb(i) {
  const t = el('div', 'th'), s = i.set || i;
  const src = i.poster || (i.type !== 'audio' && (s.can ? `img/${s.can}.webp` : s.photo));
  if (i.type === 'audio') { t.classList.add('song'); t.append(svg(ICON.song)); }
  else if (src) { const im = el('img', !i.poster && s.can ? 'can' : ''); im.src = src; im.alt = ''; im.loading = 'lazy'; t.append(im); }
  else { t.classList.add('word'); t.textContent = 'Just for fun'; }
  return t;
}
function badgeFor(id) { const k = state(id); if (!k) return null; const b = el('span', 'st ' + k); b.append(svg(ICON[k])); b.setAttribute('role', 'img'); b.setAttribute('aria-label', tag(id)); return b; }
function row(i, note) {
  const a = el('a', 'item'), w = el('div'), b = badgeFor(i.id); a.href = '#/slide/' + i.id;
  w.append(el('span', 'id', i.id), el('h3', '', i.title)); if (note) w.append(el('p', '', note)); a.append(thumb(i), w); if (b) a.append(b); return a;
}
function tile(i) { const a = el('a', 'tile'), b = badgeFor(i.id); a.href = '#/slide/' + i.id; a.append(thumb(i), el('span', 'id', i.id)); a.setAttribute('aria-label', `${i.id}, ${i.title}${b ? ', ' + tag(i.id) : ''}`); if (b) a.append(b); return a; }
function sections(box, list, by, make) {
  for (const k of new Set(list.map(by))) { const l = list.filter(i => by(i) === k); box.append(el('h2', 'sub', k)); make(l); }
}
let filter = 'all';
function drawMenu() {
  const box = $('#menu'), q = $('#q').value.trim().toLowerCase(); box.replaceChildren();
  $('#menu-count').textContent = `${marked().length} of ${ALL.length} reviewed`;
  if (!q && filter === 'all') {
    for (const s of SETS) {
      const a = el('a', 'strip'), w = el('div'), done = s.items.filter(i => state(i.id)).length, p = el('div', 'prog'), f = el('i');
      a.href = '#/set/' + s.id; f.style.width = done / s.items.length * 100 + '%'; p.append(f);
      const face = s.items.find(i => i.poster && i.role !== 'reference');
      w.append(el('h2', '', s.name), el('p', '', kinds(s.items) + (done ? `. ${done} reviewed` : '')), p); a.append(thumb(face || s), w); box.append(a);
    }
    const g = el('a', 'full', 'Open the full desktop gallery'); g.href = GALLERY; box.append(g); return;
  }
  const list = ALL.filter(i => q ? `${i.id} ${i.title} ${i.filename} ${i.set.name}`.toLowerCase().includes(q) : filter === 'songs' ? i.type === 'audio' : !state(i.id));
  sections(box, list, i => i.set.name, l => box.append(...l.map(i => row(i))));
  if (!list.length) box.append(el('p', 'none', q ? 'Nothing matches that. Try a number like DJ-05.' : 'Everything is reviewed. Open My picks to finish.'));
}
$$('#filters button').forEach(b => b.onclick = () => { filter = b.dataset.f; $('#q').value = ''; $$('#filters button').forEach(x => x.setAttribute('aria-pressed', x === b)); drawMenu(); $('#menu').scrollTop = 0; });
$('#q').oninput = () => { drawMenu(); $('#menu').scrollTop = 0; };
function drawSet(s) {
  const box = $('#set'); box.replaceChildren(); $('#set-h').textContent = s.name;
  $('#set-count').textContent = `${kinds(s.items)}, ${s.items.filter(i => state(i.id)).length} reviewed`;
  sections(box, s.items, part, l => { if (l.every(i => i.poster)) { const g = el('div', 'grid'); g.append(...l.map(tile)); box.append(g); } else box.append(...l.map(i => row(i))); });
}

/* ---- Slides ---- */
const track = $('#track'), stage = $('#stage'), seek = $('#seek'); let cur = 0, W = 0, slides = [], media = null, settle = 0, drag = false;
function makeSlides() {
  slides = ALL.map(() => { const s = el('div', 'slide'); track.append(s); return s; });
  track.onclick = toggle;
}
function fill(n) {
  const s = slides[n], i = ALL[n]; if (!s || s.firstChild) return;
  if (i.type === 'audio') { s.append(el('div', 'disc')); return; }
  if (i.poster) { const im = el('img', 'still'); im.src = i.poster; im.alt = ''; im.draggable = false; const g = el('img', 'glow'); g.src = i.poster; g.alt = ''; g.draggable = false; s.append(g, im); return; }
  const c = el('div', 'cover'); if (i.set.can) { const im = el('img'); im.src = `img/${i.set.can}.webp`; im.alt = ''; c.append(im); } else c.append(el('b', '', i.id)); s.append(c);
}
function drop() {
  clearTimeout(settle); if (!media) return;
  const m = media; media = null; m.pause(); m.removeAttribute('src'); m.load(); m.remove(); sync();
}
// Only the slide on screen holds a player, so 100+ Dropbox files never load at once.
function ensure() {
  if (media) return media;
  const i = ALL[cur], m = media = el(i.type === 'audio' ? 'audio' : 'video'), mine = f => () => { if (media === m) f(); };
  m.playsInline = true; m.setAttribute('playsinline', ''); m.setAttribute('aria-label', `${i.id}: ${i.title}`);
  const peek = i.type !== 'audio' && !i.poster; m.preload = peek ? 'metadata' : 'none';
  if (peek) m.onloadeddata = () => m.classList.add('on');
  m.onplaying = mine(() => { m.classList.add('on'); stage.classList.remove('waiting'); });
  m.onwaiting = mine(() => stage.classList.add('waiting'));
  m.onplay = m.onpause = m.ontimeupdate = m.ondurationchange = mine(sync);
  m.onended = mine(() => { m.currentTime = 0; sync(); });
  m.onerror = mine(failed);
  m.src = i.src + (peek && !i.src.includes('#') ? '#t=0.08' : ''); slides[cur].append(m); return m;
}
function failed() {
  const i = ALL[cur], f = $('#fail'), a = el('a', '', 'Open it in Dropbox'); a.href = i.sourceUrl; a.target = '_blank'; a.rel = 'noopener';
  f.replaceChildren(`This ${i.type === 'audio' ? 'song' : 'video'} is not loading here. `, a); f.hidden = false; stage.classList.remove('waiting');
}
function sync() {
  const on = !!media && !media.paused, d = media && isFinite(media.duration) ? media.duration : ALL[cur]?.duration || 0, t = media ? media.currentTime : 0;
  stage.classList.toggle('playing', on); if (!on) stage.classList.remove('waiting');
  $('#pp-i').setAttribute('d', on ? PAUSE : PLAY); $('#pp').setAttribute('aria-label', on ? 'Pause' : 'Play');
  if (!drag) seek.value = d ? t / d * 1000 : 0;
  seek.setAttribute('aria-valuetext', `${clock(t)} of ${clock(d)}`); $('#time').textContent = d ? `${clock(t)} / ${clock(d)}` : clock(t);
}
function toggle() {
  const m = ensure(); if (!m.paused) { m.pause(); return; }
  if (m.error) m.load();
  $('#fail').hidden = true; stage.classList.add('waiting');
  m.play().catch(e => { if (media === m && e.name !== 'AbortError') { sync(); failed(); } });
}
$('#pp').onclick = $('#big').onclick = toggle;
seek.oninput = () => { drag = true; const m = ensure(); if (isFinite(m.duration)) m.currentTime = seek.value / 1000 * m.duration; };
seek.onchange = () => { drag = false; };
$('#full').onclick = () => {
  const m = ensure(); m.classList.add('on');
  if (m.requestFullscreen) m.requestFullscreen().then(() => { if (m.paused) toggle(); }).catch(() => {});
  else if (m.webkitEnterFullscreen) { if (m.readyState) m.webkitEnterFullscreen(); else m.addEventListener('loadedmetadata', () => { try { m.webkitEnterFullscreen(); } catch {} }, { once: true }); if (m.paused) toggle(); }
};
document.addEventListener('fullscreenchange', () => { if (media) media.controls = document.fullscreenElement === media; if (!document.fullscreenElement) layout(); });

function layout() { W = track.clientWidth; if (W) track.scrollTo({ left: cur * W, behavior: 'instant' }); }
new ResizeObserver(() => { if (!document.fullscreenElement) layout(); }).observe(track);
function paint() {
  const i = ALL[cur], m = mark(i.id), at = i.set.items.indexOf(i);
  S.last = i.id; save(); for (let n = cur - 2; n <= cur + 2; n++) fill(n);
  slides.forEach((s, n) => { s.inert = n !== cur; });
  $('#pos').textContent = `${i.set.name}, ${at + 1} of ${i.set.items.length}`; $('#pos').href = '#/set/' + i.set.id; $('#fill').style.width = (at + 1) / i.set.items.length * 100 + '%';
  $('#title').textContent = i.title; $('#line').replaceChildren(el('b', '', i.id), [i.role === 'reference' ? 'Reference' : i.role === 'final' ? 'Final cut' : i.reviewHighlight || '', i.added ? 'Added ' + day(i.added) : ''].filter(Boolean).join(', '));
  $$('.verdict button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === m.status));
  $('#note-text').textContent = m.notes.trim() || 'Add a comment';
  $('#full').hidden = i.type === 'audio'; $('#prev').disabled = !cur; $('#next').disabled = cur === ALL.length - 1; badge();
}
// Runs when a different slide arrives: stop the old player, then load the new opening frame once swiping settles.
function arrive() {
  drop(); $('#fail').hidden = true; drag = false; paint(); sync();
  settle = setTimeout(() => { if (route === 'slide') ensure(); }, 350);
}
function badge() { const n = marked().length; $('#badge').textContent = n; $('#badge').hidden = !n; }
const urlFor = () => history.replaceState(null, '', '#/slide/' + ALL[cur].id);
function step(d) { const n = Math.max(0, Math.min(ALL.length - 1, cur + d)); track.scrollTo({ left: n * W, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth' }); }
track.onscroll = () => { if (!W || route !== 'slide' || track.clientWidth !== W) return; const n = Math.round(track.scrollLeft / W); if (n !== cur && slides[n]) { cur = n; arrive(); urlFor(); } };
$('#prev').onclick = () => step(-1); $('#next').onclick = () => step(1);
addEventListener('keydown', e => {
  if (route !== 'slide' || $('dialog[open]') || e.target === seek) return;
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); step(e.key === 'ArrowRight' ? 1 : -1); }
  else if (e.key === ' ' && !e.target.closest('button,a')) { e.preventDefault(); toggle(); }
});
$$('.verdict button').forEach(b => b.onclick = () => {
  const id = ALL[cur].id, m = mark(id), k = m.status === b.dataset.k ? 'pending' : b.dataset.k;
  setMark(id, { status: k }); paint(); if (k === 'changes' && !m.notes.trim()) openNote();
});

/* ---- Sheets ---- */
const sheet = $('#note'), more = $('#more'), ta = $('#ta'); let noteId = null;
function show(d) { const r = $('#app').getBoundingClientRect(); d.style.setProperty('--x', r.left + 'px'); d.style.setProperty('--y', innerHeight - r.bottom + 'px'); d.showModal(); }
function openNote() {
  const i = ALL[cur]; noteId = i.id; if (media) media.pause();
  $('#note-h').textContent = mark(noteId).status === 'changes' ? `What should change on ${noteId}?` : `Your comment on ${noteId}`; ta.value = mark(noteId).notes;
  $('#quick').replaceChildren(...(i.type === 'audio' ? ['Shorter', 'Louder vocals', 'Different vibe'] : ['Shorter cut', 'Different music', 'Show the can more']).map(t => { const b = el('button', '', t); b.type = 'button'; b.onclick = () => { const v = ta.value.trimEnd(); if (!v.includes(t)) { ta.value = (v ? v + '\n' : '') + t; setNote(); } }; return b; }));
  show(sheet); ta.focus();
}
const setNote = () => setMark(noteId, { notes: ta.value });
ta.oninput = setNote; $('#open-note').onclick = openNote; $('#note-done').onclick = () => sheet.close(); $('#more-done').onclick = () => more.close();
sheet.onclose = () => { if (route === 'slide') paint(); };
for (const d of [sheet, more]) d.onclick = e => { if (e.target === d && e.clientY < d.getBoundingClientRect().top) d.close(); };
$('#open-more').onclick = () => {
  const i = ALL[cur], dl = $('#more-dl'), links = $('#more-links'); $('#more-h').textContent = i.title; dl.replaceChildren(); links.replaceChildren();
  for (const [t, v] of [['Number', i.id], ['Collection', i.set.name], ['Added', day(i.added)], ['Original file', i.filename], ['Note from Elettro', i.note]]) if (v) { const w = el('div'); w.append(el('dt', '', t), el('dd', '', v)); dl.append(w); }
  for (const [t, u] of [['Open in Dropbox', i.sourceUrl], ['View the inspiration', i.inspirationUrl]]) if (u) { const a = el('a', '', t); a.href = u; a.target = '_blank'; a.rel = 'noopener noreferrer'; links.append(a); }
  if (media) media.pause(); show(more);
};

/* ---- Picks and finish ---- */
const sum = () => { const g = group(); return g.length ? g.map(([k, t, l]) => k === 'noted' ? count(l.length, 'comment') : `${l.length} ${t.toLowerCase()}`).join(', ') : 'Nothing marked yet'; };
function drawPicks() {
  const box = $('#picks'), g = group(); box.replaceChildren(); $('#picks-count').textContent = sum(); $('#picks-foot').hidden = !g.length;
  if (!g.length) { const b = el('div', 'blank'), a = el('a', 'btn', 'Start watching'); a.href = '#/slide'; b.append(el('h2', '', 'Your picks will collect here'), el('p', '', 'Approve a video or song, ask for changes or leave a comment. You don\'t have to mark every one.'), a); box.append(b); return; }
  for (const [, t, list] of g) { const s = el('section', 'grp'); s.append(el('h2', '', t), ...list.map(i => row(i, i.notes))); box.append(s); }
}
$('#nm').value = S.name; $('#nt').value = S.note;
$('#nm').oninput = e => { S.name = e.target.value; $('#err').textContent = ''; save(); }; $('#nt').oninput = e => { S.note = e.target.value; save(); };

/* ---- Review document ---- */
const when = () => new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeStyle: 'short' }).format(date);
const facts = () => { const m = marked(), n = k => m.filter(i => i.status === k).length; return [['Reviewed by', S.name.trim()], ['Date', when()], ['Approved', n('approved')], ['Changes requested', n('changes')]]; };
function drawDoc() {
  const a = $('#art'), h = el('header'), dl = el('dl'), b = el('p', 'brand', 'ROMPE '); b.append(el('span', '', '×'), ' ELETTRO'); a.replaceChildren(); h.append(b, el('h2', '', 'Creative review'));
  for (const [t, v] of facts()) { const x = el('div'); x.append(el('dt', '', t), el('dd', '', v)); dl.append(x); }
  h.append(dl); a.append(h);
  if (S.note.trim()) { const s = el('section'); s.append(el('h2', '', 'Overall notes'), el('p', '', S.note.trim())); a.append(s); }
  for (const [, t, list] of group()) {
    const s = el('section'); s.append(el('h2', '', t));
    for (const i of list) { const f = el('figure'), c = el('figcaption'); c.append(el('span', 'id', i.id), el('h3', '', i.title)); if (i.notes) c.append(el('p', '', i.notes)); f.append(thumb(i), c); s.append(f); }
    a.append(s);
  }
}
const summary = () => ['BOBBY × ROMPE CREATIVE REVIEW', `Reviewed by: ${S.name.trim()}`, `Date: ${when()}`, ...(S.note.trim() ? ['', 'Overall notes: ' + S.note.trim()] : []),
  ...group().flatMap(([, t, l]) => ['', t.toUpperCase(), ...l.map(i => `${i.id} ${i.title}${i.notes ? ': ' + i.notes : ''}`)])].join('\n');
const script = src => new Promise((ok, no) => { const s = el('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
let libs; const load = () => libs || (libs = Promise.all([script('jspdf.umd.min.js'), script('fonts.js')]).catch(e => { libs = null; throw e; }));
const image = src => new Promise((ok, no) => { const im = new Image(); im.onload = () => { const c = el('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0); ok(c.toDataURL('image/jpeg', .85)); }; im.onerror = no; im.src = src; });
async function makePDF() {
  await load();
  const p = new jspdf.jsPDF({ unit: 'pt', format: 'letter', compress: true }), W = 612, H = 792, M = 46, K = [23, 26, 21], G = [95, 100, 85], L = [217, 251, 59];
  p.addFileToVFS('r.ttf', PDF_FONTS.reg); p.addFont('r.ttf', 'S', 'normal'); p.addFileToVFS('b.ttf', PDF_FONTS.bold); p.addFont('b.ttf', 'S', 'bold');
  const clean = s => String(s).replace(/[^\n\x20-\u017e\u2013\u2014\u2018\u2019\u201c\u201d\u2022\u2026\u20ac\u2122]/gu, '');
  const font = (b, z, c = K) => { p.setFont('S', b ? 'bold' : 'normal'); p.setFontSize(z); p.setTextColor(...c); };
  let y = 0; const need = h => { if (y + h > H - 56) { p.addPage(); y = M; } };
  const para = (t, x, w) => { font(0, 11); for (const ln of p.splitTextToSize(clean(t), w)) { need(15); font(0, 11); p.text(ln, x, y + 11); y += 15; } };
  p.setFillColor(...K); p.rect(0, 0, W, 118, 'F'); font(1, 13, L); p.text('ROMPE × ELETTRO', M, 46); font(1, 32, [246, 243, 232]); p.text('Creative review', M, 84); y = 146;
  const xs = [M, M + 175, M + 350, M + 420]; let most = 1;
  facts().forEach(([t, v], n) => { font(0, 10, G); p.text(t, xs[n], y); font(1, 12); const l = p.splitTextToSize(clean(v), n < 2 ? 165 : 80).slice(0, 3); most = Math.max(most, l.length); p.text(l, xs[n], y + 17); });
  y += 14 + most * 16; p.setDrawColor(...K); p.setLineWidth(1.5); p.line(M, y, W - M, y); y += 24;
  if (S.note.trim()) { font(1, 18); p.text('Overall notes', M, y + 8); y += 20; para(S.note.trim(), M, W - 2 * M); y += 18; }
  for (const [, t, list] of group()) {
    need(130); font(1, 20); p.text(t, M, y + 12); y += 28;
    for (const i of list) {
      need(90); const x = M + 62, w = W - M - x, top = y;
      let im = null; if (i.poster) try { im = await image(i.poster); } catch {}
      if (im) p.addImage(im, 'JPEG', M, y, 45, 80, undefined, 'FAST'); else { p.setFillColor(...(i.type === 'audio' ? L : K)); p.rect(M, y, 45, 80, 'F'); font(1, 9, i.type === 'audio' ? K : L); p.text(i.type === 'audio' ? 'SONG' : 'VIDEO', M + 22.5, y + 43, { align: 'center' }); }
      font(1, 10, G); p.text(i.id, x, y + 10); font(1, 13); const ti = p.splitTextToSize(clean(i.title), w); p.text(ti, x, y + 26); y += 26 + (ti.length - 1) * 16 + 14;
      font(0, 10, G); p.textWithLink('Open in Dropbox', x, y, { url: i.sourceUrl }); p.setDrawColor(...G); p.setLineWidth(.5); p.line(x, y + 1.5, x + p.getTextWidth('Open in Dropbox'), y + 1.5); y += 7;
      const page = p.getNumberOfPages(); if (i.notes) para(i.notes, x, w);
      y = p.getNumberOfPages() === page ? Math.max(y, top + 80) + 14 : y + 14;
    }
    y += 8;
  }
  const n = p.getNumberOfPages(); for (let q = 1; q <= n; q++) { p.setPage(q); font(0, 9, G); p.text('Bobby × Rompe creative review', M, H - 28); p.text(`${q} / ${n}`, W - M, H - 28, { align: 'right' }); }
  return p.output('blob');
}
const pdfName = () => `Bobby Rompe review ${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}.pdf`;
const file = () => new File([blob], pdfName(), { type: 'application/pdf' });
const canShare = () => { try { return !!blob && matchMedia('(pointer:coarse)').matches && navigator.canShare({ files: [file()] }); } catch { return false; } };
$('#form').onsubmit = async e => {
  e.preventDefault(); const err = $('#err'), b = $('#go'); err.textContent = '';
  if (!S.name.trim()) { err.textContent = 'Please add your name.'; $('#nm').focus(); return; }
  if (!marked().length && !S.note.trim()) { err.textContent = 'Mark at least one video or song, or write a note first.'; return; }
  b.disabled = true; b.textContent = 'Making your document'; date = new Date(); blob = null; drawDoc();
  try { blob = await makePDF(); } catch (x) { console.error(x); }
  b.disabled = false; b.textContent = 'Make my review document';
  $('#share').hidden = !blob; $('#share').textContent = canShare() ? 'Share the PDF' : 'Download the PDF';
  $('#doc-msg').textContent = blob ? 'Last step: send this to Elettro as a PDF or as text.' : 'The PDF could not be made here. Copy your review as text and send it to Elettro.';
  if (route === 'finish') location.hash = '#/document';
};
$('#share').onclick = async () => {
  if (canShare()) { try { await navigator.share({ files: [file()], title: 'Bobby × Rompe creative review' }); return; } catch (x) { if (x.name === 'AbortError') return; } }
  const a = el('a'), u = URL.createObjectURL(blob); a.href = u; a.download = pdfName(); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000);
};
$('#copy').onclick = async () => {
  const b = $('#copy');
  try { await navigator.clipboard.writeText(summary()); b.textContent = 'Copied'; }
  catch { const r = document.createRange(); r.selectNodeContents($('#art')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = 'Selected, now copy'; }
  setTimeout(() => b.textContent = 'Copy as text', 2500);
};

/* ---- Screens ---- */
let route = '', ready = false;
function go() {
  if (!ready) return;
  let [, r = '', id] = location.hash.split('/'); const set = SETS.find(s => s.id === id);
  if (r === 'document' && !date) { history.replaceState(null, '', '#/finish'); r = 'finish'; }
  if (r === 'set' && !set) { history.replaceState(null, '', '#/menu'); r = 'menu'; }
  if (!['menu', 'set', 'slide', 'picks', 'finish', 'document'].includes(r)) r = 'home';
  $$('dialog[open]').forEach(d => d.close()); drop(); route = r;
  const id2 = r === 'document' ? 'doc' : r, tab = r === 'set' ? 'menu' : r;
  $$('.screen').forEach(s => { s.hidden = s.id !== 's-' + id2; });
  $('#tabs').hidden = ['home', 'finish', 'document'].includes(r);
  $$('#tabs a').forEach(a => a.dataset.t === tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (r === 'menu') drawMenu(); if (r === 'set') { drawSet(set); $('#set').scrollTop = 0; } if (r === 'picks') drawPicks(); if (r === 'finish') $('#fin-sum').textContent = sum() + '.';
  if (r === 'slide') { if (BY[id]) cur = BY[id].n; layout(); arrive(); if (!BY[id]) urlFor(); }
  if (r === 'home') $('#start').textContent = S.last && BY[S.last] ? `Keep watching from ${S.last}` : 'Start watching';
  badge();
}
$('#start').onclick = () => { if (ready) location.hash = '#/slide/' + ALL[cur].id; else boot(); };
addEventListener('hashchange', go);
addEventListener('storage', e => { if (e.key !== DECISIONS || !ready) return; D = read(DECISIONS); if (route === 'slide') { if (!$('dialog[open]')) paint(); } else if (route !== 'finish' && route !== 'document') go(); });
async function boot() {
  const b = $('#start'); b.disabled = true; b.textContent = 'Loading';
  try {
    const r = await fetch(GALLERY + 'gallery.json', { cache: 'no-cache' }); if (!r.ok) throw new Error(r.status);
    build(await r.json()); makeSlides(); if (BY[S.last]) cur = BY[S.last].n; ready = true; b.disabled = false; go();
  } catch (x) { console.error(x); b.disabled = false; b.textContent = 'Could not load. Try again'; }
}
boot();
})();
