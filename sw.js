/* Only public files from this project are eligible. No personal data in these caches. */
importScripts('offline-list.js');
const meta=self.TOPIK_FILES,root=self.registration.scope,prefix='topik-'+root+'-';
const absolute=p=>new URL(p,root).href;
const coreKey=prefix+meta.version,mediaKey=prefix+'public-assets';
const media=new Map(Object.entries(meta.media).map(([path,hash])=>[absolute(path),absolute(path)+'?rev='+hash]));
const allowed=new Set(meta.files.map(absolute)),compact=new Set(meta.compact.map(absolute));
const stored=link=>media.get(link)||link;
function canonical(url){
  const u=new URL(url);
  if(u.origin===location.origin&&u.pathname===new URL(root).pathname)u.pathname+='index.html';
  u.search='';u.hash='';
  return allowed.has(u.href)?u.href:null;
}
async function download(cache,link){
  const r=await fetch(link,{cache:'reload',credentials:'same-origin'});
  if(r.status!==200||r.redirected||!link.endsWith('.html')&&r.headers.get('content-type')?.includes('text/html'))throw Error('File unavailable');
  await cache.put(stored(link),r);
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const cache=await caches.open(coreKey);
  await Promise.all(meta.core.map(path=>download(cache,absolute(path))));
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const cache=await caches.open(mediaKey),current=new Set(media.values());
  for(const req of await cache.keys())if(!current.has(req.url))await cache.delete(req);
  for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==coreKey&&k!==mediaKey)await caches.delete(k);
  await self.clients.claim();
})()));
async function ranged(response,range){
  const bytes=await response.arrayBuffer(),length=bytes.byteLength;
  const m=/^bytes=(\d*)-(\d*)$/.exec(range);
  if(!m||!m[1]&&!m[2])return new Response(bytes,{headers:response.headers});
  const start=m[1]?Number(m[1]):Math.max(0,length-Number(m[2]));
  const end=m[1]&&m[2]?Math.min(Number(m[2]),length-1):length-1;
  if(start>end||start>=length)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+length}});
  return new Response(bytes.slice(start,end+1),{status:206,headers:{'Accept-Ranges':'bytes','Content-Type':response.headers.get('Content-Type')||'audio/mpeg','Content-Range':`bytes ${start}-${end}/${length}`,'Content-Length':String(end-start+1)}});
}
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const link=canonical(req.url);if(!link)return;
  e.respondWith((async()=>{
    const cache=await caches.open(media.has(link)?mediaKey:coreKey),hit=await cache.match(stored(link));
    if(hit)return req.headers.get('range')?ranged(hit,req.headers.get('range')):hit;
    const response=await fetch(req);
    if(response.status===200&&!response.redirected&&!response.headers.get('content-type')?.includes('text/html')){
      try{await cache.put(stored(link),response.clone());}catch{}
    }
    return response;
  })());
});
let loading=false;
self.addEventListener('message',e=>{
  const port=e.ports[0];if(!port||!['check','download','compact'].includes(e.data))return;
  e.waitUntil((async()=>{
    const core=await caches.open(coreKey),assets=await caches.open(mediaKey);
    const cached=new Set([...(await core.keys()),...(await assets.keys())].map(req=>req.url));
    let done=0,lite=0,quota=false;
    const missing=[],bonus=[];
    for(const link of allowed){
      if(cached.has(stored(link))){done++;if(compact.has(link))lite++;}
      else (compact.has(link)?missing:bonus).push(link);
    }
    const report=state=>port.postMessage({state,done,total:allowed.size,bytes:meta.bytes,lite,needed:compact.size,small:meta.small,quota});
    if(e.data==='check'||loading)return report('ready');
    loading=true;
    try{
      const batch=async queue=>{
        const next=async()=>{while(queue.length&&!quota){
          const link=queue.shift();
          try{await download(media.has(link)?assets:core,link);done++;if(compact.has(link))lite++;}
          catch(err){if(err.name==='QuotaExceededError')quota=true;}
          if(done%5===0)report('loading');
        }};
        await Promise.all(Array.from({length:4},next));
      };
      await batch(missing);
      if(e.data==='download'&&!quota)await batch(bonus);
      report('ready');
    }finally{loading=false;}
  })().catch(()=>port.postMessage({state:'error'})));
});
