(function(){
function fm(x){return (Math.round((+x||0)*10)/10).toString().replace(".",",")}
function wkClean(w){
 w=w&&typeof w==="object"?w:{};
 return {on:!!w.on,area:Math.max(0,+w.area||0),sub:w.sub==="fl"?"fl":"put",var:String(w.var||"1"),nass:!!w.nass}}
function wallOn(P){return !!(P&&P.wk&&P.wk.on&&+P.wk.area>0)}
function floorOn(P){return !!P&&P.fon!==false&&(+P.area>0||!wallOn(P))}
function swapNeeded(P){return !!P&&wallOn(P)&&!floorOn(P)}
var SUBF={est:"Estrich / Platten",fl:"Fliesen"},SUBW={put:"verputzte Wand / Bauplatte",fl:"geflieste Wand"};

function wallFix(S,P2){
 var gi=S.findIndex(function(s){return s.id==="gewebe"});
 if(gi>=0)S.splice(gi,1);
 var hasG=function(m){return /^Gewebe|^Armierungsgewebe/.test(m.n)};
 var pr=S.find(function(s){return s.id==="primer"});
 if(pr){
  pr.t="Primer Unico";
  pr.mats=(pr.mats||[]).filter(function(m){return !/^Gewebe/.test(m.n)});
  pr.how=["Primer Unico dünn und gleichmäßig auftragen, keine Pfützenbildung.","Vollständig trocknen lassen, bevor der Fondo Pozzolanico folgt."]}
 var fo=S.find(function(s){return s.id==="fondo"});
 if(fo){
  fo.t="Fondo Pozzolanico mit Gewebe";
  fo.how=(fo.how||[]).filter(function(t){return t.indexOf("Auf Böden ist das Gewebe")<0&&t.indexOf("Gewebebahnen 704")<0});
  fo.how.unshift("Gewebebahnen 704 zuschneiden (5–10 cm Zugabe), Fondo mit der 3-mm-Zahnspachtel auftragen und das Gewebe in den nassen Fondo einlegen. Bahnen 10 cm überlappen.");
  if(!(fo.mats||[]).some(hasG)){fo.mats=fo.mats||[];fo.mats.push({n:"Armierungsgewebe (Art.-Nr. 704)",q:fm((+P2.area||0)*(1+(+P2.res||0)/100))+" m²"})}}
 var prep=S.find(function(s){return s.id==="prep"});
 if(prep){
  var safe=(prep.how||[]).filter(function(t){return t.indexOf("Arbeitsschutz")===0});
  var h=P2.sub==="fl"
   ?["Fliesen auf festen Sitz und Sauberkeit prüfen.","Glasierte Fliesen mechanisch anschleifen und gründlich reinigen (Merkblatt Fondo Pozzolanico)."]
   :["Untergrund tragfähig, sauber, trocken und fest. Frei von Öl, Schmutz, Staub, Farbresten und losen Teilen.","Geeignet: verputzte Wände und Bauplatten (Merkblatt Fondo Pozzolanico)."];
  prep.how=h.concat(safe)}
 return S}

function setup(){
 var inner=mkSteps;
 mkSteps=function(P){
  var out=[],wall=wallOn(P),floor=floorOn(P);
  if(floor||!wall){
   var F=inner(P);
   if(wall)F.forEach(function(s){s.sec="b";s.t="Boden · "+s.t});else F.forEach(function(s){s.sec="b"});
   out=out.concat(F)}
  if(wall){
   var P2=Object.assign({},P,{area:+P.wk.area,sub:P.wk.sub==="fl"?"fl":"est",sys:"Unico",var:P.wk.var||"1",abd:!!P.wk.nass,chips:false,sl:false,seal:"p5",_wall:true});
   var W=wallFix(inner(P2),P2);
   if(floor)W=W.filter(function(s){return s.id!=="color"});
   W.forEach(function(s){
    s.id="w_"+s.id;s.sec="w";s.t="Wand · "+s.t;
    if(s.buy)s.buy=s.buy.map(function(b){return b.k==="gew"?Object.assign({},b,{k:"gew_w",n:(b.n||"Armierungsgewebe")+" (Wand)"}):b})});
   out=out.concat(W)}
  return out};
}

function wrapSwap(name){
 var o=window[name];if(typeof o!=="function")return;
 window[name]=function(){
  var P=null;try{P=P_()}catch(e){}
  var sw=swapNeeded(P),real;
  if(sw){real=P.area;P.area=+P.wk.area}
  try{return o.apply(this,arguments)}
  finally{if(sw){P.area=real;var pa=document.getElementById("pa");if(pa&&document.activeElement!==pa)pa.value=real||""}}}
}

function build(){
 var pn=document.getElementById("pname");if(!pn||document.getElementById("bk_boden"))return;
 var pc=pn.closest(".card");if(!pc)return;
 var b=document.createElement("div");b.className="card";b.id="bk_boden";
 b.innerHTML='<h2>Boden</h2><label style="display:flex;gap:8px;align-items:center;font-size:14px;color:var(--t);font-weight:600;margin:0"><input type="checkbox" id="bk_fon"> Boden einplanen</label><div id="bk_bbody"></div>';
 var body=b.querySelector("#bk_bbody");
 ["psys","pvar","psealw","psub"].forEach(function(id){var e=document.getElementById(id);if(e){var w=e.id==="psealw"?e:e.closest(".mt");if(w)body.appendChild(w)}});
 var pa=document.getElementById("pa");
 if(pa){var mg=pa.closest(".mg");if(mg){body.appendChild(mg);var lb=pa.parentNode.querySelector("label");if(lb)lb.textContent="Bodenfläche (m²)";
  var rs=document.getElementById("pres");if(rs){var l2=rs.parentNode.querySelector("label");if(l2)l2.textContent="Reserve (%) für Boden und Wand"}}}
 var sl=document.getElementById("psl");if(sl){var l=sl.closest("label");if(l)body.appendChild(l)}
 ["pchw","padw"].forEach(function(id){var e=document.getElementById(id);if(e)body.appendChild(e)});
 pc.parentNode.insertBefore(b,pc.nextSibling);
 var w=document.createElement("div");w.className="card";w.id="bk_wand";
 w.innerHTML='<h2>Wand</h2><label style="display:flex;gap:8px;align-items:center;font-size:14px;color:var(--t);font-weight:600;margin:0"><input type="checkbox" id="wk_on"> Wand einplanen</label>'
 +'<div id="wk_body" style="display:none">'
 +'<div class="mt"><label>System</label><div class="seg"><button class="on" type="button">Unico</button></div><div class="src">Loft ist laut Merkblatt nur für Böden beschrieben, deshalb ist an der Wand nur Unico wählbar.</div></div>'
 +'<div class="mt"><label>Variante (Finish)</label><div class="seg" id="wk_var"></div></div>'
 +'<div class="mt"><label>Untergrund</label><div class="seg" id="wk_sub"><button type="button" data-v="put">Verputzt / Bauplatte</button><button type="button" data-v="fl">Geflieste Wand</button></div></div>'
 +'<div class="mg"><div><label>Wandfläche (m²)</label><input id="wk_a" type="number" inputmode="decimal" min="0" step="0.5"></div></div>'
 +'<label style="display:flex;gap:8px;align-items:center;margin-top:14px;font-size:14px;color:var(--t);font-weight:500"><input type="checkbox" id="wk_n"> Nasszelle mit Abdichtung (2 Schichten Fondo Pozzolanico)</label>'
 +'<div class="src">Der Wand-Aufbau folgt dem Text der Merkblätter. Gegen die Aufbau-Grafik ist er noch nicht geprüft. Auf Wänden wird das Gewebe in den Fondo eingebettet.</div></div>';
 b.parentNode.insertBefore(w,b.nextSibling);
 var vv=document.getElementById("wk_var");
 try{(VARS.Unico||[]).forEach(function(x){var bt=document.createElement("button");bt.type="button";bt.dataset.v=x[0];bt.textContent=x[1];vv.appendChild(bt)})}catch(e){}
 function upd(fn){var P=P_();if(!P)return;P.wk=wkClean(P.wk);fn(P);psave();renderAuf()}
 document.getElementById("bk_fon").onchange=function(e){var P=P_();if(!P)return;P.fon=e.target.checked;psave();renderAuf()};
 document.getElementById("wk_on").onchange=function(e){upd(function(P){P.wk.on=e.target.checked})};
 document.getElementById("wk_a").oninput=function(e){upd(function(P){P.wk.area=Math.max(0,parseFloat(String(e.target.value).replace(",","."))||0)})};
 document.getElementById("wk_n").onchange=function(e){upd(function(P){P.wk.nass=e.target.checked})};
 document.getElementById("wk_sub").onclick=function(e){var t=e.target.closest("button");if(t&&t.dataset.v)upd(function(P){P.wk.sub=t.dataset.v})};
 vv.onclick=function(e){var t=e.target.closest("button");if(t&&t.dataset.v)upd(function(P){P.wk.var=t.dataset.v})};
}

function sync(){
 try{
  var P=P_();if(!P)return;var wk=wkClean(P.wk);
  var f=document.getElementById("bk_fon");if(f)f.checked=P.fon!==false;
  var bb=document.getElementById("bk_bbody");if(bb)bb.style.display=P.fon===false?"none":"";
  var o=document.getElementById("wk_on");if(o)o.checked=wk.on;
  var wb=document.getElementById("wk_body");if(wb)wb.style.display=wk.on?"":"none";
  var a=document.getElementById("wk_a");if(a&&document.activeElement!==a)a.value=wk.area||"";
  var n=document.getElementById("wk_n");if(n)n.checked=wk.nass;
  document.querySelectorAll("#wk_sub button").forEach(function(b){b.classList.toggle("on",b.dataset.v===wk.sub)});
  document.querySelectorAll("#wk_var button").forEach(function(b){b.classList.toggle("on",b.dataset.v===wk.var)});
 }catch(e){}
}

function headers(){
 try{
  var P=P_();if(!P)return;
  document.querySelectorAll("#psteps .secH").forEach(function(e){e.remove()});
  var list=document.querySelectorAll("#psteps .stp");if(!list.length)return;
  var wall=wallOn(P),floor=floorOn(P),cnt={b:0,w:0},first={};
  list.forEach(function(el){
   var sec=/^stp_w_/.test(el.id)?"w":"b";
   cnt[sec]++;
   var sn=el.querySelector(".sn");if(sn&&sn.firstChild&&sn.firstChild.nodeType===3)sn.firstChild.nodeValue="Schritt "+cnt[sec];
   if(!first[sec]){first[sec]=el}});
  function hd(sec,txt){
   var d=document.createElement("div");d.className="secH";
   d.style.cssText="margin:18px 0 8px;padding:8px 12px;border-radius:10px;background:#3546b822;color:#161c40;font-weight:700;font-size:14px";
   d.textContent=txt;first[sec].parentNode.insertBefore(d,first[sec])}
  if(wall||P.fon===false){
   if(first.b&&floor)hd("b","BODEN · "+fm(P.area)+" m² · "+P.sys+" · "+(SUBF[P.sub]||""));
   if(first.w){var w=P.wk;hd("w","WAND · "+fm(w.area)+" m² · Unico · "+(SUBW[w.sub]||"")+(w.nass?" · Nasszelle mit Abdichtung":""))}}
 }catch(e){}
}

function homeText(){
 try{
  var P=P_(),e=document.getElementById("hsa");if(!P||!e||!wallOn(P))return;
  var t=[];if(floorOn(P))t.push("Boden "+fm(P.area)+" m² "+P.sys);t.push("Wand "+fm(P.wk.area)+" m² Unico");
  e.textContent=t.join(" · ")+(P.shared?" · geteilt":"")}catch(x){}
}

function shopHead(){
 try{
  var P=P_();if(!P||!wallOn(P))return;
  var sm=document.querySelector("#shop h2 small");if(!sm)return;
  var t=[];if(floorOn(P))t.push("Boden "+fm(P.area)+" m²");t.push("Wand "+fm(P.wk.area)+" m²");
  sm.textContent="· "+t.join(" + ")+" inkl. "+fm(P.res)+" % Reserve"}catch(x){}
}

function init(){
 if(typeof mkSteps!=="function"||typeof renderAuf!=="function")return;
 build();setup();
 try{
  var opj=pjson;
  pjson=function(P){var j=opj(P);j.wk=wkClean(P.wk);j.fon=P.fon!==false;return j};
 }catch(e){}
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
     if(d.wk===undefined&&d.fon===undefined)return;
     var nw=wkClean(d.wk),nf=d.fon!==false;
     if(JSON.stringify(wkClean(p.wk))!==JSON.stringify(nw)||(p.fon!==false)!==nf){p.wk=nw;p.fon=nf;ch=true}
     LASTP[c.id]=JSON.stringify(pjson(p))});
    if(ch){localStorage.setItem("cs_proj",JSON.stringify(PR));
     var on=(document.querySelector(".panel.on")||{}).id;if(on==="p5")renderAuf();else if(on==="ph")renderHome()}
   }catch(x){}
   return r};
 }catch(e){}
 wrapSwap("renderAuf");wrapSwap("renderHome");wrapSwap("renderInv");
 var ra=window.renderAuf;
 window.renderAuf=function(){var r=ra.apply(this,arguments);sync();headers();shopHead();return r};
 var rh=window.renderHome;
 if(typeof rh==="function")window.renderHome=function(){var r=rh.apply(this,arguments);homeText();return r};
 try{renderAuf()}catch(e){}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
