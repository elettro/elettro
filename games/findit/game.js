import { OFFER, HIDDEN, DRAWN, SPOTS } from "./data.js";

const W = 1536, H = 768, SIZE = 26, HINT_COST = 15;
const FLAG = { x: 403, y: 158, w: 60, h: 32, pole: 431 };
const INK = "#2a2326", LIT = "#f3ea4b", RED = "#d3273f";
const $ = id => document.getElementById(id);
const cv = $("city"), ctx = cv.getContext("2d"), stage = $("stage");
const calm = matchMedia("(prefers-reduced-motion: reduce)");

const art = {};            // sprites by id
let city, cityHalf, flagArt;
let vw = 0, vh = 0, dpr = 1;
let cam = { x: 1180, y: 384, z: 1 }, fly = null;
let mode = "intro";        // intro, play, flag, won
let items = [], picked = null;
let elapsed = 0, lastTick = 0, hints = 0;
let marks = [], misses = [], pulse = null, bits = [];
let cross = null;          // keyboard cursor, in drawing units
let queued = false;

/* ---------- loading ---------- */
const load = src => new Promise((ok, no) => {
  const i = new Image();
  i.onload = () => ok(i);
  i.onerror = () => no(new Error(src));
  i.src = src;
});
const sheet = (w, h) => Object.assign(document.createElement("canvas"), { width: w, height: h });

async function boot() {
  const start = $("start");
  start.disabled = true;
  start.textContent = "Drawing the city";
  try {
    const [c, logo] = await Promise.all([
      load("img/city.webp"), load("/images/Elettro-logo-black.png"),
      ...HIDDEN.map(async h => { art[h.id] = await load(`img/${h.id}.webp`); })
    ]);
    city = c;
    cityHalf = sheet(2048, 1024);
    cityHalf.getContext("2d").drawImage(c, 0, 0, 2048, 1024);
    flagArt = sheet(480, 256);
    const f = flagArt.getContext("2d");
    f.fillStyle = LIT; f.fillRect(0, 0, 480, 256);
    const lw = 430, lh = lw * logo.naturalHeight / logo.naturalWidth;
    f.drawImage(logo, 25, (256 - lh) / 2, lw, lh);
    newRound();
    start.disabled = false;
    start.textContent = "Start looking";
    paint();
  } catch (e) {
    start.disabled = false;
    start.textContent = "Try loading again";
  }
}

