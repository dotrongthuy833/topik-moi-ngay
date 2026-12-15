/* Mozilla PDF.js 5.6.205 (Apache-2.0) renders original PDFs without a native PDF plug-in. */
(() => {
  'use strict';
  const scriptUrl=document.currentScript?.src||new URL('pdf-viewer.js',document.baseURI).href;
  const vendor=new URL('./vendor/pdfjs/',scriptUrl).href;
  const hosts=new Map(), remembered=new Map(), questionPages=new Map();
  let enginePromise;
  function engine(){if(!enginePromise)enginePromise=import(vendor+'pdf.mjs').then(pdfjs=>{pdfjs.GlobalWorkerOptions.workerSrc=vendor+'pdf.worker.mjs';return pdfjs;}).catch(error=>{enginePromise=null;throw error;});return enginePromise;}
  function element(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;}
  function button(text,handler){const e=element('button','topik-pdf-button',text);e.type='button';e.addEventListener('click',handler);return e;}
  function style(){if(document.getElementById('topik-pdf-styles'))return;const e=element('style');e.id='topik-pdf-styles';e.textContent=`
.topik-pdf{width:100%;min-width:0;border:1px solid #dce4ef;border-radius:12px;background:#f2f5fa;overflow:hidden;color:#172d4e}.topik-pdf-toolbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;padding:10px;background:#fff;border-bottom:1px solid #dce4ef}.topik-pdf-button,.topik-pdf-toolbar select,.topik-pdf-link{min-height:44px;font:inherit;font-size:16px;line-height:1.3;border:1px solid #d4dfee;border-radius:8px;background:#fff;color:#254d9b;padding:9px 12px;text-decoration:none}.topik-pdf-button{cursor:pointer}.topik-pdf-button:disabled{opacity:.45;cursor:default}.topik-pdf-toolbar select{width:auto;min-width:106px;max-width:180px;padding-right:30px}.topik-pdf-select-label{display:flex;align-items:center;gap:7px;font-size:14px}.topik-pdf-canvas-wrap{width:100%;overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain;background:#dfe5ee;padding:0;touch-action:pan-x pan-y pinch-zoom}.topik-pdf-page-loading{display:grid;place-items:center;min-height:180px;padding:25px;text-align:center;color:#435b80;font-size:16px;background:#f7f9fd}.topik-pdf-page-image{height:auto}.topik-pdf-canvas{display:block;margin:0 auto;background:#fff;max-width:none!important}.topik-pdf-status{padding:13px 15px;font-size:14px;line-height:1.6;background:#f7f9fd;color:#435b80}.topik-pdf-status:empty{display:none}.topik-pdf-error{padding:20px 16px;line-height:1.7;background:#fff}.topik-pdf-error h3{font-size:18px;margin:0 0 8px}.topik-pdf-error p{margin:0 0 15px;font-size:16px}.topik-pdf-error-actions{display:flex;flex-wrap:wrap;gap:9px}.topik-pdf-footer{padding:10px 13px;background:#fff;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;font-size:14px;color:#566a87}.topik-pdf-footer a{color:#254d9b;text-decoration:underline}.topik-pdf-progress{width:100%;margin-top:8px;height:5px;accent-color:#3456db}.topik-pdf[aria-busy=true] .topik-pdf-canvas-wrap:empty{min-height:90px}.topik-pdf-button:focus-visible,.topik-pdf-toolbar select:focus-visible,.topik-pdf-link:focus-visible{outline:3px solid #8da7ed;outline-offset:2px}@media(max-width:520px){.topik-pdf-toolbar{display:grid;grid-template-columns:80px minmax(0,1fr) 80px;gap:6px;padding:8px}.topik-pdf-button{padding:9px 4px;font-size:13px;white-space:nowrap}.topik-pdf-toolbar select{font-size:16px;min-width:0;width:100%}.topik-pdf-select-label{min-width:0}.topik-pdf-select-label>span{display:none}.topik-pdf-footer{font-size:14px}.topik-pdf-toolbar .topik-pdf-zoom-label{grid-column:1/-1;width:100%;justify-content:center}.topik-pdf-toolbar .topik-pdf-zoom-label select{width:190px}.topik-pdf-canvas-wrap{scrollbar-width:thin}}
`;document.head.append(e);}
  function dispose(host){const state=hosts.get(host);if(!state)return;state.disposed=true;clearTimeout(state.timeout);cancelAnimationFrame(state.resizeFrame);state.observer?.disconnect();state.manifestAbort?.abort();state.imageCancel?.();state.renderTask?.cancel();state.wrap?.querySelectorAll('canvas').forEach(canvas=>{canvas.width=0;canvas.height=0;});Promise.resolve(state.loadingTask?.destroy()).catch(()=>{});hosts.delete(host);}
  function cleanup(){for(const host of hosts.keys())if(!host.isConnected)dispose(host);}
  function normalizeUrl(value){const url=new URL(value,document.baseURI);if(url.protocol!=='https:'&&url.origin!==location.origin)throw new Error('Unsupported PDF URL');url.hash='';return url.href;}
  async function locateQuestion(pdf,q,state){
    const cacheKey=state.url+'#q'+q;if(questionPages.has(cacheKey))return questionPages.get(cacheKey);
    const marker=new RegExp('^'+q+'\\s*[.．]\\s*(?:\\D|$)');
    const start=q===1?Math.max(1,Math.min(state.page,pdf.numPages)):1;
    for(let number=start;number<=Math.min(pdf.numPages,60);number++){
      if(state.disposed)return null;
      let text;try{const page=await pdf.getPage(number);text=await page.getTextContent();}catch{continue;}
      const items=text.items.filter(item=>typeof item.str==='string');
      const found=items.some(item=>marker.test(item.str.trim()));
      let line='',lastY=null,joined=false;
      if(!found)for(const item of items){const y=item.transform?.[5];if(lastY!==null&&Math.abs(y-lastY)>3){if(marker.test(line.trim())){joined=true;break;}line='';}line+=(line?' ':'')+item.str;lastY=y;if(item.hasEOL){if(marker.test(line.trim())){joined=true;break;}line='';lastY=null;}}
      if(found||joined||marker.test(line.trim())){questionPages.set(cacheKey,number);return number;}
    }
    questionPages.set(cacheKey,null);return null;
  }
  function showError(state,message){
    if(state.disposed)return;clearTimeout(state.timeout);state.host.setAttribute('aria-busy','false');state.status.textContent='';state.toolbar.hidden=true;state.wrap.style.minHeight='';state.wrap.replaceChildren();
    const box=element('div','topik-pdf-error'),title=element('h3',null,'Chưa tải được trang đề'),description=element('p',null,message||(state.options.manifest&&!state.options.data?'Chưa tải được ảnh trang đề. Bạn có thể thử lại hoặc mở đúng tệp đề gốc bên dưới.':'Nguồn đề chưa cho phép tải trực tiếp trong trang này. Bài học vẫn còn: mở đúng tệp đề bên dưới, hoặc chọn tệp PDF bạn đã tải.'));
    const actions=element('div','topik-pdf-error-actions');const retry=button('Thử tải lại',()=>mount(state.host,state.url,state.options));const link=element('a','topik-pdf-link','Mở đúng tệp đề');link.href=state.originalUrl;link.target='_blank';link.rel='noopener noreferrer';
    const local=button('Chọn PDF đã tải',()=>input.click()),input=element('input');input.type='file';input.accept='application/pdf,.pdf';input.hidden=true;input.addEventListener('change',async()=>{const file=input.files?.[0];if(!file)return;if(file.size>40*1024*1024){description.textContent='Tệp vượt quá 40 MB. Hãy chọn đúng tệp đề PDF hoặc mở tệp trực tiếp.';return;}try{const data=new Uint8Array(await file.arrayBuffer());mount(state.host,state.url,{...state.options,data});}catch{description.textContent='Không đọc được tệp PDF đã chọn. Hãy thử lại với tệp đề gốc.';}});
    actions.append(retry,link,local,input);box.append(title,description,actions);state.wrap.append(box);
  }
  async function readManifest(state,value){
    const manifestUrl=normalizeUrl(value);if(new URL(manifestUrl).origin!==location.origin)throw new Error('Page manifest must be same-origin');
    state.manifestAbort=new AbortController();
    let manifest;
    if(location.protocol==='file:')manifest=window.localPages[manifestUrl.slice(manifestUrl.lastIndexOf('/assets/')+1)];
    else{
    const response=await fetch(manifestUrl,{signal:state.manifestAbort.signal,credentials:'same-origin'});
    if(!response.ok)throw new Error('Page manifest unavailable');manifest=await response.json();
    }
    if(!Array.isArray(manifest.pages)||manifest.pages.length<1||manifest.pages.length>500)throw new Error('Invalid page manifest');
    return manifest.pages.map(page=>{
      if(!page||typeof page.src!=='string'||!Number.isFinite(page.width)||!Number.isFinite(page.height)||page.width<1||page.height<1||page.width>16000||page.height>16000)throw new Error('Invalid page metadata');
      const src=normalizeUrl(page.src),url=new URL(src);
      if(url.origin!==location.origin||!/[.](?:webp|png|jpe?g)$/i.test(url.pathname))throw new Error('Invalid page image URL');
      return {src,width:page.width,height:page.height};
    });
  }
  async function renderImagePage(state,ticket){
    const meta=state.imagePages[state.page-1],width=Math.max(240,Math.min(state.host.clientWidth-2,1500));state.lastWidth=state.host.clientWidth;
    const image=element('img','topik-pdf-canvas topik-pdf-page-image');image.width=meta.width;image.height=meta.height;image.decoding='async';image.loading='eager';image.alt='Đề bài gốc, trang '+state.page+' trên '+state.pdf.numPages+'. Có thể phóng to để đọc rõ.';image.style.width=Math.floor(width*state.zoom)+'px';image.style.height='auto';
    if(!state.wrap.firstChild)state.wrap.append(element('div','topik-pdf-page-loading','Đang mở trang đề '+state.page+'…'));
    const loaded=await new Promise(resolve=>{
      let settled=false;let timeout;
      const finish=value=>{if(settled)return;settled=true;clearTimeout(timeout);image.onload=null;image.onerror=null;if(state.imageCancel===cancel)state.imageCancel=null;resolve(value);};
      const cancel=()=>{finish(false);image.removeAttribute('src');};state.imageCancel=cancel;
      image.onload=()=>finish(true);image.onerror=()=>finish(false);timeout=setTimeout(()=>finish(false),18000);image.src=meta.src;
    });
    if(state.disposed||ticket!==state.renderTicket)return;
    if(!loaded){showError(state,'Chưa tải được ảnh của trang đề này. Hãy thử tải lại hoặc mở đúng tệp đề gốc.');return;}
    const oldCanvases=[...state.wrap.querySelectorAll('canvas')];state.wrap.replaceChildren(image);oldCanvases.forEach(canvas=>{canvas.width=0;canvas.height=0;});state.host.setAttribute('aria-busy','false');state.status.textContent='';state.pageLabel.textContent='Trang '+state.page+' / '+state.pdf.numPages;remembered.set(state.cacheKey,state.page);state.host.dataset.pdfCurrentPage=String(state.page);
  }
  async function renderPage(state){
    if(state.disposed||!state.pdf)return;const ticket=++state.renderTicket;state.renderTask?.cancel();state.imageCancel?.();state.host.setAttribute('aria-busy','true');state.status.textContent='Đang hiển thị trang '+state.page+'…';state.prev.disabled=state.page<=1;state.next.disabled=state.page>=state.pdf.numPages;state.pageSelect.value=String(state.page);
    try{
      if(state.imagePages){await renderImagePage(state,ticket);return;}
      const page=await state.pdf.getPage(state.page);if(state.disposed||ticket!==state.renderTicket)return;
      const base=page.getViewport({scale:1}),width=Math.max(240,Math.min(state.host.clientWidth-2,1500));state.lastWidth=state.host.clientWidth;
      const cssWidth=width*state.zoom,scale=cssWidth/base.width,viewport=page.getViewport({scale});
      const density=Math.min(window.devicePixelRatio||1,2,Math.sqrt(3000000/(viewport.width*viewport.height)));
      const canvas=element('canvas','topik-pdf-canvas');canvas.width=Math.max(1,Math.floor(viewport.width*density));canvas.height=Math.max(1,Math.floor(viewport.height*density));canvas.style.width=Math.floor(viewport.width)+'px';canvas.style.height=Math.floor(viewport.height)+'px';canvas.setAttribute('role','img');canvas.setAttribute('aria-label','Đề bài PDF, trang '+state.page+' trên '+state.pdf.numPages+'. Dùng nút phóng to để đọc rõ.');
      state.renderTask=page.render({canvasContext:canvas.getContext('2d',{alpha:false}),viewport,transform:density!==1?[density,0,0,density,0,0]:null});await state.renderTask.promise;
      if(state.disposed||ticket!==state.renderTicket)return;const oldCanvases=[...state.wrap.querySelectorAll('canvas')];state.wrap.replaceChildren(canvas);oldCanvases.forEach(old=>{old.width=0;old.height=0;});state.host.setAttribute('aria-busy','false');state.status.textContent=state.locateMessage||'';state.pageLabel.textContent='Trang '+state.page+' / '+state.pdf.numPages;remembered.set(state.cacheKey,state.page);state.host.dataset.pdfCurrentPage=String(state.page);
    }catch(error){if(state.disposed||ticket!==state.renderTicket||error?.name==='RenderingCancelledException')return;showError(state,'Không hiển thị được trang PDF này. Bạn có thể mở tệp gốc hoặc thử tải lại.');}
  }
  async function mount(host,url,options={}){
    if(!(host instanceof Element))return;style();cleanup();dispose(host);let source,originalUrl;try{source=normalizeUrl(url);originalUrl=options.originalUrl?normalizeUrl(options.originalUrl):source;}catch{host.textContent='Đường dẫn đề chưa hợp lệ.';return;}
    const initial=Number(options.page),question=Number(options.question),cacheKey=(options.key||source+'#q'+(question||0))+'#start'+(Number.isInteger(initial)?initial:1)+'#manifest'+(options.manifest||'');
    const state={host,url:source,originalUrl,options:{...options},cacheKey,disposed:false,renderTicket:0,zoom:1,page:Number.isInteger(initial)&&initial>0?initial:1,lastWidth:0};hosts.set(host,state);host.classList.add('topik-pdf');host.setAttribute('aria-busy','true');host.replaceChildren();
    const toolbar=element('div','topik-pdf-toolbar');toolbar.setAttribute('role','group');toolbar.setAttribute('aria-label','Điều khiển trang đề');state.toolbar=toolbar;
    const prev=button('Trang trước',()=>{if(state.pdf&&state.page>1){state.page--;state.locateMessage='';renderPage(state);}}),next=button('Trang sau',()=>{if(state.pdf&&state.page<state.pdf.numPages){state.page++;state.locateMessage='';renderPage(state);}});state.prev=prev;state.next=next;prev.disabled=next.disabled=true;
    const pageLabel=element('label','topik-pdf-select-label'),pageText=element('span',null,'Trang'),pageSelect=element('select');pageSelect.setAttribute('aria-label','Chọn trang đề');state.pageSelect=pageSelect;pageSelect.disabled=true;pageLabel.append(pageText,pageSelect);pageSelect.addEventListener('change',()=>{state.page=Number(pageSelect.value);state.locateMessage='';renderPage(state);});
    const zoomLabel=element('label','topik-pdf-select-label topik-pdf-zoom-label'),zoomText=element('span',null,'Cỡ hiển thị'),zoom=element('select');zoom.setAttribute('aria-label','Cỡ hiển thị đề');for(const [value,label] of [[1,'Vừa màn hình'],[1.35,'Phóng to 135%'],[1.7,'Phóng to 170%'],[2,'Phóng to 200%']]){const option=element('option',null,label);option.value=String(value);zoom.append(option);}zoom.addEventListener('change',()=>{state.zoom=Number(zoom.value);renderPage(state);});zoomLabel.append(zoomText,zoom);toolbar.append(prev,pageLabel,next,zoomLabel);
    const status=element('div','topik-pdf-status','Đang tải đề bài…');status.setAttribute('role','status');status.setAttribute('aria-live','polite');state.status=status;const progress=element('progress','topik-pdf-progress');progress.removeAttribute('value');status.append(progress);
    const wrap=element('div','topik-pdf-canvas-wrap');state.wrap=wrap;const footer=element('div','topik-pdf-footer'),pageCount=element('span',null,'Trang đề'),open=element('a',null,'Mở tệp gốc');open.href=originalUrl;open.target='_blank';open.rel='noopener noreferrer';state.pageLabel=pageCount;footer.append(pageCount,open);host.append(toolbar,status,wrap,footer);
    state.timeout=setTimeout(()=>{if(!state.pdf&&!state.disposed){state.timedOut=true;state.manifestAbort?.abort();Promise.resolve(state.loadingTask?.destroy()).catch(()=>{});showError(state,'Tải đề lâu hơn dự kiến. Bạn có thể thử lại, mở đúng tệp đề hoặc chọn tệp PDF đã tải.');}},20000);
    try{
      if(options.manifest&&!options.data){
        state.imagePages=await readManifest(state,options.manifest);if(state.disposed||state.timedOut)return;state.pdf={numPages:state.imagePages.length};
      }else{
      const pdfjs=await engine();if(state.disposed)return;
      state.loadingTask=pdfjs.getDocument({...(options.data?{data:options.data.slice()}:{url:source}),cMapUrl:vendor+'cmaps/',cMapPacked:true,standardFontDataUrl:vendor+'standard_fonts/',wasmUrl:vendor+'wasm/',disableAutoFetch:true,disableStream:true,disableRange:true});
      state.loadingTask.onProgress=({loaded,total})=>{if(state.disposed||state.timedOut)return;if(total){progress.max=total;progress.value=loaded;}};
      state.pdf=await state.loadingTask.promise;
      }
      clearTimeout(state.timeout);if(state.disposed||state.timedOut)return;
      for(let i=1;i<=state.pdf.numPages;i++){const option=element('option',null,i+' / '+state.pdf.numPages);option.value=String(i);pageSelect.append(option);}pageSelect.disabled=false;
      if(remembered.has(cacheKey))state.page=remembered.get(cacheKey);
      else if(!state.imagePages&&Number.isInteger(question)&&question>=1){status.textContent='Đang mở đúng câu '+question+'…';const located=await locateQuestion(state.pdf,question,state);if(located)state.page=located;else if(question>1)state.locateMessage='Chưa tìm được tự động vị trí câu '+question+'. Dùng Chọn trang đề để đến câu được giao.';}
      state.page=Math.max(1,Math.min(state.page,state.pdf.numPages));await renderPage(state);
      if(!state.disposed&&typeof ResizeObserver!=='undefined'){state.observer=new ResizeObserver(()=>{if(state.disposed||Math.abs(state.host.clientWidth-state.lastWidth)<3)return;cancelAnimationFrame(state.resizeFrame);state.resizeFrame=requestAnimationFrame(()=>renderPage(state));});state.observer.observe(host);}
    }catch(error){clearTimeout(state.timeout);if(!state.disposed&&!state.timedOut)showError(state);}
  }
  function mountAll(){cleanup();document.querySelectorAll('[data-pdf-url]').forEach(host=>{const url=host.dataset.pdfUrl,signature=[url,host.dataset.pdfPage,host.dataset.pdfQuestion,host.dataset.pdfKey,host.dataset.pdfOriginal,host.dataset.pageManifest].join('|');if(hosts.get(host)?.signature===signature)return;mount(host,url,{page:Number(host.dataset.pdfPage)||1,question:Number(host.dataset.pdfQuestion)||0,key:host.dataset.pdfKey,originalUrl:host.dataset.pdfOriginal||url,manifest:host.dataset.pageManifest});const state=hosts.get(host);if(state)state.signature=signature;});}
  window.TopikPDF={mount,mountAll,destroy:dispose,destroyAll:()=>{for(const host of [...hosts.keys()])dispose(host);},currentPage:host=>hosts.get(host)?.page||null};
  window.addEventListener('pagehide',()=>window.TopikPDF.destroyAll());
  // Safari restores the DOM from its back/forward cache after a source link opens.
  window.addEventListener('pageshow',event=>{if(event.persisted)mountAll();});
})();
