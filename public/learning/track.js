/* Certification track engine for the Learning section.
   A track page defines window.TRACK (exam facts, free resources, weighted domains with notes, a question
   bank and a glossary) and loads this file after engine.css and track.css. The engine builds five views:
   Overview (exam facts, readiness, XP, badges, resources), Study path (each domain in sets of ten),
   Review (Leitner spaced repetition), Mock exam (fixed practice forms from exams/<id>-exam.js, or a quick mix sampled by domain weight) and Guide (domain notes
   plus glossary). Progress lives in localStorage under track-<id> and, when the CRM user is known, is
   mirrored through /api/learning/progress so a track resumes on any device. */
(function(){
'use strict';
const K=window.TRACK;if(!K){console.error('TRACK is not defined');return}
const $=i=>document.getElementById(i);
const D=K.domains,Q=K.Q,G=K.G||{},EX=K.exam||{},RES=K.resources||[];
const DI={};D.forEach(d=>DI[d.id]=d);
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const DAY=864e5,SET=10,PASS=.7,BOX_DAYS=[1,2,4,8,16,32];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return (h>>>0).toString(36)};
const KEY=Q.map(q=>q.id||hash(q.q)),KI={};KEY.forEach((k,i)=>KI[k]=i);
const today=()=>new Date().toISOString().slice(0,10);
const pct=x=>Math.round(100*x)+'%';
const dur=ms=>{const m=Math.max(1,Math.round(ms/6e4));if(m<60)return m+' min';const h=Math.round(m/60);if(h<48)return h+' hours';return Math.round(h/24)+' days'};
const fmt=x=>{x=Math.max(0,Math.floor(x/1000));return `${Math.floor(x/60)}:${String(x%60).padStart(2,'0')}`};
const when=t=>new Date(t).toLocaleDateString(undefined,{month:'short',day:'numeric'});

/* ---------- progress, saved locally and mirrored to the CRM ---------- */
const PK='track-'+K.id;
const fresh=()=>({v:1,xp:0,badges:[],study:{d:null,s:0,i:0,ans:[]},sets:{},q:{},exams:[],live:null,last:null,days:{},rv:0,updatedAt:0});
let P=load();
function load(){try{const p=JSON.parse(localStorage.getItem(PK)||'null');if(p&&p.v===1)return Object.assign(fresh(),p)}catch(e){}return fresh()}
let syncT=null,who=null;
function save(){P.updatedAt=Date.now();try{localStorage.setItem(PK,JSON.stringify(P))}catch(e){}if(who){clearTimeout(syncT);syncT=setTimeout(push,4000)}}
const API='/api/learning/progress';
function push(){clearTimeout(syncT);syncT=null;if(!who)return;try{fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'put',track:K.id,email:who,data:P}),keepalive:true}).catch(()=>{})}catch(e){}}
async function pull(){if(!who)return;try{const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'get',track:K.id,email:who})});const j=await r.json();const d=j&&j.data;if(d&&d.v===1&&(d.updatedAt||0)>(P.updatedAt||0)){P=Object.assign(fresh(),d);try{localStorage.setItem(PK,JSON.stringify(P))}catch(e){}toast('Progress restored from your account');route()}else if(P.updatedAt&&(!d||(d.updatedAt||0)<P.updatedAt))push()}catch(e){}}
function setUser(e){if(!e)return;e=String(e).trim().toLowerCase();if(!e||e===who)return;who=e;pull()}
try{setUser(JSON.parse(sessionStorage.getItem('xantie_user')||'{}').email)}catch(e){}
addEventListener('message',e=>{if(e.origin!==location.origin)return;const m=e.data;if(m&&m.type==='xantie-user')setUser(m.email)});
addEventListener('pagehide',()=>{if(syncT)push()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&syncT)push()});
function toast(t){let b=$('toasts');if(!b){b=document.createElement('div');b.id='toasts';document.body.appendChild(b)}const d=document.createElement('div');d.className='toast';d.textContent=t;b.appendChild(d);setTimeout(()=>d.remove(),3200)}

