'use strict';
const storageKey = 'elettro-bobby-rompe-review-v1';
let items = [];
let decisions = {};
let storageAvailable = true;
try { decisions = JSON.parse(localStorage.getItem(storageKey) || '{}'); if (!decisions || Array.isArray(decisions) || typeof decisions !== 'object') decisions = {}; } catch { storageAvailable = false; }
const statuses = { pending: 'Needs review', approved: 'Approved', changes: 'Changes requested', hold: 'On hold' };
const el = (tag, className, text) => { const node = document.createElement(tag); if (className) node.className = className; if (text !== undefined) node.textContent = text; return node; };
const duration = seconds => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
const current = id => ({ status: 'pending', notes: '', ...(decisions[id] || {}) });
let toastTimer;
function toast(message) { const n = document.getElementById('toast'); n.textContent = message; n.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => n.classList.remove('show'), 2600); }
function save(id, patch) {
  decisions[id] = { ...current(id), ...patch, updatedAt: new Date().toISOString() };
  try { localStorage.setItem(storageKey, JSON.stringify(decisions)); } catch { storageAvailable = false; }
  if (!storageAvailable) { document.body.classList.add('storage-failed'); document.querySelector('.review-note').textContent = 'Browser storage is unavailable. Export your review before leaving this page.'; }
  updateSummary();
}
function addReview(parent, item) {
  const wrapper = el('div', item.type === 'audio' ? 'audio-review' : 'card-review');
  const label = el('label'); label.className = 'note-label'; label.htmlFor = `status-${item.id}`; label.textContent = 'YOUR DECISION';
  const select = el('select', 'review-select'); select.id = `status-${item.id}`; select.setAttribute('aria-label', `Decision for ${item.id}: ${item.title}`);
  for (const [value, text] of Object.entries(statuses)) { const option = el('option', '', text); option.value = value; select.append(option); }
  select.value = current(item.id).status; select.dataset.value = select.value;
  select.addEventListener('change', () => { select.dataset.value = select.value; save(item.id, { status: select.value }); applyFilters(); });
  const noteLabel = el('label', 'note-label', 'NOTES / REQUESTED CHANGES'); noteLabel.htmlFor = `notes-${item.id}`;
  const textarea = el('textarea', 'review-notes'); textarea.id = `notes-${item.id}`; textarea.placeholder = 'What works? What should change?'; textarea.value = current(item.id).notes;
  textarea.addEventListener('input', () => save(item.id, { notes: textarea.value }));
  wrapper.append(label, select, noteLabel, textarea); parent.append(wrapper);
}
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function prettyDate(iso) { const [y, m, d] = iso.split('-').map(Number); return `${MONTHS[m - 1]} ${d}, ${y}`; }
function addFileDetail(parent, item) {
  const detail = el('details', 'file-detail'); detail.append(el('summary', '', 'Original filename'), el('p', '', item.filename)); parent.append(detail);
  if (item.added) parent.append(el('p', 'added-date', 'Added ' + prettyDate(item.added)));
}
function pauseOthers(player) { document.querySelectorAll('video,audio').forEach(other => { if (other !== player) other.pause(); }); }
// Show an actual opening video frame when the player enters the viewport.
// Keep a branded still fallback if Dropbox cannot deliver a seekable video frame.
const firstFrameObserver = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver((entries, observer) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    const video = entry.target;
    observer.unobserve(video);
    if (video.preload === 'none' && video.paused) {
      video.preload = 'metadata';
      video.load();
    }
  }
}, { rootMargin: '350px 0px' }) : null;
function prepareOpeningFrame(player, wrap, item) {
  if (item.poster) { player.poster = item.poster; player.preload = 'none'; player.src = item.src; wrap.classList.add('static-poster'); return; }
  wrap.append(el('div', 'first-frame-preview', '▶'));
  player.preload = 'none';
  player.src = item.src + (item.src.includes('#') ? '' : '#t=0.08');
  const ready = () => wrap.classList.add('first-frame-ready');
  player.addEventListener('loadeddata', ready, { once: true });
  player.addEventListener('seeked', ready, { once: true });
  player.addEventListener('play', ready, { once: true });
  player.addEventListener('loadedmetadata', () => {
    if (player.paused && player.readyState < 2) {
      try { player.currentTime = Math.min(0.08, Math.max(0, player.duration - 0.01)); } catch (_) {}
    }
  }, { once: true });
  if (firstFrameObserver) firstFrameObserver.observe(player);
  else player.preload = 'metadata';
}
function render(item) {
  const article = el('article', item.type === 'audio' ? 'audio-card' : 'media-card'); article.id = item.id; article.dataset.itemId = item.id; if (item.projectBatch) article.classList.add('dec22-card'); if (item.role) article.dataset.role = item.role;
  if (item.type === 'audio') {
    article.append(el('div', 'audio-icon', '♫'));
    const body = el('div', 'audio-main'); body.append(el('span', 'track-id', `${item.id} / ORIGINAL MUSIC`), el('h3', '', item.title));
    const player = el('audio'); player.controls = true; player.preload = 'none'; player.src = item.src; player.setAttribute('aria-label', `${item.id}: ${item.title}`); player.addEventListener('play', () => pauseOthers(player)); body.append(player); addFileDetail(body, item); article.append(body); addReview(article, item);
    document.querySelector(`[data-audio="${item.section}"]`).append(article);
  } else {
    const wrap = el('div', 'player-wrap'); const player = el('video'); player.controls = true; player.playsInline = true; prepareOpeningFrame(player, wrap, item); player.setAttribute('aria-label', `${item.id}: ${item.title}`); player.addEventListener('play', () => pauseOthers(player));
    player.append(el('p', '', 'Your browser does not support this video.'));
    wrap.append(player, el('span', 'video-ref', item.id)); if (item.duration) wrap.append(el('span', 'duration', duration(item.duration)));
    const body = el('div', 'card-body'); if (item.role === 'reference') body.append(el('span', 'card-role reference-role', 'REFERENCE')); else if (item.role === 'final') body.append(el('span', 'card-role final-role', 'FINAL CUT')); body.append(el('h3', 'card-title', item.title));
    const folder = (item.sourcePath || '').split('/').slice(1, -1).join(' / '); body.append(el('p', 'source-folder', folder || (item.section === 'fun' ? 'Just for Fun / Finished cut' : 'Rompe / Brand film'))); if (item.reviewHighlight) { const feature = el('a', 'feature-great-one', item.reviewHighlight + ' ↗'); feature.href = item.sourceUrl; feature.target = '_blank'; feature.rel = 'noopener noreferrer'; feature.title = item.note || item.title; body.append(feature); article.classList.add('featured-clip'); }
    const original = el('a', 'dropbox-link', 'Open in Dropbox ↗'); original.href = item.sourceUrl; original.target = '_blank'; original.rel = 'noopener'; body.append(original); if (item.inspirationUrl) { const inspiration = el('a', 'dropbox-link', 'View inspiration ↗'); inspiration.href = item.inspirationUrl; inspiration.target = '_blank'; inspiration.rel = 'noopener noreferrer'; body.append(inspiration); } addFileDetail(body, item); addReview(body, item); article.append(wrap, body); const target = item.projectBatch && item.role === 'reference' ? document.querySelector(`[data-project-ref="${item.section}"]`) : document.querySelector(`[data-section="${item.section}"]`); target.append(article);
  }
}
const PROJECT_GROUPS = [{"id":"dec22-bam-bam","label":"Bam Bam Viral","refs":"Reference videos","cuts":"Numbered gallery","refCount":2,"cutCount":10},{"id":"dec22-husband-wife","label":"Husband Dumb Wife Smart","cuts":"","refCount":0,"cutCount":2},{"id":"dec22-sexy-dj","label":"Sexy DJ Rave","refs":"Reference video","cuts":"Numbered gallery","refCount":1,"cutCount":29},{"id":"dec22-spanish-rap","label":"Spanish Rap Viral","refs":"Reference videos","cuts":"Finalized 45-second video","refCount":3,"cutCount":1}];
const PROJECT_LABELS = Object.fromEntries(PROJECT_GROUPS.map(g => [g.id, g.label]));
const COLLECTION_LABELS = { ...PROJECT_LABELS, fun: 'Just for Fun', rompe: 'Rompe', limoncito: 'Limoncito', 'mojito-magico': 'Mojito Mágico', 'pop-that-pina': 'Pop That Piña' };
function appendProjectCards(container, list, group) {
  const project = el('section', 'dated-project'); project.dataset.projectGroup = group.id;
  const heading = el('h4', 'project-heading', group.label); heading.append(el('span', 'project-count', list.length + ' videos')); project.append(heading);
  const refs = list.filter(i => i.role === 'reference');
  const cuts = list.filter(i => i.role !== 'reference');
  for (const [subset, label, extraClass] of [[refs, group.refs, ' reference-grid'], [cuts, group.cuts, group.id === 'dec22-spanish-rap' ? ' final-grid' : '']]) {
    if (!subset.length) continue;
    if (label) project.append(el('h5', 'project-subheading', label));
    const grid = el('div', 'media-grid' + extraClass);
    for (const item of subset) { const card = document.getElementById(item.id); if (card) grid.append(card); }
    project.append(grid);
  }
  container.append(project);
}
let viewMode = 'collections'; let origins = [];
const FORMATS = [['video', 'Videos'], ['audio', 'Songs'], ['image', 'Images']];
const VIEW_HASH = { collections: '#collections', newest: '#newest', format: '#format' };
function setView(mode, scroll = true) {
  if (mode === viewMode || !items.length) return;
  const view = document.getElementById('newest-view'); const groups = document.getElementById('newest-groups');
  if (viewMode !== 'collections') {
    for (const { card, parent } of origins) { parent.append(card); card.querySelectorAll('.collection-tag').forEach(t => t.remove()); }
    groups.replaceChildren(); origins = [];
  }
  viewMode = mode;
  if (mode !== 'collections') {
    origins = [...document.querySelectorAll('[data-item-id]')].map(card => ({ card, parent: card.parentElement }));
    const byNewest = [...items].sort((x, y) => (y.added || '0000-00-00').localeCompare(x.added || '0000-00-00'));
    const buckets = mode === 'newest'
      ? [...new Set(items.map(i => i.added || '0000-00-00'))].sort().reverse().map(date => ({ label: date === '2026-12-22' && items.some(i => i.projectBatch === '2026-12-22-23') ? 'December 22–23, 2026' : date === '0000-00-00' ? 'Earlier' : prettyDate(date), list: items.filter(i => (i.added || '0000-00-00') === date) }))
      : FORMATS.map(([type, label]) => ({ label, list: byNewest.filter(i => i.type === type) }));
    for (const { label, list } of buckets) {
      if (!list.length) continue;
      const block = el('div', 'date-group-block'); const audioGrid = el('div', 'audio-grid'); const mediaGrid = el('div', 'media-grid');
      block.append(el('h3', 'date-group', label));
      block.firstChild.append(el('span', '', `${list.length} item${list.length === 1 ? '' : 's'}`));
      const grouped = mode === 'newest' ? list.filter(i => i.projectBatch === '2026-12-22-23') : [];
      if (grouped.length) for (const group of PROJECT_GROUPS) {
        const projectItems = grouped.filter(i => i.section === group.id);
        if (projectItems.length) appendProjectCards(block, projectItems, group);
      }
      block.append(audioGrid, mediaGrid);
      for (const item of list.filter(i => !grouped.includes(i))) {
        const card = document.getElementById(item.id); if (!card) continue;
        const holder = card.querySelector('.card-body, .audio-main'); if (holder) holder.prepend(el('span', 'collection-tag', COLLECTION_LABELS[item.section] || item.section));
        (item.type === 'audio' ? audioGrid : mediaGrid).append(card);
      }
      if (!audioGrid.children.length) audioGrid.remove();
      if (!mediaGrid.children.length) mediaGrid.remove();
      groups.append(block);
    }
    document.getElementById('newest-title').firstChild.textContent = mode === 'format' ? 'BY FORMAT' : 'NEWEST';
    document.getElementById('newest-eyebrow').textContent = mode === 'format' ? 'VIDEOS / SONGS / IMAGES' : 'LATEST FIRST';
    document.getElementById('newest-blurb').textContent = mode === 'format' ? 'Everything sorted by what it is, newest first within each type.' : 'Everything, newest additions on top, grouped by the day it was added.';
  }
  document.body.classList.toggle('newest-mode', mode !== 'collections'); view.hidden = mode === 'collections';
  for (const [m, id] of [['collections', 'view-collections'], ['newest', 'view-newest'], ['format', 'view-format']]) document.getElementById(id).setAttribute('aria-pressed', String(m === mode));
  try { history.replaceState(null, '', VIEW_HASH[mode]); } catch {}
  applyFilters(); if (scroll) { const bar = document.querySelector('.toolbar'); if (bar) bar.scrollIntoView({ block: 'start' }); }
}
document.getElementById('view-newest').addEventListener('click', () => setView('newest'));
document.getElementById('view-format').addEventListener('click', () => setView('format'));
document.getElementById('view-collections').addEventListener('click', () => setView('collections'));
function updateCounts() {
  const n = (list, type) => list.filter(i => i.type === type).length; const pad = v => String(v).padStart(2, '0');
  const strongs = document.querySelectorAll('.inventory strong');
  if (strongs[0]) strongs[0].firstChild.textContent = String(n(items, 'video'));
  if (strongs[1]) strongs[1].firstChild.textContent = pad(n(items, 'audio'));
  for (const link of document.querySelectorAll('.section-nav a')) {
    const section = link.getAttribute('href').slice(1); const span = link.querySelector('span'); if (!span) continue;
    if (section === 'angry-wife') continue;
    span.textContent = pad(items.filter(i => i.section === section).length);
  }
  for (const section of document.querySelectorAll('.collection[id]')) {
    const total = section.querySelector('.collection-total'); if (!total || section.id === 'angry-wife' || section.id === 'newest-view') continue;
    const list = items.filter(i => i.section === section.id); const v = n(list, 'video'); const a = n(list, 'audio');
    const parts = []; if (v) parts.push(`${v} VIDEO${v === 1 ? '' : 'S'}`); if (a) parts.push(`${a} TRACK${a === 1 ? '' : 'S'}`);
    total.textContent = parts.join(' / ') || '0 VIDEOS';
  }
}
function applyFilters() {
  const query = document.getElementById('search').value.trim().toLowerCase(); const status = document.getElementById('status-filter').value; let visible = 0;
  for (const item of items) { const match = (!query || `${item.id} ${item.title} ${item.filename}`.toLowerCase().includes(query)) && (status === 'all' || current(item.id).status === status); document.getElementById(item.id).hidden = !match; if (match) visible++; }
  document.getElementById('visible-count').textContent = `${visible} of ${items.length} items`;
  for (const section of document.querySelectorAll('.collection:not(.pina):not(.feature-row):not(#newest-view)')) { const sectionItems = section.querySelectorAll('[data-item-id]'); section.hidden = sectionItems.length > 0 && [...sectionItems].every(n => n.hidden); }
  document.getElementById('pop-that-pina').hidden = Boolean(query) || status !== 'all';
  for (const block of document.querySelectorAll('.date-group-block, .dated-project')) block.hidden = [...block.querySelectorAll('[data-item-id]')].every(n => n.hidden);
}
function updateSummary() {
  const values = items.map(item => current(item.id)); const approved = values.filter(v => v.status === 'approved').length; const changes = values.filter(v => v.status === 'changes').length; const hold = values.filter(v => v.status === 'hold').length; const notes = values.filter(v => v.notes.trim()).length;
  document.getElementById('review-count').textContent = approved + changes + hold;
  document.getElementById('review-summary').textContent = `${approved} approved · ${changes} changes requested · ${hold} on hold · ${notes} with notes`;
}
function summaryText() {
  const lines = ['BOBBY × ROMPE / CREATIVE REVIEW', new Date().toLocaleString(), ''];
  for (const item of items) { const value = current(item.id); lines.push(`${item.id} | ${statuses[value.status]} | ${item.title}`, `File: ${item.filename}${item.added ? ' | Added: ' + prettyDate(item.added) : ''}`); if (value.notes.trim()) lines.push(`Notes: ${value.notes.trim()}`); lines.push(''); }
  return lines.join('\n');
}
document.getElementById('search').addEventListener('input', applyFilters);
document.getElementById('status-filter').addEventListener('change', applyFilters);
document.getElementById('export-review').addEventListener('click', () => { if (!items.length) return toast('The collection is still loading.'); const url = URL.createObjectURL(new Blob([summaryText()], { type: 'text/plain;charset=utf-8' })); const a = document.createElement('a'); a.href = url; a.download = `bobby-rompe-review-${new Date().toISOString().slice(0, 10)}.txt`; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000); toast('Review exported. Share the downloaded file.'); });
document.getElementById('copy-review').addEventListener('click', async () => { if (!items.length) return toast('The collection is still loading.'); try { await navigator.clipboard.writeText(summaryText()); toast('Review summary copied.'); } catch { toast('Please use Export review to download your summary.'); } });
fetch('gallery.json?v=' + Date.now(), { cache: 'no-store' }).then(r => { if (!r.ok) throw new Error('Gallery unavailable'); return r.json(); }).then(data => { if (!Array.isArray(data) || data.some(item => !item.src)) throw new Error('Media preparation in progress'); items = data; items.forEach(render);
  // Move existing full player cards into the featured row without duplicating entries.
  const featuredGrid = document.querySelector('[data-featured="angry-wife"]');
  for (const id of ['LIM-15','LIM-17','LIM-04']) {
    const card = document.getElementById(id);
    if (card && featuredGrid) featuredGrid.append(card);
  }
  document.getElementById('load-status').textContent = ''; updateCounts(); applyFilters(); updateSummary(); if (location.hash === '#format') setView('format', false); else if (location.hash === '' || location.hash === '#newest') setView('newest', false); }).catch(() => { document.getElementById('load-status').textContent = 'The media collection is being prepared. Please refresh shortly.'; });
