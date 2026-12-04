const V="2026-12-04.3";
const C="calce-studio-v8";
const ASSETS=["./","./index.html","./patches.js","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
const HOME=/(^|\/)(index\.html)?$/;
const ALIAS={"Primer-Unico.pdf":"Primer%20Unico%20.pdf","Silikat-Fixativ.pdf":"Silikat%20Fixativ%20.pdf"};
function fix(t){return t.replace(/merkblaetter\//g,"Merkblaetter/").replace(/const APP_VERSION="[^"]*"/,'const APP_VERSION="'+V+'"').replace("</body>",'<script src="patches.js"></script></body>')}
async function page(r){let res;try{res=await fetch(r);if(res&&res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}}catch(x){res=await caches.match(r,{ignoreSearch:true})}
 if(!res)return fetch(r);const t=await res.text();return new Response(fix(t),{status:res.status,headers:{"Content-Type":"text/html;charset=utf-8"}})}
async function fresh(r){const res=await fetch(r);if(!res.ok)return res;const t=await res.text();return new Response(fix(t),{status:res.status,headers:{"Content-Type":"text/html;charset=utf-8"}})}
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=="GET")return;
 if(u.origin===location.origin&&u.searchParams.has("nc")&&HOME.test(u.pathname)){e.respondWith(fresh(r));return}
 if(u.searchParams.has("nc"))return;
 const m=u.pathname.match(/\/Merkblaetter\/([^\/]+)$/);
 if(u.origin===location.origin&&m&&ALIAS[m[1]]){e.respondWith(fetch(u.pathname.replace(m[1],ALIAS[m[1]])));return}
 if(u.origin===location.origin&&/\/merkblaetter\//.test(u.pathname)){e.respondWith(fetch(u.pathname.replace("/merkblaetter/","/Merkblaetter/")));return}
 if(u.origin===location.origin&&/\.pdf$/i.test(u.pathname))return;
 if(u.origin===location.origin&&r.mode==="navigate"&&HOME.test(u.pathname)){e.respondWith(page(r));return}
 if(u.origin===location.origin||u.hostname==="www.gstatic.com"){
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>{const net=fetch(r).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>hit);return hit||net}))}});
