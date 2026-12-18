(function(){
var V="2026-12-17.2",VV="2026-12-04.7";
var NEWS={"2026-12-17.2":["Pigment-Bibliothek zeigt jetzt ehrlich, welche Pigmente eine eigene Anpassung haben und welche schon mit den neuen Tageslicht-Standardwerten rechnen.","Einzelne Pigmente lassen sich gezielt auf Standard zurücksetzen; „Alle zurücksetzen“ fragt vorher nach, weil dabei eigene Anpassungen gelöscht werden."],"2026-12-17.1":["Mischrechner neu kalibriert: Pigmentfarben und Färbekraft aus Tageslicht-Fotos der Farbkarte (Toner- und Intensitätsfelder Base/A/B/C/F mit Weißabgleich).","Die Vorhersagen sind jetzt deutlich näher an der Farbkarte – dunkle und stark gesättigte Töne zeigt der Rechner ehrlicher als schwer erreichbar an.","Eigene Pigment-Anpassungen bleiben erhalten; alle anderen Pigmente rechnen automatisch mit den neuen Standardwerten."],"2026-12-16.5":["Mischrechner rechnet jetzt mit allen 17 Mischfarben statt nur 6 Base-Konzentraten.","Zielfarbton und Vorhersage stehen nebeneinander, mit Abweichung (ΔE) ehrlich angezeigt.","Pigmentfarben und Färbekraft sind unter „Farbe“ anpassbar – nach dem Probeauftrag kalibrieren."],"2026-12-16.4":["Aufgeräumt: Kein doppelter Kopfbereich und kein Zahnrad mehr – die Leiste unten ist die einzige Navigation.","Projekt-Zentrale jetzt wirklich in Reihenfolge 1–6, Schritt 3 zeigt die Projektfarbe.","Heute ohne Doppelungen, „Mehr“ als Liste mit Unterseiten, Rezepte oben unter „Farbe“.","Alte versteckte Bildschirme und doppelte Funktionen entfernt – alles Echte bleibt erreichbar."],"2026-12-16.3":["Neues Bedienkonzept: Startseite „Heute“ mit nächstem Schritt, Projekte, Farbe, Lager und Mehr in der Leiste unten.","Jedes Projekt hat jetzt eine Zentrale mit Ablauf 1–6: Flächen, Material & Einkauf, Farbe, Arbeitsschritte, Fotos, Abschluss & PDF.","Ruhige mineralische Farbwelt, Dark Mode und Akzentfarbe unter „Mehr“.","Geteilte Projekte gleichen jetzt auch Räume, Wände und Status mit dem Team ab."],"2026-12-16.1":["Team-Sync jetzt mit E-Mail-Anmeldung und Passwort vergessen – sicherer als vorher.","Automatische Sicherung auf dem Gerät plus Erinnerung, wann das letzte Backup war.","Update-Hinweis kommt nur noch einmal und verdeckt keine Knöpfe mehr.","Größere Schrift und Tippflächen für die Baustelle, Projektname ist jetzt Pflicht.","Technik aufgeräumt: Alle Zusatz-Skripte werden sauber geladen statt versteckt eingefügt."]};
var MB=[["Unico .pdf","Unico","e"],["Primer Unico -1.pdf","Primer Unico","e"],["P5 .2026_compressed-1.pdf","P5 Versiegelung","e"],["Fondo Unico .pdf","Fondo Unico","e"],["Pozzolanico .pdf","Pozzolanico","e"],["Super Level 50  .pdf","Super Level 50","e"],["Loft .pdf","Loft","e"],["Silikat Fixativ .pdf","Silikat Fixativ","a"],["Quarzgrund  .pdf","Quarzgrund","a"],["Universal T1 .pdf","Universal T1","a"],["Oxidation .pdf","Oxidation","a"],["Polvere Media  2026_compressed.pdf","Polvere Media 2026","a"],["Marmoree .pdf","Marmoree","a"],["Stuccolustro .pdf","Stuccolustro","a"],["Pastellone .pdf","Pastellone","a"],["Carrara  .pdf","Carrara","a"],["Limewash .pdf","Limewash","a"],["New Super .pdf","New Super Sil","a"],["Aurea.2.0 .pdf","Aurea 2.0","a"]];
var VALS={v_fk:1,v_fa:10,v_w1:2.8,v_w2:3,v_sk:1.7,v_sa:20,v_sw1:3.8,v_sw2:4.2,v_prg:100,v_lg:0.8,v_lf:0.4,v_lp:0.25,v_um:0.9,v_uf:0.33,v_ue:0.2,v_5wet:20,v_5a:10,v_5b:1,v_5g:2.5,v_5h:0.25};
var REN=[["Pastellone 2.0 (Pulver-Kit)","Pastellone (gebrauchsfertig)"],["Universal Fondo T1","Universal Grund T1 (708)"],["Fissativo (138)","Silikat Fixativ (702)"],["Aurea Metall 2.0 (Spritzen/Rollen)","Aurea Metall 2.0 (Spachteln/Spritzen)"]];
var KEY="calce_seen_version",VK="calce_vals_applied";
function esc(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function f(x,d){return x.toFixed(d).replace(".",",")}
function list(g){var o="<ul>";MB.forEach(function(m){if(m[2]===g)o+='<li><a href="Merkbl%C3%A4tter/'+encodeURIComponent(m[0])+'" target="_blank" rel="noopener">'+esc(m[1])+' (PDF)</a></li>'});return o+"</ul>"}
function lib(){var d=document.querySelector("details.card");if(!d)return;var s=d.querySelector("summary");if(!s||s.textContent.indexOf("Merkbl")<0)return;
 d.innerHTML="<summary>Technische Merkblätter</summary><h2>Im Einsatz</h2>"+list("e")+"<h2>Archiv · für später</h2>"+list("a")}
function ren(){try{var s=document.getElementById("mv_sel");if(!s)return;for(var i=0;i<s.options.length;i++){var o=s.options[i],t=o.text.trim();for(var j=0;j<REN.length;j++){if(t===REN[j][0]&&o.text!==REN[j][1])o.text=REN[j][1]}}}catch(e){}}
function gv(id,d){var e=document.getElementById(id);var x=e?parseFloat(String(e.value).replace(",",".")):NaN;return isFinite(x)&&x>0?x:d}
function mvfix(){try{
 var s=document.getElementById("mv_sel"),o=document.getElementById("mv_out"),n=document.getElementById("mv_n"),l=document.getElementById("mv_l"),nt=document.getElementById("mv_note");
 if(!s||!o||!n)return;
 var box=document.getElementById("p5w");var t=s.options[s.selectedIndex]?s.options[s.selectedIndex].text:"";
 var A=parseFloat(String(n.value).replace(",","."));
 var wtxt=null,lines=null,note=null,label=null;
 if(isFinite(A)&&A>0){
  if(t.indexOf("P5")>=0){var a=gv("v_5a",10),b=gv("v_5b",1),w=gv("v_5wet",20),B=A*b/a,W=(A+B)*w/100;
   wtxt="Wasser ("+String(w).replace(".",",")+" % der Mischung A + B): ca. "+Math.round(W*1000)+" g (≈ "+f(W,2)+" l). Erst nach dem Mischen von A und B zugeben."}
  else if(t.indexOf("New Super")>=0){wtxt="Wasser höchstens (10 % beim Schlussanstrich): "+f(A*0.1,1)+" l. Der Grundanstrich mit Universal Grund T1 verträgt bis zu 20 %."}
  else if(t.indexOf("Pastellone")>=0){label="Material (kg)";
   lines=["Reichweite je Schicht: Fondo ca. "+f(A/1.4,1)+" m² (1,4 kg/m²), Finish ca. "+f(A/0.4,1)+" m² (0,4 kg/m²).","Gebinde: Fondo 15 kg, Finish 6 kg. "+f(A,1)+" kg entsprechen "+f(A/15,2)+" Fondo-Eimern bzw. "+f(A/6,2)+" Finish-Eimern."];
   note="Gebrauchsfertige Paste, nicht verdünnen. Vor der Verarbeitung mindestens 5 Minuten mit einem elektrischen Doppelquirl bei hoher Drehzahl rühren. Quelle: Merkblatt Pastellone."}
  else if(t.indexOf("Silikat Fixativ")>=0){label="Fixativ (L)";
   lines=[f(A,1)+" l reichen für ca. "+f(A/0.1,0)+" m² je Anstrich (ca. 100 ml/m²).","Gebinde 5 l: "+f(A/5,2)+" Gebinde."];
   note="Gebrauchsfertig eingestellt, nicht mit Wasser mischen. Frühestens nach 2 Stunden überarbeitbar (20 °C / 65 % r. F.). Quelle: Merkblatt Silikat Fixativ."}
  else if(t.indexOf("Aurea")>=0){
   lines=[f(A,1)+" kg reichen für ca. "+f(A/0.25,1)+" m² je Schicht (ca. 0,25 kg/m²).","Gebinde ca. 1 kg: "+f(A,1)+" Set(s)."];
   note="Die Komponenten sind im Gebinde im richtigen Verhältnis abgepackt und gehen restlos in die Mischung. Erst A und B ca. 30 Sekunden mischen, dann das Metall zugeben und 1 Minute bei geringer Drehzahl mischen. Verarbeitungszeit ca. 6–8 Stunden bei 20 °C. Ein Wasserzusatz steht im Merkblatt nicht."}
 }
 if(wtxt){if(!box){box=document.createElement("div");box.id="p5w";box.className="note ok";o.parentNode.insertBefore(box,o.nextSibling)}
  box.style.display="";if(box.textContent!==wtxt)box.textContent=wtxt}
 else if(box)box.style.display="none";
 if(lines){var txt=lines.join("");if(o.textContent!==txt)o.innerHTML=lines.map(function(x){return '<div style="margin:6px 0">'+esc(x)+'</div>'}).join("");
  if(label&&l&&l.textContent!==label)l.textContent=label;
  if(nt&&note&&nt.textContent!==note)nt.textContent=note}
}catch(e){}}
function vals(){try{
 var done=null;try{done=localStorage.getItem(VK)}catch(e){}
 if(done===VV||done===V)return;
 var n=0;Object.keys(VALS).forEach(function(id){var e=document.getElementById(id);if(!e)return;e.value=VALS[id];["input","change"].forEach(function(t){e.dispatchEvent(new Event(t,{bubbles:true}))});n++});
 if(n>=10){try{localStorage.setItem(VK,VV)}catch(e){}}
}catch(e){}}
function show(){
 var l=NEWS[V]||[];if(!l.length)return;
 var d=document.createElement("div");
 d.style.cssText="position:fixed;inset:0;z-index:99999;background:rgba(22,28,64,.55);display:flex;align-items:center;justify-content:center;padding:18px";
 var b=document.createElement("div");
 b.style.cssText="background:#fff;color:#161c40;border-radius:16px;padding:18px;max-width:420px;width:100%;box-shadow:0 10px 40px rgba(0,0,0,.3);font-family:inherit";
 var h=document.createElement("h2");h.textContent="Was ist neu? · Version "+V;h.style.cssText="margin:0 0 10px;font-size:18px";
 var u=document.createElement("ul");u.style.cssText="margin:0 0 14px;padding-left:20px;line-height:1.5;font-size:15px";
 l.forEach(function(t){var i=document.createElement("li");i.textContent=t;u.appendChild(i)});
 var k=document.createElement("button");k.textContent="Verstanden";
 k.style.cssText="width:100%;padding:12px;border:0;border-radius:12px;background:#3546b8;color:#fff;font-size:16px;font-weight:600";
 k.onclick=function(){try{localStorage.setItem(KEY,V)}catch(e){}d.remove()};
 b.appendChild(h);b.appendChild(u);b.appendChild(k);d.appendChild(b);document.body.appendChild(d)}
function init(){
 lib();
 ren();setTimeout(ren,800);
 try{var ms=document.getElementById("mv_sel");if(ms&&window.MutationObserver)new MutationObserver(ren).observe(ms,{childList:true})}catch(e){}
 setInterval(mvfix,400);
 setTimeout(vals,500);
 var seen=null;try{seen=localStorage.getItem(KEY)}catch(e){}
 var v=document.getElementById("ver");
 if(v&&!document.getElementById("newsb")){var a=document.createElement("button");a.id="newsb";a.textContent=" · Was ist neu?";a.style.cssText="border:0;background:none;color:#3546b8;font:inherit;text-decoration:underline;padding:0";a.onclick=show;v.parentNode.appendChild(a)}
 if(seen!==V)show()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();

(function(){
if(typeof mkSteps!=="function"||typeof renderAuf!=="function")return;
var orig=mkSteps,ra=renderAuf;
function post(S,P){
 var A=+P.area||0,R=1+(+P.res||0)/100,i=S.findIndex(function(q){return q.id==="fondo"});
 if(i<0)return;var first=S[i],loft=P.sys==="Loft";
 first.how=first.how.filter(function(t){return t.indexOf("Optional Marble Chips")<0});
 first.wait=loft?{min:720,max:720,txt:"Ca. 12 Stunden bis zum Silikat Fixativ (aktuelles Loft-Merkblatt)"}:{min:480,max:720,txt:"Ca. 8–12 Stunden laut aktuellem Merkblatt Fondo Pozzolanico; vollständige Trocknung prüfen"};
 if(P.sys==="Unico"&&P.abd){
  var kg=A*R,amount=kg>0?f2(kg)+" kg":"–";
  var gew={k:"gew",n:"Armierungsgewebe",v:A*R,u:"m²",once:true,sub:"1 Lage. Lagen im Datenblatt prüfen"};
  var layer=function(n){var buy=[{k:"fp",n:"Fondo Pozzolanico (129)"}];
   if(kg>0){buy[0].v=kg;buy[0].u="kg";buy.push({k:"wa",n:"Anmachwasser Fondo",v:kg*.25,vmax:kg*.28,u:"L"})}else buy[0].txt="Fläche eintragen";
   if(n===1)buy.push(gew);
   var mats=[{n:"Fondo Pozzolanico (Art.-Nr. 129)",q:amount},{n:"Anmachwasser",q:kg>0?f2(kg*.25)+"–"+f2(kg*.28)+" L":"–",sub:"2,5–2,8 L je 10 kg Pulver"}];
   if(n===1)mats.push({n:"Armierungsgewebe (704)",q:f2(A*R)+" m²"});
   return {id:"fondo-abd"+n,t:"Abdichtung · Fondo Pozzolanico "+n+" von 2",mats:mats,buy:buy,
    how:n===1?["Nach vollständig getrocknetem Primer und ggf. Ausgleichsschicht Fondo aufziehen. Gewebe in die frische Schicht einbetten, Bahnen 10 cm überlappen.","Ecken, Durchdringungen und Anschlüsse nach dem für das Objekt freigegebenen Abdichtungsaufbau ausführen. Keine Marble Chips."]:["Zweite Schicht glatt und geschlossen auftragen. Ziel: ca. 2 mm Gesamtdicke. Erst nach vollständiger Trocknung mit Fondo Floor weiterarbeiten."],
    wait:n===1?{min:120,max:240,txt:"Ca. 2–4 Stunden bis zum zweiten Auftrag"}:{min:480,max:720,txt:"Ca. 8–12 Stunden laut Verarbeitungsanleitung; vollständige Trocknung prüfen"}}};
  S.splice(i,1,layer(1),layer(2));
  var fl=S.findIndex(function(q){return q.id==="ffl"});
  if(fl>=0){var st=S.splice(fl,1)[0];st.opt=false;st.how=["Nach vollständig getrocknetem Fondo Pozzolanico als Haftbrücke auftragen. Aktuelles Merkblatt Fondo Floor beachten."];S.splice(S.findIndex(function(q){return q.id==="fondo-abd2"})+1,0,st)}
 }else{
  if(loft||P.chips){
   var fp=(first.buy||[]).find(function(b){return b.k==="fp"}),c=fp&&fp.v?fp.v*.3:0;
   first.how.push(loft?"Laut Loft-Merkblatt: je 10 kg Fondo Pozzolanico 2,8–3 L Wasser und 3 kg Marble Chips White (320F) mischen und ca. 1 mm dick auftragen. Die Chips decken die Gewebestruktur ab.":"Nur außerhalb der Nasszelle: 3 kg Marble Chips White (320F) je 10 kg Fondo Pozzolanico zugeben und 3 Minuten mischen. Eignung für den gewählten Aufbau prüfen.");
   first.mats.push({n:"Marble Chips White (320F)",q:c?f2(c)+" kg":"–",sub:c?Math.ceil(c/3-1e-9)+" Beutel à 3 kg":"Fläche und Verbrauch eintragen"});
   first.buy.push(c?{k:"chips",n:"Marble Chips White (320F)",v:c,u:"kg"}:{k:"chips",n:"Marble Chips White (320F)",txt:"Fläche und Verbrauch eintragen"});
  }
  if(loft){
   var fx=A>0?A*R*0.1:0;
   S.splice(i+1,0,{id:"fixativ",t:"Silikat Fixativ (702)",mats:[{n:"Silikat Fixativ (Art.-Nr. 702)",q:fx?f2(fx)+" L":"–",sub:"ca. 100 ml/m² · gebrauchsfertig"}],buy:[fx?{k:"fix",n:"Silikat Fixativ (702)",v:fx,u:"L"}:{k:"fix",n:"Silikat Fixativ (702)",txt:"Fläche eintragen"}],how:["Nach vollständiger Trocknung des Fondo Pozzolanico (ca. 12 Stunden) eine Schicht Silikat Fixativ auftragen.","Gebrauchsfertig, nicht mit Wasser mischen."],wait:{min:120,max:120,txt:"Frühestens nach 2 Stunden überarbeitbar (20 °C / 65 % r. F.)"}});
  }
 }
}
window.mkSteps=function(P){var S=orig(P);try{post(S,P)}catch(e){}return S};
function lab(id,txt){var l=document.createElement("label");l.className="mt";l.id=id+"w";l.style.cssText="display:flex;gap:8px;align-items:center;font-size:14px;color:var(--t);font-weight:500";l.innerHTML='<input type="checkbox" id="'+id+'"> '+txt;return l}
function sync(){try{var P=P_(),w1=document.getElementById("pchw"),w2=document.getElementById("padw");if(!w1||!w2)return;
 w2.style.display=P.sys==="Unico"?"flex":"none";document.getElementById("pad").checked=!!P.abd;
 w1.style.display=(P.sys==="Unico"&&!P.abd)?"flex":"none";document.getElementById("pch").checked=!!P.chips}catch(e){}}
window.renderAuf=function(){ra.apply(this,arguments);sync()};
function init(){
 var sl=document.getElementById("psl");if(!sl||document.getElementById("pch"))return;
 var anchor=sl.parentNode,a=lab("pch","Marble Chips zu Fondo Pozzolanico (außerhalb der Nasszelle)"),b=lab("pad","Abdichtung nötig (Unico, 2 Schichten Fondo Pozzolanico)");
 anchor.parentNode.insertBefore(a,anchor.nextSibling);anchor.parentNode.insertBefore(b,a.nextSibling);
 document.getElementById("pch").onchange=function(e){P_().chips=e.target.checked;psave();renderAuf()};
 document.getElementById("pad").onchange=function(e){var p=P_();p.abd=e.target.checked;if(e.target.checked)p.chips=false;psave();renderAuf()};
 renderAuf()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();

