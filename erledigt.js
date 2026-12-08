(function(){
function fmt(t){
 var d=new Date(+t);if(isNaN(d.getTime()))return "";
 var p=function(n){return (n<10?"0":"")+n};
 return p(d.getDate())+"."+p(d.getMonth()+1)+"."+d.getFullYear()+", "+p(d.getHours())+":"+p(d.getMinutes())+" Uhr"}
function clean(di,done){
 var o={};
 if(di&&typeof di==="object")Object.keys(di).slice(0,80).forEach(function(k){
  var x=di[k];if(!x||typeof x!=="object")return;
  if(done&&!done[k])return;
  var at=+x.at;if(!isFinite(at)||at<=0)return;
  o[k]={by:String(x.by||"").slice(0,40),at:at}});
 return o}
function merge(local,remote,done){
 var o=clean(local,done),r=clean(remote,done);
 Object.keys(r).forEach(function(k){if(!o[k]||r[k].at>=o[k].at)o[k]=r[k]});
 return o}
function decorate(){
 var P=typeof P_==="function"?P_():null;if(!P)return;
 var di=P.dinfo||{};
 document.querySelectorAll("#psteps .stp").forEach(function(el){
  var old=el.querySelector(".dinfo");if(old)old.remove();
  if(!el.classList.contains("dn"))return;
  var id=el.id.replace(/^stp_/,""),x=di[id],box=el.querySelector(".sh>div:last-child");
  if(!box)return;
  var d=document.createElement("div");d.className="dinfo";
  d.style.cssText="font-size:12px;opacity:.75;margin-top:2px";
  d.textContent=x?("Erledigt von "+(x.by||"ohne Namen")+" am "+fmt(x.at)):"Erledigt · Person und Zeit nicht erfasst";
  box.appendChild(d)})}
function go(){
 var st=document.getElementById("psteps");
 if(st)st.addEventListener("click",function(e){
  try{
   var b=e.target&&e.target.closest?e.target.closest("button"):null;
   if(!b||!b.dataset||!b.dataset.ck)return;
   var P=P_();if(!P)return;
   var id=b.dataset.ck;
   P.dinfo=P.dinfo||{};
   if(P.done&&P.done[id]){var n="";try{n=myName()}catch(x){}P.dinfo[id]={by:n||"ohne Namen",at:Date.now()}}
   else delete P.dinfo[id];
   psave();renderAuf()
  }catch(x){}
 });
 try{
  var opj=pjson;
  pjson=function(P){var j=opj(P);j.dinfo=clean(P.dinfo,P.done);return j};
 }catch(x){}
 try{
  var orp=window.projRemote;
  if(typeof orp==="function")window.projRemote=function(list){
   var r=orp.apply(this,arguments);
   try{
    var ch=false;
    (list||[]).forEach(function(c){
     if(c.type==="removed")return;
     var d=c.data||{},p=PR.list.find(function(q){return q.id==c.id});
     if(!p||!p.shared||!d.dinfo)return;
     var before=JSON.stringify(clean(p.dinfo,p.done)),m=merge(p.dinfo,d.dinfo,p.done);
     if(JSON.stringify(m)!==before){p.dinfo=m;ch=true}
     LASTP[c.id]=JSON.stringify(pjson(p))});
    if(ch){localStorage.setItem("cs_proj",JSON.stringify(PR));
     var on=(document.querySelector(".panel.on")||{}).id;if(on==="p5")renderAuf()}
   }catch(x){}
   return r};
 }catch(x){}
 var ra=window.renderAuf;
 if(typeof ra==="function")window.renderAuf=function(){var r=ra.apply(this,arguments);try{decorate()}catch(x){}return r};
 try{decorate()}catch(x){}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();
