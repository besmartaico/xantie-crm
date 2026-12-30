/* Shared engine for the Learning course pages.
   A course page defines window.COURSE (see fabric-architect-prep.html for a worked example) and
   loads this file after it. The engine builds the game, flashcards, scenario drills and glossary
   from that data; the page itself holds only the header and the deep-dive articles. */
(function(){
'use strict';
const K=window.COURSE;if(!K){console.error('COURSE is not defined');return}
const $=i=>document.getElementById(i);
const T=K.topics,Q=K.Q,C=K.C,S=K.S,G=K.G||{},GM=K.game;
const LADDER=GM.ladder,STG=GM.stages,TOP=LADDER.length-1;
const fill=(s,v)=>String(s).replace(/\{(\w+)\}/g,(m,k)=>k in v?v[k]:m);
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');

/* ---------- page scaffold ---------- */
document.title=K.title;
$('courseTitle').textContent=K.title;$('courseTagline').textContent=K.tagline||'';
$('tabs').innerHTML=`<a href="#play">${esc(GM.name)}</a><a href="#cards">Flashcards</a><a href="#learn">Deep dives</a><a href="#scenarios">Scenario drills</a>`;
$('v-play').innerHTML=`<h2 id="play-h" class="sg">${esc(GM.name)}</h2><p class="intro">${GM.intro} Tap any dotted term for what it stands for.</p>
<div class="chips" id="playChips" role="group" aria-label="Topic"></div>
<div class="game"><div class="panel"><div class="small">${esc(GM.ladderLabel||'Current level')}</div><div class="sku" id="sku"></div><div class="ladder" id="ladder" aria-hidden="true"></div><div class="small" id="ladderTxt"></div><div class="meter" id="meter"></div>
<div class="stats"><div><b id="score">0</b>Correct</div><div><b id="streak">0</b>Streak</div><div><b id="best"></b>${esc(GM.bestLabel||'Best')}</div></div></div>
<div class="panel" id="qpanel" aria-live="polite"></div></div>`;
$('v-cards').innerHTML=`<h2 id="cards-h" class="sg">Flashcards</h2><p class="intro">Say the answer out loud before you reveal it. Cards you mark "Again" come back later in the deck.</p>
<div class="chips" id="cardChips" role="group" aria-label="Topic"></div><div class="small" id="cardCount"></div><div class="prog"><i id="cardBar" style="width:0"></i></div><div id="cardBox" aria-live="polite"></div>`;
const FRAME=K.frame||[['1. Clarify','30 seconds of questions: scale, freshness, users, constraints'],['2. Frame','Restate the goal and what "good" looks like'],['3. Architect','Walk the data left to right: ingest, store, transform, serve'],['4. Decide','Name 2 or 3 key choices and why, versus the alternative'],['5. Secure','Identity, access paths, governance'],['6. Operate','CI/CD, monitoring, capacity and cost'],['7. Roll out','Phases, validation, risks'],['8. Close','Success metrics and what you\'d verify first']];
$('v-scenarios').innerHTML=`<h2 id="sc-h" class="sg">Scenario drills</h2><p style="margin:0;max-width:72ch">${K.scenarioIntro||'Interviews judge how you think, not what you memorized. Use the same structure every time, say your trade-offs out loud, and close with how you\'d measure success.'}</p>
<div class="frame">${FRAME.map(f=>`<div><b>${esc(f[0])}</b>${esc(f[1])}</div>`).join('')}</div><div class="sctabs" id="scTabs" role="group" aria-label="Scenario"></div><div id="scBox"></div>`;
// Deep dives: table of contents from the articles, plus the generated glossary article.
const learn=$('v-learn');
const gl=document.createElement('article');gl.className='dd';gl.id='dd-gloss';
gl.innerHTML=`<h3>Glossary</h3><p class="lead">Every abbreviation and bit of jargon used in the games and notes, with what it stands for and a real-life comparison. Anywhere on this page, tap a dotted term to see its entry without losing your place.</p><div class="scroll"><table class="stack"><thead><tr><th>Term</th><th>Stands for</th><th>What it means</th></tr></thead><tbody></tbody></table></div>`;
learn.appendChild(gl);
$('toc').innerHTML=[...learn.querySelectorAll('article.dd')].map(a=>`<a href="#${a.id}">${esc(a.dataset.short||a.querySelector('h3').textContent)}</a>`).join('');
// Mobile table labels.
new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true});

