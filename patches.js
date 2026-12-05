(function(){
var V="2026-12-04.11",VV="2026-12-04.7";
var NEWS={"2026-12-04.11":["Mischrechner nach den Merkblättern korrigiert: Pastellone (gebrauchsfertig, nicht verdünnen), Silikat Fixativ (gebrauchsfertig), Aurea Metall 2.0 und New Super Sil (Wasser bis 10 %).","P5 zeigt die Wassermenge an.","Der Hinweis „Was ist neu?“ erscheint nach jedem Update einmal."]};
var MB=[["Unico .pdf","Unico","e"],["Primer Unico -1.pdf","Primer Unico","e"],["P5 .2026_compressed-1.pdf","P5 Versiegelung","e"],["Fondo Unico .pdf","Fondo Unico","e"],["Pozzolanico .pdf","Pozzolanico","e"],["Super Level 50  .pdf","Super Level 50","e"],["Loft .pdf","Loft","e"],["Silikat Fixativ .pdf","Silikat Fixativ","a"],["Quarzgrund  .pdf","Quarzgrund","a"],["Universal T1 .pdf","Universal T1","a"],["Oxidation .pdf","Oxidation","a"],["Polvere Media  2026_compressed.pdf","Polvere Media 2026","a"],["Marmoree .pdf","Marmoree","a"],["Stuccolustro .pdf","Stuccolustro","a"],["Pastellone .pdf","Pastellone","a"],["Carrara  .pdf","Carrara","a"],["Limewash .pdf","Limewash","a"],["New Super .pdf","New Super Sil","a"],["Aurea.2.0 .pdf","Aurea 2.0","a"]];
var VALS={v_fk:1,v_fa:10,v_w1:2.8,v_w2:3,v_sk:1.7,v_sa:20,v_sw1:3.8,v_sw2:4.2,v_prg:100,v_lg:0.8,v_lf:0.4,v_lp:0.25,v_um:0.9,v_uf:0.33,v_ue:0.2,v_5wet:20,v_5a:10,v_5b:1,v_5g:2.5,v_5h:0.25};
var REN=[["Pastellone 2.0 (Pulver-Kit)","Pastellone (gebrauchsfertig)"],["Universal Fondo T1","Universal Grund T1 (708)"],["Fissativo (138)","Silikat Fixativ (702)"],["Aurea Metall 2.0 (Spritzen/Rollen)","Aurea Metall 2.0 (Spachteln/Spritzen)"]];
var KEY="calce_seen_version",VK="calce_vals_applied";
function esc(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function f(x,d){return x.toFixed(d).replace(".",",")}
function list(g){var o="<ul>";MB.forEach(function(m){if(m[2]===g)o+='<li><a href="Merkbl%C3%A4tter/'+encodeURIComponent(m[0])+'" target="_blank" rel="noopener">'+esc(m[1])+' (PDF)</a></li>'});return o+"</ul>"}
function lib(){var d=document.querySelector("details.card");if(!d)return;var s=d.querySelector("summary");if(!s||s.textContent.indexOf("Merkbl")<0)return;
 d.innerHTML="<summary>Technische Merkblätter</summary><h2>Im Einsatz</h2>"+list("e")+"<h2>Archiv · für später</h2>"+list("a")}
function ren(){try{var s=document.getElementById("mv_sel");if(!s)return;for(var i=0;i<s.options.length;i++){var o=s.options[i],t=o.text.trim();for(var j=0;j<REN.length;j++){if(t===REN[j][0]&&o.text!==REN[j][1])o.text=REN[j][1]}}}catch(e){}}
function gv(id,d){var e=document.getElementById(id);var x=e?parseFloat(String(e.value).replace(",",".")):NaN;return isFinite(x)&&x>0?x:d}
function mvfix(){try{
 var s=document.getElementById("mv_sel"),o=document.getElementById("mv_out"),n=document.getElementById("mv_n"),l=document.getElementById("mv_l"),nt=document.getElementById("mv_note");
 if(!s||!o||!n)return;
 var box=document.getElementById("p5w");var t=s.options[s.selectedIndex]?s.options[s.selectedIndex].text:"";
 var A=parseFloat(String(n.value).replace(",","."));
 var wtxt=null,lines=null,note=null,label=null;
 if(isFinite(A)&&A>0){
  if(t.indexOf("P5")>=0){var a=gv("v_5a",10),b=gv("v_5b",1),w=gv("v_5wet",20),B=A*b/a,W=(A+B)*w/100;
   wtxt="Wasser ("+String(w).replace(".",",")+" % der Mischung A + B): ca. "+Math.round(W*1000)+" g (≈ "+f(W,2)+" l). Erst nach dem Mischen von A und B zugeben."}
  else if(t.indexOf("New Super")>=0){wtxt="Wasser höchstens (10 % beim Schlussanstrich): "+f(A*0.1,1)+" l. Der Grundanstrich mit Universal Grund T1 verträgt bis zu 20 %."}
  else if(t.indexOf("Pastellone")>=0){label="Material (kg)";
   lines=["Reichweite je Schicht: Fondo ca. "+f(A/1.4,1)+" m² (1,4 kg/m²), Finish ca. "+f(A/0.4,1)+" m² (0,4 kg/m²).","Gebinde: Fondo 15 kg, Finish 6 kg. "+f(A,1)+" kg entsprechen "+f(A/15,2)+" Fondo-Eimern bzw. "+f(A/6,2)+" Finish-Eimern."];
   note="Gebrauchsfertige Paste, nicht verdünnen. Vor der Verarbeitung mindestens 5 Minuten mit einem elektrischen Doppelquirl bei hoher Drehzahl rühren. Quelle: Merkblatt Pastellone."}
  else if(t.indexOf("Silikat Fixativ")>=0){label="Fixativ (L)";
   lines=[f(A,1)+" l reichen für ca. "+f(A/0.1,0)+" m² je Anstrich (ca. 100 ml/m²).","Gebinde 5 l: "+f(A/5,2)+" Gebinde."];
   note="Gebrauchsfertig eingestellt, nicht mit Wasser mischen. Frühestens nach 2 Stunden überarbeitbar (20 °C / 65 % r. F.). Quelle: Merkblatt Silikat Fixativ."}
  else if(t.indexOf("Aurea")>=0){
   lines=[f(A,1)+" kg reichen für ca. "+f(A/0.25,1)+" m² je Schicht (ca. 0,25 kg/m²).","Gebinde ca. 1 kg: "+f(A,1)+" Set(s)."];
   note="Die Komponenten sind im Gebinde im richtigen Verhältnis abgepackt und gehen restlos in die Mischung. Erst A und B ca. 30 Sekunden mischen, dann das Metall zugeben und 1 Minute bei geringer Drehzahl mischen. Verarbeitungszeit ca. 6–8 Stunden bei 20 °C. Ein Wasserzusatz steht im Merkblatt nicht."}
 }
 if(wtxt){if(!box){box=document.createElement("div");box.id="p5w";box.className="note ok";o.parentNode.insertBefore(box,o.nextSibling)}
  box.style.display="";if(box.textContent!==wtxt)box.textContent=wtxt}
 else if(box)box.style.display="none";
 if(lines){var txt=lines.join("");if(o.textContent!==txt)o.innerHTML=lines.map(function(x){return '<div style="margin:6px 0">'+esc(x)+'</div>'}).join("");
  if(label&&l&&l.textContent!==label)l.textContent=label;
  if(nt&&note&&nt.textContent!==note)nt.textContent=note}
}catch(e){}}
function vals(){try{
 var done=null;try{done=localStorage.getItem(VK)}catch(e){}
 if(done===VV||done===V)return;
 var n=0;Object.keys(VALS).forEach(function(id){var e=document.getElementById(id);if(!e)return;e.value=VALS[id];["input","change"].forEach(function(t){e.dispatchEvent(new Event(t,{bubbles:true}))});n++});
 if(n>=10){try{localStorage.setItem(VK,VV)}catch(e){}}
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
 ren();setTimeout(ren,800);
 try{var ms=document.getElementById("mv_sel");if(ms&&window.MutationObserver)new MutationObserver(ren).observe(ms,{childList:true})}catch(e){}
 setInterval(mvfix,400);
 setTimeout(vals,500);
 var seen=null;try{seen=localStorage.getItem(KEY)}catch(e){}
 var v=document.getElementById("ver");
 if(v&&!document.getElementById("newsb")){var a=document.createElement("button");a.id="newsb";a.textContent=" · Was ist neu?";a.style.cssText="border:0;background:none;color:#3546b8;font:inherit;text-decoration:underline;padding:0";a.onclick=show;v.parentNode.appendChild(a)}
 if(seen!==V)show()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
