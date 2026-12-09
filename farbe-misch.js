(function(){
function update(){
 var p=document.getElementById('pcolc'), card=p&&p.closest('.card'), tab=document.getElementById('p2');
 if(!card||!tab||!tab.contains(card))return;
 var d=document.getElementById('matm2');
 if(!d){d=document.createElement('section');d.id='matm2';d.className='card';card.after(d)}
 var P=typeof P_==='function'?P_():null;
 d.replaceChildren();d.hidden=true;
 if(!P||typeof mkSteps!=='function')return;
 var A=Number(P.area), F=A*(1+(Number(P.res)||0)/100), nf=new Intl.NumberFormat('de-DE',{maximumFractionDigits:2});
 var title=document.createElement('h2');title.textContent='Einfärbbares Material im Projekt';d.append(title);
 mkSteps(P).forEach(function(s){(s.buy||[]).forEach(function(b){
  var n=String(b.n||'').trim();
  if(/primer|grundierung|haftgrund|fondo/i.test(n)||! /^(?:loft|(?:marmorino\s+)?unico)(?:\s|$|\()/i.test(n))return;
  var row=document.createElement('p');row.textContent=n+' · '+(F>0?nf.format(F)+' m² inkl. Reserve':'Fläche nicht eingetragen')+(b.txt?' · '+b.txt:b.v!=null?' · '+nf.format(b.v)+' '+(b.u||''):'');d.append(row);d.hidden=false;
 })});
}
function init(){
 var p5=document.getElementById('p5'), p2=document.getElementById('p2'), pc=document.getElementById('pcolc'), fc=pc&&pc.closest('.card');
 if(!p5||!p2||!fc)return;
 var m=Array.from(p5.children).find(function(e){return e.classList.contains('sec')&&e.textContent.trim()==='Mischverhältnisse'});
 if(m&&!p2.getAttribute('data-fm')){
  var h=fc.querySelector(':scope > h2');if(h)h.textContent='Farbe im Projekt';
  fc.classList.remove('fold');var b=document.getElementById('pcolgo');if(b)b.style.display='none';
  p2.prepend(fc);while(m){var next=m.nextElementSibling;if(!m.classList.contains('lay-ui'))p2.append(m);m=next}p2.setAttribute('data-fm','1');
 }
 function refresh(){var P=typeof P_==='function'?P_():null;if(P&&typeof renderColor==='function')renderColor(P);update()}
 var show=window.show;if(typeof show==='function')window.show=function(id){var r=show.apply(this,arguments);if(id==='p2')refresh();return r};
 p2.addEventListener('click',function(){setTimeout(refresh,80)});refresh();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
