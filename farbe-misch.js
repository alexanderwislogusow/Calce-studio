(function(){
function $(i){return document.getElementById(i)}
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
function refresh(){try{var P=P_();if(P&&typeof renderColor==="function")renderColor(P)}catch(e){}}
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
