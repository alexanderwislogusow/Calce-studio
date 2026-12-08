(function(){
var GRP=[["proj","Projekt","⚙️"],["farbe","Farbe","🎨"],["steps","Schritte","✅"],["shop","Einkauf","🛒"],["misch","Mischen","🧪"]];
var ORDER=GRP.map(function(g){return g[0]});
var LN=["Standard","1 Tabs oben","2 Leiste unten","3 Wischen","4 Akkordeon","5 Übersicht"];
var LAY=0,AG="steps";
try{LAY=+localStorage.getItem("cs_lay")||0;var g0=localStorage.getItem("cs_lay_g");if(g0!==null)AG=g0}catch(e){}
function $(i){return document.getElementById(i)}
function save(){try{localStorage.setItem("cs_lay",String(LAY));localStorage.setItem("cs_lay_g",AG)}catch(e){}}
function fmt(x){return (Math.round((+x||0)*10)/10).toString().replace(".",",")}
function gname(g){for(var i=0;i<GRP.length;i++)if(GRP[i][0]===g)return GRP[i]}
function h2t(c){var h=c.querySelector&&c.querySelector(":scope > h2");return h?(h.firstChild&&h.firstChild.textContent||h.textContent).trim():""}
function css(){
 var st=document.createElement("style");
 st.textContent="#lay_pick{display:flex;gap:6px;overflow-x:auto;margin:0 0 10px;padding:2px}"
 +"#lay_pick button{flex:none;border:1px solid var(--bd);background:#fff;color:var(--m);padding:7px 11px;border-radius:999px;font-size:12px;font-weight:700;font-family:inherit}"
 +"#lay_pick button.on{background:var(--a);color:#fff;border-color:var(--a)}"
 +"#p5.lay [data-grp]:not(.gon){display:none!important}"
 +"#p5.lay .gon{animation:laySl .22s ease}@keyframes laySl{from{opacity:0;transform:translateX(var(--dx,0px))}to{opacity:1;transform:none}}"
 +".lay-nav{position:sticky;top:6px;z-index:17;display:flex;gap:4px;background:#fff;border:1px solid #b6bff5;border-radius:16px;padding:5px;margin-bottom:12px;box-shadow:0 8px 22px #253c8226}"
 +".lay-nav button{flex:1;border:0;background:transparent;color:var(--m);padding:9px 2px;border-radius:12px;font-size:12px;font-weight:700;font-family:inherit;min-width:0}"
 +".lay-nav button.on{background:linear-gradient(135deg,var(--a),var(--a2));color:#fff}"
 +".lay-nav small{display:block;font-size:10px;font-weight:600;opacity:.85}"
 +"#p5.on.lay2{display:flex;flex-direction:column;min-height:calc(100vh - 220px)}"
 +"#lay_bot{position:sticky;bottom:8px;top:auto;margin:auto 0 0;z-index:17}"
 +"#lay_bot button{padding:6px 2px;font-size:11px}#lay_bot button b{display:block;font-size:19px;line-height:1.1;font-weight:400}"
 +"#lay_sw{align-items:center}#lay_sw .t{flex:1;text-align:center;font-weight:700;font-size:14px;color:var(--t)}#lay_sw .t small{color:var(--m)}"
 +"#lay_sw button{flex:none;width:44px;font-size:20px}#lay_dots{display:flex;gap:6px;justify-content:center;margin:-4px 0 10px}"
 +"#lay_dots i{width:8px;height:8px;border-radius:50%;background:#c5cbea}#lay_dots i.on{background:var(--a);width:20px;border-radius:6px}"
 +".lay-acc{display:flex;width:100%;align-items:center;justify-content:space-between;gap:8px;border:1px solid #b6bff5;background:#fff;color:var(--t);padding:13px 14px;border-radius:14px;margin:8px 0;font-family:inherit;font-size:15px;font-weight:700;text-align:left}"
 +".lay-acc.on{background:linear-gradient(135deg,var(--a),var(--a2));color:#fff}.lay-acc small{font-weight:600;opacity:.8;font-size:12px;display:block}"
 +"#lay_dash{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px}"
 +"#lay_dash button{border:0;border-radius:20px;padding:14px;min-height:96px;text-align:left;color:#fff;font-family:inherit;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 8px 22px #253c8226}"
 +"#lay_dash button b{font-size:16px;display:block}#lay_dash button span{font-size:12px;opacity:.92}#lay_dash .em{font-size:24px}"
 +"#lay_dash button:nth-child(1){background:linear-gradient(135deg,#3546b8,#6463da)}#lay_dash button:nth-child(2){background:linear-gradient(135deg,#a23b8f,#d4608f)}"
 +"#lay_dash button:nth-child(3){background:linear-gradient(135deg,#176447,#2f9e72)}#lay_dash button:nth-child(4){background:linear-gradient(135deg,#b45309,#e08a2c)}"
 +"#lay_dash button:nth-child(5){background:linear-gradient(135deg,#334155,#64748b)}";
 document.head.appendChild(st)}
function reorder(p5){
 var kids=Array.prototype.slice.call(p5.children);
 var fotos=null,farbe=null,misch=null;
 kids.forEach(function(c){
  if(c.classList.contains("card")){var n=h2t(c);if(n.indexOf("Fotos")===0)fotos=c;else if(n.indexOf("Farbe")===0)farbe=c}
  if(c.classList.contains("sec")&&c.textContent.trim()==="Mischverhältnisse")misch=c});
 if(fotos&&farbe&&farbe.previousElementSibling!==fotos&&(fotos.compareDocumentPosition(farbe)&Node.DOCUMENT_POSITION_PRECEDING))p5.insertBefore(fotos,farbe);
 var sh=$("shopH"),shop=$("shop"),pp=$("pprint"),ps=$("psteps");
 if(misch&&sh&&shop&&pp&&ps&&(sh.compareDocumentPosition(ps)&Node.DOCUMENT_POSITION_FOLLOWING)){
  [sh,shop,pp].forEach(function(e){p5.insertBefore(e,misch)})}}
function assign(p5){
 var cur="proj";
 Array.prototype.forEach.call(p5.children,function(c){
  if(c.classList.contains("lay-ui")||c.id==="lay_pick")return;
  var t=c.classList.contains("sec")?c.textContent.trim():"";
  if(c.id==="shopH"||c.id==="shop"||c.id==="pprint")cur="shop";
  else if(t==="Schritt für Schritt")cur="steps";
  else if(t==="Mischverhältnisse")cur="misch";
  else if(c.classList.contains("card")){
   var n=h2t(c);
   if(n.indexOf("Projekt")===0||n.indexOf("Boden")===0||n.indexOf("Wand")===0||n.indexOf("Fotos")===0)cur="proj";
   else if(n.indexOf("Farbe")===0)cur="farbe";
   else if(n.indexOf("Fortschritt")===0)cur="steps"}
  c.setAttribute("data-grp",cur)})}
function sum(g){
 var P=null;try{P=P_()}catch(e){}P=P||{};
 if(g==="proj"){var a=[];if(P.fon!==false&&+P.area>0)a.push(fmt(P.area)+" m² Boden");if(P.wk&&P.wk.on&&+P.wk.area>0)a.push(fmt(P.wk.area)+" m² Wand");return (P.name||"Ohne Namen")+(a.length?" · "+a.join(" + "):"")}
 if(g==="steps"){var m=/(\d+) von (\d+)/.exec(($("pgt")||{}).textContent||"");return m?m[1]+"/"+m[2]+" erledigt":"Aufbau"}
 if(g==="farbe"){var t=(($("pcolc")||{}).textContent||"").replace(/\s+/g," ").trim();return t?t.slice(0,30):"Farbe wählen"}
 if(g==="shop")return "Material und PDF";
 return "Rechner und Werte"}
function mk(tag,id,cls,html){var e=document.createElement(tag);if(id)e.id=id;e.className="lay-ui "+(cls||"");if(html!=null)e.innerHTML=html;return e}
function navBtns(withSum){return GRP.map(function(g){return '<button type="button" data-g="'+g[0]+'" class="'+(AG===g[0]?"on":"")+'">'+g[1]+(withSum&&g[0]==="steps"?'<small>'+sum("steps")+'</small>':'')+'</button>'}).join("")}
function build(){
 var p5=$("p5");if(!p5)return;
 reorder(p5);assign(p5);
 p5.querySelectorAll(".lay-ui,#lay_pick").forEach(function(e){e.remove()});
 p5.classList.remove("lay","lay1","lay2","lay3","lay4","lay5");
 p5.querySelectorAll("[data-grp]").forEach(function(e){e.classList.remove("gon")});
 var pick=document.createElement("div");pick.id="lay_pick";
 LN.forEach(function(n,i){var b=document.createElement("button");b.type="button";b.dataset.l=i;b.textContent=n;if(i===LAY)b.className="on";pick.appendChild(b)});
 p5.insertBefore(pick,p5.firstChild);
 if(!LAY)return;
 if(LAY!==4&&LAY!==5&&!AG)AG="steps";
 p5.classList.add("lay","lay"+LAY);
 if(AG)p5.querySelectorAll('[data-grp="'+AG+'"]').forEach(function(e){e.classList.add("gon")});
 var after=pick.nextSibling;
 if(LAY===1){p5.insertBefore(mk("div","lay_tabs","lay-nav",navBtns(true)),after)}
 if(LAY===2){p5.appendChild(mk("div","lay_bot","lay-nav",GRP.map(function(g){return '<button type="button" data-g="'+g[0]+'" class="'+(AG===g[0]?"on":"")+'"><b>'+g[2]+'</b>'+g[1]+'</button>'}).join("")))}
 if(LAY===3){
  var gi=ORDER.indexOf(AG),G=gname(AG)||GRP[2];
  p5.insertBefore(mk("div","lay_sw","lay-nav",'<button type="button" data-d="-1">‹</button><div class="t">'+G[2]+' '+G[1]+'<br><small>'+sum(G[0])+' · '+(gi+1)+' von 5 · wischen oder tippen</small></div><button type="button" data-d="1">›</button>'),after);
  p5.insertBefore(mk("div","lay_dots","",ORDER.map(function(x){return '<i class="'+(x===AG?"on":"")+'"></i>'}).join("")),after)}
 if(LAY===4){
  GRP.forEach(function(g){
   var first=p5.querySelector('[data-grp="'+g[0]+'"]');if(!first)return;
   var h=mk("button","","lay-acc"+(AG===g[0]?" on":""),'<span>'+g[2]+' '+g[1]+'<small>'+sum(g[0])+'</small></span><span>'+(AG===g[0]?"▾":"▸")+'</span>');
   h.type="button";h.dataset.g=g[0];p5.insertBefore(h,first)})}
 if(LAY===5){
  if(!AG){p5.insertBefore(mk("div","lay_dash","",GRP.map(function(g){return '<button type="button" data-g="'+g[0]+'"><span class="em">'+g[2]+'</span><div><b>'+g[1]+'</b><span>'+sum(g[0])+'</span></div></button>'}).join("")),after)}
  else{var G2=gname(AG);p5.insertBefore(mk("div","lay_back","lay-nav",'<button type="button" data-back="1" style="flex:none;padding:9px 14px">‹ Übersicht</button><div style="flex:1;text-align:center;align-self:center;font-weight:700;font-size:14px;color:var(--t)">'+G2[2]+' '+G2[1]+'</div>'),after)}}
}
function topScroll(){var p5=$("p5");if(!p5)return;var r=p5.getBoundingClientRect().top+window.pageYOffset;window.scrollTo({top:Math.max(0,r-8)})}
function setG(g,dx){
 AG=(LAY===4&&AG===g)?"":g;save();
 var p5=$("p5");if(p5)p5.style.setProperty("--dx",dx||"0px");
 build();if(LAY!==4)topScroll()}
function stepG(d){
 var i=ORDER.indexOf(AG);if(i<0)i=2;var n=Math.max(0,Math.min(ORDER.length-1,i+d));if(n===i)return;
 setG(ORDER[n],d>0?"28px":"-28px")}
function wire(){
 var p5=$("p5");if(!p5)return;
 p5.addEventListener("click",function(e){
  var pb=e.target.closest("#lay_pick button");
  if(pb){LAY=+pb.dataset.l;if(LAY===5)AG="";else if(!AG&&LAY!==4)AG="steps";save();build();return}
  if(e.target.closest("[data-back]")){AG="";save();build();topScroll();return}
  var gb=e.target.closest(".lay-ui [data-g],.lay-ui[data-g]");
  if(gb){setG(gb.dataset.g);return}
  var sd=e.target.closest(".lay-ui [data-d]");
  if(sd){stepG(+sd.dataset.d)}
 });
 var sx=0,sy=0,tg=null;
 p5.addEventListener("touchstart",function(e){if(LAY!==3)return;var t=e.touches[0];sx=t.clientX;sy=t.clientY;tg=e.target},{passive:true});
 p5.addEventListener("touchend",function(e){
  if(LAY!==3||!tg)return;
  var t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy,el=tg;tg=null;
  if(Math.abs(dx)<70||Math.abs(dy)>45)return;
  if(el.closest&&el.closest("input,select,textarea,#lay_pick"))return;
  var n=el;
  while(n&&n!==p5&&n.nodeType===1){if(n.scrollWidth>n.clientWidth+4&&/auto|scroll/.test(getComputedStyle(n).overflowX))return;n=n.parentNode}
  stepG(dx<0?1:-1)},{passive:true});
}
function init(){
 if(typeof renderAuf!=="function"||!$("p5"))return;
 css();wire();
 var ra=window.renderAuf;
 window.renderAuf=function(){var r=ra.apply(this,arguments);try{build()}catch(e){}return r};
 var og=window.go;
 if(typeof og==="function")window.go=function(id){if(id==="shop"&&LAY>0){AG="shop";save()}return og.apply(this,arguments)};
 try{renderAuf()}catch(e){}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
