(function(){
var CFGK=["sys","var","seal","sub","area","sl","fon","wk","abd","chips"];
var OPEN={};
function $(i){return document.getElementById(i)}
function E(s){return typeof esc==="function"?esc(s):String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function f1(x){return (Math.round((+x||0)*10)/10).toString().replace(".",",")}
function cur(){return typeof P_==="function"?P_():null}
function rid(){return Math.random().toString(36).slice(2,8)}
function clone(o){return JSON.parse(JSON.stringify(o))}
function save(){try{psave()}catch(e){}}
function wkd(w){return Object.assign({on:false,area:0,sub:"put",var:"1",nass:false},w||{})}
function snap(P){var c={};CFGK.forEach(function(k){if(P[k]!==undefined&&P[k]!==null)c[k]=clone(P[k])});c.wk=wkd(c.wk);return c}
function rooms(P){
 if(!P||!Array.isArray(P.rooms))return [];
 P.rooms.forEach(function(r,i){
  if(!r.cfg){r.cfg=snap(P);if(r.a!=null)r.cfg.area=+r.a||0;delete r.a}
  r.cfg.wk=wkd(r.cfg.wk);
  if(r.px===undefined)r.px=i?r.id+"_":""});
 return P.rooms}
function floorOf(r){return r.cfg.fon===false?0:(+r.cfg.area||0)}
function wallOf(r){return r.cfg.wk.on?(+r.cfg.wk.area||0):0}
function sync(P){var rs=rooms(P);if(!rs.length)return;P.area=Math.round(rs.reduce(function(s,r){return s+floorOf(r)},0)*100)/100;if(P.wk&&P.wk.on)P.wk=Object.assign({},P.wk,{on:false})}
function VR(sys){try{return (VARS[sys]||[])}catch(e){return []}}
function seg(r,k,val,opts){return '<div class="seg">'+opts.map(function(o){return '<button type="button" data-rid="'+E(r.id)+'" data-k="'+k+'" data-v="'+E(o[0])+'" class="'+(String(val)===String(o[0])?"on":"")+'">'+E(o[1])+'</button>'}).join("")+'</div>'}
function chk(r,k,val,label){return '<label style="display:flex;gap:8px;align-items:center;font-size:14px;color:var(--t);font-weight:600;margin:10px 0 0"><input type="checkbox" data-rid="'+E(r.id)+'" data-k="'+k+'"'+(val?" checked":"")+'> '+label+'</label>'}
function num(r,k,val,label){return '<div class="mt"><label>'+label+'</label><input type="number" inputmode="decimal" min="0" step="0.5" data-rid="'+E(r.id)+'" data-k="'+k+'" value="'+E(val||"")+'" placeholder="m²"></div>'}
function summ(r){var t=[];if(r.cfg.fon!==false)t.push("Boden "+f1(r.cfg.area)+" m² "+r.cfg.sys);if(r.cfg.wk.on)t.push("Wand "+f1(r.cfg.wk.area)+" m² Unico");return t.join(" · ")||"nichts eingeplant"}
function roomBody(r){
 var c=r.cfg,w=c.wk,h='<div class="mt"><label>Name</label><input data-rid="'+E(r.id)+'" data-k="@n" value="'+E(r.n)+'" placeholder="z. B. Bad"></div>';
 h+=chk(r,"fon",c.fon!==false,"Boden einplanen");
 if(c.fon!==false){
  h+='<div class="mt"><label>System</label>'+seg(r,"sys",c.sys,[["Loft","Loft"],["Unico","Unico"]])+'</div>';
  h+='<div class="mt"><label>Variante (Finish)</label>'+seg(r,"var",c.var,VR(c.sys).map(function(v){return [v[0],v[1]]}))+'</div>';
  if(c.sys==="Unico")h+='<div class="mt"><label>Versiegelung</label>'+seg(r,"seal",c.seal,[["p42","P4 + P2 (Altbestand)"],["p5","P5"]])+'</div>';
  h+='<div class="mt"><label>Untergrund</label>'+seg(r,"sub",c.sub,[["est","Estrich / Platten"],["fl","Fliesen"]])+'</div>';
  h+=num(r,"area",c.area,"Bodenfläche (m²)");
  h+=chk(r,"sl",c.sl,"Ausgleichsmasse nötig")}
 h+='<div style="border-top:1px solid var(--bd);margin-top:14px"></div>'+chk(r,"wk.on",w.on,"Wand einplanen");
 if(w.on){
  h+='<div class="mt"><label>Wand: Variante (nur Unico)</label>'+seg(r,"wk.var",w.var,VR("Unico").map(function(v){return [v[0],v[1]]}))+'</div>';
  h+='<div class="mt"><label>Wand: Untergrund</label>'+seg(r,"wk.sub",w.sub,[["put","Verputzt / Bauplatte"],["fl","Geflieste Wand"]])+'</div>';
  h+=num(r,"wk.area",w.area,"Wandfläche (m²)");
  h+=chk(r,"wk.nass",w.nass,"Nasszelle mit Abdichtung")}
 h+='<button type="button" class="btn dg sm" data-rdel="'+E(r.id)+'" style="margin-top:14px">Raum löschen</button>';
 return h}
function card(){
 var p=cur(),bk=$("bk_boden");if(!p||!bk)return;
 var c=$("rm_card");
 if(!c){c=document.createElement("div");c.id="rm_card";c.className="card";bk.parentNode.insertBefore(c,bk)}
 var g=bk.getAttribute("data-grp");if(g)c.setAttribute("data-grp",g);c.classList.toggle("gon",bk.classList.contains("gon"));
 var rs=rooms(p);sync(p);
 var ae=document.activeElement;if(c.contains(ae)&&ae.tagName==="INPUT"&&c.dataset.force!=="1")return;
 var h='<h2>Räume <small>'+(rs.length?rs.length+" · Boden "+f1(p.area)+" m² gesamt":"optional")+'</small></h2>';
 if(!rs.length)h+='<div class="src" style="margin:0 0 10px">Mehrere Räume auf einer Baustelle? Jeder Raum bekommt eigenes System, Boden und Wand. Die Einkaufsliste zeigt dann alle Räume zusammen oder einzeln.</div>';
 rs.forEach(function(r){h+='<details class="rmd" data-open="'+E(r.id)+'"'+(OPEN[r.id]?" open":"")+' style="margin-top:10px"><summary>'+E(r.n||"Raum")+' <small style="color:var(--m);font-weight:500">· '+E(summ(r))+'</small></summary>'+roomBody(r)+'</details>'});
 h+='<button type="button" class="btn g" id="rm_add" style="margin-top:12px">+ Raum hinzufügen</button>';
 c.innerHTML=h;
 ["bk_boden","bk_wand"].forEach(function(i){var e=$(i);if(e)e.style.display=rs.length?"none":""})}
function headers(P,S){
 document.querySelectorAll("#psteps .rmH").forEach(function(e){e.remove()});
 var rs=rooms(P);if(rs.length<2)return;
 var map={};S.forEach(function(s){map[s.id]=s.room});
 var cnt={},first={};
 document.querySelectorAll("#psteps .stp").forEach(function(el){
  var id=el.id.replace(/^stp_/,""),r=map[id];if(!r)return;
  cnt[r]=(cnt[r]||0)+1;
  var sn=el.querySelector(".sn");if(sn&&sn.firstChild&&sn.firstChild.nodeType===3)sn.firstChild.nodeValue="Schritt "+cnt[r];
  if(!first[r])first[r]=el});
 rs.forEach(function(r){var el=first[r.id];if(!el)return;
  var d=document.createElement("div");d.className="rmH";d.style.cssText="margin:18px 0 8px;padding:8px 12px;border-radius:10px;background:#3546b822;color:#161c40;font-weight:700;font-size:14px";
  d.textContent="RAUM · "+(r.n||"Raum")+" · "+summ(r);el.parentNode.insertBefore(d,el)})}
function shopUI(P,S){
 var sh=$("shop");if(!sh)return;
 ["shop_seg","shop_rm"].forEach(function(i){var e=$(i);if(e)e.remove()});
 Array.prototype.forEach.call(sh.querySelectorAll(":scope > table.shop,:scope > .empty"),function(e){e.style.display=""});
 var rs=rooms(P);if(!rs.length)return;
 var sm=sh.querySelector(":scope > h2 small");
 if(sm){var fl=rs.reduce(function(s,r){return s+floorOf(r)},0),wl=rs.reduce(function(s,r){return s+wallOf(r)},0),t=[];if(fl)t.push("Boden "+f1(fl)+" m²");if(wl)t.push("Wand "+f1(wl)+" m²");sm.textContent="· "+(t.join(" + ")||"0 m²")+" inkl. "+f1(P.res)+" % Reserve"}
 if(rs.length<2||typeof aggBuy!=="function")return;
 var mode="all";try{mode=localStorage.getItem("cs_shopmode")==="rooms"?"rooms":"all"}catch(e){}
 var h2=sh.querySelector(":scope > h2");if(!h2)return;
 var sg=document.createElement("div");sg.id="shop_seg";sg.className="seg";sg.style.marginBottom="10px";
 sg.innerHTML='<button type="button" data-sm="all" class="'+(mode==="all"?"on":"")+'">Gesamt</button><button type="button" data-sm="rooms" class="'+(mode==="rooms"?"on":"")+'">Pro Raum</button>';
 h2.after(sg);
 if(mode!=="rooms")return;
 var html="";
 rs.forEach(function(r){
  try{var rows=aggBuy(S.filter(function(s){return s.room===r.id}));
   html+='<div style="margin:12px 0 4px"><b>'+E(r.n||"Raum")+'</b> <small style="color:var(--m)">'+E(summ(r))+'</small></div>'+(rows.length?'<table class="shop">'+rows.map(function(a){return '<tr><td>'+E(a.n)+(a.sub?'<small>'+E(a.sub)+'</small>':"")+'</td><td>'+(a.txt&&!a.n_?E(a.txt):fq(a))+'</td></tr>'}).join("")+'</table>':'<div class="empty">Keine Mengen berechenbar.</div>')}catch(e){}});
 Array.prototype.forEach.call(sh.querySelectorAll(":scope > table.shop,:scope > .empty"),function(e){e.style.display="none"});
 var d=document.createElement("div");d.id="shop_rm";d.innerHTML=html+'<div class="src">Pro Raum gerechnet. Einmalige Posten stehen in jedem Raum, die Gesamtliste zählt sie nur einmal.</div>';
 sg.after(d)}
function setK(c,k,v){if(k.indexOf("wk.")===0)c.wk[k.slice(3)]=v;else c[k]=v}
function fixSys(c){var vs=VR(c.sys);if(!vs.some(function(v){return String(v[0])===String(c.var)}))c.var=vs.length?vs[0][0]:"1";if(c.sys==="Unico"&&c.seal!=="p42"&&c.seal!=="p5")c.seal="p5"}
function again(){var c=$("rm_card");if(c)c.dataset.force="1";try{renderAuf()}catch(e){}if(c){card();c.dataset.force=""}}
function wire(){
 document.addEventListener("toggle",function(e){var d=e.target;if(d&&d.dataset&&d.dataset.open)OPEN[d.dataset.open]=d.open},true);
 document.addEventListener("click",function(e){
  var p=cur();if(!p)return;var t;
  if(e.target.closest("#rm_add")){
   var rs=rooms(p),base=rs.length?clone(rs[rs.length-1].cfg):snap(p);
   if(rs.length){base.area=0;base.wk.area=0}
   var n={id:rid(),n:"Raum "+(rs.length+1),cfg:base};n.px=rs.length?n.id+"_":"";
   p.rooms=rs.concat(n);OPEN[n.id]=true;sync(p);save();again();return}
  if((t=e.target.closest("[data-rdel]"))){
   if(!confirm("Raum wirklich löschen?"))return;
   var id=t.dataset.rdel,left=rooms(p).filter(function(r){return r.id!==id}),gone=rooms(p).find(function(r){return r.id===id});
   if(!left.length&&gone){Object.assign(p,clone(gone.cfg));p.rooms=[]}else{p.rooms=left;sync(p)}
   save();again();return}
  if((t=e.target.closest("#rm_card button[data-k]"))){
   var r=rooms(p).find(function(x){return x.id===t.dataset.rid});if(!r)return;
   setK(r.cfg,t.dataset.k,t.dataset.v);if(t.dataset.k==="sys")fixSys(r.cfg);
   sync(p);save();again();return}
  if((t=e.target.closest("[data-sm]"))){try{localStorage.setItem("cs_shopmode",t.dataset.sm)}catch(x){}try{renderAuf()}catch(x){}}});
 document.addEventListener("change",function(e){
  var t=e.target.closest&&e.target.closest("#rm_card [data-k]");if(!t||t.tagName==="BUTTON")return;
  var p=cur();if(!p)return;var r=rooms(p).find(function(x){return x.id===t.dataset.rid});if(!r)return;
  var k=t.dataset.k;
  if(k==="@n")r.n=String(t.value).slice(0,40);
  else if(t.type==="checkbox")setK(r.cfg,k,t.checked);
  else setK(r.cfg,k,Math.max(0,parseFloat(String(t.value).replace(",","."))||0));
  sync(p);save();again()})}
function wrapSteps(){
 if(typeof mkSteps!=="function")return;
 var prev=mkSteps;
 mkSteps=function(P){
  var rs=rooms(P);
  if(!rs.length)return prev.apply(this,arguments);
  sync(P);
  var out=[],self=this;
  rs.forEach(function(r){
   var RP=Object.assign({},P,r.cfg,{rooms:null});
   var S=prev.call(self,RP);
   S.forEach(function(s){
    s.id=r.px+s.id;s.room=r.id;
    if(rs.length>1)s.t=(r.n||"Raum")+" · "+s.t;
    if(s.act&&s.act.id&&r.px)s.act=Object.assign({},s.act)});
   out=out.concat(S)});
  return out}}
function init(){
 if(typeof renderAuf!=="function"||!$("p5")||typeof mkSteps!=="function"){if((init.n=(init.n||0)+1)<40)setTimeout(init,150);return}
 wire();wrapSteps();
 var ra=window.renderAuf;
 window.renderAuf=function(){
  var r=ra.apply(this,arguments);
  try{var P=cur();if(P){var S=mkSteps(P);card();headers(P,S);shopUI(P,S)}}catch(e){}
  return r};
 try{renderAuf()}catch(e){}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
