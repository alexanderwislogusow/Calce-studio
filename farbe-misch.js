(function(){
function $(i){return document.getElementById(i)}
function fm(x){return (Math.round(x*10)/10).toString().replace(".",",")}
function addM2(P){
 try{
  var pc=$("pcolc"),c=pc&&pc.closest(".card");
  if(!c)return;
  var d=$("matm2");
  if(!d){d=document.createElement("div");d.className="card";d.id="matm2";c.parentNode.insertBefore(d,c.nextSibling)}
  if(!P||typeof mkSteps!=="function"){d.style.display="none";return}
  var A=+P.area||0,R=1+(+P.res||0)/100,F=A*R,S=mkSteps(P),rows="";
  S.forEach(function(s){
   (s.buy||[]).forEach(function(b){
    var menge=b.txt?b.txt:(b.v!=null?fm(b.v)+" "+(b.u||""):"");
    rows+="<tr><td>"+(b.n||"")+"</td><td>"+menge+"</td><td>"+(s.t||"")+"</td><td><b>"+(F>0?fm(F)+" m²":"–")+"</b></td></tr>";
   });
  });
  if(!rows){d.style.display="none";return}
  d.style.display="";
  d.innerHTML="<h2>Material im Projekt</h2><div class='hint'>Aus der Einkaufsliste des Projekts. Fläche = "+fm(A)+" m² + Reserve ("+fm(F)+" m²).</div><div class='scrollx'><table><thead><tr><th>Material</th><th>Menge</th><th>Schritt</th><th>Fläche</th></tr></thead><tbody>"+rows+"</tbody></table></div>";
 }catch(e){}
}
function moveOnce(){
 try{
  var p5=$("p5"),p2=$("p2");if(!p5||!p2||p2.getAttribute("data-fm"))return;
  var pc=$("pcolc"),fc=pc&&pc.closest(".card");
  var misch=null;
  Array.prototype.forEach.call(p5.children,function(c){if(c.classList&&c.classList.contains("sec")&&c.textContent.trim()==="Mischverhältnisse")misch=c});
  if(!fc||!misch)return;
  var h=fc.querySelector(":scope > h2");if(h)h.textContent="Farbe im Projekt";
  fc.classList.remove("fold");
  var btn=$("pcolgo");if(btn)btn.style.display="none";
  p2.insertBefore(fc,p2.firstChild);
  var rest=[],n=misch;
  while(n){var nx=n.nextElementSibling;rest.push(n);n=nx}
  rest.forEach(function(e){if(!e.classList.contains("lay-ui"))p2.appendChild(e)});
  p2.setAttribute("data-fm","1");
 }catch(e){}
}
function refresh(){try{var P=P_();addM2(P);if(P&&typeof renderColor==="function")renderColor(P)}catch(e){}}
function init(){
 moveOnce();
 var os=window.show;
 if(typeof os==="function")window.show=function(id){var r=os.apply(this,arguments);if(id==="p2"){moveOnce();refresh()}return r};
 var p2=$("p2");
 if(p2)p2.addEventListener("click",function(){setTimeout(refresh,80)});
 refresh();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