/* ---------- XP, levels, badges, mastery ---------- */
const LV=[[0,'Newcomer'],[100,'Candidate'],[300,'Apprentice'],[600,'Practitioner'],[1000,'Specialist'],[1600,'Expert'],[2500,'Exam ready'],[4000,'Certified mindset']];
function lvl(){let l=0;LV.forEach((x,i)=>{if(P.xp>=x[0])l=i});return l}
const BADGES=[['set','First set','Finish a study set'],['streak','On a roll','Five right in a row'],['domain','Domain mastered','Pass every set in one domain'],['cover','Full coverage','Master every domain'],['rev','Memory keeper','Get 25 review answers right'],['mock','Mock passed','Pass a mock exam'],['mock3','Consistent','Pass three mock exams'],['days','Seven days','Study on seven different days'],['sticky','Sticky','Retention score of 80% or more']];
function award(id){if(P.badges.includes(id))return;P.badges.push(id);const b=BADGES.find(x=>x[0]===id);toast('Badge earned: '+(b?b[1]:id))}
function gain(n){const b=lvl();P.xp+=n;if(lvl()>b)toast('Level up: '+LV[lvl()][1])}
function touchDay(){P.days[today()]=1;if(Object.keys(P.days).length>=7)award('days')}
const qsOf=d=>{const r=[];Q.forEach((q,i)=>{if(q.d===d)r.push(i)});return r};
function ready(d){const ids=qsOf(d);if(!ids.length)return 0;let s=0;ids.forEach(i=>{const x=P.q[KEY[i]];if(x)s+=Math.min(5,x.b)/5});return s/ids.length}
function overall(){let w=0,s=0;D.forEach(d=>{w+=d.weight;s+=d.weight*ready(d.id)});return w?s/w:0}
function retention(){let n=0,s=0;Q.forEach((q,i)=>{const x=P.q[KEY[i]];if(x&&x.s){n++;s+=Math.min(5,x.b)/5}});return n?s/n:0}
function seenCount(){let n=0;Q.forEach((q,i)=>{const x=P.q[KEY[i]];if(x&&x.s)n++});return n}
function dueList(){const now=Date.now(),r=[];Q.forEach((q,i)=>{const x=P.q[KEY[i]];if(x&&x.s&&x.due<=now)r.push(i)});return r}
function nextDue(){let m=null;Q.forEach((q,i)=>{const x=P.q[KEY[i]];if(x&&x.s&&(m==null||x.due<m))m=x.due});return m}
function record(i,right){const k=KEY[i];const x=P.q[k]||(P.q[k]={b:0,due:0,s:0,r:0});x.s++;if(right){x.r++;x.b=Math.min(5,x.b+1)}else x.b=0;x.due=Date.now()+BOX_DAYS[x.b]*DAY;touchDay();if(seenCount()>=20&&retention()>=.8)award('sticky')}
function setsOf(d){const ids=qsOf(d),sets=[];for(let i=0;i<ids.length;i+=SET)sets.push(ids.slice(i,i+SET));if(sets.length>1&&sets[sets.length-1].length<5){const l=sets.pop();sets[sets.length-1]=sets[sets.length-1].concat(l)}return sets}
const setBest=(d,s)=>(P.sets[d]||{})[s];
const need=n=>Math.ceil(n*PASS);
const setPassed=(d,s)=>{const b=setBest(d,s);return b!=null&&b>=need(setsOf(d)[s].length)};
const domainDone=d=>setsOf(d).every((x,s)=>setPassed(d,s));
const nextSet=d=>{const i=setsOf(d).findIndex((x,s)=>!setPassed(d,s));return i<0?0:i};
const weakest=()=>D.slice().sort((a,b)=>ready(a.id)-ready(b.id))[0];

/* ---------- glossary popover ---------- */
// Plain lowercase single words (model, state, target) are listed in the glossary but not auto-linked: dotting them everywhere is noise.
const GK=Object.keys(G).filter(k=>!/^[a-z]+$/.test(k)).sort((a,b)=>b.length-a.length),PAT=K.termPatterns||[];
const alts=GK.map(k=>k.replace(/[.*+?^${}()|[\]\\\/]/g,'\\$&')).concat(PAT.map(p=>p[0]));
const GRE=alts.length?new RegExp('(^|[^\\w-])('+alts.join('|')+')(s?)(?![\\w-])','g'):null;
function gkey(k){if(G[k])return k;for(const p of PAT){if(new RegExp('^(?:'+p[0]+')$').test(k))return p[1]}return null}
function ac(h){if(!h||!GRE)return h==null?'':h;let skip=0;return String(h).split(/(<[^>]+>)/).map(p=>{if(p[0]==='<'){const t=/^<(\/?)(code|pre|a|button)\b/i.exec(p);if(t)skip+=t[1]?-1:1;return p}if(skip>0)return p;return p.replace(GRE,(m,pre,k,s)=>{const key=gkey(k);return key?`${pre}<span class="ac" role="button" tabindex="0" data-ac="${key}">${k}${s}</span>`:m})}).join('')}
function showTerm(k){const g=G[k];if(!g)return;const d=$('acPop');d.innerHTML=`<div class="qtopic">Glossary</div><div class="term" id="acTerm">${esc(k)}</div><div class="exp">${esc(g[0])}</div><p>${ac(g[1])}</p><p class="ana"><b>Think of it like:</b> ${ac(g[2])}</p><div class="row"><button type="button" class="primary" id="acClose">Back to where I was</button></div>`;$('acClose').onclick=()=>d.close();if(!d.open)d.showModal()}
document.addEventListener('click',e=>{const a=e.target.closest('.ac');if(a){e.preventDefault();showTerm(a.dataset.ac);return}const d=$('acPop');if(d.open&&e.target===d)d.close()});
document.addEventListener('keydown',e=>{const a=e.target.closest&&e.target.closest('.ac');if(a&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();showTerm(a.dataset.ac)}},true);

