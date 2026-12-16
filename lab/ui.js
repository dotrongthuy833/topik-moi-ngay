window.createTopikLab=function(host){
  const {esc:h,icon,study,go,render,route,today,toast}=host;
  const engine=createTopikEngine(host),db=()=>engine.db;
  const nl=v=>h(v).replace(/\n/g,'<br>');
  const fmt=at=>new Date(at).toLocaleDateString('vi-VN',{timeZone:'Asia/Seoul',day:'2-digit',month:'2-digit',year:'numeric'});
  const skills={read:'Đọc',listen:'Nghe',write:'Viết',mixed:'Đọc + Nghe'};
  const glyph={read:'book',listen:'headphones',write:'pen',mixed:'cards'};
  const levels=['Tổng hợp','Cơ bản','Trung cấp','Nâng cao'];
  const btn=(a,t,style='secondary',value='',props='')=>`<button type="button" class="btn ${style}" data-lab="${a}" data-value="${h(value)}" ${props}>${t}</button>`;
  const link=(path,t,style='soft')=>`<a class="btn ${style}" href="#/lab/${h(path)}">${t}</a>`;
  const pill=(t,c='blue')=>`<span class="badge ${c}">${h(t)}</span>`;
  const heading=(t,p='')=>`<div class="lb-title"><h2>${h(t)}</h2>${p?`<p>${h(p)}</p>`:''}</div>`;
  const options=(list,sel)=>list.map(([v,t])=>`<option value="${h(v)}" ${String(v)===String(sel)?'selected':''}>${h(t)}</option>`).join('');
  const field=(name,label,list,sel)=>`<label class="field"><span class="field-label">${h(label)}</span><select data-lab-field="${name}">${options(list,sel)}</select></label>`;
  const chooser=(name,label,list,sel)=>`<div class="lb-choice" role="group" aria-label="${label}">${list.map(([v,t])=>btn(name,t,sel==v?'chosen':'',v,`aria-pressed="${sel==v}"`)).join('')}</div>`;
  const selectedDay=()=>PLAN.days.find(d=>d.id===study().selectedDay)||PLAN.days[0];
  const dayNumber=d=>Number(d.id.slice(1));
  const reviewLink=d=>PLAN.days.includes(d)?link('review/'+d.id,icon('reset',17)+'Ôn cuối ngày '+dayNumber(d),'soft'):'';
  const currentDay=()=>PLAN.days.find(d=>d.id===route()[2])||selectedDay();
  const labels={mock:'Thi thử',review:'Ôn cuối ngày',mistakes:'Sổ câu sai',analysis:'Phân tích'};
  const tabs=(active,d)=>`<nav class="lb-tabs" aria-label="Thi thử và ôn tập">${Object.entries(labels).map(([k,v])=>`<a href="#/lab/${k}${k==='review'?'/'+d.id:''}" ${active===k?'aria-current="page"':''}>${v}${k==='mistakes'&&engine.due().length?`<b>${engine.due().length}</b>`:''}</a>`).join('')}</nav>`;
  const ui={skill:({reading:'read',listening:'listen',writing:'write'})[study().profile?.skill]||'read',source:'recording',clipCount:5,level:1,count:10,writeCount:1,type:'51',daily:8,filter:'due',limit:12,topic:'',scope:'all',history:8};
  const resume=()=>[db().session?link('test','Tiếp tục · '+h(db().session.title)+' ('+Object.keys(db().session.answers).length+'/'+db().session.qids.length+')','soft'):'',db().writingSession?link('writing','Tiếp tục bài viết','soft'):''].filter(Boolean).join('');
  function shortcuts(d){
    const due=engine.due().length;
    const list=[['mock','target','Thi thử','Đọc, Nghe, Viết',''],['review/'+d.id,'reset','Ôn cuối ngày','Ngày '+dayNumber(d)+' · '+d.label,'green'],['mistakes','note','Sổ câu sai',due+' câu đến hạn','orange'],['analysis','chart','Phân tích','Dạng còn yếu','gray']];
    return `<nav class="lb-short" aria-label="Thi thử và ôn tập">${list.map(([path,ico,name,sub,c])=>`<a href="#/lab/${path}"><span class="stat-icon ${c}">${icon(ico)}</span><span><strong>${name}</strong><small>${sub}</small></span></a>`).join('')}</nav>${resume()?`<div class="lb-row mb">${resume()}</div>`:''}`;
  }
  function notebook(tab){
    if(tab==='errors')return `<div class="lb-banner mb"><div><strong>Sổ câu sai tự động</strong><p>${engine.due().length} câu đến hạn · ${engine.active().length} câu đang ôn. Ghi chú gốc của bạn vẫn ở bên dưới.</p></div>${link('mistakes','Luyện câu sai','primary')}</div>`;
    if(tab==='scores')return `<div class="lb-banner mb"><div><strong>Kết quả chấm tự động</strong><p>Xem điểm và phân tích theo dạng câu của bài học và bài thi thử.</p></div>${link('analysis','Xem phân tích','primary')}</div>`;
    return '';
  }
  const useClips=()=>ui.skill==='listen'&&ui.source==='recording';
  function mock(){
    const write=ui.skill==='write',recorded=useClips(),n=write?ui.writeCount:recorded?ui.clipCount:ui.count;
    const counts=write?[1,2,3,4]:recorded?(ui.level===3?[5,10,15,20]:[5,10,15]):[5,10,20,30];
    const range=['','1–15','16–30','31–50'][ui.level];
    const seconds=n*(ui.skill==='listen'?75:85);
    const support=['','Có dàn ý, gợi ý diễn đạt và bài mẫu trong lúc viết.','Có từ khóa và gợi ý ngắn. Bài mẫu mở sau khi viết.','Tự viết từ đề gốc. Chỉ xem gợi ý và bài mẫu sau khi nộp.'];
    const recent=db().history.filter(r=>r.kind==='mock'||r.kind==='write').slice(0,3);
    return `<div class="lb-grid"><section class="panel lb-stack">
      ${heading('Thi thử TOPIK II','Chọn kỹ năng, mức độ và độ dài bài thi.')}
      <div><h3>Kỹ năng</h3>${chooser('skill','Kỹ năng',Object.entries(skills).map(([id,name])=>[id,icon(glyph[id],20)+name]),ui.skill)}</div>
      ${ui.skill==='listen'?`<div><h3>Nguồn nghe</h3>${chooser('source','Nguồn nghe',[['recording','Bản ghi kỳ 64'],['device','Giọng thiết bị']],ui.source)}</div>`:''}
      <div><h3>Mức độ</h3>${chooser('level','Mức độ',levels.map((v,i)=>[i,v]).slice(1),ui.level)}</div>
      ${write?field('type','Dạng bài viết',[['51','51 · Điền câu theo tình huống'],['52','52 · Hoàn thành đoạn văn'],['53','53 · Mô tả số liệu'],['54','54 · Nghị luận'],['all','Phối hợp từ câu 51 đến 54']],ui.type):''}
      <div><h3>${write?'Số bài viết':'Số câu hỏi'}</h3>${chooser('count','Số câu hỏi',counts.map(i=>[i,i+(write?' bài':' câu')]),n)}</div>
      <div class="lb-summary">${icon(write?'pen':'clock',20)}<span>${write?support[ui.level]+' '+(ui.type==='all'?'Làm lần lượt từ câu 51.':''):recorded?'Chọn từ câu '+range+' của kỳ 64, ưu tiên nhóm chưa làm. Đồng hồ tính theo thời lượng bản ghi và cộng 2 phút mỗi nhóm.':'Thời gian '+Math.floor(seconds/60)+' phút'+(seconds%60?' '+seconds%60+' giây':'')+' · Tự nộp khi hết giờ'}</span></div>
      ${btn('start',icon('play',18)+'Bắt đầu thi thử','primary full')}
      </section><aside class="lb-stack"><section class="panel lb-stack"><div class="lb-row"><span class="stat-icon green">${icon('lightbulb')}</span><h3>${write?'Cách đánh giá bài viết':'Sau khi nộp bài'}</h3></div>
      ${write?'<p>Xem gợi ý về độ dài và cấu trúc, chấm bằng AI hoặc đối chiếu bài mẫu để tự đánh giá.</p><p class="muted">Điểm tự chấm không dùng để xếp cấp TOPIK.</p>':'<p>Nhận điểm theo tỷ lệ đúng, xem lời giải từng câu và luyện thêm dạng còn yếu.</p><p class="muted">Câu sai hoặc bỏ trống sẽ được đưa vào lịch ôn. Điểm luyện tập không quy đổi thành cấp TOPIK.</p>'}
      ${recorded?'<div class="notice">Mỗi nhóm có 5 câu. Nhấn phát bản ghi rồi đánh dấu đáp án bên dưới trang đề. Bạn có thể nghe lại đến khi hết giờ.</div>':['listen','mixed'].includes(ui.skill)?'<div class="notice">Bài nghe dùng giọng tiếng Hàn của thiết bị. Bạn có thể nghe chậm hoặc mở lời thoại khi cần.</div>':''}
      ${link('mistakes','Sổ câu sai · '+engine.due().length+' câu đến hạn')}
      </section>${recent.length?`<section class="panel"><h3>Bài thi gần đây</h3>${historyList(recent)}</section>`:''}</aside></div>`;
  }
  function review(d){
    const c=engine.context(d),past=db().daily[d.id]||db().daily[dayNumber(d)],n=engine.due().length;
    const focus=c.group?.title||d.title,writing=d.focus?.skill==='writing';
    const extra=Array.from(c.keys).map(k=>[...CORE.grammar,...CORE.reading,...PRACTICE.listening].find(x=>k.endsWith('-'+x.id))?.title).filter(Boolean);
    const types=[...c.relevant].sort((a,b)=>Number(c.weak.has(b))-Number(c.weak.has(a)));
    return `<div class="lb-grid"><section class="panel lb-stack">${heading('Ôn tập cuối ngày')}
      ${field('day','Ngày học',PLAN.days.map(day=>[day.id,'Ngày '+dayNumber(day)+' · '+day.label+' · '+day.title.split(' · ')[0]]),d.id)}
      <div class="lb-focus"><span class="eyebrow">Trọng tâm</span><h3>${h(focus)}</h3>
      <div class="lb-row">${types.slice(0,7).map(t=>pill(t,c.weak.has(t)?'amber':'blue')).join('')}</div>
      ${c.group?`<p>${c.group.vocab.map(w=>h(w.ko)).join(' · ')}</p>`:''}</div>
      <div><h3>Số câu ôn</h3>${chooser('daily','Số câu ôn',[5,8,10,15].map(i=>[i,i+' câu']),ui.daily)}</div>
      ${btn('review','Bắt đầu ôn tập','primary full',d.id)}
      ${writing?btn('day-write','Luyện thêm bài viết '+d.focus.from,'soft full',d.focus.from):''}
      ${past?`<div class="notice green">Lần ôn gần nhất ngày ${fmt(past.at)} · ${h(past.correct)}/${h(past.total)} câu đúng (${past.score}%).</div>`:''}
      <a href="#/day/${d.id}">Xem lại buổi học ngày ${dayNumber(d)}</a>
      </section><aside class="panel lb-stack"><h3>Bài ôn của bạn</h3>
      <div>${pill(n+' câu sai đến hạn','amber')}<p class="mt">${n?'Đưa '+Math.min(n,Math.ceil(ui.daily*.4))+' câu đến hạn vào lượt này, ưu tiên các câu quá hạn lâu nhất.':'Khi có lỗi đến hạn, câu đó sẽ được trộn vào bài ôn.'}</p></div>
      <div><strong>${c.practiced.size||c.words.size||c.learned.has(c.guide)?'Dựa trên bài đã học':'Theo lộ trình'}</strong><p>${c.practiced.size?'Đã ghi nhận '+c.practiced.size+' câu trong ngày. ':''}${c.words.size?'Có '+c.words.size+' từ trong thẻ đã học hoặc cần ôn. ':''}${extra.length?h(extra.slice(0,3).join(' · ')):c.group?h(c.group.goal):'Ưu tiên các nhóm đã luyện và những dạng có nhiều lỗi.'}</p></div>
      <p class="muted">Bài ôn kết hợp từ khóa và bài cùng dạng, ưu tiên câu mới trước khi dùng lại câu cũ. Ô màu cam là dạng từng làm sai có tỷ lệ đúng dưới 85%.</p>
      ${writing?'<p>Bài ôn trắc nghiệm tập trung vào cách dùng từ và triển khai ý. Bạn có thể luyện viết tự luận riêng.</p>':''}
      </aside></div>`;
  }
  const advice={
    'Ngữ pháp':['Nhầm quan hệ giữa hai vế hoặc thời điểm hành động.','Gạch động từ hai vế. Thử dịch từng mẫu thành mục đích, lý do hoặc trình tự rồi đọc lại cả câu.'],
    'Cách diễn đạt gần nghĩa':['Hai mẫu dịch gần giống nhưng khác thứ tự hoặc sắc thái.','Thay từng mẫu vào câu gốc, kiểm tra chủ ngữ, thời điểm và kết quả.'],
    'Đọc thông tin':['Bỏ sót giới hạn về thời gian, đối tượng hoặc điều kiện.','Khoanh 만, 까지, 제외 và đối chiếu từng số trong đáp án với đoạn đọc.'],
    'Đọc chủ đề':['Chọn chi tiết nổi bật thay cho ý bao quát.','Đọc câu đầu và câu kết, tóm tắt trong một câu trước khi xem lựa chọn.'],
    'Đọc suy luận':['Suy diễn thêm một điều tác giả chưa khẳng định.','Tìm câu làm bằng chứng cho từng đáp án và loại lựa chọn tuyệt đối hóa.'],
    'Đọc sắp xếp câu':['Mất dấu từ chỉ trình tự hoặc từ thay thế.','Tìm câu mở đầu không có đại từ chỉ lại, ghép 그 với danh từ đi trước rồi kiểm tra từ nối.'],
    'Điền ý và từ nối':['Xác định nhầm quan hệ bổ sung, đối lập hoặc kết quả.','Che chỗ trống, tự viết ý cần điền rồi kiểm tra với 그러나, 따라서 hoặc 또한.'],
    'Tiêu đề báo':['Đọc nhầm chủ thể hoặc bỏ qua xu hướng trong tiêu đề rút gọn.','Viết lại tiêu đề thành câu đầy đủ và kiểm tra tăng, giảm, dự kiến hay đã xảy ra.'],
    'Từ vựng':['Nhớ nghĩa rời nhưng nhầm khi đặt trong câu.','Học cụm từ đi kèm, viết một câu mới và so sánh với từ đã chọn nhầm.'],
    'Thành ngữ':['Hiểu từng từ theo nghĩa đen.','Tóm tắt tình huống rồi chọn thành ngữ mô tả đúng thái độ hoặc hành vi.'],
    'Cảm xúc và thái độ':['Bỏ qua sự thay đổi cảm xúc ở cuối đoạn.','Đánh dấu kỳ vọng ban đầu và kết quả thực tế, sau đó so sánh hai cảm xúc.'],
    'Số liệu và biểu đồ':['Nhầm đơn vị, mốc so sánh hoặc thứ hạng.','Đọc tên cột, đơn vị và năm trước. Đối chiếu từng con số trong phương án.'],
    'Nghe thông tin':['Ghi lại thông tin ban đầu dù người nói đã sửa.','Nghe hai lượt, ghi giờ, địa điểm và thay đổi sau 그런데 hoặc 대신.'],
    'Nghe ý định':['Nhầm nội dung được nói với mục đích nói.','Xác định người nói muốn nhờ, khuyên hay thông báo qua câu kết.'],
    'Nghe tình huống':['Lẫn người thực hiện, đồ vật hoặc vị trí.','Ghi nhanh ai làm gì, ở đâu và đối chiếu động từ cuối mỗi lượt thoại.'],
    'Nghe ý chính':['Nhớ ví dụ nhưng bỏ qua quan điểm chính.','Tập trung vào câu sau 하지만 và cách kết thúc -아/어야 한다.'],
    'Nghe lời đáp':['Nhầm lời nhờ vả với câu hỏi thông tin.','Nghe kỹ đuôi câu rồi tự trả lời ngắn trước khi so với bốn lựa chọn.'],
    'Nghe vai trò':['Nhận diện địa điểm nhưng nhầm nghề nghiệp của người nói.','Tìm một nhiệm vụ và một đồ vật gắn với người nói.'],
    'Nghe từ khóa':['Nhận ra chữ viết nhưng chưa nhận ra âm nối.','Nghe chậm, đọc theo rồi thử lại ở tốc độ tự nhiên.'],
    'Nghe đề nghị':['Bỏ sót hình thức rủ rê hoặc giải pháp thay thế.','Ghi lại phương án sau -(으)ㄹ까요 hoặc -는 게 어때요.'],
    'Nghe lý do':['Lẫn nguyên nhân với việc xảy ra sau đó.','Ghi riêng nội dung đứng trước -아서/어서 và 때문에.'],
    'Nghe chỉ đường':['Nhầm thứ tự rẽ hoặc vị trí mốc.','Vẽ đường đi, đánh số từng mốc rồi kiểm tra 왼쪽 và 오른쪽.'],
    'Hành động tiếp theo':['Chọn kế hoạch cuối cùng thay vì việc phải làm trước.','Nghe chủ ngữ, 먼저 và lời xác nhận ở cuối đoạn.'],
    'Viết 51':['Chưa khớp mục đích và mức lịch sự.','Xác định người nhận, sau đó chọn đuôi câu phù hợp với lời nhờ, xin lỗi hoặc cảm ơn.'],
    'Viết 52':['Thiếu liên kết logic giữa các câu.','Dịch hai câu quanh ô trống để xác định nguyên nhân, tương phản hoặc kết luận.'],
    'Viết 53':['Nhầm xu hướng, đơn vị hoặc mốc so sánh.','Kiểm tra số liệu, xếp thứ tự rồi viết lại bằng 증가하다 hoặc 감소하다.'],
    'Viết 54':['Chưa gắn luận điểm với yêu cầu của đề.','Viết dàn ý theo từng câu hỏi và thêm một ví dụ cụ thể cho mỗi luận điểm.']
  };
  function recommendation(t){
    const [cause,tip]=advice[t.topic]||['Chưa đối chiếu đủ dữ kiện.','Đọc lại lời giải rồi luyện thêm cùng dạng.'];
    const last=t.errors.slice().reverse().find(it=>it.chosen!=null),q=last&&engine.get(last.id);
    const why=q?.reasons?.[last?.chosen];
    return `<article class="lb-rec"><div class="lb-row"><strong>${h(t.topic)}</strong>${pill(t.correct+'/'+t.total+' đúng · '+t.pct+'%','amber')}</div>
      ${t.blank?`<p>Đã bỏ trống ${t.blank} câu. Hãy dành thời gian kiểm tra câu chưa chọn trước khi nộp.</p>`:''}
      ${t.errors.length>t.blank?`<p><b>${why?'Vì sao đáp án sai':'Nguyên nhân có thể'}</b> · ${h(why||cause)}</p>`:''}
      ${q?`<p class="muted">Lần sai gần nhất, bạn chọn “${h(q.choices[last.chosen])}”. Đáp án là “${h(q.choices[q.answer])}”.</p>`:''}
      <p><b>Cách luyện</b> · ${h(q?.tip||tip)}</p>
      ${btn('focus','Luyện dạng này','soft',t.topic)}</article>`;
  }
  function bars(list){
    return `<div class="lb-bars">${list.map(t=>`<div><div class="lb-between"><span>${h(t.topic)}</span><strong>${t.correct}/${t.total} · ${t.pct}%</strong></div><div class="lb-meter"><i style="width:${t.pct}%;background:var(--${t.pct<70?'amber':'teal'})"></i></div></div>`).join('')}</div>`;
  }
  function historyList(records){
    return records.map(r=>`<a class="lb-history" href="#/lab/result/${encodeURIComponent(r.id)}"><span>${h(r.title)}<small>${fmt(r.at)} · ${r.selfAssessment?'Tự chấm':'Xem lời giải'}</small></span>${pill(r.score+'%',r.score>=80?'green':'blue')}</a>`).join('');
  }
  function analysis(){
    const attempts=db().attempts,rows=engine.stats(attempts.filter(a=>ui.scope==='all'||engine.get(a.id).skill===ui.scope));
    const weak=rows.filter(t=>t.pct<85&&t.errors.length);
    const history=db().history;
    const ratings=history.flatMap(r=>r.writes||[]).map(w=>w.ratings);
    const metrics=Object.entries(skills).slice(0,3).map(([skill,name])=>{
      const a=attempts.filter(it=>engine.get(it.id).skill===skill),n=a.filter(x=>x.correct).length;
      return `<div><span>${name}${skill==='write'?' · ôn cấu trúc':''}</span><strong>${a.length?Math.round(n*100/a.length)+'%':'—'}</strong><small>${n}/${a.length} lượt đúng</small></div>`;
    }).join('');
    return `<div class="lb-stack">
      <div class="panel lb-stack">${heading('Phân tích học lực','Tổng hợp bài đã chấm trong lộ trình, thi thử và ôn tập. Tỷ lệ đúng không quy đổi thành cấp TOPIK.')}
      <div class="lb-metrics">${metrics}</div></div>
      <div class="lb-grid"><section class="panel lb-stack"><h3>Kết quả theo dạng câu</h3>
      ${chooser('scope','Lọc theo kỹ năng',[['all','Tất cả'],['read','Đọc'],['listen','Nghe'],['write','Viết']],ui.scope)}
      ${rows.length?bars(rows):'<p>Chưa có bài đã chấm ở mục này.</p>'}
      <p class="muted small">Dưới 3 lượt mỗi dạng chỉ là dấu hiệu ban đầu. Thống kê dùng tối đa 2.500 lượt gần nhất.</p></section>
      <section class="panel lb-stack"><h3>Ưu tiên cải thiện</h3>${weak.length?weak.slice(0,3).map(recommendation).join(''):(rows.length?'<p>Không có dạng nào dưới 85% trong nhóm đang xem.</p>':'<p>Làm một bài ngắn để xem dạng câu dễ nhầm và cách luyện.</p>')+link('mock','Thi thử')}</section></div>
      ${ratings.length?`<section class="panel lb-stack">${heading('Viết · tự đánh giá',ratings.length+' bài đã tự chấm theo bốn tiêu chí.')}${writingSummary(ratings)}</section>`:''}
      <section class="panel"><h3>Lịch sử thi thử và ôn tập</h3>${history.length?historyList(history.slice(0,ui.history)):'<p class="mt muted">Các bài thi và bài ôn đã nộp sẽ xuất hiện tại đây.</p>'}
      ${history.length>ui.history?btn('more-history','Xem thêm','soft mt'):''}</section></div>`;
  }
  function paperView(q){
    const p=q.paper,c=p.clip;
    return `<div class="lb-stack">${c?`<label>Audio nhóm câu ${c.from}–${c.to}<audio controls preload="metadata" src="${h(c.src)}"></audio></label>`:''}
      <div class="pdf-page-viewer" data-pdf-key="lab-${q.id}" data-pdf-url="${h(p.url)}" data-pdf-original="${h(p.url)}" data-page-manifest="assets/paper-pages/${p.pack}-${p.kind}-pdf/manifest.json" data-pdf-page="${p.page}" aria-label="${h(q.stem)}">Đang mở đề gốc…</div>
      <a target="_blank" rel="noopener" href="${h(p.url)}#page=${p.page}">Mở đề gốc · trang ${p.page}</a></div>`;
  }
  const playback=q=>`<div class="lb-audio"><div class="lb-row">${btn('play',icon('volume',18)+'Nghe','primary',q.id)}${btn('slow','Nghe chậm','secondary',q.id)}${btn('stop',icon('stop',18),'secondary','','aria-label="Dừng nghe"')}</div>
    <details><summary>Xem lời thoại</summary><p class="ko" lang="ko">${nl(q.audio)}</p></details></div>`;
  function solution(q,chosen){
    return `<div class="lb-explain">
      ${q.passage?`<p class="ko" lang="ko">${nl(q.passage)}</p>`:''}
      ${q.audio?playback(q):''}
      ${q.paper?`<a target="_blank" rel="noopener" href="${h(q.paper.url)}#page=${q.paper.page}">Đối chiếu trang ${q.paper.page} của đề</a>${q.paper.clip?`<audio controls preload="none" src="${h(q.paper.clip.src)}"></audio><a href="${h(q.paper.transcript)}#page=${q.paper.scriptPage||1}" target="_blank" rel="noopener">Lời thoại gốc</a>`:''}`:''}
      ${chosen===undefined?'':`<p>Bạn chọn · <b>${chosen===null?'Bỏ trống':h(q.choices[chosen])}</b></p>`}
      ${q.reasons?.[chosen]&&chosen!==q.answer?`<p>${h(q.reasons[chosen])}</p>`:''}
      <p class="lb-correct">Đáp án · <b>${h(q.choices[q.answer])}${q.meanings?' · '+h(q.meanings[q.answer]):''}</b></p>
      <div class="notice">${nl(q.explain)}${q.tip?`<p><b>Ghi nhớ</b> · ${h(q.tip)}</p>`:''}</div>
      ${q.href?`<a href="${q.href}">Mở bài gốc</a>`:''}</div>`;
  }
  function mistakes(){
    const all=Object.values(db().mistakes),due=engine.due(),active=engine.active();
    const entries=(ui.filter==='due'?due:all.filter(m=>ui.filter==='all'||(ui.filter==='done'?m.mastered:!m.mastered&&m.nextDue>Date.now()))).sort((a,b)=>(a.nextDue??Infinity)-(b.nextDue??Infinity)||b.lastWrong-a.lastWrong);
    return `<div class="lb-stack"><section class="panel lb-stack">
      ${heading('Sổ câu sai tự động','Luyện lại ngay sau khi sai. Mỗi lần đúng khi đến hạn, lịch ôn tiếp theo cách 1, 3 rồi 7 ngày. Sau lần đúng thứ tư, câu đó chuyển sang Đã vững.')}
      <div class="lb-between">${btn('due','Ôn câu đến hạn · '+Math.min(due.length,15),'primary','',due.length?'':'disabled')}
      <a href="#/notebook/errors">Ghi chú và sổ lỗi cũ</a></div>
      ${chooser('filter','Lọc câu sai',[['due','Đến hạn ('+due.length+')'],['later','Sắp tới ('+(active.length-due.length)+')'],['done','Đã vững ('+(all.length-active.length)+')'],['all','Tất cả ('+all.length+')']],ui.filter)}
      ${!entries.length?`<p class="muted">${ui.filter==='due'?'Chưa có câu nào đến hạn. '+(active.length?'Lượt ôn tiếp theo ngày '+fmt(Math.min(...active.map(m=>m.nextDue)))+'.':'Các câu sai từ bài đã chấm sẽ tự xuất hiện ở đây.'):'Chưa có câu nào trong nhóm này.'}</p>`:''}</section>
      ${entries.slice(0,ui.limit).map(m=>{
        const q=engine.get(m.id),status=m.mastered?'Đã vững':m.nextDue<=Date.now()?'Đến hạn':'Ôn ngày '+fmt(m.nextDue);
        return `<article class="panel lb-stack"><div class="lb-between"><div class="lb-row">${pill(q.topic)}${pill(status,m.mastered?'green':'amber')}</div>
          <span class="small muted">Sai ${m.wrongCount} lần · Đúng theo lịch ${m.streak}/4</span></div>
          <div><span class="muted small">${h(q.source)}</span><p class="ko">${nl(q.stem)}</p></div>
          <div class="lb-between">${btn('one','Làm lại câu này','soft',q.id)}<span class="muted small">${!m.mastered&&m.nextDue>Date.now()?'Luyện sớm không tăng lượt đúng.':''}</span></div>
          <details><summary>Xem đáp án và lời giải</summary>${solution(q,m.lastChoice)}</details></article>`;
      }).join('')}
      ${entries.length>ui.limit?btn('more','Xem thêm'):''}</div>`;
  }
  function recordedTest(s){
    const q=engine.get(s.qids[s.idx]),c=q.paper.clip,group=s.qids.slice(s.idx,s.idx+5);
    const done=Object.keys(s.answers).length;
    return `<div class="lb-stack lb-exam">
      <div class="lb-between"><div><div class="eyebrow">${h(s.title)}</div><h2>Câu ${c.from}–${c.to} · Nhóm ${s.idx/5+1}/${s.qids.length/5}</h2></div>
      <b class="lb-clock" id="lb-clock">${clockText(s)}</b></div>
      <section class="panel lb-stack">${c.note?`<p class="muted small">${h(c.note)}</p>`:''}
      ${paperView(q)}
      <div class="lb-between"><h3>Phiếu trả lời</h3><span class="muted" id="lb-answered">Đã trả lời ${done}/${s.qids.length}</span></div>
      ${group.map(id=>{
        const n=engine.get(id).paper.n;
        return `<div class="lb-sheet" role="group" aria-label="Câu ${n}"><strong>Câu ${n}</strong>${[0,1,2,3].map(v=>btn('recorded-answer',v+1,'lb-answer',v,`data-qid="${id}" aria-pressed="${s.answers[id]===v}"`)).join('')}</div>`;
      }).join('')}
      <div class="lb-between">${s.idx?btn('jump','Nhóm trước','secondary',s.idx-5):''}${s.idx+5<s.qids.length?btn('jump','Nhóm tiếp','primary',s.idx+5):''}${btn('submit','Nộp và xem điểm',s.idx+5===s.qids.length?'primary':'soft')}</div>
      <p class="muted small">Câu bỏ trống sẽ tính là sai. Đồng hồ vẫn chạy khi rời bài.</p></section></div>`;
  }
  function test(){
    const s=db().session;if(!s)return mock();
    if(s.kind==='mock'&&engine.get(s.qids[0]).paper?.clip)return recordedTest(s);
    const q=engine.get(s.qids[s.idx]),done=Object.keys(s.answers).length,n=s.qids.length,selected=s.answers[q.id];
    return `<div class="lb-stack lb-exam">
      <div class="lb-between"><div><div class="eyebrow">${h(s.title)}</div><h2>Câu ${s.idx+1} / ${n}</h2></div>
      ${s.durationSec?`<b class="lb-clock" id="lb-clock">${clockText(s)}</b>`:pill('Không giới hạn giờ','green')}</div>
      <div class="lb-meter"><i id="lb-progress" style="width:${done*100/n}%"></i></div>
      <section class="panel lb-stack">
      <div class="lb-between">${pill(q.topic)}<span id="lb-answered" class="muted small">Đã trả lời ${done}/${n}</span></div>
      <h3 class="ko">${nl(q.stem)}</h3>
      ${q.paper?paperView(q):q.audio?playback(q):q.passage?`<div class="lb-passage ko" lang="ko">${nl(q.passage)}</div>`:''}
      <div class="lb-answers ${q.paper?'lb-numbers':''}">${s.orders[q.id].map((v,i)=>btn('answer',`<span>${i+1}</span>${q.paper?'':`<span class="ko">${nl(q.choices[v])}</span>`}`,'lb-answer',v,`aria-label="${h(q.choices[v])}" aria-pressed="${selected===v}"`)).join('')}</div>
      <div class="lb-between">${btn('jump','Câu trước','secondary',s.idx-1,!s.idx?'disabled':'')}${s.idx<n-1?btn('jump','Câu tiếp','primary',s.idx+1):btn('submit','Nộp và xem điểm','primary')}</div>
      </section>
      <div class="lb-row lb-jumps">${s.qids.map((id,i)=>btn('jump',i+1,'lb-jump '+(i===s.idx?'here ':'')+(s.answers[id]!=null?'answered':''),i,`aria-label="Câu ${i+1}"`)).join('')}</div>
      <div class="lb-between"><span class="small muted">Câu bỏ trống sẽ tính là sai.${s.durationSec?' Đồng hồ vẫn chạy khi rời bài.':''}</span>${s.idx<n-1?btn('submit','Nộp bài'):''}</div>
      </div>`;
  }
  function result(id){
    const r=db().history.find(x=>x.id===id);
    if(!r)return analysis();
    if(r.selfAssessment)return writingResult(r);
    const rows=engine.stats(r.items),weak=rows.filter(t=>t.errors.length);
    return `<div class="lb-stack"><section class="panel lb-stack">
      <div class="lb-row"><span class="lb-ring" style="--score:${r.score}%"><b>${r.score}%</b></span><div><h2>${h(r.title)}</h2><p>Đúng ${h(r.correct)}/${h(r.total)} câu · ${fmt(r.at)}</p></div></div>
      ${bars(rows)}
      <div class="lb-row">${link('mistakes','Sổ câu sai · '+engine.due().length+' đến hạn','primary')}${link('analysis','Phân tích học lực')}${r.kind==='daily'?link('review/'+r.day,'Ôn lượt mới'):link('mock','Thi thử mới')}</div>
      </section>
      ${weak.length?`<section class="panel lb-stack"><h3>Dạng cần xem lại</h3>${weak.slice(0,3).map(recommendation).join('')}</section>`:'<div class="notice green">Bạn đã trả lời đúng tất cả câu trong lượt này.</div>'}
      <h2>Chữa từng câu</h2>
      ${r.items.map((it,i)=>{
        const q=engine.get(it.id);
        return `<article class="panel lb-stack"><div class="lb-row">${pill('Câu '+(i+1)+(it.correct?' · Đúng':' · Sai'),it.correct?'green':'amber')}${pill(q.topic)}</div>
          <p class="ko">${nl(q.stem)}</p>${solution(q,it.chosen)}</article>`;
      }).join('')}</div>`;
  }
  const criteria=['Đủ yêu cầu đề','Bố cục và liên kết','Ngữ pháp và đuôi câu','Từ vựng theo ngữ cảnh'];
  const ratingKeys=['content','structure','grammar','vocab'];
  const writeTips=['Gạch từng yêu cầu trong đề. Đánh dấu câu trả lời tương ứng trong bài của bạn.','Đặt ý chính trước ví dụ và kiểm tra quan hệ giữa hai câu liên tiếp.','Rà lại trợ từ, thì của động từ và mức lịch sự trong từng câu.','Khoanh từ lặp và thay bằng cụm từ phù hợp với chủ đề.'];
  function writingSummary(rows){
    const avg=criteria.map((_,i)=>rows.reduce((sum,row)=>sum+row[i],0)/rows.length);
    const low=avg.indexOf(Math.min(...avg));
    return `<div class="lb-stack">${criteria.map((v,i)=>`<div class="lb-between">${v}<b>${avg[i].toFixed(1)}/5</b></div>`).join('')}
      ${avg[low]<5?`<div class="notice"><b>Nên luyện · ${criteria[low]}</b><p>${writeTips[low]}</p></div>`:''}</div>`;
  }
  function writingResult(r){
    const rows=r.writes?.map(w=>w.ratings)||[ratingKeys.map(k=>Number(r.ratings?.[k])||0)];
    return `<div class="panel lb-stack">${heading('Viết · '+r.score+'/100','Điểm tự đánh giá trung bình theo bốn tiêu chí, không phải điểm của giám khảo.')}
      ${writingSummary(rows)}
      ${(r.writes||[]).map(v=>{
        const w=engine.prompt(v.id);
        return `<details><summary>Câu ${w.number} · ${h(w.topic)}</summary><p class="ko">${nl(w.prompt)}</p>
        <h3 class="mt">Bài đã nộp</h3><p class="ko">${nl(v.text)}</p>${feedback(w,v.text)}${sample(w)}</details>`;
      }).join('')}<div class="lb-row">${link('mock','Luyện bài khác','primary')}${link('analysis','Xem thống kê')}</div></div>`;
  }
  const lengthOf=text=>Array.from(text.trim().replace(/\r?\n/g,'')).length;
  const sample=w=>`<div class="lb-focus"><strong>${Number(w.number)>52?'Đoạn minh họa rút gọn':'Đáp án tham khảo'}</strong><p class="ko" lang="ko">${nl(w.sample)}</p><p>${h(w.guide)}</p></div>`;
  function feedback(w,text){
    const n=lengthOf(text),number=w.number,notes=[];
    if(!/[가-힣]/.test(text))notes.push('Chưa phát hiện câu tiếng Hàn. Hãy kiểm tra lại bài nhập.');
    if(number==='51'||number==='52'){
      const parts=text.split(/[\n\/]|㉡/).filter(p=>/[가-힣]/.test(p));
      notes.push(parts.length===2?'Đã nhận diện hai phần trả lời.':'Hãy viết hai phần ㉠ và ㉡ trên hai dòng riêng để dễ kiểm tra.');
      notes.push(number==='51'?'Đọc lại lời nhắn. Người nhận là bạn bè hay người cần dùng kính ngữ? Kiểm tra hai đuôi câu.':'Đọc lại cả đoạn sau khi điền. Kiểm tra xem câu sau giải thích, bổ sung hay đối lập với câu trước.');
    }else{
      const min=number==='53'?200:600,max=min+100;
      notes.push(n<min?'Thiếu khoảng '+(min-n)+' ký tự so với mốc '+min+'.':n>max?'Dài hơn khoảng '+(n-max)+' ký tự so với mốc '+max+'.':'Độ dài nằm trong khoảng '+min+'–'+max+' ký tự.');
      const terms=['먼저','반면','하지만','그러나','따라서','그 결과','예를 들어','또한','그래서','마지막으로','이에 비해','그다음','이처럼'].filter(v=>text.includes(v));
      notes.push(terms.length?'Từ nối tìm thấy · '+terms.join(', ')+'. Hãy kiểm tra quan hệ giữa các ý.':'Chưa thấy từ nối thông dụng. Thử thêm 반면에 khi so sánh hoặc 따라서 khi kết luận.');
      if(number==='53'){
        const values=w.prompt.match(/\d+%/g)||[],mentioned=text.replace(/\s+/g,'').match(/\d+%/g)||[];
        const missing=values.filter(v=>!mentioned.includes(v));
        notes.push(missing.length?'Số liệu chưa thấy trong bài · '+missing.join(', ')+'. Kiểm tra các mốc cần so sánh.':'Đã nhắc đủ các tỷ lệ trong đề. Kiểm tra xem mỗi tỷ lệ có đi với đúng đối tượng không.');
      }else notes.push('Đếm được '+text.split(/\n+/).filter(x=>x.trim()).length+' đoạn theo dấu xuống dòng. Kiểm tra mở bài, luận điểm có ví dụ và kết luận.');
    }
    const rules=[
      [/되요/g,'돼요','돼요 là dạng rút gọn của 되어요.'],
      [/됬/g,'됐','Quá khứ của 되다 là 되었다 hoặc 됐다.'],
      [/할수있|할 수있|할수 있/g,'할 수 있','Danh từ phụ thuộc 수 được viết tách khỏi hai bên.'],
      [/할수없|할 수없|할수 없/g,'할 수 없','Tách 수 trong cấu trúc phủ định khả năng.'],
      [/어떻해/g,'어떡해','Khi mang nghĩa “phải làm sao”, viết 어떡해.'],
      [/몇일/g,'며칠','Dùng 며칠 khi hỏi về số ngày.'],
      [/않되/g,'안 되','Kiểm tra dạng phủ định với 안 trước động từ.'],
      [/할려고/g,'하려고','Dùng 하다 + -려고 để diễn đạt dự định.'],
      [/갈려고/g,'가려고','Với 가다, đuôi chỉ dự định là -려고.'],
      [/수록 더 더/g,'수록 더','Kiểm tra từ 더 bị lặp.']
    ];
    for(const [pattern,fix,why] of rules){
      const found=text.match(pattern);
      if(found)notes.push('Xem lại “'+found[0]+'” → “'+fix+'”. '+why);
    }
    if(+number>=53&&/(?:해요|예요|이에요|입니다|습니다|합니다|돼요)[.!?]?(?:\s|$)/.test(text))notes.push('Kiểm tra văn phong của bài luận. Nếu đang dùng đuôi -다, hãy viết nhất quán, ví dụ 증가했습니다 → 증가했다.');
    return `<div class="notice"><strong>Nhận xét tự động · ${n} ký tự</strong>${notes.map(v=>`<p>${h(v)}</p>`).join('')}<p>Kiểm tra bằng quy tắc trên máy. Gợi ý có thể thiếu hoặc sai theo ngữ cảnh. Hãy đối chiếu với bài mẫu trước khi tự chấm.</p></div>`;
  }
  const hints={51:'Xác định người nhận. Dùng -(으)시면 감사하겠습니다 khi nhờ vả lịch sự.',52:'Đọc hai câu quanh chỗ trống. Xác định quan hệ nguyên nhân, đối lập hoặc kết quả.',53:'Mở bằng 조사한 결과. Nêu tỷ lệ cao nhất, so sánh bằng -에 비해 và kết lại bằng xu hướng chung.',54:'Nêu vấn đề, phát triển từng luận điểm bằng ví dụ rồi kết luận. Duy trì đuôi câu -다.'};
  function writing(){
    const s=db().writingSession;if(!s)return mock();
    const w=engine.prompt(s.ids[s.idx]),draft=db().drafts[w.id]||'',ratings=db().selfRatings[w.id]||{};
    const checked=s.review;
    return `<div class="panel lb-stack lb-exam">
      <div class="lb-between">${pill(levels[s.level]+' · Bài '+(s.idx+1)+'/'+s.ids.length)}
      <div class="lb-row">${s.ids.map((id,i)=>btn('write-jump','Bài '+(i+1),i===s.idx?'primary':'secondary',i)).join('')}</div></div>
      <h2>Câu ${w.number} · ${h(w.topic)}</h2><div class="lb-passage ko" lang="ko">${nl(w.prompt)}</div>
      ${s.level<3||checked?`<div class="notice green">${s.level===1||checked?h(hints[w.number]):h(w.guide)}</div>`:''}
      ${s.level===1&&!checked?`<details><summary>Gợi ý bằng bài mẫu</summary>${sample(w)}</details>`:''}
      ${checked?`<div><h3>Bài của bạn</h3><p class="ko">${nl(draft)}</p></div>${feedback(w,draft)}${window.TopikWritingAI?.render({id:'lab:'+w.id,number:w.number,prompt:w.prompt,reference:w.sample,answer:draft})||''}${sample(w)}
        <h3>Tự chấm từng tiêu chí</h3>
        <p>0 là chưa đạt, 5 là rất tốt. Bốn tiêu chí có trọng số bằng nhau.</p>
        <div class="lb-fields">${criteria.map((name,i)=>field('rate-'+ratingKeys[i],name,[['','Chọn mức'],...[0,1,2,3,4,5].map(v=>[v,v+'/5'])],ratings[ratingKeys[i]]??'')).join('')}</div>
        <div class="lb-row">${btn('edit','Sửa bài') }${s.idx<s.ids.length-1?btn('write-jump','Chấm bài tiếp','soft',s.idx+1):''}${btn('finish-write','Lưu điểm tự chấm','primary')}</div>`:
      `<label class="field"><span class="field-label">Bài của bạn · Tự lưu bản nháp</span><textarea id="lb-writing" lang="ko" rows="8" placeholder="${Number(w.number)<53?'Viết ㉠ và ㉡ trên hai dòng riêng':'Nhập bài viết bằng tiếng Hàn'}">${h(draft)}</textarea></label>
      <div class="lb-between"><span class="muted small" id="lb-chars">${lengthOf(draft)} ký tự gồm khoảng trắng</span>
      ${s.idx<s.ids.length-1?btn('write-jump','Viết bài tiếp','primary',s.idx+1):btn('check-write','Nộp và xem nhận xét','primary')}</div>`}
    </div>`;
  }
  const clockLeft=s=>Math.max(0,s.durationSec-Math.floor((Date.now()-s.startedAt)/1000));
  function clockText(s){
    const n=clockLeft(s);return [Math.floor(n/60),n%60].map(v=>String(v).padStart(2,'0')).join(':');
  }
  function page(view='mock',id){
    const d=currentDay(),s=db().session;
    let active=view,content;
    switch(view){
      case 'review':content=review(d);break;
      case 'analysis':content=analysis();break;
      case 'mistakes':content=mistakes();break;
      case 'test':content=test();active=s?.kind==='daily'?'review':s?.kind==='mistakes'?'mistakes':'mock';break;
      case 'result':content=result(id);active='analysis';break;
      case 'writing':content=writing();active='mock';break;
      default:content=mock();active='mock';
    }
    return `<div class="lab">${tabs(active,d)}
      ${engine.saved?'':'<div class="notice red mb">Chưa lưu được dữ liệu luyện tập. Hãy kiểm tra bộ nhớ và xuất bản sao.</div>'}
      ${!['test','writing'].includes(view)&&resume()?`<div class="lb-row mb">${resume()}</div>`:''}
      ${content}<p class="lb-foot">Lưu trên trình duyệt này · <a href="#/notebook/backup">Sao lưu khi đổi thiết bị</a></p></div>`;
  }
  function start(list,kind,title,day=null,seconds=0){
    if(!list.length)return toast('Chưa có câu phù hợp. Hãy chọn nhóm khác.');
    if(db().session&&!confirm('Bạn còn bài trắc nghiệm chưa nộp. Thay bài đó bằng bài mới?'))return;
    engine.start(list,kind,title,day,seconds);go('lab/test');
  }
  function beginWriting(type,count){
    if(db().writingSession&&!confirm('Bắt đầu lượt viết khác? Các bản nháp vẫn được giữ theo từng đề.'))return;
    engine.startWriting(type,ui.level,count);go('lab/writing');
  }
  function finish(auto=false){
    const s=db().session;if(!s)return;
    const missing=s.qids.length-Object.keys(s.answers).length;
    if(!auto&&missing&&!confirm('Còn '+missing+' câu chưa trả lời. Các câu này sẽ tính là sai. Bạn muốn nộp bài?'))return;
    const r=engine.submit();
    if(route()[0]==='lab'&&route()[1]==='test')go('lab/result/'+r.id);
    else if(route()[0]==='lab'||route()[0]==='home')render(true);
    if(auto)toast('Đã hết giờ. Bài thi đã được chấm trong mục Phân tích.');
  }
  function tick(){
    const s=db().session;
    if(!s?.durationSec)return;
    const t=document.getElementById('lb-clock');
    if(t){t.textContent=clockText(s);t.classList.toggle('urgent',clockLeft(s)<60);}
    if(!clockLeft(s))finish(true);
  }
  setInterval(tick,1000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick();});
  function stop(){window.speechSynthesis?.cancel();}
  function play(q,slow){
    if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return toast('Thiết bị chưa hỗ trợ giọng Hàn. Bạn có thể mở lời thoại.');
    stop();
    const synth=window.speechSynthesis,voices=synth.getVoices().filter(v=>/^ko/i.test(v.lang));
    for(const line of q.audio.split('\n').filter(x=>x.trim())){
      const u=new SpeechSynthesisUtterance(line.replace(/^(남자|여자|가|나|안내)\s*:\s*/,''));
      u.lang='ko-KR';u.rate=slow?.73:.95;u.pitch=/^(여자|나):/.test(line)?1.1:.95;
      if(voices.length)u.voice=voices[/^(여자|나):/.test(line)&&voices.length>1?1:0];
      u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))toast('Không phát được giọng Hàn. Kiểm tra giọng đọc trên máy hoặc mở lời thoại.');};
      synth.speak(u);
    }
  }
  document.addEventListener('input',event=>{
    const t=event.target,s=db().writingSession;
    if(t.id==='lb-writing'&&s){
      const id=s.ids[s.idx];db().drafts[id]=t.value;delete db().selfRatings[id];
      document.getElementById('lb-chars').textContent=lengthOf(t.value)+' ký tự gồm khoảng trắng'+(engine.save()?'':' · Chưa lưu được');
    }
  });
  document.addEventListener('change',event=>{
    const t=event.target,f=t.dataset.labField;
    if(!f)return;
    if(f==='day')go('lab/review/'+t.value);
    if(f==='type')ui.type=t.value;
    if(f.startsWith('rate-')){
      const s=db().writingSession,k=f.slice(5),v=db().selfRatings[s.ids[s.idx]]??={};
      if(t.value==='')delete v[k];else v[k]=Number(t.value);engine.save();
    }
  });
  document.addEventListener('click',event=>{
    const b=event.target.closest('[data-lab]');if(!b||b.disabled)return;
    const {lab:action,value:v}=b.dataset,s=db().session,w=db().writingSession;
    if(s?.durationSec&&!clockLeft(s)&&route()[1]==='test'){finish(true);return;}
    switch(action){
      case 'skill':ui.skill=v;render(true);break;
      case 'source':ui.source=v;render(true);break;
      case 'level':ui.level=Number(v);if(ui.level!==3&&ui.clipCount>15)ui.clipCount=15;render(true);break;
      case 'count':ui[ui.skill==='write'?'writeCount':useClips()?'clipCount':'count']=Number(v);render(true);break;
      case 'daily':ui.daily=Number(v);render(true);break;
      case 'start':
        if(ui.skill==='write')beginWriting(ui.type,ui.writeCount);
        else if(useClips()){
          const list=engine.recording(ui.level,ui.clipCount);
          const duration=list.reduce((sum,q,i)=>sum+(i%5===0?Math.ceil(q.paper.clip.duration)+120:0),0);
          start(list,'mock','Nghe kỳ 64 · '+levels[ui.level],null,duration);
        }else start(engine.mock(ui.skill,ui.level,ui.count),'mock',skills[ui.skill]+' · '+levels[ui.level],null,ui.count*(ui.skill==='listen'?75:85));
        break;
      case 'review':{
        const d=currentDay();start(engine.daily(d,ui.daily),'daily','Ôn cuối ngày '+dayNumber(d),d.id);break;
      }
      case 'day-write':beginWriting(v,1);break;
      case 'scope':ui.scope=v;render(true);break;
      case 'focus':start(engine.focus(v),'focused','Chuyên đề · '+v);break;
      case 'filter':ui.filter=v;ui.limit=12;render(true);break;
      case 'more':ui.limit+=12;render(true);break;
      case 'more-history':ui.history+=12;render(true);break;
      case 'one':start([engine.get(v)],'mistakes','Ôn câu sai');break;
      case 'due':start(engine.due().slice(0,15).map(m=>engine.get(m.id)),'mistakes','Ôn câu đến hạn');break;
      case 'play':case 'slow':play(engine.get(v),action==='slow');break;
      case 'stop':stop();break;
      case 'jump':stop();s.idx=Number(v);engine.save();render();break;
      case 'recorded-answer':{
        s.answers[b.dataset.qid]=Number(v);engine.save();
        b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
        document.getElementById('lb-answered').textContent='Đã trả lời '+Object.keys(s.answers).length+'/'+s.qids.length;
        break;
      }
      case 'answer':{
        s.answers[s.qids[s.idx]]=Number(v);
        engine.save();
        const done=Object.keys(s.answers).length;
        document.querySelectorAll('.lb-answer').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
        document.querySelector('.lb-jump.here')?.classList.add('answered');
        document.getElementById('lb-answered').textContent='Đã trả lời '+done+'/'+s.qids.length;
        document.getElementById('lb-progress').style.width=done*100/s.qids.length+'%';
        break;
      }
      case 'submit':finish();break;
      case 'write-jump':w.idx=Number(v);engine.save();render();break;
      case 'check-write':{
        const idx=w.ids.findIndex(id=>!db().drafts[id]?.trim());
        if(idx>=0){w.idx=idx;toast('Hãy hoàn thành bài '+(idx+1)+' trước khi nộp.');}
        else {w.review=true;w.idx=0;}
        engine.save();render();break;
      }
      case 'edit':w.review=false;engine.save();render();break;
      case 'finish-write':{
        const r=engine.submitWriting();
        if(r)go('lab/result/'+r.id);
        else{w.idx=Math.max(0,w.ids.findIndex(id=>ratingKeys.some(k=>db().selfRatings[id]?.[k]===undefined)));engine.save();render();toast('Hãy chấm đủ bốn tiêu chí ở bài '+(w.idx+1)+'.');}
        break;
      }
    }
  });
  return {engine,shortcuts,reviewLink,notebook,page};
};
