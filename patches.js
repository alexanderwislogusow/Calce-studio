(function(){
var V="2026-12-04.7";
var NEWS={"2026-12-04.7":["Fondo Pozzolanico für Loft: 1 kg/m² und 2,8–3,0 l Wasser je 10-kg-Eimer.","P5: Wasserzugabe 20 % nach Merkblatt, Mischung 10 : 1 nach Gewicht.","Der Hinweis „Was ist neu?“ erscheint nach jedem Update einmal."]};
var MB=[["Unico .pdf","Unico","e"],["Primer Unico -1.pdf","Primer Unico","e"],["P5 .2026_compressed-1.pdf","P5 Versiegelung","e"],["Fondo Unico .pdf","Fondo Unico","e"],["Pozzolanico .pdf","Pozzolanico","e"],["Super Level 50  .pdf","Super Level 50","e"],["Loft .pdf","Loft","e"],["Silikat Fixativ .pdf","Silikat Fixativ","a"],["Quarzgrund  .pdf","Quarzgrund","a"],["Universal T1 .pdf","Universal T1","a"],["Oxidation .pdf","Oxidation","a"],["Polvere Media  2026_compressed.pdf","Polvere Media 2026","a"],["Marmoree .pdf","Marmoree","a"],["Stuccolustro .pdf","Stuccolustro","a"],["Pastellone .pdf","Pastellone","a"],["Carrara  .pdf","Carrara","a"],["Limewash .pdf","Limewash","a"],["New Super .pdf","New Super Sil","a"],["Aurea.2.0 .pdf","Aurea 2.0","a"]];
var VALS={v_fk:1,v_fa:10,v_w1:2.8,v_w2:3,v_sk:1.7,v_sa:20,v_sw1:3.8,v_sw2:4.2,v_prg:100,v_lg:0.8,v_lf:0.4,v_lp:0.25,v_um:0.9,v_uf:0.33,v_ue:0.2,v_5wet:20,v_5a:10,v_5b:1,v_5g:2.5,v_5h:0.25};
var KEY="calce_seen_version",VK="calce_vals_applied";
function esc(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function list(g){var o="<ul>";MB.forEach(function(m){if(m[2]===g)o+='<li><a href="Merkbl%C3%A4tter/'+encodeURIComponent(m[0])+'" target="_blank" rel="noopener">'+esc(m[1])+' (PDF)</a></li>'});return o+"</ul>"}
function lib(){var d=document.querySelector("details.card");if(!d)return;var s=d.querySelector("summary");if(!s||s.textContent.indexOf("Merkbl")<0)return;
 d.innerHTML="<summary>Technische Merkblätter</summary><h2>Im Einsatz</h2>"+list("e")+"<h2>Archiv · für später</h2>"+list("a")}
function vals(){try{
 var done=null;try{done=localStorage.getItem(VK)}catch(e){}
 if(done===V)return;
 var n=0;Object.keys(VALS).forEach(function(id){var e=document.getElementById(id);if(!e)return;e.value=VALS[id];["input","change"].forEach(function(t){e.dispatchEvent(new Event(t,{bubbles:true}))});n++});
 document.querySelectorAll(".src").forEach(function(s){var t=s.textContent;
  if(t.indexOf("Laut Kompendium: Fondo")>=0||t.indexOf("Herstellermerkblätter: Fondo")>=0)s.textContent="Herstellermerkblätter: Fondo Pozzolanico für Loft 10 kg mit 2,8–3,0 l Wasser (plus 3 kg Marble Chips White), ca. 1 kg/m² bei 1 mm. Im Nassbereich (Unico) 2,5–2,8 l und bis 2 mm. Super Level 50 20 kg mit 3,8–4,2 l (Fließspachtel) bzw. 2,8–3,2 l (Gefälle), ca. 1,7 kg/m² je mm.";
  if(t.indexOf("Loft grob 0,8")>=0||t.indexOf("Loft laut Merkblatt")>=0)s.textContent="Loft laut Merkblatt: grob 0,8, fein 0,4, Porzellan 0,25 kg/m² je Schicht (Gebinde 12 / 6 / 2,5 kg). Unico: Medio 0,9 kg/m² (12,5 kg), Fino 0,33 (10 kg), Extrafino 0,20 (5 kg). Gebinde Loft/Unico je Produkt prüfen."});
 if(n>=10){try{localStorage.setItem(VK,V)}catch(e){}}
}catch(e){}}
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
 setTimeout(vals,500);
 var seen=null;try{seen=localStorage.getItem(KEY)}catch(e){}
 var v=document.getElementById("ver");
 if(v&&!document.getElementById("newsb")){var a=document.createElement("button");a.id="newsb";a.textContent=" · Was ist neu?";a.style.cssText="border:0;background:none;color:#3546b8;font:inherit;text-decoration:underline;padding:0";a.onclick=show;v.parentNode.appendChild(a)}
 if(seen!==V)show()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
