'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)], app=$('#app');
const KEY='globalization-revision';
let S={cards:{},quiz:{},q:{},ex:{},long:{},runs:{},last:{}}, canSave=true;
try{S=Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){canSave=false}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){canSave=false}};
const T=id=>TOPICS.find(t=>t.id===id);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const count=(n,w)=>n+' '+w+(n===1?'':'s');
let filter='all';
const pick=(list,f)=>filter==='all'?list:list.filter(x=>f(x)===filter);
const chips=()=>`<div class="row chips" role="group" aria-label="Topic">${[{id:'all',name:'All topics'},...TOPICS].map(t=>`<button data-t="${t.id}" aria-pressed="${t.id===filter}">${t.name}</button>`).join('')}</div>`;
const wireChips=fn=>$$('.chips button').forEach(b=>b.onclick=()=>{filter=b.dataset.t;fn();const n=$(`.chips [data-t="${filter}"]`);if(n)n.focus()});
const score=q=>{const s=S.q[q.id];return s&&s.seen?(s.pts||[]).length/q.pts.length:null};
const missed=()=>({cards:CARDS.filter(c=>S.cards[c[1]]===0),quiz:QUIZ.filter(q=>S.quiz[q[1]]===0),long:LONG.filter(q=>S.long[q[1]]===0),q:QUESTIONS.filter(q=>{const s=score(q);return s!==null&&s<.7})});