/* ---------- scaffold ---------- */
document.title=K.title;
$('courseTitle').textContent=K.title;$('courseTagline').textContent=K.tagline||'';
$('tabs').innerHTML=`<a href="#home">Overview</a><a href="#study">Study path</a><a href="#review">Review</a><a href="#exam">Mock exam</a><a href="#guide">Guide</a>`;
const guide=$('v-guide');
D.forEach(d=>{const a=document.createElement('article');a.className='dd';a.id='g-'+d.id;a.dataset.short=d.name;a.innerHTML=`<h3>${esc(d.name)} <span class="small">(${d.weight}% of the exam)</span></h3><p class="lead">${ac(d.summary)}</p><h4>What the exam expects you to do</h4><ul>${(d.objectives||[]).map(o=>`<li>${ac(o)}</li>`).join('')}</ul>${ac(d.notes||'')}`;guide.appendChild(a)});
const gl=document.createElement('article');gl.className='dd';gl.id='dd-gloss';gl.dataset.short='Glossary';
gl.innerHTML=`<h3>Glossary</h3><p class="lead">Every abbreviation and bit of jargon used in this track. Anywhere on this page, tap a dotted term to see its entry without losing your place.</p><div class="scroll"><table class="stack"><thead><tr><th>Term</th><th>Stands for</th><th>What it means</th></tr></thead><tbody>${Object.keys(G).sort((a,b)=>a.localeCompare(b)).map(k=>`<tr><td class="name"><b>${esc(k)}</b></td><td>${esc(G[k][0])}</td><td>${ac(G[k][1])}<div class="ana"><b>Think of it like:</b> ${ac(G[k][2])}</div></td></tr>`).join('')}</tbody></table></div>`;
guide.appendChild(gl);
$('toc').innerHTML=[...guide.querySelectorAll('article.dd')].map(a=>`<a href="#${a.id}">${esc(a.dataset.short)}</a>`).join('');
new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true});

/* ---------- shared question block ---------- */
function qBlock(i,ord,ans,more,label){const q=Q[i],done=ans!=null,right=ans===0;
return `<div class="qtopic">${esc(label||DI[q.d].name)}</div><div class="q">${ac(q.q)}</div><div class="opts">${ord.map(o=>`<button type="button" data-o="${o}" ${done?'aria-disabled="true"':''} class="${done?(o===0?'right':(o===ans?'wrong':'')):''}">${ac(q.o[o])}</button>`).join('')}</div>${done?`<div class="expl"><div class="verdict" style="color:${right?'var(--ok)':'var(--bad)'}">${right?'Correct.':'Not quite.'}</div><p class="fb"><b class="ok">Correct: ${ac(q.o[0])}.</b> ${ac(q.e)}</p>${right?'':`<p class="fb"><b class="bad">You picked: ${ac(q.o[ans])}.</b> ${ac(q.w[ans-1])}</p>`}<p class="ana"><b>Think of it like:</b> ${ac(q.a)}</p><button type="button" class="ibtn" id="moreBtn" aria-expanded="${!!more}" aria-controls="moreBox"><b aria-hidden="true">i</b>${more?'Hide the background':'More about this topic'}</button>${more?`<div class="more" id="moreBox"><p>${ac(q.m)}</p><p><a href="#g-${q.d}">Read the ${esc(DI[q.d].name)} guide →</a></p></div>`:''}</div>`:''}`}
function wireOpts(P_,onAns,onMore){P_.querySelectorAll('[data-o]').forEach(b=>b.onclick=e=>{if(e.target.closest('.ac'))return;if(b.getAttribute('aria-disabled')==='true')return;onAns(+b.dataset.o)});const m=$('moreBtn');if(m)m.onclick=()=>{onMore();m.focus()}}

/* ---------- overview ---------- */
function drawHome(){const V=$('v-home'),r=overall(),l=lvl(),nx=LV[l+1],due=dueList().length,started=!!P.study.d||seenCount()>0;
V.innerHTML=`<div class="hero"><div><div class="qtopic">${esc(K.vendor||'')}${K.platform?' · '+esc(K.platform):''}</div><h2 id="home-h" class="sg">${esc(EX.name||K.title)}</h2><p class="intro">${ac(K.intro||'')}</p><div class="row"><button type="button" class="primary" id="cont">${started?'Continue where you left off':'Start the track'}</button>${EX.url?`<a class="btn" href="${esc(EX.url)}" target="_blank" rel="noopener">Official exam page ↗</a>`:''}</div></div>
<div class="panel"><div class="small">Exam readiness</div><div class="big">${pct(r)}</div><div class="bar"><i style="width:${pct(r)}"></i></div><div class="small"><b>${LV[l][1]}</b> · ${P.xp} XP${nx?' · '+(nx[0]-P.xp)+' XP to '+nx[1]:''}</div><div class="small">${Object.keys(P.days).length} study days · ${due} due for review · ${P.exams.filter(e=>e.pass).length} mock passes</div></div></div>
<div class="facts">${[['Questions',EX.questions],['Time',EX.minutes?EX.minutes+' minutes':null],['Passing score',EX.passing],['Cost',EX.cost],['Format',EX.format],['Renewal',EX.renew]].filter(f=>f[1]).map(f=>`<div><span>${f[0]}</span><b>${esc(f[1])}</b></div>`).join('')}</div>
<h3 class="sg">Domains, weighted as on the exam</h3><div class="domtab">${D.map(d=>{const sets=setsOf(d.id),p=sets.filter((x,s)=>setPassed(d.id,s)).length;return `<div><div><b>${esc(d.name)}</b><div class="small">${d.weight}% of the exam · ${qsOf(d.id).length} questions · ${p} of ${sets.length} sets passed</div></div><div><div class="small">${pct(ready(d.id))} ready</div><div class="bar"><i style="width:${pct(ready(d.id))}"></i></div></div><button type="button" data-d="${d.id}">Study</button></div>`}).join('')}</div>
<h3 class="sg">Badges</h3><div class="badges">${BADGES.map(b=>`<div class="${P.badges.includes(b[0])?'on':''}"><b>${b[1]}</b><span>${b[2]}</span></div>`).join('')}</div>
<h3 class="sg">Free study material</h3><p class="small" style="margin:0 0 8px">The official material is free. Use this track to test what stuck, then go back to the source for what did not.</p><ul class="res">${RES.map(x=>`<li><a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.t)}</a>${x.free?'<em>free</em>':''}<span>${ac(x.n||'')}</span></li>`).join('')}</ul>
${EX.note?`<p class="small" style="margin-top:14px">${ac(EX.note)}</p>`:''}`;
$('cont').onclick=()=>{if(!P.study.d){const d=D.find(x=>!domainDone(x.id))||D[0];startSet(d.id,nextSet(d.id),false)}location.hash='#study'};
V.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{startSet(b.dataset.d,nextSet(b.dataset.d),false);location.hash='#study'})}

