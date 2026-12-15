/* The study app owns topik-moi-ngay-v1. This companion never writes to it. */
window.createTopikEngine = function ({study,today,toast}) {
  const {bank,index,quizzes,official,topics}=createTopikCatalog();
  const KEY='topik_companion_v1', DAY=86400000;
  const empty=()=>({schema:1,attempts:[],history:[],seen:{},mistakes:{},daily:{},imports:{},drafts:{},selfRatings:{},extraQuestions:{},session:null,writingSession:null});
  const get=id=>index.get(id);
  const prompt=id=>TOPIK_DATA.writing.find(w=>w.id===id);
  const isMap=o=>o&&typeof o==='object'&&!Array.isArray(o);
  const option=v=>Number.isInteger(v)&&v>=0&&v<=3;
  const validTime=t=>Number.isFinite(t)&&t>=0&&t<8640000000000000;
  function validate(data){
    const fail=()=>{throw new Error('Dữ liệu thi thử hoặc sổ câu sai không hợp lệ.');};
    if(!isMap(data)||data.schema!==1||!Array.isArray(data.attempts)||!Array.isArray(data.history))fail();
    const x={...empty(),...data};
    for(const k of ['seen','mistakes','daily','imports','drafts','selfRatings','extraQuestions'])if(!isMap(x[k]))fail();
    for(const [id,q] of Object.entries(x.extraQuestions)){
      if(!/^ext-[\w:.-]+$/.test(id)||id!==q.id||!Array.isArray(q.choices)||q.choices.length!==4||!option(q.answer)||!['read','listen'].includes(q.skill))fail();
      x.extraQuestions[id]={id,choices:q.choices.map(String),answer:q.answer,skill:q.skill,topic:String(q.topic),stem:String(q.stem),audio:String(q.audio||''),passage:String(q.passage||''),explain:String(q.explain||''),group:id,source:'Bài đã nhập'};
    }
    const known=id=>typeof id==='string'&&(id.startsWith('ext-')?Object.hasOwn(x.extraQuestions,id):index.has(id));
    for(const [id,m] of Object.entries(x.mistakes))if(!known(id)||!Number.isInteger(m.streak)||m.streak<0||m.streak>4||!Number.isInteger(m.wrongCount)||typeof m.mastered!=='boolean'||(!m.mastered&&!validTime(m.nextDue)))fail();
    for(const [id,r] of Object.entries(x.seen))if(!known(id)||!validTime(r.last)||!Number.isInteger(r.count)||!Number.isInteger(r.correctCount))fail();
    for(const a of x.attempts)if(!known(a.id)||!validTime(a.at)||typeof a.correct!=='boolean')fail();
    for(const r of x.history)if(!Array.isArray(r.items)||!validTime(r.at)||!Number.isFinite(r.score)||r.items.some(it=>!known(it.id)||!(it.chosen===null||option(it.chosen)))||r.writes&&(!Array.isArray(r.writes)||r.writes.some(w=>!prompt(w.id)||typeof w.text!=='string'||!Array.isArray(w.ratings)||w.ratings.length!==4||w.ratings.some(v=>!Number.isInteger(v)||v<0||v>5))))fail();
    for(const r of Object.values(x.daily))if(!Number.isFinite(r.score)||!validTime(r.at))fail();
    for(const [id,text] of Object.entries(x.drafts))if(!prompt(id)||typeof text!=='string')fail();
    for(const [id,r] of Object.entries(x.selfRatings))if(!prompt(id)||!isMap(r)||Object.values(r).some(v=>!Number.isInteger(v)||v<0||v>5))fail();
    const s=x.session;
    if(s&&(!Array.isArray(s.qids)||!s.qids.length||!s.qids.every(id=>known(id)&&Array.isArray(s.orders?.[id])&&s.orders[id].length===4&&s.orders[id].every(option)&&new Set(s.orders[id]).size===4)||!Number.isInteger(s.idx)||!s.qids[s.idx]||!isMap(s.answers)||!Object.values(s.answers).every(option)||!validTime(s.startedAt)||!Number.isFinite(s.durationSec)))fail();
    const w=x.writingSession;
    if(w&&(!Array.isArray(w.ids)||!w.ids.every(prompt)||!w.ids[w.idx]||!Number.isInteger(w.idx)||![1,2,3].includes(w.level)))fail();
    return x;
  }
  let db=empty(),blocked=false,saved=true;
  function use(x){
    for(const id of index.keys())if(id.startsWith('ext-'))index.delete(id);
    Object.values(x.extraQuestions).forEach(q=>index.set(q.id,q));
    db=x;
  }
  try{const raw=localStorage.getItem(KEY); if(raw)use(validate(JSON.parse(raw)));}catch{blocked=true;saved=false;}
  function save(){
    try{if(blocked)throw Error();localStorage.setItem(KEY,JSON.stringify(db));saved=true;}
    catch{if(saved)toast('Chưa lưu được bài. Hãy xuất bản sao trong Sổ học.');saved=false;}
    return saved;
  }
  function restore(data){
    const x=validate(data);
    localStorage.setItem(KEY,JSON.stringify(x));
    use(x);blocked=false;saved=true;
  }
  function reload(raw){use(validate(JSON.parse(raw)));blocked=false;saved=true;}
  const active=()=>Object.values(db.mistakes).filter(m=>!m.mastered);
  const byDue=(a,b)=>a.nextDue-b.nextDue||b.wrongCount-a.wrongCount;
  const due=()=>active().filter(m=>m.nextDue<=Date.now()).sort(byDue);
  const scheduled=(at,days)=>Math.floor((at+9*3600000)/DAY)*DAY-9*3600000+days*DAY;
  function record(q,choice,kind,at=Date.now(),day=null){
    const id=q.id,correct=choice===q.answer,seen=db.seen[id]??={count:0,last:0,correctCount:0};
    seen.last=Math.max(seen.last,at);seen.count++;if(correct)seen.correctCount++;
    db.attempts.push({id,skill:q.skill,topic:q.topic,correct,chosen:choice,at,kind,day});
    let m=db.mistakes[id];
    if(!correct){
      m??={id,wrongCount:0,firstWrong:at};
      m.wrongCount++;
      if(!m.lastWrong||at>=Math.max(m.lastWrong,m.lastCorrect||0)){
        Object.assign(m,{id,streak:0,mastered:false,lastWrong:at,lastChoice:choice,nextDue:at});
      }
      db.mistakes[id]=m;
    }else if(m&&!m.mastered&&at>=m.nextDue){
      m.lastCorrect=at;m.streak++;m.mastered=m.streak>=4;
      m.nextDue=m.mastered?null:scheduled(at,[1,3,7][m.streak-1]);
    }
    return {id,chosen:choice??null,correct};
  }
  function trim(){
    db.attempts=db.attempts.sort((a,b)=>a.at-b.at).slice(-2500);
    db.history=db.history.slice(0,120);
  }
  function paperResult(key,numbers){
    const parts=key.split(':'),pair=parts.slice(-2).join(':'),day=parts.at(-3);
    const responses=study().paperResponses[key]||{};
    const graded=numbers.map(n=>official.get(pair+':'+n)).filter(Boolean);
    if(!graded.length)return false;
    const marker='paper:'+key,signature=graded.map(q=>q.paper.n+'='+(responses[q.paper.n]||0)).join(',');
    if(db.imports[marker]===signature)return false;
    for(const q of graded){
      const v=responses[q.paper.n];
      record(q,v?v-1:null,'paper',Date.now(),day);
    }
    db.imports[marker]=signature;return true;
  }
  function gradePaper(key,numbers){
    if(paperResult(key,numbers)){trim();save();}
  }
  function gradeQuiz(key,r,day){
    if(!r||Date.parse(db.imports[key])>=Date.parse(r.at)||!quizzes.has(key))return false;
    for(const q of quizzes.get(key))record(q,r.answers[q.local],'lesson',Date.parse(r.at),day);
    db.imports[key]=r.at;return true;
  }
  function onQuiz(key,r,day){
    if(gradeQuiz(key,r,day)){trim();save();}
  }
  function sync(){
    // Only scored snapshots count. Old drafts and manually typed notes remain untouched.
    const s=study();let changed=false;
    for(const err of s.errors){
      const q=get(err.id);if(!q?.key||db.imports[q.key]||db.seen[q.id])continue;
      const r=s.results[q.key];
      if(r&&r.answers[q.local]!==q.answer)continue;
      const at=Date.parse(err.date+'T00:00:00+09:00');
      record(q,undefined,'legacy',at);changed=true;
    }
    for(const [key,r] of Object.entries(s.results))if(gradeQuiz(key,r))changed=true;
    for(const [key,done] of Object.entries(s.paperFeedback)){
      if(!done)continue;
      const [kind,pack,did]=key.split(':').reverse(),day=[...PLAN.days,...DAILY.extra].find(d=>d.id===did);
      const step=day?.tasks.flatMap(t=>DAILY.assignments[t.id]||[]).find(t=>t.kind==='paper'&&t.pack===pack&&t.skill===kind);
      const nums=step?Array.from({length:step.to-step.from+1},(_,i)=>i+step.from):Object.keys(s.paperResponses[key]||{}).map(Number);
      if(paperResult(key,nums))changed=true;
    }
    if(changed){trim();save();}
  }
  function stats(list=db.attempts){
    const by=new Map();
    for(const a of list){
      const q=get(a.id);if(!q)continue;
      const t=by.get(q.topic)||{topic:q.topic,skill:q.skill,total:0,correct:0,blank:0,errors:[]};
      t.total++;
      if(a.correct)t.correct++;
      else{if(a.chosen===null)t.blank++;t.errors.push(a);}
      by.set(q.topic,t);
    }
    return [...by.values()].map(t=>({...t,pct:Math.round(t.correct*100/t.total)})).sort((a,b)=>a.pct-b.pct||b.total-a.total);
  }
  const shuffle=list=>{
    const a=list.slice();
    for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
    return a;
  };
  // Prefer unseen material, rotate by last use, balance topics, avoid duplicate stimuli.
  function pick(pool,count,prior=[],weight=()=>0,uniqueGroups=false){
    const ids=new Set(prior.map(q=>q.id)),groups=new Set(prior.map(q=>q.group)),freq=new Map();
    const choices=shuffle(pool.filter(q=>!ids.has(q.id))).map(q=>({q,last:db.seen[q.id]?.last||0,rank:weight(q)}));
    const result=[];
    while(result.length<count&&choices.length){
      let best=-1,min=Infinity;
      choices.forEach(({q,last,rank},i)=>{
        if(uniqueGroups&&groups.has(q.group))return;
        const penalty=(groups.has(q.group)?10000:0)+(last?1000+last/1e11:0)+(freq.get(q.topic)||0)*3+rank;
        if(penalty<min){min=penalty;best=i;}
      });
      if(best===-1)break;
      const {q}=choices.splice(best,1)[0];
      result.push(q);groups.add(q.group);freq.set(q.topic,(freq.get(q.topic)||0)+1);
    }
    return result;
  }
  function adaptive(){
    const wanted=new Set(study().profile?.groups||[]);
    const relevant=new Set();
    for(const k of wanted){
      const [skill,n]=k.split('-');
      const guide=({reading:'fr',listening:'fl',writing:'fw'})[skill]+n.padStart(2,'0');
      (topics[guide]||[]).forEach(t=>relevant.add(t));
    }
    const weights=new Map(stats(db.attempts.slice(-400)).map(t=>[t.topic,Math.min(9,t.errors.length)*(100-t.pct)/75]));
    return q=>{
      const m=db.mistakes[q.id],key=q.paper&&q.paper.kind+'-'+(Math.floor((q.paper.n-1)/5)*5+1);
      const correct=db.seen[q.id]?.correctCount||0;
      let priority=m?.mastered?3000:m?.nextDue>Date.now()?1500:!m&&correct>=3?1200:0;
      if(key&&wanted.has(key))priority-=18;
      if(relevant.has(q.topic))priority-=8;
      return priority-(weights.get(q.topic)||0);
    };
  }
  function mock(skill,level,count){
    const weight=adaptive();
    const pool=bank.filter(q=>q.mock&&(!level||q.difficulty===level));
    if(skill!=='mixed')return pick(pool.filter(q=>q.skill===skill),count,[],weight);
    return shuffle([...pick(pool.filter(q=>q.skill==='read'),Math.ceil(count/2),[],weight),...pick(pool.filter(q=>q.skill==='listen'),Math.floor(count/2),[],weight)]);
  }
  function recording(level,count){
    const clips=PAPERS.find(p=>p.id==='A').listening.clips;
    const range=level===1?clips.slice(0,3):level===2?clips.slice(3,6):level===3?clips.slice(6):clips;
    const groups=range.map(c=>Array.from({length:5},(_,i)=>official.get('A:listening:'+(c.from+i))));
    const weight=adaptive();
    const freshness=g=>g.reduce((sum,q)=>sum+(db.seen[q.id]?1000+db.seen[q.id].last/1e11:0)+weight(q),0);
    return shuffle(groups).sort((a,b)=>freshness(a)-freshness(b)).slice(0,count/5).sort((a,b)=>a[0].paper.n-b[0].paper.n).flat();
  }
  function context(day){
    const s=study(),guide=day.focus?.guide,group=FOUNDATION_GUIDES[guide];
    const prefix=day.id==='d10'?'fr':day.id==='d20'?'fl':null;
    const learned=new Set(),keys=new Set(),words=new Set();
    const practiced=new Set(db.attempts.filter(a=>a.day===day.id||(!a.day&&a.at<8e15&&new Date(a.at+9*3600000).toISOString().slice(0,10)===day.date)).map(a=>a.id));
    const relevant=new Set(topics[guide]||[]);
    const included=new Set();
    for(const d of PLAN.days){
      if(!d.focus||prefix&&!d.focus.guide.startsWith(prefix))continue;
      const done=d.tasks.some(t=>s.tasks[t.id]||s.studySteps[t.id+':0'])||
        d.readingIds.some(id=>s.results['reading-'+id])||d.listeningIds.some(id=>s.results['listening-'+id])||
        d.writingIds.some(id=>s.writing[id]?.trim())||Object.keys(s.paperFeedback).some(k=>k.includes(':'+d.id+':')&&s.paperFeedback[k]);
      if(done)learned.add(d.focus.guide);
    }
    if(guide)included.add(guide);
    else if(learned.size)learned.forEach(id=>included.add(id));
    else Object.keys(topics).filter(id=>!prefix||id.startsWith(prefix)).forEach(id=>included.add(id));
    for(const id of included)(topics[id]||[]).forEach(t=>relevant.add(t));
    for(const id of practiced){
      const q=get(id);if(!q||prefix&&q.skill!==(prefix==='fr'?'read':'listen'))continue;
      if(q.key)keys.add(q.key);
      if(q.guide)included.add(q.guide);
      relevant.add(q.topic);
    }
    for(const [k,v] of Object.entries(s.vocab))if(v.lastDate===day.date||v.due<=today()&&!v.known)words.add(k);
    const weak=new Set(stats().filter(t=>t.errors.length&&t.pct<85).map(t=>t.topic));
    return {guide,group,learned,keys,included,relevant,words,weak,practiced};
  }
  function daily(day,count){
    const c=context(day),dueList=due().map(m=>get(m.id)),first=dueList.slice(0,Math.ceil(count*.4));
    const eligible=bank.filter(q=>!q.paper&&!db.mistakes[q.id]&&(c.included.has(q.guide)||c.keys.has(q.key)||c.words.has(q.word)||q.mock&&c.relevant.has(q.topic)));
    const personal=eligible.filter(q=>c.words.has(q.word)||c.keys.has(q.key)||c.included.has(q.guide));
    const weight=adaptive();
    const rank=q=>weight(q)+(c.guide&&q.guide===c.guide?-4:0)+(c.weak.has(q.topic)?-3:0)+(c.included.has(q.guide)?-2:0)+(q.id.startsWith('compose-')&&c.guide?-5:0)+(c.words.has(q.word)?-12:0);
    const direct=pick(personal.filter(q=>!db.seen[q.id]),Math.min(count-first.length,Math.ceil(count*.45)),first,rank,true);
    const chosen=[...first,...direct];
    const rest=pick(eligible.filter(q=>!q.word||!chosen.some(x=>x.group===q.group)),count-chosen.length,chosen,rank,true);
    chosen.push(...rest);
    if(chosen.length<count)chosen.push(...pick(dueList,count-chosen.length,chosen));
    if(chosen.length<count){
      const fallback=bank.filter(q=>!q.paper&&!db.mistakes[q.id]&&(c.learned.has(q.guide)||q.mock&&(!day.focus||(day.focus.skill==='writing'?q.topic==='Ngữ pháp'||q.topic==='Điền ý và từ nối':day.focus.skill.startsWith(q.skill)))));
      chosen.push(...pick(fallback,count-chosen.length,chosen,weight));
    }
    return shuffle(chosen);
  }
  function start(list,kind,title,day=null,seconds=0){
    if(!list.length)return false;
    const orders={};
    list.forEach(q=>orders[q.id]=q.paper?[0,1,2,3]:shuffle([0,1,2,3]));
    db.session={kind,title,day,qids:list.map(q=>q.id),orders,answers:{},idx:0,startedAt:Date.now(),durationSec:seconds};
    save();return true;
  }
  function submit(){
    const s=db.session;if(!s)return;
    const at=Date.now(),items=s.qids.map(id=>record(get(id),s.answers[id]??null,s.kind,at,s.day));
    const correct=items.filter(it=>it.correct).length,total=items.length,score=Math.round(correct*100/total);
    const r={id:'h'+at.toString(36),at,kind:s.kind,title:s.title,score,total,correct,items,day:s.day};
    db.history.unshift(r);if(s.kind==='daily')db.daily[s.day]={at,correct,total,score};
    db.session=null;trim();save();return r;
  }
  function startWriting(type,level,count){
    const ids=[];
    for(let i=0;i<count;i++){
      const n=type==='all'?String(51+i):type;
      const pool=shuffle(TOPIK_DATA.writing.filter(w=>w.number===n&&!ids.includes(w.id)));
      const recency=id=>db.history.find(r=>r.writes?.some(w=>w.id===id))?.at||0;
      pool.sort((a,b)=>recency(a.id)-recency(b.id));
      ids.push(pool[0].id);
    }
    db.writingSession={ids,idx:0,level,startedAt:Date.now(),review:false};save();
  }
  function submitWriting(){
    const s=db.writingSession,at=Date.now();
    const writes=s.ids.map(id=>({id,text:db.drafts[id]||'',ratings:['content','structure','grammar','vocab'].map(k=>db.selfRatings[id]?.[k])}));
    if(writes.some(w=>!w.text.trim()||w.ratings.some(v=>v===undefined)))return;
    const score=Math.round(writes.reduce((sum,w)=>sum+w.ratings.reduce((a,b)=>a+b,0),0)*5/writes.length);
    const r={id:'w'+at.toString(36),title:'Viết · '+s.ids.length+' bài',at,score,kind:'write',items:[],writes,selfAssessment:true};
    db.history.unshift(r);db.writingSession=null;trim();save();return r;
  }
  sync();
  return {get db(){return db;},get saved(){return saved;},save,reload,restore,validate,sync,onQuiz,gradePaper,active,due,get,prompt,stats,context,daily,mock,recording,start,submit,startWriting,submitWriting,
    focus:topic=>pick([...index.values()].filter(q=>q.topic===topic&&(!q.word||q.guide||study().vocab[q.word])&&(!q.paper||db.seen[q.id])),10)};
};
