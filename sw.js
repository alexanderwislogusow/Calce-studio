const C="calce-studio-v23";
const ASSETS=["./","./index.html","./klimasil.js","./patches.js","./pdf-import.js","./einheiten.js","./aufbau.js","./erledigt.js","./bereiche.js","./abdichtung.js","./waende.js","./faltbar.js","./farbe-misch.js","./layout5.js","./layouts.js","./kleinkram.js","./raeume.js","./einklappen.js","./redesign.js","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=="GET")return;
 if(u.searchParams.has("nc"))return; /* Update-Check immer frisch vom Netz */
 if(u.origin===location.origin&&/\.pdf$/i.test(u.pathname))return;
 if(u.origin===location.origin&&r.mode==="navigate"){
  e.respondWith(fetch(r).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(C).then(c=>c.put("./index.html",cp))}return res}).catch(()=>caches.match("./index.html")));return}
 if(u.origin===location.origin||u.hostname==="www.gstatic.com"){
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>{
   const net=fetch(r).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>hit);
   return hit||net}))}});
