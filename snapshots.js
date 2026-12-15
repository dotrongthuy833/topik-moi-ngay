/* Local restore points. Never put progress into the public app shell cache. */
window.TopikCopies=(()=>{
  let openDb;
  const today=()=>new Date(Date.now()+32400000).toISOString().slice(0,10);
  const time=ms=>new Date(ms).toLocaleString('vi-VN',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
  async function run(mode,exec){
    if(!window.indexedDB)throw Error('Không có bộ nhớ khôi phục.');
    openDb??=new Promise((ok,no)=>{
      const req=indexedDB.open('topik-private-copies',1);
      req.onupgradeneeded=()=>req.result.createObjectStore('points',{keyPath:'id'});
      req.onsuccess=()=>ok(req.result);req.onerror=()=>no(req.error);
    });
    const db=await openDb;
    return new Promise((ok,no)=>{
      const tx=db.transaction('points',mode),store=tx.objectStore('points'),r=exec(store);
      tx.oncomplete=()=>ok(r?.result);tx.onabort=tx.onerror=()=>no(tx.error);
    });
  }
  async function snapshot(raw,label,id=crypto.randomUUID?.()||String(Date.now())){
    if(!raw?.version)return;
    const record={id,at:Date.now(),label,raw};
    await run('readwrite',s=>{
      s.put(record);
      const all=s.getAll();
      all.onsuccess=()=>all.result.filter(x=>x.id!=='first').sort((a,b)=>b.at-a.at).slice(7).forEach(x=>s.delete(x.id));
    });
  }
  function original(){
    try{
      const base=JSON.parse(localStorage.getItem('topik-moi-ngay-v1')||'null'),lab=JSON.parse(localStorage.getItem('topik_companion_v1')||'null');
      if(!base?.version)return;
      const raw=lab?{...base,topikLab:lab}:base;
      return run('readonly',s=>s.get('first')).then(old=>!old?snapshot(raw,'Lần đầu trên thiết bị','first'):null).then(async()=>{const id='day-'+today();if(!(await run('readonly',s=>s.get(id))))await snapshot(raw,'Đầu ngày',id);}).catch(()=>{});
    }catch{}
  }
  const startup=original();
  const description=data=>`${Object.values(data.tasks||{}).filter(Boolean).length} việc · ${data.history?.length||0} bài luyện · ${data.topikLab?.history?.length||0} lượt thi và ôn · ${Object.keys(data.topikLab?.mistakes||{}).length} câu từng sai`;
  const panel=()=>`<section class="panel stack mt"><h3>Điểm khôi phục trên máy</h3><p class="muted small">Giữ bản đầu tiên và tối đa 7 bản gần nhất trên trình duyệt này. Xóa dữ liệu website cũng xóa các bản này. Hãy xuất tệp JSON trước khi đổi thiết bị.</p>
    <div class="my-inline"><button type="button" class="btn soft" data-copy="new">Tạo điểm khôi phục</button></div>
    <div id="my-snapshots" aria-live="polite">Đang đọc danh sách…</div></section>`;
  async function show(){
    const box=document.getElementById('my-snapshots');if(!box)return;
    try{
      await startup;
      const rows=await run('readonly',s=>s.getAll());box.textContent='';
      if(!rows.length)box.textContent='Chưa có bản trên thiết bị này.';
      for(const row of rows.sort((a,b)=>b.at-a.at)){
        const el=document.createElement('div'),t=document.createElement('span'),button=document.createElement('button');
        el.className='my-between my-point';t.textContent=row.label+' · '+time(row.at)+'\n'+description(row.raw);
        button.className='btn secondary';button.type='button';button.dataset.copy='load';button.dataset.id=row.id;button.textContent='Khôi phục';
        el.append(t,button);box.append(el);
      }
    }catch{box.textContent='Bộ nhớ khôi phục không khả dụng. Hãy lưu tệp JSON thủ công.';}
  }
  async function before(raw){
    try{await startup;await snapshot(raw,'Trước khi nhập');return true;}
    catch{return confirm('Không tạo được điểm khôi phục trên máy. Chỉ tiếp tục nếu bạn đã lưu tệp JSON riêng.');}
  }
  function setup(collect,restore,toast){
    document.addEventListener('click',async event=>{
      const el=event.target.closest('[data-copy]');if(!el)return;
      try{
        el.disabled=true;
        if(el.dataset.copy==='new'){await snapshot(collect(),'Bạn đã lưu');toast('Đã tạo điểm khôi phục.');}
        else{const record=await run('readonly',s=>s.get(el.dataset.id));if(record)await restore(record.raw);}
        await show();
      }catch(e){toast(e.message||'Không thể lưu bản sao. Vui lòng xuất tệp JSON.');}
      finally{el.disabled=false;}
    });
  }
  const keepEditing=raw=>snapshot(raw,'Bản nháp từ tab khác').catch(()=>{});
  return {description,panel,show,before,setup,keepEditing};
})();