/* ---------- glossary ---------- */
const GK=Object.keys(G).sort((a,b)=>b.length-a.length);
const PAT=(K.termPatterns||[]);
const alts=GK.map(k=>k.replace(/[.*+?^${}()|[\]\\\/]/g,'\\$&')).concat(PAT.map(p=>p[0]));
const GRE=alts.length?new RegExp('(^|[^\\w-])('+alts.join('|')+')(s?)(?![\\w-])','g'):null;
function gkey(k){if(G[k])return k;for(const p of PAT){if(new RegExp('^(?:'+p[0]+')$').test(k))return p[1]}return null}
function ac(h){if(!h||!GRE)return h;let skip=0;return String(h).split(/(<[^>]+>)/).map(p=>{if(p[0]==='<'){const t=/^<(\/?)(code|pre|a|button)\b/i.exec(p);if(t)skip+=t[1]?-1:1;return p}if(skip>0)return p;return p.replace(GRE,(m,pre,k,s)=>{const key=gkey(k);return key?`${pre}<span class="ac" role="button" tabindex="0" data-ac="${key}">${k}${s}</span>`:m})}).join('')}
function showTerm(k){const g=G[k];if(!g)return;const d=$('acPop');d.innerHTML=`<div class="qtopic">Glossary</div><div class="term">${esc(k)}</div><div class="exp">${esc(g[0])}</div><p>${ac(g[1])}</p><p class="ana"><b>Think of it like:</b> ${ac(g[2])}</p><div class="row"><button type="button" class="primary" id="acClose">Back to where I was</button></div>`;$('acClose').onclick=()=>d.close();if(!d.open)d.showModal()}
document.addEventListener('click',e=>{const a=e.target.closest('.ac');if(a){e.preventDefault();showTerm(a.dataset.ac);return}const d=$('acPop');if(d.open&&e.target===d)d.close()});
document.addEventListener('keydown',e=>{const a=e.target.closest&&e.target.closest('.ac');if(a&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();showTerm(a.dataset.ac)}},true);
document.querySelectorAll('#v-learn .dd').forEach(a=>{if(a.id!=='dd-gloss')a.innerHTML=ac(a.innerHTML)});
gl.querySelector('tbody').innerHTML=Object.keys(G).sort((a,b)=>a.localeCompare(b)).map(k=>`<tr><td class="name"><b>${esc(k)}</b></td><td>${esc(G[k][0])}</td><td>${ac(G[k][1])}<div class="ana"><b>Think of it like:</b> ${ac(G[k][2])}</div></td></tr>`).join('');

