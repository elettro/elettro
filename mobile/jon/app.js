(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (t, cls, txt) => { const n = document.createElement(t); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; };
const img = (src, cls = '') => { const n = el('img', cls); n.src = src; n.alt = ''; n.loading = 'lazy'; n.draggable = false; return n; };
const out = a => { a.target = '_blank'; a.rel = 'noopener'; return a; };
const d = new Date(), TODAY = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const poster = v => v.party ? 'img/party.webp' : `/jon/img/${v.id}.jpg`;
const source = v => v.party ? DROPBOX.party + '&raw=1' : `/tour/${v.artist === 'marley' ? 'stephen' : 'stoopid'}/m/v/${v.id}.mp4`;
const age = v => v.end && v.end < TODAY ? 'This show has passed' : v.first && v.first < TODAY ? 'Some dates have passed' : '';

let toastT; const toast = t => { const n = $('#toast'); n.textContent = t; n.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => n.classList.remove('on'), 2400); };
async function copy(text) { try { await navigator.clipboard.writeText(text); return true; } catch { return false; } }
function open(dlg) { const r = $('#app').getBoundingClientRect(); dlg.style.setProperty('--x', r.left + 'px'); dlg.style.setProperty('--y', innerHeight - r.bottom + 'px'); dlg.showModal(); }
$$('[data-close]').forEach(b => b.onclick = () => b.closest('dialog').close());
$('#cap').onclick = e => { if (e.target === e.currentTarget && e.clientY < e.target.getBoundingClientRect().top) e.target.close(); };

/* ---- Shows ---- */
const upcoming = a => SHOWS.filter(s => s.end >= TODAY && (!a || s.artist === a)).sort((x, y) => x.end < y.end ? -1 : 1);
function drawShows(box, list, artist) {
  box.replaceChildren(...list.map(s => {
    const a = out(el('a', 'show t-' + s.artist)), t = el('time', '', s.day), w = el('div'); a.href = s.link;
    t.prepend(el('small', '', s.month)); w.append(el('b', '', s.what), artist ? s.where : `${ARTISTS[s.artist].name}, ${s.where.split(', ').slice(-2).join(', ')}`);
    a.append(t, w, el('em', '', s.act)); return a;
  }));
  if (!list.length) { const p = el('p', 'none', 'No upcoming shows listed. '), a = out(el('a', '', 'Check the tour page')); a.href = ARTISTS[artist || 'stoopid'].tour; p.append(a); box.append(p); }
}

/* ---- Film ---- */
$('#film-link').href = DROPBOX.film + '&dl=0';
$('#film-play').onclick = () => {
  const v = el('video'); v.controls = true; v.playsInline = true; v.poster = 'img/film.webp'; v.src = DROPBOX.film + '&raw=1'; v.setAttribute('aria-label', 'Elettro and Silverback Music film');
  v.onerror = () => { v.remove(); $('#film img').hidden = false; $('#film-play').hidden = false; $('#film-fail').hidden = false; };
  $('#film-fail').hidden = true; $('#film img').hidden = true; $('#film-play').hidden = true; $('#film').append(v); v.play().catch(() => {}); v.focus();
};

