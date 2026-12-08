(function(){
var DENS={pr:1.45};
function lc(x){return String(x||"").toLowerCase()}
function whole(u){u=lc(u);return u==="gebinde"||u==="stk"}
function go(){
 if(typeof unitF!=="function"||typeof mkSteps!=="function"||typeof INV==="undefined")return;
 var oU=unitF;
 unitF=function(it,b){var iu=lc(it.unit),bu=lc(b.u),d=DENS[b.k];
  if(d&&iu!==bu&&whole(iu)&&+it.per>0){var p=lc(it.pu);if(p==="l"&&bu==="kg")return +it.per*d;if(p==="kg"&&bu==="l")return +it.per/d}
  return oU(it,b)};
 function prefUnit(k){var it=INV.find(function(i){return typeof matchItem==="function"&&matchItem(i,k)&&+i.per>0&&whole(i.unit)});return it?lc(it.pu):null}
 var oM=mkSteps;
 mkSteps=function(P){var S=oM(P);
  try{S.forEach(function(st){var conv=null;
   (st.buy||[]).forEach(function(b){var d=DENS[b.k];if(!d||b.txt||!(b.v>0))return;
    if(prefUnit(b.k)==="l"&&lc(b.u)==="kg"){b.v=b.v/d;if(b.vmax!=null)b.vmax=b.vmax/d;b.u="L";conv=b}});
   if(conv)(st.mats||[]).forEach(function(m){if(/^Primer Unico/.test(m.n)){m.q=f1(conv.v)+" L";m.sub=f1((vals().prg)||0)+" g/m² · Dichte 1,45 kg/L, in Liter umgerechnet"}})})}catch(e){}
  return S}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();