/* ---------- setting up a round ---------- */
function shuffle(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function newRound() {
  const drawn = shuffle(DRAWN).slice(0, 4).map(d => ({ ...d }));
  // Keep hidden things clear of everything the drawing itself might ask for.
  const free = shuffle(SPOTS).filter(([x, y]) =>
    DRAWN.every(d => Math.hypot(d.x - x, d.y - (y - SIZE / 2)) > d.r + SIZE / 2));
  // Two in each third of the city, never close together.
  const spots = [], room = [2, 2, 2];
  for (const [x, y] of free) {
    const third = Math.min(2, Math.floor(x / (W / 3)));
    if (room[third] && spots.every(s => Math.hypot(s[0] - x, s[1] - y) > 110)) {
      room[third]--; spots.push([x, y]);
    }
  }
  const hidden = shuffle(HIDDEN).slice(0, spots.length)
    .map((h, i) => ({ ...h, x: spots[i][0], y: spots[i][1] + 1 - SIZE / 2, r: 17, sprite: true }));
  items = shuffle([...hidden, ...drawn]);
  marks = []; misses = []; pulse = null; bits = []; picked = null;
  elapsed = 0; hints = 0;
  buildTray();
  hud();
}

function buildTray() {
  $("list").replaceChildren(...items.map(it => {
    const li = document.createElement("li"), b = document.createElement("button");
    const c = sheet(162, 162), g = c.getContext("2d"), s = document.createElement("span");
    b.type = "button";
    s.textContent = it.name;
    if (it.sprite) g.drawImage(art[it.id], 0, 0, 162, 162);
    else {
      const k = city.naturalWidth / W, r = it.r + 3;
      g.beginPath(); g.arc(81, 81, 79, 0, 7); g.clip();
      g.fillStyle = "#fdfdfd"; g.fillRect(0, 0, 162, 162);
      g.drawImage(city, (it.x - r) * k, (it.y - r) * k, 2 * r * k, 2 * r * k, 0, 0, 162, 162);
    }
    b.append(c, s);
    b.addEventListener("click", () => pick(it));
    li.append(b);
    it.li = li; it.btn = b;
    label(it);
    return li;
  }));
}

function label(it) {
  it.btn.setAttribute("aria-label", it.name + (it.found ? ", found" : ""));
  it.btn.setAttribute("aria-pressed", String(picked === it));
  it.li.className = it.found ? "got" : "";
}

function pick(it) {
  if (mode !== "play") return;
  if (it.found) { flyTo(it.x, it.y, Math.max(cam.z, minZ() * 1.8)); return; }
  picked = picked === it ? null : it;
  items.forEach(label);
  if (picked) say(`Looking for: ${it.name}`);
}

/* ---------- camera ---------- */
const minZ = () => Math.max(vw / W, vh / H);
const maxZ = () => minZ() * 5;
function clamp(c) {
  c.z = Math.min(maxZ(), Math.max(minZ(), c.z));
  const hw = vw / 2 / c.z, hh = vh / 2 / c.z;
  c.x = Math.min(W - hw, Math.max(hw, c.x));
  c.y = Math.min(H - hh, Math.max(hh, c.y));
  return c;
}
function flyTo(x, y, z, ms = 700) {
  const to = clamp({ x, y, z });
  if (calm.matches) { cam = to; fly = null; paint(); return; }
  fly = { from: { ...cam }, to, t0: performance.now(), ms };
  paint();
}
function zoomAt(px, py, k) {
  fly = null;
  const wx = cam.x + (px - vw / 2) / cam.z, wy = cam.y + (py - vh / 2) / cam.z;
  const z = Math.min(maxZ(), Math.max(minZ(), cam.z * k));
  cam = clamp({ z, x: wx - (px - vw / 2) / z, y: wy - (py - vh / 2) / z });
  paint();
}

/* The empty sky, top right of the drawing, is where the words go. */
const skyCam = () => ({ x: 1215, y: 0, z: minZ() });
function placeSky() {
  const c = clamp(skyCam());
  const sx = x => (x - c.x) * c.z + vw / 2, sy = y => (y - c.y) * c.z + vh / 2;
  const l = Math.max(0, sx(925)), r = Math.min(vw, sx(1530));
  const t = Math.max(vw < 700 ? 50 : 8, sy(0)), b = Math.max(t + 150, sy(415));
  Object.assign($("sky").style, { left: l + "px", top: t + "px", width: r - l + "px", height: b - t + "px" });
  $("sky").style.setProperty("--big", Math.round(Math.max(44, Math.min(150, (r - l) * .27, (b - t) * .36))) + "px");
}

function resize() {
  const r = stage.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const wasMin = !vw || cam.z <= minZ() * 1.01;
  vw = r.width; vh = r.height;
  dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  cv.width = Math.round(vw * dpr); cv.height = Math.round(vh * dpr);
  if (wasMin) cam.z = 0;
  fly = null;
  if (mode === "intro" || mode === "won") cam = skyCam();
  clamp(cam);
  placeSky();
  draw(performance.now());
}

/* ---------- drawing ---------- */
function paint() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(t => { queued = false; if (draw(t)) paint(); });
}

