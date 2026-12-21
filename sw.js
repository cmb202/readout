// Offline support: every file is fetched fresh when online and kept for offline use.
// Whenever the week list loads, every week it names is saved too, so all weeks read offline.
const CACHE='readout-v2';
const SHELL=['./','index.html','weeks.json','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return;
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    try{
      const res=await fetch(req,{cache:'no-cache'});
      if(res.ok){
        cache.put(req,res.clone());
        if(req.url.endsWith('weeks.json'))res.clone().json().then(ws=>cache.addAll([...ws.map(w=>'weeks/'+w.file),...ws.filter(w=>w.trend).map(w=>'trends/'+w.trend)])).catch(()=>{});
      }
      return res;
    }catch{
      return (await cache.match(req,{ignoreSearch:true}))||(req.mode==='navigate'&&await cache.match('index.html'))||Response.error();
    }
  })());
});
