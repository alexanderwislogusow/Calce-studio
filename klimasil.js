(function(){
function isKl(v){return /^kl_/.test(String(v||""))}
function f(x){return (Math.round(x*10)/10).toString().replace(".",",")}
function gb(a,b,s){var x=Math.max(1,Math.ceil(a/s-1e-9)),y=Math.max(1,Math.ceil(b/s-1e-9));return "Gebinde à "+s+" l: "+(x===y?x:x+"–"+y)}
function klSteps(P){
 var kind=String(P.var).slice(3),A=(+P.area||0)*(1+(+P.res||0)/100),kg1=A*0.8,tot=kg1*2;
 var gebTxt=A>0?"ca. 800 g/m² je Arbeitsgang, 2 Aufträge · ≈ "+f(tot/25)+" Gebinde à 25 kg":"Fläche eintragen";
 var S=[];
 S.push({id:"kprep",t:"Untergrund vorbereiten",mats:[],how:[
  "Untergrund fest, trocken, sauber und tragfähig. Frei von Ausblühungen, Sinterschichten und Trennmitteln.",
  "Vorhandene Beschichtungen auf Tragfähigkeit prüfen, nicht tragfähige entfernen.",
  "Wasserempfindliche Anstriche wie Leimfarbe gründlich abwaschen. Intakte Öl- und Lackanstriche anlaugen und anschleifen.",
  "Tapeten samt Kleister- und Makulaturresten restlos entfernen.",
  "Bei Bedarf mit Briplast Silafill 1886 oder Briplast Teriofill 1883 glätten.",
  "Neue mineralische Untergründe erst nach 14 Tagen beschichten, besser nach 4 Wochen.",
  "Verarbeitung nur zwischen +8 und +25 °C Luft- und Objekttemperatur, nicht bei direkter Sonne. Umgebung, besonders Glas, abdecken."]});
 var g={id:"kgrund",t:"Grundanstrich",mats:[],buy:[],how:[]};
 if(kind==="gips"){
  var p1=0.15*A,p2=0.20*A;
  g.t="Wand-Primer 3729 auftragen";
  g.mats=[A>0?{n:"Wand-Primer 3729 (Brillux)",q:f(p1)+"–"+f(p2)+" L",sub:"ca. 150–200 ml/m² je Anstrich"}:{n:"Wand-Primer 3729 (Brillux)",q:"–",sub:"Fläche eintragen"}];
  g.buy=[A>0?{k:"wprimer",n:"Wand-Primer 3729 (Brillux, 15 l)",v:p1,vmax:p2,u:"L",sub:"ca. 150–200 ml/m² je Anstrich · "+gb(p1,p2,15)}:{k:"wprimer",n:"Wand-Primer 3729 (Brillux, 15 l)",txt:"Fläche eintragen"}];
  g.how=["Wand-Primer 3729 im Streich-, Roll- oder Airless-Verfahren auftragen. Verbrauch ca. 150–200 ml/m² je Anstrich auf glatten Untergründen, bei rauen Flächen mehr. Bei Bedarf geringfügig mit Wasser verdünnen.","Alternativ Wand-Primer grob 3728, quarzgefüllt, ca. 250–350 ml/m² je Schicht (15-l-Gebinde).","Weiche und stark saugende Spachtelzonen zuvor mit Lacryl Tiefgrund 595 grundieren. Bei Gipsputzen mit starker Saugfähigkeit den kompletten Aufbau mit einem Klebeband-Abrisstest prüfen.","Nicht verwenden, wenn danach mit gipshaltigen, hydraulisch abbindenden Spachtelmassen gespachtelt wird. Dafür Multigrund LF 3084 einsetzen.","Bei Gefahr von Verfärbungen auf unbehandeltem Gipskarton zusätzlich absperrend beschichten, zum Beispiel mit Aqualoma 202 oder Isogrund 924.","Verarbeitung nicht unter +5 °C. Werkzeug sofort mit Wasser reinigen."];
  g.wait={min:720,max:720,txt:"Überarbeitbar nach ca. 12 Stunden (+20 °C, 65 % r. F.)"}
 }else{
  var st=kind==="stark",c1=0.1*A,c2=0.2*A;
  g.t=st?"Fondosil 1903 grundieren":"Fondosil 1903 grundieren (falls erforderlich)";
  g.opt=!st;
  g.mats=[A>0?{n:"Fondosil 1903, 1:1 mit Wasser verdünnt",q:f(c1)+"–"+f(c2)+" L Fondosil + gleiche Menge Wasser",sub:"ca. 100 ml/m² unverdünnt je Anstrich, 1–2 Anstriche"}:{n:"Fondosil 1903, 1:1 mit Wasser verdünnt",q:"–",sub:"Fläche eintragen"}];
  g.buy=[A>0?{k:"fondosil",n:"Fondosil 1903 (Brillux, 5 l / 10 l)",v:c1,vmax:c2,u:"L",sub:"ca. 100 ml/m² unverdünnt je Anstrich"+(st?"":" · nur falls erforderlich")+" · "+gb(c1,c2,10)}:{k:"fondosil",n:"Fondosil 1903 (Brillux, 5 l / 10 l)",txt:"Fläche eintragen"}];
  g.how=[st?"Fondosil 1903 im Verhältnis 1:1 mit kaltem, klarem Wasser mischen und im Streichverfahren 1–2× nass in feucht auftragen und einarbeiten. Für stark saugende, poröse oder sandende Untergründe.":"Falls erforderlich Fondosil 1903 im Verhältnis 1:1 mit kaltem, klarem Wasser mischen und im Streichverfahren 1–2× nass in feucht auftragen.","Verbrauch ca. 100 ml/m² unverdünnt, das sind ca. 200 ml/m² fertige Mischung je Anstrich.","Verarbeitung nicht unter +8 °C. Werkzeug sofort mit Wasser reinigen. Anbruchgebinde dicht verschließen.","Bei Durchscheinen von Untergrundschattierungen nach dem ersten Auftrag eine zweite Schicht Klimasil auftragen."];
  g.wait={min:720,max:720,txt:"Überarbeitbar nach frühestens 12 Stunden (+20 °C, 65 % r. F.)"}}
 S.push(g);
 S.push({id:"kl1",t:"Klimasil 1908 · 1. Auftrag",
  mats:[{n:"Klimasil 1908 (Brillux)",q:A>0?f(kg1)+" kg":"–",sub:"ca. 800 g/m² je Arbeitsgang"}],
  buy:[A>0?{k:"klimasil",n:"Klimasil 1908 (Brillux, 25 kg)",v:kg1,u:"kg",sub:gebTxt}:{k:"klimasil",n:"Klimasil 1908 (Brillux, 25 kg)",txt:"Fläche eintragen"}],
  how:["Vor der Verarbeitung mit einem Rührgerät (mind. 900 Watt) und rechtsgewendeltem Putzrührstab gut aufrühren. Verarbeitungsfertig, falls nötig geringfügig mit Wasser verdünnen.","Farbton: Weiß 0095. Helle Töne über das Brillux Farbsystem. Abtönen bis max. 10 % mit Vollton- und Abtönfarbe 951, Farbtöne trocknen heller auf.","Auftrag mit Effekt-Glättkelle 1155, Universal-Farbwalze 1102, Deckenbürste oder im Spritzverfahren. Verbrauch ca. 800 g/m² im Kellenauftrag.","Fläche nach dem ersten Auftrag nur leicht glättend mit der Flächen-Streichbürste 1210 nachbehandeln.","Starke Niveauunterschiede und hohe Schichtdicken vermeiden, sonst droht Rissbildung. Auf zusammenhängenden Flächen nur Material einer Anfertigung verwenden."],
  wait:{min:720,max:720,txt:"Überarbeitbar nach ca. 12 Stunden (+20 °C, 65 % r. F.)"}});
 S.push({id:"kl2",t:"Klimasil 1908 · 2. Auftrag und Struktur",
  mats:[{n:"Klimasil 1908 (Brillux)",q:A>0?f(kg1)+" kg":"–",sub:"ca. 800 g/m² je Arbeitsgang"}],
  buy:[A>0?{k:"klimasil",n:"Klimasil 1908 (Brillux, 25 kg)",v:kg1,u:"kg"}:{k:"klimasil",n:"Klimasil 1908 (Brillux, 25 kg)",txt:"Fläche eintragen"}],
  how:["Der zweite Auftrag ist für die feuchteregulierende Wirkung erforderlich.","Wischstruktur: sofort nach dem Auftrag mit Flächen-Streichbürste 1210 oder Streichbürste oval 1175 ungleichmäßig kreuz und quer strukturieren.","Filzstruktur: Klimasil in Korngröße auftragen und mit Kunststoffglätter 3791 abreiben oder nach kurzer Ablüftzeit mit dem Zellkautschuk-Reibebrett 1099 filzen.","Wandflächen bahnenweise nass in nass arbeiten, Bahnen leicht diagonal und wolkig überlappen. Richtwert ca. 0,80 m Bahnenbreite bei 2,50 m Raumhöhe. Bei größeren Flächen ausreichend Personal einplanen.","Werkzeug sofort mit Wasser reinigen. Frische Beschichtung vor Feuchtigkeit und zu schnellem Trocknen schützen. Vollständige Verkieselung erst nach mehreren Tagen.","Anbruchgebinde dicht verschließen und innerhalb weniger Tage verbrauchen."]});
 S.push({id:"kschluss",t:"Schlussanstrich (optional)",opt:true,mats:[],
  how:["Je nach Erfordernis mit Profisil 1906, Kalisil 1909 oder Vitasil 9009 schlussbeschichten, zum Beispiel bei durchscheinendem Untergrund."]});
 return S}
function wrap(){
 if(typeof mkSteps!=="function"||wrap.d)return;wrap.d=1;
 var inner=mkSteps;
 mkSteps=function(P){
  if(P&&P._wall&&isKl(P.var))return klSteps(P);
  return inner.apply(this,arguments)}}
function cur(){try{return P_()}catch(e){return null}}
function patch(){
 var P=cur();if(!P||!Array.isArray(P.rooms))return;
 P.rooms.forEach(function(r){(r.items||[]).forEach(function(it){
  if(it.type!=="wall"||it.coat!=="kl")return;
  document.querySelectorAll('.rmH[data-fid="'+it.id+'"] > span:first-child').forEach(function(e){var t=e.textContent;if(/Wand [\d,]+ m² Unico$/.test(t))e.textContent=t.replace(/Wand ([\d,]+) m² Unico$/,"Klimasil $1 m²")})})})}
var q=0;
function sched(){if(q)return;q=1;requestAnimationFrame(function(){q=0;try{patch()}catch(e){}})}
function init(){
 wrap();
 new MutationObserver(sched).observe(document.body,{childList:true,subtree:true});
 sched()}
wrap();
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
