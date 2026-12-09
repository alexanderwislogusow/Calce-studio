(function(){
function $(i){return document.getElementById(i)}
function E(s){return typeof esc==="function"?esc(s):String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function f1(x){return (Math.round((+x||0)*10)/10).toString().replace(".",",")}
function cur(){return typeof P_==="function"?P_():null}
function rid(){return Math.random().toString(36).slice(2,8)}
function sum(p){return Math.round((p.rooms||[]).reduce(function(s,r){return s+(+r.a||0)},0)*100)/100}
function sync(p){if(p&&Array.isArray(p.rooms)&&p.rooms.length)p.area=sum(p)}
function save(){try{psave()}catch(e){}}
function again(){try{renderAuf()}catch(e){}roomsUI(true)}
function roomsUI(force){
 var p=cur(),pa=$("pa");if(!p||!pa)return;
 var mg=pa.closest(".mg");if(!mg)return;
 var box=$("rm_box");
 if(!box){box=document.createElement("div");box.id="rm_box";box.className="mt";mg.parentNode.insertBefore(box,mg)}
 sync(p);
 if(!force&&box.contains(document.activeElement))return;
 var rs=Array.isArray(p.rooms)?p.rooms:[];
 var h="<label>Räume</label>";
 rs.forEach(function(r){h+='<div class="row" style="margin-bottom:8px;align-items:center"><input data-f="n" data-id="'+E(r.id)+'" value="'+E(r.n)+'" placeholder="z. B. Bad"><input data-f="a" data-id="'+E(r.id)+'" type="number" inputmode="decimal" min="0" step="0.5" value="'+E(r.a||"")+'" placeholder="m²" style="max-width:110px"><button type="button" class="btn dg sm" data-rd="'+E(r.id)+'" style="flex:none" aria-label="Raum löschen">✕</button></div>'});
 h+='<button type="button" class="btn g sm" id="rm_add">+ Raum hinzufügen</button>';
 if(rs.length)h+='<div class="src">Fläche gesamt: <b>'+f1(p.area)+' m²</b>. Die Summe der Räume ersetzt das Feld „Fläche“.</div>';
 box.innerHTML=h;
 pa.readOnly=rs.length>0;pa.style.opacity=rs.length?".6":""}
function shopUI(){
 var p=cur(),sh=$("shop");if(!p||!sh)return;
 var rs=(Array.isArray(p.rooms)?p.rooms:[]).filter(function(r){return +r.a>0});
 ["shop_seg","shop_rm"].forEach(function(i){var e=$(i);if(e)e.remove()});
 Array.prototype.forEach.call(sh.querySelectorAll(":scope > table.shop,:scope > .empty"),function(e){e.style.display=""});
 if(rs.length<2||typeof mkSteps!=="function"||typeof aggBuy!=="function")return;
 var mode="all";try{mode=localStorage.getItem("cs_shopmode")==="rooms"?"rooms":"all"}catch(e){}
 var h2=sh.querySelector(":scope > h2");if(!h2)return;
 var seg=document.createElement("div");seg.id="shop_seg";seg.className="seg";seg.style.marginBottom="10px";
 seg.innerHTML='<button type="button" data-sm="all" class="'+(mode==="all"?"on":"")+'">Gesamt</button><button type="button" data-sm="rooms" class="'+(mode==="rooms"?"on":"")+'">Pro Raum</button>';
 h2.after(seg);
 if(mode!=="rooms")return;
 var html="";
 rs.forEach(function(r){
  try{
   var Q=Object.assign({},p,{area:+r.a}),rows=aggBuy(mkSteps(Q));
   html+='<div style="margin:12px 0 4px"><b>'+E(r.n||"Raum")+'</b> <small style="color:var(--m)">'+f1(r.a)+' m²</small></div>'+(rows.length?'<table class="shop">'+rows.map(function(a){return '<tr><td>'+E(a.n)+(a.sub?'<small>'+E(a.sub)+'</small>':"")+'</td><td>'+(a.txt&&!a.n_?E(a.txt):fq(a))+'</td></tr>'}).join("")+'</table>':'<div class="empty">Keine Mengen berechenbar.</div>')
  }catch(e){}});
 Array.prototype.forEach.call(sh.querySelectorAll(":scope > table.shop,:scope > .empty"),function(e){e.style.display="none"});
 var d=document.createElement("div");d.id="shop_rm";d.innerHTML=html+'<div class="src">Pro Raum gerechnet. Einmalige Posten stehen in jedem Raum, die Gesamtliste zählt sie nur einmal.</div>';
 seg.after(d)}
function wire(){
 document.addEventListener("change",function(e){
  var t=e.target.closest&&e.target.closest("#rm_box [data-f]");if(!t)return;
  var p=cur();if(!p||!Array.isArray(p.rooms))return;
  var r=p.rooms.find(function(x){return x.id===t.dataset.id});if(!r)return;
  if(t.dataset.f==="n")r.n=String(t.value).slice(0,40);
  else r.a=Math.max(0,parseFloat(String(t.value).replace(",","."))||0);
  sync(p);save();again()});
 document.addEventListener("click",function(e){
  var t=e.target.closest&&e.target.closest("#rm_add,[data-rd],[data-sm]");if(!t)return;
  var p=cur();if(!p)return;
  if(t.id==="rm_add"){
   var rs=Array.isArray(p.rooms)?p.rooms:[];
   p.rooms=rs.concat({id:rid(),n:"Raum "+(rs.length+1),a:rs.length?0:(+p.area||0)});
   sync(p);save();again();return}
  if(t.dataset.rd){p.rooms=(p.rooms||[]).filter(function(x){return x.id!==t.dataset.rd});sync(p);save();again();return}
  if(t.dataset.sm){try{localStorage.setItem("cs_shopmode",t.dataset.sm)}catch(x){}shopUI()}})}
function init(){
 if(typeof renderAuf!=="function"||!$("p5")){if((init.n=(init.n||0)+1)<40)setTimeout(init,150);return}
 wire();
 var ra=window.renderAuf;
 window.renderAuf=function(){var r=ra.apply(this,arguments);try{roomsUI();shopUI()}catch(e){}return r};
 try{renderAuf()}catch(e){}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