/* ---- Artists ---- */
let artist = 'stoopid';
function drawArtist() {
  const a = ARTISTS[artist];
  $$('#s-artist .seg a').forEach(x => x.dataset.a === artist ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'));
  $('.cover').className = 'cover ' + artist; $('#a-img').src = artist === 'marley' ? 'img/marley.webp' : 'img/band.webp';
  $('#a-name').textContent = a.name; $('#a-line').textContent = a.line; drawShows($('#a-shows'), upcoming(artist), artist);
  $('#a-vids').replaceChildren(...VIDEOS.filter(v => v.artist === artist).map(v => { const n = el('a', 'vid'), f = el('div', 'fr'); n.href = '#/videos/' + v.id; f.append(img(poster(v))); if (age(v)) f.append(el('em', '', v.end < TODAY ? 'Show passed' : 'Some dates passed')); n.append(f, v.title); return n; }));
  $('#a-merch').replaceChildren(...a.merch.map(([name, file, tint, handle]) => { const n = out(el('a', 'item')), f = el('div', 'fr'); n.href = a.store + (artist === 'marley' ? 'product/' : 'products/') + handle; f.style.setProperty('--tint', tint); f.append(img(`img/${file}.webp`)); n.append(f, name); return n; }));
  const all = out(el('a', 'item all', 'See the store')); all.href = a.store; $('#a-merch').append(all);
  $('#a-kits').replaceChildren(...a.kits.map(([t, s, u]) => { const n = el('a'), w = el('span'); n.href = u; w.append(el('b', '', t), s); n.append(w); return n; }));
  $$('.reel').forEach(r => { r.scrollLeft = 0; });
}

/* ---- Videos ---- */
const feed = $('#feed'); let cur = 0, clips = [], player = null, loud = false, settle = 0;
clips = VIDEOS.map(v => {
  const c = el('div', 'clip'), p = el('i', 'play'); p.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg>';
  c.append(img(poster(v), 'glow')); if (v.party) { const k = el('div', 'partycard'); k.append(el('b', '', 'See it at a Slightly Stoopid birthday')); c.append(k); } else c.append(img(poster(v), 'still'));
  c.append(p); c.onclick = toggle; feed.append(c); return c;
});
function stop() { clearTimeout(settle); if (!player) return; const p = player; player = null; p.onerror = null; p.pause(); p.removeAttribute('src'); p.load(); p.remove(); clips.forEach(c => c.classList.remove('playing')); }
function start() {
  if (player) return player;
  const v = VIDEOS[cur], c = clips[cur], p = player = el('video'); $('.fail', c)?.remove();
  p.playsInline = true; p.setAttribute('playsinline', ''); p.loop = true; p.muted = !loud; p.preload = 'auto'; p.setAttribute('aria-label', v.title);
  p.onplaying = () => { p.classList.add('on'); c.classList.add('playing'); $('.partycard', c)?.remove(); }; p.onpause = () => c.classList.remove('playing');
  p.onerror = () => { stop(); const f = el('p', 'fail', 'This video is not loading here. '), a = out(el('a', '', v.party ? 'Open it in Dropbox' : 'Open the file')); a.href = v.party ? DROPBOX.party + '&dl=0' : source(v); f.append(a); c.append(f); };
  p.src = source(v); c.append(p); return p;
}
function toggle(e) { if (e?.target.closest?.('a')) return; const p = start(); if (p.paused) p.play().catch(() => {}); else p.pause(); }
$('#sound').onclick = () => {
  loud = !loud; $('#sound').setAttribute('aria-pressed', loud); 
  $('#sound-x').setAttribute('d', loud ? 'M17 9a4 4 0 0 1 0 6M19.5 6.5a8 8 0 0 1 0 11' : 'M17 9l5 6M22 9l-5 6');
  if (player) player.muted = !loud; if (loud && (!player || player.paused)) toggle();
};
function arrive() {
  stop(); const v = VIDEOS[cur], old = age(v), passed = v.end && v.end < TODAY;
  $('#v-title').textContent = v.title; $('#v-pos').textContent = `${cur + 1} of ${VIDEOS.length}`; $('#v-sub').textContent = [ARTISTS[v.artist].name, old].filter(Boolean).join('. '); $('#v-sub').className = old ? 'old' : '';
  $('#v-cap').hidden = !v.body; const a = $('#v-link'); a.textContent = v.party ? 'Live screen plan' : passed || v.first ? 'Tour dates' : 'Tickets';
  a.href = v.party ? '#/multicam' : passed ? ARTISTS[v.artist].tour : v.link; if (v.party) a.removeAttribute('target'); else a.target = '_blank';
  $('#v-share').textContent = 'Share'; clips.forEach((c, n) => { c.inert = n !== cur; });
  // The party video streams from Dropbox, so it waits for a tap.
  if (!v.party && !calm.matches) settle = setTimeout(() => { if (route === 'videos') start().play().catch(() => {}); }, 300);
}
const here = () => history.replaceState(null, '', '#/videos/' + VIDEOS[cur].id);
feed.onscroll = () => { const h = feed.clientHeight; if (!h || route !== 'videos' || resizing) return; const n = Math.round(feed.scrollTop / h); if (n !== cur && clips[n]) { cur = n; arrive(); here(); } };
let resizing = false; const place = () => { resizing = true; feed.scrollTo({ top: cur * feed.clientHeight, behavior: 'instant' }); requestAnimationFrame(() => requestAnimationFrame(() => { resizing = false; })); };
new ResizeObserver(place).observe(feed);
addEventListener('keydown', e => {
  if (route !== 'videos' || $('dialog[open]')) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); const n = Math.max(0, Math.min(clips.length - 1, cur + (e.key === 'ArrowDown' ? 1 : -1))); feed.scrollTo({ top: n * feed.clientHeight, behavior: calm.matches ? 'instant' : 'smooth' }); }
  else if (e.key === ' ' && !e.target.closest('button,a')) { e.preventDefault(); toggle(); }
});
document.addEventListener('visibilitychange', () => { if (document.hidden && player) player.pause(); });

/* Share the real video file where the phone allows it, otherwise save it. The file is kept so a second tap is instant. */
const files = {};
$('#v-share').onclick = async () => {
  const v = VIDEOS[cur], b = $('#v-share');
  if (v.party) return send(DROPBOX.party + '&dl=0', v.title);
  try {
    if (!files[v.id]) { b.textContent = 'Getting video'; const r = await fetch(source(v)); if (!r.ok) throw new Error(r.status); files[v.id] = new File([await r.blob()], v.id.replace(/_/g, '-') + '.mp4', { type: 'video/mp4' }); }
    if (VIDEOS[cur] !== v) return;
    const f = files[v.id]; b.textContent = 'Share';
    if (navigator.canShare?.({ files: [f] })) {
      try { await navigator.share({ files: [f] }); } catch (x) { if (x.name === 'NotAllowedError') b.textContent = 'Tap to share'; }
    } else { const a = el('a'), u = URL.createObjectURL(f); a.href = u; a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(u), 60000); toast('Video saved'); }
  } catch { if (VIDEOS[cur] === v) b.textContent = 'Share'; toast('The video could not be downloaded'); }
};
async function send(url, title) {
  if (navigator.share) { try { await navigator.share({ title, url }); return; } catch (x) { if (x.name === 'AbortError') return; } }
  toast(await copy(url) ? 'Link copied' : url);
}
$$('[data-send]').forEach(b => b.onclick = () => send(b.dataset.send, b.dataset.t));

