(function(){
function $(i){return document.getElementById(i)}
function E(s){return typeof esc==="function"?esc(s):String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function F(x){return (Math.round((+x||0)*10)/10).toString().replace(".",",")}
function cur(){try{return P_()}catch(e){return null}}
var ON=false;
function css(){
 var c=document.createElement("style");
 c.textContent="#p5.fondo-on>:not(#fondo_view){display:none!important}"
 +"#p5 #lay_dash button[data-g=\"fondo\"]{background:linear-gradient(135deg,#7a5230,#c08a4d)!important}"
 +"#p5 #lay_dash button[data-g=\"steps\"]{background:linear-gradient(135deg,#176447,#2f9e72)!important}"
 +"#p5 #lay_dash button[data-g=\"shop\"]{background:linear-gradient(135deg,#b45309,#e08a2c)!important}"
 +"#fondo_view .fs{border:1px solid var(--bd);border-radius:16px;background:#fff;margin-bottom:8px;overflow:hidden}"
 +"#fondo_view .fs summary{display:flex;align-items:center;gap:10px;padding:12px;font-weight:700;font-size:14px;cursor:pointer;list-style:none}"
 +"#fondo_view .fs summary::-webkit-details-marker{display:none}"
 +"#fondo_view .fs.dn summary{color:var(--m);text-decoration:line-through}"
 +"#fondo_view .fs .bd{padding:0 14px 12px;font-size:13px;color:var(--t)}"
 +"#fondo_view .fs ul{margin:6px 0;padding-left:18px}"
 +"#fondo_view .fs .wt{font-size:12px;font-weight:700;color:var(--warn);margin:6px 0}"
 +"#fondo_view .fs .mt2{font-size:12.5px;color:var(--m);margin-top:6px}"
 +"#fondo_view .cb{flex:none;width:24px;height:24px;border-radius:8px;border:2px solid #b6bff5;background:#fff;font-size:14px;color:#fff;font-family:inherit;padding:0;line-height:1}"
 +"#fondo_view .fs.dn .cb{background:var(--ok);border-color:var(--ok)}"
 +"#fondo_view .fi{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}"
 +"#fondo_view .shl div{display:flex;justify-content:space-between;gap:10px;padding:7px 0;border-bottom:1px solid var(--bd);font-size:13px}";
 document.head.appendChild(c)}
function build(P){
 var Q=Object.assign({},P,{sys:"Unico"}),S=mkSteps(Q),i=S.findIndex(function(s){return s.id==="fondo"});
 return i>=0?S.slice(0,i+1):S}
function shopOf(S){
 var m={},o=[];
 S.forEach(function(s){(s.buy||[]).forEach(function(b){
  var k=(b.k||"")+"|"+(b.n||"");
  if(!m[k]){m[k]={n:b.n,u:b.u,v:0,txt:""};o.push(m[k])}
  if(b.v!=null&&isFinite(b.v))m[k].v+=+b.v;else if(b.txt)m[k].txt=b.txt})});
 return o}
function view(){
 var p5=$("p5"),P=cur();if(!p5||!P)return;
 var v=$("fondo_view");if(!v){v=document.createElement("div");v.id="fondo_view";p5.insertBefore(v,p5.firstChild)}
 P.fd=P.fd||{};
 var h='<div class="lay-nav" style="position:static"><button type="button" data-fb="1" style="flex:none;padding:9px 14px">‹ Übersicht</button><div style="flex:1;text-align:center;align-self:center;font-weight:700;font-size:14px;color:var(--t)">🧱 Fondo</div></div>';
 var S=[];
 try{S=build(P)}catch(e){h+='<div class="card empty">Die Schritte konnten nicht berechnet werden.</div>';v.innerHTML=h;return}
 var done=S.filter(function(s){return P.fd[s.id]}).length;
 h+='<div class="card"><h2>Untergrundvorbereitung</h2><div class="src">Alle Schritte bis einschließlich Fondo Pozzolanico. Ob danach Unico oder Klimasil aufgebracht wird, entscheidest du erst im Anschluss. Fläche, Untergrund und Reserve kommen aus dem Aufbau des Projekts.</div>'
 +'<div class="fi"><span class="tg">'+F(P.area)+' m²</span><span class="tg">Reserve '+F(P.res)+' %</span><span class="tg">'+done+' von '+S.length+' erledigt</span></div></div>';
 h+='<div class="sec">Schritte</div>';
 S.forEach(function(s,n){
  var d=!!P.fd[s.id];
  h+='<details class="fs'+(d?" dn":"")+'"><summary><button type="button" class="cb" data-fd="'+E(s.id)+'">'+(d?"✓":"")+'</button><span>'+(n+1)+'. '+E(s.t)+(s.opt?" (optional)":"")+'</span></summary><div class="bd">'
  +((s.how||[]).length?'<ul>'+s.how.map(function(t){return '<li>'+E(t)+'</li>'}).join("")+'</ul>':"")
  +(s.wait&&s.wait.txt?'<div class="wt">⏱ '+E(s.wait.txt)+'</div>':"")
  +((s.mats||[]).length?'<div class="mt2">'+s.mats.map(function(m){return E(m.n)+": "+E(m.q)+(m.sub?" ("+E(m.sub)+")":"")}).join("<br>")+'</div>':"")
  +'</div></details>'});
 var sh=shopOf(S);
 h+='<div class="sec">Einkauf bis Fondo</div><div class="card shl">'+(sh.length?sh.map(function(b){return '<div><span>'+E(b.n)+'</span><b>'+(b.v>0?F(b.v)+" "+E(b.u||""):E(b.txt||"–"))+'</b></div>'}).join(""):'Keine Materialien.')+'</div>';
 v.innerHTML=h}
function on(){ON=true;var p5=$("p5");if(!p5)return;p5.classList.add("fondo-on");view();var r=p5.getBoundingClientRect().top+window.pageYOffset;window.scrollTo({top:Math.max(0,r-8)})}
function off(){ON=false;var p5=$("p5");if(p5)p5.classList.remove("fondo-on");var v=$("fondo_view");if(v)v.remove()}
function tile(){
 var d=$("lay_dash");if(!d||d.querySelector('[data-g="fondo"]'))return;
 var f=d.querySelector('[data-g="farbe"]')||d.querySelector('[data-g="proj"]');if(!f)return;
 var b=document.createElement("button");b.type="button";b.dataset.g="fondo";b.className="lay-ui-fondo";
 b.innerHTML='<span class="em">🧱</span><div><b>Fondo</b><span>Untergrund bis Fondo</span></div>';
 f.after(b)}
function init(){
 var p5=$("p5");
 if(typeof mkSteps!=="function"||typeof renderAuf!=="function"||!p5){if((init.n=(init.n||0)+1)<40)setTimeout(init,150);return}
 css();
 document.addEventListener("click",function(e){
  var t=e.target.closest('#lay_dash [data-g="fondo"]');
  if(t){e.stopPropagation();e.preventDefault();on();return}
  var b=e.target.closest("#fondo_view [data-fb]");
  if(b){off();return}
  var c=e.target.closest("#fondo_view [data-fd]");
  if(c){e.preventDefault();e.stopPropagation();var P=cur();if(!P)return;P.fd=P.fd||{};var k=c.dataset.fd;if(P.fd[k])delete P.fd[k];else P.fd[k]=true;try{psave()}catch(x){}view()}
 },true);
 var ra=window.renderAuf;
 window.renderAuf=function(){var r=ra.apply(this,arguments);try{tile();if(ON)view()}catch(e){}return r};
 var og=window.go;
 if(typeof og==="function")window.go=function(id){if(ON)off();return og.apply(this,arguments)};
 new MutationObserver(function(){try{tile();if(ON&&!$("fondo_view"))view()}catch(e){}}).observe(p5,{childList:true});
 try{tile()}catch(e){}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
