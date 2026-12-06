(function(){
'use strict';
const bank=window.STUDIO_QUESTIONS,E=window.StudioEngine,byId=new Map(bank.map(q=>[q.id,q]));
const main=document.getElementById('main'),top=document.getElementById('top-status'),dialog=document.getElementById('confirm-dialog'),dialogBody=document.getElementById('dialog-body');
const key='saa-quiz-session-v1',historyKey='saa-quiz-history-v1'; const candidateKey='saa-quiz-candidate-v1',lastKey='saa-quiz-last-membership-v1',seenKey='saa-quiz-seen-v1';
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
 history=[{date:s.finishedAt,mode:s.mode,candidate:s.candidate||candidate,percent:r.percent,correct:r.correct,total:r.total,incomplete:r.unanswered,reason:s.reason,elapsed:Math.max(0,Math.min(s.minutes*60,Math.ceil((s.finishedAt-s.startedAt)/1000)))},...history];
 write(historyKey,history);save();resultFilter='all';if(dialog.open)dialog.close();render();focusMain();
}
function begin(mode,minutes){
 s=E.start(bank,'full',140,Date.now(),Math.random,read(lastKey,[]),read(seenKey,[]));s.candidate=candidate;write(lastKey,s.items.map(x=>x.id));write(seenKey,[...new Set([...read(seenKey,[]),...s.items.map(x=>x.id)])]);filter='all';resultFilter='all';save();render();focusMain();
}
function confirmAction(title,body,label,action){
 dialogBody.innerHTML='<h2 id="confirm-title">'+esc(title)+'</h2><p>'+esc(body)+'</p><div class="row between"><button class="btn" id="cancel-confirm" type="button">Go back</button><button class="btn primary" id="do-confirm" type="button">'+esc(label)+'</button></div>';
 document.getElementById('cancel-confirm').onclick=()=>dialog.close();
 document.getElementById('do-confirm').onclick=()=>{dialog.close();action();};
 dialog.showModal();
}
function exitExam(){
 if(!s||s.view==='results'){renderHome();focusMain();return;}
 if(E.remaining(s)===0){finish('time');return;}
 const r=E.report(bank,s);
 dialogBody.innerHTML='<h2 id="confirm-title">End practice exam?</h2><p>You have answered '+r.complete+' of '+r.total+' questions. Choose how you want to leave this attempt.</p><div class="exit-choices"><button class="btn primary" id="exit-score">End and view score</button><p class="subtle">Submit your current answers and save the result to your browser history.</p><button class="btn danger" id="exit-discard">Exit without saving score</button><p class="subtle">Discard this attempt. Previous scores are not affected.</p><button class="btn" id="cancel-exit">Continue exam</button></div>';
 document.getElementById('exit-score').onclick=()=>{dialog.close();finish(E.remaining(s)===0?'time':'early');};
 document.getElementById('exit-discard').onclick=()=>{if(E.remaining(s)===0){finish('time');return;}dialog.close();s=null;save();renderHome();focusMain();};
 document.getElementById('cancel-exit').onclick=()=>dialog.close();
 dialog.showModal();
}
function goHome(){
 if(s&&s.view!=='results'){confirmAction('Leave this session?','Your answers and flags remain saved in this browser. The timer continues running. To stop the timer, use End session / Exit.','Return to dashboard',()=>{renderHome();focusMain();});}
 else{renderHome();focusMain();}
}
function launch(mode,minutes){
 if(s&&s.view!=='results'){confirmAction('Start a new session?','This discards your current in-progress session without recording a score. Previously saved scores remain.','Start new session',()=>begin(mode,minutes));}
 else begin(mode,minutes);
}
function historyHtml(){
 if(!history.length)return '<section class="panel history"><div class="eyebrow">Your progress</div><h2>Practice history</h2><p class="subtle">Completed scores will appear here. They are saved in this browser, without a login.</p></section>';
 const best=Math.max(...history.map(h=>Number(h.percent)||0));
 return '<section class="panel history"><div class="row between"><div><div class="eyebrow">Your progress</div><h2 style="margin:6px 0 0">Practice history</h2></div><button class="btn small" id="clear-history">Clear history</button></div><p class="subtle">Scores are stored on this browser until you clear them or your site data. No account or cloud synchronization.</p><div class="statline history-stats"><div><strong>'+history.length+'</strong><small>Attempts</small></div><div><strong>'+best+'%</strong><small>Best score</small></div><div><strong>'+esc(history[0].percent)+'%</strong><small>Latest score</small></div></div><div class="history-table" tabindex="0" role="region" aria-label="All saved exam scores"><table><thead><tr><th>Candidate</th><th>Date</th><th>Status</th><th>Time taken</th><th>Score</th></tr></thead><tbody>'+history.map(h=>'<tr><td>'+esc(h.candidate||'—')+'</td><td>'+esc(new Date(h.date).toLocaleString())+'</td><td>'+esc(h.reason==='early'?'Ended early':h.reason==='time'?'Timed out':'Submitted')+'</td><td>'+esc(Number.isFinite(h.elapsed)?fmt(h.elapsed):'—')+'</td><td>'+esc(h.correct)+'/'+esc(h.total)+' · '+esc(h.percent)+'%</td></tr>').join('')+'</tbody></table></div></section>';
}
function renderHome(){
 top.className='mast-right';top.textContent='INDEPENDENT LEARNING LAB';
 const resume=s&&s.view!=='results'&&E.remaining(s)>0;
 main.innerHTML='<section class="hero home-hero"><div class="eyebrow">THE CLOUD ARCHITECT COLLECTION · SAA-C03</div><h1>Design with confidence.</h1><p>Build your AWS architecture foundations, then challenge yourself in a realistic timed practice environment. No account required.</p><div class="row hero-actions"><button class="btn gold" id="open-study">Explore study material →</button><button class="btn hero-outline" id="open-entry">Take practice test →</button></div><div class="metrics"><div><strong>12</strong><small>Study modules</small></div><div><strong>65</strong><small>Questions per exam</small></div><div><strong>140m</strong><small>Extended practice timer</small></div></div></section>'
 +(resume?'<section class="panel resume row between"><div><strong>Continue your saved exam</strong><div class="subtle">'+fmt(E.remaining(s))+' remaining</div></div><button class="btn primary" id="resume">Resume examination</button></section>':s&&s.view==='results'?'<section class="panel resume row between"><div><strong>Your last practice exam</strong><div class="subtle">View your score and review your responses.</div></div><button class="btn" id="resume">View results</button></section>':'')
 +'<div class="section-head"><div><div class="eyebrow">01 / Learning library</div><h2>Study by topic</h2><p>Service fundamentals, architecture choices and design trade-offs.</p></div></div><div class="study-grid">'+window.STUDIO_STUDY.map((m,i)=>'<button class="panel study-card" data-study="'+i+'"><span class="eyebrow">MODULE '+String(i+1).padStart(2,'0')+'</span><strong>'+esc(m.title)+'</strong><span class="subtle">'+esc(m.description)+'</span><span class="study-link">Read notes →</span></button>').join('')+'</div><section class="panel practice-banner"><div><div class="eyebrow">02 / Examination room</div><h2>Ready to put your knowledge to the test?</h2><p class="subtle">65 randomized questions drawn from 400 original practice items. Flag, revisit, submit and review your answers.</p></div><button class="btn primary" id="bottom-entry">Take practice test →</button></section>'+historyHtml()+'<p class="notice">Independent learning resource. No official exam questions or third-party exam dumps are included. Candidate details and progress remain in this browser.</p>';
 document.getElementById('open-study').onclick=()=>{main.querySelector('.study-grid').scrollIntoView({behavior:'smooth',block:'start'});main.querySelector('[data-study]').focus({preventScroll:true});};
 document.getElementById('open-entry').onclick=renderEntry;
 document.getElementById('bottom-entry').onclick=renderEntry;
 main.querySelectorAll('[data-study]').forEach(b=>b.onclick=()=>renderStudy(Number(b.dataset.study)));
 const resumeBtn=document.getElementById('resume');if(resumeBtn)resumeBtn.onclick=()=>{if(s.view!=='results'&&E.remaining(s)===0)finish('time');else{render();focusMain();}};
 const clear=document.getElementById('clear-history');if(clear)clear.onclick=()=>confirmAction('Clear practice history?','This removes local attempt history.','Clear history',()=>{history=[];write(historyKey,history);renderHome();});
}
function renderStudy(i){
 const m=window.STUDIO_STUDY[i];
 if(!m)return renderHome();
 top.className='mast-right';top.textContent='STUDY LIBRARY';
 main.innerHTML='<div class="row between"><button class="btn ghost" id="study-home">← All study topics</button><span class="subtle">Module '+(i+1)+' of '+window.STUDIO_STUDY.length+'</span></div><section class="hero study-hero"><div class="eyebrow">Architecture notes</div><h1>'+esc(m.title)+'</h1><p>'+esc(m.description)+'</p></section><article class="panel study-content">'+m.html+'</article><div class="row between study-controls"><button class="btn" id="study-prev" '+(i===0?'disabled':'')+'>← Previous topic</button><button class="btn primary" id="study-exam">Take practice test</button><button class="btn" id="study-next" '+(i===window.STUDIO_STUDY.length-1?'disabled':'')+'>Next topic →</button></div>';
 document.getElementById('study-home').onclick=()=>{renderHome();focusMain();};
 document.getElementById('study-prev').onclick=()=>renderStudy(i-1);
 document.getElementById('study-next').onclick=()=>renderStudy(i+1);
 document.getElementById('study-exam').onclick=renderEntry;
 focusMain();
}
function renderEntry(){
 top.className='mast-right';top.textContent='EXAM REGISTRATION';
 main.innerHTML='<button class="btn ghost" id="entry-home">← Back to home</button><section class="panel entry"><div class="eyebrow">Examination registration</div><h2>AWS Solutions Architect – Associate</h2><p class="subtle">65 questions · 140 minutes · No login required</p><form id="entry-form"><label for="candidate">Candidate name</label><input id="candidate" autocomplete="name" maxlength="80" required placeholder="Enter your full name" value="'+esc(candidate)+'"><div class="notice entry-notice">The timer starts only after you select Start exam. You can flag questions, change responses on the review page and review explanations after submission. The timer continues if you leave or refresh.</div><button class="btn primary" type="submit">Start exam →</button></form></section>';
 document.getElementById('entry-home').onclick=()=>{renderHome();focusMain();};
 document.getElementById('entry-form').onsubmit=e=>{e.preventDefault();const name=document.getElementById('candidate').value.trim();if(!name){document.getElementById('candidate').focus();return;}candidate=name;write(candidateKey,name);launch('full',140);};
 focusMain();document.getElementById('candidate').focus();
}
function nav(i){if(!s||s.view==='results')return;if(E.remaining(s)===0){finish('time');return;}s.index=i;s.view='exam';save();renderExam();focusMain();}
function review(){if(!s||s.view==='results')return;if(E.remaining(s)===0){finish('time');return;}s.view='review';filter='all';save();renderReview();focusMain();}
function tileStatus(item){const q=byId.get(item.id);return E.answered(q,s.answers[item.id]);}
function navHtml(){
 const r=E.report(bank,s);
 return '<aside class="panel side" aria-label="Question navigator"><div class="eyebrow">Your progress</div><h2>Question navigator</h2><div class="statline"><div><strong>'+r.complete+'</strong><small>Answered</small></div><div><strong>'+r.unanswered+'</strong><small>Incomplete</small></div><div><strong>'+r.flagged+'</strong><small>Flagged</small></div></div><div class="progress-track" aria-label="'+r.complete+' of '+r.total+' answered"><div class="progress-fill" style="width:'+100*r.complete/r.total+'%"></div></div><div class="qgrid">'+s.items.map((item,i)=>'<button type="button" data-jump="'+i+'" class="qnum'+(tileStatus(item)?' done':'')+(i===s.index?' current':'')+(s.flags[item.id]?' flag':'')+'" aria-label="Question '+(i+1)+(tileStatus(item)?', answered':', incomplete')+(s.flags[item.id]?', flagged':'')+'" '+(i===s.index?'aria-current="step"':'')+'>'+(i+1)+'</button>').join('')+'</div><div class="legend"><span><i class="dot done"></i> Answered</span><span><i class="dot"></i> Incomplete</span><span><i class="dot flag"></i> Flagged</span></div><button class="btn" id="review" style="width:100%">Review exam →</button></aside>';
}
function renderExam(){
 setTop();
 const item=s.items[s.index],q=byId.get(item.id),selected=s.answers[item.id]||[],multi=q.correct.length>1;
 main.innerHTML='<div class="row between" style="margin-bottom:15px"><div class="row"><button class="btn small ghost" id="home">← Home</button><button class="btn small danger" id="exit-exam">End session / Exit</button></div><span class="subtle">'+esc(modeLabel(s.mode))+' · SAA-C03</span></div><div class="exam-layout"><section class="panel question-panel"><div class="row between"><div class="eyebrow">Question '+(s.index+1)+' / '+s.items.length+'</div><button class="btn small '+(s.flags[q.id]?'flagged-btn':'')+'" id="flag" aria-pressed="'+Boolean(s.flags[q.id])+'">'+(s.flags[q.id]?'⚑ Flagged':'⚐ Flag for review')+'</button></div><h1 id="question-title">'+esc(q.prompt)+'</h1><p class="subtle" id="question-instructions">'+(multi?'Select '+q.correct.length+' answers.':'Select one answer.')+' '+(multi?'('+selected.length+'/'+q.correct.length+' selected)':'')+'</p><div class="options" role="group" aria-labelledby="question-title" aria-describedby="question-instructions">'+item.order.map((oi,pos)=>'<label class="option'+(selected.includes(oi)?' selected':'')+'"><input type="'+(multi?'checkbox':'radio')+'" name="answer" value="'+oi+'" '+(selected.includes(oi)?'checked':'')+' '+(multi&&selected.length>=q.correct.length&&!selected.includes(oi)?'disabled':'')+'><span class="letter">'+String.fromCharCode(65+pos)+'.</span><span class="answer-text">'+esc(q.options[oi])+'</span></label>').join('')+'</div><div class="row between actions"><div class="row"><button class="btn" id="prev" '+(s.index===0?'disabled':'')+'>← Previous</button><button class="btn small ghost" id="clear" '+(!selected.length?'disabled':'')+'>Clear answer</button></div><button class="btn primary" id="next">'+(s.index===s.items.length-1?'Review exam →':'Next question →')+'</button></div></section></div>';
 document.getElementById('home').onclick=goHome;
 document.getElementById('exit-exam').onclick=exitExam;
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
 main.innerHTML='<section class="panel review-head"><div class="eyebrow">Final checkpoint</div><h1>Review your exam.</h1><p class="subtle">The clock is still running. Return to any question to change your response. No answers are revealed before submission.</p><div class="statline"><div><strong>'+r.complete+' / '+r.total+'</strong><small>Answered</small></div><div><strong>'+r.unanswered+'</strong><small>Incomplete</small></div><div><strong>'+r.flagged+'</strong><small>Flagged</small></div></div><div class="row between"><div class="row"><button class="btn" id="back-exam">← Return to exam</button><button class="btn danger" id="exit-review">End session / Exit</button></div><button class="btn primary" id="submit">Submit exam</button></div></section><div class="section-head"><h2>Question review</h2>'+filtersHtml([['all','All questions'],['flagged','Flagged'],['incomplete','Incomplete'],['answered','Answered']],filter)+'</div><div class="review-list">'+(s.items.map((item,i)=>({item,i})).filter(({item})=>filter==='all'||(filter==='flagged'&&s.flags[item.id])||(filter==='incomplete'&&!tileStatus(item))||(filter==='answered'&&tileStatus(item))).map(({item,i})=>'<button class="review-item" data-jump="'+i+'"><span class="n">'+String(i+1).padStart(2,'0')+'</span><span>'+esc(byId.get(item.id).prompt)+'</span><span class="status">'+(tileStatus(item)?'Answered':'Incomplete')+(s.flags[item.id]?' · ⚑ Flagged':'')+' →</span></button>').join('')||'<div class="empty">No questions match this filter.</div>')+'</div>';
 document.getElementById('back-exam').onclick=()=>nav(s.index);
 document.getElementById('exit-review').onclick=exitExam;
 document.getElementById('submit').onclick=()=>confirmAction('Submit this exam?','You have '+r.unanswered+' incomplete and '+r.flagged+' flagged questions. Submitting ends this session and reveals the answers.','Submit and view results',()=>finish('submitted'));
 main.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;renderReview();});
 main.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>nav(Number(b.dataset.jump)));
}
function renderResults(){
 setTop();const r=E.report(bank,s),elapsed=Math.max(0,Math.min(s.minutes*60,Math.ceil(((s.finishedAt||Date.now())-s.startedAt)/1000)));
 const weak=Object.entries(r.domains).sort((a,b)=>a[1].correct/a[1].total-b[1].correct/b[1].total)[0];
 main.innerHTML='<section class="hero score-hero"><div class="score-ring" style="--score:'+r.percent+'%"><strong>'+r.percent+'%</strong></div><div><div class="eyebrow">Examination complete</div><h1 style="font-size:clamp(2rem,4vw,3rem)">Your results</h1><p>'+esc(s.candidate||candidate)+' · '+(s.reason==='time'?'Time expired':s.reason==='early'?'Ended early':'Submitted')+'</p><p>Raw practice percentage, not an official AWS scaled score.</p><button class="btn gold" id="review-answers">Review all '+r.total+' answers →</button></div></section><section class="panel result-stats"><div class="statline four-stats"><div><strong>'+r.correct+'</strong><small>Correct</small></div><div><strong>'+(r.complete-r.correct)+'</strong><small>Incorrect</small></div><div><strong>'+r.unanswered+'</strong><small>Incomplete</small></div><div><strong>'+fmt(elapsed)+'</strong><small>Time taken</small></div></div></section><div class="section-head"><h2>Domain performance</h2></div><section class="panel">'+Object.entries(r.domains).map(([d,v])=>'<div class="domain-row"><div class="row between"><strong>'+esc(labels[d])+'</strong><span>'+v.correct+' / '+v.total+'</span></div><div class="progress-track"><div class="progress-fill" style="width:'+100*v.correct/v.total+'%"></div></div></div>').join('')+'</section>'+(weak?'<section class="panel practice-banner"><div><div class="eyebrow">Suggested revision</div><h2>'+esc(labels[weak[0]])+'</h2><p class="subtle">Your lowest-scoring domain in this attempt. Review its concepts and missed answers.</p></div><button class="btn" id="revision-home">Study topics</button></section>':'')+'<div class="row between study-controls"><button class="btn" id="dashboard">Return home</button><button class="btn primary" id="retake">New practice test →</button></div>';
 document.getElementById('review-answers').onclick=()=>{resultFilter='all';renderAnswerReview();focusMain();};
 document.getElementById('dashboard').onclick=()=>{renderHome();focusMain();};
 document.getElementById('retake').onclick=renderEntry;
 const revision=document.getElementById('revision-home');if(revision)revision.onclick=()=>{renderHome();focusMain();};
}
function renderAnswerReview(){
 if(!s||s.view!=='results'){renderHome();return;}
 setTop();const r=E.report(bank,s);
 const rows=s.items.map((item,i)=>({item,i,q:byId.get(item.id),a:s.answers[item.id]||[]})).filter(({item,q,a})=>resultFilter==='all'||(resultFilter==='correct'&&E.isCorrect(q,a))||(resultFilter==='incorrect'&&E.answered(q,a)&&!E.isCorrect(q,a))||(resultFilter==='flagged'&&s.flags[item.id])||(resultFilter==='unanswered'&&!E.answered(q,a)));

 main.innerHTML='<div class="row between"><button class="btn ghost" id="back-score">← Back to results</button><button class="btn" id="new-from-review">New practice test</button></div><section class="panel review-head"><div class="eyebrow">Post-exam learning</div><h1>Answer review</h1><p class="subtle">'+esc(s.candidate||candidate)+' · '+r.total+' questions · '+r.correct+' correct</p></section><div class="section-head"><h2>Review responses</h2>'+filtersHtml([['all','All '+r.total],['correct','Correct'],['incorrect','Incorrect'],['flagged','Flagged'],['unanswered','Incomplete']],resultFilter)+'</div>'+ (rows.map(({item,i,q,a})=>'<article class="panel answer-review"><div class="row between"><div class="eyebrow">Question '+(i+1)+' · '+esc(q.domain)+(s.flags[item.id]?' · Flagged':'')+'</div><strong style="color:'+(E.isCorrect(q,a)?'var(--green)':'var(--red)')+'">'+(E.isCorrect(q,a)?'Correct':E.answered(q,a)?'Incorrect':'Incomplete')+'</strong></div><h3>'+esc(q.prompt)+'</h3>'+item.order.map((oi,pos)=>'<div class="choice '+(q.correct.includes(oi)?'correct':a.includes(oi)?'wrong':'')+'">'+String.fromCharCode(65+pos)+'. '+esc(q.options[oi])+(q.correct.includes(oi)?' · Correct answer':'')+(a.includes(oi)?' · Your selection':'')+'</div>').join('')+'<div class="why"><strong>Why:</strong> '+esc(q.explanation)+(q.source?' <a href="'+esc(q.source)+'" target="_blank" rel="noopener noreferrer">AWS exam domain reference ↗</a>':'')+'</div></article>').join('')||'<div class="empty">No questions match this filter.</div>');
 document.getElementById('back-score').onclick=()=>{renderResults();focusMain();};
 document.getElementById('new-from-review').onclick=renderEntry;
 main.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{resultFilter=b.dataset.filter;renderAnswerReview();});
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