/* ---------- shared helpers ---------- */
let st={view:'play',pt:'all',lvl:0,ov:0,score:0,streak:0,qi:null,ans:null,ack:false,more:false,ct:'all',deck:[],cpos:0,show:false,done:0,sc:S[0]&&S[0].id,rev:false,checks:{}};
const BEST_KEY=K.id+'-best';
let best=0;try{best=+localStorage.getItem(BEST_KEY)||0}catch(e){}
const chips=(el,cur,fn)=>{el.innerHTML=['all',...Object.keys(T)].map(k=>`<button type="button" data-k="${k}" aria-pressed="${k===cur}">${k==='all'?'All topics':esc(T[k])}</button>`).join('');el.onclick=e=>{const b=e.target.closest('button');if(b)fn(b.dataset.k)}};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- the climb game ---------- */
const pool=t=>Q.map((q,i)=>i).filter(i=>t==='all'||Q[i].t===t);
let asked=[];
function nextQ(){const p=pool(st.pt);let left=p.filter(i=>!asked.includes(i));if(!left.length){asked=[];left=p}const i=left[Math.floor(Math.random()*left.length)];asked.push(i);st.qi=i;st.order=shuffle([0,1,2,3]);st.ans=null;st.ack=false;st.more=false;drawPlay()}
const runOver=()=>st.ov>=4||st.lvl>=TOP;
function go(){if(st.ans==null)return;if(runOver()){st.ack=true;drawPlay()}else nextQ()}
function drawPlay(){
chips($('playChips'),st.pt,k=>{st.pt=k;asked=[];nextQ()});
$('sku').textContent=LADDER[st.lvl];$('best').textContent=LADDER[best];$('score').textContent=st.score;$('streak').textContent=st.streak;
$('ladder').innerHTML=LADDER.map((s,i)=>`<i class="${i<=st.lvl?'f':''}"></i>`).join('');
$('ladderTxt').textContent=st.lvl>=TOP?(GM.topText||'Top of the ladder'):fill(GM.climbText||'{n} more right answers to reach the top',{n:TOP-st.lvl});
$('meter').innerHTML=STG.map((s,i)=>`<div class="${i===st.ov?'now'+(i===4?' dead':''):''}"><b>${i}</b><span><b style="width:auto">${esc(s[0])}</b> · ${esc(s[1])}</span></div>`).join('');
const P=$('qpanel');
if(runOver()&&(st.ack||st.ans==null)){
const v={lvl:LADDER[st.lvl],score:st.score,ov:st.ov};
if(st.ov>=4){P.innerHTML=`<div class="banner" style="color:var(--bad)">${esc(GM.lose.title)}</div><p>${fill(GM.lose.text,v)}</p><div class="row"><button type="button" class="primary" id="restart">${esc(GM.lose.button)}</button></div>`}
else{P.innerHTML=`<div class="banner" style="color:var(--ok)">${esc(GM.win.title)}</div><p>${fill(GM.win.text,v)}</p><div class="row"><button type="button" class="primary" id="restart">${esc(GM.win.button)}</button></div>`}
$('restart').onclick=reset;$('restart').focus();return}
if(st.qi==null){nextQ();return}
const q=Q[st.qi],done=st.ans!=null,right=st.ans===0,last=done&&runOver();
const verdict=right?(last?GM.lastRightMsg:GM.rightMsg):(last?GM.lastWrongMsg:GM.wrongMsg);
P.innerHTML=`<div class="qtopic">${esc(T[q.t])}</div><div class="q">${ac(q.q)}</div><div class="opts">${st.order.map(o=>`<button type="button" data-o="${o}" ${done?'aria-disabled="true"':''} class="${done?(o===0?'right':(o===st.ans?'wrong':'')):''}">${ac(q.o[o])}</button>`).join('')}</div>${done?`<div class="expl"><div class="verdict" style="color:${right?'var(--ok)':'var(--bad)'}">${esc(verdict)}</div><p class="fb"><b class="ok">Correct: ${ac(q.o[0])}.</b> ${ac(q.e)}</p>${right?'':`<p class="fb"><b class="bad">You picked: ${ac(q.o[st.ans])}.</b> ${ac(q.w[st.ans-1])}</p>`}<p class="ana"><b>Think of it like:</b> ${ac(q.a)}</p><button type="button" class="ibtn" id="moreBtn" aria-expanded="${!!st.more}" aria-controls="moreBox"><b aria-hidden="true">i</b>${st.more?'Hide the background':'More about this topic'}</button>${st.more?`<div class="more" id="moreBox"><p>${ac(q.m)}</p>${q.dd?`<p><a href="#${q.dd}">Read the full deep dive →</a></p>`:''}</div>`:''}</div><div class="row"><button type="button" class="primary" id="nextq">${last?'Continue':'Next question'}</button><span class="small">Enter also works</span></div>`:''}`;
P.querySelectorAll('[data-o]').forEach(b=>b.onclick=e=>{if(e.target.closest('.ac'))return;answer(+b.dataset.o)});
if(done){$('nextq').onclick=go;$('moreBtn').onclick=()=>{st.more=!st.more;drawPlay();$('moreBtn').focus()};if(!st.more)$('nextq').focus()}
}
function answer(o){if(st.ans!=null)return;st.ans=o;if(o===0){st.score++;st.streak++;st.lvl=Math.min(TOP,st.lvl+1);st.ov=Math.max(0,st.ov-1);if(st.lvl>best){best=st.lvl;try{localStorage.setItem(BEST_KEY,best)}catch(e){}}}else{st.streak=0;st.ov=Math.min(4,st.ov+1)}drawPlay()}
function reset(){st.lvl=0;st.ov=0;st.score=0;st.streak=0;st.qi=null;st.ack=false;st.more=false;asked=[];nextQ()}

/* ---------- flashcards ---------- */
function newDeck(){st.deck=shuffle(C.map((c,i)=>i).filter(i=>st.ct==='all'||C[i][0]===st.ct));st.cpos=0;st.show=false;st.done=0;drawCards()}
function drawCards(){
chips($('cardChips'),st.ct,k=>{st.ct=k;newDeck()});
if(!st.deck.length){newDeck();return}
const tot=st.deck.length,B=$('cardBox');
$('cardCount').textContent=`${Math.min(st.done||0,tot)} of ${tot} cleared`;$('cardBar').style.width=Math.min(100,100*(st.done||0)/tot)+'%';
if(st.cpos>=st.deck.length){B.innerHTML=`<div class="card"><div class="front">Deck cleared</div><div>Every card in this set is marked "Got it".</div><div class="row"><button type="button" class="primary" id="again">Shuffle and start again</button></div></div>`;$('again').onclick=newDeck;return}
const c=C[st.deck[st.cpos]];
B.innerHTML=`<div class="card"><div class="qtopic">${esc(T[c[0]])}</div><div class="front">${ac(c[1])}</div>${st.show?`<div class="back">${ac(c[2])}</div>`:''}<div class="row">${st.show?`<button type="button" class="primary" id="got">Got it</button><button type="button" id="rep">Again</button>`:`<button type="button" class="primary" id="flip">Show answer</button>`}</div></div>`;
if(st.show){$('got').onclick=()=>{st.cpos++;st.done=(st.done||0)+1;st.show=false;drawCards()};$('rep').onclick=()=>{const id=st.deck.splice(st.cpos,1)[0];st.deck.splice(Math.min(st.deck.length,st.cpos+3),0,id);st.show=false;drawCards()};$('got').focus()}
else{$('flip').onclick=()=>{st.show=true;drawCards()}}
}