function draw(now) {
  let busy = false;
  if (fly) {
    const p = Math.min(1, Math.max(0, (now - fly.t0) / fly.ms)), e = p < .5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2;
    const { from: a, to: b } = fly;
    cam = clamp({ x: a.x + (b.x - a.x) * e, y: a.y + (b.y - a.y) * e, z: a.z * (b.z / a.z) ** e });
    if (p === 1) fly = null; else busy = true;
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = "#fdfdfd";
  ctx.fillRect(0, 0, cv.width, cv.height);
  if (!city) return busy;

  const s = cam.z * dpr;
  ctx.setTransform(s, 0, 0, s, cv.width / 2 - cam.x * s, cv.height / 2 - cam.y * s);
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(s < 1.5 ? cityHalf : city, 0, 0, W, H);
  if (mode !== "intro") for (const it of items)
    if (it.sprite) ctx.drawImage(art[it.id], it.x - SIZE / 2, it.y - SIZE / 2, SIZE, SIZE);

  if (mode === "flag" || mode === "won") busy = drawFlag(now) || busy;

  const u = 1 / cam.z;   // one screen pixel, in drawing units
  for (const m of marks) {
    const p = calm.matches ? 1 : Math.min(1, (now - m.t0) / 450);
    if (p < 1) busy = true;
    scrawl(m.x, m.y, m.r, p, Math.max(2.2, 3 * u));
  }
  misses = misses.filter(m => now - m.t0 < 700);
  for (const m of misses) {
    ctx.globalAlpha = 1 - Math.max(0, now - m.t0) / 700;
    ctx.strokeStyle = INK; ctx.lineWidth = 3 * u; ctx.lineCap = "round";
    const d = 7 * u;
    ctx.beginPath();
    ctx.moveTo(m.x - d, m.y - d); ctx.lineTo(m.x + d, m.y + d);
    ctx.moveTo(m.x + d, m.y - d); ctx.lineTo(m.x - d, m.y + d);
    ctx.stroke(); ctx.globalAlpha = 1; busy = true;
  }
  if (pulse) {
    const a = now - pulse.t0;
    if (a > 3600) pulse = null;
    else {
      const k = calm.matches ? 1 : 1 + .12 * Math.sin(a / 160);
      ctx.strokeStyle = "#1c6f96"; ctx.lineWidth = 4 * u; ctx.setLineDash([10 * u, 8 * u]);
      ctx.beginPath(); ctx.arc(pulse.x, pulse.y, pulse.r * k, 0, 7); ctx.stroke(); ctx.setLineDash([]);
      busy = true;
    }
  }
  if (cross) {
    ctx.strokeStyle = RED; ctx.lineWidth = 2.5 * u;
    ctx.beginPath();
    ctx.moveTo(cross.x - 14 * u, cross.y); ctx.lineTo(cross.x + 14 * u, cross.y);
    ctx.moveTo(cross.x, cross.y - 14 * u); ctx.lineTo(cross.x, cross.y + 14 * u);
    ctx.stroke();
  }
  if (bits.length) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    bits = bits.filter(b => now - b.t0 < b.life);
    for (const b of bits) {
      const a = Math.max(0, now - b.t0) / 1000;
      ctx.save();
      ctx.translate(b.x + b.vx * a + Math.sin(a * 3 + b.spin) * 12, b.y + b.vy * a + 60 * a * a);
      ctx.rotate(b.spin + a * b.spin);
      ctx.fillStyle = b.c; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
      ctx.fillRect(-5, -7, 10, 14); ctx.strokeRect(-5, -7, 10, 14);
      ctx.restore();
    }
    busy = true;
  }
  return busy;
}

/* A red pen ring that overshoots itself, the way you would circle something on paper. */
function scrawl(x, y, r, p, w) {
  ctx.strokeStyle = RED; ctx.lineWidth = w; ctx.lineCap = ctx.lineJoin = "round";
  ctx.beginPath();
  const n = 44, end = Math.round(n * p);
  for (let i = 0; i <= end; i++) {
    const a = -2 + i / n * Math.PI * 2.25, k = r * (1.02 + .1 * i / n + .04 * Math.sin(a * 2 + x));
    ctx.lineTo(x + Math.cos(a) * k * 1.06, y + Math.sin(a) * k);
  }
  ctx.stroke();
}

