(function(){
var KEY="cs_fold",F={cards:{},secs:{},steps:{}};
try{var x=JSON.parse(localStorage.getItem(KEY)||"{}");if(x&&typeof x==="object"){F.cards=x.cards||{};F.secs=x.secs||{};F.steps=x.steps||{}}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(F))}catch(e){}}
function fm(x){return (Math.round((+x||0)*10)/10).toString().replace(".",",")}
var SUBF={est:"Estrich / Platten",fl:"Fliesen"},SUBW={put:"verputzte Wand / Bauplatte",fl:"geflieste Wand"};
function css(){
 var st=document.createElement("style");
 st.textContent=".fw .card h2{cursor:pointer;-webkit-user-select:none;user-select:none}"
 +".fw .card h2::after{content:\"▾\";float:right;color:var(--m);font-size:15px}"
 +".fw .card.fold h2{margin-bottom:0}.fw .card.fold h2::after{content:\"▸\"}"
 +".fw .card.fold>*:not(h2){display:none!important}"
 +"#psteps .sh{cursor:pointer}#psteps .chev{margin-left:auto;align-self:center;color:var(--m);padding:0 6px;font-size:15px}"
 +"#psteps .stp.sc .sb{display:none}#psteps .stp.sf{display:none}"
 +"#psteps .secH{cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:8px;-webkit-user-select:none;user-select:none}"
 +"#psteps .fbar{display:flex;gap:8px;margin:6px 0}#psteps .fbar button{flex:1;padding:8px 10px;border-radius:10px;border:1px solid #3546b844;background:transparent;color:inherit;font-size:13px;font-weight:600}";
 document.head.appendChild(st)}
function stepList(){return Array.prototype.slice.call(document.querySelectorAll("#psteps .stp"))}
function sid(el){return el.id.replace(/^stp_/,"")}
function skey(el){return (PR.cur||"")+":"+sid(el)}
function isCol(el){var o=F.steps[skey(el)];return o?o==="c":el.classList.contains("dn")}
function secOf(el){var m=/^stp_w(\d*)_/.exec(el.id);return m?"w"+m[1]:"b"}
function headTxt(P,s){
 if(s==="b")return "BODEN · "+fm(P.area)+" m² · "+P.sys+" · "+(SUBF[P.sub]||"");
 var w,nm;
 if(s==="w"){w=P.wk||{};nm=String(P.wkn||"").trim()||((P.wx||[]).some(function(q){return +q.area>0})?"Wand 1":"")}
 else{var i=+s.slice(1)-2;w=(P.wx||[])[i]||{};nm=String(w.name||"").trim()||("Wand "+(i+2))}
 return "WAND · "+(nm?nm+" · ":"")+fm(w.area)+" m² · Unico · "+(SUBW[w.sub]||SUBW.put)+(w.nass?" · Nasszelle mit Abdichtung":"")}
function apply(){
 try{
  var P=P_();if(!P)return;
  var ps=document.getElementById("psteps");if(!ps)return;
  ps.querySelectorAll(".secH,.fbar").forEach(function(e){e.remove()});
  var L=stepList(),first={},tot={},dn={},cnt={},order=[];
  L.forEach(function(el){
   var s=secOf(el);
   if(!first[s]){first[s]=el;tot[s]=0;dn[s]=0;cnt[s]=0;order.push(s)}
   tot[s]++;cnt[s]++;if(el.classList.contains("dn"))dn[s]++;
   var sn=el.querySelector(".sn");if(sn&&sn.firstChild&&sn.firstChild.nodeType===3)sn.firstChild.nodeValue="Schritt "+cnt[s];
   el.classList.toggle("sf",!!F.secs[s]);
   el.classList.toggle("sc",isCol(el));
   var sh=el.querySelector(".sh");if(sh&&!sh.querySelector(".chev")){var c=document.createElement("span");c.className="chev";c.textContent="▾";sh.appendChild(c)}
   var cv=el.querySelector(".chev");if(cv)cv.textContent=isCol(el)?"▸":"▾"});
  order.forEach(function(s){
   var d=document.createElement("div");d.className="secH";d.dataset.sec=s;
   d.style.cssText="margin:18px 0 8px;padding:10px 12px;border-radius:10px;background:#3546b822;color:#161c40;font-weight:700;font-size:14px";
   var a=document.createElement("span");a.textContent=headTxt(P,s);
   var b=document.createElement("span");b.style.cssText="white-space:nowrap;font-weight:600";
   b.textContent=dn[s]+"/"+tot[s]+" "+(F.secs[s]?"▸":"▾");
   d.appendChild(a);d.appendChild(b);
   first[s].parentNode.insertBefore(d,first[s])});
  var f0=ps.querySelector(".secH");
  if(f0){var bar=document.createElement("div");bar.className="fbar";
   bar.innerHTML='<button type="button" data-fa="c">Alle Schritte einklappen</button><button type="button" data-fa="o">Alle aufklappen</button>';
   f0.parentNode.insertBefore(bar,f0)}
  var pn=document.getElementById("pname"),pc=pn&&pn.closest(".card");
  if(pc){var cont=pc.parentNode;cont.classList.add("fw");
   Array.prototype.forEach.call(cont.children,function(c){
    if(!c.classList||!c.classList.contains("card"))return;
    var h=c.querySelector(":scope > h2");if(!h)return;
    var k=(h.firstChild&&h.firstChild.textContent||h.textContent).trim();
    var fo=F.cards[k]!==undefined?F.cards[k]:k==="Fotos";
    c.classList.toggle("fold",!!fo)})}
 }catch(e){}
}
function wire(){
 var pn=document.getElementById("pname"),pc=pn&&pn.closest(".card");if(!pc)return;
 var cont=pc.parentNode;
 cont.addEventListener("click",function(e){
  var h=e.target.closest("h2");
  if(h&&h.parentNode.classList.contains("card")&&h.parentNode.parentNode===cont){
   var c=h.parentNode,k=(h.firstChild&&h.firstChild.textContent||h.textContent).trim();
   var fo=!c.classList.contains("fold");F.cards[k]=fo;c.classList.toggle("fold",fo);save();return}
  var ps=e.target.closest("#psteps");if(!ps)return;
  var fa=e.target.closest("[data-fa]");
  if(fa){stepList().forEach(function(el){F.steps[skey(el)]=fa.dataset.fa});F.secs={};save();apply();return}
  var sh=e.target.closest(".secH");
  if(sh){var s=sh.dataset.sec;F.secs[s]=!F.secs[s];save();apply();return}
  var hd=e.target.closest(".sh");
  if(hd&&!e.target.closest(".ck")){
   var el=hd.closest(".stp");if(!el)return;
   var col=!isCol(el);F.steps[skey(el)]=col?"c":"o";save();
   el.classList.toggle("sc",col);var cv=el.querySelector(".chev");if(cv)cv.textContent=col?"▸":"▾"}
 })}
function init(){
 if(typeof renderAuf!=="function")return;
 css();wire();
 var ra=window.renderAuf;
 window.renderAuf=function(){var r=ra.apply(this,arguments);apply();return r};
 try{renderAuf()}catch(e){}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
