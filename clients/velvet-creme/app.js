(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (t, cls, txt) => { const n = document.createElement(t); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; };
const KEY = 'velvet-creme-review-v1', LABEL = { yes: 'Approved', edit: 'Approved with changes', no: 'Not this one' };
const ALL = [], BY = {};
for (const c of CONCEPTS) for (const d of c.designs) { ALL.push(d.id); BY[d.id] = { ...d, c }; }

/* ---- Saved state ---- */
let S = { marks: {}, name: '', note: '', last: '' }, date = null, blob = null;
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.marks) S = { ...S, ...s }; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const mark = id => S.marks[id] || { decision: null, note: '' };
const state = id => mark(id).decision || (mark(id).note.trim() ? 'note-only' : '');
const items = () => ALL.filter(state).map(id => ({ id, ...mark(id), note: mark(id).note.trim() }));
const tagText = i => i.decision ? LABEL[i.decision] : 'Comment only';
const picked = () => items().filter(i => i.decision === 'yes' || i.decision === 'edit').length;
const GROUPS = [['yes', 'Approved'], ['edit', 'Approved with changes'], ['note', 'Comments'], ['no', 'Not moving forward']];
const group = () => { const it = items(); return GROUPS.map(([k, t]) => [k, t, it.filter(i => (i.decision || 'note') === k)]).filter(g => g[2].length); };

/* ---- Menu ---- */
let filter = 'all';
function drawMenu() {
  const ul = $('#menu'); ul.replaceChildren();
  $('#menu-count').textContent = `${items().length} of ${ALL.length} designs marked`;
  for (const c of CONCEPTS) {
    const st = c.designs.map(d => state(d.id));
    if (filter === 'new' && st.every(Boolean)) continue;
    if (filter === 'picked' && !st.some(s => s === 'yes' || s === 'edit')) continue;
    const li = el('li'), a = el('a'), im = el('img'), t = el('div'), h = el('h2'), dots = el('div', 'dots');
    a.href = '#/slide/' + c.designs[0].id; im.src = `t/${c.designs[0].id}.webp`; im.alt = ''; im.loading = 'lazy'; im.width = 176; im.height = 220;
    h.append(el('b', '', c.n), c.title);
    c.designs.forEach((d, i) => { const b = el('i', st[i], d.code.slice(-1)); b.title = st[i] ? tagText(mark(d.id)) : 'Not marked'; dots.append(b); });
    t.append(h, el('p', '', c.line), dots); a.append(im, t); li.append(a); ul.append(li);
  }
  if (!ul.children.length) ul.append(el('li', 'none', filter === 'picked' ? 'Nothing picked yet. Approve a design and it shows up here.' : 'Every design is marked. Open My picks to finish.'));
}
$$('#filters button').forEach(b => b.onclick = () => { filter = b.dataset.f; $$('#filters button').forEach(x => x.setAttribute('aria-pressed', x === b)); drawMenu(); $('#menu').scrollTop = 0; });