/* ---------- study path ---------- */
let S={qi:null,ord:null,more:false,streak:0};
function startSet(d,s,draw=true){P.study={d,s,i:0,ans:[]};S={qi:null,ord:null,more:false,streak:0};save();if(draw)drawStudy()}
function finishSet(){const st=P.study,ids=setsOf(st.d)[st.s],score=st.ans.filter(a=>a===0).length;const ps=P.sets[st.d]||(P.sets[st.d]={});ps[st.s]=Math.max(ps[st.s]||0,score);award('set');if(score>=need(ids.length)){gain(25);if(domainDone(st.d)){award('domain');if(D.every(d=>domainDone(d.id)))award('cover')}}}
function drawStudy(){const V=$('v-study'),st=P.study;
if(!st.d){V.innerHTML=`<h2 id="study-h" class="sg">Study path</h2><p class="intro">Work through each domain in sets of ten. Pass a set with seven or more right to earn its star. Every answer feeds the Review queue, so what you miss comes back until it sticks.</p><div class="path">${D.map(d=>{const sets=setsOf(d.id),p=sets.filter((x,s)=>setPassed(d.id,s)).length,r=ready(d.id);return `<div class="dom ${domainDone(d.id)?'done':''}"><div class="dh"><div><div class="qtopic">${d.weight}% of the exam</div><h3 class="sg">${esc(d.name)}</h3></div><button type="button" class="primary" data-d="${d.id}">${p?'Continue':'Start'}</button></div><p class="small" style="margin:6px 0 0">${ac(d.summary)}</p><div class="bar"><i style="width:${pct(r)}"></i></div><div class="pips">${sets.map((x,s)=>`<button type="button" data-d="${d.id}" data-s="${s}" class="${setPassed(d.id,s)?'ok':(setBest(d.id,s)!=null?'tried':'')}" aria-label="Set ${s+1}${setBest(d.id,s)!=null?', best '+setBest(d.id,s)+' of '+x.length:''}">${s+1}</button>`).join('')}<span class="small">${p} of ${sets.length} sets passed · ${pct(r)} ready</span></div></div>`}).join('')}</div>`;
V.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>startSet(b.dataset.d,b.dataset.s!=null?+b.dataset.s:nextSet(b.dataset.d)));return}
const sets=setsOf(st.d),ids=sets[st.s]||[];if(!ids.length){st.d=null;save();drawStudy();return}
const n=ids.length,score=st.ans.filter(a=>a===0).length;
if(st.i>=n){const passed=score>=need(n),missed=ids.filter((q,j)=>st.ans[j]!==0);const nd=D[D.findIndex(d=>d.id===st.d)+1];
V.innerHTML=`<h2 id="study-h" class="sg">Set ${st.s+1} ${passed?'passed':'not passed yet'}</h2><div class="panel"><div class="banner" style="color:${passed?'var(--ok)':'var(--warn)'}">${score} of ${n} right</div><p>${passed?'Star earned. ':'You need '+need(n)+' to pass. '}${missed.length?'The '+missed.length+' you missed are in your Review queue and come back tomorrow.':'Nothing missed. These come back in Review in a couple of days to check they stuck.'}</p>${missed.length?`<ul class="missed">${missed.map(i=>`<li>${ac(Q[i].q)}<br><b class="ok">${ac(Q[i].o[0])}</b></li>`).join('')}</ul>`:''}<div class="row">${st.s+1<sets.length?`<button type="button" class="primary" id="nx">Next set</button>`:nd?`<button type="button" class="primary" id="nxd">Start ${esc(nd.name)}</button>`:''}<button type="button" id="again">Retry this set</button><button type="button" id="path">Back to the path</button></div></div>`;
if($('nx'))$('nx').onclick=()=>startSet(st.d,st.s+1);if($('nxd'))$('nxd').onclick=()=>startSet(nd.id,nextSet(nd.id));$('again').onclick=()=>startSet(st.d,st.s);$('path').onclick=()=>{P.study={d:null,s:0,i:0,ans:[]};save();drawStudy()};return}
const i=ids[st.i],ans=st.ans[st.i];if(S.qi!==i){S.qi=i;S.ord=shuffle([0,1,2,3]);S.more=false}
V.innerHTML=`<div class="crumbs"><button type="button" class="lnk" id="path">← Study path</button><span>${esc(DI[st.d].name)} · Set ${st.s+1} of ${sets.length}</span></div><div class="bar"><i style="width:${pct(st.i/n)}"></i></div><div class="small">Question ${st.i+1} of ${n} · ${score} right so far · ${P.xp} XP</div><div class="panel" id="qpanel" aria-live="polite">${qBlock(i,S.ord,ans,S.more)}${ans!=null?`<div class="row"><button type="button" class="primary" id="nextq">${st.i+1>=n?'Finish set':'Next question'}</button><span class="small">Enter also works</span></div>`:''}</div>`;
$('path').onclick=()=>{P.study={d:null,s:0,i:0,ans:[]};save();drawStudy()};
wireOpts($('qpanel'),o=>{if(st.ans[st.i]!=null)return;st.ans[st.i]=o;const right=o===0;record(i,right);if(right){S.streak++;gain(10+(S.streak>=3?5:0));if(S.streak>=5)award('streak')}else S.streak=0;save();drawStudy()},()=>{S.more=!S.more;drawStudy()});
if(ans!=null){$('nextq').onclick=studyNext;if(!S.more)$('nextq').focus()}}
function studyNext(){const st=P.study;if(st.ans[st.i]==null)return;st.i++;S.more=false;if(st.i>=setsOf(st.d)[st.s].length)finishSet();save();drawStudy()}

