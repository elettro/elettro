// elettro.com/dash: Elettro OS or Elettro MultiCam. Which side is open lives in the address (#os / #multicam).
// Everything about MultiCam comes from its public feed: only counts and items their owners made public. No costs.
(function () {
  var MODE = window.DASH_MODE, API = "https://dev-api.multicam.elettro.com/v1/public/dash";
  if (MODE === "remote") return;
  var html = document.documentElement, still = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  function safe(u) { return /^https:\/\//.test(u || "") ? u : ""; }
  function num(n) { return Number(n || 0).toLocaleString("en-US"); }

  // ---------- which side ----------
  function show(first) {
    var v = window.DASH_VIEW();
    html.classList.remove("v-pick", "v-os", "v-mc"); html.classList.add("v-" + v);
    document.title = v === "mc" ? "Elettro MultiCam dash" : v === "os" ? "Elettro OS dash" : "Elettro dash";
    ["os", "mc"].forEach(function (s) { var a = document.querySelector(".st-sw ." + s); if (v === s) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    if (!first) { window.scrollTo(0, 0); window.dispatchEvent(new Event("dashview")); window.dispatchEvent(new Event("resize")); }
    if (v === "mc") stats(); else pause();
    header();
  }

  // ---------- animated header ----------
  var cv = $("stCv"), cx = cv.getContext("2d"), raf = 0, W = 0, H = 0, bits = [], nameEnd = 0, t0 = 0, seenTop = true;
  var OSC = ["#ff2e88", "#22e6ff", "#d7ff1f", "#ffc83d", "#b48cff", "#4fb3ff"], MCC = ["#5fe3f5", "#ff4d8d", "#ffc857", "#b48cff", "#7cffb2"];
  function rr(x, y, w, h, r) { cx.beginPath(); cx.roundRect(x, y, w, h, r); }
  function header() {
    cancelAnimationFrame(raf);
    var v = window.DASH_VIEW(); if (v === "pick") return;
    var d = Math.min(2, window.devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; if (!W) return;
    cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
    var n = v === "os" ? Math.max(10, Math.round(W / 58)) : Math.max(4, Math.round(W / 120)); bits = [];
    for (var i = 0; i < n; i++) bits.push({ c: (v === "os" ? OSC : MCC)[i % (v === "os" ? 6 : 5)], k: i, r: Math.random(), x: Math.random() * W, lane: i % 5, s: 70 + Math.random() * 190 });
    nameEnd = document.querySelector(v === "os" ? ".osT" : ".mcT").getBoundingClientRect().right;
    t0 = 0; raf = requestAnimationFrame(frame);
  }
  // OS: finished posts racing down five lanes. MultiCam: a row of phones held up at a party, each one taking its picture.
  function frame(ms) {
    var os = window.DASH_VIEW() === "os", dt = t0 ? Math.min(0.05, (ms - t0) / 1000) : 0, s = ms / 1000; t0 = ms;
    if (seenTop && !document.hidden) { cx.clearRect(0, 0, W, H); (os ? race : party)(s, dt); }
    if (!still) raf = requestAnimationFrame(frame);
  }
  function race(s, dt) {
    var lh = H / 5, i, b;
    cx.strokeStyle = "rgba(255,255,255,.1)"; cx.lineWidth = 2; cx.setLineDash([22, 26]); cx.lineDashOffset = -(s * 90) % 48;
    for (i = 1; i < 5; i++) { cx.beginPath(); cx.moveTo(0, lh * i); cx.lineTo(W, lh * i); cx.stroke(); }
    cx.setLineDash([]);
    for (i = 0; i < bits.length; i++) {
      b = bits[i]; b.x += b.s * dt; if (b.x > W + 160) { b.x = -60; b.s = 70 + Math.random() * 190; }
      var h = lh * 0.62, y = b.lane * lh + lh * 0.19, len = b.s * 0.75, g = cx.createLinearGradient(b.x - len, 0, b.x, 0);
      g.addColorStop(0, "transparent"); g.addColorStop(1, b.c);
      cx.globalAlpha = 0.5; cx.fillStyle = g; cx.fillRect(b.x - len, y + h * 0.3, len, h * 0.4);
      cx.globalAlpha = 0.95; cx.fillStyle = b.c; rr(b.x, y, h * 1.25, h, 7); cx.fill();
      cx.fillStyle = "#0b0b10"; cx.beginPath();
      if (b.k % 3) { cx.moveTo(b.x + h * 0.48, y + h * 0.27); cx.lineTo(b.x + h * 0.88, y + h * 0.5); cx.lineTo(b.x + h * 0.48, y + h * 0.73); }   // a video
      else { cx.moveTo(b.x + h * 0.2, y + h * 0.76); cx.lineTo(b.x + h * 0.52, y + h * 0.34); cx.lineTo(b.x + h * 0.74, y + h * 0.6); cx.lineTo(b.x + h * 0.86, y + h * 0.48); cx.lineTo(b.x + h * 1.06, y + h * 0.76); }   // a photo
      cx.fill();
    }
    cx.globalAlpha = 1; fade("11,11,16");
  }
  function party(s) {
    var n = bits.length, i, b;
    for (i = 0; i < n; i++) {
      b = bits[i];
      var pw = Math.min(58, W / n * 0.62), ph = pw * 1.75, x = (i + 0.5) * W / n, y = H - ph * 0.5 + 26 * Math.sin(s * 1.7 + b.r * 6.3), a = 0.16 * Math.sin(s * 1.2 + b.r * 9);
      var every = 3.4 + b.r * 2.6, p = ((s + b.r * every) % every) / 0.5;                    // the flash: half a second, every few seconds
      cx.save(); cx.translate(x, y); cx.rotate(a);
      if (p < 1) { var R = pw * (0.6 + 2.6 * p), g = cx.createRadialGradient(0, -ph * 0.3, 0, 0, -ph * 0.3, R); g.addColorStop(0, "rgba(255,255,255," + 0.9 * (1 - p) + ")"); g.addColorStop(1, "rgba(255,255,255,0)"); cx.fillStyle = g; cx.beginPath(); cx.arc(0, -ph * 0.3, R, 0, 7); cx.fill(); }
      cx.fillStyle = "#0b0b10"; rr(-pw / 2 - 4, -ph / 2 - 4, pw + 8, ph + 8, 15); cx.fill();
      cx.fillStyle = p < 1 ? "#fff" : b.c; rr(-pw / 2, -ph / 2, pw, ph, 11); cx.fill();
      var blink = (s + b.r * 5) % 4.2 < 0.13 ? 0.15 : 1; cx.fillStyle = "#0b0b10";
      [-1, 1].forEach(function (k) { cx.beginPath(); cx.ellipse(k * pw * 0.17, -ph * 0.14, pw * 0.07, pw * 0.1 * blink, 0, 0, 7); cx.fill(); });
      cx.strokeStyle = "#0b0b10"; cx.lineWidth = 3; cx.lineCap = "round"; cx.beginPath(); cx.arc(0, -ph * 0.06, pw * 0.17, 0.25, 2.9); cx.stroke();
      cx.restore();
    }
    for (i = 0; i < 34; i++) {                                                               // confetti
      var q = (i * 0.6180339) % 1, yy = ((s * (22 + 34 * q) + i * 47) % (H + 30)) - 15;
      cx.save(); cx.translate(q * W + 12 * Math.sin(s + i), yy); cx.rotate(s * (1 + q) + i); cx.fillStyle = MCC[i % 5]; cx.fillRect(-4, -2.5, 8, 5); cx.restore();
    }
    fade("7,11,24");
  }
  function fade(rgb) {                                                                       // keeps the name readable
    var end = Math.min(0.98, (nameEnd + 10) / W), g = cx.createLinearGradient(0, 0, W, 0);
    g.addColorStop(0, "rgba(" + rgb + ",.85)"); g.addColorStop(end, "rgba(" + rgb + ",.62)"); g.addColorStop(Math.min(1, end + 0.1), "rgba(" + rgb + "," + (end > 0.85 ? ".5" : "0") + ")");
    cx.fillStyle = g; cx.fillRect(0, 0, W, H);
  }
  if (window.IntersectionObserver) new IntersectionObserver(function (e) { seenTop = e[e.length - 1].isIntersecting; }).observe(cv);
  var rz; window.addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(function () { if (cv.clientWidth !== W) header(); }, 150); });

  // ---------- the show ----------
  var PHOTO = 2600, PRODUCT = 3000, CLIP = 12000, FRESH = 45 * 60000;       // links last an hour, so a queued item is dropped before that
  var kinds = [], queue = [], past = [], at = -1, playing = false, sound = false, busy = null, turn = 0, bad = 0, cur = null;
  var TAGC = { product: "#ff4d8d", photo: "#ffc857", video: "#5fe3f5" };
  var ICON = { play: '<svg viewBox="0 0 24 24"><path d="M5 2l16 10L5 22z"/></svg>', pause: '<svg viewBox="0 0 24 24"><path d="M5 3h5v18H5zM14 3h5v18h-5z"/></svg>',
    off: '<svg viewBox="0 0 24 24"><path d="M3 9h4l5-5v16l-5-5H3z"/><path d="M15 9l6 6m0-6l-6 6" stroke="currentColor" stroke-width="2.4"/></svg>', on: '<svg viewBox="0 0 24 24"><path d="M3 9h4l5-5v16l-5-5H3z"/><path d="M15 8q4 4 0 8M18 5q7 7 0 14" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>' };
  function msg(t) { $("shMsg").textContent = t || ""; }
  function buttons() {
    $("mcShow").classList.toggle("playing", playing);
    $("shPP").innerHTML = playing ? ICON.pause : ICON.play; $("shPP").setAttribute("aria-label", playing ? "Pause" : "Play");
    $("shSound").innerHTML = sound ? ICON.on : ICON.off; $("shSound").setAttribute("aria-label", sound ? "Sound is on" : "Sound is off"); $("shSound").setAttribute("aria-pressed", String(sound));
  }
  function refill() {
    if (busy) return busy;
    var want = kinds.join(",");
    var job = fetch(API + "/feed?n=24" + (want ? "&kinds=" + want : ""), { cache: "no-store" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (f) {
      if (want !== kinds.join(",")) return;                                  // the filters changed while this was on its way
      var lately = past.slice(-12).concat(queue).map(function (x) { return x.id; }), got = (f.items || []).filter(function (x) { return safe(x.url); });
      var fresh = got.filter(function (x) { return lately.indexOf(x.id) < 0; });
      (fresh.length || queue.length ? fresh : got).forEach(function (x) { x.got = Date.now(); queue.push(x); });
    });
    busy = job; var done = function () { if (busy === job) busy = null; }; job.then(done, done);
    return job;
  }
  function next() {
    var my = ++turn;
    if (at < past.length - 1) { at++; return put(past[at], my); }            // after Back, Next walks forward again
    queue = queue.filter(function (x) { return Date.now() - x.got < FRESH; });
    if (!queue.length) {
      if (!cur) msg("Loading the show…");
      return refill().then(function () {
        if (my !== turn) return;
        if (queue.length) return next();
        clear(); msg(kinds.length ? "Nothing public here yet. Try another filter." : "The show is warming up. It starts by itself in a minute or two."); again(my, 20000);
      }, function () { if (my === turn) { msg("The show can't be reached right now. Trying again."); again(my, 10000); } });
    }
    var it = queue.shift(); past.push(it); if (past.length > 60) past.shift(); at = past.length - 1;
    if (queue.length < 6) refill().catch(function () {});
    put(it, my);
  }
  function again(my, ms) { setTimeout(function () { if (my === turn && playing) next(); }, ms); }
  function back() { if (at <= 0) return; at--; put(past[at], ++turn); }
  function clear() { stopEl(); cur = null; $("shIt").innerHTML = ""; $("shBg").style.backgroundImage = ""; $("shTag").textContent = ""; $("shEv").textContent = "Real events, real phones"; $("shBy").textContent = ""; bar(0); }
  function stopEl() { var v = $("shIt").querySelector("video"); if (v) { v.pause(); v.removeAttribute("src"); v.load(); } }
  function bar(p) { $("shBar").style.transform = "scaleX(" + Math.max(0, Math.min(1, p)) + ")"; }
  function put(it, my) {
    stopEl(); bar(0); msg("");
    var video = it.type === "video", el = document.createElement(video ? "video" : "img"), box = document.createElement("div"); box.className = "sh-it";
    cur = { it: it, el: el, video: video, ran: 0, ready: false, max: video ? CLIP : it.kind === "product" ? PRODUCT : PHOTO };
    var me = cur;
    function ok() { if (me === cur) { me.ready = true; bad = 0; } }
    function fail() {                                                        // a file that won't open is skipped, not shown
      if (me !== cur || my !== turn) return;
      if (++bad > 8) { bad = 0; msg("The show can't be reached right now. Trying again."); return again(my, 10000); }
      if (playing) next();
    }
    if (video) {
      el.muted = !sound; el.playsInline = true; el.preload = "auto"; if (safe(it.poster)) el.poster = it.poster;
      el.addEventListener("playing", ok); el.addEventListener("ended", function () { if (me === cur && playing) next(); });
      el.setAttribute("aria-label", it.title || "Video");
    } else { el.alt = it.title || "Photo"; el.addEventListener("load", ok); }
    el.addEventListener("error", fail); el.src = it.url;
    box.appendChild(el); $("shIt").innerHTML = ""; $("shIt").appendChild(box);
    var back = safe(it.poster) || (video ? "" : it.url); $("shBg").style.backgroundImage = back ? 'url("' + back.replace(/["\\\n]/g, encodeURIComponent) + '")' : "";
    if (video && playing) run(el);
    credit(it);
    if (queue[0] && queue[0].type === "image") new Image().src = queue[0].url;                // the next one is ready before it is needed
  }
  function run(el) {
    var p = el.play(); if (p) p.catch(function (e) { if (e.name === "NotAllowedError" && !el.muted) { sound = false; el.muted = true; buttons(); el.play().catch(function () {}); } });
  }
  function link(url, text) { return safe(url) ? '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(text) + "</a>" : esc(text); }
  function credit(it) {
    var ev = it.event || {};
    $("shTag").textContent = (it.tag || it.kind) + (it.ai && !/\bAI\b/.test(it.tag || "") ? " · AI" : ""); $("shTag").style.setProperty("--tc", TAGC[it.kind] || "#5fe3f5");
    $("shEv").innerHTML = ev.title ? link(ev.link, ev.title) : esc(it.title || "MultiCam");
    $("shBy").innerHTML = (it.by && it.by.name ? "by " + link(it.by.link, it.by.name) : "by a guest") + (safe(it.link) ? " · " + link(it.link, it.kind === "product" ? "See this product" : "Open it") : "");
  }
  function play() { playing = true; buttons(); if (!cur) next(); else if (cur.video) run(cur.el); }
  function pause() { playing = false; buttons(); if (cur && cur.video) cur.el.pause(); }
  var last = 0;
  setInterval(function () {                                                  // one clock for photos and videos, stopped while paused or hidden
    var now = Date.now(), d = Math.min(400, now - last); last = now;
    if (!playing || !cur || document.hidden) return;
    cur.ran += d;
    if (!cur.ready) { if (cur.ran > 9000) next(); return; }                   // stuck loading: move on
    if (!cur.started) { cur.started = true; cur.ran = 0; }
    var len = cur.video && cur.el.duration ? Math.min(CLIP, cur.el.duration * 1000) : cur.max; bar(cur.video ? cur.el.currentTime * 1000 / len : cur.ran / len);
    if (cur.video ? cur.el.currentTime * 1000 >= CLIP || cur.ran > CLIP + 8000 : cur.ran >= len) next();
  }, 100);
  $("shBig").addEventListener("click", play);
  $("shPP").addEventListener("click", function () { if (playing) pause(); else play(); });
  $("shNext").addEventListener("click", function () { playing = true; buttons(); next(); });
  $("shBack").addEventListener("click", function () { if (at > 0) { playing = true; buttons(); back(); } });
  $("shSound").addEventListener("click", function () { sound = !sound; if (cur && cur.video) cur.el.muted = !sound; buttons(); });
  $("shFull").addEventListener("click", function () { var b = $("mcShow"); if (document.fullscreenElement) document.exitFullscreen(); else if (b.requestFullscreen) b.requestFullscreen().catch(function () {}); });
  if (!$("mcShow").requestFullscreen) $("shFull").hidden = true;
  document.querySelector(".sh-top").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return; var k = b.dataset.k, i = kinds.indexOf(k);
    if (k === "all") kinds = []; else if (i < 0) kinds.push(k); else kinds.splice(i, 1);
    if (kinds.length === 4) kinds = [];
    this.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x.dataset.k === "all" ? !kinds.length : kinds.indexOf(x.dataset.k) >= 0)); });
    queue = []; busy = null; past = past.slice(0, at + 1); playing = true; buttons(); next();
  });

  // ---------- the numbers ----------
  var timer = 0, have = null;
  function tile(n, name, note, cls) { return '<div class="mc-n' + (cls ? " " + cls : "") + '"><b>' + num(n) + "</b><span>" + name + "</span><small>" + note + "</small></div>"; }
  function rows(id, list) {
    var top = Math.max.apply(null, list.map(function (x) { return x[1] || 0; }).concat(1));
    $(id).innerHTML = list.map(function (x) { return '<div class="mc-row"><span>' + x[0] + "</span><i>" + (x[1] ? '<u data-w="' + (100 * x[1] / top).toFixed(1) + '"></u>' : "") + "</i><b>" + num(x[1]) + "</b></div>"; }).join("");
    setTimeout(function () { $(id).querySelectorAll("u").forEach(function (u) { u.style.width = u.dataset.w + "%"; }); }, 60);
  }
  function size(b) { b = b || 0; return b >= 1e12 ? (b / 1e12).toFixed(1) + " TB" : b >= 1e9 ? (b / 1e9).toFixed(1) + " GB" : Math.round(b / 1e6) + " MB"; }
  function hours(s) { s = s || 0; return s >= 7200 ? num(Math.round(s / 3600)) + " hours" : num(Math.round(s / 60)) + " min"; }
  function draw(f) {
    var p = f.people, e = f.events, m = f.media, r = f.products, w = f.work, s = f.screens;
    $("mcAsOf").textContent = "Counts only, all events so far. Updated " + new Date(f.at * 1000).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) + ".";
    $("mcHero").innerHTML = tile(p.users, "Users", "People with an account") + tile(p.guests, "Guests", "Scanned in, no account") + tile(e.created, "Events created", num(e.public) + " with a public page") + tile(e.active, "Live right now", "Events that are Active", e.active ? "live" : "");
    $("mcMediaN").textContent = num(m.total);
    rows("mcMediaRows", [["Photos", m.photos], ["Clips", m.clips], ["AR photos", m.arPhotos], ["AR videos", m.arVideos], ["Live AR cameras", m.lives], ["Video messages", m.messages], ["AI videos", m.aiVideos], ["Other finished videos", m.madeVideos], ["3D walkthroughs", m.tours]]);
    $("mcProdN").textContent = num(r.total); $("mcPV").textContent = num(r.videos);
    rows("mcProdRows", [["Books", r.book], ["T-shirts", r.tee], ["Coffees", r.coffee]].concat([["Mugs", r.mug], ["Posters", r.poster], ["Canvas prints", r.canvas]].filter(function (x) { return x[1]; })));
    var used = { ai: num(w.aiEdits) + " AI video edits, " + num(w.aiChecks) + " photo checks", render: hours(w.videoSeconds) + " of finished video", products: num(r.total) + " products, " + num(r.videos) + " product videos",
      stream: num(s.plays) + " plays, " + hours(s.seconds) + " on screens", storage: size(w.keptBytes) + " kept", tours: num(m.tours) + " walkthroughs" };
    var word = { largest: "Largest", large: "Large", medium: "Medium", small: "Small" }, d = f.drivers || [], ai = d.map(function (x) { return x.id; }).indexOf("ai");
    $("mcAi").textContent = ai === 0 ? "AI is the largest cost of running MultiCam. It edits the videos and checks guest photos before they reach the TV." : ai > 0 && /^larg/.test(d[ai].size) ? "AI is a large part of what it takes to run MultiCam, number " + (ai + 1) + " on this list." : "";
    $("mcDrivers").innerHTML = d.map(function (x, i) { return '<li><div class="r">' + (i + 1) + "</div><div><h3>" + esc(x.label) + "</h3><p>" + esc(x.what) + '</p></div><div class="u">' + esc(used[x.id] || "") + '</div><div class="z">' + (word[x.size] || "") + "</div></li>"; }).join("");
    $("mcAct").innerHTML = [[num(s.on), "screens on now"], [size(s.sentBytes), "sent to screens"], [num(w.likes), "likes"], [num(w.taps), "hot key taps"], [num(w.bumps), "phones bumped together"], [num(w.games), "games played"], [num(w.scans), "code scans"]].map(function (x) { return "<div><b>" + x[0] + "</b><span>" + x[1] + "</span></div>"; }).join("");
  }
  function stats() {
    clearTimeout(timer);
    if (window.DASH_VIEW() !== "mc") return;
    if (document.hidden) { timer = setTimeout(stats, 5000); return; }
    fetch(API, { cache: "no-store" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (f) {
      if (f.ready) { if (have !== f.at) { have = f.at; draw(f); } } else if (!have) $("mcAsOf").textContent = "Counting everything for the first time. The numbers show up here in a minute or two.";
      timer = setTimeout(stats, f.ready ? 60000 : 20000);
    }).catch(function () { if (!have) $("mcAsOf").textContent = "The numbers can't be reached right now. They come back by themselves."; timer = setTimeout(stats, 30000); });
  }
  rows("mcMediaRows", [["Photos", 0], ["Clips", 0], ["Videos", 0]]); rows("mcProdRows", [["Books", 0], ["T-shirts", 0], ["Coffees", 0]]);

  // the characters on the chooser look at the pointer
  if (!still) $("picker").addEventListener("pointermove", function (e) {
    this.querySelectorAll(".pup").forEach(function (p) {
      var b = p.parentNode.getBoundingClientRect(), x = e.clientX - b.left - b.width / 2, y = e.clientY - b.top - b.height / 2, l = Math.hypot(x, y) || 1;
      p.setAttribute("transform", "translate(" + (4 * x / l).toFixed(1) + " " + (4 * y / l).toFixed(1) + ")");
    });
  });
  window.addEventListener("hashchange", function () { show(false); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(header);        // the name is narrower once its font is in
  buttons(); show(true);
})();