function home(){
 const d=Math.round((new Date(2026,11,15)-new Date(new Date().setHours(0,0,0,0)))/864e5);
 const when=d>1?`${d} days left`:d===1?'The test is tomorrow':d===0?'The test is today':'Test of 15 December 2026';
 const p=[['Flashcards known',CARDS.filter(c=>S.cards[c[1]]===1).length,CARDS.length],['Questions done',QUESTIONS.filter(q=>score(q)!==null).length,QUESTIONS.length],['Exercises solved',EXOS.filter(e=>S.ex[e.id]).length,EXOS.length],['Quick quiz right',QUIZ.filter(q=>S.quiz[q[1]]===1).length,QUIZ.length],['Long quizzes right',LONG.filter(q=>S.long[q[1]]===1).length,LONG.length]];
 app.innerHTML=`<div class="hero"><h1>${when}</h1><p class="sub">Read a memo, then answer its open questions without looking. That is the closest thing to the test.</p>
 <div class="row"><a class="btn main" href="#/questions">Practise an open question</a><a class="btn" href="#/review">Review what I missed</a></div></div>
 ${stack()}<h2>Your progress</h2><div class="prog">${p.map(x=>`<div><span>${x[0]}: <b>${x[1]}</b> of ${x[2]}</span><div class="bar"><i style="width:${100*x[1]/x[2]}%"></i></div></div>`).join('')}</div>
 <p class="sub">${canSave?'Progress is saved in this browser only. Your phone and your computer each keep their own.':'This browser blocks saving, so your progress will be lost when you close the page.'}</p>
 <footer><p>Based on Lectures 1 to 5. <span class="add">Dotted underline</span> marks facts or arguments added from outside the slides.</p><div id="rs"><button id="reset">Erase my progress</button></div></footer>`;
 $('#reset').onclick=()=>{$('#rs').innerHTML='<p>This erases your answers and scores in this browser.</p><div class="row"><button id="y">Erase everything</button><button id="n" class="main">Keep it</button></div>';$('#n').onclick=home;$('#n').focus();$('#y').onclick=()=>{S={cards:{},quiz:{},q:{},ex:{},long:{},runs:{},last:{}};save();home()}};
}
// One line icon per topic, drawn on a 24 x 24 grid.
const ICONS={glob:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/>',actors:'<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M10.8 7.3 6.3 15.7M13.2 7.3l4.5 8.4M7.5 18h9"/>',econ:'<path d="M4 20V4M4 20h16M8.5 16v-4M13 16V8M17.5 16V5"/>',theory:'<path d="M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4"/>',protect:'<path d="M12 3l8 3v5.5c0 4.6-3.3 8-8 9.5-4.7-1.5-8-4.9-8-9.5V6z"/>',power:'<path d="M12 3l9 5-9 5-9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5"/>',mnc:'<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7.5 15h9"/>',mix:'<path d="M3 7h4l10 10h4M18 14l3 3-3 3M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3"/>',summary:'<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4 7 7 0 0 0 20 14.5z"/>'};
const tile=(href,id,name,line,wide)=>`<a class="box${wide?' wide':''}" style="--c:var(--${id})" href="${href}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[id]}</svg><span><b>${name}</b><span class="s">${line}</span></span></a>`;
const stack=()=>`<div class="stack">${tile('#/summary','summary','Everything in one night','All five lectures on one page. About 10 minutes.',1)}${TOPICS.map(t=>tile('#/memo/'+t.id,t.id,t.name,t.line)).join('')}</div>`;
function memos(){app.innerHTML=`<h1>Memos</h1><p class="sub">One page per topic, with the definitions, figures and traps to know.</p>${stack()}`}
function summary(){
 app.innerHTML=`<h1>Everything in one night</h1><p class="sub">Lectures 1 to 5 on one page. Read it twice, then write two or three open questions without looking.</p>${SUMMARY}
 <h2>Now test yourself</h2><div class="row"><a class="btn main" href="#/questions" id="sq">Open questions</a><a class="btn" href="#/long/mix">Mixed quiz</a><a class="btn" href="#/memos">Full memos</a></div>`;
 $('#sq').onclick=()=>{filter='all'};
}
function memo(id){
 const t=T(id);if(!t)return memos();
 const next=TOPICS[t.n%TOPICS.length];
 app.innerHTML=`<div class="memo-h" style="--c:var(--${id})"><h1>${t.name}</h1><p>${t.src}</p></div>${t.memo}
 <h2>Now test yourself</h2><div class="row"><a class="btn main" href="#/questions" data-f>Open questions</a><a class="btn" href="#/cards" data-f>Flashcards</a><a class="btn" href="#/long/${id}">40-question quiz</a><a class="btn" href="#/quick" data-f>Quick quiz</a></div><p><a href="#/memo/${next.id}">Next memo: ${next.name}</a></p>`;
 $$('[data-f]').forEach(a=>a.onclick=()=>{filter=id});
 if($('#sim'))sim($('#sim'));
}
function sim(el){
 el.innerHTML=`<div class="sim"><label for="tr">Tariff rate: <output id="to"></output></label><input id="tr" type="range" min="0" max="50" step="5" value="25">
 <div class="row chips" role="group" aria-label="Instrument"><button data-m="t" aria-pressed="true">Tariff</button><button data-m="q" aria-pressed="false">Equivalent quota</button></div>
 <svg viewBox="0 0 440 330" role="img" aria-label="Supply and demand graph showing the areas lost by consumers"></svg><dl></dl><p class="tag">Demand: Qd = 100 − P. Supply: Qs = P − 20. World price: 40. At 50%, imports stop.</p></div>`;
 let mode='t';const X=q=>45+q*3.8,Y=p=>295-(p-10)*3.35,P=a=>a.map(([q,p])=>X(q)+','+Y(p)).join(' ');
 const draw=()=>{
  const r=+$('#tr').value,p=40*(1+r/100),q3=p-20,q4=100-p,h=p-40,a1=(20+q3)/2*h,a2=(q3-20)*h/2,a3=(q4-q3)*h,a4=(60-q4)*h/2,f=n=>Number.isInteger(n)?n:n.toFixed(1);
  $('#to').textContent=r+'%';
  const lab=(n,q,pp)=>h>=6?`<text class="w" x="${X(q)}" y="${Y(pp)+5}">${n}</text>`:'';
  $('svg',el).innerHTML=`<polygon class="a1" points="${P([[0,40],[20,40],[q3,p],[0,p]])}"/><polygon class="ad" points="${P([[20,40],[q3,40],[q3,p]])}"/><polygon class="a3" points="${P([[q3,40],[q4,40],[q4,p],[q3,p]])}"/><polygon class="ad" points="${P([[q4,40],[60,40],[q4,p]])}"/>
  <g stroke="currentColor" stroke-width="2" fill="none"><path d="M${X(0)} ${Y(90)}V${Y(10)}H${X(100)}"/><path d="M${X(0)} ${Y(20)}L${X(68)} ${Y(88)}M${X(12)} ${Y(88)}L${X(88)} ${Y(12)}"/><path stroke-dasharray="5 4" d="M${X(0)} ${Y(40)}H${X(92)}M${X(0)} ${Y(p)}H${X(92)}"/></g>
  <text x="${X(69)}" y="${Y(85)}">Supply</text><text x="${X(80)}" y="${Y(23)}">Demand</text><text x="8" y="${Y(40)+5}">40</text>${h>=4?`<text x="8" y="${Y(p)+5}">${f(p)}</text>`:''}<text x="8" y="18">Price</text><text x="${X(100)}" y="318" text-anchor="end">Quantity</text>
  ${lab(1,9,40+h/2)}${lab(2,20+(q3-20)*.68,40+h*.28)}${q4-q3>6?lab(3,(q3+q4)/2,40+h/2):''}${lab(4,q4+(60-q4)*.32,40+h*.28)}`;
  $('dl',el).innerHTML=[['Imports',f(q4-q3)],['Consumers lose (1+2+3+4)',f(a1+a2+a3+a4)],['Producers gain (1)',f(a1)],[mode==='t'?'State collects (3)':'Licence holders gain (3)',f(a3)],['Net loss (2+4)',f(a2+a4)]].map(x=>`<dt>${x[0]}</dt><dd>${x[1]}</dd>`).join('');
 };
 $('#tr').oninput=draw;$$('[data-m]',el).forEach(b=>b.onclick=()=>{mode=b.dataset.m;$$('[data-m]',el).forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});draw();
}

function cards(only){
 const base=only||pick(CARDS,c=>c[0]);
 const rank=c=>S.cards[c[1]]===0?0:S.cards[c[1]]===1?2:1;
 let deck=shuffle(base).sort((a,b)=>rank(a)-rank(b)),total=deck.length,done=0,back=false;
 const head=`<h1>${only?'Cards to review':'Flashcards'}</h1>${only?'':chips()}`;
 app.innerHTML=head+'<div id="z"></div>';if(!only)wireChips(()=>cards());
 const show=()=>{
  const z=$('#z');
  if(!deck.length){z.innerHTML=`<p class="lead">You know all ${count(total,'card')} in this set.</p><div class="row"><button class="main" id="again">Go through them again</button><a class="btn" href="#/questions">Practise an open question</a></div>`;$('#again').onclick=()=>only?review():cards();return}
  const c=deck[0];
  z.innerHTML=`<p class="tag" aria-live="polite">${done} of ${total} known in this session</p><button class="card ${back?'back':''}" id="flip"><small>${back?c[1]:T(c[0]).name}</small><span>${back?c[2]:c[1]}</span>${back?'':'<small>Tap to see the answer</small>'}</button>
  <div class="row">${back?'<button id="no">Not yet</button><button id="yes" class="main">I knew it</button>':''}</div>`;
  $('#flip').onclick=()=>{back=!back;show();(back?$('#yes'):$('#flip')).focus()};
  if(back){const go=v=>{S.cards[c[1]]=v;save();deck.shift();if(v)done++;else deck.splice(Math.min(4,deck.length),0,c);back=false;show();const f=$('#flip');if(f)f.focus()};$('#yes').onclick=()=>go(1);$('#no').onclick=()=>go(0)}
 };show();
}

function questions(){
 const l=pick(QUESTIONS,q=>q.t).sort((a,b)=>(b.past?1:0)-(a.past?1:0));
 app.innerHTML=`<h1>Open questions</h1><p class="sub">Write your answer, then compare it with a model and tick the points you covered.</p>${chips()}<div class="row"><button class="main" id="rnd">Pick one for me</button></div>
 <ul class="list">${l.map(q=>{const s=score(q);return `<li><a href="#/q/${q.id}"><b>${q.q}</b><span class="tag">${q.past?`<span class="past">Past test ${q.past}</span> `:''}${T(q.t).name}${s===null?'':`, ${S.q[q.id].pts.length} of ${q.pts.length} points`}</span></a></li>`}).join('')}</ul>`;
 wireChips(questions);$('#rnd').onclick=()=>{const n=l.filter(q=>score(q)===null);location.hash='#/q/'+shuffle(n.length?n:l)[0].id};
}
function question(id){
 const q=QUESTIONS.find(x=>x.id===id);if(!q)return questions();
 const s=S.q[id]=S.q[id]||{text:'',pts:[],seen:false};
 app.innerHTML=`<p><a href="#/questions">All questions</a></p><h1 style="font-size:clamp(1.6rem,5vw,2.2rem)">${q.q}</h1><p class="tag">${q.past?`<span class="past">Past test ${q.past}</span> `:''}${T(q.t).name}. ${q.from}</p>
 <details><summary>I need a hint</summary><p>This question has ${q.pts.length} points to cover. The first one: ${q.pts[0]}.</p><p>A simple plan: define the key term, give two or three arguments with an example or a figure, add a limit, then conclude by answering the question.</p></details>
 <p><label for="ans"><b>Your answer</b></label></p><textarea id="ans" placeholder="Start with a definition, then your argument."></textarea><p class="tag"><span id="wc"></span></p><div id="m"></div>`;
 const ta=$('#ans');ta.value=s.text;const wc=()=>{$('#wc').textContent=count((ta.value.trim().match(/\S+/g)||[]).length,'word')+(canSave?', saved automatically':'')};wc();ta.oninput=()=>{s.text=ta.value;save();wc()};
 const reveal=()=>{const m=$('#m');m.innerHTML=`<h2 id="ph" tabindex="-1">Points to cover</h2><p class="sub">Tick only what is really in your answer.</p><div class="check">${q.pts.map((p,i)=>`<label><input type="checkbox" value="${i}" ${s.pts.includes(i)?'checked':''}><span>${p}</span></label>`).join('')}</div><p id="sc" aria-live="polite"></p><h2>Model answer</h2><div class="model">${q.a}</div><p class="tag">One possible answer, written from the lecture. It is not an official correction.</p><div class="row"><button class="main" id="nx">Next question</button><a class="btn" href="#/memo/${q.t}">Reread the memo</a></div>`;
  const sc=()=>{const n=s.pts.length,k=q.pts.length;$('#sc').innerHTML=`<span class="${n/k>=.7?'ok':'no'}">${n} of ${k} points.</span> ${n/k>=.7?'Good answer.':'This question will come back in Review.'}`};sc();
  $$('.check input').forEach(c=>c.onchange=()=>{s.pts=$$('.check input').filter(x=>x.checked).map(x=>+x.value);save();sc()});
  $('#nx').onclick=()=>{const l=pick(QUESTIONS,x=>x.t).filter(x=>x.id!==id),n=l.filter(x=>score(x)===null);location.hash='#/q/'+shuffle(n.length?n:l.length?l:QUESTIONS)[0].id}};
 if(s.seen)reveal();else{$('#m').innerHTML='<button class="main" id="rv">Compare with the model</button>';$('#rv').onclick=()=>{s.seen=true;save();reveal();$('#ph').focus()}}
}

function exercises(){
 app.innerHTML=`<h1>Exercises</h1><p class="sub">Do the calculation on paper first. You can type 1.33 or 1,33.</p><ul class="list">${EXOS.map(e=>`<li><a href="#/ex/${e.id}"><b>${e.title}</b><span class="tag">${T(e.t).name}, ${count(e.steps.length,'step')}${S.ex[e.id]?', solved':''}</span></a></li>`).join('')}</ul>`;
}
function exercise(id){
 const e=EXOS.find(x=>x.id===id);if(!e)return exercises();
 app.innerHTML=`<p><a href="#/exercises">All exercises</a></p><h1 style="font-size:clamp(1.6rem,5vw,2.2rem)">${e.title}</h1><p>${e.text}</p>${e.steps.map((s,i)=>`<form class="step" data-i="${i}" novalidate><label for="s${i}">${i+1}. ${s[0]}</label><div class="row"><input id="s${i}" inputmode="text" autocomplete="off"> <span>${s[3]}</span><button class="main">Check</button><button type="button" class="sol">Show the solution</button></div><div aria-live="polite" class="fb"></div></form>`).join('')}<div id="fin" aria-live="polite"></div>`;
 const right=new Set();
 $$('.step').forEach(f=>{const i=+f.dataset.i,s=e.steps[i],fb=$('.fb',f);
  f.onsubmit=ev=>{ev.preventDefault();const raw=$('input',f).value.replace(/\s/g,'').replace(',','.').replace(/[−–]/g,'-').replace('%',''),v=parseFloat(raw);
   if(!raw||isNaN(v)){fb.innerHTML='<p>Type a number first.</p>';return}
   if(Math.abs(v-s[1])<=s[2]+1e-9){fb.innerHTML=`<p><span class="ok">Correct.</span> ${s[4]}</p>`;right.add(i);if(right.size===e.steps.length){S.ex[id]=1;save();$('#fin').innerHTML='<p class="lead">Exercise solved.</p><a class="btn main" href="#/exercises">Choose another</a>'}}
   else fb.innerHTML='<p><span class="no">Not quite.</span> Check your formula and try again.</p>'};
  $('.sol',f).onclick=()=>{fb.innerHTML=`<p>${s[4]}</p>`}});
}

function quiz(only){
 const rank=q=>S.quiz[q[1]]===0?0:S.quiz[q[1]]===1?2:1;
 const set=shuffle(only||pick(QUIZ,q=>q[0])).sort((a,b)=>rank(a)-rank(b)).slice(0,10);let i=0,good=0;
 app.innerHTML=`<h1>${only?'Quiz to review':'Quick quiz'}</h1>${only?'':chips()}<div id="z"></div>`;if(!only)wireChips(()=>quiz());
 const show=()=>{const z=$('#z');
  if(i>=set.length){z.innerHTML=`<p class="lead">${good} out of ${set.length} correct.</p><p>${good===set.length?'Try an open question on the same topic.':'The ones you missed will come back first next time.'}</p><div class="row"><button class="main" id="again">New round</button><a class="btn" href="#/questions">Open questions</a></div>`;$('#again').onclick=()=>only?review():quiz();return}
  const q=set[i],o=shuffle([q[2],...q[3]]);
  z.innerHTML=`<p class="tag">Question ${i+1} of ${set.length}. ${T(q[0]).name}</p><h2 id="qh" tabindex="-1" style="margin-top:.5rem">${q[1]}</h2><div class="opts">${o.map(x=>`<button>${x}</button>`).join('')}</div><div id="fb" aria-live="polite"></div>`;
  $$('.opts button').forEach((b,k)=>b.onclick=()=>{const ok=o[k]===q[2];if(ok)good++;S.quiz[q[1]]=ok?1:0;save();$$('.opts button').forEach((x,j)=>{x.disabled=true;if(o[j]===q[2])x.classList.add('good')});if(!ok)b.classList.add('bad');
   $('#fb').innerHTML=`<p><span class="${ok?'ok':'no'}">${ok?'Correct.':'The answer is: '+q[2]+'.'}</span> ${q[4]}</p><button class="main" id="nx">${i+1<set.length?'Next question':'See my result'}</button>`;$('#nx').onclick=()=>{i++;show();const h=$('#qh');if(h)h.focus()};$('#nx').focus()})
 };show();
}
// LONG QUIZZES: 40 questions per topic, or 10 per topic mixed. The place is saved after each answer.
const lt=q=>q[0].split('-')[0], MIX='mix';
const longName=id=>id===MIX?'Everything mixed':id==='review'?'Quiz mistakes':T(id).name;
const longSet=id=>id===MIX?TOPICS.flatMap(t=>shuffle(LONG.filter(q=>lt(q)===t.id)).slice(0,10)):id==='review'?LONG.filter(q=>S.long[q[1]]===0):LONG.filter(q=>lt(q)===id);
// Add new LONG questions at the end of the list: quizzes in progress store positions.
const longRun=id=>{const r=S.runs[id];return r&&r.n<=LONG.length&&r.a.length<r.k.length?r:null};
const longStart=(id,set,retry)=>{S.runs[id]={n:LONG.length,k:shuffle(set).map(q=>LONG.indexOf(q)),o:set.map(()=>shuffle([0,1,2,3])),a:[],retry:!!retry};save()};
function quizzes(){
 const info=id=>{const r=longRun(id),l=S.last[id],n=id===MIX?10*TOPICS.length:longSet(id).length;return r&&r.a.length?`In progress: question ${r.a.length+1} of ${r.k.length}`:`${n} questions${l?`. Last score: ${l[0]} of ${l[1]}`:''}`};
 app.innerHTML=`<h1>Quizzes</h1><p class="sub">These questions train the points you need in the open questions. The order changes every time, and you can stop and come back.</p>
 <div class="stack">${[MIX,...TOPICS.map(t=>t.id)].map(id=>tile('#/long/'+id,id,longName(id),info(id),id===MIX)).join('')}</div>
 <h2>Only a few minutes?</h2><a class="btn" href="#/quick">Quick quiz, 10 questions</a>`;
}
function long(id){
 if(id!==MIX&&id!=='review'&&!T(id))return quizzes();
 if(!longRun(id)){const s=longSet(id);if(!s.length)return review();longStart(id,s)}
 const r=S.runs[id];
 app.innerHTML=`<p><a href="#/quiz">All quizzes</a></p><h1>${longName(id)}</h1><div id="z"></div><div id="so"><button id="re">Start over in a new order</button></div>`;
 const redo=(set,retry)=>{longStart(id,set,retry);long(id);scrollTo(0,0);const h=$('#qh');if(h)h.focus()};
 $('#re').onclick=()=>{
  $('#so').innerHTML=`<p>You will lose your place in this quiz (${count(r.a.length,'answer')}).</p><div class="row"><button id="ry">Start over</button><button id="rn" class="main">Keep going</button></div>`;
  $('#ry').onclick=()=>redo(r.retry||id==='review'?r.k.map(i=>LONG[i]):longSet(id),r.retry);
  $('#rn').onclick=()=>long(id);$('#rn').focus()};
 const show=()=>{
  const z=$('#z'),i=r.a.length,n=r.k.length,good=r.a.filter(Boolean).length;
  if(i>=n)return end();
  const q=LONG[r.k[i]],all=[q[2],...q[3]],o=r.o[i].map(j=>all[j]);
  z.innerHTML=`<p class="tag">Question ${i+1} of ${n}${id===MIX||id==='review'?`. ${T(lt(q)).name}`:''}. ${good} correct so far</p><div class="bar"><i style="width:${100*i/n}%"></i></div><h2 id="qh" tabindex="-1" style="margin-top:1rem">${q[1]}</h2><div class="opts">${o.map(x=>`<button>${x}</button>`).join('')}</div><div id="fb" aria-live="polite"></div>`;
  $$('.opts button').forEach((b,k)=>b.onclick=()=>{
   const ok=o[k]===q[2],oq=QUESTIONS.find(x=>x.id===q[0]);r.a.push(ok?1:0);S.long[q[1]]=ok?1:0;save();
   $$('.opts button').forEach((x,j)=>{x.disabled=true;if(o[j]===q[2])x.classList.add('good')});if(!ok)b.classList.add('bad');
   $('#fb').innerHTML=`<div class="why"><p>${ok?'<span class="ok">Correct</span>':`<span class="no">Not this one.</span> The correct answer is <b>“${q[2]}”</b>`}, because ${q[4]}</p>${oq?`<p class="tag">Use it in this open question: <a href="#/q/${oq.id}">${oq.q}</a></p>`:''}</div><button class="main" id="nx">${i+1<n?'Next question':'See my result'}</button>`;
   $('#nx').onclick=()=>{show();$('#qh').focus({preventScroll:true});scrollTo(0,0)};$('#nx').focus()})
 };
 const end=()=>{
  const qs=r.k.map(i=>LONG[i]),bad=qs.filter((q,i)=>!r.a[i]),good=qs.length-bad.length;
  if(!r.retry&&id!=='review')S.last[id]=[good,qs.length];save();$('#so').hidden=true;
  const by=TOPICS.map(t=>{const a=r.a.filter((x,i)=>lt(qs[i])===t.id);return [t.name,a.filter(Boolean).length,a.length]}).filter(x=>x[2]);
  $('#z').innerHTML=`<h2 id="qh" tabindex="-1" class="lead">${good} out of ${qs.length} correct.</h2>
  <div class="row">${bad.length?`<button class="main" id="rb">Retry my ${count(bad.length,'mistake')}</button>`:''}${id==='review'?'':`<button id="ag">New ${id===MIX?10*TOPICS.length:longSet(id).length}-question quiz</button>`}<a class="btn" href="#/questions">Open questions</a></div>
  ${by.length>1?`<h2>By topic</h2><div class="prog">${by.map(x=>`<div><span>${x[0]}: <b>${x[1]}</b> of ${x[2]}</span><div class="bar"><i style="width:${100*x[1]/x[2]}%"></i></div></div>`).join('')}</div>`:''}
  ${bad.length?`<h2>To remember</h2><ul class="list">${bad.map(q=>`<li class="miss"><b>${q[1]}</b>${q[2]}</li>`).join('')}</ul>`:''}`;
  if(bad.length)$('#rb').onclick=()=>redo(bad,true);if($('#ag'))$('#ag').onclick=()=>redo(longSet(id));
 };
 show();
}
function review(){
 const m=missed(),n=m.cards.length+m.quiz.length+m.q.length+m.long.length;
 app.innerHTML=`<h1>Review</h1>${n?`<p class="sub">What you missed stays here until you get it right.</p>
 ${m.q.length?`<h2>${count(m.q.length,'open question')} under 70%</h2><ul class="list">${m.q.map(q=>`<li><a href="#/q/${q.id}"><b>${q.q}</b><span class="tag">${S.q[q.id].pts.length} of ${q.pts.length} points</span></a></li>`).join('')}</ul>`:''}
 ${m.cards.length?`<h2>${count(m.cards.length,'flashcard')}</h2><button class="main" id="rc">Review the cards</button>`:''}${m.long.length?`<h2>${count(m.long.length,'question')} from the long quizzes</h2><a class="btn main" href="#/long/review">Retry my mistakes</a>`:''}${m.quiz.length?`<h2>${count(m.quiz.length,'quick quiz question')}</h2><button class="main" id="rq">Retry the quiz</button>`:''}`
 :'<p class="lead">Nothing to review yet.</p><p>Cards you mark “Not yet”, wrong quiz answers and open questions under 70% will appear here.</p><div class="row"><a class="btn main" href="#/cards">Start with the flashcards</a></div>'}`;
 if($('#rc'))$('#rc').onclick=()=>cards(m.cards);if($('#rq'))$('#rq').onclick=()=>quiz(m.quiz);
}
const R={'':home,summary,memos,memo,cards:()=>cards(),questions,q:question,exercises,ex:exercise,quiz:quizzes,quick:()=>quiz(),long,review};
const parent={summary:'memos',memo:'memos',q:'questions',ex:'exercises',quick:'quiz',long:'quiz'};
function route(first){const [,a='',b]=location.hash.split('/');(R[a]||home)(b);$$('nav a').forEach(l=>l.hash==='#/'+(parent[a]||a)?l.setAttribute('aria-current','page'):l.removeAttribute('aria-current'));scrollTo(0,0);if(first!==true)app.focus({preventScroll:true})}
// Simple lock: it keeps casual visitors out, but the files stay readable in the public repository.
const LOCK='8ecd03db6e942e2b5b3aa2ece10bf0305113c71bc49fe9428773d9e3bfadee00', LK=KEY+'-open';
const start=()=>{document.body.classList.remove('locked');addEventListener('hashchange',route);route(true)};
const opened=()=>{try{return localStorage.getItem(LK)===LOCK}catch(e){return false}};
function gate(){
 document.body.classList.add('locked');
 app.innerHTML=`<form id="gate"><h1>Revision site</h1><label for="pw">Password</label><input id="pw" type="password" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false"><button class="main">Open</button><p id="ge" class="no" aria-live="polite"></p></form>`;
 $('#pw').focus();
 $('#gate').onsubmit=async e=>{e.preventDefault();const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode($('#pw').value.trim().toLowerCase()));
  if([...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')===LOCK){try{localStorage.setItem(LK,LOCK)}catch(e){}start()}
  else{$('#ge').textContent='Wrong password. Try again.';$('#pw').select()}};
}
opened()?start():gate();
