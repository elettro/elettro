(function () {
  var L = window.ELETTRO_LIBRARY;
  var cols = L.COLLECTIONS, sheets = L.SHEETS.slice().sort(function (a, b) { return (b.added || b.date || "").localeCompare(a.added || a.date || "") || (b.date || "").localeCompare(a.date || ""); });
  var byId = {}; cols.forEach(function (c) { byId[c.id] = c; });
  var current = document.body.getAttribute("data-collection") || "";
  // QA sheets are their own list, so they never crowd "Latest" or "All one-sheets".
  var qa = L.QA, qaSheets = qa ? qa.SHEETS.slice().sort(function (a, b) { return b.date.localeCompare(a.date); }) : [];

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]; }); }
  function sheetDate(s) {
    var date = s.added || s.date;
    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return "";
    var label = new Date(date + "T12:00:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
    return '<time class="sheet-date" datetime="' + esc(date) + '"' + (s.added && s.date && s.date !== date ? ' title="Original sheet date: ' + esc(s.date) + '"' : '') + '>' + (s.added ? "Added " : "Sheet date: ") + esc(label) + '</time>';
  }
  function inCol(s, id) { return [].concat(s.collection).indexOf(id) > -1; }
  function countFor(id) { return sheets.filter(function (s) { return inCol(s, id); }).length; }

  // Top nav: every collection
  var nav = document.getElementById("col-nav");
  if (nav) nav.innerHTML = '<a href="/blog/"' + (current ? "" : ' aria-current="page"') + '>All</a>' + cols.map(function (c) {
    return '<a href="/blog/' + c.id + '/"' + (c.id === current ? ' aria-current="page"' : "") + ">" + esc(c.name.replace(/^Elettro /, "")) + "</a>";
  }).join("") + (qa ? '<a href="/blog/qa/"' + (current === "qa" ? ' aria-current="page"' : "") + ">QA</a>" : "");

  // Hub: collection tiles
  var colEl = document.getElementById("collections");
  if (colEl) colEl.innerHTML = cols.concat(qa || []).map(function (c) {
    var list = c === qa ? qaSheets : sheets.filter(function (s) { return inCol(s, c.id); }), n = list.length;
    var thumbs = n ? '<div class="thumbs">' + list.slice(0, 4).map(function (s) { return '<img loading="lazy" src="' + esc(s.thumb || s.image) + '" alt="">'; }).join("") + "</div>"
                   : '<div class="empty">Ready for its first one-sheet</div>';
    return '<article class="col-card" style="--c:' + c.color + '"><a class="col-browse" href="/blog/' + c.id + '/"><span class="count">' + n + " sheet" + (n === 1 ? "" : "s") + "</span><h3>" + esc(c.name) + "</h3><p>" + esc(c.tagline) + "</p>" + thumbs + '</a><div class="col-actions"><a class="btn" href="/blog/' + c.id + '/">Browse sheets</a>' + (c.link ? '<a class="btn col-cta" href="' + esc(c.link.href) + '">' + esc(c.link.label) + ' &rarr;</a>' : '') + '</div></article>';
  }).join("");

  var stats = document.getElementById("stats");
  if (stats) stats.innerHTML = "<div><b>" + sheets.length + "</b><span>One-sheets</span></div><div><b>" + cols.length + "</b><span>Collections</span></div><div><b>" +
    sheets.filter(function (s) { return s.pdf; }).length + "</b><span>PDF downloads</span></div>";

  // Collection page header
  if (current && byId[current]) {
    var c = byId[current];
    document.documentElement.style.setProperty("--accent", c.color);
    var h = document.getElementById("col-link");
    if (h && c.link) h.innerHTML = '<a class="btn" href="' + esc(c.link.href) + '">' + esc(c.link.label) + " &rarr;</a>" + (c.sections || []).map(function (x) {
      return '<a class="btn" href="#' + x.id + '">' + esc(x.name) + " &darr;</a>";
    }).join("");
  }

  // Case studies: wide cards right under the page title, on the hub and on their collection page
  var studies = (L.CASE_STUDIES || []).filter(function (s) { return !current || inCol(s, current); });
  var hero = document.querySelector("main > .hero");
  if (hero && studies.length) {
    hero.insertAdjacentHTML("afterend", '<section class="studies" aria-labelledby="case-studies"><div class="sec-head"><h2 id="case-studies">Case Studies</h2></div><div class="study-grid">' + studies.map(function (s) {
      var c = byId[[].concat(s.collection)[0]] || {};
      return '<article class="study" style="--c:' + (c.color || "") + '"><div class="study-in"><a class="study-pic" href="' + esc(s.page) + '" tabindex="-1" aria-hidden="true"><img src="' + esc(s.image) + '" alt=""></a>' +
        '<div class="body">' + (current ? "" : '<a class="tag" href="/blog/' + c.id + '/">' + esc(c.name) + "</a>") +
        '<h3><a href="' + esc(s.page) + '">' + esc(s.title) + "</a></h3><p>" + esc(s.summary) + '</p><div class="actions"><a class="btn primary" href="' + esc(s.page) + '">Open case study</a>' +
        (s.pdf ? '<a class="btn" href="' + esc(s.pdf) + '" download>PDF</a>' : "") +
        (s.languages || []).map(function (l) { return '<a class="btn" lang="' + esc(l.code) + '" hreflang="' + esc(l.code) + '" href="' + esc(l.page) + '">' + esc(l.name) + "</a>"; }).join("") +
        "</div></div></div></article>";
    }).join("") + "</div></section>");
    if (location.hash === "#case-studies") document.getElementById("case-studies").scrollIntoView();
  }

  if (current === "qa" && qa) document.documentElement.style.setProperty("--accent", qa.color);

  // Sheet grid
  var grid = document.getElementById("sheets"), visible = [];
  function card(s, i, isLatest) {
    var openAttr = isLatest ? 'data-open-latest' : 'data-open';
    var first = byId[current] || byId[[].concat(s.collection)[0]] || (qa && qa.PROJECTS.filter(function (p) { return p.id === s.project; })[0]) || {};
    var acts = '<button class="btn primary" ' + openAttr + '="' + i + '">View</button>';
    if (s.pdf) acts += '<a class="btn" href="' + esc(s.pdf) + '" download>PDF</a>';
    if (s.page) acts += '<a class="btn" href="' + esc(s.page) + '">Page</a>';
    return '<article class="sheet" style="--c:' + (first.color || "") + '" id="' + (isLatest ? "latest-" : "") + esc(s.id) + '">' +
      '<button class="thumb" ' + openAttr + '="' + i + '" aria-label="View ' + esc(s.title) + '"><img loading="lazy" src="' + esc(s.thumb || s.image) + '" alt="' + esc(s.title) + '"></button>' +
      '<div class="body">' + (current ? "" : '<a class="tag" href="/blog/' + first.id + '/">' + esc(first.name) + "</a>") +
      "<h3>" + esc(s.title) + "</h3>" + sheetDate(s) + "<p>" + esc(s.summary) + '</p><div class="actions">' + acts + "</div></div></article>";
  }
  function render(filter) {
    visible = sheets.filter(function (s) { return (!current || inCol(s, current)) && (!filter || inCol(s, filter)); });
    if (!grid) return;
    grid.innerHTML = visible.length ? visible.map(function (s, i) { return card(s, i, false); }).join("") :
      '<div class="empty-state" style="grid-column:1/-1"><h3>No one-sheets here yet</h3><p>Check back for new one-sheets.</p></div>';
  }
  var filters = document.getElementById("filters");
  if (filters) {
    filters.innerHTML = '<button aria-pressed="true" data-f="">All</button>' + cols.filter(function (c) { return countFor(c.id); }).map(function (c) {
      return '<button aria-pressed="false" data-f="' + c.id + '">' + esc(c.name) + "</button>";
    }).join("");
    filters.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      [].forEach.call(filters.children, function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      render(b.getAttribute("data-f"));
    });
  }
  render("");

  // Sub-sections of a collection page (e.g. MultiCam > How-To), below its other sheets
  var subs = (byId[current] || {}).sections || [];
  if (grid && subs.length) {
    var all = visible;
    visible = all.filter(function (s) { return !s.section; });
    grid.innerHTML = visible.map(function (s, i) { return card(s, i, false); }).join("");
    grid.parentNode.insertAdjacentHTML("afterend", subs.map(function (x) {
      return '<section class="sub" aria-labelledby="' + x.id + '"><div class="sec-head"><h2 id="' + x.id + '">' + esc(x.name) + '</h2></div><div class="grid">' +
        all.filter(function (s) { return s.section === x.id; }).map(function (s) { visible.push(s); return card(s, visible.length - 1, false); }).join("") + "</div></section>";
    }).join(""));
    subs.forEach(function (x) { if (location.hash === "#" + x.id) document.getElementById(x.id).scrollIntoView(); });
  }

  // QA page: one stack per project, newest sheet first
  var stacks = document.getElementById("qa-stacks");
  if (stacks && qa) {
    visible = [];
    stacks.innerHTML = qa.PROJECTS.map(function (p) {
      var list = qaSheets.filter(function (s) { return s.project === p.id; });
      if (!list.length) return "";
      return '<section class="qa-stack" style="--c:' + p.color + '" aria-labelledby="qa-' + p.id + '"><div class="sec-head"><h2 id="qa-' + p.id + '">' + esc(p.name) + '</h2><span class="qa-count">' + list.length + " test sheet" + (list.length === 1 ? "" : "s") + '</span></div><div class="grid">' +
        list.map(function (s, n) { visible.push(s); return card(s, visible.length - 1, false).replace('class="sheet"', 'class="sheet' + (n ? "" : " newest") + '"'); }).join("") + "</div></section>";
    }).join("");
  }

  // Latest carousel uses the same sorted registry and independent lightbox list.
  var latest = sheets.slice(0, 12), track = document.getElementById("latest");
  if (track) {
    track.innerHTML = latest.map(function (s, i) { return card(s, i, true); }).join("");
    var prev = document.getElementById("latest-prev"), next = document.getElementById("latest-next");
    function syncArrows() {
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    }
    function advance(direction) {
      var first = track.querySelector(".sheet");
      if (!first) return;
      var step = first.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || "0");
      var perView = Math.max(1, Math.floor((track.clientWidth + 2) / step));
      track.scrollBy({ left: direction * step * perView, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }
    prev.addEventListener("click", function () { advance(-1); });
    next.addEventListener("click", function () { advance(1); });
    track.addEventListener("scroll", syncArrows, { passive: true });
    window.addEventListener("resize", syncArrows);
    syncArrows();
  }

  // Lightbox
  var lb = document.createElement("div"); lb.className = "lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true");
  lb.innerHTML = '<div class="lb-bar"><h3></h3><span class="lb-acts"></span><button class="btn" data-close>Close &times;</button></div>' +
    '<div class="lb-stage"><button class="lb-nav lb-prev" aria-label="Previous">&lsaquo;</button><img alt=""><button class="lb-nav lb-next" aria-label="Next">&rsaquo;</button></div>';
  document.body.appendChild(lb);
  var idx = 0, lastFocus = null, activeSheets = visible;
  function show(i) {
    idx = (i + activeSheets.length) % activeSheets.length; var s = activeSheets[idx];
    lb.querySelector("h3").textContent = s.title;
    var img = lb.querySelector("img"); img.src = s.image; img.alt = s.title;
    // Test sheets are very tall: show them at reading width and let the stage scroll.
    var stage = lb.querySelector(".lb-stage"); lb.classList.toggle("tall", !!(s.project || s.tall)); stage.scrollTop = 0;
    lb.querySelector(".lb-acts").innerHTML = (s.pdf ? '<a class="btn primary" href="' + esc(s.pdf) + '" download>Download PDF</a> ' : "") +
      (s.page ? '<a class="btn" href="' + esc(s.page) + '">Open page</a> ' : "") + '<a class="btn" href="' + esc(s.image) + '" target="_blank" rel="noopener">Full size</a>';
    if (history.replaceState) history.replaceState(null, "", "#" + s.id);
  }
  function open(i, source) { activeSheets = source || visible; if (!activeSheets.length) return; lastFocus = document.activeElement; lb.classList.add("open"); document.body.style.overflow = "hidden"; show(i); lb.querySelector("[data-close]").focus(); }
  function close() { lb.classList.remove("open"); document.body.style.overflow = ""; if (history.replaceState) history.replaceState(null, "", location.pathname); if (lastFocus) lastFocus.focus(); }
  document.addEventListener("click", function (e) {
    var latestOpen = e.target.closest("[data-open-latest]"); if (latestOpen) { open(+latestOpen.getAttribute("data-open-latest"), latest); return; }
    var o = e.target.closest("[data-open]"); if (o) { open(+o.getAttribute("data-open")); return; }
    if (!lb.classList.contains("open")) return;
    if (e.target.closest("[data-close]") || e.target.classList.contains("lb-stage")) close();
    else if (e.target.closest(".lb-prev")) show(idx - 1);
    else if (e.target.closest(".lb-next")) show(idx + 1);
  });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close(); else if (e.key === "ArrowLeft") show(idx - 1); else if (e.key === "ArrowRight") show(idx + 1);
  });
  // Deep link: /blog/os/#os-hotels opens that sheet
  if (location.hash) { var k = visible.map(function (s) { return s.id; }).indexOf(location.hash.slice(1)); if (k > -1) open(k); }
})();
