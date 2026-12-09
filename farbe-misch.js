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

(function(){
function recipes(P){if(Array.isArray(P.recipes)&&P.recipes.length)return P.recipes;return P.color?[{name:P.color.t||"Rezept",color:P.color}]:[]}
function fnum(x){return new Intl.NumberFormat("de-DE",{maximumFractionDigits:1}).format(+x||0)}
function mk(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
window.renderColor=function(P){
 var box=document.getElementById("pcolc");if(!box)return;
 var list=recipes(P);box.replaceChildren();
 if(!list.length){var em=mk("div","empty","Noch keine Farbe im Projekt gespeichert.");em.style.padding="6px 0";box.append(em);return}
 list.forEach(function(r,i){
  var c=r.color||{},wrap=mk("div");if(i)wrap.style.cssText="border-top:1px solid var(--bd);margin-top:12px;padding-top:12px";
  var head=mk("div","pcol"),sw=mk("div","sw3"),info=mk("div");sw.style.background=c.h||"#eef0fb";info.style.minWidth="0";
  info.append(mk("b",null,r.name||c.t||"Rezept"),mk("div","src","Kat "+c.kat+" · "+c.prod+" · Mengen je Eimer"));
  head.append(sw,info);wrap.append(head);
  (c.p||[]).forEach(function(q){var part=mk("div","part"),ph=mk("div","ph");ph.append(mk("span","chip",q.n),mk("span","pv",fnum(q.ml)+" ml"));part.append(ph);wrap.append(part)});
  var act=mk("div","row"),ren=mk("button","btn g sm","Umbenennen"),del=mk("button","btn dg sm","Löschen");ren.type=del.type="button";act.style.marginTop="8px";
  ren.onclick=function(){var n=prompt("Name des Rezepts",r.name||"");if(!n||!n.trim())return;var l=recipes(P).slice();l[i]={name:n.trim().slice(0,80),color:l[i].color};P.recipes=l;psave();renderColor(P)};
  del.onclick=function(){if(!confirm("Rezept „"+(r.name||"Rezept")+"“ aus dem Projekt löschen?"))return;var l=recipes(P).slice();l.splice(i,1);P.recipes=l;P.color=l.length?l[l.length-1].color:null;psave();renderColor(P)};
  act.append(ren,del);wrap.append(act);box.append(wrap)});
};
function wrapSave(id){
 var b=document.getElementById(id);if(!b||b.__rw||typeof b.onclick!=="function")return;
 var old=b.onclick;b.__rw=1;
 b.onclick=function(ev){
  var P=P_();if(!P)return;var before=P.color,list=recipes(P).slice();
  old.call(this,ev);
  var c=P.color;if(!c||c===before)return;
  var n=prompt("Name des Rezepts (z. B. Herkules – Wände)",c.t||"");
  if(!n||!n.trim()){P.color=before;psave();renderColor(P);return}
  list.push({name:n.trim().slice(0,80),color:JSON.parse(JSON.stringify(c))});
  P.recipes=list;psave();renderColor(P);
 };
}
function setup(){wrapSave("spj");wrapSave("sfj");var P=P_();if(P)renderColor(P)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",setup);else setup();
})();