/* ---- Slides ---- */
const track = $('#track'); let cur = BY[S.last] ? ALL.indexOf(S.last) : 0, view = 'both', W = 0, H = 0;
const slides = ALL.map((id, i) => {
  const d = BY[id], s = el('div', 'slide'), im = el('img');
  s.style.background = `linear-gradient(${d.top} 30%,${d.bottom} 70%)`;
  im.width = d.w; im.height = d.h; im.alt = `${d.c.title} coffee bag design, version ${d.code}`; im.draggable = false;
  s.append(im); track.append(s); return { s, im, d };
});
// Fit the chosen bag (or both) to the stage instead of the whole photo, so bags stay large on a narrow screen.
function place({ im, d }) {
  const two = d.boxes.length > 1, b = two && view !== 'both' ? d.boxes[view] : [d.boxes[0][0], Math.min(...d.boxes.map(q => q[1])), d.boxes.at(-1)[2], Math.max(...d.boxes.map(q => q[3]))];
  const top = 20, low = two ? 66 : 16, bw = (b[2] - b[0]) * d.w, bh = (b[3] - b[1]) * d.h;
  const z = Math.min((W - 24) / bw, (H - top - low) / bh);
  im.style.transform = `translate(${W / 2 - (b[0] + b[2]) / 2 * d.w * z}px,${top + (H - top - low) / 2 - (b[1] + b[3]) / 2 * d.h * z}px) scale(${z})`;
}
function layout() { W = track.clientWidth; H = track.clientHeight; if (!W) return; slides.forEach(place); track.scrollTo({ left: cur * W, behavior: 'instant' }); }
new ResizeObserver(layout).observe(track);
function near() { for (let i = cur - 2; i <= cur + 2; i++) { const s = slides[i]; if (s && !s.im.getAttribute('src')) s.im.src = `d/${s.d.id}.webp`; } }
function paint() {
  const d = slides[cur].d, c = d.c, m = mark(d.id);
  near(); S.last = d.id; save();
  slides.forEach((x, i) => { x.s.inert = i !== cur; });
  $('#pos').textContent = `${cur + 1} of ${ALL.length}`; $('#fill').style.width = (cur + 1) / ALL.length * 100 + '%';
  $('#title').textContent = `${d.code} ${c.title}`; $('#line').textContent = c.line;
  const v = $('#vers'); v.replaceChildren();
  if (c.designs.length > 1) for (const x of c.designs) {
    const b = el('button', state(x.id)); b.type = 'button'; if (!b.className) b.removeAttribute('class');
    b.append(el('span', '', x.code.slice(-1))); b.setAttribute('aria-label', `Version ${x.code}${state(x.id) ? ', ' + tagText(mark(x.id)) : ''}`); b.setAttribute('aria-pressed', x.id === d.id);
    b.onclick = () => { jump(ALL.indexOf(x.id)); $('#vers [aria-pressed=true]').focus({ preventScroll: true }); }; v.append(b);
  }
  $$('.verdict button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === m.decision));
  $('#note-text').textContent = m.note.trim() || 'Add a comment';
  $('#size').hidden = d.boxes.length < 2; $$('#size button').forEach(b => b.setAttribute('aria-pressed', b.dataset.z === view));
  $('#prev').disabled = !cur; $('#next').disabled = cur === ALL.length - 1;
  badge();
}
function badge() { const n = picked(); $('#badge').textContent = n; $('#badge').hidden = !n; }
const urlFor = () => history.replaceState(null, '', '#/slide/' + ALL[cur]);
function jump(i, smooth) {
  i = Math.max(0, Math.min(ALL.length - 1, i));
  if (smooth && !matchMedia('(prefers-reduced-motion:reduce)').matches) { track.scrollTo({ left: i * W, behavior: 'smooth' }); return; }
  cur = i; if (W) track.scrollTo({ left: i * W, behavior: 'instant' }); paint(); urlFor();
}
track.onscroll = () => { if (!W || route !== 'slide') return; const i = Math.round(track.scrollLeft / W); if (i !== cur && slides[i]) { cur = i; paint(); urlFor(); } };
$('#prev').onclick = () => jump(cur - 1, true); $('#next').onclick = () => jump(cur + 1, true);
addEventListener('keydown', e => {
  if (route !== 'slide' || $('dialog[open]') || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  e.preventDefault(); jump(cur + (e.key === 'ArrowRight' ? 1 : -1), true);
});
$$('#size button').forEach(b => b.onclick = () => { view = b.dataset.z; track.classList.add('sizing'); slides.forEach(place); setTimeout(() => track.classList.remove('sizing'), 400); paint(); });
$$('.verdict button').forEach(b => b.onclick = () => {
  const id = ALL[cur], m = mark(id), k = m.decision === b.dataset.k ? null : b.dataset.k;
  S.marks[id] = { ...m, decision: k }; save(); paint(); if (k === 'edit' && !m.note.trim()) openNote();
});

/* ---- Comment sheet ---- */
const sheet = $('#note'), ta = $('#ta'); let noteId = null;
function openNote() { noteId = ALL[cur]; const d = BY[noteId]; $('#note-h').textContent = `${mark(noteId).decision === 'edit' ? 'What should change on' : 'Your comment on'} ${d.code}?`.replace(/^(Your comment.*)\?$/, '$1'); ta.value = mark(noteId).note; const r = $('#app').getBoundingClientRect(); sheet.style.setProperty('--x', r.left + 'px'); sheet.style.setProperty('--y', innerHeight - r.bottom + 'px'); sheet.showModal(); ta.focus(); }
const setNote = () => { S.marks[noteId] = { ...mark(noteId), note: ta.value }; save(); };
ta.oninput = setNote; $('#open-note').onclick = openNote; $('#note-done').onclick = () => sheet.close();
$$('#quick button').forEach(b => b.onclick = () => { const t = ta.value.trimEnd(); if (!t.includes(b.textContent)) { ta.value = (t ? t + '\n' : '') + b.textContent; setNote(); } });
sheet.onclose = paint; sheet.onclick = e => { if (e.target === sheet && e.clientY < sheet.getBoundingClientRect().top) sheet.close(); };

/* ---- Pinch and drag zoom ---- */
const zoom = $('#zoom'), zi = $('#zi'), pan = $('#pan'), P = new Map(); let z = 1, tx = 0, ty = 0, tap = 0, moved = 0;
const apply = () => { const r = pan.getBoundingClientRect(), mx = Math.max(0, (zi.offsetWidth * z - r.width) / 2), my = Math.max(0, (zi.offsetHeight * z - r.height) / 2); tx = Math.max(-mx, Math.min(mx, tx)); ty = Math.max(-my, Math.min(my, ty)); zi.style.transform = `translate(${tx}px,${ty}px) scale(${z})`; };
const scaleAt = (n, x, y) => { n = Math.max(1, Math.min(5, n)); const r = pan.getBoundingClientRect(), cx = x - r.left - r.width / 2, cy = y - r.top - r.height / 2; tx = cx - (cx - tx) * n / z; ty = cy - (cy - ty) * n / z; z = n; apply(); };
$('#open-zoom').onclick = () => { const d = slides[cur].d; z = 1; tx = ty = 0; zi.style.transform = ''; zi.src = `d/${d.id}.webp`; zi.alt = `${d.c.title}, version ${d.code}`; $('#zt').textContent = 'Pinch or double tap to zoom'; zoom.showModal(); };
$('#zc').onclick = () => zoom.close(); zoom.onclose = () => P.clear();
pan.onpointerdown = e => { pan.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); if (P.size === 1) moved = 0; };
pan.onpointermove = e => {
  const a = P.get(e.pointerId); if (!a) return; const b = [e.clientX, e.clientY];
  if (P.size === 2) { const o = [...P].find(q => q[0] !== e.pointerId)[1], was = Math.hypot(a[0] - o[0], a[1] - o[1]), now = Math.hypot(b[0] - o[0], b[1] - o[1]); if (was) scaleAt(z * now / was, (b[0] + o[0]) / 2, (b[1] + o[1]) / 2); moved = 99; }
  else { tx += b[0] - a[0]; ty += b[1] - a[1]; moved += Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1]); apply(); }
  P.set(e.pointerId, b);
};
pan.onpointerup = e => { P.delete(e.pointerId); if (moved > 10 || P.size) return; if (e.timeStamp - tap < 320) { scaleAt(z > 1.2 ? 1 : 2.8, e.clientX, e.clientY); tap = 0; } else tap = e.timeStamp; };
pan.onpointercancel = e => P.delete(e.pointerId);
pan.addEventListener('wheel', e => { e.preventDefault(); scaleAt(z * Math.exp(-e.deltaY / 300), e.clientX, e.clientY); }, { passive: false });

