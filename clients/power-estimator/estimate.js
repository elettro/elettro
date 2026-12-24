(function () {
  "use strict";
  var R = window.NS_RATES, U = window.NS_USAGE;
  var $ = function (id) { return document.getElementById(id); };
  var est = $("est"), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var state = { home: "house", people: 0, plz: "", town: "", own: null, ev: false, heatPump: false, hotWater: false, aircon: false, solar: false };
  var num = function (n) { return Math.round(n).toLocaleString("en-GB"); };

  /* ---------- drawing ---------- */
  var people = [
    { c: "#2f7d4f", s: "#f0c6a0", hair: '<path d="M11 20c-1-13 21-13 20 0-3-5-6-6-10-6s-8 2-10 6z" fill="#3b2a20"/><path d="M12.500 22c0 11 17 11 17 0-2 5-3 6-8.500 6s-6.500-1-8.500-6z" fill="#3b2a20"/>' },
    { c: "#c2492f", s: "#e3ab82", back: '<path d="M10 20c0-14 22-14 22 0v15H10z" fill="#5b2f1c"/>', hair: '<path d="M12 20c2-7 9-8 18-3-1-9-19-10-18 3z" fill="#5b2f1c"/>' },
    { c: "#2b5f8a", s: "#8c5a3c", back: '<circle cx="12" cy="17" r="6" fill="#1f1512"/><circle cx="30" cy="17" r="6" fill="#1f1512"/><circle cx="21" cy="13" r="8" fill="#1f1512"/>', hair: '<path d="M13 19c2-6 14-6 16 0-3-3-13-3-16 0z" fill="#1f1512"/>' },
    { c: "#7a4a86", s: "#f3d3b5", hair: '<circle cx="21" cy="8" r="5" fill="#dfe3df"/><path d="M12 21c-1-13 19-13 18 0-2-5-5-7-9-7s-7 2-9 7z" fill="#dfe3df"/><g fill="none" stroke="#17332a"><circle cx="17.700" cy="21.500" r="2.800"/><circle cx="24.300" cy="21.500" r="2.800"/></g>' },
    { c: "#e08a1e", s: "#e9b48f", hair: '<path d="M12 18c0-11 18-11 18 0z" fill="#238515"/><path d="M27 16h10v3H27z" fill="#1a6a10"/>' }
  ];
  function person(p) {
    return '<g class="person">' + (p.back || "") + '<path d="M5 46c0-13 7-16 16-16s16 3 16 16z" fill="' + p.c + '"/><path d="M18 26h6v6c-2 2-4 2-6 0z" fill="' + p.s + '"/><circle cx="21" cy="21" r="8.500" fill="' + p.s + '"/><g fill="#17332a"><circle cx="18" cy="21.500" r="1"/><circle cx="24" cy="21.500" r="1"/></g><path d="M18.500 25c1.500 1.600 3.500 1.600 5 0" fill="none" stroke="#17332a" stroke-width="1.200" stroke-linecap="round"/>' + p.hair + "</g>";
  }
  function plus(x, y) {
    return '<circle class="plus" cx="' + x + '" cy="' + y + '" r="9"/><path class="plusline" d="M' + (x - 4) + " " + y + "h8M" + x + " " + (y - 4) + 'v8"/>';
  }
  function win(x, y, slot, i) {
    return '<g class="win" data-slot="' + slot + '" transform="translate(' + x + " " + y + ')">' +
      '<ellipse class="halo" cx="21" cy="22" rx="44" ry="42" fill="url(#halo)"/>' +
      '<rect class="trim" x="-3" y="-3" width="48" height="50" rx="2"/><rect class="glass" width="42" height="44"/>' +
      '<g clip-path="url(#pane)">' + person(people[i]) + '</g><path class="trim" d="M-5 44h52v4H-5z"/>' +
      '<g class="ghost"><rect class="dash" x="3" y="3" width="36" height="38" rx="3"/>' + plus(21, 22) + '</g><rect class="hit" x="-8" y="-6" width="58" height="56"/></g>';
  }
  function neighbour(x, y, fill) {
    return '<rect class="trim" x="' + (x - 2) + '" y="' + (y - 2) + '" width="46" height="38" opacity=".7"/><rect x="' + x + '" y="' + y + '" width="42" height="34" fill="' + fill + '"/>';
  }

  $("house").innerHTML =
    '<defs><radialGradient id="halo"><stop offset="0" stop-color="#ffd46b" stop-opacity=".8"/><stop offset="1" stop-color="#ffd46b" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="sunpower"><stop offset=".3" stop-color="#ffc21a" stop-opacity=".95"/><stop offset="1" stop-color="#ffc21a" stop-opacity="0"/></radialGradient><clipPath id="pane"><rect width="42" height="44"/></clipPath>' +
    '<linearGradient id="rib" x1="0" x2="1"><stop offset="0" stop-color="#1f8a3c"/><stop offset="1" stop-color="#b4ea4e"/></linearGradient></defs>' +
    '<g class="for-house"><path class="cable" d="M-420 40C-250 110-120 20-20 60S70 150 141 158" stroke="url(#rib)" stroke-width="5"/><path class="cable pulse" d="M-420 40C-250 110-120 20-20 60S70 150 141 158" stroke="#f1ffd0" stroke-width="3"/></g>' +
    '<g class="for-flat"><path class="cable" d="M-420 40C-250 110-120 20-20 60S70 130 128 134" stroke="url(#rib)" stroke-width="5"/><path class="cable pulse" d="M-420 40C-250 110-120 20-20 60S70 130 128 134" stroke="#f1ffd0" stroke-width="3"/></g>' +
    /* house */
    '<g class="for-house">' +
      '<g class="thing" data-k="hotWater"><path class="trim" d="M281 72h12v40h-12z"/><g class="steam" fill="#e8f4ee"><circle cx="287" cy="66" r="6"/><circle cx="287" cy="66" r="8"/><circle cx="287" cy="66" r="7"/></g></g>' +
      '<path class="wall" d="M134 300V146L230 54l96 92v154z"/>' +
      '<path class="roof" d="M230 38 112 154l9 9L230 58l109 105 9-9z"/>' +
      '<path class="wall2" d="M134 224h192v5H134z"/>' + win(209, 101, 3, 3) + win(146, 168, 2, 2) + win(272, 168, 1, 1) + win(146, 238, 0, 0) + win(272, 238, 4, 4) +
    "</g>" +
    /* flat */
    '<g class="for-flat">' +
      '<g class="thing" data-k="hotWater"><path class="trim" d="M290 14h12v30h-12z"/><g class="steam" fill="#e8f4ee"><circle cx="296" cy="8" r="6"/><circle cx="296" cy="8" r="8"/><circle cx="296" cy="8" r="7"/></g></g>' +
      '<path class="wall3" d="M128 40h204v260H128z"/><path class="roof" d="M120 30h220v12H120z"/>' +
      neighbour(146, 56, "#0a2f28") + neighbour(209, 56, "#8d8a55") + neighbour(272, 56, "#0a2f28") +
      '<path class="wall" d="M128 102h204v126H128z"/><path class="wall2" d="M128 99h204v4H128zM128 226h204v4H128z"/>' +
      win(146, 112, 2, 2) + win(209, 112, 4, 4) + win(272, 112, 3, 3) + win(146, 170, 0, 0) + win(272, 170, 1, 1) +
      neighbour(146, 244, "#8d8a55") + neighbour(272, 244, "#0a2f28") +
    "</g>" +
    /* front door and balcony, shared */
    '<path class="trim" d="M208 236h44v64h-44z"/><path d="M212 240h36v60h-36z" fill="#238515"/><path d="M217 246h26v16h-26z" fill="#ffd46b" opacity=".85"/><circle cx="242" cy="274" r="2" fill="#ffe9a8"/>' +
    '<g class="win living"><ellipse class="halo" cx="230" cy="190" rx="40" ry="40" fill="url(#halo)"/><path class="trim" d="M208 166h44v50h-44z"/><path class="glass" d="M212 170h17v46h-17zM231 170h17v46h-17z"/></g>' +
    '<path class="trim" d="M200 216h60v5h-60z"/><path d="M203 197h54M203 197v20M212 197v20M221 197v20M230 197v20M239 197v20M248 197v20M257 197v20" fill="none" stroke="#0a3427" stroke-width="2"/>' +
    '<g class="thing" data-k="solar"><g class="ghost"><rect class="dash" x="201" y="197" width="58" height="24" rx="2"/>' + plus(230, 209) + '</g><g class="real"><g class="power"><ellipse class="aura" cx="230" cy="209" rx="66" ry="46" fill="url(#sunpower)"/><path d="M200 192l-26 -33"/><path d="M215 190l-13 -40"/><path d="M230 189l0 -42"/><path d="M245 190l13 -40"/><path d="M260 192l26 -33"/><path d="M264 208l42 -4"/><path d="M196 208l-42 -4"/><path d="M266 224l36 22"/><path d="M194 224l-36 22"/><path d="M218 227l-9 41"/><path d="M242 227l9 41"/></g><path class="cell" d="M199 196h62l3 26h-68z" stroke="#c9d8e6" stroke-width="1.500"/><path d="M215 196l-2 26M230 196v26M245 196l2 26M198 209h64" stroke="#6f9cc9" stroke-width="1"/><path d="M203 199h9l-7 19h-6z" fill="#fff" opacity=".22"/></g><rect class="hit" x="197" y="192" width="66" height="36"/></g>' +
    '<g class="thing" data-k="aircon"><g class="real"><path d="M274 219h38v14h-38z" fill="#f3f6f2" stroke="#8aa197"/><path class="flap" d="M279 230h28" stroke="#5f7a70" stroke-width="2.400" stroke-linecap="round"/><g class="air"><path d="M280 235c-5 5 5 9 0 14s5 9 0 14 4 7 1 11"/><path d="M289 235c-5 5 5 9 0 14s5 9 0 14 4 7 1 11"/><path d="M298 235c-5 5 5 9 0 14s5 9 0 14 4 7 1 11"/><path d="M307 235c-5 5 5 9 0 14s5 9 0 14 4 7 1 11"/></g></g></g>' +
    /* heat pump, house only */
    '<g class="thing for-house" data-k="heatPump"><g class="ghost"><rect class="dash" x="337" y="250" width="46" height="42" rx="4"/>' + plus(360, 271) + '</g><g class="real"><rect x="335" y="248" width="50" height="46" rx="4" fill="#eef3ee"/><path d="M339 294h8v5h-8zM373 294h8v5h-8z" fill="#5c7067"/><circle cx="356" cy="271" r="17" fill="#17382e"/><g class="fan" fill="#a9bdb3"><circle cx="356" cy="271" r="15" fill="none"/><path d="M356 271c-4-6-3-12 1-14 4 4 3 9-1 14zM356 271c7-1 12 3 12 8-6 2-10-2-12-8zM356 271c-3 6-9 9-13 6 1-6 7-8 13-6z"/></g><path d="M378 256v30" stroke="#a9bdb3" stroke-width="2"/></g><rect class="hit" x="332" y="240" width="58" height="56"/></g>' +
    /* car */
    '<g class="thing" data-k="ev"><g class="ghost"><path class="dash" d="M246 328c-6 0-8-3-8-9 0-8 6-10 17-12 10-13 17-16 34-16 18 0 25 5 35 16 14 1 20 4 20 13 0 6-3 8-8 8z"/>' + plus(291, 312) + '</g><g class="real"><path d="M326 270c18 4 24 20 14 42" fill="none" stroke="#b4ea4e" stroke-width="3" stroke-linecap="round"/><path d="M244 330c-6 0-9-3-9-10 0-8 7-11 19-13 10-14 18-18 36-18 19 0 27 6 37 18 15 1 21 5 21 14 0 6-3 9-9 9z" fill="#f4f6ee"/><path d="M262 307c7-10 13-13 24-13v13zM291 294c13 0 19 4 26 13h-26z" fill="#164a57"/><path d="M236 318h9v5h-10z" fill="#ffd46b"/><path d="M341 314h7v6h-7z" fill="#d6452e"/><path d="m294 311-7 9h6l-2 7 8-10h-6l2-6z" fill="#43b02a"/><g fill="#0b1f19"><circle cx="262" cy="329" r="10"/><circle cx="322" cy="329" r="10"/></g><g fill="#a9bdb3"><circle cx="262" cy="329" r="4.500"/><circle cx="322" cy="329" r="4.500"/></g></g><rect class="hit" x="234" y="300" width="116" height="40"/></g>';

  /* stars: fixed pseudo-random pattern so every visit looks the same */
  var s = 7, stars = "";
  var rnd = function () { s = s * 16807 % 2147483647; return s / 2147483647; };
  for (var i = 0; i < 130; i++) stars += '<circle cx="' + (rnd() * 1200).toFixed(1) + '" cy="' + (rnd() * 430).toFixed(1) + '" r="' + (0.5 + rnd() * 1.1).toFixed(2) + '" fill="#eaffd8" opacity="' + (0.25 + rnd() * 0.6).toFixed(2) + '"/>';
  $("sky").innerHTML = stars;

  /* ---------- day and night ----------
     One loop. Each stop: seconds, daylight (1 midday, 0 night), sun x and y in % of the sky.
     The sun is below the hills whenever it jumps from right to left. */
  var SKY = [
    [0, 1, 80, 36], [8, 1, 86, 43], [28, 0, 95, 96], [28.1, 0, 5, 96],
    [44, 0, 5, 96], [62, 1, 15, 40], [74, 1, 47, 35], [86, 1, 80, 36]
  ];
  /* Weather per day: [cloud, storm], each 0 to 1. It changes in the dark, so each morning starts new. */
  var WEATHER = [[0, 0], [1, 1], [0, 0], [1, 0], [0, 0], [0.5, 0]], NIGHT = [34, 44];
  /* y %, width px, seconds to cross, head start, cloudiness at which it appears */
  $("clouds").innerHTML = [[30, 190, 110, 12, 0.05], [38, 130, 85, 60, 0.05], [33, 150, 95, 40, 0.3], [46, 200, 130, 96, 0.3], [29, 230, 140, 75, 0.5], [41, 170, 105, 88, 0.5], [34, 210, 120, 30, 0.6], [52, 150, 100, 20, 0.6]].map(function (c, i) {
    return '<svg viewBox="0 0 200 80" style="--x:' + (i * 37 % 100 - 12) + "vw;--y:" + c[0] + "%;--w:" + c[1] + "px;--t:" + c[2] + "s;--d:-" + c[3] + "s;--at:" + c[4] + '"><path d="M34 74a24 24 0 0 1-2-48 34 34 0 0 1 62-10 28 28 0 0 1 44 14 23 23 0 0 1 28 44z"/><path d="M34 74a24 24 0 0 1-23-20c20 10 50 4 72 8s60-2 98-8a23 23 0 0 1-15 20z"/></svg>';
  }).join("");
  var sun = $("sun"), lastDay = -1, lastWeather = "";
  function skyAt(sec) {
    var loop = SKY[SKY.length - 1][0], n = Math.floor(sec / loop);
    sec %= loop;
    var turn = Math.min(1, Math.max(0, (sec - NIGHT[0]) / (NIGHT[1] - NIGHT[0])));
    var from = WEATHER[n % WEATHER.length], to = WEATHER[(n + 1) % WEATHER.length];
    var mix = function (j) { return Math.round((from[j] + (to[j] - from[j]) * turn) * 50) / 50; };
    var weather = mix(0) + " " + mix(1);
    if (weather !== lastWeather) { est.style.setProperty("--cloud", mix(0)); est.style.setProperty("--storm", mix(1)); lastWeather = weather; }
    var i = 1; while (SKY[i][0] < sec) i++;
    var a = SKY[i - 1], b = SKY[i], x = (sec - a[0]) / (b[0] - a[0]);
    var at = function (n, f) { return a[n] + (b[n] - a[n]) * f; };
    var day = Math.round(at(1, x * x * (3 - 2 * x)) * 60) / 60;
    if (day !== lastDay) { est.style.setProperty("--day", day.toFixed(3)); lastDay = day; }
    var box = sun.parentNode;
    sun.style.transform = "translate(" + (at(2, x) / 100 * box.clientWidth).toFixed(1) + "px," + (at(3, x) / 100 * box.clientHeight).toFixed(1) + "px)";
  }
  /* The slow fade also runs with "Reduce Motion" on: many phones have it set, and only light changes.
     Drifting clouds, comets and moving rays stay off there (see the end of estimate.css). */
  skyAt(0);
  var skyStart = performance.now();
  requestAnimationFrame(function tick(t) { skyAt(Math.max(0, t - skyStart) / 1000); requestAnimationFrame(tick); });

  /* ---------- tiles ---------- */
  var T = [
    ["ev", "Electric car", '<path d="M4 17v-4l2-5h11l3 5v4zM4 13h16"/><circle cx="8" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>'],
    ["heatPump", "Heat pump", '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="10" cy="12" r="4"/><path d="M10 8v8M6 12h8M17.500 9v6"/>'],
    ["hotWater", "Electric hot water", '<path d="M5 4h7a4 4 0 0 1 4 4v1M12 9h8zM13 13v2M16 13v4M19 13v2M5 4v16"/>'],
    ["aircon", "Air conditioning", '<rect x="3" y="5" width="18" height="7" rx="2"/><path d="M7 15c0 2-1 2-1 4M12 15c0 2-1 2-1 4M17 15c0 2-1 2-1 4"/>'],
    ["solar", "Balcony solar", '<circle cx="18" cy="5" r="2"/><path d="M5 11h12l3 9H2zM11 11v9M4 15.500h14"/>']
  ];
  $("tiles").innerHTML = T.map(function (t) {
    return '<button class="tile" type="button" data-k="' + t[0] + '" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true">' + t[2] + "</svg><span><b>" + t[1] + "</b><small></small></span></button>";
  }).join("");
  var tileOf = {};
  T.forEach(function (t, i) { tileOf[t[0]] = $("tiles").children[i]; });

  $("drums").innerHTML = new Array(6).join('<div class="drum"><i>' + "0123456789".replace(/./g, "<b>$&</b>") + "</i></div>");

  /* ---------- maths ---------- */
  function delta(k) {
    var p = Math.max(1, state.people) - 1, u = U[state.home];
    return k === "hotWater" ? u.withHotWater[p] - u.base[p] : U[k];
  }
  function active(k) {
    if (k === "heatPump") return state.heatPump && state.home === "house";
    if (k === "hotWater") return state.hotWater && !active("heatPump"); // the heat pump already makes the hot water
    return state[k];
  }
  function lines() {
    if (!state.people) return [];
    var out = [[(state.people === 5 ? "5 or more people" : state.people === 1 ? "1 person" : state.people + " people") + " in a " + state.home, U[state.home].base[state.people - 1]]];
    T.forEach(function (t) { if (active(t[0])) out.push([t[1], delta(t[0])]); });
    return out;
  }
  function kwh() {
    if (state.own) return state.own;
    return lines().reduce(function (a, l) { return a + l[1]; }, 0);
  }
  function monthly(k) { return k ? k * R.centPerKwh / 1200 + R.basePerMonth : 0; }

  /* ---------- render ---------- */
  var shown = 0, raf = 0, liveT = 0;
  function rollPrice(to) {
    cancelAnimationFrame(raf);
    if (calm) { shown = to; $("price").textContent = "€" + num(to); return; }
    var from = shown, t0 = performance.now();
    (function step(t) {
      var x = Math.min(1, Math.max(0, (t - t0) / 650)), e = 1 - Math.pow(1 - x, 3);
      shown = from + (to - from) * e;
      $("price").textContent = "€" + num(shown);
      if (x < 1) raf = requestAnimationFrame(step);
    })(t0);
  }
  function render() {
    var k = kwh(), m = monthly(k), n = 0;
    est.dataset.home = state.home;
    document.querySelectorAll(".win[data-slot]").forEach(function (w) {
      var i = +w.dataset.slot;
      w.classList.toggle("on", i < state.people);
      w.classList.toggle("next", i === state.people && state.people > 0);
    });
    document.querySelector(".living").classList.toggle("on", state.people > 0);
    T.forEach(function (t) {
      var on = active(t[0]); if (on) n++;
      document.querySelectorAll('.thing[data-k="' + t[0] + '"]').forEach(function (g) { g.classList.toggle("on", on); });
      var b = tileOf[t[0]], d = delta(t[0]);
      b.setAttribute("aria-pressed", on);
      b.disabled = t[0] === "hotWater" && active("heatPump");
      b.querySelector("small").textContent = b.disabled ? "Heat pump does this" : (d < 0 ? "−" : "+") + num(Math.abs(d)) + " kWh";
    });
    /* removed rather than hidden, so the grid closes up in a flat */
    if (state.home === "flat") tileOf.heatPump.remove(); else if (!tileOf.heatPump.isConnected) $("tiles").insertBefore(tileOf.heatPump, tileOf.hotWater);

    est.style.setProperty("--lit", state.people ? Math.min(1, 0.2 + state.people * 0.12 + n * 0.09) : 0);
    est.style.setProperty("--flow", (k ? Math.max(0.35, 2.6 - k / 5000) : 4) + "s");
    $("ppl").textContent = state.people === 5 ? "5+" : state.people || 1;
    $("less").disabled = state.people <= 1; $("more").disabled = state.people >= 5;

    var d5 = String(Math.round(k)).padStart(5, "0").split(""), lead = true;
    $("drums").querySelectorAll(".drum").forEach(function (el, i) {
      if (d5[i] !== "0") lead = false;
      el.classList.toggle("lead", lead);
      el.firstChild.style.transform = "translateY(" + -10 * d5[i] + "%)";
    });
    $("ownBtn").textContent = state.own ? "Go back to the estimate" : "I know my real number";
    $("ownMsg").textContent = state.own ? "Using your own number. The price stays the same if you change the house." : "";
    rollPrice(m);

    var rows = state.own ? [["Your own number", state.own]] : lines();
    var html = rows.map(function (l) { return "<tr><td>" + l[0] + "</td><td>" + (l[1] < 0 ? "−" : "") + num(Math.abs(l[1])) + " kWh</td></tr>"; }).join("");
    html += '<tr class="sum"><td>Yearly use</td><td>' + num(k) + " kWh</td></tr>" +
      "<tr><td>Power at " + R.centPerKwh.toFixed(1) + " ct per kWh</td><td>€" + num(k * R.centPerKwh / 100) + "</td></tr>" +
      "<tr><td>Base fee, 12 × €" + R.basePerMonth.toFixed(2) + "</td><td>€" + num(R.basePerMonth * 12) + "</td></tr>" +
      '<tr class="sum"><td>Per year</td><td>€' + num(m * 12) + "</td></tr>";
    $("lines").innerHTML = html;
    clearTimeout(liveT);
    liveT = setTimeout(function () { $("live").textContent = num(k) + " kilowatt hours a year, about " + num(m) + " euros a month" + (R.isExample ? ", example price" : ""); }, 900);
  }
  $("tag").hidden = !R.isExample;
  $("rateNote").textContent = (R.isExample ? "These are example prices, not an offer. " : "") + "Your real price also depends on your postcode, because grid fees differ by region.";

  /* ---------- input ---------- */
  function setPeople(n) { touched = true; state.people = Math.max(1, Math.min(5, n)); render(); }
  function toggle(k) { touched = true; if (!state.people) state.people = 2; if (k === "hotWater" && active("heatPump")) return; state[k] = !state[k]; render(); }
  var touched = false;
  $("less").onclick = function () { setPeople(state.people - 1); };
  $("more").onclick = function () { setPeople(state.people + 1); };
  $("tiles").onclick = function (e) { var b = e.target.closest(".tile"); if (b) toggle(b.dataset.k); };
  document.querySelectorAll("input[name=home]").forEach(function (r) {
    r.checked = r.value === state.home;
    r.onchange = function () { touched = true; state.home = r.value; if (!state.people) state.people = 2; render(); };
  });
  $("house").onclick = function (e) {
    var w = e.target.closest(".win[data-slot]"), t = e.target.closest(".thing");
    if (w) setPeople(state.people + (+w.dataset.slot < state.people ? -1 : 1));
    else if (t) toggle(t.dataset.k);
  };

  function editOwn(open) {
    $("own").hidden = !open; $("drums").hidden = open; $("ownBtn").hidden = open;
    if (open) { $("ownKwh").value = ""; $("ownKwh").focus(); }
  }
  $("ownBtn").onclick = function () { if (state.own) { state.own = null; render(); } else editOwn(true); };
  $("ownKwh").oninput = function () { this.value = this.value.replace(/[^\d]/g, ""); $("ownMsg").textContent = ""; };
  $("own").onsubmit = function (e) {
    e.preventDefault();
    var v = +$("ownKwh").value;
    if (!v) { editOwn(false); render(); return; }
    if (v < 100 || v > 99999) { $("ownMsg").textContent = "Enter a number between 100 and 99,999."; return; }
    state.own = v; touched = true; editOwn(false); render(); $("ownBtn").focus();
  };

  /* postcode: looked up in small local files, nothing is sent anywhere */
  var sign = $("sign"), cache = {};
  function signMsg(cls, text) { sign.classList.remove("ok", "bad", "wait"); if (cls === "bad") void sign.offsetWidth; if (cls) sign.classList.add(cls); $("town").textContent = text; }
  function setPlz() {
    var v = $("plz").value = $("plz").value.replace(/\D/g, "").slice(0, 5);
    state.plz = ""; state.town = "";
    if (v.length < 5) { signMsg("", "Type 5 digits"); return; }
    var d = v[0];
    cache[d] = cache[d] || fetch("plz/" + d + ".json").then(function (r) { if (!r.ok) throw 0; return r.json(); });
    cache[d].then(function (m) {
      if ($("plz").value !== v) return;
      if (!m[v]) { signMsg("bad", "Not a German postcode"); return; }
      state.plz = v; state.town = m[v]; signMsg("ok", m[v]); if (document.activeElement === $("plz") && innerWidth < 900) $("plz").blur();
    }).catch(function () { delete cache[d]; if ($("plz").value === v) { state.plz = v; signMsg("ok", "Got it"); } });
  }
  $("plz").oninput = setPlz;
  sign.onsubmit = function (e) { e.preventDefault(); $("plz").blur(); };
  sign.classList.add("wait");

  /* quote sheet */
  var sheet = $("sheet");
  $("cta").onclick = function () {
    if (!state.plz) {
      signMsg("bad", "Add this first");
      sign.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
      $("plz").focus({ preventScroll: true });
      return;
    }
    var k = kwh(), m = monthly(k);
    $("sPlz").textContent = state.plz;
    if (state.town) { var t = document.createElement("small"); t.textContent = state.town; $("sPlz").appendChild(t); }
    $("sKwh").textContent = num(k) + " kWh";
    $("sFine").textContent = "Your estimate here was €" + num(m) + " a month" + (R.isExample ? ", based on example prices." : ".") + " Phone lines are open Monday to Friday, 8:30 to 14:30. Email: kundendienst@neckermann-strom.de";
    $("mail").href = "mailto:kundendienst@neckermann-strom.de?subject=" + encodeURIComponent("Power quote for " + state.plz) + "&body=" + encodeURIComponent("Hello,\n\nplease send me a quote for household power.\n\nPostcode: " + state.plz + " " + state.town + "\nYearly use: " + num(k) + " kWh\n\nThank you");
    sheet.showModal();
  };
  $("sheetX").onclick = function () { sheet.close(); };
  sheet.onclick = function (e) { if (e.target === sheet) sheet.close(); };

  /* opening: a dark house, then two people come home */
  render();
  if ($("plz").value) setPlz();
  if (calm) { state.people = 2; render(); }
  else [700, 1250].forEach(function (ms, i) { setTimeout(function () { if (!touched) { state.people = i + 1; render(); } }, ms); });
})();