/* ---------- review (Leitner) ---------- */
let R={list:null,i:0,ans:null,more:false,ord:null,right:0};
function drawReview(){const V=$('v-review');
if(!R.list){const due=dueList(),boxes=[0,0,0,0,0,0];let seen=0;Q.forEach((q,i)=>{const x=P.q[KEY[i]];if(x&&x.s){seen++;boxes[Math.min(5,x.b)]++}});const nd=nextDue();
V.innerHTML=`<h2 id="review-h" class="sg">Review</h2><p class="intro">Spaced repetition keeps what you learned from fading. A question you get right moves up a shelf and waits longer before it returns; one you miss drops to the first shelf and comes back tomorrow. Clear the queue on every day you study.</p>
<div class="cards3"><div class="panel"><div class="small">Due now</div><div class="big">${due.length}</div>${due.length?`<button type="button" class="primary" id="startRv">Start review</button>`:`<p class="small" style="margin:0">${seen?'Nothing due. The next one returns in '+(nd?dur(nd-Date.now()):'a while')+'.':'Answer some study questions first. They come back here.'}</p>`}</div><div class="panel"><div class="small">Retention score</div><div class="big">${pct(retention())}</div><p class="small" style="margin:0">Average shelf height of the ${seen} questions you have seen.</p></div><div class="panel"><div class="small">Review answers right</div><div class="big">${P.rv||0}</div><p class="small" style="margin:0">Each one is worth 15 XP, more than a study answer.</p></div></div>
<h3 class="sg">Memory shelves</h3><div class="shelves">${boxes.map((n,b)=>`<div><b>${n}</b><span>Shelf ${b}</span><small>${b===0?'relearn tomorrow':'back in '+BOX_DAYS[b]+' days'}</small></div>`).join('')}</div>`;
if(due.length)$('startRv').onclick=()=>{R={list:shuffle(due).slice(0,20),i:0,ans:null,more:false,ord:null,right:0};drawReview()};return}
if(R.i>=R.list.length){const left=dueList().length;V.innerHTML=`<h2 id="review-h" class="sg">Review done</h2><div class="panel"><div class="banner" style="color:var(--ok)">${R.right} of ${R.list.length} right</div><p>${left?left+' more are still due today.':'The queue is clear for today.'} Retention score is now ${pct(retention())}.</p><div class="row">${left?`<button type="button" class="primary" id="more">Keep going</button>`:''}<button type="button" id="back">Back to Review</button></div></div>`;if($('more'))$('more').onclick=()=>{R={list:shuffle(dueList()).slice(0,20),i:0,ans:null,more:false,ord:null,right:0};drawReview()};$('back').onclick=()=>{R.list=null;drawReview()};return}
const i=R.list[R.i];if(!R.ord)R.ord=shuffle([0,1,2,3]);
V.innerHTML=`<div class="crumbs"><button type="button" class="lnk" id="back">← Review</button><span>Question ${R.i+1} of ${R.list.length}</span></div><div class="bar"><i style="width:${pct(R.i/R.list.length)}"></i></div><div class="panel" id="qpanel" aria-live="polite">${qBlock(i,R.ord,R.ans,R.more,'Review · '+DI[Q[i].d].name)}${R.ans!=null?`<div class="row"><button type="button" class="primary" id="nextq">${R.i+1>=R.list.length?'Finish':'Next'}</button><span class="small">Enter also works</span></div>`:''}</div>`;
$('back').onclick=()=>{R.list=null;drawReview()};
wireOpts($('qpanel'),o=>{if(R.ans!=null)return;R.ans=o;const right=o===0;record(i,right);if(right){R.right++;P.rv=(P.rv||0)+1;gain(15);if(P.rv>=25)award('rev')}save();drawReview()},()=>{R.more=!R.more;drawReview()});
if(R.ans!=null&&!R.more)$('nextq').focus();if(R.ans!=null)$('nextq').onclick=reviewNext}
function reviewNext(){if(R.ans==null)return;R.i++;R.ans=null;R.more=false;R.ord=null;drawReview()}