function drawFlag(now) {
  const { w, h, pole } = FLAG, top = FLAG.y - h / 2, left = pole - w, n = 30;
  const still = calm.matches, wave = i => still ? 0 : Math.sin(now / 260 + i * .28) * 2.2 * (1 - i / n);
  // Cover the old banner before hanging the new one.
  ctx.fillStyle = "#fdfdfd"; ctx.fillRect(396, 144, 34, 28);
  for (let i = 0; i < n; i++)
    ctx.drawImage(flagArt, i * 16, 0, 16, 256, left + i * w / n, top + wave(i), w / n + .3, h);
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.lineJoin = "round";
  ctx.beginPath();
  for (let i = 0; i <= n; i++) ctx.lineTo(left + i * w / n, top + wave(i));
  for (let i = n; i >= 0; i--) ctx.lineTo(left + i * w / n, top + h + wave(i));
  ctx.closePath(); ctx.stroke();
  ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(pole, top - 5); ctx.lineTo(pole, top + h + 8); ctx.stroke();
  return !still;
}

/* ---------- playing ---------- */
let sayT;
function say(text, ms = 2600) {
  const s = $("say");
  s.textContent = text; s.classList.add("on");
  clearTimeout(sayT);
  sayT = setTimeout(() => s.classList.remove("on"), ms);
}
const clock = ms => { const s = Math.floor(ms / 1000); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
const playing = () => mode === "play" || mode === "flag";
function hud() {
  $("count").textContent = `${items.filter(i => i.found).length} of ${items.length}`;
  $("time").textContent = clock(elapsed);
}
setInterval(() => {
  const now = performance.now();
  if (playing() && !document.hidden) { elapsed += Math.min(now - lastTick, 1000); hud(); }
  lastTick = now;
}, 250);

function begin() {
  if (!city) return boot();
  document.body.classList.add("playing");   // a stray tap on the logo should not end the game
  mode = "play"; lastTick = performance.now();
  $("intro").hidden = $("won").hidden = true;
  $("hud").hidden = $("zoom").hidden = false;
  cv.focus({ preventScroll: true });
  const touch = matchMedia("(pointer: coarse)").matches;
  // Where the whole city does not fit, sweep across it so people know to drag.
  if (vw / minZ() < W * .8) {
    flyTo(W * .42, H / 2, minZ(), 1500);
    say(touch ? "Drag to look around. Pinch to zoom." : "Drag to look around. Scroll to zoom.", 4200);
  } else say(touch ? "Drag to look around. Pinch to zoom." : "Click what you spot. Scroll to zoom, drag to move.", 4200);
  paint();
}

function tapAt(px, py) {
  if (!playing()) return;
  const x = cam.x + (px - vw / 2) / cam.z, y = cam.y + (py - vh / 2) / cam.z, now = performance.now();
  if (mode === "flag") {
    const pad = 12 / cam.z;
    if (x > FLAG.pole - FLAG.w - pad && x < FLAG.pole + pad && Math.abs(y - FLAG.y) < FLAG.h / 2 + pad) return win();
  } else {
    const reach = it => Math.max(it.r, 20 / cam.z);
    const hit = items.filter(it => Math.hypot(it.x - x, it.y - y) < reach(it))
      .sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y));
    const it = hit.find(i => !i.found);
    if (it) return found(it, now);
    if (hit.length) return;
  }
  misses.push({ x, y, t0: now });
  paint();
}

function found(it, now) {
  it.found = true;
  if (picked === it) picked = null;
  pulse = null;
  marks.push({ x: it.x, y: it.y, r: it.r, t0: now });
  items.forEach(label);
  hud();
  const left = items.filter(i => !i.found).length;
  if (left) say(`${it.name} found. ${left} to go.`);
  else {
    mode = "flag";
    say("That's all ten. Now catch the Elettro flag.", 6000);
  }
  paint();
}

