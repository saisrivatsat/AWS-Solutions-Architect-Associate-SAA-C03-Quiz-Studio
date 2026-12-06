/* Pure session logic; independent of the browser UI. */
(function(root){
'use strict';
function shuffle(items, random=Math.random){
  const a=items.slice();
  for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
  return a;
}
function start(bank,mode,minutes,now=Date.now(),random=Math.random,previous=[],seen=[]){
  const quota={Security:20,Resilience:17,Performance:15,Cost:13};
  let chosen=[];
  const signature=ids=>ids.slice().sort().join('|');
  const prev=signature(previous); const prior=new Set(previous),visited=new Set(seen);
  function select(d,n){const candidates=shuffle(bank.filter(q=>q.domain===d),random);const rank=q=>prior.has(q.id)?2:visited.has(q.id)?1:0; candidates.sort((a,b)=>rank(a)-rank(b)); const picked=[],families=new Set();for(const q of candidates){if(picked.length===n)break;if(q.family&&families.has(q.family))continue;picked.push(q);if(q.family)families.add(q.family);}if(picked.length<n){for(const q of candidates){if(picked.length===n)break;if(!picked.includes(q))picked.push(q);}}return picked; }
  for(let attempt=0;attempt<12;attempt++){
    chosen=shuffle(Object.entries(quota).flatMap(([d,n])=>select(d,n)),random);
    if(signature(chosen.map(q=>q.id))!==prev)break;
  }
  if(signature(chosen.map(q=>q.id))===prev){
    const ids=new Set(chosen.map(q=>q.id));
    const i=chosen.findIndex(q=>bank.some(b=>b.domain===q.domain&&!ids.has(b.id)));
    if(i>=0)chosen[i]=bank.find(b=>b.domain===chosen[i].domain&&!ids.has(b.id));
  }
  if(chosen.length!==65)throw new Error('Insufficient domain coverage');
  return {version:1,mode,minutes,startedAt:now,deadline:now+minutes*60000,index:0,view:'exam',answers:{},flags:{},items:chosen.map(q=>({id:q.id,order:shuffle(q.options.map((_,i)=>i),random)}))};
}
function answered(q,a){return Array.isArray(a)&&a.length===q.correct.length;}
function isCorrect(q,a){return answered(q,a)&&q.correct.every(i=>a.includes(i));}
function remaining(s,now=Date.now()){return Math.max(0,Math.ceil((s.deadline-now)/1000));}
function report(bank,s){
  const byId=new Map(bank.map(q=>[q.id,q]));
  const domains={};let correct=0,complete=0,flagged=0;
  for(const item of s.items){
    const q=byId.get(item.id),a=s.answers[item.id]||[];
    const ok=isCorrect(q,a),done=answered(q,a);
    if(ok)correct++;if(done)complete++;if(s.flags[item.id])flagged++;
    const d=domains[q.domain]||(domains[q.domain]={total:0,correct:0,answered:0});
    d.total++;d.correct+=Number(ok);d.answered+=Number(done);
  }
  return {total:s.items.length,correct,complete,flagged,unanswered:s.items.length-complete,percent:Math.round(100*correct/s.items.length),domains};
}
function valid(bank,s){
  if(!s||s.version!==1||!Array.isArray(s.items)||!s.items.length||!Number.isFinite(s.deadline)||!Number.isFinite(s.startedAt)||!Number.isInteger(s.index)||s.index<0||s.index>=s.items.length||!['exam','review','results'].includes(s.view)||!s.answers||!s.flags)return false;
  const byId=new Map(bank.map(q=>[q.id,q]));
  const ids=new Set();
  return s.items.every(item=>{
    const q=byId.get(item.id);
    if(!q||ids.has(item.id)||!Array.isArray(item.order)||item.order.length!==q.options.length||new Set(item.order).size!==q.options.length||item.order.some(i=>!Number.isInteger(i)||i<0||i>=q.options.length))return false;
    ids.add(item.id);
    const a=s.answers[item.id]||[];
    return Array.isArray(a)&&new Set(a).size===a.length&&a.length<=q.correct.length&&a.every(i=>Number.isInteger(i)&&i>=0&&i<q.options.length);
  });
}
root.StudioEngine={shuffle,start,answered,isCorrect,remaining,report,valid};
})(typeof window==='undefined'?globalThis:window);
