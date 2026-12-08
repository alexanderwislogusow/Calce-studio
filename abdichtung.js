(function(){
function fm(x){return (Math.round((+x||0)*10)/10).toString().replace(".",",")}
function init(){
 if(typeof mkSteps!=="function")return;
 var inner=mkSteps;
 mkSteps=function(P){
  var S=inner(P);
  try{
   var i1=S.findIndex(function(s){return s.id==="fondo-abd1"});
   if(i1<0)return S;
   var L=S[i1];
   L.mats=(L.mats||[]).filter(function(m){return !/^Armierungsgewebe|^Gewebe/.test(m.n)});
   L.buy=(L.buy||[]).filter(function(b){return b.k!=="gew"});
   L.how=(L.how||[]).slice();
   L.how[0]="Nach vollständig getrocknetem Primer (mit fixiertem Gewebe) und ggf. Ausgleichsschicht den Fondo aufziehen. Auf Böden wird das mit Primer fixierte Gewebe überdeckt, es wird nicht eingebettet.";
   var fg=S.findIndex(function(s){return s.id==="fugen"}),gp=S.find(function(s){return s.id==="gp"});
   if(fg>=0&&gp&&!S.some(function(s){return s.id==="gewebe"})){
    var A=+P.area||0,R=1+(+P.res||0)/100;
    var pm=(gp.mats||[]).find(function(m){return /^Primer/.test(m.n)}),pb=(gp.buy||[]).find(function(b){return b.k==="pr"});
    var m=[{n:"Gewebe",q:fm(A*R)+" m²"}];
    if(pm)m.push({n:pm.n+", 2. Auftrag",q:pm.q,sub:pm.sub});
    var sp=S.findIndex(function(s){return s.id==="super"});
    var pre=/^Boden · /.test(gp.t||"")?"Boden · ":"";
    var st={id:"gewebe",sec:gp.sec,t:pre+"Gewebe mit Primer Unico fixieren",mats:m,
     buy:pb?[Object.assign({},pb,{k:"pr2",n:(pb.n||"Primer Unico (309 A/B)")+", 2. Auftrag"})]:[],
     how:["Nach vollständiger Trocknung "+(sp>=0?"der Ausgleichsmasse":"der Fugen")+" Gewebe zuschneiden, Bahnen 10 cm überlappen und mit Primer Unico fixieren.","Das ist der zweite Primer-Auftrag. Er steht in der Material- und Einkaufsliste.","Vollständig trocknen lassen, bevor der Fondo folgt."]};
    S.splice(sp>=0?sp+1:fg+1,0,st)}
  }catch(e){}
  return S};
 try{if(typeof renderAuf==="function")renderAuf()}catch(e){}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
