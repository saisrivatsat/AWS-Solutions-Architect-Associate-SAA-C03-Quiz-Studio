(function(){
'use strict';
const bank=window.STUDIO_QUESTIONS,E=window.StudioEngine,byId=new Map(bank.map(q=>[q.id,q]));
const main=document.getElementById('main'),top=document.getElementById('top-status'),dialog=document.getElementById('confirm-dialog'),dialogBody=document.getElementById('dialog-body');
const key='saa-quiz-session-v1',historyKey='saa-quiz-history-v1'; const candidateKey='saa-quiz-candidate-v1',lastKey='saa-quiz-last-membership-v1';
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const labels={Security:'Secure architectures',Resilience:'Resilient architectures',Performance:'High-performing architectures',Cost:'Cost-optimized architectures'};
let s=null,filter='all',resultFilter='all',storageOK=true;
function read(k,fallback){try{const value=localStorage.getItem(k);return value?JSON.parse(value):fallback;}catch(e){storageOK=false;return fallback;}}
function write(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){storageOK=false;}}
function remove(k){try{localStorage.removeItem(k);}catch(e){storageOK=false;}}
const saved=read(key,null);if(E.valid(bank,saved))s=saved; let candidate=String(read(candidateKey,'')||'');
let history=read(historyKey,[]);if(!Array.isArray(history))history=[];
function save(){if(s)write(key,s);else remove(key);}
function fmt(sec){return [Math.floor(sec/3600),Math.floor(sec%3600/60),sec%60].map(n=>String(n).padStart(2,'0')).join(':');}
function modeLabel(mode){return mode==='full'?'Full mock exam':mode==='quick'?'Quick mixed set':labels[mode]||'Topic drill';}
function focusMain(){main.focus({preventScroll:true});window.scrollTo({top:0,behavior:'auto'});}
function setTop(){
 if(s&&(s.view==='exam'||s.view==='review')){
  const r=E.remaining(s);top.className='mast-right'+(r<=300?' urgent':'');
  top.innerHTML='<div class="candidate-header"><strong>'+esc(s.candidate||candidate)+'</strong><span>Question '+(s.index+1)+' of '+s.items.length+'</span></div><div><span>TIME REMAINING</span><strong class="timer" id="clock">'+fmt(r)+'</strong></div>';
 }else{top.className='mast-right';top.textContent='INDEPENDENT LEARNING LAB';}
}
function finish(reason){
 if(!s||s.view==='results')return;
 s.view='results';s.finishedAt=Date.now();s.reason=reason;const r=E.report(bank,s);
 history=[{date:s.finishedAt,mode:s.mode,percent:r.percent,correct:r.correct,total:r.total},...history].slice(0,20);
 write(historyKey,history);save();resultFilter='all';if(dialog.open)dialog.close();render();focusMain();
}
function begin(mode,minutes){
 s=E.start(bank,'full',140,Date.now(),Math.random,read(lastKey,[]));s.candidate=candidate;write(lastKey,s.items.map(x=>x.id));filter='all';resultFilter='all';save();render();focusMain();
}
function confirmAction(title,body,label,action){
 dialogBody.innerHTML='<h2 id="confirm-title">'+esc(title)+'</h2><p>'+esc(body)+'</p><div class="row between"><button class="btn" id="cancel-confirm" type="button">Go back</button><button class="btn primary" id="do-confirm" type="button">'+esc(label)+'</button></div>';
 document.getElementById('cancel-confirm').onclick=()=>dialog.close();
 document.getElementById('do-confirm').onclick=()=>{dialog.close();action();};
 dialog.showModal();
}
function goHome(){
 if(s&&s.view!=='results'){confirmAction('Leave this session?','Your answers and flags remain saved in this browser. The timer continues running.','Return to dashboard',()=>{renderHome();focusMain();});}
 else{renderHome();focusMain();}
}
function launch(mode,minutes){
 if(s&&s.view!=='results'){confirmAction('Start a new session?','This replaces your current in-progress session.','Start new session',()=>begin(mode,minutes));}
 else begin(mode,minutes);
}
function historyHtml(){
 if(!history.length)return '';
 return '<section class="panel history"><div class="row between"><h2 style="margin:0">Recent practice</h2><button class="btn small" id="clear-history">Clear history</button></div><table><thead><tr><th>Session</th><th>Date</th><th>Score</th></tr></thead><tbody>'+history.slice(0,6).map(h=>'<tr><td>'+esc(modeLabel(h.mode))+'</td><td>'+esc(new Date(h.date).toLocaleDateString())+'</td><td>'+esc(h.correct)+'/'+esc(h.total)+' · '+esc(h.percent)+'%</td></tr>').join('')+'</tbody></table></section>';
}
function renderHome(){
 top.className='mast-right';top.textContent='INDEPENDENT LEARNING LAB';
 const resume=s&&s.view!=='results'&&E.remaining(s)>0;
 main.innerHTML='<section class="hero"><div class="eyebrow">Certification studio · SAA-C03</div><h1>Prepare. Practice. Achieve.</h1><p>A focused examination environment with fresh questions selected for every attempt.</p><div class="metrics"><div><strong>65</strong><small>Questions per exam</small></div><div><strong>140m</strong><small>Time limit</small></div><div><strong>4</strong><small>Architecture domains</small></div></div></section><section class="panel entry"><div class="eyebrow">Candidate registration</div><h2>Begin your practice exam</h2><form id="entry-form"><label for="candidate">Your name</label><input id="candidate" autocomplete="name" maxlength="80" required placeholder="Enter your full name" value="'+esc(candidate)+'"><p class="subtle">Questions and answer choices are randomized. Review flagged and incomplete answers before submission.</p><button class="btn primary" type="submit">Start practice exam →</button></form>'
 +(resume?'<p><button class="btn" id="resume">Resume current exam · '+fmt(E.remaining(s))+'</button></p>':s&&s.view==='results'?'<p><button class="btn" id="resume">Review last exam</button></p>':'')+'</section>'+historyHtml()+'<p class="notice">Independent practice. Original questions only. No official exam content. Your name and results remain in this browser.</p>';
 document.getElementById('entry-form').onsubmit=e=>{e.preventDefault();const name=document.getElementById('candidate').value.trim();if(!name)return;candidate=name;write(candidateKey,name);launch('full',140);};
 const resumeBtn=document.getElementById('resume');if(resumeBtn)resumeBtn.onclick=()=>{if(s.view!=='results'&&E.remaining(s)===0)finish('time');else{render();focusMain();}};
 const clear=document.getElementById('clear-history');if(clear)clear.onclick=()=>confirmAction('Clear practice history?','This removes local attempt history.','Clear history',()=>{history=[];write(historyKey,history);renderHome();});
}
function nav(i){s.index=i;s.view='exam';save();renderExam();focusMain();}
function review(){s.view='review';filter='all';save();renderReview();focusMain();}
function tileStatus(item){const q=byId.get(item.id);return E.answered(q,s.answers[item.id]);}
function navHtml(){
 const r=E.report(bank,s);
 return '<aside class="panel side" aria-label="Question navigator"><div class="eyebrow">Your progress</div><h2>Question navigator</h2><div class="statline"><div><strong>'+r.complete+'</strong><small>Answered</small></div><div><strong>'+r.unanswered+'</strong><small>Incomplete</small></div><div><strong>'+r.flagged+'</strong><small>Flagged</small></div></div><div class="progress-track" aria-label="'+r.complete+' of '+r.total+' answered"><div class="progress-fill" style="width:'+100*r.complete/r.total+'%"></div></div><div class="qgrid">'+s.items.map((item,i)=>'<button type="button" data-jump="'+i+'" class="qnum'+(tileStatus(item)?' done':'')+(i===s.index?' current':'')+(s.flags[item.id]?' flag':'')+'" aria-label="Question '+(i+1)+(tileStatus(item)?', answered':', incomplete')+(s.flags[item.id]?', flagged':'')+'" '+(i===s.index?'aria-current="step"':'')+'>'+(i+1)+'</button>').join('')+'</div><div class="legend"><span><i class="dot done"></i> Answered</span><span><i class="dot"></i> Incomplete</span><span><i class="dot flag"></i> Flagged</span></div><button class="btn" id="review" style="width:100%">Review exam →</button></aside>';
}
function renderExam(){
 setTop();
 const item=s.items[s.index],q=byId.get(item.id),selected=s.answers[item.id]||[],multi=q.correct.length>1;
 main.innerHTML='<div class="row between" style="margin-bottom:15px"><button class="btn small ghost" id="home">← Dashboard</button><span class="subtle">'+esc(modeLabel(s.mode))+' · SAA-C03</span></div><div class="exam-layout"><section class="panel question-panel"><div class="row between"><div class="eyebrow">Question '+(s.index+1)+' / '+s.items.length+'</div><button class="btn small '+(s.flags[q.id]?'flagged-btn':'')+'" id="flag" aria-pressed="'+Boolean(s.flags[q.id])+'">'+(s.flags[q.id]?'⚑ Flagged':'⚐ Flag for review')+'</button></div><h1 id="question-title">'+esc(q.prompt)+'</h1><p class="subtle" id="question-instructions">'+(multi?'Select '+q.correct.length+' answers.':'Select one answer.')+' '+(multi?'('+selected.length+'/'+q.correct.length+' selected)':'')+'</p><div class="options" role="group" aria-labelledby="question-title" aria-describedby="question-instructions">'+item.order.map((oi,pos)=>'<label class="option'+(selected.includes(oi)?' selected':'')+'"><input type="'+(multi?'checkbox':'radio')+'" name="answer" value="'+oi+'" '+(selected.includes(oi)?'checked':'')+' '+(multi&&selected.length>=q.correct.length&&!selected.includes(oi)?'disabled':'')+'><span class="letter">'+String.fromCharCode(65+pos)+'.</span><span class="answer-text">'+esc(q.options[oi])+'</span></label>').join('')+'</div><div class="row between actions"><div class="row"><button class="btn" id="prev" '+(s.index===0?'disabled':'')+'>← Previous</button><button class="btn small ghost" id="clear" '+(!selected.length?'disabled':'')+'>Clear answer</button></div><button class="btn primary" id="next">'+(s.index===s.items.length-1?'Review exam →':'Next question →')+'</button></div></section></div>';
 document.getElementById('home').onclick=goHome;
 document.getElementById('flag').onclick=()=>{s.flags[q.id]=!s.flags[q.id];save();renderExam();document.getElementById('flag').focus();};
 main.querySelectorAll('input[name="answer"]').forEach(input=>input.onchange=()=>{if(E.remaining(s)===0){finish('time');return;}const n=Number(input.value);let a=(s.answers[q.id]||[]).slice();if(multi){a=input.checked?[...new Set([...a,n])]:a.filter(i=>i!==n);if(a.length>q.correct.length)return;}else a=[n];s.answers[q.id]=a;save();renderExam();const same=main.querySelector('input[value="'+n+'"]');if(same)same.focus({preventScroll:true});});
 document.getElementById('clear').onclick=()=>{s.answers[q.id]=[];save();renderExam();};
 document.getElementById('prev').onclick=()=>nav(s.index-1);
 document.getElementById('next').onclick=()=>s.index===s.items.length-1?review():nav(s.index+1);
 const reviewButton=document.getElementById('review');if(reviewButton)reviewButton.onclick=review;
 main.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>nav(Number(b.dataset.jump)));
}
function filtersHtml(items,active){return '<div class="row" role="group" aria-label="Filter questions">'+items.map(([v,l])=>'<button class="filter'+(v===active?' active':'')+'" data-filter="'+v+'" aria-pressed="'+(v===active)+'">'+l+'</button>').join('')+'</div>';}
function renderReview(){
 setTop();const r=E.report(bank,s);
 main.innerHTML='<section class="panel review-head"><div class="eyebrow">Final checkpoint</div><h1>Review your exam.</h1><p class="subtle">The clock is still running. Return to any question to change your response. No answers are revealed before submission.</p><div class="statline"><div><strong>'+r.complete+' / '+r.total+'</strong><small>Answered</small></div><div><strong>'+r.unanswered+'</strong><small>Incomplete</small></div><div><strong>'+r.flagged+'</strong><small>Flagged</small></div></div><div class="row between"><button class="btn" id="back-exam">← Return to exam</button><button class="btn primary" id="submit">Submit exam</button></div></section><div class="section-head"><h2>Question review</h2>'+filtersHtml([['all','All questions'],['flagged','Flagged'],['incomplete','Incomplete'],['answered','Answered']],filter)+'</div><div class="review-list">'+(s.items.map((item,i)=>({item,i})).filter(({item})=>filter==='all'||(filter==='flagged'&&s.flags[item.id])||(filter==='incomplete'&&!tileStatus(item))||(filter==='answered'&&tileStatus(item))).map(({item,i})=>'<button class="review-item" data-jump="'+i+'"><span class="n">'+String(i+1).padStart(2,'0')+'</span><span>'+esc(byId.get(item.id).prompt)+'</span><span class="status">'+(tileStatus(item)?'Answered':'Incomplete')+(s.flags[item.id]?' · ⚑ Flagged':'')+' →</span></button>').join('')||'<div class="empty">No questions match this filter.</div>')+'</div>';
 document.getElementById('back-exam').onclick=()=>nav(s.index);
 document.getElementById('submit').onclick=()=>confirmAction('Submit this exam?','You have '+r.unanswered+' incomplete and '+r.flagged+' flagged questions. Submitting ends this session and reveals the answers.','Submit and view results',()=>finish('submitted'));
 main.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;renderReview();});
 main.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>nav(Number(b.dataset.jump)));
}
function renderResults(){
 setTop();const r=E.report(bank,s);
 const rows=s.items.map((item,i)=>({item,i,q:byId.get(item.id),a:s.answers[item.id]||[]})).filter(({item,q,a})=>resultFilter==='all'||(resultFilter==='incorrect'&&!E.isCorrect(q,a))||(resultFilter==='flagged'&&s.flags[item.id])||(resultFilter==='unanswered'&&!E.answered(q,a)));
 main.innerHTML='<section class="hero score-hero"><div class="score-ring" style="--score:'+r.percent+'%"><strong>'+r.percent+'%</strong></div><div><div class="eyebrow">Session complete</div><h1 style="font-size:clamp(2rem,4vw,3rem)">Your architecture review.</h1><p>'+esc(s.candidate||candidate)+'</p><p>'+r.correct+' correct out of '+r.total+' · '+r.unanswered+' incomplete · '+(s.reason==='time'?'Time expired':'Submitted')+'. This is a raw practice score, not an official AWS scaled score.</p><button class="btn gold" id="dashboard">Return to dashboard</button> <button class="btn gold" id="retake">New practice exam →</button></div></section><div class="section-head"><h2>Domain breakdown</h2></div><section class="panel">'+Object.entries(r.domains).map(([d,v])=>'<div class="domain-row"><div class="row between"><strong>'+esc(labels[d])+'</strong><span>'+v.correct+' / '+v.total+'</span></div><div class="progress-track"><div class="progress-fill" style="width:'+100*v.correct/v.total+'%"></div></div></div>').join('')+'</section><div class="section-head"><h2>Answer explanations</h2>'+filtersHtml([['all','All'],['incorrect','Incorrect'],['flagged','Flagged'],['unanswered','Incomplete']],resultFilter)+'</div>'+ (rows.map(({item,i,q,a})=>'<article class="panel answer-review"><div class="row between"><div class="eyebrow">Question '+(i+1)+' · '+esc(q.domain)+(s.flags[item.id]?' · Flagged':'')+'</div><strong style="color:'+(E.isCorrect(q,a)?'var(--green)':'var(--red)')+'">'+(E.isCorrect(q,a)?'Correct':E.answered(q,a)?'Incorrect':'Incomplete')+'</strong></div><h3>'+esc(q.prompt)+'</h3>'+item.order.map((oi,pos)=>'<div class="choice '+(q.correct.includes(oi)?'correct':a.includes(oi)?'wrong':'')+'">'+String.fromCharCode(65+pos)+'. '+esc(q.options[oi])+(q.correct.includes(oi)?' · Correct answer':'')+(a.includes(oi)?' · Your selection':'')+'</div>').join('')+'<div class="why"><strong>Why:</strong> '+esc(q.explanation)+'</div></article>').join('')||'<div class="empty">No questions match this filter.</div>');
 document.getElementById('dashboard').onclick=()=>{renderHome();focusMain();}; document.getElementById('retake').onclick=()=>{candidate=s.candidate||candidate;begin('full',140);};
 main.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{resultFilter=b.dataset.filter;renderResults();});
}
function render(){if(!s)renderHome();else if(s.view==='exam')renderExam();else if(s.view==='review')renderReview();else renderResults();}
function tick(){
 if(!s||s.view==='results')return;
 const remaining=E.remaining(s);if(remaining===0){finish('time');return;}
 const clock=document.getElementById('clock');if(clock){clock.textContent=fmt(remaining);top.classList.toggle('urgent',remaining<=300);}
}
if(s&&s.view!=='results'&&E.remaining(s)===0)finish('time');else renderHome();
setInterval(tick,250);
if(!storageOK){const note=document.createElement('p');note.className='notice';note.textContent='Browser storage is unavailable. Your session may not survive a page refresh.';main.prepend(note);}
})();
