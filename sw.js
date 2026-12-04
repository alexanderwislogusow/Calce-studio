const C="calce-studio-v3";
const ASSETS=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{let r=e.request;const u=new URL(r.url);
 if(r.method!=="GET"||u.searchParams.has("nc"))return;
 if(u.origin===location.origin&&/\/merkblaetter\//.test(u.pathname)){e.respondWith(fetch(u.pathname.replace("/merkblaetter/","/Merkblaetter/")));return}
 if(u.origin===location.origin||u.hostname==="www.gstatic.com"){
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>{const net=fetch(r).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>hit);return hit||net}))}});
