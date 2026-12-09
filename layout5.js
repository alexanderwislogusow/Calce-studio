(function(){try{if(localStorage.getItem("cs_lay5")!=="1"){localStorage.setItem("cs_lay5","1");localStorage.setItem("cs_lay_g","")}localStorage.setItem("cs_lay","5");var s=document.createElement("style");s.textContent="#lay_pick{display:none!important}";document.head.appendChild(s)}catch(e){}})();

(function(){
var ST={arb:"In Arbeit",gep:"Geplant",end:"Beendet"};
function $(i){return document.getElementById(i)}
function E(s){return typeof esc==="function"?esc(s):String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function F1(x){return (Math.round((+x||0)*10)/10).toString().replace(".",",")}
function stOf(p){return p.status==="gep"||p.status==="end"?p.status:"arb"}
function hf(){var v="arb";try{v=localStorage.getItem("cs_hf")||"arb"}catch(e){}return ST[v]?v:"arb"}
function css(){
 var c=document.createElement("style");
 c.textContent="#ph .hj,#ph .tiles,#ph>details.card,#ph .next{display:none!important}"
 +"#hm5 .stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px}"
 +"#hm5 .stat{background:#fff;border:1px solid var(--bd);border-radius:16px;padding:10px 12px;text-align:left;font-family:inherit;color:var(--t)}"
 +"#hm5 .stat b{display:block;font-size:24px;font-weight:750;line-height:1.1}#hm5 .stat span{font-size:11.5px;color:var(--m);font-weight:600}"
 +"#hm5 .stat.on{border-color:var(--a);background:#e6ebff}"
 +"#hm5 .pj{border:1px solid var(--bd);border-radius:18px;background:#fff;padding:14px;margin-bottom:10px;display:block;width:100%;text-align:left;font-family:inherit;color:var(--t);box-shadow:0 4px 14px #253c8210}"
 +"#hm5 .pj .l1{display:flex;justify-content:space-between;align-items:center;gap:8px}#hm5 .pj b{font-size:16px}"
 +"#hm5 .pj .l2{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}"
 +"#hm5 .tg{font-size:11px;font-weight:700;color:var(--m);background:var(--s2);border-radius:99px;padding:3px 9px}"
 +"#hm5 .nx{font-size:12.5px;color:var(--m);margin-top:8px}#hm5 .nx i{font-style:normal;color:var(--t);font-weight:600}"
 +"#hm5 .pc{display:flex;justify-content:space-between;font-size:12px;color:var(--m);margin-top:10px}"
 +"#hm5 .stc{display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:700;border-radius:99px;padding:3px 9px}"
 +"#hm5 .stc::before{content:'';width:7px;height:7px;border-radius:50%;background:currentColor}"
 +"#hm5 .stc.arb{background:#e6ebff;color:var(--a)}#hm5 .stc.gep{background:#fff1d6;color:var(--warn)}#hm5 .stc.end{background:#e9f7ef;color:var(--ok)}"
 +"#hm5 .dash{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px}"
 +"#hm5 .dash button{border:0;border-radius:20px;padding:14px;min-height:104px;text-align:left;color:#fff;font-family:inherit;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 8px 22px #253c8226}"
 +"#hm5 .dash b{font-size:16px;display:block}#hm5 .dash span{font-size:12px;opacity:.92}#hm5 .dash .em{font-size:24px}#hm5 .dash .hn{font-size:34px;line-height:1;font-weight:750}"
 +"#hm5 .dash .t2{display:flex;justify-content:space-between;align-items:flex-start}"
 +"#hm5 .g5{background:linear-gradient(135deg,#556079,#343c50)}#hm5 .g6{background:linear-gradient(135deg,#0f6b78,#2aa5b5)}"
 +"#hm5 .al{display:inline-block;margin-top:4px;font-size:11px;font-weight:700;background:#ffffff33;border-radius:99px;padding:2px 8px}"
 +"#hm5 .doc{display:flex;align-items:center;gap:12px;background:#fff;border:1px solid var(--bd);border-radius:18px;padding:12px 14px;margin-bottom:8px;color:var(--t);text-decoration:none;font-weight:600;font-size:14px}"
 +"#hm5 .doc i{font-style:normal;width:38px;height:38px;border-radius:12px;background:linear-gradient(135deg,#0f6b78,#2aa5b5);color:#fff;display:grid;place-items:center;font-size:12px;font-weight:700;flex:none}"
 +"#hm5 .doc.ar i{background:linear-gradient(135deg,#7a7f90,#4f5566)}"
 +"#p5 #lay_dash button:nth-child(2){background:linear-gradient(135deg,#6b3fa0,#9b5de5)}"
 +"#p5 #lay_dash button:nth-child(3){background:linear-gradient(135deg,#176447,#2f9e72)}"
 +"#p5 #lay_dash button:nth-child(4){background:linear-gradient(135deg,#b45309,#e08a2c)}"
 +"#p2 .lay-rez{margin-top:20px}";
 document.head.appendChild(c)}
var DOCS=null;
function grabDocs(){
 if(DOCS)return DOCS;
 var d=document.querySelector("#ph>details.card");if(!d)return null;
 var uls=d.querySelectorAll("ul");DOCS={now:[],arc:[]};
 [["now",0],["arc",1]].forEach(function(k){var u=uls[k[1]];if(!u)return;Array.prototype.forEach.call(u.querySelectorAll("a"),function(a){DOCS[k[0]].push({h:a.getAttribute("href"),t:a.textContent.replace(/\s*\(PDF\)\s*$/,"").replace(/-/g," ")})})});
 return DOCS}
function nextOf(p){try{var S=mkSteps(p),c=S.filter(function(s){return !s.opt}),d=c.filter(function(s){return p.done[s.id]}).length,n=c.find(function(s){return !p.done[s.id]});return {d:d,t:c.length,n:n?n.t:""}}catch(e){return {d:0,t:0,n:""}}}
function lowCount(){try{return reorderList(reservedMap(null)).length}catch(e){return 0}}
function render(){
 var ph=$("ph");if(!ph||typeof PR==="undefined")return;
 var box=$("hm5");if(!box){box=document.createElement("div");box.id="hm5";ph.insertBefore(box,ph.firstChild)}
 var L=PR.list||[],f=hf(),cnt={arb:0,gep:0,end:0};L.forEach(function(p){cnt[stOf(p)]++});
 var h='<div class="stats">'+["arb","gep","end"].map(function(s){return '<button type="button" class="stat'+(f===s?" on":"")+'" data-hf="'+s+'"><b>'+cnt[s]+'</b><span>'+ST[s]+'</span></button>'}).join("")+'</div>';
 h+='<div class="sec">'+{arb:"Laufende Projekte",gep:"Geplante Projekte",end:"Beendete Projekte"}[f]+'</div>';
 var l=L.filter(function(p){return stOf(p)===f});
 h+=l.length?l.map(function(p){var n=nextOf(p),pc=n.t?Math.round(n.d/n.t*100):0;
  return '<button type="button" class="pj" data-hp="'+E(p.id)+'"><div class="l1"><b>'+E(p.name||"Projekt")+'</b><span class="stc '+stOf(p)+'">'+ST[stOf(p)]+'</span></div><div class="l2"><span class="tg">'+E(p.sys)+'</span><span class="tg">'+F1(p.area)+' m²</span>'+(p.shared?'<span class="tg">geteilt</span>':'')+'</div>'+(stOf(p)==="end"||!n.n?'':'<div class="nx">Nächster Schritt: <i>'+E(n.n)+'</i></div>')+'<div class="bar"><b style="width:'+pc+'%"></b></div><div class="pc"><span>'+n.d+' von '+n.t+' Schritten</span><span>'+pc+' %</span></div></button>'}).join(""):'<div class="card empty">Keine Projekte in diesem Status.</div>';
 var D=grabDocs()||{now:[],arc:[]},low=lowCount(),ni=typeof INV!=="undefined"?INV.length:0;
 h+='<div class="sec">Lager &amp; Unterlagen</div><div class="dash"><button type="button" class="g5" data-hg="lager"><div class="t2"><span class="em">📦</span><span class="hn">'+ni+'</span></div><div><b>Lager</b><span>Artikel im Bestand</span>'+(low?'<br><span class="al">'+low+' knapp</span>':'')+'</div></button><button type="button" class="g6" data-hg="docs"><div class="t2"><span class="em">📄</span><span class="hn">'+(D.now.length+D.arc.length)+'</span></div><div><b>Merkblätter</b><span>'+D.now.length+' im Einsatz · '+D.arc.length+' Archiv</span></div></button></div>';
 h+='<div id="hm5docs" class="hidden" style="display:none"><div class="sec">Im Einsatz</div>'+D.now.map(function(x){return '<a class="doc" href="'+E(x.h)+'" target="_blank" rel="noopener"><i>PDF</i>'+E(x.t)+'</a>'}).join("")+'<div class="sec">Archiv · für später</div>'+D.arc.map(function(x){return '<a class="doc ar" href="'+E(x.h)+'" target="_blank" rel="noopener"><i>PDF</i>'+E(x.t)+'</a>'}).join("")+'</div>';
 var open=box.querySelector("#hm5docs")&&box.querySelector("#hm5docs").style.display==="block";
 box.innerHTML=h;if(open)$("hm5docs").style.display="block"}
function openProject(id){
 PR.cur=id;try{psave()}catch(e){}
 go("p5");
 setTimeout(function(){var b=document.querySelector("#lay_back [data-back]");if(b)b.click()},0)}
function wireHome(){
 document.addEventListener("click",function(e){
  var t=e.target.closest("[data-hf],[data-hp],[data-hg]");if(!t||!$("hm5")||!$("hm5").contains(t))return;
  if(t.dataset.hf){try{localStorage.setItem("cs_hf",t.dataset.hf)}catch(x){}render();return}
  if(t.dataset.hp){openProject(t.dataset.hp);return}
  if(t.dataset.hg==="lager"){go("p7");return}
  if(t.dataset.hg==="docs"){var d=$("hm5docs");d.style.display=d.style.display==="block"?"none":"block";if(d.style.display==="block")d.scrollIntoView({behavior:"smooth",block:"start"})}
 })}
function statusCtl(){
 var p5=$("p5"),P=typeof P_==="function"?P_():null;if(!p5||!P)return;
 var card=Array.prototype.find.call(p5.children,function(c){var h=c.querySelector&&c.querySelector(":scope > h2");return c.classList.contains("card")&&h&&h.textContent.trim().indexOf("Projekt")===0});
 if(!card)return;
 var c=$("st_ctl");
 if(!c){c=document.createElement("div");c.id="st_ctl";c.className="mt";c.innerHTML='<label>Status</label><div class="seg" id="st_seg"><button type="button" data-ps="arb">In Arbeit</button><button type="button" data-ps="gep">Geplant</button><button type="button" data-ps="end">Beendet</button></div>';
  var h2=card.querySelector(":scope > h2");card.insertBefore(c,h2.nextSibling);
  c.addEventListener("click",function(e){var b=e.target.closest("[data-ps]");if(!b)return;var Q=P_();if(!Q)return;Q.status=b.dataset.ps;try{psave()}catch(x){}statusCtl();render()})}
 c.querySelectorAll("[data-ps]").forEach(function(b){b.classList.toggle("on",b.dataset.ps===stOf(P))})}
var busy=false;
function tweak(){
 if(busy)return;busy=true;
 try{
  statusCtl();
  var d=$("lay_dash");
  if(d&&!d.querySelector('[data-g="farbe"]')){
   var first=d.querySelector('[data-g="proj"]');
   if(first){var b=first.querySelector("b");if(b)b.textContent="Aufbau";
    var fb=document.createElement("button");fb.type="button";fb.dataset.g="farbe";fb.className="lay-ui-farbe";
    var P=typeof P_==="function"?P_():null,n=P?((Array.isArray(P.recipes)&&P.recipes.length)?P.recipes.length:(P.color?1:0)):0;
    fb.innerHTML='<span class="em">🎨</span><div><b>Farbe &amp; Mischen</b><span>'+n+(n===1?" Rezept":" Rezepte")+' · Ansatz</span></div>';
    first.after(fb)}}
  var bk=$("lay_back");if(bk){var t=bk.querySelector("div");if(t&&/Projekt$/.test(t.textContent))t.textContent=t.textContent.replace(/Projekt$/,"Aufbau")}
 }catch(e){}
 busy=false}
function mergeRezepte(){
 var p2=$("p2"),p4=$("p4");if(!p2||!p4||p2.getAttribute("data-rez"))return;
 var kids=Array.prototype.slice.call(p4.children);if(!kids.length)return;
 var h=document.createElement("div");h.className="sec lay-rez";h.textContent="Rezepte";p2.appendChild(h);
 kids.forEach(function(k){p2.appendChild(k)});p2.setAttribute("data-rez","1")}
function init(){
 if(typeof renderHome!=="function"||typeof PR==="undefined"||!$("ph")||!$("p5")){if((init.n=(init.n||0)+1)<40)setTimeout(init,150);return}
 css();wireHome();mergeRezepte();
 var rh=window.renderHome;
 window.renderHome=function(){var r=rh.apply(this,arguments);try{render()}catch(e){}return r};
 document.addEventListener("click",function(e){
  var b=e.target.closest('#lay_dash [data-g="farbe"]');
  if(b){e.stopPropagation();e.preventDefault();go("p2")}},true);
 var p5=$("p5");
 new MutationObserver(function(){tweak()}).observe(p5,{childList:true});
 try{tweak();render()}catch(e){}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