/* ---------- scenario drills ---------- */
let tmr=null,left=180;
const fmt=x=>`${Math.floor(x/60)}:${String(x%60).padStart(2,'0')}`;
function stopT(){clearInterval(tmr);tmr=null}
function drawSc(){
$('scTabs').innerHTML=S.map(s=>`<button type="button" data-s="${s.id}" aria-pressed="${s.id===st.sc}">${esc(s.n)}</button>`).join('');
$('scTabs').onclick=e=>{const b=e.target.closest('button');if(b){st.sc=b.dataset.s;st.rev=false;stopT();left=180;drawSc()}};
const s=S.find(x=>x.id===st.sc)||S[0],ch=st.checks[s.id]||[];
const got=ch.filter(Boolean).length;
$('scBox').innerHTML=`<div class="panel"><div class="qtopic">Interviewer asks</div><p class="prompt">"${ac(s.p)}"</p>
<div class="row"><span class="timer" id="tm">${fmt(left)}</span><button type="button" class="primary" id="tgo">${tmr?'Pause':'Start 3-minute answer'}</button><button type="button" id="trs">Reset timer</button></div>
<p class="small" style="margin:8px 0 0">Answer out loud using the eight steps above. Then tick what you actually covered.</p></div>
<h3 class="sg" style="font-size:20px;margin:20px 0 4px">What a strong answer covers <span class="small" id="scScore">(${got} of ${s.k.length})</span></h3>
<div class="check">${s.k.map((k,i)=>`<label><input type="checkbox" data-c="${i}" ${ch[i]?'checked':''}><span>${ac(k)}</span></label>`).join('')}</div>
<div class="row"><button type="button" class="primary" id="rev" aria-expanded="${st.rev}">${st.rev?'Hide model answer':'Show model answer'}</button></div>
${st.rev?`<div class="model">${ac(s.m)}<h4>Follow-ups they'll likely ask</h4><dl class="fu">${s.f.map(f=>`<dt>${ac(f[0])}</dt><dd>${ac(f[1])}</dd>`).join('')}</dl></div>`:''}`;
$('scBox').querySelectorAll('[data-c]').forEach(c=>c.onchange=()=>{const a=st.checks[s.id]||(st.checks[s.id]=[]);a[+c.dataset.c]=c.checked;$('scScore').textContent=`(${a.filter(Boolean).length} of ${s.k.length})`});
$('rev').onclick=()=>{st.rev=!st.rev;drawSc()};
$('tgo').onclick=()=>{if(tmr){stopT()}else{tmr=setInterval(()=>{left=Math.max(0,left-1);const t=$('tm');if(t)t.textContent=fmt(left);if(!left)stopT()},1000)}$('tgo').textContent=tmr?'Pause':'Start 3-minute answer'};
$('trs').onclick=()=>{stopT();left=180;$('tm').textContent=fmt(left);$('tgo').textContent='Start 3-minute answer'};
}

/* ---------- copy buttons, keyboard, routing ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-copy]');if(!b)return;const t=$(b.dataset.copy).textContent;try{navigator.clipboard.writeText(t).then(()=>{b.textContent='Copied';setTimeout(()=>b.textContent='Copy',1500)},()=>{b.textContent='Select and copy'})}catch(err){b.textContent='Select and copy'}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&st.view==='play'&&st.ans!=null&&!$('acPop').open&&!(e.target.closest&&e.target.closest('button,.ac'))){go()}});
const views=['play','cards','learn','scenarios'];
function route(){let h=location.hash.slice(1);let v=views.includes(h)?h:(h.startsWith('dd-')?'learn':null);if(!v)v=st.view||'play';st.view=v;views.forEach(x=>$('v-'+x).classList.toggle('on',x===v));document.querySelectorAll('nav.tabs a').forEach(a=>a.setAttribute('aria-current',a.getAttribute('href')==='#'+v?'page':'false'));if(v==='play')drawPlay();if(v==='cards')drawCards();if(v==='scenarios')drawSc();if(h.startsWith('dd-')){const el=$(h);if(el)el.scrollIntoView()}}
addEventListener('hashchange',route);route();
})();