/* ---------- mock exam: fixed practice forms from a hidden bank (exams/<id>-exam.js) plus a quick mix from the study bank ---------- */
const XB=window.TRACK_EXAM||{},XF=(XB.forms||[]).filter(f=>f&&f.id&&Array.isArray(f.Q)&&f.Q.length),XP=XB.practice||[];
const XQ={};XF.forEach(f=>f.Q.forEach((q,i)=>{XQ['x:'+f.id+':'+i]=q}));
const qOf=k=>XQ[k]||(KI[k]!=null?Q[KI[k]]:null);
const kOf=q=>q.k>1?q.k:1;
const isRight=(q,a)=>{const k=kOf(q);if(k===1)return a===0;return Array.isArray(a)&&a.length===k&&a.every(x=>x<k)};
const isAnswered=(q,a)=>kOf(q)===1?a!=null:(Array.isArray(a)&&a.length===kOf(q));
const formOf=id=>XF.find(f=>f.id===id);
const formBest=id=>{let b=null;P.exams.forEach(e=>{if(e.form===id&&(b==null||e.score/e.n>b.score/b.n))b=e});return b};
let E={res:false,tmr:null};
const N=()=>Math.min(EX.mockQuestions||40,Q.length),MIN=()=>EX.mockMinutes||Math.round(N()*1.5),PP=()=>(EX.passPct||70)/100;
const liveMin=L=>L.form?(XB.minutes||EX.minutes||MIN()):MIN();
const liveLabel=L=>L.form?((formOf(L.form)||{}).title||'Practice exam '+L.form):'Quick mock';
function sample(){const n=N(),tot=D.reduce((a,d)=>a+d.weight,0);let pick=[];D.forEach(d=>pick.push(...shuffle(qsOf(d.id)).slice(0,Math.round(n*d.weight/tot))));pick=pick.slice(0,n);if(pick.length<n){const rest=shuffle(Q.map((q,i)=>i).filter(i=>!pick.includes(i)));pick=pick.concat(rest.slice(0,n-pick.length))}return shuffle(pick)}
function startExam(form){const f=form&&formOf(form);const qs=f?f.Q.map((q,i)=>'x:'+f.id+':'+i):sample().map(i=>KEY[i]);P.live={form:f?f.id:null,qs,ord:{},ans:{},flag:{},start:Date.now(),i:0};E.res=false;save();drawExam()}
function stopT(){clearInterval(E.tmr);E.tmr=null}
function finishExam(){stopT();const L=P.live;if(!L)return;const n=L.qs.length,by={};let score=0;L.qs.forEach((k,j)=>{const q=qOf(k);if(!q)return;const d=q.d,right=isRight(q,L.ans[j]);by[d]=by[d]||[0,0];by[d][1]++;if(right){by[d][0]++;score++}if(KI[k]!=null)record(KI[k],right)});const pass=score/n>=PP();gain(score*5+(pass?200:0));P.exams.push({at:Date.now(),n,score,pass,by,form:L.form||null});if(P.exams.length>20)P.exams=P.exams.slice(-20);P.last={form:L.form||null,qs:L.qs,ans:L.ans,ord:L.ord,at:Date.now(),score,n,pass,by};P.live=null;if(pass){award('mock');if(P.exams.filter(e=>e.pass).length>=3)award('mock3')}E.res=true;save();drawExam()}
function correctText(q){const k=kOf(q);return k===1?q.o[0]:q.o.slice(0,k).join(' <b>and</b> ')}
function pickedText(q,a){const k=kOf(q);if(k===1)return `<p class="fb"><b class="bad">You picked: ${ac(q.o[a])}.</b> ${ac(q.w[a-1])}</p>`;const bad=a.filter(x=>x>=k),good=a.filter(x=>x<k);return (good.length?`<p class="fb"><b class="ok">Right: ${good.map(x=>ac(q.o[x])).join(' / ')}.</b></p>`:'')+bad.map(x=>`<p class="fb"><b class="bad">You picked: ${ac(q.o[x])}.</b> ${ac(q.w[x-k])}</p>`).join('')}
function drawExam(){const V=$('v-exam');
if(E.res&&P.last){const L=P.last;stopT();const missed=L.qs.map((k,j)=>[qOf(k),j]).filter(x=>x[0]&&!isRight(x[0],L.ans[x[1]]));
V.innerHTML=`<h2 id="exam-h" class="sg">${L.pass?'Passed':'Not yet'}: ${pct(L.score/L.n)}</h2><div class="panel"><div class="qtopic">${esc(liveLabel(L))}</div><div class="banner" style="color:${L.pass?'var(--ok)':'var(--bad)'}">${L.score} of ${L.n} right</div><p>${L.pass?'That clears the '+Math.round(PP()*100)+'% bar. Keep the Review queue clear so it stays that way, and sit the other form in a few days.':'Passing is '+Math.round(PP()*100)+'%. '+(L.form?'Everything you missed is explained below; the weakest domain is listed first.':'Everything you missed is now due in Review tomorrow; the weakest domain is listed first below.')}</p>
<div class="result">${D.map(d=>{const b=L.by[d.id]||[0,0];return b[1]?`<div><b>${esc(d.name)}</b><div class="bar"><i style="width:${pct(b[0]/b[1])}"></i></div><span>${b[0]} / ${b[1]}</span></div>`:''}).join('')}</div>
<div class="row"><button type="button" class="primary" id="weak">Study ${esc(weakest().name)}</button><button type="button" id="back">Back to Mock exam</button></div></div>
${missed.length?`<h3 class="sg">What you missed (${missed.length})</h3>${missed.map(([q,j])=>{const a=L.ans[j];return `<div class="miss"><div class="qtopic">${esc(DI[q.d]?DI[q.d].name:q.d)}</div><div class="q">${ac(q.q)}</div><p class="fb"><b class="ok">Correct: ${ac(correctText(q))}.</b> ${ac(q.e)}</p>${isAnswered(q,a)?pickedText(q,a):(a!=null&&a.length?pickedText(q,a)+'<p class="fb"><b class="bad">Incomplete answer.</b></p>':'<p class="fb"><b class="bad">Not answered.</b></p>')}${q.a?`<p class="ana"><b>Think of it like:</b> ${ac(q.a)}</p>`:''}${q.m?`<p class="small">${ac(q.m)}</p>`:''}</div>`}).join('')}`:''}`;
$('weak').onclick=()=>{const d=weakest();startSet(d.id,nextSet(d.id),false);location.hash='#study'};$('back').onclick=()=>{E.res=false;drawExam()};return}
const L=P.live;
if(!L){stopT();const fc=XF.length?Math.min(XB.count||XF[0].Q.length,XF[0].Q.length):0,fm=XB.minutes||EX.minutes||MIN();
V.innerHTML=`<h2 id="exam-h" class="sg">Mock exam</h2><p class="intro">No feedback until you submit, a timer like the real thing, and a per-domain breakdown at the end. Passing here is ${Math.round(PP()*100)}% (real exam: ${esc(EX.passing||'see the official page')}). You can leave and come back; the clock keeps running.</p>
${XF.length?`<h3 class="sg">Full-length practice exams</h3><p class="small">${fc} questions in ${fm} minutes, weighted like the real exam${XB.multi===false?'':', with multiple-select items scored all-or-nothing'}. These questions never appear in the study path, so each form is an unseen dress rehearsal. Retake the same form to compare scores.</p><div class="forms">${XF.map(f=>{const b=formBest(f.id),n=P.exams.filter(e=>e.form===f.id).length;return `<div><div class="qtopic">${f.Q.length} questions</div><h4 class="sg">${esc(f.title||'Practice exam '+f.id)}</h4><p class="small">${b?`Best ${pct(b.score/b.n)} (${b.score} of ${b.n}) · ${n} attempt${n>1?'s':''}`:'Not attempted yet'}</p><button type="button" class="primary" data-form="${esc(f.id)}">${n?'Retake':'Start'}</button></div>`}).join('')}</div>`:''}
<h3 class="sg">Quick mock from the study bank</h3><p class="small">${N()} questions drawn in the real exam's domain proportions, ${MIN()} minutes. Uses the questions you study with, so it is a progress check rather than a rehearsal; anything missed goes to Review.</p><div class="row"><button type="button" ${XF.length?'':'class="primary"'} id="startEx">Start a quick mock</button>${P.last?`<button type="button" id="showLast">Review my last exam</button>`:''}</div>
${XP.length?`<h3 class="sg">Official practice tests</h3><p class="small">Take the vendor's own practice test last, a day or two before you book, to confirm the result you get here.</p><ul class="res">${XP.map(r=>`<li><a href="${esc(r.u)}" target="_blank" rel="noopener">${esc(r.t)}</a>${r.free?'<em>free</em>':'<em class="paid">paid</em>'}<span>${ac(r.n||'')}</span></li>`).join('')}</ul>`:''}
<h3 class="sg">Attempts</h3>${P.exams.length?`<table class="att"><thead><tr><th>Date</th><th>Exam</th><th>Score</th><th>Result</th></tr></thead><tbody>${P.exams.slice().reverse().map(e=>`<tr><td>${when(e.at)}</td><td>${esc(e.form?((formOf(e.form)||{}).title||'Practice exam '+e.form):'Quick mock')}</td><td>${e.score} / ${e.n} (${pct(e.score/e.n)})</td><td><b class="${e.pass?'':'no'}">${e.pass?'Pass':'Fail'}</b></td></tr>`).join('')}</tbody></table>`:'<p class="small">No attempts yet. A first mock early on shows where to spend your study time.</p>'}`;
$('startEx').onclick=()=>startExam(null);V.querySelectorAll('[data-form]').forEach(b=>b.onclick=()=>startExam(b.dataset.form));if($('showLast'))$('showLast').onclick=()=>{E.res=true;drawExam()};return}
const n=L.qs.length,i=L.i,q=qOf(L.qs[i]),left=liveMin(L)*6e4-(Date.now()-L.start);
if(!q){L.qs.splice(i,1);if(!L.qs.length){P.live=null;save();drawExam();return}L.i=Math.min(i,L.qs.length-1);save();drawExam();return}
if(left<=0){finishExam();return}
const k=kOf(q);if(!L.ord[i]||L.ord[i].length!==q.o.length)L.ord[i]=shuffle(q.o.map((o,x)=>x));const answered=L.qs.filter((key,j)=>{const qq=qOf(key);return qq&&isAnswered(qq,L.ans[j])}).length;
const sel=x=>k===1?L.ans[i]===x:(Array.isArray(L.ans[i])&&L.ans[i].includes(x));
V.innerHTML=`<div class="crumbs"><span>${esc(liveLabel(L))} · Question ${i+1} of ${n} · ${answered} answered</span><span class="timer" id="examT">${fmt(left)}</span></div><div class="nav" id="examNav">${L.qs.map((key,j)=>{const qq=qOf(key);return `<button type="button" data-j="${j}" class="${j===i?'now':''} ${qq&&isAnswered(qq,L.ans[j])?'a':''} ${L.flag[j]?'f':''}" aria-label="Question ${j+1}${qq&&isAnswered(qq,L.ans[j])?', answered':''}${L.flag[j]?', flagged':''}">${j+1}</button>`}).join('')}</div>
<div class="panel"><div class="qtopic">${esc(DI[q.d]?DI[q.d].name:q.d)}</div><div class="q">${ac(q.q)}</div>${k>1?`<p class="hint">Choose ${k}. ${(L.ans[i]||[]).length} of ${k} selected.</p>`:''}<div class="opts">${L.ord[i].map(o=>`<button type="button" data-o="${o}" aria-pressed="${sel(o)}" class="${sel(o)?'sel':''}">${ac(q.o[o])}</button>`).join('')}</div>
<div class="row"><button type="button" id="prev" ${i===0?'disabled':''}>Previous</button><button type="button" class="primary" id="next" ${i===n-1?'disabled':''}>Next</button><button type="button" id="flag" aria-pressed="${!!L.flag[i]}">${L.flag[i]?'Flagged':'Flag for later'}</button><button type="button" id="submit" class="danger">Submit exam</button></div></div>`;
$('examNav').onclick=e=>{const b=e.target.closest('button');if(b){L.i=+b.dataset.j;save();drawExam()}};
V.querySelectorAll('[data-o]').forEach(b=>b.onclick=e=>{if(e.target.closest('.ac'))return;const o=+b.dataset.o;if(k===1){L.ans[i]=o;save();if(i<n-1){L.i=i+1}drawExam();return}const cur=Array.isArray(L.ans[i])?L.ans[i].slice():[];const at=cur.indexOf(o);if(at>=0)cur.splice(at,1);else{if(cur.length>=k)cur.shift();cur.push(o)}L.ans[i]=cur;save();drawExam()});
$('prev').onclick=()=>{L.i=i-1;save();drawExam()};$('next').onclick=()=>{L.i=i+1;save();drawExam()};
$('flag').onclick=()=>{L.flag[i]=!L.flag[i];save();drawExam()};
$('submit').onclick=()=>{const un=n-answered;if(un&&!confirm(un+' question'+(un>1?'s are':' is')+' unanswered. Submit anyway?'))return;finishExam()};
if(!E.tmr)E.tmr=setInterval(()=>{const t=$('examT');if(!t){stopT();return}const l=liveMin(L)*6e4-(Date.now()-L.start);t.textContent=fmt(l);if(l<=0)finishExam()},1000)}

/* ---------- keyboard and routing ---------- */
document.addEventListener('keydown',e=>{if(e.key!=='Enter'||$('acPop').open||(e.target.closest&&e.target.closest('button,.ac,a,input')))return;if(st.view==='study')studyNext();else if(st.view==='review')reviewNext()});
const views=['home','study','review','exam','guide'],st={view:'home'};
function route(){let h=location.hash.slice(1);let v=views.includes(h)?h:((h.startsWith('g-')||h==='dd-gloss')?'guide':null);if(!v)v=st.view||'home';st.view=v;views.forEach(x=>$('v-'+x).classList.toggle('on',x===v));document.querySelectorAll('nav.tabs a').forEach(a=>a.setAttribute('aria-current',a.getAttribute('href')==='#'+v?'page':'false'));if(v!=='exam')stopT();if(v==='home')drawHome();if(v==='study')drawStudy();if(v==='review')drawReview();if(v==='exam')drawExam();if(v==='guide'&&h!=='guide'){const el=$(h);if(el)el.scrollIntoView()}}
addEventListener('hashchange',route);route();
})();
