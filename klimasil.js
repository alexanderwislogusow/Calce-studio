(function(){
var KL=[["kl_normal","Klimasil 1908 · Putz / Beton"],["kl_stark","Klimasil 1908 · stark saugend"],["kl_gips","Klimasil 1908 · Gips / Gipskarton"]];
function isKl(v){return /^kl_/.test(String(v||""))}
function f(x){return (Math.round(x*10)/10).toString().replace(".",",")}
function klSteps(P){
 var kind=String(P.var).slice(3),A=(+P.area||0)*(1+(+P.res||0)/100),kg1=A*0.8,tot=kg1*2,gb=Math.ceil(tot/25-1e-9);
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
  g.t="Wand-Primer auftragen";
  g.mats=[{n:"Wand-Primer 3729 oder Wand-Primer grob 3728",q:"Menge laut Gebinde"}];
  g.buy=[{k:"wprimer",n:"Wand-Primer 3729 (Brillux)",txt:"Verbrauch laut Gebinde"}];
  g.how=["Wand-Primer 3729 oder Wand-Primer grob 3728 auftragen. Für Gipsputz, Gipskarton und intakte Dispersionsanstriche.","Weiche Gipsputze und Gips-Spachtelmassen zuvor mit Lacryl Tiefgrund 595 festigen.","Bei stark saugenden Gipsputzen den kompletten Aufbau mit einem Klebeband-Abrisstest prüfen.","Bei Gefahr von Verfärbungen auf unbehandeltem Gipskarton zusätzlich absperrend beschichten, zum Beispiel mit Aqualoma 202 oder Isogrund 924."]
 }else{
  var st=kind==="stark";
  g.t=st?"Fondosil 1903 grundieren":"Fondosil 1903 grundieren (falls erforderlich)";
  g.opt=!st;
  g.mats=[{n:"Fondosil 1903, 1:1 mit Wasser verdünnt",q:st?"1–2× nass in feucht":"bei Bedarf"}];
  g.buy=[{k:"fondosil",n:"Fondosil 1903 (Brillux)",txt:"Verbrauch laut Gebinde"}];
  g.how=[st?"Fondosil 1903 1:1 mit Wasser verdünnen und 1–2× nass in feucht auftragen. Für stark saugende, poröse oder sandende Untergründe.":"Falls erforderlich Fondosil 1903 1:1 mit Wasser verdünnen und 1–2× nass in feucht auftragen.","Bei Durchscheinen von Untergrundschattierungen nach dem ersten Auftrag eine zweite Schicht Klimasil auftragen."]}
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
  if(it.type!=="wall")return;
  var b0=document.querySelector('#rm_card button[data-iid="'+it.id+'"][data-k="var"]');
  if(b0){var box=b0.parentNode;
   if(!box.querySelector('[data-v^="kl_"]'))KL.forEach(function(o){var b=document.createElement("button");b.type="button";b.dataset.rid=b0.dataset.rid;b.dataset.iid=it.id;b.dataset.k="var";b.dataset.v=o[0];b.textContent=o[1];box.appendChild(b)});
   box.querySelectorAll("button").forEach(function(b){var on=String(b.dataset.v)===String(it.var);if(b.classList.contains("on")!==on)b.classList.toggle("on",on)})}
  if(isKl(it.var)){
   var sels=['#rm_card details[data-open="'+it.id+'"] > summary small','.rmH[data-fid="'+it.id+'"] > span:first-child'];
   sels.forEach(function(s){document.querySelectorAll(s).forEach(function(e){var t=e.textContent;if(/ m² Unico$/.test(t))e.textContent=t.replace(/ m² Unico$/," m² Klimasil 1908")})})}
 })})}
var q=0;
function sched(){if(q)return;q=1;requestAnimationFrame(function(){q=0;try{patch()}catch(e){}})}
function init(){
 wrap();
 new MutationObserver(sched).observe(document.body,{childList:true,subtree:true});
 sched()}
wrap();
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