/* ---- Caption ---- */
let platform = 'ig';
function drawCap() {
  const v = VIDEOS[cur]; $$('#cap [data-c]').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === platform));
  $('#cap-t').textContent = platform === 'ig' ? `${v.body}\nTickets: link in bio.${TRACK[v.artist]}\n\n${TAGS[v.artist]}` : `${v.fb || v.body}\nTickets: ${v.link}${TRACK[v.artist]}`;
  $('#cap-warn').textContent = v.end < TODAY ? 'This caption is for a show that has passed. Update it before you post.' : v.first < TODAY ? 'Some dates in this caption have passed. Update it before you post.' : ''; $('#cap-copy').textContent = 'Copy caption';
}
$$('#cap [data-c]').forEach(b => b.onclick = () => { platform = b.dataset.c; drawCap(); });
$('#v-cap').onclick = () => { drawCap(); open($('#cap')); };
$('#cap-copy').onclick = async () => { if (await copy($('#cap-t').textContent)) $('#cap-copy').textContent = 'Copied'; else { const s = getSelection(); s.selectAllChildren($('#cap-t')); $('#cap-copy').textContent = 'Selected, now copy'; } };

/* ---- One sheets ---- */
const SHEETS = { plan: ['Live screen plan', '/jon/img/multicam-silverback-fan-window.jpg', '/jon/elettro-multicam-silverback-fan-window-plan.pdf', 'Elettro MultiCam live screen show plan for Slightly Stoopid, prepared for Silverback Management'], one: ['Fan one sheet', '/jon/img/multicam-reggae-onesheet.jpg', '/jon/elettro-multicam-reggae-onesheet.pdf', 'Elettro MultiCam one sheet: thousands of fans filming, your show from every angle'] };
const page = $('#rd-page');
function zoom(on, x = .5, y = .5) { page.classList.toggle('in', on); $('#rd-zoom').setAttribute('aria-label', on ? 'Zoom out' : 'Zoom in'); if (on) { page.scrollLeft = x * page.scrollWidth - page.clientWidth / 2; page.scrollTop = y * page.scrollHeight - page.clientHeight / 2; } }
$('#rd-zoom').onclick = e => { const r = $('#rd-img').getBoundingClientRect(), k = e.detail > 0; zoom(!page.classList.contains('in'), k ? (e.clientX - r.left) / r.width : .5, k ? (e.clientY - r.top) / r.height : 0); };
$$('[data-sheet]').forEach(b => b.onclick = () => { const [t, i, p, alt] = SHEETS[b.dataset.sheet]; $('#rd-h').textContent = t; $('#rd-img').src = i; $('#rd-img').alt = alt; $('#rd-pdf').href = p; zoom(false); open($('#reader')); });

/* ---- Screens ---- */
const PARENT = { multicam: 'show', ar: 'show', remote: 'show' }, SCREENS = ['home', 'videos', 'artist', 'show', 'multicam', 'ar', 'remote'], tops = {};
let route = '';
function go() {
  let [, r = '', id] = location.hash.split('/'); if (!SCREENS.includes(r)) r = 'home';
  $$('dialog[open]').forEach(x => x.close()); const from = route; if (from) tops[from] = $('#s-' + from).scrollTop;
  stop(); $('#film video')?.pause(); route = r;
  $$('.screen').forEach(s => { s.hidden = s.id !== 's-' + r; });
  const tab = PARENT[r] || r; $$('.tabs a').forEach(a => a.dataset.t === tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (r === 'artist') { const was = artist; if (ARTISTS[id]) artist = id; drawArtist(); if (was !== artist) tops.artist = 0; }
  if (r === 'videos') { const n = VIDEOS.findIndex(v => v.id === id); if (n >= 0) cur = n; place(); arrive(); if (n < 0) here(); }
  else $('#s-' + r).scrollTop = PARENT[r] ? 0 : tops[r] || 0;
}
// Inside the phone frame on /jon, links to other pages replace the whole page, not just the frame.
if (self !== top) {
  document.documentElement.classList.add('framed');
  document.addEventListener('click', e => { const a = e.target.closest('a[href]'); if (a && a.target !== '_blank' && !a.getAttribute('href').startsWith('#')) a.target = '_top'; }, true);
}
drawShows($('#next'), upcoming().slice(0, 3));
addEventListener('hashchange', go); go();
})();
