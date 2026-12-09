(function(){
function isKl(v){return /^kl_/.test(String(v||""))}
function f(x){return (Math.round(x*10)/10).toString().replace(".",",")}
function gb(a,b,s){var x=Math.max(1,Math.ceil(a/s-1e-9)),y=Math.max(1,Math.ceil(b/s-1e-9));return "Gebinde à "+s+" l: "+(x===y?x:x+"–"+y)}
function parse(v){
 var parts=String(v).slice(3).split(";"),o={kind:parts[0],pr:"3729",tg:0,sp:null,sc:null};
 parts.slice(1).forEach(function(p){var kv=p.split("="),a=(kv[1]||"").split(",");
  if(kv[0]==="pr")o.pr=a[0];
  else if(kv[0]==="tg")o.tg=+a[0]||0;
  else if(kv[0]==="sp")o.sp={id:a[0],area:+a[1]||0,mm:+a[2]||0};
  else if(kv[0]==="sc")o.sc={id:a[0],n:+a[1]||1}});
 return o}
var SC={"1906":["Profisil 1906","profisil"],"1909":["Kalisil 1909","kalisil"],"9009":["Vitasil 9009","vitasil"]};
function klSteps(P){
 var o=parse(P.var),kind=o.kind,R=1+(+P.res||0)/100,A=(+P.area||0)*R,kg1=A*0.8,tot=kg1*2;
 var gebTxt=A>0?"ca. 800 g/m² je Arbeitsgang, 2 Aufträge · ≈ "+f(tot/25)+" Gebinde à 25 kg":"Fläche eintragen";
 var S=[];
 S.push({id:"kprep",t:"Untergrund vorbereiten",mats:[],how:[
  "Untergrund fest, trocken, sauber und tragfähig. Frei von Ausblühungen, Sinterschichten und Trennmitteln.",
  "Vorhandene Beschichtungen auf Tragfähigkeit prüfen, nicht tragfähige entfernen.",
  "Wasserempfindliche Anstriche wie Leimfarbe gründlich abwaschen. Intakte Öl- und Lackanstriche anlaugen und anschleifen.",
  "Tapeten samt Kleister- und Makulaturresten restlos entfernen.",
  "Neue mineralische Untergründe erst nach 14 Tagen beschichten, besser nach 4 Wochen.",
  "Verarbeitung nur zwischen +8 und +25 °C Luft- und Objekttemperatur, nicht bei direkter Sonne. Umgebung, besonders Glas, abdecken."]});
 if(o.sp&&o.sp.area>0&&o.sp.mm>0){
  var s=o.sp,s86=s.id==="1886",nm=s86?"Briplast Silafill 1886":"Briplast Teriofill 1883",mx=s86?6:5,L=s.area*R*s.mm;
  var sub="ca. 1,0 l/m² je mm Schichtdicke · "+f(s.area)+" m² × "+f(s.mm)+" mm";
  var h=["Vor dem Beschichtungsaufbau raue oder unebene Flächen glätten.","Verbrauch ca. 1,0 l/m² je mm Schichtdicke (Durchschnittswert auf glattem, normalporigem Untergrund). Raue Flächen brauchen mehr.","Maximale Schichtdicke "+mx+" mm."];
  if(s.mm>mx)h.push("Die gewählte Schichtdicke liegt über dem Maximum. In mehreren Lagen arbeiten und Trocknung beachten.");
  if(!s86)h.push("Mit rostfreiem Edelstahlglätter auftragen, mit Zahnleistenspachtel (4×4 bis 8×8 mm) durchkämmen und mit breitem Flächenspachtel nachglätten.");
  S.push({id:"kspachtel",t:nm+" spachteln",mats:[{n:nm+" (Brillux)",q:f(L)+" L",sub:sub}],buy:[{k:s86?"silafill":"teriofill",n:nm+" (Brillux)",v:L,u:"L",sub:sub+(s86?" · Gebinde 15 l: "+Math.max(1,Math.ceil(L/15-1e-9)):"")}],how:h})}
 if(o.tg>0){
  var ta=o.tg*R,t1=0.15*ta,t2=0.20*ta,tsub="ca. 150–200 ml/m² je Anstrich · "+f(o.tg)+" m²";
  S.push({id:"ktief",t:"Lacryl Tiefgrund 595 grundieren",mats:[{n:"Lacryl Tiefgrund 595 (Brillux)",q:f(t1)+"–"+f(t2)+" L",sub:tsub}],buy:[{k:"tiefgrund",n:"Lacryl Tiefgrund 595 (Brillux)",v:t1,vmax:t2,u:"L",sub:tsub}],how:["Weiche und stark saugende Spachtelzonen sowie weiche Gipsputze festigen.","Verbrauch ca. 150–200 ml/m² je Anstrich, abhängig vom Saugverhalten des Untergrundes."]})}
 var g={id:"kgrund",t:"Grundanstrich",mats:[],buy:[],how:[]};
 if(kind==="gips"){
  var g28=o.pr==="3728",lo=g28?0.25:0.15,hi=g28?0.35:0.20,p1=lo*A,p2=hi*A,pn=g28?"Wand-Primer grob 3728":"Wand-Primer 3729",rng=g28?"ca. 250–350 ml/m² je Schicht":"ca. 150–200 ml/m² je Anstrich";
  g.t=pn+" auftragen";
  g.mats=[A>0?{n:pn+" (Brillux)",q:f(p1)+"–"+f(p2)+" L",sub:rng}:{n:pn+" (Brillux)",q:"–",sub:"Fläche eintragen"}];
  g.buy=[A>0?{k:g28?"wprimer_g":"wprimer",n:pn+" (Brillux, 15 l)",v:p1,vmax:p2,u:"L",sub:rng+" · "+gb(p1,p2,15)}:{k:g28?"wprimer_g":"wprimer",n:pn+" (Brillux, 15 l)",txt:"Fläche eintragen"}];
  g.how=[g28?"Wand-Primer grob 3728 (quarzgefüllt) auftragen. Verbrauch ca. 250–350 ml/m² je Schicht.":"Wand-Primer 3729 im Streich-, Roll- oder Airless-Verfahren auftragen. Verbrauch ca. 150–200 ml/m² je Anstrich auf glatten Untergründen, bei rauen Flächen mehr. Bei Bedarf geringfügig mit Wasser verdünnen.","Bei Gipsputzen mit starker Saugfähigkeit den kompletten Aufbau mit einem Klebeband-Abrisstest prüfen.","Nicht verwenden, wenn danach mit gipshaltigen, hydraulisch abbindenden Spachtelmassen gespachtelt wird. Dafür Multigrund LF 3084 einsetzen.","Bei Gefahr von Verfärbungen auf unbehandeltem Gipskarton zusätzlich absperrend beschichten, zum Beispiel mit Aqualoma 202 oder Isogrund 924.","Verarbeitung nicht unter +5 °C. Werkzeug sofort mit Wasser reinigen."];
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
 if(o.sc&&SC[o.sc.id]){
  var sn=SC[o.sc.id],n=o.sc.n,q1=0.13*A*n,q2=0.15*A*n,ssub="ca. 130–150 ml/m² je Anstrich · "+n+" Anstrich"+(n>1?"e":"");
  S.push({id:"kschluss",t:"Schlussanstrich "+sn[0],mats:[A>0?{n:sn[0]+" (Brillux)",q:f(q1)+"–"+f(q2)+" L",sub:ssub}:{n:sn[0]+" (Brillux)",q:"–",sub:"Fläche eintragen"}],
   buy:[A>0?{k:sn[1],n:sn[0]+" (Brillux)",v:q1,vmax:q2,u:"L",sub:ssub}:{k:sn[1],n:sn[0]+" (Brillux)",txt:"Fläche eintragen"}],
   how:["Im Streich-, Roll- oder Airless-Spritzverfahren auftragen. Verbrauch ca. 130–150 ml/m² je Anstrich.","Ein Schlussanstrich hilft zum Beispiel, wenn Untergrundschattierungen durchscheinen."]})
 }else{
  S.push({id:"kschluss",t:"Schlussanstrich (optional)",opt:true,mats:[],
   how:["Je nach Erfordernis mit Profisil 1906, Kalisil 1909 oder Vitasil 9009 schlussbeschichten, zum Beispiel bei durchscheinendem Untergrund. Die Auswahl steht unter Zusatzarbeiten bei der Fläche."]})}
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
