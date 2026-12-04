(function(){
var V="2026-12-04.5";
var NEWS={"2026-12-04.5":["Technische Merkblätter: Alle 19 Merkblätter liegen jetzt im Ordner Merkblätter und sind in der Liste.","Neu dabei: P5 Versiegelung, Fondo Unico, Pozzolanico, Super Level 50, Loft, Universal T1, Carrara, Limewash, New Super Sil und Aurea 2.0.","Der Hinweis „Was ist neu?“ erscheint nach jedem Update einmal."]};
var MB=[["Unico .pdf","Unico","e"],["Primer Unico -1.pdf","Primer Unico","e"],["P5 .2026_compressed-1.pdf","P5 Versiegelung","e"],["Fondo Unico .pdf","Fondo Unico","e"],["Pozzolanico .pdf","Pozzolanico","e"],["Super Level 50  .pdf","Super Level 50","e"],["Loft .pdf","Loft","e"],["Silikat Fixativ .pdf","Silikat Fixativ","a"],["Quarzgrund  .pdf","Quarzgrund","a"],["Universal T1 .pdf","Universal T1","a"],["Oxidation .pdf","Oxidation","a"],["Polvere Media  2026_compressed.pdf","Polvere Media 2026","a"],["Marmoree .pdf","Marmoree","a"],["Stuccolustro .pdf","Stuccolustro","a"],["Pastellone .pdf","Pastellone","a"],["Carrara  .pdf","Carrara","a"],["Limewash .pdf","Limewash","a"],["New Super .pdf","New Super Sil","a"],["Aurea.2.0 .pdf","Aurea 2.0","a"]];
var KEY="calce_seen_version";
function esc(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function list(g){var o="<ul>";MB.forEach(function(m){if(m[2]===g)o+='<li><a href="Merkbl%C3%A4tter/'+encodeURIComponent(m[0])+'" target="_blank" rel="noopener">'+esc(m[1])+' (PDF)</a></li>'});return o+"</ul>"}
function lib(){var d=document.querySelector("details.card");if(!d)return;var s=d.querySelector("summary");if(!s||s.textContent.indexOf("Merkbl")<0)return;
 d.innerHTML="<summary>Technische Merkblätter</summary><h2>Im Einsatz</h2>"+list("e")+"<h2>Archiv · für später</h2>"+list("a")}
function show(){
 var l=NEWS[V]||[];if(!l.length)return;
 var d=document.createElement("div");
 d.style.cssText="position:fixed;inset:0;z-index:99999;background:rgba(22,28,64,.55);display:flex;align-items:center;justify-content:center;padding:18px";
 var b=document.createElement("div");
 b.style.cssText="background:#fff;color:#161c40;border-radius:16px;padding:18px;max-width:420px;width:100%;box-shadow:0 10px 40px rgba(0,0,0,.3);font-family:inherit";
 var h=document.createElement("h2");h.textContent="Was ist neu? · Version "+V;h.style.cssText="margin:0 0 10px;font-size:18px";
 var u=document.createElement("ul");u.style.cssText="margin:0 0 14px;padding-left:20px;line-height:1.5;font-size:15px";
 l.forEach(function(t){var i=document.createElement("li");i.textContent=t;u.appendChild(i)});
 var k=document.createElement("button");k.textContent="Verstanden";
 k.style.cssText="width:100%;padding:12px;border:0;border-radius:12px;background:#3546b8;color:#fff;font-size:16px;font-weight:600";
 k.onclick=function(){try{localStorage.setItem(KEY,V)}catch(e){}d.remove()};
 b.appendChild(h);b.appendChild(u);b.appendChild(k);d.appendChild(b);document.body.appendChild(d)}
function init(){
 lib();
 var seen=null;try{seen=localStorage.getItem(KEY)}catch(e){}
 var v=document.getElementById("ver");
 if(v&&!document.getElementById("newsb")){var a=document.createElement("button");a.id="newsb";a.textContent=" · Was ist neu?";a.style.cssText="border:0;background:none;color:#3546b8;font:inherit;text-decoration:underline;padding:0";a.onclick=show;v.parentNode.appendChild(a)}
 if(seen!==V)show()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