/* ---- Picks and finish ---- */
const sum = () => { const n = picked(), m = items().length; return m ? `${n} picked, ${m} of ${ALL.length} marked` : 'Nothing marked yet'; };
function drawPicks() {
  const box = $('#picks'); box.replaceChildren(); $('#picks-count').textContent = sum(); $('#picks-foot').hidden = !items().length;
  if (!items().length) { const b = el('div', 'blank'), a = el('a', 'btn', 'Look at the designs'); a.href = '#/slide'; b.append(el('h2', '', 'Your picks will collect here'), el('p', '', 'Approve a design, ask for changes or leave a comment. You don\'t have to mark every one.'), a); box.append(b); return; }
  for (const [k, t, list] of group()) {
    const s = el('section', 'grp ' + k); s.append(el('h2', '', t));
    for (const i of list) { const d = BY[i.id], a = el('a', 'pick'), im = el('img'), w = el('div'); a.href = '#/slide/' + i.id; im.src = `t/${i.id}.webp`; im.alt = ''; im.width = 176; im.height = 220; w.append(el('h3', '', `${d.code} ${d.c.title}`)); if (i.note) w.append(el('p', '', i.note)); a.append(im, w); s.append(a); }
    box.append(s);
  }
}
$('#nm').value = S.name; $('#nt').value = S.note;
$('#nm').oninput = e => { S.name = e.target.value; $('#err').textContent = ''; save(); }; $('#nt').oninput = e => { S.note = e.target.value; save(); };

