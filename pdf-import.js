(function(){
var UN={eimer:"Gebinde",sack:"Gebinde",set:"Gebinde",rolle:"Gebinde",kit:"Gebinde",karton:"Gebinde",paket:"Gebinde",pack:"Gebinde",palette:"Gebinde",beutel:"Gebinde",kanister:"Gebinde",dose:"Gebinde",flasche:"Gebinde",gebinde:"Gebinde",stk:"Stk","stück":"Stk",kg:"kg",l:"L",lt:"L",ltr:"L","m²":"m²",qm:"m²",m2:"m²"};
var ART=/^\d{2,6}(?:-\d+)?(?:\s?[A-Za-z]{1,2})?$/,QTY=/^\d+(?:[.,]\d+)?$/,SKIP=/abholung|versand|fracht|porto|rabatt|summe/i;
function parse(tokens){
 var T=tokens.map(function(t){return String(t).replace(/\s+/g," ").trim()}).filter(Boolean);
 var out=[],exp=1,i=0,docs=[];
 T.forEach(function(t){var m=t.match(/^(AB|LS|RE|AN)\d{5,}$/);if(m&&docs.indexOf(t)<0)docs.push(t)});
 while(i<T.length){
  if(T[i]===String(exp)&&i+1<T.length&&ART.test(T[i+1])){
   var j=i+2,name=[],found=false;
   while(j<T.length&&j<i+9){
    if(QTY.test(T[j])&&j+1<T.length&&UN[T[j+1].toLowerCase()]){found=true;break}
    name.push(T[j]);j++}
   if(found){out.push({pos:exp,art:T[i+1].replace(/\s+/g,"").toUpperCase(),name:name.join(" "),qty:parseFloat(T[j].replace(",",".")),unit:UN[T[j+1].toLowerCase()]});exp++;i=j+2;continue}
  }
  i++}
 return {items:out.filter(function(r){return r.qty>0&&!SKIP.test(r.name)}),docs:docs};
}
if(typeof module!=="undefined"){module.exports={parse:parse};return}
function $(i){return document.getElementById(i)}
function init(){
 var det=$("idet");if(!det||!$("imp")||$("pdfb"))return;
 var sm=det.querySelector("summary");if(sm)sm.textContent="Lieferung einbuchen (PDF oder Liste)";
 var d=document.createElement("div");d.style.cssText="margin:10px 0";
 d.innerHTML='<button class="btn" id="pdfb" type="button">PDF einlesen</button><input type="file" id="pdff" accept="application/pdf" multiple style="display:none"><div class="src" id="pdfs">Wähle die PDF von Arti Decorative. Die App liest Art.-Nr., Menge und Einheit direkt auf dem Handy. Du siehst danach eine Vorschau und buchst selbst ein.</div>';
 var sm2=det.querySelector("summary");sm2.parentNode.insertBefore(d,sm2.nextSibling);
 var docs=[];
 function st(t,cls){var e=$("pdfs");e.textContent=t;e.className="src"}
 function lib(cb){if(window.pdfjsLib){cb();return}
  var s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
  s.onload=function(){window.pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";cb()};
  s.onerror=function(){st("Die PDF-Bibliothek konnte nicht geladen werden. Bitte mit Internet verbinden und noch einmal versuchen.")};
  document.head.appendChild(s)}
 function readFile(f){return f.arrayBuffer().then(function(b){return window.pdfjsLib.getDocument({data:b}).promise}).then(function(pdf){
  var p=Promise.resolve([]);
  for(var n=1;n<=pdf.numPages;n++)(function(n){p=p.then(function(acc){return pdf.getPage(n).then(function(pg){return pg.getTextContent()}).then(function(tc){return acc.concat(tc.items.map(function(x){return x.str}))})})})(n);
  return p})}
 $("pdfb").onclick=function(){$("pdff").click()};
 $("pdff").onchange=function(e){
  var files=[].slice.call(e.target.files||[]);if(!files.length)return;
  st("PDF wird gelesen …");
  lib(function(){
   var all=[],chain=Promise.resolve();
   files.forEach(function(f){chain=chain.then(function(){return readFile(f)}).then(function(t){all.push(parse(t))})});
   chain.then(function(){
    var items=[],dn=[];all.forEach(function(a){items=items.concat(a.items);a.docs.forEach(function(x){if(dn.indexOf(x)<0)dn.push(x)})});
    if(!items.length){st("Keine Positionen erkannt. Das Layout passt nicht zu den bekannten PDFs. Schick die Datei an Perplexity, dann wird die Erkennung angepasst.");return}
    docs=dn.filter(function(x){return /^(AB|LS)/.test(x)});
    var lines=items.map(function(r){return [r.name.replace(/[|;\t]/g," -"),r.art,String(r.qty).replace(".",","),r.unit].join(" | ")});
    $("imp").value=lines.join("\n");
    var nt=$("impn");if(nt&&!nt.value)nt.value=docs.join(", ");
    det.open=true;
    try{impBuild()}catch(x){}
    var seen=[];try{seen=JSON.parse(localStorage.getItem("cs_imp_docs")||"[]")}catch(x){}
    var dup=docs.filter(function(x){return seen.indexOf(x)>=0});
    var msg=items.length+" Positionen aus "+(docs.join(", ")||"der PDF")+" gelesen. Bitte Mengen und Artikel in der Vorschau prüfen.";
    if(docs.some(function(x){return /^AB/.test(x)}))msg+=" Hinweis: Eine Auftragsbestätigung ist noch keine Lieferung. Nur einbuchen, wenn die Ware da ist, und später nicht noch einmal per Lieferschein.";
    if(dup.length)msg+=" Achtung: "+dup.join(", ")+" wurde hier schon einmal eingebucht.";
    st(msg)
   }).catch(function(x){st("Die PDF konnte nicht gelesen werden: "+(x&&x.message||x))});
   $("pdff").value=""})};
 var b=$("impb");if(b)b.addEventListener("click",function(){var seen=[];try{seen=JSON.parse(localStorage.getItem("cs_imp_docs")||"[]")}catch(x){}
  docs.forEach(function(x){if(seen.indexOf(x)<0)seen.push(x)});try{localStorage.setItem("cs_imp_docs",JSON.stringify(seen))}catch(x){};docs=[]},true);
 if(typeof impFind==="function"){var old=impFind;try{impFind=function(r){var a=r.art?String(r.art).replace(/\s+/g,"").toLowerCase():"";
  return (a&&INV.find(function(i){return i.art&&String(i.art).replace(/\s+/g,"").toLowerCase()==a}))||old(r)}}catch(x){}}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
