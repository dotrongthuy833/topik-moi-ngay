/* Local-only profile and schedule. Lesson IDs are never renumbered. */
window.TopikPersonal=(()=>{
  const days=PLAN.days,all=[...days,...DAILY.extra],base=days.map(d=>d.tasks.map(t=>t.minutes));
  const defaults={name:'',theme:'system',accent:'indigo',minutes:90,skill:'all',groups:[],start:PLAN.meta.start,exam:PLAN.meta.exam,large:false};
  const names={reading:'Đọc',listening:'Nghe',writing:'Viết',all:'Cân bằng'};
  const palettes={indigo:'Xanh lam',jade:'Xanh ngọc',plum:'Tím',clay:'Cam đất'};
  const themes={system:'Theo thiết bị',light:'Sáng',dark:'Tối'};
  const groupKey=d=>d.focus?d.focus.skill+'-'+d.focus.from:'';
  const groups=Array.from(new Map(all.filter(d=>d.focus).map(d=>[groupKey(d),names[d.focus.skill]+' '+d.focus.from+(d.focus.from!==d.focus.to?'–'+d.focus.to:'')])).entries());
  const validDate=v=>typeof v==='string'&&/^20\d\d-\d\d-\d\d$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v;
  const date=(v,i)=>new Date(Date.parse(v)+i*86400000).toISOString().slice(0,10);
  const fmt=v=>v.split('-').reverse().join('/');
  function profile(raw={}){
    const x={...defaults,...raw};
    const start=validDate(x.start)?x.start:defaults.start;
    return {name:typeof x.name==='string'?x.name.trim().slice(0,36):'',theme:Object.hasOwn(themes,x.theme)?x.theme:'system',
      accent:Object.hasOwn(palettes,x.accent)?x.accent:'indigo',large:x.large===true,minutes:Number.isInteger(x.minutes)&&x.minutes>=15&&x.minutes<=360?x.minutes:90,
      skill:Object.hasOwn(names,x.skill)?x.skill:'all',groups:groups.filter(([id])=>Array.isArray(x.groups)&&x.groups.includes(id)).map(([id])=>id),
      start,exam:validDate(x.exam)&&x.exam>=start?x.exam:date(start,29)};
  }
  const media=window.matchMedia?.('(prefers-color-scheme: dark)');
  function paint(p){
    const el=document.documentElement;
    if(!el)return;
    el.dataset.theme=p.theme==='system'?(media?.matches?'dark':'light'):p.theme;
    el.dataset.accent=p.accent;el.dataset.large=String(p.large);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content',el.dataset.theme==='dark'?'#101a2a':'#f4f6fb');
  }
  function apply(p){
    paint(p);
    PLAN.meta.start=p.start;PLAN.meta.end=date(p.start,28);PLAN.meta.exam=p.exam;
    DAILY.extra.forEach(d=>{d.minutes=d.tasks[0].minutes=Math.min(p.minutes,30);});
    days.forEach((d,i)=>{
      d.date=date(p.start,i);d.label=fmt(d.date).slice(0,5);
      const standard=base[i],total=standard.reduce((a,b)=>a+b,0);
      const budget=Math.max(15,Math.round(p.minutes*Math.min(1,total/90)));
      let left=budget;
      d.tasks.forEach((t,j)=>{
        t.minutes=j===d.tasks.length-1?left:Math.max(1,Math.min(left-(d.tasks.length-1-j),Math.round(standard[j]*budget/total)));
        left-=t.minutes;
      });
      d.minutes=budget;
    });
  }
  function rank(s,engine){
    const p=s.profile,groups=new Set(p.groups),guideTopics=window.topikFocusTopics||{};
    const weak=engine.stats().filter(t=>t.errors.length&&t.pct<85);
    const due=engine.due().map(m=>engine.get(m.id));
    const recommended=all.filter(d=>!d.extra||s.goal===4||groups.has(groupKey(d))).map((d,i)=>{
      const skill=d.focus?.skill,key=groupKey(d),guide=d.focus?.guide,topics=guideTopics[guide]||[];
      const done=d.tasks.filter(t=>s.tasks[t.id]).length,complete=done===d.tasks.length;
      const matches=q=>q&&((guide&&q.guide===guide)||(skill&&q.paper?.kind===skill&&q.paper.n>=d.focus.from&&q.paper.n<=d.focus.to));
      const errors=due.filter(matches).length;
      const trouble=weak.filter(t=>topics.includes(t.topic)).reduce((a,t)=>a+Math.min(8,t.errors.length)*(100-t.pct)/100,0);
      const focus=groups.has(key),target=skill===p.skill;
      let priority=focus?220:0;
      if(target)priority+=90;
      if(errors)priority+=30+Math.min(20,errors*4);
      priority+=Math.min(24,trouble*4);
      if(done&&!complete)priority+=35;
      if(s.studyResume?.day===d.id&&!complete)priority+=25;
      if(s.goal===3&&skill&&d.focus.from<=15)priority+=14;

      if(d.extra&&!focus)priority-=30;
      if(complete)priority-=500;
      const reason=complete?'Đã hoàn thành · ôn lại':errors?errors+' câu sai đến hạn':done?'Đang học':focus?'Nhóm bạn chọn':target?'Kỹ năng ưu tiên':trouble?'Dạng cần củng cố':d.extra?'Luyện nâng cao':'Theo lộ trình';
      return {d,done,complete,priority,reason,i};
    });
    return recommended.sort((a,b)=>b.priority-a.priority||a.i-b.i);
  }
  function init({state,save,engine,esc,icon,render,go,toast,studyPath,today}){
    const s=()=>state(),p=()=>s().profile;
    apply(p());
    media?.addEventListener?.('change',()=>paint(p()));
    const choices=(name,items,value)=>`<select name="${name}">${Object.entries(items).map(([k,t])=>`<option value="${k}" ${k==value?'selected':''}>${esc(t)}</option>`).join('')}</select>`;
    const field=(name,title,items,v)=>`<label class="field"><span>${title}</span>${choices(name,items,v)}</label>`;
    function settings(){
      const v=p();
      return `<form id="my-settings" class="my-settings stack">
        <section class="panel stack"><div><h2>Hồ sơ học tập</h2><p class="muted">Các lựa chọn chỉ lưu trên thiết bị này và trong tệp sao lưu của bạn.</p></div>
        <div class="my-fields"><label class="field"><span>Tên hiển thị</span><input name="name" maxlength="36" placeholder="Tên của bạn" value="${esc(v.name)}" autocomplete="off"></label>
        ${field('goal','Mục tiêu',{3:'TOPIK 3 · Củng cố nền tảng',4:'TOPIK 4 · Thêm nhóm 31–50'},s().goal)}
        <label class="field"><span>Thời gian học mỗi ngày</span><select name="minutes">${[...new Set([15,30,45,60,75,90,120,150,180,210,240,300,360,v.minutes])].sort((a,b)=>a-b).map(m=>`<option value="${m}" ${m===v.minutes?'selected':''}>${m>=60?Math.floor(m/60)+' giờ ':''}${m%60?m%60+' phút':''}</option>`).join('')}</select></label>
        ${field('skill','Kỹ năng ưu tiên',names,v.skill)}
        <label class="field"><span>Bắt đầu chu kỳ 29 ngày</span><input name="start" type="date" value="${v.start}" required min="2000-01-01" max="2099-11-30"></label>
        <label class="field"><span>Ngày thi mục tiêu</span><input name="exam" type="date" value="${v.exam}" required min="2000-01-01" max="2099-12-31"></label></div>
        <div class="my-inline"><button type="button" class="btn soft" data-person="today">Bắt đầu từ hôm nay</button><span class="small muted">Đổi ngày giữ lại bài đã làm và điểm số.</span></div>
        <fieldset class="my-groups"><legend>Nhóm câu ưu tiên</legend><p class="small muted">Có thể chọn nhiều nhóm. Để trống nếu muốn tự động sắp xếp theo lỗi sai.</p>
        <div>${groups.map(([k,title])=>`<label><input type="checkbox" name="groups" value="${k}" ${v.groups.includes(k)?'checked':''}><span>${title}</span></label>`).join('')}</div></fieldset>
        </section>
        <section class="panel stack"><h2>Giao diện</h2><div class="my-fields">${field('theme','Chế độ hiển thị',themes,v.theme)}${field('accent','Màu chủ đạo',palettes,v.accent)}</div>
        <label class="my-inline"><input type="checkbox" name="large" ${v.large?'checked':''}> Chữ lớn khi đọc bài</label></section>
        <div class="my-actions"><button class="btn primary" type="submit">${icon('save',18)}Lưu hồ sơ</button><a href="#/home" class="btn secondary">Hủy</a></div>
        <div class="panel stack"><h2>Học trên nhiều thiết bị</h2><p>Dùng tệp JSON để chuyển hồ sơ, điểm thi, bài viết và lịch ôn. Không có tài khoản hay đồng bộ ngầm.</p><a href="#/notebook/backup" class="btn soft">Sao lưu và khôi phục</a></div>
        ${window.TopikOffline.panel()}</form>`;
    }
    function timeline(full=false){
      const list=rank(s(),engine),v=p(),due=engine.due().length,prev=engine.db.history[0];
      const caption=s().goal===3?'Tập trung nhóm 1–15, sau đó củng cố kỹ năng còn yếu.':'Học đủ nền tảng, luyện viết 53–54 và mở rộng đến câu 50.';
      const count=list.filter(x=>x.complete).length;
      return `<section class="panel my-next mb"><div class="my-between"><div><div class="eyebrow">TOPIK ${s().goal} · ${v.minutes} phút/ngày</div><h2>${full?'Lộ trình của bạn':'Học tiếp'}</h2></div><a class="btn soft" href="#/settings">${icon('target',17)}Tùy chỉnh</a></div>
      <p class="muted">${caption} ${v.groups.length?v.groups.length+' nhóm được ưu tiên. ':''}${v.skill!=='all'?'Ưu tiên '+names[v.skill]+'.':''}</p>
      <div class="my-overview"><div><b>${count}/${list.length}</b><span>Buổi đã xong</span></div><a href="#/lab/mistakes"><b>${due}</b><span>Lỗi đến hạn</span></a><a href="#/lab/analysis"><b>${prev?esc(prev.score)+'%':'—'}</b><span>${prev?.selfAssessment?'Viết · tự chấm':'Điểm gần nhất'}</span></a></div>
      ${list.slice(0,full?list.length:3).map(({d,reason,complete,done},i)=>{
        const t=d.tasks.find(t=>!s().tasks[t.id])||d.tasks[0];
        return `<a class="my-lesson" href="#/${studyPath(d)}"><span class="stat-icon ${complete?'green':''}">${icon(complete?'checkcircle':d.focus?.skill==='listening'?'headphones':d.focus?.skill==='writing'?'pen':'book')}</span><span><strong>${esc(d.title)}</strong><small>${esc(reason)} · ${done}/${d.tasks.length} việc · ${Math.min(t.minutes,v.minutes)} phút tiếp theo</small></span>${!i?'<span class="badge blue">Ưu tiên</span>':''}</a>`;
      }).join('')}
      ${full?'':`<div class="my-inline"><a href="#/personal">Xem toàn bộ đề xuất</a><a href="#/roadmap">Lịch gốc 29 ngày</a></div>`}</section>`;
    }
    function hero(){
      const v=p(),first=rank(s(),engine)[0],d=first.d;
      return `<div class="eyebrow">TOPIK ${s().goal} · ${v.minutes} phút mỗi ngày</div><h2>${v.name?'Chào '+esc(v.name)+'!':'Học từng bước,<br>vững từng dạng.'}</h2><p>${first.complete?'Ôn lại':'Tiếp theo'} · ${esc(d.title)}</p><div class="hero-buttons"><a class="btn white" href="#/${studyPath(d)}">${icon('book',17)}${first.complete?'Ôn bài':'Vào học'}</a><a class="btn ghost-white" href="#/settings">${icon('target',16)}Cá nhân hóa</a></div>`;
    }
    document.addEventListener('change',e=>{
      const form=e.target.closest?.('#my-settings');
      if(form&&['theme','accent','large'].includes(e.target.name))paint(profile({...p(),theme:form.elements.theme.value,accent:form.elements.accent.value,large:form.elements.large.checked}));
    });
    window.addEventListener('hashchange',()=>paint(p()));
    document.addEventListener('click',e=>{
      const el=e.target.closest('[data-person="today"]');if(!el)return;
      const f=el.form.elements;f.start.value=today();f.exam.value=date(today(),29);
    });
    document.addEventListener('submit',e=>{
      if(e.target.id!=='my-settings')return;
      e.preventDefault();const f=new FormData(e.target),raw=Object.fromEntries(f);
      if(!validDate(raw.start)||!validDate(raw.exam)||raw.start>raw.exam){toast('Kiểm tra ngày bắt đầu và ngày thi.');return;}
      const restart=raw.start!==p().start;
      s().profile=profile({...raw,groups:f.getAll('groups'),large:f.has('large'),minutes:Number(raw.minutes)});
      s().goal=Number(raw.goal)===3?3:4;apply(p());
      if(restart)s().selectedDay=days.find(d=>d.date===today())?.id||days[0].id;
      save();go('home');
    });
    return {timeline,hero,settings};
  }
  return {init,profile,apply,rank,fmt};
})();
