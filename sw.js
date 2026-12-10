const V="2026-12-09.7";
const C="calce-studio-v20";
const ASSETS=["./","./index.html","./klimasil.js","./patches.js","./pdf-import.js","./einheiten.js","./aufbau.js","./erledigt.js","./bereiche.js","./abdichtung.js","./waende.js","./faltbar.js","./farbe-misch.js","./layout5.js","./layouts.js","./kleinkram.js","./raeume.js","./einklappen.js","./fondo.js","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
const HOME=/(^|\/)(index\.html)?$/;
const BOOT='<style id="bootcss">html:not(.rdy) body{opacity:0}html.rdy body{transition:opacity .15s}</style>';
const RDY='<script>(function(){function g(){document.documentElement.classList.add("rdy")}document.addEventListener("DOMContentLoaded",function(){setTimeout(function(){requestAnimationFrame(g)},60)});setTimeout(g,2500)})()</script>';
function fix(t){return t.replace(/const APP_VERSION="[^"]*"/,'const APP_VERSION="'+V+'"').replace("</head>",BOOT+"</head>").replace("</body>",'<script src="klimasil.js?v='+V+'"></script><script src="patches.js?v='+V+'"></script><script src="pdf-import.js?v='+V+'"></script><script src="einheiten.js?v='+V+'"></script><script src="aufbau.js?v='+V+'"></script><script src="erledigt.js?v='+V+'"></script><script src="bereiche.js?v='+V+'"></script><script src="abdichtung.js?v='+V+'"></script><script src="waende.js?v='+V+'"></script><script src="faltbar.js?v='+V+'"></script><script src="farbe-misch.js?v='+V+'"></script><script src="layout5.js?v='+V+'"></script><script src="layouts.js?v='+V+'"></script><script src="kleinkram.js?v='+V+'"></script><script src="raeume.js?v='+V+'"></script><script src="einklappen.js?v='+V+'"></script><script src="fondo.js?v='+V+'"></script>'+RDY+'</body>')}
async function page(r){let res;try{res=await fetch(r);if(res&&res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}}catch(x){res=await caches.match(r,{ignoreSearch:true})}
 if(!res)return fetch(r);const t=await res.text();return new Response(fix(t),{status:res.status,headers:{"Content-Type":"text/html;charset=utf-8"}})}
async function fresh(r){const res=await fetch(r);if(!res.ok)return res;const t=await res.text();return new Response(fix(t),{status:res.status,headers:{"Content-Type":"text/html;charset=utf-8"}})}
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=="GET")return;
 if(u.origin===location.origin&&/(klimasil|patches|pdf-import|einheiten|aufbau|erledigt|bereiche|abdichtung|waende|faltbar|farbe-misch|layout5|layouts|kleinkram|raeume|einklappen|fondo)\.js$/.test(u.pathname)){const key=u.origin+u.pathname;e.respondWith(fetch(new Request(key,{cache:"reload"})).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(key,cp))}return res}).catch(()=>caches.match(key)));return}
 if(u.origin===location.origin&&u.searchParams.has("nc")&&HOME.test(u.pathname)){e.respondWith(fresh(r));return}
 if(u.searchParams.has("nc"))return;
 if(u.origin===location.origin&&/\.pdf$/i.test(u.pathname))return;
 if(u.origin===location.origin&&r.mode==="navigate"&&HOME.test(u.pathname)){e.respondWith(page(r));return}
 if(u.origin===location.origin||u.hostname==="www.gstatic.com"){
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>{const net=fetch(r).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>hit);return hit||net}))}});
