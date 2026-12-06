(function(){
'use strict';
const bank=window.STUDIO_QUESTIONS,E=window.StudioEngine,byId=new Map(bank.map(q=>[q.id,q]));
const main=document.getElementById('main'),top=document.getElementById('top-status'),dialog=document.getElementById('confirm-dialog'),dialogBody=document.getElementById('dialog-body');
const key='saa-quiz-session-v1',historyKey='saa-quiz-history-v1'; const candidateKey='saa-quiz-candidate-v1',lastKey='saa-quiz-last-membership-v1',seenKey='saa-quiz-seen-v1';
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const labels={Security:'Secure architectures',Resilience:'Resilient architectures',Performance:'High-performing architectures',Cost:'Cost-optimized architectures'};
let s=null,filter='all',resultFilter='all',storageOK=true,currentRoute='home';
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
function showHome(){
 top.className='mast-right';top.textContent='INDEPENDENT LEARNING LAB';
 const resume=s&&s.view!=='results'&&E.remaining(s)>0;
 main.innerHTML='<section class="hero home-hero"><div class="eyebrow">THE CLOUD ARCHITECT COLLECTION · SAA-C03</div><h1>Design with confidence.</h1><p>Build your AWS architecture foundations, then challenge yourself in a realistic timed practice environment. No account required.</p><div class="row hero-actions"><button class="btn gold" id="open-study">Explore study material →</button><button class="btn hero-outline" id="open-entry">Take practice test →</button></div><div class="metrics"><div><strong>12</strong><small>Study modules</small></div><div><strong>65</strong><small>Questions per exam</small></div><div><strong>140m</strong><small>Extended practice timer</small></div></div></section>'
 +(resume?'<section class="panel resume row between"><div><strong>Continue your saved exam</strong><div class="subtle">'+fmt(E.remaining(s))+' remaining</div></div><button class="btn primary" id="resume">Resume examination</button></section>':s&&s.view==='results'?'<section class="panel resume row between"><div><strong>Your last practice exam</strong><div class="subtle">View your score and review your responses.</div></div><button class="btn" id="resume">View results</button></section>':'')
 +'<div class="home-quick"><a href="#path">Learning path <span>28-day checklist →</span></a><a href="#architecture">Architecture <span>Design patterns →</span></a><a href="#labs">Labs <span>Hands-on practice →</span></a><a href="#revision">Revision <span>Service comparisons →</span></a><a href="#schedule">Schedule an exam <span>Official booking walkthrough →</span></a></div><div class="section-head"><div><div class="eyebrow">01 / Learning library</div><h2>Study by topic</h2><p>Service fundamentals, architecture choices and design trade-offs.</p></div></div><div class="study-grid">'+window.STUDIO_STUDY.map((m,i)=>'<button class="panel study-card" data-study="'+i+'"><span class="eyebrow">MODULE '+String(i+1).padStart(2,'0')+'</span><strong>'+esc(m.title)+'</strong><span class="subtle">'+esc(m.description)+'</span><span class="study-link">Read notes →</span></button>').join('')+'</div><section class="panel practice-banner"><div><div class="eyebrow">02 / Examination room</div><h2>Ready to put your knowledge to the test?</h2><p class="subtle">65 randomized questions drawn from 400 original practice items. Flag, revisit, submit and review your answers.</p></div><button class="btn primary" id="bottom-entry">Take practice test →</button></section>'+historyHtml()+'<p class="notice">Independent learning resource. No official exam questions or third-party exam dumps are included. Candidate details and progress remain in this browser.</p>';
 document.getElementById('open-study').onclick=()=>navigate('study');
 document.getElementById('open-entry').onclick=renderEntry;
 document.getElementById('bottom-entry').onclick=renderEntry;
 main.querySelectorAll('[data-study]').forEach(b=>b.onclick=()=>renderStudy(Number(b.dataset.study)));
 const resumeBtn=document.getElementById('resume');if(resumeBtn)resumeBtn.onclick=()=>{if(s.view!=='results'&&E.remaining(s)===0)finish('time');else{render();focusMain();}};
 bindHistoryClear();
}
function showStudy(i){
 const m=window.STUDIO_STUDY[i];
 if(!m)return renderHome();
 top.className='mast-right';top.textContent='STUDY LIBRARY';
 main.innerHTML='<div class="row between"><button class="btn ghost" id="study-home">← All study topics</button><span class="subtle">Module '+(i+1)+' of '+window.STUDIO_STUDY.length+'</span></div><section class="hero study-hero"><div class="eyebrow">Architecture notes</div><h1>'+esc(m.title)+'</h1><p>'+esc(m.description)+'</p></section><article class="panel study-content">'+m.html+'</article><div class="row between study-controls"><button class="btn" id="study-prev" '+(i===0?'disabled':'')+'>← Previous topic</button><button class="btn primary" id="study-exam">Take practice test</button><button class="btn" id="study-next" '+(i===window.STUDIO_STUDY.length-1?'disabled':'')+'>Next topic →</button></div>';
 document.getElementById('study-home').onclick=()=>navigate('study');
 document.getElementById('study-prev').onclick=()=>renderStudy(i-1);
 document.getElementById('study-next').onclick=()=>renderStudy(i+1);
 document.getElementById('study-exam').onclick=renderEntry;
 focusMain();
}
function showEntry(){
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
function showExam(){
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
function showReview(){
 setTop();const r=E.report(bank,s);
 main.innerHTML='<section class="panel review-head"><div class="eyebrow">Final checkpoint</div><h1>Review your exam.</h1><p class="subtle">The clock is still running. Return to any question to change your response. No answers are revealed before submission.</p><div class="statline"><div><strong>'+r.complete+' / '+r.total+'</strong><small>Answered</small></div><div><strong>'+r.unanswered+'</strong><small>Incomplete</small></div><div><strong>'+r.flagged+'</strong><small>Flagged</small></div></div><div class="row between"><div class="row"><button class="btn" id="back-exam">← Return to exam</button><button class="btn danger" id="exit-review">End session / Exit</button></div><button class="btn primary" id="submit">Submit exam</button></div></section><div class="section-head"><h2>Question review</h2>'+filtersHtml([['all','All questions'],['flagged','Flagged'],['incomplete','Incomplete'],['answered','Answered']],filter)+'</div><div class="review-list">'+(s.items.map((item,i)=>({item,i})).filter(({item})=>filter==='all'||(filter==='flagged'&&s.flags[item.id])||(filter==='incomplete'&&!tileStatus(item))||(filter==='answered'&&tileStatus(item))).map(({item,i})=>'<button class="review-item" data-jump="'+i+'"><span class="n">'+String(i+1).padStart(2,'0')+'</span><span>'+esc(byId.get(item.id).prompt)+'</span><span class="status">'+(tileStatus(item)?'Answered':'Incomplete')+(s.flags[item.id]?' · ⚑ Flagged':'')+' →</span></button>').join('')||'<div class="empty">No questions match this filter.</div>')+'</div>';
 document.getElementById('back-exam').onclick=()=>nav(s.index);
 document.getElementById('exit-review').onclick=exitExam;
 document.getElementById('submit').onclick=()=>confirmAction('Submit this exam?','You have '+r.unanswered+' incomplete and '+r.flagged+' flagged questions. Submitting ends this session and reveals the answers.','Submit and view results',()=>finish('submitted'));
 main.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;renderReview();});
 main.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>nav(Number(b.dataset.jump)));
}
function showResults(){
 setTop();const r=E.report(bank,s),elapsed=Math.max(0,Math.min(s.minutes*60,Math.ceil(((s.finishedAt||Date.now())-s.startedAt)/1000)));
 const weak=Object.entries(r.domains).sort((a,b)=>a[1].correct/a[1].total-b[1].correct/b[1].total)[0];
 main.innerHTML='<section class="hero score-hero"><div class="score-ring" style="--score:'+r.percent+'%"><strong>'+r.percent+'%</strong></div><div><div class="eyebrow">Examination complete</div><h1 style="font-size:clamp(2rem,4vw,3rem)">Your results</h1><p>'+esc(s.candidate||candidate)+' · '+(s.reason==='time'?'Time expired':s.reason==='early'?'Ended early':'Submitted')+'</p><p>Raw practice percentage, not an official AWS scaled score.</p><button class="btn gold" id="review-answers">Review all '+r.total+' answers →</button></div></section><section class="panel result-stats"><div class="statline four-stats"><div><strong>'+r.correct+'</strong><small>Correct</small></div><div><strong>'+(r.complete-r.correct)+'</strong><small>Incorrect</small></div><div><strong>'+r.unanswered+'</strong><small>Incomplete</small></div><div><strong>'+fmt(elapsed)+'</strong><small>Time taken</small></div></div></section><div class="section-head"><h2>Domain performance</h2></div><section class="panel">'+Object.entries(r.domains).map(([d,v])=>'<div class="domain-row"><div class="row between"><strong>'+esc(labels[d])+'</strong><span>'+v.correct+' / '+v.total+'</span></div><div class="progress-track"><div class="progress-fill" style="width:'+100*v.correct/v.total+'%"></div></div></div>').join('')+'</section>'+(weak?'<section class="panel practice-banner"><div><div class="eyebrow">Suggested revision</div><h2>'+esc(labels[weak[0]])+'</h2><p class="subtle">Your lowest-scoring domain in this attempt. Review its concepts and missed answers.</p></div><button class="btn" id="revision-home">Study topics</button></section>':'')+'<div class="row between study-controls"><button class="btn" id="dashboard">Return home</button><button class="btn primary" id="retake">New practice test →</button></div>';
 document.getElementById('review-answers').onclick=()=>{resultFilter='all';renderAnswerReview();focusMain();};
 document.getElementById('dashboard').onclick=()=>{renderHome();focusMain();};
 document.getElementById('retake').onclick=renderEntry;
 const revision=document.getElementById('revision-home');if(revision)revision.onclick=()=>{renderHome();focusMain();};
}
function showAnswerReview(){
 if(!s||s.view!=='results'){renderHome();return;}
 setTop();const r=E.report(bank,s);
 const rows=s.items.map((item,i)=>({item,i,q:byId.get(item.id),a:s.answers[item.id]||[]})).filter(({item,q,a})=>resultFilter==='all'||(resultFilter==='correct'&&E.isCorrect(q,a))||(resultFilter==='incorrect'&&E.answered(q,a)&&!E.isCorrect(q,a))||(resultFilter==='flagged'&&s.flags[item.id])||(resultFilter==='unanswered'&&!E.answered(q,a)));

 main.innerHTML='<div class="row between"><button class="btn ghost" id="back-score">← Back to results</button><button class="btn" id="new-from-review">New practice test</button></div><section class="panel review-head"><div class="eyebrow">Post-exam learning</div><h1>Answer review</h1><p class="subtle">'+esc(s.candidate||candidate)+' · '+r.total+' questions · '+r.correct+' correct</p></section><div class="section-head"><h2>Review responses</h2>'+filtersHtml([['all','All '+r.total],['correct','Correct'],['incorrect','Incorrect'],['flagged','Flagged'],['unanswered','Incomplete']],resultFilter)+'</div>'+ (rows.map(({item,i,q,a})=>'<article class="panel answer-review"><div class="row between"><div class="eyebrow">Question '+(i+1)+' · '+esc(q.domain)+(s.flags[item.id]?' · Flagged':'')+'</div><strong style="color:'+(E.isCorrect(q,a)?'var(--green)':'var(--red)')+'">'+(E.isCorrect(q,a)?'Correct':E.answered(q,a)?'Incorrect':'Incomplete')+'</strong></div><h3>'+esc(q.prompt)+'</h3>'+item.order.map((oi,pos)=>'<div class="choice '+(q.correct.includes(oi)?'correct':a.includes(oi)?'wrong':'')+'">'+String.fromCharCode(65+pos)+'. '+esc(q.options[oi])+(q.correct.includes(oi)?' · Correct answer':'')+(a.includes(oi)?' · Your selection':'')+'</div>').join('')+'<div class="why"><strong>Why:</strong> '+esc(q.explanation)+(q.source?' <a href="'+esc(q.source)+'" target="_blank" rel="noopener noreferrer">AWS exam domain reference ↗</a>':'')+'</div></article>').join('')||'<div class="empty">No questions match this filter.</div>');
 document.getElementById('back-score').onclick=()=>{renderResults();focusMain();};
 document.getElementById('new-from-review').onclick=renderEntry;
 main.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{resultFilter=b.dataset.filter;renderAnswerReview();});
}
function render(){if(!s)renderHome();else if(s.view==='exam')renderExam();else if(s.view==='review')renderReview();else renderResults();}
function bindHistoryClear(){const clear=document.getElementById('clear-history');if(clear)clear.onclick=()=>confirmAction('Clear practice history?','This removes saved score summaries from this browser.','Clear history',()=>{history=[];write(historyKey,history);applyRoute(currentRoute);});}
const learning=window.STUDIO_LEARNING;
const navLabels={home:'Home',study:'Study topics',path:'Learning path',architecture:'Architecture',labs:'Labs',revision:'Revision',practice:'Practice exam',history:'Score history',schedule:'Schedule an exam',resources:'Resources'};
const slugRoute=()=>decodeURIComponent(window.location.hash.slice(1)||'home');
function updateNav(){
 const nav=document.getElementById('site-nav');if(!nav)return;
 const root=currentRoute.split('/')[0],active=['exam','review','results','answers'].includes(root)?'practice':root;
 nav.innerHTML=Object.entries(navLabels).map(([id,label])=>'<a href="#'+id+'"'+(active===id?' aria-current="page"':'')+'>'+esc(label)+'</a>').join('');
 nav.querySelectorAll('a').forEach(link=>link.onclick=e=>{e.preventDefault();navigate(link.getAttribute('href').slice(1));});
}
function header(title,description,label){top.className='mast-right';top.textContent=label||'LEARNING LIBRARY';return '<section class="hero study-hero"><div class="eyebrow">SAA-C03 · Learning studio</div><h1>'+esc(title)+'</h1><p>'+esc(description)+'</p></section>';}
function studyGrid(){return '<div class="study-grid">'+window.STUDIO_STUDY.map((m,i)=>'<a href="#study/'+i+'" class="panel study-card"><span class="eyebrow">MODULE '+String(i+1).padStart(2,'0')+'</span><strong>'+esc(m.title)+'</strong><span class="subtle">'+esc(m.description)+'</span><span class="study-link">Read notes →</span></a>').join('')+'</div>';}
function showLibrary(){main.innerHTML=header('Study by topic','Twelve modules, with expanded design reasoning, service comparisons and applied exercises.','STUDY LIBRARY')+studyGrid();}
function showPath(){
 const checked=new Set(read('saa-learning-progress-v1',[]));const total=learning.plan.reduce((n,w)=>n+w[1].length,0);
 main.innerHTML=header('Your 28-day learning path','A suggested four-week plan. Learn, compare, draw, validate and review at your own pace.','LEARNING PATH')+'<section class="panel path-progress"><div class="row between"><strong id="path-count">'+checked.size+' / '+total+' days complete</strong><button class="btn small" id="path-reset">Reset checklist</button></div><div class="progress-track"><div class="progress-fill" id="path-fill" style="width:'+100*checked.size/total+'%"></div></div><p class="subtle">Your checklist is stored only in this browser. Mark a day when you have completed the work.</p></section>'+learning.plan.map(([week,days],wi)=>'<section class="panel path-week"><h2>'+esc(week)+'</h2>'+days.map(([title,task,slug],di)=>{const id=wi*7+di+1,idx=window.STUDIO_STUDY.findIndex(m=>m.slug===slug);return '<div class="path-day"><input type="checkbox" aria-label="Complete day '+id+'" data-day="'+id+'" '+(checked.has(id)?'checked':'')+'><div><strong>Day '+id+' · '+esc(title)+'</strong><p>'+esc(task)+'</p><a href="#study/'+idx+'">Open related notes →</a></div></div>';}).join('')+'</section>').join('')+'<details class="panel study-content"><summary>Original roadmap coverage checklist</summary>'+learning.roadmap+'</details>';
 main.querySelectorAll('[data-day]').forEach(input=>input.onchange=()=>{const id=Number(input.dataset.day);if(input.checked)checked.add(id);else checked.delete(id);write('saa-learning-progress-v1',[...checked]);document.getElementById('path-count').textContent=checked.size+' / '+total+' days complete';document.getElementById('path-fill').style.width=100*checked.size/total+'%';});
 document.getElementById('path-reset').onclick=()=>confirmAction('Reset learning checklist?','This clears the completed-day markers in this browser.','Reset checklist',()=>{remove('saa-learning-progress-v1');showPath();});
}
function showArchitecture(){main.innerHTML=header('Architecture patterns','Trace how AWS services interact, where failures can occur, and what controls matter.','ARCHITECTURE')+learning.patterns.map(([title,steps,detail],i)=>'<section class="panel pattern"><div class="eyebrow">Pattern '+(i+1)+'</div><h2>'+esc(title)+'</h2><div class="architecture-flow">'+steps.map((step,j)=>'<span class="architecture-node">'+esc(step)+'</span>'+(j<steps.length-1?'<span class="architecture-arrow" aria-hidden="true">→</span>':'')).join('')+'</div><p>'+esc(detail)+'</p></section>').join('')+'<details class="panel study-content"><summary>Original architecture definitions from the roadmap</summary>'+learning.architecture+'</details>';}
function showDocument(type,title,description){main.innerHTML=header(title,description,navLabels[type].toUpperCase())+'<article class="panel study-content">'+learning[type]+'</article><div class="row between study-controls"><a class="btn" href="#study">Study topics</a><a class="btn primary" href="#practice">Take practice test →</a></div>';}
function showSchedule(){
 const steps=[
 ['Open the official Pearson VUE AWS page','Go to Pearson VUE, then scroll below the AWS certification banner until you see the exam scheduling panel.','Continue to log in','https://www.pearsonvue.com/us/en/aws.html','pearson'],
 ['Sign in to AWS Training and Certification','On the official AWS sign-in screen, enter the email associated with your existing certification account or select your usual sign-in provider. If you are new, follow the account creation instructions. Keep your legal name consistent with your required identification.','Continue with your usual account',null,'signin'],
 ['Find exam registration','In the certification portal, expand Exam Registration in the left sidebar and choose Schedule an exam. On a smaller screen, open the menu first.','Exam Registration → Schedule an exam',null,'registration'],
 ['Choose the correct certification','Scroll through the Associate certification cards. Find AWS Certified Solutions Architect – Associate, exam code SAA-C03. Check the code before clicking Schedule.','SAA-C03 → Schedule',null,'examcard'],
 ['Choose how to take the exam','Follow the Pearson VUE booking prompts. Select a testing center or online-proctored delivery if available for your location and exam. Choose your exam language and review the applicable policies.','Choose delivery method',null,null],
 ['Choose your appointment','Select an available date and time. Confirm the time zone, location or online testing requirements. For online testing, use the official system test and check the room and identification rules.','Review appointment details',null,null],
 ['Review payment and confirm','Check the exam name, price, currency and appointment. Apply an eligible voucher or discount if you have one. Complete payment only on the official booking website and save the confirmation email.','Confirm booking',null,null]
 ];
 const preview=(kind)=>kind==='pearson'?'<div class="schedule-mock"><div class="mock-banner">AWS certification · official booking</div><div class="mock-content"><span>Schedule, reschedule or cancel an exam</span><span class="mock-target">Continue to log in →</span></div></div>':kind==='signin'?'<div class="schedule-mock"><div class="mock-banner">Official AWS sign-in</div><div class="mock-content"><strong>Sign in or create account</strong><div class="mock-field">Email address</div><span class="mock-target">Continue →</span><small>Or use your usual identity provider</small></div></div>':kind==='registration'?'<div class="schedule-mock"><div class="mock-banner">Certification portal</div><div class="mock-content"><span>Exam Registration ▾</span><span class="mock-target">Schedule an exam →</span><small>Exam accommodations</small></div></div>':kind==='examcard'?'<div class="schedule-mock"><div class="mock-banner">Associate</div><div class="mock-content"><strong>AWS Certified Solutions Architect – Associate</strong><span>SAA-C03</span><span class="mock-target">Schedule →</span></div></div>':'';
 main.innerHTML=header('How to schedule your AWS exam','A simple guide from the Pearson VUE booking page to your confirmed SAA-C03 appointment.','EXAM SCHEDULING')+'<section class="panel schedule-intro"><div><h2>Ready to book the real exam?</h2><p class="subtle">This independent learning site does not collect AWS credentials, accept exam payments, or book appointments. All registration takes place on official AWS and Pearson VUE websites.</p></div><a class="btn primary" href="https://www.pearsonvue.com/us/en/aws.html" target="_blank" rel="noopener noreferrer">Open official booking website ↗</a></section><div class="section-head"><h2>Step-by-step instructions</h2><span class="subtle">7 simple steps</span></div>'+steps.map(([title,description,target,url,kind],i)=>'<section class="panel schedule-step"><div class="step-number">'+(i+1)+'</div><div class="step-body"><h2>'+esc(title)+'</h2><p>'+esc(description)+'</p>'+(url?'<a class="btn primary" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">Open Pearson VUE ↗</a>':'<span class="step-action">Look for: '+esc(target)+'</span>')+'</div>'+ (kind?'<div class="step-preview">'+preview(kind)+'<small>Illustrative guide · not an official login or booking form</small></div>':'')+'</section>').join('')+'<section class="panel study-content"><h2>Before your exam</h2><ul><li>Check the current exam guide and official identification requirements.</li><li>For online testing, complete the official system test on the computer and network you will use.</li><li>For a test center, verify the address and arrival instructions in your confirmation.</li><li>Request any needed accommodations before scheduling, following the official policy.</li><li>For changes, return to your certification account or Pearson VUE. Check the cancellation and rescheduling deadline before making changes.</li></ul><h2>Official links</h2><ul><li><a href="https://aws.amazon.com/certification/certification-prep/testing/" target="_blank" rel="noopener noreferrer">AWS scheduling instructions</a></li><li><a href="https://aws.amazon.com/certification/policies/before-testing/" target="_blank" rel="noopener noreferrer">Before-testing policies and ID requirements</a></li><li><a href="https://aws.amazon.com/certification/certified-solutions-architect-associate/" target="_blank" rel="noopener noreferrer">SAA certification details</a></li><li><a href="https://www.pearsonvue.com/us/en/aws.html" target="_blank" rel="noopener noreferrer">Pearson VUE AWS help, test centers and online testing resources</a></li></ul><p class="subtle">Guide based on supplied booking screenshots and official instructions. Provider screens and appointment options may change.</p></section><div class="row study-controls"><a class="btn" href="#home">← Home</a><a class="btn primary" href="#practice">Practice before booking →</a></div>';
}
function showResources(){main.innerHTML=header('Official learning resources','Use these references to validate architecture decisions and review current service capabilities.','RESOURCES')+'<div class="study-grid">'+learning.resources.map(([title,url,description])=>'<a class="panel study-card" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer"><strong>'+esc(title)+'</strong><span class="subtle">'+esc(description)+'</span><span class="study-link">Open resource ↗</span></a>').join('')+'</div>';}
function showHistory(){main.innerHTML=header('Practice history','Your completed scores are stored locally in this browser.','SCORE HISTORY')+historyHtml()+'<div class="row study-controls"><a class="btn primary" href="#practice">Take a new practice test →</a></div>';bindHistoryClear();}
function applyRoute(route){
 let parts=route.split('/'),root=parts[0],index=Number(parts[1]);
 if(!navLabels[root]&&!['exam','review','results','answers'].includes(root))route='home',root='home';
 if(root==='study'&&parts.length>1&&(!Number.isInteger(index)||index<0||index>=window.STUDIO_STUDY.length))route='study',root='study',parts=['study'];
 if(root==='exam'||root==='review'){
  if(!s||s.view==='results'){route=s&&s.view==='results'?'results':'practice';root=route;}
  else if(E.remaining(s)===0){finish('time');return;}
  else{if(root==='exam'&&Number.isInteger(index)&&index>=0&&index<s.items.length)s.index=index;s.view=root;save();}
 }
 if((root==='results'||root==='answers')&&(!s||s.view!=='results')){route='home';root='home';}
 currentRoute=route;
 if(slugRoute()!==route)window.history.replaceState(null,'','#'+route);
 updateNav();
 if(root==='home')showHome();
 else if(root==='study')parts.length>1?showStudy(index):showLibrary();
 else if(root==='path')showPath();
 else if(root==='architecture')showArchitecture();
 else if(root==='labs')showDocument('labs','Hands-on labs','Build small sandbox exercises, validate outcomes and clean up billable resources.');
 else if(root==='revision')showDocument('revision','Revision and service comparisons','Use the original quick reference and self-check prompts to compare AWS services.');
 else if(root==='resources')showResources();
 else if(root==='schedule')showSchedule();
 else if(root==='history')showHistory();
 else if(root==='practice')showEntry();
 else if(root==='exam')showExam();
 else if(root==='review')showReview();
 else if(root==='results')showResults();
 else if(root==='answers')showAnswerReview();
}
function navigate(route){
 if(slugRoute()!==route)window.history.pushState(null,'','#'+route);
 applyRoute(route);focusMain();
}
function renderHome(){navigate('home');}
function renderStudy(i){navigate('study/'+i);}
function renderEntry(){navigate('practice');}
function renderExam(){navigate('exam/'+s.index);}
function renderReview(){navigate('review');}
function renderResults(){navigate('results');}
function renderAnswerReview(){navigate('answers');}
function restoreRoute(){if(slugRoute()!==currentRoute){applyRoute(slugRoute());focusMain();}}
window.addEventListener('popstate',restoreRoute);
window.addEventListener('hashchange',restoreRoute);
function tick(){
 if(!s||s.view==='results')return;
 const remaining=E.remaining(s);if(remaining===0){finish('time');return;}
 const clock=document.getElementById('clock');if(clock){clock.textContent=fmt(remaining);top.classList.toggle('urgent',remaining<=300);}
}
if(s&&s.view!=='results'&&E.remaining(s)===0)finish('time');else applyRoute(slugRoute());
setInterval(tick,250);
if(!storageOK){const note=document.createElement('p');note.className='notice';note.textContent='Browser storage is unavailable. Your session may not survive a page refresh.';main.prepend(note);}
})();