function hint() {
  if (!playing()) return;
  const now = performance.now();
  if (pulse || fly) return;
  elapsed += HINT_COST * 1000; hints++; hud();
  const flag = mode === "flag";
  const it = flag ? { x: FLAG.x, y: FLAG.y } : picked || items.find(i => !i.found);
  // The ring is deliberately loose, so there is still something to spot.
  const a = Math.random() * 7, off = flag ? 0 : 22;
  const spot = { x: it.x + Math.cos(a) * off, y: it.y + Math.sin(a) * off };
  pulse = { ...spot, r: 58, t0: now + (calm.matches ? 0 : 500) };
  flyTo(spot.x, spot.y, Math.max(cam.z, minZ() * 1.9));
  say(flag ? "Tap the flag." : `${it.name}: somewhere in the ring. ${HINT_COST} seconds added.`, 4000);
}

function win() {
  document.body.classList.remove("playing");
  mode = "won"; pulse = null;
  hud();
  const now = performance.now(), secs = Math.floor(elapsed / 1000);
  marks.push({ x: FLAG.x, y: FLAG.y, r: 40, t0: now });
  let best = null;
  try {
    best = Number(localStorage.getItem("elettro-findit-best")) || null;
    if (!best || secs < best) localStorage.setItem("elettro-findit-best", secs);
  } catch (e) { /* private browsing: no best time */ }
  const h = hints ? ` with ${hints} hint${hints > 1 ? "s" : ""}` : " without a hint";
  $("result").textContent = `${clock(elapsed)}${h}.` +
    (best ? (secs < best ? " That's your new best." : ` Your best is ${clock(best * 1000)}.`) : "");
  const makes = new Map(items.filter(i => i.sprite).map(i => [i.make, i.url]));
  const m = $("makes");
  m.replaceChildren("Elettro makes ");
  [...makes].forEach(([t, u], i, all) => {
    const a = document.createElement("a");
    a.href = u; a.textContent = t.replace(/^[A-Z](?=[a-z])/, c => c.toLowerCase());
    m.append(i ? (i === all.length - 1 ? " and " : ", ") : "", a);
  });
  m.append(".");
  if (!calm.matches) {
    const c = [LIT, "#d2557c", "#6fbfde", "#e8a94a", "#8ec9a0"];
    bits = Array.from({ length: 70 }, (_, i) => ({
      x: Math.random() * vw, y: -20 - Math.random() * 120, vx: Math.random() * 40 - 20, vy: 90 + Math.random() * 110,
      spin: Math.random() * 6 - 3, c: c[i % 5], life: 5200, t0: now + Math.random() * 700
    }));
  }
  say("You caught the flag!");
  setTimeout(() => {
    if (mode !== "won") return;
    $("hud").hidden = $("zoom").hidden = true;
    const s = skyCam();
    flyTo(s.x, s.y, s.z, 1100);
    setTimeout(() => {
      if (mode !== "won") return;
      $("won").hidden = false;
      $("won").querySelector("h2").focus({ preventScroll: true });
    }, calm.matches ? 0 : 900);
  }, 1300);
  paint();
}

function showOffer() {
  if (!OFFER) return;
  const o = $("offer"), b = document.createElement("b");
  b.textContent = OFFER.title;
  o.replaceChildren(b, OFFER.text || "");
  if (OFFER.code) o.append(` Code: ${OFFER.code}`);
  if (OFFER.link) {
    const a = document.createElement("a");
    a.href = OFFER.link; a.textContent = OFFER.button || "Claim it";
    o.append(" ", a);
  }
  o.hidden = false;
}

async function share() {
  const url = "https://elettro.com/games/findit/";
  const text = `I found all ten in ${clock(elapsed)}. Can you beat it?`;
  try {
    if (navigator.share) await navigator.share({ title: "Find It", text, url });
    else { await navigator.clipboard.writeText(`${text} ${url}`); say("Copied. Paste it to a friend."); }
  } catch (e) {
    if (e.name !== "AbortError") say("Sharing is blocked here. Copy the page address instead.");
  }
}

