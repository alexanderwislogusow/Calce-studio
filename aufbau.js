(function(){
function go(){
 if(typeof mkSteps!=="function")return;
 var oM=mkSteps;
 function fnd(S,id){return S.findIndex(function(s){return s.id===id})}
 function fm(x){return (Math.round(x*10)/10).toString().replace(".",",")}
 try{
  if(typeof MV!=="undefined"){
   var sl=MV.find(function(m){return m.n.indexOf("Super Level")===0});
   if(sl){
    sl.f=function(x){return [["Wasser",fm(x*3.8)+"–"+fm(x*4.2)+" L"]]};
    sl.t="1 Gebinde (20 kg) Pulver + 3,8–4,2 L Wasser als Fließspachtel, als Gefällespachtel 2,8–3,2 L. Ausgleichsmasse für Böden ab 3 mm Schichtstärke."}
  }
 }catch(e){}
 mkSteps=function(P){var S=oM(P);
  try{
   var loft=P.sys==="Loft",unico=P.sys==="Unico",A=+P.area||0,R=1+(+P.res||0)/100;
   var ffi=fnd(S,"ffl");
   if(ffi>=0){var ff=S[ffi],kg=A*R*0.6,nb=Math.ceil(kg/10-1e-9);
    ff.opt=false;
    ff.how=["Dampfsperre und Haftbrücke zwischen Fondo Pozzolanico und Unico. Unmittelbar nach der Trocknung des Fondo Pozzolanico auftragen (ca. 12–24 Stunden).","Eine dünne Schicht gleichmäßig und ohne Übergänge aufziehen, maximal 1 mm. Die Quarzgranulate dienen als Orientierung für die Auftragsstärke.","Nach ca. 4–6 Stunden mit Schleifpapier nachbearbeiten. Überspachtelbar nach 12–16 Stunden (Merkblatt Fondo Floor). Die Anwesenheit von Fondo Floor ist laut Unico-Merkblatt wesentlich."];
    ff.wait={min:720,max:960,txt:"Überspachtelbar nach 12–16 Stunden"};
    ff.mats=[kg>0?{n:"Fondo Floor (Art.-Nr. 309)",q:fm(kg)+" kg",sub:"ca. 600 g/m² · "+nb+" Eimer à 10 kg"}:{n:"Fondo Floor (Art.-Nr. 309)",q:"–",sub:"Fläche eintragen"}];
    ff.buy=[kg>0?{k:"ffl",n:"Fondo Floor (309)",v:kg,u:"kg"}:{k:"ffl",n:"Fondo Floor (309)",txt:"Fläche eintragen"}];
    var fq=fnd(S,"fondo");
    if(fq>=0&&ffi<fq){S.splice(ffi,1);S.splice(fnd(S,"fondo")+1,0,ff)}}
   var pr=S.find(function(s){return s.id==="primer"||s.id==="gp"});
   if(pr)pr.wait={min:30,max:45,txt:"Frühestens nach 30–45 Minuten überarbeitbar, vorher vollständig trocknen lassen"};
   var su=S.find(function(s){return s.id==="super"});
   if(su){
    su.how=["Für Böden ab 3 mm Schichtstärke, bei Unebenheiten über 3 mm.","Anmischen: 1 Gebinde (20 kg) Pulver mit 3,8–4,2 L Wasser (Fließspachtel). Als Gefällespachtel 2,8–3,2 L.","Zuvor Primer Unico auftragen. Die Spachtelmasse möglichst in einem Arbeitsgang verteilen und entlüften (Stachelwalze). Begehbar nach 3–4 Stunden.","Belegbar mit mineralischem Spachtelboden nach 12–24 Stunden, bei 3–10 mm Schichtdicke nach ca. 1 Tag."];
    su.wait={min:720,max:1440,txt:"Belegbar nach 12–24 Stunden, je nach Schichtstärke"}}
   S.forEach(function(s){
    if(/^l\d+$/.test(s.id)){
     if(loft){
      if(s.id==="l1")s.wait={min:480,max:720,txt:"Die erste Schicht trocknet ca. 8–12 Stunden"};
      if(s.how)s.how=s.how.map(function(t){return t.replace("Nach ca. 60–120 Minuten ist die Schicht begehbar.","Nach ca. 1,5–2 Stunden ist die Schicht begehbar.")});
      if(s.wait&&s.wait.txt==="Schleifen nach 2–3 Stunden")s.wait={min:120,max:180,txt:"Schleifen nach 2–3 Stunden"}}
     else if(unico&&s.wait&&s.wait.txt==="Schleifen nach 1–2 Stunden")s.wait={min:90,max:120,txt:"Schleifen nach 1,5–2 Stunden"}}
   });
   if(unico){var sa=S.find(function(s){return s.id==="sand"});
    if(sa&&!sa.wait)sa.wait={min:600,max:630,txt:"Insgesamt mindestens 12 Stunden bis zum Versiegeln (Trocknungsdaten Unico)"}}
   var fo=S.find(function(s){return s.id==="fondo"});
   if(loft&&fo){
    fo.t="Fondo Pozzolanico mit Marble Chips";
    fo.how=fo.how.filter(function(t){return t.indexOf("Armierungsgewebe einbetten")<0});
    var lt="Das mit Primer fixierte Gewebe wird mit dem Fondo überdeckt. Die Schicht dient als Entkopplung und Rissprävention.";
    if(fo.how.indexOf(lt)<0)fo.how.push(lt)}
   var i1=fnd(S,"fugen"),i2=fnd(S,"gp"),ip=fnd(S,"primer");
   var prep=S.find(function(s){return s.id==="prep"});
   function geweStep(afterSL){
    var m=[{n:"Gewebe",q:fm(A*R)+" m²"}];
    return {id:"gewebe",t:"Gewebe mit Primer Unico fixieren",mats:m,how:["Nach vollständiger Trocknung "+(afterSL?"der Ausgleichsmasse":"des Primers")+" Gewebe zuschneiden und mit Primer Unico fixieren.","Der Primer für diese zweite Lage ist in der Einkaufsliste nicht enthalten. Menge bei Bedarf selbst ergänzen.","Vollständig trocknen lassen, bevor der Fondo mit Marble Chips folgt."]}}
   if(loft&&P.sub==="est"&&su&&ip>=0){
    var pe=S[ip];
    pe.t="Primer Unico";
    pe.mats=(pe.mats||[]).filter(function(m){return !/^Gewebe/.test(m.n)});
    pe.how=["Eine Schicht Primer Unico (309 A oder B) auftragen und vollständig trocknen lassen."];
    S.splice(fnd(S,"super")+1,0,geweStep(true));
    return S}
   if(P.sub==="est")return S;
   if(i2<0)return S;
   var g=S[i2];
   if(loft){
    var fr="Fliesenoberfläche mit der Schleiffräse und einer Diamantscheibe (Körnung 30–50) abfräsen, um Unebenheiten in den Fugen auszugleichen. Danach den gesamten Staub absaugen (Loft-Merkblatt).";
    if(prep&&prep.how&&prep.how.indexOf(fr)<0)prep.how.splice(1,0,fr);
    if(i1>=0){S.splice(i1,1);i2=fnd(S,"gp")}
    g.t="Primer Unico auf Fliesen";
    g.mats=(g.mats||[]).filter(function(m){return !/^Gewebe/.test(m.n)});
    g.how=["Eine Schicht Primer Unico (309 A oder B) auftragen und vollständig trocknen lassen."];
    var hasSL=fnd(S,"super")>=0;
    if(!hasSL)g.how.push("Hinweis: Auf Bodenfliesen sieht das Loft-Merkblatt danach Super Level 50 (128), mindestens 3 mm, vor. Dafür oben das Häkchen für die Ausgleichsmasse setzen.");
    S.splice(hasSL?fnd(S,"super")+1:i2+1,0,geweStep(hasSL));
    return S}
   if(i1<0||i2<i1)return S;
   var f=S[i1];
   var hint="Glasierte Fliesen mechanisch anschleifen und gründlich reinigen (Merkblatt Fondo Pozzolanico).";
   if(prep&&prep.how&&prep.how.indexOf(hint)<0)prep.how.splice(1,0,hint);
   g.t="Primer Unico auf Fliesen";
   g.mats=(g.mats||[]).filter(function(m){return !/^Gewebe/.test(m.n)});
   g.how=["Primer Unico mit Pinsel oder Rolle dünn und gleichmäßig auftragen, keine Pfützenbildung.","Nach den Merkblättern kommt zuerst der Primer und erst danach Fondo Pozzolanico auf die Fugen.","Vor den Fugen vollständig trocknen lassen.","Hinweis: Das Unico-Merkblatt nennt auch, das Gewebe mit Primer zu fixieren. Ob unter dem Primer ein Gewebe liegen soll, vorher bei der Anwendungstechnik klären."];
   f.t="Fugen mit Fondo Pozzolanico füllen";
   f.how=["Nach dem vollständig getrockneten Primer eine Schicht Fondo Pozzolanico nur auf die Fugen auftragen.","Das Material in den Fliesen auf Null abziehen, damit die Fugen gefüllt sind."];
   S.splice(i2,1);S.splice(i1,1,g,f);
   var fu=S.find(function(s,i){return i>i1+1&&/^fondo/.test(s.id)});
   if(fu){
    if(!(fu.mats||[]).some(function(m){return /^Gewebe|^Armierungsgewebe/.test(m.n)})){fu.mats=fu.mats||[];fu.mats.push({n:"Armierungsgewebe (Art.-Nr. 704)",q:fm(A*R)+" m²"})}
    var t="Gewebebahnen 704 zuschneiden (5–10 cm Zugabe), Fondo mit der 3-mm-Zahnspachtel auftragen und das Gewebe in den nassen Fondo einlegen. Bahnen 10 cm überlappen.";
    if(fu.how&&fu.how.indexOf(t)<0&&fu.id==="fondo")fu.how.unshift(t)}
  }catch(e){}
  return S}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();