/* ---- Approval document ---- */
const when = () => new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeStyle: 'short' }).format(date);
function drawDoc() {
  const a = $('#art'), it = items(), h = el('header'), lg = el('img'), dl = el('dl'); a.replaceChildren();
  lg.src = 'd/logo-red.png'; lg.alt = 'Velvet Creme Doughnut & Coffee Company'; h.append(lg, el('h2', '', 'Coffee packaging approval'));
  for (const [t, v] of [['Reviewed by', S.name.trim()], ['Date', when()], ['Approved', it.filter(i => i.decision === 'yes').length], ['With changes', it.filter(i => i.decision === 'edit').length]]) { const x = el('div'); x.append(el('dt', '', t), el('dd', '', v)); dl.append(x); }
  h.append(dl); a.append(h);
  if (S.note.trim()) { const s = el('section'); s.append(el('h2', '', 'Overall notes'), el('p', '', S.note.trim())); a.append(s); }
  for (const [k, t, list] of group()) {
    const s = el('section', k); s.append(el('h2', '', t));
    for (const i of list) { const d = BY[i.id], f = el('figure'), im = el('img'), cap = el('figcaption'); im.src = `d/${i.id}.webp`; im.width = d.w; im.height = d.h; im.alt = `${d.c.title}, version ${d.code}`; im.loading = 'lazy';
      cap.append(el('h3', '', `${d.code} ${d.c.title}`)); if (i.note) cap.append(el('p', '', i.note)); f.append(im, cap); s.append(f); }
    a.append(s);
  }
  a.append(el('footer', '', 'This approves the design direction. Final text, colors and certification marks are confirmed before printing.'));
}
const summary = () => ['VELVET CREME COFFEE PACKAGING REVIEW', `Reviewed by: ${S.name.trim()}`, `Date: ${when()}`, ...(S.note.trim() ? ['', 'Overall notes: ' + S.note.trim()] : []),
  ...group().flatMap(([, t, l]) => ['', t.toUpperCase(), ...l.map(i => `${BY[i.id].code} ${BY[i.id].c.title}${i.note ? ': ' + i.note : ''}`)])].join('\n');
