// Sandman Beach Art, powered by Elettro. Everything a visitor picks stays in their own browser until sending is switched on.
{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='sandman-event-1', FRESH=()=>({c:{},d:'',pub:true,until:'',after:'portfolio',brand:'',ok:{},shots:['The logo, up close','The reveal at sunset'],hold:{},t:12.3,app:{},q:{want:[]},ar:{mode:'scratch',offer:'Free sunset drink',url:''},win:{n:10,film:'video',how:'first',who:'guest',items:['tee','coffee','poster'],pics:'both'}});
let S=FRESH(); try{S={...S,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}
const pad=n=>String(n).padStart(2,'0'), iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`, day=s=>new Date(s+'T12:00'), plus=(s,n)=>{const d=day(s);d.setDate(d.getDate()+n);return iso(d)};
const long=s=>day(s).toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'}), short=s=>day(s).toLocaleDateString('en-US',{month:'long',day:'numeric'});
const $$$=n=>'$'+n.toLocaleString('en-US',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2});
const TODAY=iso(new Date()), EV=()=>S.d||'2027-05-22', brand=()=>S.brand.trim()||'Solmara Resorts';
let tt; const toast=t=>{const e=$('.toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2600)};

/* prices */
const coll=()=>['campaign','brand','social'].find(k=>S.c[k]);
const inc=id=>{const k=coll();return k&&INC[k].includes(id)?k:''};
const winList=()=>GIFTS.filter(g=>S.win.items.includes(g[0])), winPrice=()=>Math.max(...winList().map(g=>g[2]));
const unit=(i,o)=>i.dyn?winPrice():i.o?i.o[o||0][1]:i.p;
const lines=()=>MENU.flatMap(g=>g.items).filter(i=>S.c[i.id]).map(i=>{const c=S.c[i.id],q=i.q?c.q:1,free=inc(i.id);return{i,q,free,pre:PROD.includes(i.g),t:free?0:unit(i,c.o)*q}});
const sums=()=>{const l=lines(),full=l.reduce((a,x)=>a+x.t,0),off=Math.round(l.filter(x=>x.pre).reduce((a,x)=>a+x.t,0)*15)/100;return{l,full,off,total:full-off}};
const hol=d=>HOL.find(h=>d>=h[0]&&d<=h[1]);
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}draw()};
const winSync=()=>{if(S.c.snap)S.c.snap.q=S.win.n;G.used=Math.min(G.used,S.win.n);if(G.step<2||G.step>3)G.step=0;save()};
const set=(id,q,o)=>{if(id==='snap'&&q>0){if(!S.c.snap&&q===1)q=S.win.n;S.win.n=Math.min(q,500);q=S.win.n}const i=IT[id],g=MENU.find(g=>g.id===i.g);if(q<=0)delete S.c[id];else{if(g.one)g.items.forEach(x=>delete S.c[x.id]);S.c[id]={q:Math.min(q,9999),o:o??S.c[id]?.o??pick[id]??0}}save()};
const pick={};

/* drawings that carry a real photo */
let uid=0;
const ART={
 tee:(im='octo')=>{const u='u'+uid++;return`<svg viewBox="0 0 300 300" role="img" aria-label="T-shirt with a photo of the sculpture"><path d="M104 30c14 22 78 22 92 0l72 34-24 66-32-14v158H88V116l-32 14L32 64Z" fill="#fff" stroke="#b9c4c6" stroke-width="3"/><clipPath id="${u}"><rect x="103" y="92" width="94" height="104" rx="4"/></clipPath><image href="img/${im}.jpg" x="70" y="92" width="190" height="104" preserveAspectRatio="xMidYMid slice" clip-path="url(#${u})"/><text x="150" y="216" text-anchor="middle" font-family="Anton" font-size="15" fill="#22282a">BUILT IN A DAY</text></svg>`},
 bag:(im='surf')=>{const u='u'+uid++;return`<svg viewBox="0 0 240 300" role="img" aria-label="Coffee bag with your own label"><path d="M46 34h148l12 238c0 8-6 14-14 14H48c-8 0-14-6-14-14Z" fill="#1e1a17"/><path d="M46 34h148l-4-18H50Z" fill="#3b332d"/><rect x="58" y="78" width="124" height="172" rx="4" fill="#fbf6ea"/><clipPath id="${u}"><rect x="58" y="78" width="124" height="94" rx="4"/></clipPath><image href="img/${im}.jpg" x="58" y="78" width="124" height="94" preserveAspectRatio="xMidYMid slice" clip-path="url(#${u})"/><text x="120" y="200" text-anchor="middle" font-family="Anton" font-size="18" fill="#22282a">SCULPTOR’S ROAST</text><text x="120" y="220" text-anchor="middle" font-family="Barlow" font-weight="600" font-size="12" fill="#5b6668">Your brand · 12 oz</text></svg>`},
 poster:(im='k-night')=>{const u='u'+uid++;return`<svg viewBox="0 0 230 300" role="img" aria-label="Framed poster"><rect x="12" y="8" width="206" height="280" fill="#22282a"/><rect x="20" y="16" width="190" height="264" fill="#fff"/><clipPath id="${u}"><rect x="30" y="26" width="170" height="196"/></clipPath><image href="img/${im}.jpg" x="-40" y="26" width="310" height="196" preserveAspectRatio="xMidYMid slice" clip-path="url(#${u})"/><text x="115" y="257" text-anchor="middle" font-family="Anton" font-size="24" fill="#22282a">BUILT IN A DAY</text></svg>`},
 flag:()=>`<svg viewBox="0 0 240 300" role="img" aria-label="Tall wind flag"><rect y="262" width="240" height="38" fill="#e2cfa6"/><path d="M96 272V40Q98 14 126 14q44 2 46 46-2 90-14 176l-62 6Z" fill="#0b7f8c"/><path d="M96 280V40Q98 14 128 14" fill="none" stroke="#33383a" stroke-width="6" stroke-linecap="round"/><text transform="translate(146 222) rotate(-90)" font-family="Anton" font-size="34" fill="#fff">YOUR BRAND</text></svg>`,
 crew:()=>`<svg viewBox="0 0 300 300" role="img" aria-label="Crew shirt with your logo"><path d="M104 30c14 22 78 22 92 0l72 34-24 66-32-14v158H88V116l-32 14L32 64Z" fill="#123c45"/><text x="150" y="132" text-anchor="middle" font-family="Anton" font-size="30" fill="#fff">YOUR</text><text x="150" y="166" text-anchor="middle" font-family="Anton" font-size="30" fill="#2fd0d8">BRAND</text><text x="150" y="196" text-anchor="middle" font-family="Barlow" font-weight="600" font-size="10.5" fill="#fff">with Sandman Beach Art</text></svg>`};
const book=(im,t='Built in a Day',s=brand())=>`<div class="bk"><img src="img/${im}.jpg" alt="Photo book cover"><div class="t"><b>${esc(t)}</b>${esc(s)}</div></div>`;
const pic=(n,alt='')=>n.includes('|')?`<div class="sp">${n.split('|').map(x=>`<img src="img/${x}.jpg" alt="${esc(alt)}" loading="lazy">`).join('')}</div>`:`<img src="img/${n}.jpg" alt="${esc(alt)}" loading="lazy">`;
const thumb=i=>i.art?`<div class="art">${ART[i.art]()}</div>`:i.bk?`<div class="art"><div style="width:62%">${book(['','surf','f1','octo'][i.bk])}</div></div>`:pic(i.img,i.n);

/* one thing you can add */
const more=i=>i.link?` <a href="${i.link}">Set it up</a>`:'';
const price=i=>{const k=inc(i.id),c=S.c[i.id];if(k)return`<span class="pr">Included <small>in ${IT[k].n}</small></span>`;return`<span class="pr">${$$$(unit(i,c?.o??pick[i.id]??0))} <small>${i.real?(i.q?'each':''):'est.'}${i.q&&!i.real?' per '+i.u:''}</small></span>`};
const sizes=i=>i.o?`<select data-o="${i.id}" aria-label="Size of ${esc(i.n)}">${i.o.map((o,n)=>`<option value="${n}" ${n==(S.c[i.id]?.o??pick[i.id]??0)?'selected':''}>${o[0]}</option>`).join('')}</select>`:'';
const btn=i=>{if(inc(i.id))return'';const c=S.c[i.id];if(i.q&&c)return`<span class="q"><button data-q="${i.id}" data-n="-1" aria-label="One less">−</button><input type="number" min="0" data-qi="${i.id}" value="${c.q}" aria-label="How many"><button data-q="${i.id}" data-n="1" aria-label="One more">+</button></span>`;return`<button class="b s ${c?'on':'o'}" data-add="${i.id}" aria-pressed="${!!c}">${c?'✓ Added':'Add'}</button>`};
const card=i=>`<div class="it"><div class="p">${thumb(i)}${i.s?`<span class="cap">${i.s}</span>`:''}</div><h3>${i.n}</h3><p>${i.t}${more(i)}</p><div class="f">${sizes(i)}${price(i)}${btn(i)}</div></div>`;
const li=i=>`<div class="li"><div class="p">${thumb(i)}</div><div><b>${i.n}</b><small>${i.t}${more(i)}${i.s?' '+i.s+'.':''}</small>${sizes(i)}</div><div class="f">${price(i)}${btn(i)}</div></div>`;

/* the running list */
const minBar=t=>{if(!S.d)return'';const h=hol(S.d);if(!h)return'';const left=h[3]-t;return`<div class="nt" style="background:#ece4fa"><b>${h[2]}: events from ${$$$(h[3])}</b><div class="bar" style="background:#cdbdec"><i style="width:${Math.min(100,t/h[3]*100)}%;background:#6a45b8"></i></div>${left>0?`${$$$(left)} to go. Everything on your list counts.`:'✓ Your event qualifies for this date.'}</div>`};
const sumHTML=()=>{const s=sums();return`<h3>Your event</h3><p class="sm">${S.d?long(S.d):'No date yet.'} <a href="dates.html" style="color:#7fe5ea">${S.d?'Change':'Pick a date'}</a></p>${s.l.length?s.l.map(x=>`<div class="ln"><span>${x.i.q?x.q+' × ':''}${x.i.n}${x.i.o?`<br><span class="sm">${x.i.o[S.c[x.i.id].o||0][0]}</span>`:''}<br><button data-del="${x.i.id}">Remove</button></span><span>${x.free?'Included':$$$(x.t)}</span></div>`).join(''):'<p>Nothing here yet. Start with a sculpture or a painting.</p>'}${s.off?`<div class="ln"><span>15% off products, ordered before the day</span><span>−${$$$(s.off)}</span></div>`:''}<div class="big"><small>Estimate</small><span>${$$$(s.total)}</span></div>${minBar(s.total)}<p class="sm">This is an estimate. Your exact quote comes after we talk.</p>`};
const plain=()=>{const s=sums(),q=S.q,line=(l,v)=>v&&`${l}: ${v}`;return['Hi Sandman, I would like a quote for my event.',
 line('Event',[q.kind,S.brand].filter(Boolean).join(', ')),line('Where',[q.where,q.place].filter(Boolean).join(', ')),line('When',S.d?long(S.d):q.when),line('Guests',q.guests),line('Matters most',q.want.join(', ')),line('Budget',q.budget),line('Idea',q.more),
 s.l.length&&'\nMy picks from the website:',...s.l.map(x=>`- ${x.i.q?x.q+' x ':''}${x.i.n}${x.i.o?' ('+x.i.o[S.c[x.i.id].o||0][0]+')':''}: ${x.free?'included':$$$(x.t)}`),s.l.length&&s.off&&'- 15% off products before the day: -'+$$$(s.off),s.l.length&&'Website estimate: '+$$$(s.total),
 s.l.length&&(S.pub?'Public brand event, co-presented with Sandman Beach Art':`Private until ${short(S.until||plus(EV(),30))}, then ${S.after==='full'?'the full event':'portfolio'}`),
 (q.name||q.contact||q.reach)&&`\n${[q.reach&&'Please '+q.reach.toLowerCase().replace(' me',' me back'),q.name,q.contact].filter(Boolean).join('\n')}`].filter(Boolean).join('\n')};

/* calendar */
let ym=(S.d||'2027-05').slice(0,7), sel=S.d||'';
const stat=d=>{const m=DAYS[d.slice(0,7)]?.[+d.slice(8)],h=hol(d);if(d<=TODAY)return['past',''];if(S.hold[d])return['h','Your hold'];if(m==='b')return['bkd','Booked'];if(m==='x')return['x','Closed'];if(m==='h')return['h','On hold'];if(h)return['mi',`<span class="lng">${h[2].replace(' weekend','').replace('’s Eve','')}<br></span>${$$$(h[3])}+`,m];if(m)return['n',`${m} <span class="lng">brands </span>looking`,m];return['','Open']};
const calendar=()=>{const[y,m]=ym.split('-').map(Number),f=new Date(y,m-1,1).getDay(),n=new Date(y,m,0).getDate();let o='Sun Mon Tue Wed Thu Fri Sat'.split(' ').map(x=>`<span class="dw">${x}</span>`).join('')+'<span></span>'.repeat(f);for(let k=1;k<=n;k++){const d=`${ym}-${pad(k)}`,[c,t]=stat(d);o+=`<button class="d ${c} ${d===sel?'sel':''}" data-day="${d}" ${/bkd|x|past/.test(c)?'disabled':''} aria-label="${short(d)}, ${t.replace(/<[^>]+>/g,' ')||'past'}"><b>${k}</b><span>${t}</span></button>`}return o};
const busy=m=>{const k='2027-'+pad(m+1),n=Object.values(DAYS[k]||{}).filter(v=>v==='b'||v==='h').length+HOL.filter(h=>h[0].startsWith(k)).length;return n>4?'Going fast':n>2?'Busy':'Open dates'};
const daySide=()=>{if(!sel)return`<h3>Pick a day</h3><p>Tap a day to see how it is going and to hold it for free.</p><p class="sm">There is one Sandman, and he works one event per day.</p>`;const[c,t,n]=stat(sel),h=hol(sel),left=Math.round((day(sel)-day(TODAY))/864e5),wk=[0,5,6].includes(day(sel).getDay()),mine=S.hold[sel];return`<h3>${day(sel).toLocaleDateString('en-US',{weekday:'long'})}, ${short(sel)}</h3><p class="sm">${left} days from today</p>${n?`<div class="nt" style="background:#d9f3f5"><b>${n} brands are looking at this date</b>In the last 14 days</div>`:''}${wk||h?`<div class="nt" style="background:#fdeac4"><b>${h?h[2]+' books':'Weekends book'} early</b>Most are gone about 3 months before.</div>`:''}${h?`<div class="nt" style="background:#ece4fa"><b>Events from ${$$$(h[3])}</b>Art, filming, music and products all count.</div>`:''}${c==='h'&&!mine?`<div class="nt" style="background:#fdeac4"><b>Someone has a first hold</b>If they let it go, you are next.</div>`:''}${mine?`<div class="nt" style="background:#d7f0e2"><b>${mine==='line'?'You are next in line':'Held for you until '+short(plus(TODAY,10))}</b>${mine==='line'?'We tell you if the date opens.':'Free. If another client is ready to sign, you get 48 hours to decide.'}</div>`:''}<button class="b ${S.d===sel?'on':''}" data-use="${sel}">${S.d===sel?'✓ Your event date':'Use this date'}</button><button class="b o" data-hold="${sel}">${mine?'Let it go':c==='h'?'Get in line':'Hold it free for 10 days'}</button>`};

/* public or private */
const pubBox=()=>{const u=S.until||plus(EV(),30);return`<div class="pb"><div class="pbh"><div><h3>Public brand event</h3><p style="margin:4px 0 0">${S.pub?`<b>On.</b> ${esc(brand())} and Sandman Beach Art present it together, live on Sandman’s MultiCam profile.`:`<b>Off.</b> Nobody outside your team sees anything until ${short(u)}.`}</p></div><input type="checkbox" class="sw" id="pub" ${S.pub?'checked':''} aria-label="Public brand event"></div>
${S.pub?'':`<div class="row" style="margin-top:16px"><label for="until"><b>Private until</b></label><input type="date" id="until" value="${u}" min="${plus(EV(),1)}">${[['1 week after',7],['30 days after',30],['90 days after',90]].map(([t,n])=>`<button class="b s o" data-until="${n}">${t}</button>`).join('')}</div><div class="opt" role="radiogroup" aria-label="After that date">${[['portfolio','Then portfolio only','Sandman may show the finished piece in his portfolio.'],['full','Then the full event','The whole event page opens on his profile, with both names.']].map(([v,t,x])=>`<label><input type="radio" name="after" value="${v}" ${S.after===v?'checked':''}> <b style="display:inline">${t}</b><small>${x}</small></label>`).join('')}</div>`}
<div class="tl">${(S.pub?[['On the day','Live on Sandman’s profile. You approve each piece first.','pubb'],['After the event','The page stays up with both names on it.','pubb'],['Sandman’s portfolio','The finished piece is part of his work.','port']]:[['On the day','Only your team sees it, on your dashboard.',''],['Until '+short(u),'Still private. Nothing on any profile.',''],['From '+short(u),S.after==='full'?'The full event opens on his profile.':'The finished piece joins his portfolio.',S.after==='full'?'pubb':'port']]).map(([a,b,c])=>`<div class="${c}"><b>${a}</b>${b}</div>`).join('')}</div>${$('[data-v=prof]')?'':'<p class="sm" style="margin-bottom:0"><a href="profile.html">See how Sandman’s profile changes</a></p>'}</div>`};

/* the day, landing live */
const clock=t=>{const h=Math.floor(t),m=Math.floor((t-h)*60);return`${(h+11)%12+1}:${pad(m)} ${h<12?'AM':'PM'}`};
const liveHTML=()=>{const got=DAY.filter(x=>x[0]<=S.t+.001).reverse(),nx=DAY.find(x=>x[0]>S.t);return`<div class="m">${nx?`<div class="wait"><div><b>Next: ${nx[2]}</b>around ${clock(nx[0])}</div></div>`:''}${got.map((x,k)=>`<div><div class="p">${pic(x[1],x[2])}${k<2?'<span class="new">NEW</span>':''}</div><b>${x[2]}</b><span class="sm">${x[3]} · ${clock(x[0])}</span><div class="row"><button class="b s ${S.app[x[2]]?'on':'l'}" data-app="${esc(x[2])}">${S.app[x[2]]?'✓ Approved':'Approve'}</button></div></div>`).join('')}</div>`};
const phoneHTML=()=>{const got=DAY.filter(x=>x[0]<=S.t+.001).slice(-4).reverse();return`<div style="text-align:center;color:#fff"><b>${short(EV())}</b><div style="font:400 58px/1.1 Anton">${clock(S.t).replace(/ .M/,'')}</div></div>${got.map(x=>`<div class="al"><img src="img/${x[1]}.jpg" alt=""><span><b>${x[2]}</b><br>New ${x[3].replace(/^\d+ s |^\d+ /,'')}. See it now.</span></div>`).join('')||'<p style="text-align:center;color:#aac3c7">He has not started yet.</p>'}`};

/* Sandman's profile */
let phase='day';
const profHTML=()=>{const u=S.until||plus(EV(),30),live=phase==='day',late=phase==='late',full=S.pub||(late&&S.after==='full'),port=S.pub||late;
const top=full?`<div class="two" style="margin-bottom:26px"><div class="p"><img src="img/k-night.jpg" alt="The finished sculpture at the reveal"><span class="cap">${live?'<b>LIVE</b> now on the sand':'<b>EVENT</b> '+short(EV())}</span></div><div><h2>${esc(brand())} and Sandman Beach Art</h2><p>${live?'Built live today. New photos and videos arrive all day.':'The whole event, from bare sand to the last song.'}</p><p class="sm">Presented together. Every piece here was approved by ${esc(brand())}.</p></div></div>`:`<div class="nt" style="background:var(--foam);padding:20px 24px"><b>${port?'The full event stays private.':'Your event is not shown here.'}</b>${port?`Only the finished piece is in the portfolio below, from ${short(u)}.`:`Visitors see nothing about it until ${short(u)}. This note is only for you.`}</div>`;
const P=[['f1','Miami race weekend'],['pepsi','Pepsi-Cola'],['lexus','Lexus'],['panthers','Visit Lauderdale'],['avatar','Avatar: The Way of Water'],['vv','vineyard vines'],['bcs','BCS National Championship']];return top+`<h3 style="margin:22px 0 12px">Portfolio</h3><div class="m">${port?`<div><div class="p"><img src="img/k-night.jpg" alt=""><span class="new">NEW</span></div><b>${esc(brand())}</b><span class="sm">The finished piece</span></div>`:''}${P.map(x=>`<div><div class="p">${pic(x[0],x[1])}</div><b>${x[1]}</b><span class="sm">Sandman Beach Art</span></div>`).join('')}</div>`};

/* Snap and Win */
const HOW={first:['The first ones win','Film early and you win. The counter shows how many are left.'],fifth:['Every 5th one wins','Guest 5, 10, 15 and so on. Keeps going all day.'],pick:['The Sandman picks','He chooses the best ones himself, live, with a shout-out.'],liked:['Most liked at the reveal','Guests vote with hearts. The top ones win at sunset.']};
const FILM={video:'video',photo:'photo',both:'photo or video'};
let G={step:0,used:3,who:0,item:'',pic:'',tab:'mine',log:[]};
const mk=(k,im)=>k==='book'?`<div style="width:78%">${book(im,'Built in a Day','Made by '+GUESTS[G.who])}</div>`:ART[k==='coffee'?'bag':k](im);
const rad=(name,v,t,x='')=>`<label><input type="radio" name="${name}" value="${v}" ${S.win[name.slice(2)]===v?'checked':''}> <b style="display:inline">${t}</b>${x?`<small>${x}</small>`:''}</label>`;
const winSetup=()=>{const w=S.win,off=winPrice()*w.n*.85;return`<h3>What should guests do?</h3><div class="opt">${rad('w-film','video','Take a video')}${rad('w-film','photo','Take a photo')}${rad('w-film','both','Either one')}</div>
<h3>Who wins?</h3><div class="opt">${Object.entries(HOW).map(([k,v])=>rad('w-how',k,...v)).join('')}</div>
<h3>How many gifts?</h3><div class="row" style="margin:12px 0 20px"><span class="q"><button data-wn="-5" aria-label="5 fewer">−</button><input type="number" id="wn" min="1" max="500" value="${w.n}" aria-label="How many gifts"><button data-wn="5" aria-label="5 more">+</button></span><span class="sm">One per person, always.</span></div>
<h3>What can they win?</h3><div class="opt">${GIFTS.map(g=>`<label><input type="checkbox" data-wi="${g[0]}" ${w.items.includes(g[0])?'checked':''}> <b style="display:inline">${g[1]}</b><small>${$$$(g[2])} with shipping</small></label>`).join('')}</div>${w.items.length>1?`<div class="opt">${rad('w-who','guest','Winner chooses','Any item you ticked.')}${rad('w-who','you','You choose',`Everyone gets the same: ${winList()[0][1].toLowerCase()}.`)}</div>`:''}
<h3>Which photos can go on it?</h3><div class="opt">${rad('w-pics','mine','Only their own')}${rad('w-pics','event','Public event photos','Best rated first.')}${rad('w-pics','both','Both')}</div>
<div class="side" style="position:static"><div class="big" style="margin:0"><small>You pre-pay at most</small><span>${$$$(Math.round(off*100)/100)}</span></div><p class="sm">${w.n} gifts at ${$$$(winPrice())}, the highest price you ticked, with 15% off before the day. If winners pick cheaper gifts or some are not claimed, the rest comes back to you as credit.</p><button class="b ${S.c.snap?'on':''}" data-winadd>${S.c.snap?'✓ In your event':'Add to my event'}</button></div>`};
const left=()=>Math.max(0,S.win.n-G.used);
const pay=k=>$$$(GIFTS.find(g=>g[0]===k)[2]);
const winPhone=()=>{const w=S.win,n=GUESTS[G.who],one=w.who==='you'||w.items.length===1,L=winList(),b=(a,t,c='')=>`<button class="b ${c}" data-gs="${a}">${t}</button>`;
 if(G.step===0)return`<img class="full" src="img/k-half.jpg" alt=""><div class="gt"><span class="chip">${left()?(w.how==='first'?left()+' free gifts left':w.how==='fifth'?'Every 5th '+FILM[w.film]+' wins':w.how==='pick'?'The Sandman picks the winners':'Most hearts win at the reveal'):'All gifts are gone'}</span></div><div class="gb"><h3>${left()?'Snap it and win':'You can still make yours'}</h3><p>${left()?`Take a ${FILM[w.film]} of the sculpture and you could get a free ${one?L[0][1].toLowerCase():'gift of your choice'}.`:'Put your photo on a shirt, a poster or a coffee bag.'}</p>${left()?b('film',w.film==='photo'?'Take a photo':'Start filming'):b('buy','Make one from '+$$$(35))}</div>`;
 if(G.step===1)return`<img class="full pan" src="img/k-half.jpg" alt=""><div class="gt"><span class="chip" style="background:var(--go)">● ${w.film==='photo'?'Hold still':'Filming'}</span></div><div class="gb" style="text-align:center">${b('stop',w.film==='photo'?'Snap':'Done')}</div>`;
 if(G.step===2)return`<div class="gc"><div class="conf" aria-hidden="true">${Array.from({length:22},(_,i)=>`<i style="left:${(i*37)%100}%;animation-delay:${(i%7)*.12}s;background:${['#2fd0d8','#ffb43a','#d3411f','#fff'][i%4]}"></i>`).join('')}</div><h3 style="font-size:46px">${n}, you won!</h3><p>${w.how==='first'?`You are number ${G.used} of ${w.n}.`:w.how==='fifth'?`Your ${FILM[w.film]} was number ${G.used*5}.`:w.how==='pick'?'The Sandman picked yours.':'Yours got the most hearts.'} ${one?`Your ${L[0][1].toLowerCase()} is free.`:'Pick your free gift.'}</p>${one?b('item:'+L[0][0],'Choose the picture'):L.map(g=>`<button class="pk" data-gs="item:${g[0]}"><span class="art">${mk(g[0],'k-half')}</span><b>${g[1]}</b><span>Free</span></button>`).join('')}</div>`;
 if(G.step===3){const mine=['k-half','k-guests'],tab=w.pics==='both'?G.tab:w.pics,l=tab==='mine'?mine.map(x=>[x]):SHOTS;return`<div class="gc"><div class="art big2">${mk(G.item,G.pic)}</div>${w.pics==='both'?`<div class="seg">${[['mine','My shots'],['event','Best of the event']].map(([k,t])=>`<button class="${tab===k?'on':''}" data-gs="tab:${k}" aria-pressed="${tab===k}">${t}</button>`).join('')}</div>`:''}<div class="gp">${l.map(x=>`<button data-gs="pic:${x[0]}" class="${G.pic===x[0]?'on':''}" aria-label="Use this photo${x[1]?`, ${x[1]} hearts, by ${x[2]}`:''}"><img src="img/${x[0]}.jpg" alt="">${x[1]?`<span>♥ ${x[1]}</span>`:''}</button>`).join('')}</div>${b('claim',G.free?'Get it free':'Order it, '+pay(G.item))}</div>`}
 return`<div class="gc" style="text-align:center"><div class="art big2">${mk(G.item,G.pic)}</div><h3>${G.free?'It’s yours, '+n:'Nice one, '+n}</h3><p>${G.free?'We print it and ship it free.':'Your order is ready to pay.'} Want one more for a friend?</p>${b('more','Make another, '+pay(G.item),'o')}${b('next','Next guest')}</div>`};
const winScreen=()=>`<img src="img/k-half.jpg" alt=""><div class="ls"><div><span class="chip">LIVE SCREEN</span><h3>${left()?(S.win.how==='first'?`${left()} of ${S.win.n} gifts left`:HOW[S.win.how][0]):'All gifts are gone'}</h3><p>${left()?`Take a ${FILM[S.win.film]}. Code <b>730 254</b>`:'You can still make your own. Code <b>730 254</b>'}</p></div><ul>${G.log.slice(0,3).map(x=>`<li>${x}</li>`).join('')||'<li>Who will be next?</li>'}</ul></div>`;
const go=a=>{const[k,v]=a.split(':'),w=S.win;
 if(k==='film')G.step=1; if(k==='stop'){G.used++;G.free=true;G.step=2;G.pic='k-half';G.log.unshift(`${GUESTS[G.who]} just won`)}
 if(k==='item'){G.item=v;G.step=3;G.pic=w.pics==='event'?SHOTS[0][0]:'k-half';G.tab='mine'} if(k==='tab')G.tab=v; if(k==='pic')G.pic=v;
 if(k==='claim'){G.step=4;const t=GIFTS.find(g=>g[0]===G.item)[1].split(',')[0].toLowerCase();G.log.unshift(G.free?`${GUESTS[G.who]} picked a ${t==='coffee'?'coffee bag':t}`:`${GUESTS[G.who]} made a ${t==='coffee'?'coffee bag':t}`)}
 if(k==='more'){G.free=false;G.step=3} if(k==='buy'){G.free=false;G.item=winList()[0][0];G.pic='k-half';G.step=3}
 if(k==='next'){G.who=(G.who+1)%GUESTS.length;G.step=0} draw()};

/* Augmented reality */
let A={t:'am',on:false,lens:'octohat',logo:true,step:0,left:600,jo:0}, cdown=0;
const AT={am:['k-before','9 AM','Bare sand'],noon:['k-half','1 PM','Halfway'],pm:['k-tide','5 PM','Finished']};
const arSee=()=>{const pm=A.t==='pm';return`<div class="seg">${Object.entries(AT).map(([k,v])=>`<button class="${A.t===k?'on':''}" data-at="${k}" aria-pressed="${A.t===k}">${v[1]}<span class="hs">, ${v[2].toLowerCase()}</span></button>`).join('')}</div>
<div class="vf ${A.on?'on':''}"><img src="img/${pm?'k-night':AT[A.t][0]}.jpg" alt="${AT[A.t][2]}">${A.on?(pm?`<div class="alive"><i class="eye"></i>${[['12%','62%','Meet the artist'],['63%','20%','Watch it grow'],['60%','76%',esc(offer())]].map(x=>`<span class="hot" style="left:${x[0]};top:${x[1]}">${x[2]}</span>`).join('')}<b class="brandup">${esc(brand())}</b>${Array.from({length:16},(_,i)=>`<i class="bub" style="left:${(i*41)%96}%;width:${8+i%5*5}px;animation-delay:${(i%8)*.45}s"></i>`).join('')}</div>`:`<div class="ghost"><img src="img/k-tide.jpg" alt="The finished sculpture, shown on the sand"></div><i class="beam"></i>`):'<i class="cr"></i>'}
<span class="chip">${A.on?(pm?'It’s alive':'This is how it will look at 5 PM'):'Point your phone here'}</span><button class="b" data-arscan>${A.on?'Put the phone down':'Scan it'}</button></div>`};
const MODE={scratch:['Scratch for an offer','Everyone who scans gets a scratch card with your offer.'],hour:['A winner every hour','One guest an hour gets 10 minutes to make a product, free. You pre-pay it.'],shop:['Straight to your products','Guests see your products and buy in your own shop.']};
const site=()=>(S.ar.url.trim().replace(/^https?:\/\//i,'')||'solmararesorts.com/welcome'), offer=()=>S.ar.offer.trim()||'Free sunset drink';
const arMode=()=>`<div class="opt" style="grid-template-columns:1fr">${Object.entries(MODE).map(([k,v])=>`<label><input type="radio" name="ar-mode" value="${k}" ${S.ar.mode===k?'checked':''}> <b style="display:inline">${v[0]}</b><small>${v[1]}</small></label>`).join('')}</div>`;
const mmss=n=>`${Math.floor(n/60)}:${pad(n%60)}`;
const arPhone=()=>{const m=S.ar.mode,b=(a,t,c='')=>`<button class="b ${c}" data-as="${a}">${t}</button>`,go=t=>`<button class="b" data-as="site">${t}</button><p class="to">${esc(site())}</p>`;
 if(A.step===0)return`<img class="full" src="img/k-half.jpg" alt=""><div class="sign"><b>${esc(brand())}</b><img src="img/qr-offer.svg" alt="QR code for this page"><span>${m==='hour'?'One winner every hour':m==='shop'?'Scan to see more':'Scan and scratch'}</span></div><div class="gb">${b('scan','Scan the code')}</div>`;
 if(m==='scratch')return`<div class="gc cen"><p>${esc(brand())} has something for you</p><h3>${A.step===2?'You got it':'Scratch the card'}</h3><div class="scard"><div><b>${esc(offer())}</b><small>Show this at the bar today</small></div>${A.step===2?'':'<canvas id="scratch" width="560" height="360" aria-label="Scratch card"></canvas>'}</div>${A.step===2?go('Sign up and claim it'):b('open','Open it without scratching','o')}</div>`;
 if(m==='hour')return A.step===1?`<div class="gc cen"><h3 style="font-size:44px">You’re the 2&nbsp;PM winner!</h3><div class="big3">${ART.tee('k-night')}</div><p>Make your own shirt in the next 10 minutes, and it’s free.</p>${b('make','Start, 10 minutes')}</div>`:`<div class="gc cen"><p>Your free shirt</p><div class="clk" id="clk">${mmss(A.left)}</div><div class="big3">${ART.tee(A.pic||'k-night')}</div><div class="gp">${['k-night','k-guests','octo','k-drone'].map(p=>`<button data-as="pic:${p}" class="${(A.pic||'k-night')===p?'on':''}" aria-label="Use this photo"><img src="img/${p}.jpg" alt=""></button>`).join('')}</div>${go('Order it free')}</div>`;
 return`<div class="gc"><h3>From ${esc(brand())}</h3>${[['k-can','Sea Blue, 12 pack','$24'],['ar-boss','Beach shades','$39'],['surf','Weekend by the sea','from $420']].map(p=>`<button class="pk" data-as="site"><span class="art"><img src="img/${p[0]}.jpg" alt=""></span><b>${p[1]}</b><span>${p[2]}</span></button>`).join('')}<p class="to">Every button opens your own shop, ${esc(site())}</p></div>`};
const arTry=()=>{const l=LENS.find(x=>x[0]===A.lens);return`<div class="try"><div class="shot ${A.logo?'fr':''}"><img src="img/ar-${A.lens}.jpg" alt="A guest on the beach with the ${l[1]} overlay">${A.logo?`<b>${esc(brand())}</b><span>Built in a day</span>`:''}</div><div>${['Made for sand art','Any event','Holidays'].map(g=>`<h3>${g}</h3><div class="chips">${LENS.filter(x=>x[2]===g).map(x=>`<button class="chipb ${x[0]===A.lens?'on':''}" data-lens="${x[0]}" aria-pressed="${x[0]===A.lens}">${x[1]}</button>`).join('')}</div>`).join('')}<label class="fr1"><input type="checkbox" id="arlogo" ${A.logo?'checked':''}> Your name in the frame</label></div></div>`};
const JO=[['Look into the camera','You are the Sandman, with his logo over your head.'],['Open your mouth','SAND SAND SAND bounces out on both sides.'],['Tilt your head','The logo tips, and sand pours out of it.']];
const arJosh=()=>`<div class="jo">${JO.map((x,i)=>`<button class="${A.jo===i?'on':''}" data-jo="${i}" aria-pressed="${A.jo===i}"><b>${x[0]}</b>${x[1]}</button>`).join('')}</div>`;
const arGo=a=>{const[k,v]=a.split(':');if(k==='scan')A.step=1;if(k==='open')A.step=2;if(k==='pic')A.pic=v;if(k==='site')toast('Opens '+site());
 if(k==='make'){A.step=2;A.left=600;clearInterval(cdown);cdown=setInterval(()=>{A.left=Math.max(0,A.left-1);const e=$('#clk');if(e)e.textContent=mmss(A.left);if(!e||!A.left)clearInterval(cdown)},1000)}draw()};
const foil=()=>{const c=$('#scratch');if(!c||c._on)return;c._on=1;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,560,360);g.addColorStop(0,'#f1dcae');g.addColorStop(1,'#c99b5c');x.fillStyle=g;x.fillRect(0,0,560,360);for(let i=0;i<2600;i++){x.fillStyle=i%2?'rgba(120,80,35,.3)':'rgba(255,246,220,.6)';x.fillRect(Math.random()*560,Math.random()*360,2.4,2.4)}
 x.fillStyle='#6b4a22';x.font='64px Anton';x.textAlign='center';x.fillText('SCRATCH',280,200);x.globalCompositeOperation='destination-out';x.lineCap='round';x.lineWidth=74;let n=0,p=0;const at=e=>{const b=c.getBoundingClientRect();return[(e.clientX-b.left)*560/b.width,(e.clientY-b.top)*360/b.height]};
 c.onpointerdown=e=>{p=at(e);c.setPointerCapture(e.pointerId)};c.onpointerup=()=>p=0;c.onpointermove=e=>{if(!p)return;const q=at(e);x.beginPath();x.moveTo(...p);x.lineTo(...q);x.stroke();p=q;if(++n%8===0){const d=x.getImageData(0,0,560,360).data;let o=0;for(let i=3;i<d.length;i+=160)o+=d[i]<90;if(o>d.length/160*.5){A.step=2;draw()}}}};

/* every page draws only the parts it has */
const covers=['surf','octo','k-night','f1','lexus']; let cv=0;
const sendBox=()=>{const t=encodeURIComponent(plain()),mail=`mailto:SandmanBeachArt@gmail.com?subject=${encodeURIComponent('Quote for '+(S.brand.trim()||'my event'))}&body=${t}`;const p=$('#plain');if(p)p.textContent=plain();return`<div class="row"><a class="b" href="${mail}">Email it</a><a class="b o" href="sms:+19547368353?&body=${t}">Text it</a><button class="b o" data-copy>Copy it</button></div>`};
const V={
 qsend:()=>sendBox(), qdate:()=>S.d?`<b>${long(S.d)}</b> <a href="dates.html">Change the day</a>`:'Know the day? <a href="dates.html">See if it is open</a>',
 arsee:()=>arSee(), armode:()=>arMode(), arphone:()=>arPhone(), artry:()=>arTry(), arjosh:()=>arJosh(), wset:()=>winSetup(), wphone:()=>winPhone(), wscreen:()=>winScreen(),
 sum:()=>sumHTML(), side:()=>daySide(), cal:()=>calendar(), pub:()=>pubBox(), live:()=>liveHTML(), phone:()=>phoneHTML(), prof:()=>profHTML(), now:()=>clock(S.t),
 month:()=>`${MON[+ym.slice(5)-1]} ${ym.slice(0,4)}`,
 year:()=>MON.map((m,n)=>`<button class="${ym==='2027-'+pad(n+1)?'on':''}" data-ym="2027-${pad(n+1)}">${m.slice(0,3)}<small>${busy(n)}</small></button>`).join(''),
 menu:()=>MENU.map(g=>{const n=g.items.filter(i=>S.c[i.id]).length;return`<details class="gr" id="g-${g.id}" ${open.has(g.id)?'open':''}><summary><h3>${g.n}</h3><span class="${n?'has':''}">${n?n+' added':g.items.length+' to pick from'}</span></summary><p class="sm" style="margin-top:0">${g.t}</p>${g.items.map(li).join('')}</details>`}).join(''),
 sets:()=>SETS.map((s,k)=>{let t=0;const has=s.i.map(x=>x[0]),c=has.find(x=>INC[x]);s.i.forEach(([id,o,q])=>{const i=IT[id];if(c&&INC[c].includes(id))return;t+=unit(i,o)*(i.q?q||1:1)*(PROD.includes(i.g)?.85:1)});return`<div class="it"><div class="p" style="height:230px">${pic(s.img,s.n)}</div><h3>${s.n}</h3><p>${s.t}<br>${s.i.map(([id,o,q])=>(q>1?q+' × ':'')+IT[id].n).join(', ')}.</p><div class="f"><span class="pr">${$$$(Math.round(t))} <small>est.</small></span><button class="b s o" data-set="${k}">Start with this</button></div></div>`}).join(''),
 simple:()=>{const a=IT.sphotos,b=IT.svideos;return[a,b].map(li).join('')+`<div class="big"><small>Photos and videos</small><span>${$$$(['sphotos','svideos'].reduce((t,id)=>t+(S.c[id]?S.c[id].q*IT[id].p:0),0))}</span></div>`},
 rows:()=>`<table><thead><tr><td></td>${['social','brand','campaign'].map(k=>`<th>${IT[k].n}</th>`).join('')}</tr></thead><tbody>${ROWS.map(r=>`<tr><th>${r[0]}</th>${r.slice(1).map(x=>`<td>${x||'<span class="sm">Can be added</span>'}</td>`).join('')}</tr>`).join('')}<tr><th>Estimate</th>${['social','brand','campaign'].map(k=>`<td><b style="font-size:20px">${$$$(IT[k].p)}</b><br><button class="b s ${S.c[k]?'on':'o'}" data-add="${k}" style="margin-top:8px">${S.c[k]?'✓ Added':'Add'}</button></td>`).join('')}</tr></tbody></table>`,
 cover:()=>book(covers[cv]),
 left:()=>{const n=Math.round((day(EV())-day(TODAY))/864e5);return n>0?`${n} days to go`:n===0?'Today':'Done'}, evdate:()=>long(EV()), gearby:()=>short(plus(EV(),-14))+' to '+short(plus(EV(),-8)), daybefore:()=>short(plus(EV(),-1)), brandname:()=>esc(brand()),
 shots:()=>S.shots.map((s,k)=>`<div class="ck"><span>${esc(s)}</span><button class="b s o" data-shotx="${k}">Remove</button></div>`).join(''),
 oks:()=>[['sketch','The sketch','Octopus with your logo in front'],['song1','Sunrise reggae','Your brand in the chorus'],['song2','Shovel and strings','Acoustic, no words'],['flagart','Flag and shirt design','Your logo on both sides']].map(([k,t,x])=>`<div class="ck"><span><b>${t}</b><br><span class="sm">${x}</span></span><button class="b s ${S.ok[k]?'on':'o'}" data-ok="${k}">${S.ok[k]?'✓ Approved':'Approve'}</button></div>`).join(''),
 coll:()=>{const l=DAY.filter(x=>S.app[x[2]]);return(l.length?l:DAY.slice(2,10)).map(x=>`<div><div class="p">${pic(x[1],x[2])}</div><b>${x[2]}</b><span class="sm">${x[3]}</span></div>`).join('')}
};
const open=new Set(['sculpture','painting','simple']);
const put=(e,h)=>{if(e._h!==h){e._h=h;e.innerHTML=h}};
function draw(){
 const f=document.activeElement,k=f&&['data-add','data-q','data-qi','data-o','data-day','data-app','data-ok','data-gs','data-at','data-as','data-lens','data-jo','data-wn','data-wi','id'].map(a=>f.getAttribute?.(a)&&`[${a}="${CSS.escape(f.getAttribute(a))}"]${f.dataset.n?`[data-n="${f.dataset.n}"]`:''}`).find(Boolean);
 $$('[data-v]').forEach(e=>put(e,V[e.dataset.v]()));
 $$('[data-g]').forEach(e=>put(e,MENU.find(g=>g.id===e.dataset.g).items.map(card).join('')));
 $$('[data-i]').forEach(e=>put(e,e.dataset.i.split(' ').map(x=>card(IT[x])).join('')));
 $$('[data-art]').forEach(e=>e._h||put(e,ART[e.dataset.art](e.dataset.im)));
 foil();
 const s=sums();$$('.tot').forEach(e=>e.textContent=s.l.length?`Your event ${$$$(Math.round(s.total))}`:'Build your event');
 if(f&&!document.contains(f))(k?$(k):f.name?$(`[name="${f.name}"][value="${f.value}"]`):null)?.focus({preventScroll:true});
}
document.addEventListener('click',e=>{const b=e.target.closest('button,summary');if(!b)return;const D=b.dataset;
 if(b.matches('.mb')){const n=$('nav').classList.toggle('open');b.setAttribute('aria-expanded',n)}
 if(D.gs)go(D.gs);
 if(D.at){A.t=D.at;A.on=false;draw()} if('arscan' in D){A.on=!A.on;draw()} if(D.lens){A.lens=D.lens;draw()} if(D.as)arGo(D.as); if('arreset' in D){A.step=0;draw()}
 if(D.jo){A.jo=+D.jo;$('#josh').src=`img/ar-josh${A.jo+1}.jpg`;draw()}
 if(D.wn){S.win.n=Math.min(500,Math.max(1,(S.win.n===1&&+D.wn>0?0:S.win.n)+ +D.wn));winSync()}
 if('winadd' in D){const on=S.c.snap;set('snap',on?0:S.win.n);toast(on?'Removed from your event':'Snap and Win added')}
 if('winreset' in D){G={step:0,used:0,who:0,item:'',pic:'',tab:'mine',log:[]};draw()}
 if(D.add){const on=S.c[D.add];set(D.add,on?0:1);toast(on?'Removed from your event':`${IT[D.add].n} added`)}
 if(D.del)set(D.del,0);
 if(D.q)set(D.q,S.c[D.q].q+ +D.n);
 if(D.set){S.c={};SETS[D.set].i.forEach(([id,o,q])=>S.c[id]={q:q||1,o:o||0});save();toast(SETS[D.set].n+' is in your event');if(D.go!=='')setTimeout(()=>location.href='menu.html',600)}
 if(D.day){sel=D.day;draw();if(innerWidth<1060)$('.side')?.scrollIntoView({behavior:'smooth',block:'center'})}
 if(D.ym){ym=D.ym;draw()} if(D.step){let[y,m]=ym.split('-').map(Number);m+=+D.step;if(m>=1&&m<=12){ym=`${y}-${pad(m)}`;draw()}}
 if(D.use){S.d=D.use;save();toast(short(D.use)+' is your event date')}
 if(D.hold){const c=stat(D.hold)[0];if(S.hold[D.hold])delete S.hold[D.hold];else S.hold[D.hold]=c==='h'?'line':'first';save()}
 if(D.until){S.until=plus(EV(),+D.until);save()}
 if(D.app){S.app[D.app]=!S.app[D.app];save()} if(D.ok){S.ok[D.ok]=!S.ok[D.ok];save()}
 if(D.phase){phase=D.phase;$$('[data-phase]').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});draw()}
 if('cover' in D){cv=(cv+1)%covers.length;draw()}
 if(D.shotx){S.shots.splice(D.shotx,1);save()}
 if('copy' in D){const t=plain();navigator.clipboard?.writeText(t).then(()=>toast('Copied. Paste it anywhere.'),()=>toast('Select the message below to copy it'))}
 if('clear' in D){S=FRESH();sel='';save();fillQ();if($('#brand'))$('#brand').value='';toast('Your event is empty again')}
 if('play' in D){if(play){clearInterval(play);play=0;b.textContent='Play the day'}else{b.textContent='Pause';if(S.t>=20)S.t=8;play=setInterval(()=>{const o=S.t;S.t=Math.min(20,S.t+.1);const n=DAY.find(x=>x[0]>o&&x[0]<=S.t);const r=$('#time');if(r)r.value=S.t;if(n)toast('Just in: '+n[2]);if(S.t>=20){clearInterval(play);play=0;b.textContent='Play the day'}save()},130)}}
});
let play=0;
document.addEventListener('toggle',e=>{const id=e.target.id||'';if(id.startsWith('g-'))e.target.open?open.add(id.slice(2)):open.delete(id.slice(2))},true);
document.addEventListener('change',e=>{const t=e.target,D=t.dataset;if(D.o){pick[D.o]=+t.value;if(S.c[D.o])S.c[D.o].o=+t.value;save()} if(D.qi)set(D.qi,Math.floor(+t.value)||0);
 if(D.wi){const l=GIFTS.map(g=>g[0]).filter(k=>k===D.wi?t.checked:S.win.items.includes(k));if(l.length){S.win.items=l;G.step=0;winSync()}else{t.checked=true;toast('Keep at least one gift')}}
 if(t.id==='wn'){S.win.n=Math.min(500,Math.max(1,Math.floor(+t.value)||1));winSync()} if(t.name?.startsWith('w-')){S.win[t.name.slice(2)]=t.value;G.step=0;winSync()}
 if(t.name==='ar-mode'){S.ar.mode=t.value;A.step=0;save()} if(t.id==='arlogo'){A.logo=t.checked;draw()}
 if(t.name?.startsWith('q-')){const k=t.name.slice(2);S.q[k]=k==='want'?$$('[name=q-want]:checked').map(x=>x.value):t.value;save()}
 if(t.id==='pub'){S.pub=t.checked;save();toast(t.checked?'Public, together with Sandman':'Private')} if(t.id==='until'&&t.value){S.until=t.value;save()} if(t.name==='after'){S.after=t.value;save()} });
document.addEventListener('input',e=>{const t=e.target;if(t.id==='time'){S.t=+t.value;save()} if(t.dataset.ar){S.ar[t.dataset.ar]=t.value;save()} if(t.dataset.q){S.q[t.dataset.q]=t.value;save()} if(t.id==='brand'){S.brand=t.value.slice(0,60);save()}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;if(f.id==='shot'){const v=f.elements[0].value.trim();if(v){S.shots.push(v.slice(0,120));f.reset();save();toast('Sandman sees your wish')}} if(f.id==='join'){const c=f.elements[0].value.replace(/\D/g,'');if(c.length===6)location.href=MC.site+'/j/?c='+c;else toast('The code has 6 digits')}});
document.addEventListener('click',e=>{const d=$('nav details[open]');if(d&&!d.contains(e.target))d.open=false});
$$('[data-mc]').forEach(a=>{a.href=MC.site+a.dataset.mc;a.target='_blank';a.rel='noopener'});
const fillQ=()=>{$$('[data-q]').forEach(x=>x.value=S.q[x.dataset.q]||'');$$('[name^=q-]').forEach(x=>{const v=S.q[x.name.slice(2)];x.checked=Array.isArray(v)?v.includes(x.value):v===x.value})};fillQ();
$$('[data-ar]').forEach(x=>x.value=S.ar[x.dataset.ar]);
const bi=$('#brand');if(bi)bi.value=S.brand;const ti=$('#time');if(ti)ti.value=S.t;
if(location.hash.startsWith('#g-')){open.clear();open.add(location.hash.slice(3))}
draw();
if(location.hash.startsWith('#g-'))$(location.hash)?.scrollIntoView();
const rp=$('#realprofile');if(rp&&MC.handle){const s=document.createElement('script');s.src=MC.site+'/embed.js';s.dataset.handle=MC.handle;rp.hidden=false;rp.append(s)}
}
