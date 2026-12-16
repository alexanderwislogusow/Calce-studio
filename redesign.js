/* Calce Studio 2.0 – neues Bedienkonzept (Heute · Projekte · Farbe · Lager · Mehr,
   Projekt-Zentrale mit Ablauf 1–6). Lädt als letztes Skript und ordnet die
   vorhandenen Bildschirme neu, ohne Daten oder Funktionen zu verändern. */
(function(){
"use strict";
function $(i){return document.getElementById(i)}
function E(s){return typeof esc==="function"?esc(s):String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function F1(x){return (Math.round((+x||0)*10)/10).toString().replace(".",",")}
var ST={arb:"In Arbeit",gep:"Geplant",end:"Beendet"};
function stOf(p){return p&&p.status==="gep"||p&&p.status==="end"?p.status:"arb"}
function nextOf(p){try{var S=mkSteps(p),c=S.filter(function(s){return!s.opt}),d=c.filter(function(s){return p.done&&p.done[s.id]}).length,n=c.find(function(s){return!(p.done&&p.done[s.id])});return{d:d,t:c.length,n:n?n.t:"",pc:c.length?Math.round(d/c.length*100):0}}catch(e){return{d:0,t:0,n:"",pc:0}}}
function shopCount(p){try{var cur=PR.cur;PR.cur=p.id;var n=aggBuy(mkSteps(p)).length;PR.cur=cur;return n}catch(e){return 0}}

/* ---------- Design-System ---------- */
function css(){
 var s=document.createElement("style");s.id="rd-css";
 s.textContent=
 ":root{--bg:#F2EEE6;--s1:#FFFEF9;--s2:#EAE4D6;--bd:#D8D0BE;--t:#211D16;--m:#5B5546;--a:#B5441C;--a2:#8F3312;--ok:#1C6B35;--warn:#8A5A00;--er:#A61C1C}"
 +"body.dark{--bg:#1B1915;--s1:#28241D;--s2:#353026;--bd:#4A4436;--t:#F4EFE3;--m:#C4BBA6;--ok:#7FD79B;--warn:#E8C26A;--er:#F09A8F}"
 +"body{background:var(--bg);color:var(--t);padding-bottom:104px}"
 +".hd{background:linear-gradient(130deg,#3A342A,#5B4A36 70%,#8A6A45);border-radius:24px}"
 +"body.dark .hd{background:linear-gradient(130deg,#28241D,#3A3126)}"
 +".brand{color:#E8DCC8}.hd p{color:#EFE6D4}"
 +".card{background:var(--s1);border:1.5px solid var(--bd);border-radius:18px;box-shadow:0 2px 10px rgba(60,48,25,.10)}"
 +"body.dark .card{box-shadow:none}"
 +"input,select,textarea{background:var(--s1);color:var(--t);border:1.5px solid var(--bd)}"
 +".seg{background:var(--s2);border-color:var(--bd)}.seg button{color:var(--m);min-height:48px}.seg button.on{background:var(--s1);color:var(--t);box-shadow:0 2px 8px rgba(60,48,25,.15)}"
 +".btn{background:var(--a);border-radius:16px;min-height:56px;box-shadow:0 2px 10px rgba(60,48,25,.18)}"
 +".btn.g{background:var(--s1);color:var(--t);border:1.5px solid var(--bd);box-shadow:none}"
 +".pill{background:var(--s1);border:1.5px solid var(--bd);color:var(--t)}"
 +"#hm5,#lay_pick,.lay-ui,#p5 .lay-acc{display:none!important}"
 +"#p5.lay [data-grp],#p5 [data-grp]{display:block!important}"
 +"#ph .hj,#ph .tiles,#ph .next,#hfab{display:none!important}"
 +".rd-eyebrow{font-size:13px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--a)}"
 +".rd-h1{font-size:28px;margin:4px 0 6px;line-height:1.15}.rd-sub{color:var(--m);margin:0 0 14px;font-size:15px}"
 +".rd-card{display:block;width:100%;text-align:left;background:var(--s1);border:1.5px solid var(--bd);border-radius:18px;padding:14px 16px;margin-bottom:12px;box-shadow:0 2px 10px rgba(60,48,25,.10);font-family:inherit;color:var(--t)}"
 +"body.dark .rd-card{box-shadow:none}"
 +".rd-row{display:flex;align-items:center;gap:12px}.rd-grow{flex:1;min-width:0}"
 +".rd-chip{display:inline-flex;align-items:center;min-height:30px;padding:3px 11px;border-radius:999px;background:var(--s2);font-size:13px;font-weight:700;white-space:nowrap}"
 +".rd-chip.arb{background:#F7E3D8;color:#8F3312}.rd-chip.gep{background:#F7EBC8;color:#8A5A00}.rd-chip.end{background:#E0EFE2;color:#1C6B35}"
 +"body.dark .rd-chip.arb{background:#4A2C1C;color:#F0B48F}body.dark .rd-chip.gep{background:#453612;color:#E8C26A}body.dark .rd-chip.end{background:#1E3A26;color:#7FD79B}"
 +".rd-bar{height:10px;border-radius:99px;background:var(--s2);overflow:hidden;margin:10px 0 6px}.rd-bar i{display:block;height:100%;background:var(--a);border-radius:99px}"
 +".rd-next{background:var(--a);color:#fff;border:none}.rd-next .rd-eyebrow{color:#FFD9C4}.rd-next .rd-muted{color:#FFE9DC}"
 +".rd-next .btn{background:#fff;color:#8F3312;margin-top:12px}"
 +".rd-muted{color:var(--m)}.rd-small{font-size:13.5px}"
 +".rd-warn{display:flex;gap:12px;align-items:center;width:100%;text-align:left;background:#F7EBC8;color:#5C3D00;border:1.5px solid #E3CD8F;border-radius:18px;padding:14px 16px;margin-bottom:12px;font-family:inherit;font-size:15px}"
 +"body.dark .rd-warn{background:#453612;color:#F2DC9E;border-color:#6B5518}"
 +".rd-step{display:flex;gap:14px;width:100%;text-align:left;padding:13px 2px;min-height:64px;align-items:flex-start;background:none;border:none;border-bottom:1.5px solid var(--bd);font-family:inherit;color:var(--t)}"
 +".rd-step:last-child{border-bottom:none}"
 +".rd-dot{width:38px;height:38px;flex:none;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;background:var(--s2);color:var(--m);border:2px solid var(--bd)}"
 +".rd-step.done .rd-dot{background:var(--ok);border-color:var(--ok);color:#fff}"
 +".rd-step.now .rd-dot{background:var(--a);border-color:var(--a);color:#fff;box-shadow:0 0 0 5px #F7E3D8}"
 +".rd-step .t{font-weight:800;font-size:17px}.rd-step .d{color:var(--m);font-size:14px}"
 +".rd-sec{font-size:19px;font-weight:800;margin:20px 2px 8px}"
 +"#rd-nav{position:fixed;left:0;right:0;bottom:0;background:var(--s1);border-top:1.5px solid var(--bd);z-index:40}"
 +"#rd-nav .in{max-width:640px;margin:0 auto;display:flex;padding:6px 4px calc(6px + env(safe-area-inset-bottom))}"
 +"#rd-nav button{flex:1;min-height:58px;border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:13px;font-weight:700;color:var(--m);background:none;border:none;font-family:inherit;position:relative}"
 +"#rd-nav button.on{color:var(--a)}#rd-nav button.on::before{content:'';position:absolute;top:2px;width:26px;height:4px;border-radius:99px;background:var(--a)}"
 +"#rd-nav svg{width:24px;height:24px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}"
 +".rd-accents{display:flex;gap:10px}.rd-accents button{width:52px;height:52px;border-radius:50%;border:3px solid transparent}"
 +".rd-accents button.on{border-color:var(--t)}"
 +".rd-switch{width:64px;height:40px;flex:none;border-radius:99px;background:var(--s2);border:1.5px solid var(--bd);position:relative}"
 +".rd-switch i{position:absolute;top:3px;left:3px;width:30px;height:30px;border-radius:50%;background:var(--s1);box-shadow:0 2px 8px rgba(60,48,25,.25);transition:left .15s}"
 +".rd-switch.on{background:var(--a);border-color:var(--a)}.rd-switch.on i{left:27px}"
 +"@media(min-width:900px){#rd-nav .in{max-width:1100px}}";
 document.head.appendChild(s);
}

/* ---------- Aussehen (Dark Mode / Akzent) ---------- */
var ACCENTS=[["#B5441C","#8F3312"],["#1C6B35","#14532A"],["#2456A6","#1B4078"],["#6B3FA0","#4E2C75"],["#0F6B78","#0A4E57"]];
function applyLook(){
 try{
  var dark=localStorage.getItem("cs_dark")==="1";
  document.body.classList.toggle("dark",dark);
  var ai=Math.min(ACCENTS.length-1,Math.max(0,+localStorage.getItem("cs_accent")||0));
  document.documentElement.style.setProperty("--a",ACCENTS[ai][0]);
  document.documentElement.style.setProperty("--a2",ACCENTS[ai][1]);
  var sw=$("rd-dark");if(sw)sw.classList.toggle("on",dark);
  document.querySelectorAll(".rd-accents button").forEach(function(b,i){b.classList.toggle("on",i===ai)});
 }catch(e){}
}

/* ---------- Navigation ---------- */
var ICONS={
 heute:'<path d="M3 11 12 3l9 8"/><path d="M5 10v10h14V10"/>',
 projekte:'<path d="M3 7a2 2 0 0 1 2-2h4l2 3h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
 farbe:'<path d="M12 3c3.5 4.2 6 7.6 6 11a6 6 0 0 1-12 0c0-3.4 2.5-6.8 6-11z"/>',
 lager:'<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
 mehr:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>'};
var NAV=[["ph","Heute","heute"],["pp","Projekte","projekte"],["p2","Farbe","farbe"],["p7","Lager","lager"],["p6","Mehr","mehr"]];
function buildNav(){
 if($("rd-nav"))return;
 var nav=document.createElement("nav");nav.id="rd-nav";
 nav.innerHTML='<div class="in">'+NAV.map(function(n){
  return '<button type="button" data-rdnav="'+n[0]+'"><svg viewBox="0 0 24 24">'+ICONS[n[2]]+"</svg>"+n[1]+"</button>"}).join("")+"</div>";
 document.body.appendChild(nav);
 nav.addEventListener("click",function(e){
  var b=e.target.closest("[data-rdnav]");if(!b)return;
  if(b.dataset.rdnav==="pp")renderProjekte();
  go(b.dataset.rdnav);
 });
}
function markNav(id){
 var map={ph:"ph",pp:"pp",p5:"pp",p2:"p2",p4:"p2",p7:"p7",p6:"p6"};
 document.querySelectorAll("#rd-nav button").forEach(function(b){
  b.classList.toggle("on",b.dataset.rdnav===(map[id]||"ph"))});
 var back=$("back");
 if(back)back.textContent=id==="p5"?"‹ Projekte":"‹ Heute";
}

/* ---------- Projekte-Panel ---------- */
var PFILTER="aktiv";
function projCard(p){
 var n=nextOf(p);
 return '<button type="button" class="rd-card" data-rdp="'+E(p.id)+'">'
  +'<div class="rd-row"><div class="rd-grow"><b style="font-size:17px">'+E(p.name||"Ohne Namen")+'</b>'
  +'<div class="rd-muted rd-small">'+E(p.sys||"")+" · "+F1(p.area)+" m²"+(p.shared?" · geteilt":"")+"</div></div>"
  +'<span class="rd-chip '+stOf(p)+'">'+ST[stOf(p)]+"</span></div>"
  +(n.n&&stOf(p)!=="end"?'<div class="rd-small" style="margin-top:8px">Weiter: <b>'+E(n.n)+"</b></div>":"")
  +'<div class="rd-bar"><i style="width:'+n.pc+'%"></i></div>'
  +'<div class="rd-row rd-muted rd-small"><span class="rd-grow">'+n.d+" von "+n.t+' Schritten</span><span>'+n.pc+" %</span></div></button>";
}
function renderProjekte(){
 var box=$("rd-projekte");if(!box||typeof PR==="undefined")return;
 var L=PR.list||[];
 var list=L.filter(function(p){return PFILTER==="alle"||(PFILTER==="aktiv"?stOf(p)!=="end":stOf(p)==="end")});
 box.innerHTML='<div class="rd-eyebrow">Calce Studio</div><h1 class="rd-h1">Projekte</h1>'
  +'<p class="rd-sub">Tippe ein Projekt an, um in seiner Zentrale weiterzuarbeiten.</p>'
  +'<div class="seg" style="margin-bottom:12px">'+[["aktiv","Aktiv"],["ende","Abgeschlossen"],["alle","Alle"]].map(function(f){
    return '<button type="button" data-rdf="'+f[0]+'" class="'+(PFILTER===f[0]?"on":"")+'">'+f[1]+"</button>"}).join("")+"</div>"
  +(list.length?list.map(projCard).join(""):'<div class="rd-card rd-muted">Keine Projekte in dieser Ansicht.</div>')
  +'<button type="button" class="btn" data-rdnew="1">+ Neues Projekt</button>';
}
function newProject(){
 var n=prompt("Name des neuen Projekts","Bad Müller, Loft grau");
 if(n===null)return;
 n=n.trim();if(!n){alert("Bitte einen Namen eingeben, z. B. „Bad Müller, Loft grau“.");return}
 newProj(n);psave();go("p5");
}
function openProject(id){PR.cur=id;try{psave()}catch(e){}go("p5")}

/* ---------- Heute ---------- */
function renderHeute(){
 var box=$("rd-heute");if(!box||typeof PR==="undefined")return;
 var L=(PR.list||[]).filter(function(p){return stOf(p)!=="end"});
 var cur=P_();
 var h='<div class="rd-eyebrow">Calce Studio</div><h1 class="rd-h1">Heute</h1>'
  +'<p class="rd-sub">Woran arbeitest du, was ist der nächste Schritt, was fehlt?</p>';
 if(cur&&stOf(cur)!=="end"){
  var n=nextOf(cur);
  h+='<div class="rd-card rd-next"><div class="rd-eyebrow">Nächster Schritt</div>'
   +'<div style="font-size:20px;font-weight:800;margin:4px 0">'+E(n.n||"Alle Schritte erledigt")+"</div>"
   +'<div class="rd-muted rd-small">'+E(cur.name||"Projekt")+" · "+n.d+" von "+n.t+" Schritten erledigt</div>"
   +'<button type="button" class="btn" data-rdp="'+E(cur.id)+'">Projekt öffnen</button></div>';
 }
 /* Warnungen */
 try{
  var low=typeof reorderList==="function"?reorderList(reservedMap(null)).length:0;
  if(low)h+='<button type="button" class="rd-warn" data-rdgo="p7"><span style="font-size:22px">⚠</span><span><b>'+low+" Artikel im Lager knapp.</b><br>Tippen, um die Nachbestellung anzusehen.</span></button>";
 }catch(e){}
 try{
  var last=+localStorage.getItem("cs_backup_last")||0;
  var days=last?Math.floor((Date.now()-last)/86400000):null;
  if(days===null||days>=7)h+='<button type="button" class="rd-warn" data-rdgo="p6"><span style="font-size:22px">⚠</span><span><b>'+(days===null?"Noch kein Backup gespeichert.":"Letztes Backup vor "+days+" Tagen.")+'</b><br>Tippen, um unter „Mehr“ ein Backup zu speichern.</span></button>';
 }catch(e){}
 h+='<h2 class="rd-sec">Aktive Projekte</h2>';
 h+=L.length?L.map(projCard).join(""):'<div class="rd-card rd-muted">Keine aktiven Projekte. Lege unten ein neues an.</div>';
 var shop=L.reduce(function(a,p){return a+shopCount(p)},0);
 if(shop&&cur)h+='<button type="button" class="rd-card" data-rdshop="1"><div class="rd-row"><div class="rd-grow"><b>Offene Einkäufe</b><div class="rd-muted rd-small">'+shop+' Positionen in aktiven Projekten</div></div><span style="font-size:22px">›</span></div></button>';
 h+='<button type="button" class="btn" data-rdnew="1">+ Neues Projekt</button>';
 box.innerHTML=h;
}

/* ---------- Projekt-Zentrale: Ablauf 1–6 ---------- */
function cardByH2(root,prefix){
 return Array.prototype.find.call(root.children,function(c){
  var h=c.querySelector&&c.querySelector(":scope > h2");
  return h&&h.textContent.trim().indexOf(prefix)===0});
}
function secByText(root,text){
 return Array.prototype.find.call(root.children,function(c){
  return c.classList&&c.classList.contains("sec")&&c.textContent.trim()===text});
}
var FLOW=[
 ["1","Projekt & Flächen","System, Untergrund, Flächen und Räume","rd-s1"],
 ["2","Material & Einkauf","Mengen, Gebinde und Lagerabgleich","shopH"],
 ["3","Farbe mischen","Farbton und Rezept für dieses Projekt","rd-s3"],
 ["4","Arbeitsschritte","Schritt für Schritt mit Timern","rd-s4"],
 ["5","Fotos & Notizen","Dokumentation zum Projekt","rd-s5"],
 ["6","Abschluss & PDF","Projektblatt speichern oder drucken","rd-s6"]];
function flowState(){
 var P=P_();if(!P)return 1;
 var n=nextOf(P);
 if(n.t&&n.d>=n.t)return 6;
 if(n.d>0)return 4;
 if(P.color)return 4;
 return 2;
}
function renderFlow(){
 var box=$("rd-flow");if(!box)return;
 var now=flowState(),P=P_();
 box.innerHTML='<div class="rd-eyebrow">Projekt-Zentrale</div>'
  +'<div style="font-size:20px;font-weight:800;margin:4px 0 2px">'+E(P?(P.name||"Ohne Namen"):"")+"</div>"
  +'<div class="rd-muted rd-small" style="margin-bottom:6px">Der Ablauf führt dich durch alles – tippe einen Schritt an.</div>'
  +FLOW.map(function(f,i){
    var cls=i+1<now?"done":(i+1===now?"now":"");
    return '<button type="button" class="rd-step '+cls+'" data-rdflow="'+f[3]+'">'
     +'<span class="rd-dot">'+(i+1<now?"✓":f[0])+'</span><span><span class="t">'+f[1]+'</span><br><span class="d">'+f[2]+"</span></span></button>"}).join("");
}
function organizeProject(){
 var p5=$("p5");if(!p5)return;p5.classList.remove("lay","lay1","lay2","lay3","lay4","lay5");
 var proj=cardByH2(p5,"Projekt");
 if(proj){proj.id="rd-s1";var h=proj.querySelector(":scope > h2");if(h)h.textContent="1 · Projekt & Flächen"}
 var farbe=cardByH2(p5,"Farbe");
 if(farbe){farbe.id="rd-s3";var h3=farbe.querySelector(":scope > h2");if(h3)h3.textContent="3 · Farbe mischen"}
 var fort=cardByH2(p5,"Fortschritt");
 var fotos=cardByH2(p5,"Fotos");
 if(fotos){fotos.id="rd-s5";var h5=fotos.querySelector(":scope > h2");if(h5)h5.firstChild.textContent="5 · Fotos & Notizen "}
 var shopH=$("shopH");if(shopH)shopH.textContent="2 · Material & Einkauf";
 var stepsSec=secByText(p5,"Schritt für Schritt");
 if(stepsSec){stepsSec.id="rd-s4";stepsSec.textContent="4 · Arbeitsschritte"}
 var print=$("pprint");
 var abschluss=$("rd-s6");
 if(!abschluss){abschluss=document.createElement("div");abschluss.id="rd-s6";
  abschluss.innerHTML='<h2 class="rd-sec">6 · Abschluss &amp; PDF</h2>'}
 /* Reihenfolge: Ablauf, 1, 2, 3, 4, 5, 6, Rest */
 var flow=$("rd-flow");
 if(!flow){flow=document.createElement("div");flow.id="rd-flow";flow.className="rd-card"}
 p5.insertBefore(flow,p5.firstChild);
 var anchor=flow;
 function place(el){if(el){anchor.after(el);anchor=el}}
 place(proj);
 /* Räume/Boden/Wand/Klimasil-Karten gehören zu Schritt 1 */
 Array.prototype.slice.call(p5.children).forEach(function(c){
  var h=c.querySelector&&c.querySelector(":scope > h2");
  if(h&&/^(Räume|Boden|Wand|Klimasil)/.test(h.textContent.trim()))place(c)});
 place(shopH);place($("shop"));
 place(farbe);
 place(fort);place(stepsSec);place($("psteps"));
 place(fotos);
 place(abschluss);place(print);
 /* Mischrechner gehört zu Farbe, Eigene Werte zu Mehr */
 var mischSec=secByText(p5,"Mischverhältnisse");
 var mischCard=cardByH2(p5,"Mischrechner");
 var p2=$("p2");
 if(p2&&mischCard){
  var mh=document.createElement("div");mh.className="sec";mh.textContent="Mischverhältnisse";
  p2.appendChild(mh);p2.appendChild(mischCard);
  if(mischSec)mischSec.remove();
 }
 var vr=$("v_reset"),eigene=vr?vr.closest("details"):null;
 var p6=$("p6");
 if(p6&&eigene)p6.appendChild(eigene);
 renderFlow();
}

/* ---------- Mehr ---------- */
function organizeMehr(){
 var p6=$("p6");if(!p6||p6.dataset.rd)return;
 p6.dataset.rd="1";
 var head=document.createElement("div");
 head.innerHTML='<div class="rd-eyebrow">Calce Studio</div><h1 class="rd-h1">Mehr</h1>'
  +'<p class="rd-sub">Merkblätter, Team, Backup und Einstellungen – alles, was nicht täglich gebraucht wird.</p>'
  +'<div class="card"><h2>Aussehen</h2>'
  +'<div class="rd-row"><div class="rd-grow"><b>Dunkelmodus</b><div class="rd-muted rd-small">Für abends und dunkle Räume</div></div>'
  +'<button type="button" class="rd-switch" id="rd-dark" aria-label="Dunkelmodus"><i></i></button></div>'
  +'<div class="mt"><label>Akzentfarbe</label><div class="rd-accents">'
  +ACCENTS.map(function(a,i){return '<button type="button" data-rdacc="'+i+'" style="background:'+a[0]+'" aria-label="Akzentfarbe '+(i+1)+'"></button>'}).join("")
  +"</div></div></div>";
 p6.insertBefore(head,p6.firstChild);
 var docs=document.querySelector("#ph>details.card");
 if(docs)p6.insertBefore(docs,head.nextSibling);
 applyLook();
}

/* ---------- Titel & Verlauf ---------- */
function titles(){
 if(typeof TITLES==="undefined")return;
 TITLES.ph=["Heute","Arti Decorative · Loft &amp; Unico"];
 TITLES.pp=["Projekte","Alle Projekte im Überblick"];
 TITLES.p5=["Projekt-Zentrale","Ablauf 1–6: von den Flächen bis zum PDF"];
 TITLES.p2=["Farbe","Mischen, Rezepte und Mischverhältnisse"];
 TITLES.p4=["Farbe","Mischen, Rezepte und Mischverhältnisse"];
 TITLES.p7=["Lager","Bestand, Reservierung und Nachbestellung"];
 TITLES.p6=["Mehr","Merkblätter, Team, Backup und Einstellungen"];
}

/* ---------- Init ---------- */
function init(){
 if(typeof PR==="undefined"||typeof go!=="function"||!$("ph")||!$("p5")){
  if((init.n=(init.n||0)+1)<60)setTimeout(init,150);return}
 css();titles();applyLook();
 /* Projekte-Panel anlegen */
 if(!$("pp")){
  var pp=document.createElement("section");pp.id="pp";pp.className="panel";
  pp.innerHTML='<div id="rd-projekte"></div>';
  $("ph").after(pp);
 }
 if(!$("rd-heute")){
  var hd=document.createElement("div");hd.id="rd-heute";
  $("ph").insertBefore(hd,$("ph").firstChild);
 }
 buildNav();organizeProject();organizeMehr();
 /* renderHome erweitern: Heute + Projekte + Ablauf frisch halten */
 var rh=window.renderHome;
 window.renderHome=function(){var r=rh.apply(this,arguments);
  try{renderHeute();renderProjekte();renderFlow()}catch(e){}return r};
 var ra=window.renderAuf;
 window.renderAuf=function(){var r=ra.apply(this,arguments);
  try{organizeProject();renderFlow()}catch(e){}return r};
 /* Navigation markieren */
 var og=window.go;
 window.go=function(id){
  var r=og.apply(this,arguments);
  try{
   var on=(document.querySelector(".panel.on")||{}).id||id;
   markNav(on);
   if(on==="pp")renderProjekte();
   if(on==="ph")renderHeute();
   if(on==="p5")renderFlow();
  }catch(e){}
  return r};
 document.addEventListener("click",function(e){
  var t=e.target.closest("[data-rdp],[data-rdnew],[data-rdf],[data-rdgo],[data-rdshop],[data-rdflow],[data-rdacc],#rd-dark");
  if(!t)return;
  if(t.dataset.rdp){openProject(t.dataset.rdp);return}
  if(t.dataset.rdnew!==undefined&&t.hasAttribute("data-rdnew")){newProject();return}
  if(t.dataset.rdf){PFILTER=t.dataset.rdf;renderProjekte();return}
  if(t.dataset.rdgo){go(t.dataset.rdgo);return}
  if(t.hasAttribute("data-rdshop")){var P=P_();if(P)openProject(P.id);
   setTimeout(function(){var s=$("shopH");if(s)s.scrollIntoView({behavior:"smooth"})},120);return}
  if(t.dataset.rdflow){var el=$(t.dataset.rdflow);
   if(el)el.scrollIntoView({behavior:"smooth",block:"start"});return}
  if(t.dataset.rdacc!==undefined&&t.hasAttribute("data-rdacc")){
   try{localStorage.setItem("cs_accent",t.dataset.rdacc)}catch(x){}applyLook();return}
  if(t.id==="rd-dark"){
   try{localStorage.setItem("cs_dark",localStorage.getItem("cs_dark")==="1"?"0":"1")}catch(x){}
   applyLook();return}
 });
 try{renderHeute();renderProjekte();markNav((document.querySelector(".panel.on")||{}).id||"ph")}catch(e){}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
