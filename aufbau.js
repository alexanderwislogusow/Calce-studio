(function(){
function go(){
 if(typeof mkSteps!=="function")return;
 var oM=mkSteps;
 mkSteps=function(P){var S=oM(P);
  try{
   var fi=S.findIndex(function(s){return s.id==="ffl"}),fq=S.findIndex(function(s){return s.id==="fondo"});
   if(fi>=0&&fq>fi){var ff=S.splice(fi,1)[0];ff.opt=false;
    ff.how=["Dampfsperre und Haftbrücke zwischen Fondo Pozzolanico und Unico. Unmittelbar nach der Trocknung des Fondo Pozzolanico auftragen (ca. 12–24 Stunden).","Eine dünne Schicht gleichmäßig und ohne Übergänge aufziehen, maximal 1 mm. Verbrauch ca. 600 g/m² je Schicht.","Nach ca. 4–6 Stunden mit Schleifpapier nachbearbeiten. Überspachtelbar nach 12–16 Stunden (Merkblatt Fondo Floor)."];
    ff.wait={min:720,max:960,txt:"Überspachtelbar nach 12–16 Stunden"};
    S.splice(S.findIndex(function(s){return s.id==="fondo"})+1,0,ff)}
   if(P.sub==="est")return S;
   var i1=S.findIndex(function(s){return s.id==="fugen"}),i2=S.findIndex(function(s){return s.id==="gp"});
   if(i1<0||i2<0||i2<i1)return S;
   var f=S[i1],g=S[i2],A=+P.area||0,R=1+(+P.res||0)/100;
   var prep=S.find(function(s){return s.id==="prep"});
   var hint="Glasierte Fliesen mechanisch anschleifen und gründlich reinigen (Merkblatt Fondo Pozzolanico).";
   if(prep&&prep.how&&prep.how.indexOf(hint)<0)prep.how.splice(1,0,hint);
   g.t="Primer Unico auf Fliesen";
   g.mats=(g.mats||[]).filter(function(m){return !/^Gewebe/.test(m.n)});
   g.how=["Primer Unico mit Pinsel oder Rolle dünn und gleichmäßig auftragen, keine Pfützenbildung.","Nach den Merkblättern kommt zuerst der Primer und erst danach Fondo Pozzolanico auf die Fugen.","Frühestens nach 30 bis 45 Minuten überarbeitbar. Vor den Fugen vollständig trocknen lassen.","Hinweis: Das Unico-Merkblatt nennt auch, das Gewebe mit Primer zu fixieren. Ob unter dem Primer ein Gewebe liegen soll, vorher bei der Anwendungstechnik klären."];
   g.wait={min:45,max:60,txt:"Primer vollständig trocknen lassen (frühestens nach 30–45 Minuten überarbeitbar)"};
   f.t="Fugen mit Fondo Pozzolanico füllen";
   f.how=["Nach dem vollständig getrockneten Primer eine Schicht Fondo Pozzolanico nur auf die Fugen auftragen.","Das Material in den Fliesen auf Null abziehen, damit die Fugen gefüllt sind."];
   S.splice(i2,1);S.splice(i1,1,g,f);
   var fo=S.find(function(s,i){return i>i1+1&&/^fondo/.test(s.id)});
   if(fo){
    if(!(fo.mats||[]).some(function(m){return /^Gewebe/.test(m.n)})){fo.mats=fo.mats||[];fo.mats.push({n:"Armierungsgewebe (Art.-Nr. 704)",q:(Math.round(A*R*10)/10).toString().replace(".",",")+" m²"})}
    var t="Gewebebahnen 704 zuschneiden (5–10 cm Zugabe), Fondo mit der 3-mm-Zahnspachtel auftragen und das Gewebe in den nassen Fondo einlegen. Bahnen 10 cm überlappen.";
    if(fo.how&&fo.how.indexOf(t)<0)fo.how.unshift(t)}
  }catch(e){}
  return S}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();
