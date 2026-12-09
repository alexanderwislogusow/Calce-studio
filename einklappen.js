(function(){
var FOLD={},LAST=null;
try{FOLD=JSON.parse(localStorage.getItem("cs_rfold")||"{}")||{}}catch(e){}
function $(i){return document.getElementById(i)}
function cur(){return typeof P_==="function"?P_():null}
function f1(x){return (Math.round((+x||0)*10)/10).toString().replace(".",",")}
function fsave(){try{localStorage.setItem("cs_rfold",JSON.stringify(FOLD))}catch(e){}}
function pre(){return (typeof PR!=="undefined"?PR.cur:"")+":"}
function fk(t,id){return pre()+t+":"+id}
function isOpen(t,id){return !!FOLD[fk(t,id)]}
function isum(it){return it.type==="wall"?"Wand "+f1(it.area)+" m² Unico":"Boden "+f1(it.area)+" m² "+it.sys}
function rsum(r){return r.items.length?r.items.map(function(it){return it.n+" "+f1(it.area)+" m²"}).join(" · "):"noch keine Fläche"}
function hdr(t,id,label,sub,dn,tot){
 var d=document.createElement("div");d.className="rmH";d.dataset.ft=t;d.dataset.fid=id;
 d.style.cssText=(sub?"margin:8px 0 6px 10px;padding:8px 12px;border-radius:10px;background:#3546b80f;font-weight:600;font-size:13px;":"margin:14px 0 8px;padding:10px 12px;border-radius:10px;background:#3546b822;font-weight:700;font-size:14px;")+"color:#161c40;display:flex;justify-content:space-between;align-items:center;gap:8px;cursor:pointer;user-select:none";
 var a=document.createElement("span");a.textContent=label;
 var b=document.createElement("span");b.style.cssText="white-space:nowrap;font-weight:600";b.textContent=dn+"/"+tot+" "+(isOpen(t,id)?"▾":"▸");
 d.appendChild(a);d.appendChild(b);return d}
function pass(){
 var P=cur(),ps=$("psteps");if(!P||!ps)return;
 ps.querySelectorAll(".rmH,.rmbar").forEach(function(e){e.remove()});
 var rs=(Array.isArray(P.rooms)?P.rooms:[]).filter(function(r){return Array.isArray(r.items)});
 ps.classList.toggle("rooms",rs.length>0);
 if(!rs.length||typeof mkSteps!=="function")return;
 var S=LAST=mkSteps(P),map={};S.forEach(function(s){map[s.id]=s});
 var cnt={},fi={},fr={},dn={},rdn={},rtot={};
 ps.querySelectorAll(".stp").forEach(function(el){
  var s=map[el.id.replace(/^stp_/,"")];if(!s)return;
  el.classList.remove("sf");
  var d=el.classList.contains("dn")?1:0;
  cnt[s.item]=(cnt[s.item]||0)+1;dn[s.item]=(dn[s.item]||0)+d;
  rtot[s.room]=(rtot[s.room]||0)+1;rdn[s.room]=(rdn[s.room]||0)+d;
  var sn=el.querySelector(".sn");if(sn&&sn.firstChild&&sn.firstChild.nodeType===3)sn.firstChild.nodeValue="Schritt "+cnt[s.item];
  var so=isOpen("S",s.id);
  el.classList.toggle("rmhid",!(isOpen("R",s.room)&&isOpen("I",s.item)));
  el.classList.toggle("sc",!so);
  var cv=el.querySelector(".chev");if(cv)cv.textContent=so?"▾":"▸";
  if(!fi[s.item])fi[s.item]=el;if(!fr[s.room])fr[s.room]=el});
 rs.forEach(function(r){
  var el=fr[r.id];
  if(el)el.parentNode.insertBefore(hdr("R",r.id,"RAUM · "+(r.n||"Raum")+" · "+rsum(r),false,rdn[r.id]||0,rtot[r.id]||0),el);
  r.items.forEach(function(it){var e2=fi[it.id];if(!e2)return;
   var h=hdr("I",it.id,it.n+" · "+isum(it),true,dn[it.id]||0,cnt[it.id]||0);
   if(!isOpen("R",r.id))h.classList.add("rmhid");
   e2.parentNode.insertBefore(h,e2)})});
 var f=ps.querySelector(".rmH");
 if(f){var bar=document.createElement("div");bar.className="rmbar";bar.style.cssText="display:flex;gap:8px;margin:6px 0";
  bar.innerHTML='<button type="button" data-rf="c">Alles einklappen</button><button type="button" data-rf="o">Alles aufklappen</button>';
  Array.prototype.forEach.call(bar.children,function(b){b.style.cssText="flex:1;padding:8px 10px;border-radius:10px;border:1px solid #3546b844;background:transparent;color:inherit;font-size:13px;font-weight:600"});
  f.parentNode.insertBefore(bar,f)}}
function wire(){
 var st=document.createElement("style");
 st.textContent="#psteps.rooms .secH,#psteps.rooms .fbar{display:none!important}#psteps .rmhid{display:none!important}";
 document.head.appendChild(st);
 document.addEventListener("click",function(e){
  var ps=$("psteps");if(!ps||!ps.classList.contains("rooms")||!ps.contains(e.target))return;
  var h=e.target.closest(".rmH");
  if(h){e.stopPropagation();var k=fk(h.dataset.ft,h.dataset.fid);if(FOLD[k])delete FOLD[k];else FOLD[k]=1;fsave();pass();return}
  var rf=e.target.closest("[data-rf]");
  if(rf){e.stopPropagation();var P=cur(),p=pre();
   Object.keys(FOLD).forEach(function(k){if(k.indexOf(p)===0)delete FOLD[k]});
   if(rf.dataset.rf==="o"&&P&&LAST){(P.rooms||[]).forEach(function(r){FOLD[fk("R",r.id)]=1;(r.items||[]).forEach(function(it){FOLD[fk("I",it.id)]=1})});LAST.forEach(function(s){FOLD[fk("S",s.id)]=1})}
   fsave();pass();return}
  var sh=e.target.closest(".sh");
  if(sh&&!e.target.closest(".ck")){
   var el=sh.closest(".stp");if(!el)return;e.stopPropagation();
   var k2=fk("S",el.id.replace(/^stp_/,""));if(FOLD[k2])delete FOLD[k2];else FOLD[k2]=1;fsave();pass()}
 },true)}
function init(){
 if(typeof renderAuf!=="function"||!$("psteps")){if((init.n=(init.n||0)+1)<40)setTimeout(init,150);return}
 wire();
 var ra=window.renderAuf;
 window.renderAuf=function(){var r=ra.apply(this,arguments);try{pass()}catch(e){}return r};
 try{renderAuf()}catch(e){}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