const script = src => new Promise((ok, no) => { const s = el('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
let libs; const load = () => libs || (libs = Promise.all([script('jspdf.umd.min.js'), script('fonts.js')]).catch(e => { libs = null; throw e; }));
const jpg = src => new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = no; im.src = src; });
async function shrink(src, max) {
  const im = await jpg(src), z = Math.min(1, max / Math.max(im.width, im.height)), c = el('canvas'); c.width = Math.round(im.width * z); c.height = Math.round(im.height * z);
  c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); return { width: c.width, height: c.height, data: c.toDataURL('image/jpeg', .82) };
}
async function makePDF() {
  await load();
  const p = new jspdf.jsPDF({ unit: 'pt', format: 'letter', compress: true }), W = 612, H = 792, M = 46, R = [200, 36, 60], K = [43, 20, 16];
  p.addFileToVFS('r.ttf', PDF_FONTS.reg); p.addFont('r.ttf', 'S', 'normal'); p.addFileToVFS('b.ttf', PDF_FONTS.bold); p.addFont('b.ttf', 'S', 'bold');
  const clean = s => String(s).replace(/[^\n\x20-\u017e\u2013\u2014\u2018\u2019\u201c\u201d\u2022\u2026\u20ac\u2122]/gu, '');
  const font = (b, z, c = K) => { p.setFont('S', b ? 'bold' : 'normal'); p.setFontSize(z); p.setTextColor(...c); };
  let y = M; const page = () => { p.addPage(); y = M; }, need = h => { if (y + h > H - 56) page(); };
  const para = (t, x, w, z = 11) => { font(0, z); for (const ln of p.splitTextToSize(clean(t), w)) { need(z * 1.35); font(0, z); p.text(ln, x, y + z); y += z * 1.35; } };
  const logo = await jpg('d/logo-doc.jpg'); p.addImage(logo, 'JPEG', M, y, 190, 190 * logo.height / logo.width); y += 84;
  font(1, 30); p.text('Coffee packaging approval', M, y + 10); y += 30; p.setDrawColor(...R); p.setLineWidth(2.5); p.line(M, y, W - M, y); y += 22;
  const it = items(), cols = [[M, 'Reviewed by', clean(S.name.trim())], [M + 175, 'Date', when()], [M + 370, 'Approved', it.filter(i => i.decision === 'yes').length], [M + 440, 'With changes', it.filter(i => i.decision === 'edit').length]];
  let most = 1; for (const [x, t, v] of cols) { font(0, 10); p.text(t, x, y); font(1, 13); const l = p.splitTextToSize(String(v), x === M ? 165 : 185).slice(0, 3); most = Math.max(most, l.length); p.text(l, x, y + 17); } y += 14 + most * 16; p.line(M, y, W - M, y); y += 26;
  if (S.note.trim()) { font(1, 18, R); p.text('Overall notes', M, y + 8); y += 18; para(S.note.trim(), M, W - 2 * M); y += 18; }
  const TAG = { yes: [28, 122, 67], edit: [169, 103, 5], note: [110, 85, 80], no: [91, 74, 70] };
  for (const [k, t, list] of group()) {
    need(k === 'no' ? 130 : 250); font(1, 20, R); p.text(t, M, y + 12); y += 28;
    for (const i of list) {
      const d = BY[i.id], im = await shrink(`d/${i.id}.webp`, k === 'no' ? 420 : 1000), mw = k === 'no' ? 110 : 300, mh = k === 'no' ? 80 : 235, z = Math.min(mw / im.width, mh / im.height), w = im.width * z, h = im.height * z;
      font(0, 11); const tx = M + mw + 18, tw = W - M - tx, lines = i.note ? p.splitTextToSize(clean(i.note), tw) : [], fit = Math.max(0, Math.floor((h - (k === 'no' ? 40 : 66)) / 15));
      need(h + 16); p.addImage(im.data, 'JPEG', M + (mw - w) / 2, y, w, h, undefined, 'FAST');
      font(1, 15); const ti = p.splitTextToSize(`${d.code}  ${d.c.title}`, tw); p.text(ti, tx, y + 13); let ty = y + 13 + (ti.length - 1) * 17 + 17; font(1, 11, TAG[k]); p.text(tagText(i), tx, ty); ty += 22;
      if (lines.length) { if (k !== 'no') { font(1, 10); p.text(k === 'edit' ? 'Changes requested' : 'Notes', tx, ty); ty += 15; } font(0, 11); p.text(lines.slice(0, fit), tx, ty); }
      y += h + 8; if (lines.length > fit) para(lines.slice(fit).join(' '), M, W - 2 * M); y += 14;
    }
    y += 8;
  }
  const n = p.getNumberOfPages(); for (let q = 1; q <= n; q++) { p.setPage(q); font(0, 9, [110, 85, 80]); p.text('This approves the design direction. Final text, colors and certification marks are confirmed before printing.', M, H - 28); p.text(`${q} / ${n}`, W - M, H - 28, { align: 'right' }); }
  return p.output('blob');
}
const pdfName = () => `Velvet Creme packaging approval ${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}.pdf`;
const canShare = () => { try { return !!blob && matchMedia('(pointer:coarse)').matches && navigator.canShare({ files: [new File([blob], pdfName(), { type: 'application/pdf' })] }); } catch { return false; } };
const say = t => { $('#doc-msg').textContent = t; };
$('#form').onsubmit = async e => {
  e.preventDefault(); const err = $('#err'), b = $('#go'); err.textContent = '';
  if (!S.name.trim()) { err.textContent = 'Please add your name.'; $('#nm').focus(); return; }
  if (!items().length && !S.note.trim()) { err.textContent = 'Mark at least one design or write a note first.'; return; }
  b.disabled = true; b.textContent = 'Making your document'; date = new Date(); blob = null; drawDoc();
  try { blob = await makePDF(); } catch (x) { console.error(x); }
  b.disabled = false; b.textContent = 'Make my approval document';
  $('#share').hidden = !blob; $('#share').textContent = canShare() ? 'Share the PDF' : 'Download the PDF';
  say(blob ? 'Last step: send this to us with the PDF or as text.' : 'The PDF could not be made here. Copy your review as text and send it to us.');
  if (route === 'finish') location.hash = '#/document';
};
$('#share').onclick = async () => {
  if (canShare()) { try { await navigator.share({ files: [new File([blob], pdfName(), { type: 'application/pdf' })], title: 'Velvet Creme packaging approval' }); return; } catch (x) { if (x.name === 'AbortError') return; } }
  const a = el('a'), u = URL.createObjectURL(blob); a.href = u; a.download = pdfName(); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000);
};
$('#copy').onclick = async () => {
  const b = $('#copy');
  try { await navigator.clipboard.writeText(summary()); b.textContent = 'Copied'; }
  catch { const r = document.createRange(); r.selectNodeContents($('#art')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = 'Selected, now copy'; }
  setTimeout(() => b.textContent = 'Copy as text', 2500);
};

/* ---- Screens ---- */
let route = '';
function go() {
  let [, r = '', id] = location.hash.split('/');
  if (r === 'document' && !date) { history.replaceState(null, '', '#/finish'); r = 'finish'; }
  if (!['menu', 'slide', 'picks', 'finish', 'document'].includes(r)) r = 'home';
  $$('dialog[open]').forEach(d => d.close());
  route = r; const show = r === 'document' ? 'doc' : r;
  $$('.screen').forEach(s => { s.hidden = s.id !== 's-' + show; });
  $('#tabs').hidden = ['home', 'finish', 'document'].includes(r);
  $$('#tabs a').forEach(a => a.dataset.t === r ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (r === 'menu') drawMenu(); if (r === 'picks') drawPicks(); if (r === 'finish') $('#fin-sum').textContent = sum() + '.';
  if (r === 'slide') { if (BY[id]) cur = ALL.indexOf(id); layout(); paint(); if (!BY[id]) urlFor(); }
  if (r === 'home') $('#start').textContent = items().length ? `Keep looking from ${BY[ALL[cur]].code}` : 'Start looking';
  badge();
}
$('#start').onclick = () => { location.hash = '#/slide/' + (items().length ? ALL[cur] : ALL[0]); };
addEventListener('hashchange', go); go();
})();
