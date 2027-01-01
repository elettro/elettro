(() => {
const $ = (s, r = document) => r.querySelector(s), A = '../art/';
const P = {"home":"<path d=\"M3 11l9-8 9 8v10h-6v-6H9v6H3z\"/>","cal":"<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 10h18M8 2v5M16 2v5\"/>","tic":"<path d=\"M3 8a2 2 0 002-2h14a2 2 0 002 2v2a2 2 0 000 4v2a2 2 0 00-2 2H5a2 2 0 00-2-2v-2a2 2 0 000-4z\"/><path d=\"M14 7v10\" stroke-dasharray=\"2 2\"/>","cam":"<path d=\"M3 7h4l2-3h6l2 3h4v13H3z\"/><circle cx=\"12\" cy=\"13\" r=\"4\"/>","me":"<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c1-5 4-7 8-7s7 2 8 7\"/>","cup":"<path d=\"M4 9h13v6a5 5 0 01-5 5H9a5 5 0 01-5-5zM17 11h2a2 2 0 010 5h-2M8 2v4M12 2v4\"/>","tee":"<path d=\"M8 3L2 7l2 4 3-1v11h10V10l3 1 2-4-6-4c-1 2-7 2-8 0z\"/>","book":"<path d=\"M12 6c-2-2-6-2-9-1v14c3-1 7-1 9 1 2-2 6-2 9-1V5c-3-1-7-1-9 1zM12 6v14\"/>","play":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M10 8l6 4-6 4z\"/>","ok":"<path d=\"M4 12l6 6L20 6\"/>","pop":"<path d=\"M5 9h14l-2 12H7zM6 9a3 3 0 012-5 4 4 0 018 0 3 3 0 012 5M10 9v12M14 9v12\"/>","bell":"<path d=\"M6 17V10a6 6 0 0112 0v7l2 1H4zM10 21h4\"/>","chat":"<path d=\"M3 4h18v13H10l-5 4v-4H3z\"/>","heart":"<path d=\"M12 20C4 14 3 10 4 7c2-4 7-3 8 0 1-3 6-4 8 0 1 3 0 7-8 13z\"/>","loop":"<path d=\"M4 12a8 8 0 0114-5l2 2M20 4v5h-5M20 12a8 8 0 01-14 5l-2-2M4 20v-5h5\"/>","scan":"<path d=\"M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5M3 12h18\"/>","lock":"<rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 11V7a4 4 0 018 0v4\"/>"};
const I = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;

/* ---- Sample data. Dates and the $40 party price are from fliff.org; film prices are samples. ---- */
const EV = {
  friends: { t: 'The Friend’s House Is Here', s: 'The Friend’s House', when: 'January 2 to 7', d: [2, 7], img: 'friendshouse', k: 'Films', price: 14, sample: 1, p: 'In cinemas at Savor.' },
  poster: { t: 'FLIFF Poster Unveiling Party', s: 'Poster Unveiling Party', when: 'Thursday, January 14', d: [14, 14], img: 'posterparty', k: 'Festival', price: 40, pre: 1, p: 'Live music, open bar, light bites.' },
  renoir: { t: 'Renoir & Love', s: 'Renoir & Love', when: 'January 19 to 22', d: [19, 22], img: 'renoir', k: 'Films', price: 14, sample: 1, p: 'Exhibition on Screen.' },
  choice: { t: 'The Choice', s: 'The Choice', when: 'January 22 to 28', d: [22, 28], img: 'thechoice', k: 'Films', price: 14, sample: 1, p: 'A new documentary by John David Coles.' },
  neon: { t: 'The Neon Tide, live', s: 'The Neon Tide', when: 'Saturday, March 13', d: [99, 99], img: 'a5', k: 'Live', price: 30, sample: 1, pre: 1, p: 'A sample concert with the Coffee Preshow Meet & Greet.' }
};
const LV = [['Movie Lovers', 100, 'Hello and highlights. Watch again for 7 days.'], ['Director', 150, 'Hello and highlights. Watch again for 30 days.'], ['Executive Producer', 550, 'The full library, and choose your camera.'], ['Red Carpet', 1900, 'Everything, plus live from home.']];
const VID = {
  hello: { t: 'Maya says hello', s: 'One minute from backstage', img: 'a1', min: 0 },
  again: { t: 'Last night, again', s: 'The Neon Tide, full show', img: 'a5', min: 0, on: 'unlock' },
  song: { t: 'Bass, up close', s: 'One song', img: 'a6', min: 2 },
  talk: { t: 'Courtyard talk', s: 'Director Q&A', img: 'courtyard-lounge', min: 2 },
  live: { t: 'Watch live from home', s: 'Next show: The Neon Tide', img: 'a3', min: 3 }
};
const CAMS = [['a3', 'Whole stage'], ['a1', 'Singer'], ['a6', 'Bass'], ['a9', 'From the crowd']];
const FEST = [['Appassionato', 'Music documentary · Feb 19, 20', 1], ['50 Years of Punk', 'Music documentary · Feb 21', 1], ['Greetings from Florida', 'Documentary · Feb 20, 22', 0], ['Alchemy in Venice', 'Arts documentary · Feb 25', 0], ['Smoky', 'Mystery thriller · Feb 22', 0]];
const PHASES = [['Pre-sale', [['coffee', 'cup', 'Pre-order photo coffee'], ['book', 'book', 'Pre-order the event book'], ['posters', 'scan', 'Buy from posters and the building'], ['remind', 'bell', 'Reminder before it fills up']]],
  ['Day of event', [['photos', 'cam', 'Coffee Preshow photos'], ['bar', 'pop', 'Popcorn, ordered from the seat'], ['ask', 'chat', 'Ask the director']]],
  ['Post event', [['monthly', 'loop', 'Photo coffee every month'], ['unlock', 'play', 'Unlock the recording']]]];
const GUESTS = [['Luis', 1], ['Grace', 2], ['Omar', 3], ['Priya', 2], ['Dana', 4], ['Marcus', 2], ['Elena', 1], ['Sam', 2]];
const fresh = () => ({ on: { coffee: 1, book: 1, posters: 1, remind: 1, photos: 1, bar: 1, ask: 0, monthly: 1, unlock: 1 }, qty: 2, cart: {}, sent: 0, remind: 0, tix: [], level: null, pick: 1, hearts: FEST.map(f => f[2]), ff: 'All films', filter: 'All', day: 0, roast: 'Medium dark', size: 'L', made: null, signed: 0, monthly: 0, house: 87, last: 2, guest: ['Ana', 2], gi: 0, cam: 0, bar: [1, 0, 0], barOk: 0, scanned: 0, wallet: 0, tk: 0 });
let S = fresh();
const isIn = m => S.level !== null && S.level >= m;
const pre = e => EV[e].pre && (S.on.coffee || S.on.book);
const total = e => EV[e].price * (S.qty - (EV[e].k === 'Festival' && S.level !== null ? 1 : 0));

/* ---- Pieces ---- */
const head = (t, back, r = '') => `<div class="row sp">${back ? `<a class="back" href="#/${back[0]}">${back[1]}</a>` : ''}${r}</div><h1 tabindex="-1">${t}</h1>`;
const badge = e => pre(e) ? `<div class="offer">${S.on.book ? I('book') : ''}${S.on.coffee ? I('cup') : ''}Pre-order</div>` : '';
const show = e => `<a class="card" href="#/event/${e}"><img class="th" src="${A}${EV[e].img}.jpg" alt=""><div><h3>${EV[e].t}</h3><p class="mut">${EV[e].when}</p>${badge(e)}</div><span class="chip p">Buy</span></a>`;
const step = (n, k, min, max) => `<div class="step"><button type="button" data-act="step" data-k="${k}" data-v="-1" aria-label="One less" ${n <= min ? 'disabled' : ''}>−</button><span aria-live="polite">${n}</span><button type="button" data-act="step" data-k="${k}" data-v="1" aria-label="One more" ${n >= max ? 'disabled' : ''}>+</button></div>`;
const link = (h, i, t, s) => `<a class="go" href="#/${h}">${I(i)}<span>${t}<small>${s}</small></span></a>`;

/* Seating: the same 212-seat chart used for the Savor Cinema camera plan. */
const ROWS = [['A', 7, 1], ['B', 7, 1], ['C', 7, 1], ['D', 7, 1], ['E', 7, 1], ['F', 6, 1], ['G', 6, 1], ['H', 6, 1], ['J', 6, 1], ['K', 16, 0], ['L', 16, 0], ['M', 17, 0], ['N', 17, 0], ['O', 16, 0], ['P', 12, 0]];
const SEATS = ROWS.flatMap(([, n, tun], r) => (tun ? [-1, 1].flatMap(s => Array.from({ length: n }, (_, k) => s * (25 + k * 14.2))) : Array.from({ length: n }, (_, k) => (k - (n - 1) / 2) * 14.2)).map(x => ({ r, x, y: 112 + r * 18.4 - (x / 130) ** 2 * 9 })));
let seed = 5; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
SEATS.map((s, i) => [i, Math.abs(s.r - 5) + Math.abs(s.x) / 60 + rnd() * 5]).sort((a, b) => a[1] - b[1]).forEach(([i], n) => SEATS[i].n = n);
const fill = s => s.n >= S.house ? '#1d5660' : s.n >= S.house - S.last ? '#ffc24a' : '#ee3f92';
const map = () => `<svg class="map" viewBox="-150 8 300 372" stroke="none" role="img" aria-label="Savor Cinema seating layout, ${S.house} of 212 seats filled"><path d="M-118 22H118V48Q0 92-118 48Z" fill="#0f4650" stroke="#ffc24a" stroke-width="2"/><rect x="-62" y="27" width="124" height="4" rx="2" fill="#fff3d9"/><text x="0" y="55" text-anchor="middle" font-size="13" font-weight="700" fill="#fff3d9" font-family="LS">STAGE</text><path d="M-13 100V268H13V100Z" fill="#0c3a43"/>${SEATS.map(s => `<rect x="${(s.x - 5.6).toFixed(1)}" y="${(s.y - 5.6).toFixed(1)}" width="11.2" height="11.2" rx="3" fill="${fill(s)}" transform="rotate(${(-s.x / 130 * 8).toFixed(1)} ${s.x.toFixed(1)} ${s.y.toFixed(1)})"/>`).join('')}</svg>`;

/* ---- Screens: [html, tab, dark] ---- */
const V = {
  home: () => [`<div class="pg" style="padding-bottom:14px"><div class="row sp"><h1 tabindex="-1" aria-label="Savor Cinema"><img src="${A}savor-logo.png" alt="" style="height:50px"></h1><a class="chip" href="#/scan" ${S.on.posters ? '' : 'hidden'}>${I('scan')}Scan</a></div></div>
<a class="hero" href="#/event/poster"><img src="${A}posterparty.jpg" alt="FLIFF41 Poster Reveal Party artwork"></a>
<div class="pg nt"><a class="btn" href="#/event/poster">Get tickets</a>
<h2 class="mt2">Coming up</h2>${show('friends')}${show('renoir')}${show('neon')}<p class="mt"><a class="btn o" href="#/schedule">Full schedule</a></p>
<h2 class="mt2">Tonight and every night</h2><div class="tiles">${S.on.photos ? `<a href="#/photos">${I('cup')}Coffee Preshow</a>` : ''}<a href="#/videos">${I('play')}Member videos</a>${S.on.bar ? `<a href="#/bar">${I('pop')}Order from your seat</a>` : ''}<a href="#/fest">${I('cal')}FLIFF41 festival plan</a>${S.on.ask ? `<a href="#/ask">${I('chat')}Ask the director</a>` : ''}</div></div>`, 'home'],
  schedule: () => {
    const list = Object.keys(EV).filter(e => (S.filter === 'All' || EV[e].k === S.filter) && (!S.day || (S.day >= EV[e].d[0] && S.day <= EV[e].d[1])));
    const any = n => Object.values(EV).some(e => n >= e.d[0] && n <= e.d[1]);
    return [`<div class="pg"><h1 tabindex="-1">Schedule</h1><p class="mut mt">January</p>
<div class="days" role="group" aria-label="Pick a day">${[10, 17].map(w => 'SMTWTFS'.split('').map((l, k) => `<button type="button" class="${any(w + k) ? 'dot' : ''}" data-act="day" data-v="${w + k}" aria-pressed="${S.day === w + k}" aria-label="January ${w + k}"><small>${l}</small>${w + k}</button>`).join('')).join('')}</div>
<div class="chips" role="group" aria-label="Show">${['All', 'Films', 'Live', 'Festival'].map(f => `<button type="button" class="chip" data-act="filter" data-v="${f}" aria-pressed="${S.filter === f}">${f}</button>`).join('')}</div>
${list.map(show).join('') || '<p class="note s">Nothing on that day yet. Tap the day again to see the whole month.</p>'}
${S.on.remind ? `<button type="button" class="card" data-act="remind" aria-pressed="${!!S.remind}" style="background:var(--sky)">${I(S.remind ? 'ok' : 'bell')}<div><b>${S.remind ? 'You’ll get a reminder' : 'Remind me'}</b> ${S.remind ? 'when a few seats are left.' : 'when The Choice has few seats left'}</div></button>` : ''}</div>`, 'schedule'];
  },
  event: e => [`<div class="hero"><img src="${A}${EV[e].img}.jpg" alt="${EV[e].s} artwork"></div><div class="pg nt"><a class="back" href="#/schedule">Schedule</a><h1 tabindex="-1">${EV[e].t}</h1><p class="mut mt">${EV[e].when} · Savor Cinema<br>${EV[e].p}</p>
<div class="card mt2"><div><h3>General admission</h3><p class="mut">$${EV[e].price} each${EV[e].sample ? ', a sample price' : ''}</p></div>${step(S.qty, 'qty', 1, 8)}</div>
${e === 'poster' ? (S.level === null ? `<a class="note" href="#/levels"><b>Free for members.</b> Join today and $40 comes off your membership.</a>` : `<p class="note"><b>You’re a member.</b> Your own ticket is free.</p>`) : ''}${badge(e) ? `<p class="note s"><b>Pre-order for this evening:</b> ${[S.on.coffee && 'photo coffee', S.on.book && 'the event book'].filter(Boolean).join(' and ')}, at checkout.</p>` : ''}
<a class="btn mt2" href="#/pay/${e}">Continue · $${total(e)}</a></div>`, 'schedule'],
  pay: e => {
    const c = EV[e].pre && S.on.coffee, b = EV[e].pre && S.on.book, extra = [c && S.cart.coffee && 'photo coffee', b && S.cart.book && 'event book'].filter(Boolean);
    return [`<div class="pg" style="padding-bottom:4px"><a class="back" href="#/event/${e}">Tickets</a><div class="row"><img class="th" src="${A}${EV[e].img}.jpg" alt=""><div><h1 tabindex="-1" style="font-size:23px">${EV[e].s}</h1><p class="mut">${EV[e].when}</p></div></div>
<div class="card"><div>${S.qty} × General admission</div><b>$${total(e)}</b></div>
${S.qty > 1 ? `<div class="card"><div><h3>Bring a friend</h3><p class="mut">Text them ticket 2</p></div><button type="button" class="chip ${S.sent ? 'ok' : ''}" data-act="send">${S.sent ? 'Ready to send' : 'Send'}</button></div>` : ''}
${c ? `<div class="up ${S.cart.coffee ? 'in' : ''}"><img src="${A}bag-cut.png" alt="Coffee bag with a guest photo on the label"><small>Pre-order</small><h3>Your photo,<br>your coffee</h3><p>Ready at the counter</p><button type="button" class="chip ${S.cart.coffee ? 'ok' : 'p'}" data-act="cart" data-k="coffee" aria-pressed="${!!S.cart.coffee}">${S.cart.coffee ? 'Added' : 'Add a bag'}</button></div>` : ''}
${b ? `<div class="card">${I('book')}<div><h3>Event photo book</h3><p class="mut">Pre-order, comes after</p></div><button type="button" class="chip ${S.cart.book ? 'ok' : 'p'}" data-act="cart" data-k="book" aria-pressed="${!!S.cart.book}">${S.cart.book ? 'Added' : 'Add'}</button></div>` : ''}</div>
<div class="dock"><div class="row sp"><span><b>Savor Cinema</b>${extra.length ? `<br><span class="mut">Plus ${extra.join(' and ')}. You set the price.</span>` : ''}</span><b class="tot">$${total(e)}</b></div><button type="button" class="btn k mt" data-act="buy" data-v="${e}">Pay with Face ID</button></div>`, 'schedule'];
  },
  tickets: () => [`<div class="pg"><h1 tabindex="-1">Tickets</h1>${S.tix.map((t, i) => `<a class="card" href="#/ticket/${i}"><img class="th" src="${A}${EV[t.e].img}.jpg" alt=""><div><h3>${EV[t.e].s}</h3><p class="mut">${EV[t.e].when}<br>${t.q} ${t.q > 1 ? 'tickets' : 'ticket'}</p></div><span class="chip on">Open</span></a>`).join('') || `<p class="mut mt">No tickets yet. The next one is two taps away.</p><p class="mt2"><a class="btn" href="#/event/poster">See the poster party</a></p>`}</div>`, 'tickets'],
  ticket: i => {
    const t = S.tix[i]; if (!t) return V.tickets();
    return [`<div class="pg"><div class="row sp"><a class="back" href="#/tickets">Tickets</a>${t.q > 1 ? `<button type="button" class="chip g" data-act="tk" data-v="${t.q}" aria-label="Ticket ${S.tk + 1} of ${t.q}. Show the next one">${S.tk + 1} of ${t.q}</button>` : ''}</div>
<div class="tick"><img src="${A}${EV[t.e].img === 'posterparty' ? 'posterparty-wide' : EV[t.e].img}.jpg" alt=""><div><h1 tabindex="-1" style="font-size:25px">${EV[t.e].s}</h1><p class="mut">${EV[t.e].when} · General admission</p><img class="qr" src="${A}qr.svg" alt="Sample ticket code"><p class="mut small">Screen turns up bright for the scan</p></div></div>
${t.x.length ? `<p class="note"><b>Also yours:</b> ${t.x.join(' and ')}.</p>` : ''}
<button type="button" class="btn k mt" data-act="wallet">${S.wallet ? I('ok') + 'In your wallet' : 'Add to Wallet'}</button><a class="btn o mt" href="#/door">Now scan it at the door</a></div>`, 'tickets', 1];
  },
  door: () => [`<div class="pg" style="padding-bottom:0"><div class="row sp"><a class="back" href="#/me">Me</a><span class="chip g">Staff view</span></div><h1 tabindex="-1" style="font-size:25px">Door scan</h1></div>${map()}
<div class="wel"><div class="row">${I('ok')}<h2 style="font-size:28px" aria-live="polite">Welcome, ${S.guest[0]}</h2></div><p style="margin-top:4px">${S.guest[1]} ${S.guest[1] > 1 ? 'tickets' : 'ticket'} · General admission</p><div class="bar"><i style="width:${S.house / 2.12}%"></i></div><p class="row sp small" style="margin-top:7px"><span>In the house</span><b>${S.house} of 212 seats</b></p>
<button type="button" class="btn mt" style="background:#fff;color:var(--ink)" data-act="scan" ${S.house >= 212 ? 'disabled' : ''}>${S.house >= 212 ? 'Full house' : 'Scan the next guest'}</button></div>`, 'me', 1],
  photos: () => S.on.photos ? [`<div class="full"><img src="${A}meet.jpg" alt="Two guests with the sample singer" style="object-position:50% 20%"><div class="topb"><span class="chip p">New photo, 6:33 PM</span></div><div><h1 tabindex="-1">You and Maya!</h1><p class="mt">From the Coffee Preshow Meet & Greet. Staff scanned your ticket, so it came straight to you.</p><a class="btn mt2" href="#/make/coffee">${I('cup')}Make it my coffee</a><div class="row mt"><a class="btn o" href="#/make/tee">${I('tee')}T-shirt</a><a class="btn o" href="#/make/book">${I('book')}Book</a></div></div></div>`, 'photos', 1]
    : [`<div class="pg"><h1 tabindex="-1">Photos</h1><p class="mut mt">No Coffee Preshow on this evening. Your event manager can switch it on.</p><p class="mt2"><a class="btn" href="#/manager">Open the event manager</a></p></div>`, 'photos'],
  make: k => [`<div class="pg" style="padding-bottom:4px"><a class="back" href="#/photos">Photo</a><h1 tabindex="-1">${{ coffee: 'Your label is ready', tee: 'Your shirt is ready', book: 'Your event book' }[k]}</h1>
<img src="${A}${k === 'coffee' ? 'label-blank' : 'products'}.jpg" alt="${{ coffee: 'Coffee label with your photo, Savor Cinema and Don Pablo', tee: 'T-shirt from the show', book: 'Photo book from the show' }[k]}" style="margin:18px auto 0;border-radius:16px;box-shadow:0 20px 36px -14px #06343c88;${k === 'coffee' ? 'width:236px' : `width:100%;aspect-ratio:1/.9;object-fit:cover;object-position:${k === 'tee' ? '8%' : '97%'} 50%`}">
${k === 'coffee' ? `<div class="chips" style="justify-content:center">${['Medium dark', 'Dark'].map(r => `<button type="button" class="chip" data-act="set" data-k="roast" data-v="${r}" aria-pressed="${S.roast === r}">${r}</button>`).join('')}</div>` : k === 'tee' ? `<div class="chips" style="justify-content:center">${['S', 'M', 'L', 'XL', '2XL'].map(r => `<button type="button" class="chip" data-act="set" data-k="size" data-v="${r}" aria-pressed="${S.size === r}">${r}</button>`).join('')}</div>` : '<p class="mut mt">It builds itself from everyone’s photos, with yours on the cover.</p>'}</div>
<div class="dock"><b>${{ coffee: '12 oz bag', tee: 'Event T-shirt', book: 'Event photo book' }[k]}</b><p class="mut">${k === 'coffee' ? 'Pick it up at the counter tonight' : 'Shipped to your door after the show'}</p><button type="button" class="btn k mt" data-act="order" data-v="${k}">Pay with Face ID</button></div>`, 'photos'],
  order: () => S.made === 'coffee' ? [S.signed ? `<div class="full"><img src="${A}bag-signed.jpg" alt="Coffee bag signed by Maya in silver" style="object-position:31% 50%"><div><h1 tabindex="-1">Signed by Maya</h1><p class="mt">Silver marker, right on the bag.${S.on.monthly ? ' Love it? Get a fresh bag with your photo every month.' : ''}</p>${S.on.monthly ? `<button type="button" class="btn mt2" data-act="monthly">${S.monthly ? I('ok') + 'Coming every month' : I('loop') + 'Send it monthly'}</button>` : ''}<a class="btn o mt" href="#/videos">Watch the show again</a></div></div>` : `<div class="full"><img src="${A}bag-blank.jpg" alt="Your coffee bag on the counter" style="object-position:31% 50%"><div><span class="chip g">Order 27</span><h1 tabindex="-1" class="mt">Ready at the counter</h1><p class="mt">${S.roast}, 12 oz. Show this screen. Maya signs after the show, in the courtyard.</p><button type="button" class="btn mt2" data-act="sign">I’ve got it. Time to get it signed</button></div></div>`, 'photos', 1]
    : S.made ? [`<div class="pg"><h1 tabindex="-1">Order placed</h1><p class="mut mt">${S.made === 'tee' ? `Your T-shirt, size ${S.size},` : 'Your event photo book'} ships after the show. We’ll tell you when it’s on the way.</p><p class="mt2"><a class="btn" href="#/photos">Back to your photo</a></p></div>`, 'photos'] : V.photos(),
  videos: () => [`<div class="pg">${head('Member videos', ['me', 'Me'])}<p class="mut mt">${S.level === null ? 'You’re not a member yet. Pick a level to open the videos.' : `Your level: <b>${LV[S.level][0]}</b>.`} <a href="#/levels" style="text-decoration:underline;font-weight:700;color:var(--ink)">${S.level === null ? 'See the levels' : 'Change level'}</a></p>
${Object.entries(VID).filter(([, v]) => !v.on || S.on[v.on]).map(([k, v]) => `<a class="card" href="#/${isIn(v.min) ? 'play/' + k : 'levels'}"><div class="cl" style="flex:none"><img src="${A}${v.img}.jpg" alt=""><span>${I(isIn(v.min) ? 'play' : 'lock')}</span></div><div><h3>${v.t}</h3><p class="mut">${v.s}</p>${isIn(v.min) ? '' : `<p class="offer">Opens with ${LV[v.min][0]}</p>`}</div></a>`).join('')}<p class="mut small mt">Which level opens what is a sample. Savor decides.</p></div>`, 'me'],
  play: k => { const v = VID[k]; if (!v || !isIn(v.min)) return V.videos(); const cams = isIn(2) && (k === 'again' || k === 'live');
    return [`<button type="button" class="vid" data-act="play" aria-label="Play or pause"><img id="still" src="${A}${cams ? CAMS[S.cam][0] : v.img}.jpg" alt="Sample picture of the show"><span class="pb">${I('play')}</span><span class="prog"><i></i></span></button><div class="pg nt"><a class="back" href="#/videos">Member videos</a><h1 tabindex="-1">${v.t}</h1><p class="mut mt">${v.s}. A sample picture stands in for the video.</p>
${cams ? `<h2 class="mt2">Choose your camera</h2><div class="cams">${CAMS.map(([i, n], x) => `<button type="button" data-act="cam" data-v="${x}" aria-pressed="${S.cam === x}"><img src="${A}${i}.jpg" alt=""><b>${n}</b></button>`).join('')}</div>` : k === 'hello' ? `<a class="btn mt2" href="#/event/neon">Get tickets</a>` : `<a class="note" href="#/levels"><b>Want to choose your camera?</b> It opens with Executive Producer.</a>`}</div>`, 'me', 1]; },
  levels: () => [`<div class="pg">${head('Membership', ['me', 'Me'])}<p class="mut mt">Your four levels, with a sample of what each one opens.</p>${LV.map(([n, p, d], i) => `<button type="button" class="lev" data-act="set" data-k="pick" data-n="1" data-v="${i}" aria-pressed="${S.pick === i}"><span class="row sp"><b>${n}</b><b>$${p.toLocaleString('en-US')}</b></span><span class="mut">${d}</span></button>`).join('')}<button type="button" class="btn k mt2" data-act="join" ${S.level === S.pick ? 'disabled style="opacity:.5"' : ''}>${S.level === S.pick ? 'This is your level' : (S.level === null ? 'Join' : 'Switch') + ' with Face ID · $' + LV[S.pick][1].toLocaleString('en-US')}</button><p class="mut small mt">Yearly prices from fliff.org.</p></div>`, 'me'],
  me: () => [`<div class="pg"><h1 tabindex="-1">Me</h1>${S.level === null ? `<a class="mcard" href="#/levels" style="display:block"><img class="lg" src="${A}savor-logo-light.png" alt=""><p>Become a member<b>See the four levels</b></p></a>` : `<div class="mcard"><img class="lg" src="${A}savor-logo-light.png" alt="Savor Cinema"><p>${LV[S.level][0]} member<b>Ana Torres</b></p><img class="qr" src="${A}qr.svg" alt="Sample member code"></div>`}
<div class="rows">${link('levels', 'me', 'Membership', S.level === null ? 'Join or compare levels' : 'Change your level')}${link('videos', 'play', 'Member videos', 'Before, after and all year')}${link('fest', 'cal', 'My FLIFF41 plan', 'February 19 to 27')}${S.on.bar ? link('bar', 'pop', 'Order from your seat', 'Popcorn, snacks and drinks') : ''}</div>
<h2 class="mt2">For your team</h2><div class="rows">${link('door', 'scan', 'Door scan', 'Seating map, live')}${link('manager', 'ok', 'Event manager', 'Switch each part on or off')}</div><p class="mut small mt2">A concept from Elettro OS. Sample tickets and people. Nothing is charged or sent.</p><nav aria-label="Elettro links" dir="ltr" style="display:flex;flex-wrap:wrap;gap:4px 24px;font-size:14.5px;gap:0 18px"><a href="https://elettro.com/" style="color:inherit;padding:10px 0;font-weight:700;text-underline-offset:4px">elettro.com</a><a href="https://os.elettro.com/" style="color:inherit;padding:10px 0;font-weight:700;text-underline-offset:4px">os.elettro.com</a><a href="https://elettro.com/multicam/" style="color:inherit;padding:10px 0;font-weight:700;text-underline-offset:4px">elettro.com/multicam</a></nav></div>`, 'me'],
  manager: () => [`<div class="pg">${head('Event manager', ['me', 'Me'], '<span class="chip g">Staff view</span>')}<p class="mut mt">Switch something off and it leaves the guest’s app right away. Try the coffee, then open checkout.</p>${PHASES.map(([t, l]) => `<h2 class="mt2">${t}</h2><div class="rows">${l.map(([k, i, n]) => `<div class="sw">${I(i)}<span id="l-${k}">${n}</span><button type="button" class="tg" role="switch" aria-checked="${!!S.on[k]}" aria-labelledby="l-${k}" data-act="sw" data-k="${k}"></button></div>`).join('')}</div>`).join('')}<a class="btn mt2" href="#/pay/poster">See it at checkout</a></div>`, 'me'],
  fest: () => [`<div class="pg">${head('FLIFF41', ['me', 'Me'], '<span class="chip g">Feb 19 to 27</span>')}<div class="chips" role="group" aria-label="Show">${['All films', 'My picks'].map(f => `<button type="button" class="chip" data-act="set" data-k="ff" data-v="${f}" aria-pressed="${S.ff === f}">${f}</button>`).join('')}</div>${FEST.map(([t, d], i) => S.ff === 'My picks' && !S.hearts[i] ? '' : `<div class="card"><div><h3>${t}</h3><p class="mut">${d}</p></div><button type="button" class="heart" data-act="heart" data-v="${i}" aria-pressed="${!!S.hearts[i]}" aria-label="Add ${t} to my picks">${I('heart')}</button></div>`).join('')}${S.hearts.some(Boolean) ? '' : '<p class="note">Tap a heart to start your plan.</p>'}<p class="mut mt">${S.hearts.filter(Boolean).length} on your plan. A reminder comes before each one.</p></div>`, 'schedule', 1],
  bar: () => S.barOk ? [`<div class="pg"><h1 tabindex="-1">On its way</h1><p class="mut mt">Pick it up at the courtyard bar in about 6 minutes. No line.</p><p class="mt2"><button type="button" class="btn" data-act="barAgain">Order something else</button></p></div>`, 'home']
    : [`<div class="hero"><img src="${A}courtyard-lounge.jpg" alt="The Savor Cinema courtyard" style="aspect-ratio:1/.6"></div><div class="pg nt"><a class="back" href="#/home">Home</a><h1 tabindex="-1">Skip the line</h1><p class="mut mt">Order from your seat or the courtyard.</p>${['Popcorn and candy', 'Hot dogs and snacks', 'Beer, wine and cocktails'].map((n, i) => `<div class="card"><div><h3>${n}</h3></div>${step(S.bar[i], 'bar' + i, 0, 9)}</div>`).join('')}<button type="button" class="btn mt2" data-act="barGo" ${S.bar.some(Boolean) ? '' : 'disabled style="opacity:.5"'}>Place order</button></div>`, 'home'],
  scan: () => [`<div class="full"><img src="${A}entrance.jpg" alt="Savor Cinema entrance through the phone camera" style="height:100%;object-position:62% 50%">${S.scanned ? '<div class="sign"><b style="font:800 27px/1 LS">COMING UP AT SAVOR</b><p>Poster Unveiling Party, January 14</p></div>' : ''}<div class="topb"><a class="chip" href="#/home" style="min-height:44px">Close</a></div><div><h1 tabindex="-1">${S.scanned ? 'You’re outside Savor Cinema' : 'Point at the building'}</h1><p class="mt">${S.scanned ? 'The next event, right on the front door.' : 'Posters and print ads work too.'}</p>${S.scanned ? '<a class="btn mt2" href="#/event/poster">Buy tickets</a>' : '<button type="button" class="btn mt2" data-act="scanIt">Scan</button>'}</div></div>`, 'home', 1],
  ask: () => [`<div class="pg">${head('Ask the director', ['home', 'Home'])}<p class="mut mt">Your question goes to the host during the Q&A.</p><form id="ask"><label for="q" class="small" style="display:block;margin-top:18px;font-weight:600">Your question</label><textarea id="q" style="margin-top:6px"></textarea><button class="btn mt">Send question</button></form></div>`, 'home']
};
const TABS = [['home', 'Home', 'home'], ['schedule', 'Schedule', 'cal'], ['tickets', 'Tickets', 'tic'], ['photos', 'Photos', 'cam'], ['me', 'Me', 'me']];

/* ---- Router ---- */
const app = $('#app'), main = $('#main');
let prev = '';
function draw() {
  let [r, a] = location.hash.slice(2).split('/');
  if (!Object.hasOwn(V, r) || (r === 'event' || r === 'pay') && !Object.hasOwn(EV, a) || r === 'make' && !['coffee', 'tee', 'book'].includes(a)) { r = 'home'; a = undefined; }
  const moved = prev !== r + '/' + a, top = main.scrollTop, f = document.activeElement, act = f && main.contains(f) && f.dataset.act, same = act && [f.dataset.k, f.dataset.v];
  if (moved && r === 'scan') S.scanned = 0;
  if (moved && r === 'event') S.sent = 0;
  const [html, tab, dark] = V[r](a);
  main.innerHTML = html; app.classList.toggle('dk', !!dark);
  $('#tabs').innerHTML = TABS.map(([h, n, i]) => `<a href="#/${h}" ${tab === h ? 'aria-current="page"' : ''}>${I(i)}${n}</a>`).join('');
  document.querySelectorAll('.tries a').forEach(x => x.hash === `#/${r}${a ? '/' + a : ''}` ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'));
  if (moved) { main.scrollTop = 0; if (prev) $('h1', main)?.focus({ preventScroll: true }); } else {
    main.scrollTop = top;
    if (act) ([...main.querySelectorAll(`[data-act="${act}"]`)].find(x => x.dataset.k === same[0] && x.dataset.v === same[1]) || $('h1', main))?.focus({ preventScroll: true });
  }
  prev = r + '/' + a;
}
const go = h => { if (location.hash === '#/' + h) draw(); else location.hash = '#/' + h; };
let tt, ta = 0; const toast = t => { ta = Date.now(); const n = $('#toast'); n.textContent = t; n.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => n.classList.remove('on'), 2200); };
let busy = 0; const face = then => { if (busy) return; busy = 1; $('#face').hidden = false; setTimeout(() => { $('#face').hidden = true; busy = 0; then(); }, 950); };

const ACT = {
  step: d => { const v = +d.v; if (d.k === 'qty') S.qty = Math.min(8, Math.max(1, S.qty + v)); else { const i = +d.k.slice(3); S.bar[i] = Math.min(9, Math.max(0, S.bar[i] + v)); } },
  day: d => { S.day = S.day === +d.v ? 0 : +d.v; }, filter: d => { S.filter = d.v; },
  set: d => { S[d.k] = d.n ? +d.v : d.v; },
  remind: () => { S.remind = !S.remind; }, send: () => { S.sent = 1; toast('Ticket 2 goes to your friend after you pay'); },
  cart: d => { S.cart[d.k] = !S.cart[d.k]; },
  buy: d => face(() => { const e = d.v, x = EV[e].pre ? [S.on.coffee && S.cart.coffee && 'photo coffee', S.on.book && S.cart.book && 'the event book'].filter(Boolean) : []; S.tix.unshift({ e, q: S.qty, x }); S.cart = {}; S.qty = 2; S.tk = S.wallet = S.sent = 0; go('ticket/0'); toast('Paid. See you there!'); }),
  tk: d => { S.tk = (S.tk + 1) % +d.v; }, wallet: () => { S.wallet = 1; },
  scan: () => { const [n, q] = GUESTS[S.gi++ % GUESTS.length], k = Math.min(q, 212 - S.house); S.house += k; S.last = k; S.guest = [n, k]; },
  order: d => face(() => { S.made = d.v; S.signed = S.monthly = 0; go('order'); }),
  sign: () => { S.signed = 1; }, monthly: () => { S.monthly = !S.monthly; },
  join: () => face(() => { S.level = S.pick; go('videos'); toast(`Welcome, ${LV[S.level][0]} member`); }),
  sw: d => { S.on[d.k] = S.on[d.k] ? 0 : 1; toast(S.on[d.k] ? 'On. Guests can see it now' : 'Off. Guests won’t see it'); },
  heart: d => { S.hearts[d.v] = !S.hearts[d.v]; }, cam: d => { S.cam = +d.v; },
  barGo: () => { S.barOk = 1; main.scrollTop = 0; }, barAgain: () => { S.barOk = 0; S.bar = [0, 0, 0]; },
  scanIt: () => { S.scanned = 1; },
  reset: () => { S = fresh(); prev = ''; go('home'); toast('Starting fresh'); }
};
const ASYNC = ['buy', 'order', 'join', 'reset'];
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
  if (b.dataset.act === 'play') { b.classList.toggle('pl'); return; }
  ACT[b.dataset.act](b.dataset); if (!ASYNC.includes(b.dataset.act)) draw();
});
document.addEventListener('submit', e => { e.preventDefault(); const q = $('#q'); if (!q.value.trim()) return q.focus(); q.value = ''; toast('Sent to the host'); });
addEventListener('hashchange', () => { if (Date.now() - ta > 400) $('#toast').classList.remove('on'); draw(); }); draw();
})();