/* ---------- input ---------- */
const ptrs = new Map();
let moved = 0, multi = false;
const at = e => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
cv.addEventListener("pointerdown", e => {
  if (!playing() || e.button) return;
  cv.setPointerCapture(e.pointerId);
  if (!ptrs.size) { moved = 0; multi = false; }
  ptrs.set(e.pointerId, at(e));
  if (ptrs.size > 1) multi = true;
  cross = null;
});
cv.addEventListener("pointermove", e => {
  const old = ptrs.get(e.pointerId);
  if (!old) return;
  const p = at(e);
  if (ptrs.size === 1) {
    moved += Math.hypot(p.x - old.x, p.y - old.y);
    ptrs.set(e.pointerId, p);
    if (moved > 6 || multi) {
      fly = null; cv.classList.add("drag");
      cam.x -= (p.x - old.x) / cam.z; cam.y -= (p.y - old.y) / cam.z;
      clamp(cam); paint();
    }
  } else {
    const other = [...ptrs].find(([id]) => id !== e.pointerId)[1];
    const d0 = Math.hypot(old.x - other.x, old.y - other.y), d1 = Math.hypot(p.x - other.x, p.y - other.y);
    ptrs.set(e.pointerId, p);
    cam.x -= (p.x - old.x) / 2 / cam.z; cam.y -= (p.y - old.y) / 2 / cam.z;
    zoomAt((p.x + other.x) / 2, (p.y + other.y) / 2, d0 > 0 ? d1 / d0 : 1);
  }
});
const lift = e => {
  const p = ptrs.get(e.pointerId);
  if (!p) return;
  ptrs.delete(e.pointerId);
  if (ptrs.size) return;
  cv.classList.remove("drag");
  if (e.type === "pointerup" && !multi && moved <= 6) tapAt(p.x, p.y);
};
cv.addEventListener("pointerup", lift);
cv.addEventListener("pointercancel", lift);
cv.addEventListener("wheel", e => {
  e.preventDefault();
  if (!playing()) return;
  const p = at(e), d = e.deltaY * (e.deltaMode ? 16 : 1);
  zoomAt(p.x, p.y, Math.exp(-Math.max(-120, Math.min(120, d)) * (e.ctrlKey ? .01 : .0022)));
}, { passive: false });
cv.addEventListener("keydown", e => {
  if (!playing()) return;
  const step = (e.shiftKey ? 80 : 24) / cam.z, k = e.key;
  const move = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k];
  const c = cross || { x: cam.x, y: cam.y };
  if (move) {
    fly = null;
    cross = { x: Math.min(W, Math.max(0, c.x + move[0] * step)), y: Math.min(H, Math.max(0, c.y + move[1] * step)) };
    cam = clamp({ ...cross, z: cam.z });
  }
  else if (k === "+" || k === "=") zoomAt(vw / 2, vh / 2, 1.35);
  else if (k === "-") zoomAt(vw / 2, vh / 2, 1 / 1.35);
  else if (k === "Enter" || k === " ") { cross = c; tapAt((c.x - cam.x) * cam.z + vw / 2, (c.y - cam.y) * cam.z + vh / 2); }
  else return;
  e.preventDefault(); paint();
});
cv.addEventListener("blur", () => { cross = null; paint(); });

$("start").addEventListener("click", begin);
$("again").addEventListener("click", () => { newRound(); begin(); });
$("share").addEventListener("click", share);
$("hint").addEventListener("click", hint);
$("in").addEventListener("click", () => zoomAt(vw / 2, vh / 2, 1.5));
$("out").addEventListener("click", () => zoomAt(vw / 2, vh / 2, 1 / 1.5));

new ResizeObserver(resize).observe(stage);
showOffer();
boot();
