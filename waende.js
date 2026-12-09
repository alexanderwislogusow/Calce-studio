(function(){
function $(i){return document.getElementById(i)}
function fm(x){return (Math.round((+x||0)*10)/10).toString().replace(".",",")}
function wxClean(l){
 if(!Array.isArray(l))return [];
 return l.slice(0,10).map(function(x){x=x||{};return {name:String(x.name||"").slice(0,40),area:Math.max(0,+x.area||0),sub:x.sub==="fl"?"fl":"put",var:String(x.var||"1"),nass:!!x.nass}})}
function prim(P){return !!(P&&P.wk&&P.wk.on&&+P.wk.area>0)}
function extras(P){return (P&&P.wk&&P.wk.on)?wxClean(P.wx).map(function(x,i){return Object.assign({idx:i},x)}).filter(function(x){return x.area>0}):[]}
function pname(P){var n=String(P.wkn||"").trim();if(n)return n;return wxClean(P.wx).some(function(x){return x.area>0})?"Wand 1":""}
function setup(){
 var inner=mkSteps;
 mkSteps=function(P){
  var S=inner(P),ex=extras(P);
  var nm=pname(P);
  if(nm)S.forEach(function(s){if(s.sec==="w"&&/^Wand · /.test(s.t))s.t="Wand · "+nm+" · "+s.t.replace(/^Wand · /,"")});
  ex.forEach(function(x){
   var k=x.idx+2,nme=x.name.trim()||("Wand "+k);
   var P3=Object.assign({},P,{fon:false,area:0,wk:{on:true,area:x.area,sub:x.sub,var:x.var,nass:x.nass},wx:[]});
   var W=inner(P3).filter(function(s){return s.sec==="w"&&s.id!=="w_color"});
   W.forEach(function(s){
    s.id="w"+k+"_"+s.id.replace(/^w_/,"");s.sec="w"+k;
    s.t="Wand · "+nme+" · "+s.t.replace(/^Wand · /,"");
    if(s.buy)s.buy=s.buy.map(function(b){return b.k==="gew_w"?Object.assign({},b,{k:"gew_w"+k,n:"Armierungsgewebe ("+nme+")"}):b})});
   S=S.concat(W)});
  return S};
}
function build(){
 var body=$("wk_body");if(!body||$("wx_wrap"))return;
 var nm=document.createElement("div");nm.className="mt";nm.id="wk_namew";
 nm.innerHTML='<label>Name dieser Wand (optional)</label><input id="wk_name" placeholder="z. B. Dusche links" maxlength="40">';
 body.insertBefore(nm,body.firstChild);
 var w=document.createElement("div");w.id="wx_wrap";w.className="mt";
 w.innerHTML='<div id="wx_list"></div><button type="button" class="btn g" id="wx_add">+ Weitere Wand hinzufügen</button>';
 body.appendChild(w);
 $("wk_name").oninput=function(e){var P=P_();if(!P)return;P.wkn=e.target.value.slice(0,40);psave();renderAuf()};
 $("wx_add").onclick=function(){var P=P_();if(!P)return;P.wx=wxClean(P.wx);if(P.wx.length>=10)return;P.wx.push({name:"",area:0,sub:"put",var:(P.wk&&P.wk.var)||"1",nass:false});psave();renderX(true);renderAuf()};
 var L=$("wx_list");
 L.addEventListener("input",function(e){
  var f=e.target.dataset&&e.target.dataset.f;if(f!=="name"&&f!=="area")return;
  var c=e.target.closest(".wxc"),P=P_();if(!c||!P)return;
  P.wx=wxClean(P.wx);var x=P.wx[+c.dataset.i];if(!x)return;
  if(f==="name")x.name=e.target.value.slice(0,40);else x.area=Math.max(0,parseFloat(String(e.target.value).replace(",","."))||0);
  psave();renderAuf()});
 L.addEventListener("change",function(e){
  if(!(e.target.dataset&&e.target.dataset.f==="nass"))return;
  var c=e.target.closest(".wxc"),P=P_();if(!c||!P)return;
  P.wx=wxClean(P.wx);var x=P.wx[+c.dataset.i];if(!x)return;x.nass=e.target.checked;psave();renderAuf()});
 L.addEventListener("click",function(e){
  var P=P_();if(!P)return;
  var del=e.target.closest("[data-del]");
  if(del){P.wx=wxClean(P.wx);P.wx.splice(+del.dataset.del,1);psave();renderX(true);renderAuf();return}
  var b=e.target.closest(".seg button");
  if(b&&b.dataset.v){var c=b.closest(".wxc"),f=b.parentNode.dataset.f;P.wx=wxClean(P.wx);var x=P.wx[+c.dataset.i];if(!x)return;x[f]=b.dataset.v;psave();renderX(true);renderAuf()}});
}
var lastSig="";
function renderX(force){
 var L=$("wx_list"),P=null;try{P=P_()}catch(e){}if(!L||!P)return;
 var wx=wxClean(P.wx),sig=JSON.stringify(wx);
 if(!force&&sig===lastSig)return;
 if(!force&&L.contains(document.activeElement))return;
 lastSig=sig;
 var vars=[];try{vars=VARS.Unico||[]}catch(e){}
 L.innerHTML=wx.map(function(x,i){
  return '<div class="wxc" data-i="'+i+'" style="border:1px solid var(--bd);border-radius:14px;padding:12px;margin-top:12px;background:#f7f8fe">'
  +'<div class="mt"><label>Name der Wand</label><input data-f="name" maxlength="40" placeholder="Wand '+(i+2)+'" value="'+x.name.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;")+'"></div>'
  +'<div class="mt"><label>Variante (Finish)</label><div class="seg" data-f="var">'+vars.map(function(v){return '<button type="button" data-v="'+v[0]+'" class="'+(v[0]===x.var?"on":"")+'">'+v[1]+'</button>'}).join("")+'</div></div>'
  +'<div class="mt"><label>Untergrund</label><div class="seg" data-f="sub"><button type="button" data-v="put" class="'+(x.sub==="put"?"on":"")+'">Verputzt / Bauplatte</button><button type="button" data-v="fl" class="'+(x.sub==="fl"?"on":"")+'">Geflieste Wand</button></div></div>'
  +'<div class="mg"><div><label>Wandfläche (m²)</label><input data-f="area" type="number" inputmode="decimal" min="0" step="0.5" value="'+(x.area||"")+'"></div></div>'
  +'<label style="display:flex;gap:8px;align-items:center;margin-top:14px;font-size:14px;color:var(--t);font-weight:500"><input type="checkbox" data-f="nass" '+(x.nass?"checked":"")+'> Nasszelle mit Abdichtung</label>'
  +'<button type="button" class="btn dg sm" data-del="'+i+'" style="margin-top:12px">Diese Wand entfernen</button></div>'}).join("")}
function syncName(){
 var P=null;try{P=P_()}catch(e){}var n=$("wk_name");if(P&&n&&document.activeElement!==n)n.value=P.wkn||""}
function texts(){
 try{
  var P=P_();if(!P)return;var ex=extras(P);if(!ex.length)return;
  var tot=(prim(P)?+P.wk.area:0)+ex.reduce(function(a,x){return a+x.area},0),cnt=ex.length+(prim(P)?1:0);
  var fl=P.fon!==false&&+P.area>0;
  var sm=document.querySelector("#shop h2 small");
  if(sm)sm.textContent="· "+(fl?"Boden "+fm(P.area)+" m² + ":"")+"Wände "+fm(tot)+" m² inkl. "+fm(P.res)+" % Reserve";
  var h=$("hsa");if(h&&document.querySelector("#ph.on"))h.textContent=(fl?"Boden "+fm(P.area)+" m² "+P.sys+" · ":"")+"Wände "+fm(tot)+" m² ("+cnt+")"+(P.shared?" · geteilt":"");
 }catch(e){}
}
function init(){
 if(typeof mkSteps!=="function"||typeof renderAuf!=="function")return;
 build();setup();
 try{var opj=pjson;pjson=function(P){var j=opj(P);j.wx=wxClean(P.wx);j.wkn=String(P.wkn||"").slice(0,40);return j}}catch(e){}
 try{
  var orp=window.projRemote;
  if(typeof orp==="function")window.projRemote=function(list){
   var r=orp.apply(this,arguments);
   try{
    var ch=false;
    (list||[]).forEach(function(c){
     if(c.type==="removed")return;
     var d=c.data||{},p=PR.list.find(function(q){return q.id==c.id});
     if(!p||!p.shared)return;
     if(d.wx===undefined&&d.wkn===undefined)return;
     var nw=wxClean(d.wx),nn=String(d.wkn||"");
     if(JSON.stringify(wxClean(p.wx))!==JSON.stringify(nw)||String(p.wkn||"")!==nn){p.wx=nw;p.wkn=nn;ch=true}
     LASTP[c.id]=JSON.stringify(pjson(p))});
    if(ch){localStorage.setItem("cs_proj",JSON.stringify(PR));
     var on=(document.querySelector(".panel.on")||{}).id;if(on==="p5")renderAuf();else if(on==="ph")renderHome()}
   }catch(x){}
   return r};
 }catch(e){}
 var ra=window.renderAuf;
 window.renderAuf=function(){var r=ra.apply(this,arguments);syncName();renderX(false);texts();return r};
 var rh=window.renderHome;
 if(typeof rh==="function")window.renderHome=function(){var r=rh.apply(this,arguments);texts();return r};
 try{renderAuf()}catch(e){}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
