(function () {
  var L = window.ELETTRO_LIBRARY;
  var cols = L.COLLECTIONS, sheets = L.SHEETS.slice().sort(function (a, b) { return (b.date || "").localeCompare(a.date || ""); });
  var byId = {}; cols.forEach(function (c) { byId[c.id] = c; });
  var current = document.body.getAttribute("data-collection") || "";

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]; }); }
  function inCol(s, id) { return [].concat(s.collection).indexOf(id) > -1; }
  function countFor(id) { return sheets.filter(function (s) { return inCol(s, id); }).length; }

  // Top nav: every collection
  var nav = document.getElementById("col-nav");
  if (nav) nav.innerHTML = '<a href="/blog/"' + (current ? "" : ' aria-current="page"') + '>All</a>' + cols.map(function (c) {
    return '<a href="/blog/' + c.id + '/"' + (c.id === current ? ' aria-current="page"' : "") + ">" + esc(c.name.replace(/^Elettro /, "")) + "</a>";
  }).join("");

  // Hub: collection tiles
  var colEl = document.getElementById("collections");
  if (colEl) colEl.innerHTML = cols.map(function (c) {
    var list = sheets.filter(function (s) { return inCol(s, c.id); }), n = list.length;
    var thumbs = n ? '<div class="thumbs">' + list.slice(0, 4).map(function (s) { return '<img loading="lazy" src="' + esc(s.image) + '" alt="">'; }).join("") + "</div>"
                   : '<div class="empty">Ready for its first one-sheet</div>';
    return '<a class="col-card" style="--c:' + c.color + '" href="/blog/' + c.id + '/"><span class="count">' + n + " sheet" + (n === 1 ? "" : "s") + "</span><h3>" + esc(c.name) + "</h3><p>" + esc(c.tagline) + "</p>" + thumbs + "</a>";
  }).join("");

  var stats = document.getElementById("stats");
  if (stats) stats.innerHTML = "<div><b>" + sheets.length + "</b><span>One-sheets</span></div><div><b>" + cols.length + "</b><span>Collections</span></div><div><b>" +
    sheets.filter(function (s) { return s.pdf; }).length + "</b><span>PDF downloads</span></div>";

  // Collection page header
  if (current && byId[current]) {
    var c = byId[current];
    document.documentElement.style.setProperty("--accent", c.color);
    var h = document.getElementById("col-link");
    if (h && c.link) h.innerHTML = '<a class="btn" href="' + esc(c.link.href) + '">' + esc(c.link.label) + " &rarr;</a>";
  }

  // Sheet grid
  var grid = document.getElementById("sheets"), visible = [];
  function card(s, i) {
    var first = byId[current] || byId[[].concat(s.collection)[0]] || {};
    var acts = '<button class="btn primary" data-open="' + i + '">View</button>';
    if (s.pdf) acts += '<a class="btn" href="' + esc(s.pdf) + '" download>PDF</a>';
    if (s.page) acts += '<a class="btn" href="' + esc(s.page) + '">Page</a>';
    return '<article class="sheet" style="--c:' + (first.color || "") + '" id="' + esc(s.id) + '">' +
      '<button class="thumb" data-open="' + i + '" aria-label="View ' + esc(s.title) + '"><img loading="lazy" src="' + esc(s.image) + '" alt="' + esc(s.title) + '"></button>' +
      '<div class="body">' + (current ? "" : '<a class="tag" href="/blog/' + first.id + '/">' + esc(first.name) + "</a>") +
      "<h3>" + esc(s.title) + "</h3><p>" + esc(s.summary) + '</p><div class="actions">' + acts + "</div></div></article>";
  }
  function render(filter) {
    visible = sheets.filter(function (s) { return (!current || inCol(s, current)) && (!filter || inCol(s, filter)); });
    if (!grid) return;
    grid.innerHTML = visible.length ? visible.map(card).join("") :
      '<div class="empty-state" style="grid-column:1/-1"><h3>No one-sheets here yet</h3><p>Add one to <code>/blog/assets/sheets.js</code> with collection "' + esc(current) + '" and it appears here and on the hub.</p></div>';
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

  // Lightbox
  var lb = document.createElement("div"); lb.className = "lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true");
  lb.innerHTML = '<div class="lb-bar"><h3></h3><span class="lb-acts"></span><button class="btn" data-close>Close &times;</button></div>' +
    '<div class="lb-stage"><button class="lb-nav lb-prev" aria-label="Previous">&lsaquo;</button><img alt=""><button class="lb-nav lb-next" aria-label="Next">&rsaquo;</button></div>';
  document.body.appendChild(lb);
  var idx = 0, lastFocus = null;
  function show(i) {
    idx = (i + visible.length) % visible.length; var s = visible[idx];
    lb.querySelector("h3").textContent = s.title;
    var img = lb.querySelector("img"); img.src = s.image; img.alt = s.title;
    lb.querySelector(".lb-acts").innerHTML = (s.pdf ? '<a class="btn primary" href="' + esc(s.pdf) + '" download>Download PDF</a> ' : "") +
      (s.page ? '<a class="btn" href="' + esc(s.page) + '">Open page</a> ' : "") + '<a class="btn" href="' + esc(s.image) + '" target="_blank" rel="noopener">Full size</a>';
    if (history.replaceState) history.replaceState(null, "", "#" + s.id);
  }
  function open(i) { lastFocus = document.activeElement; lb.classList.add("open"); document.body.style.overflow = "hidden"; show(i); lb.querySelector("[data-close]").focus(); }
  function close() { lb.classList.remove("open"); document.body.style.overflow = ""; if (history.replaceState) history.replaceState(null, "", location.pathname); if (lastFocus) lastFocus.focus(); }
  document.addEventListener("click", function (e) {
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
