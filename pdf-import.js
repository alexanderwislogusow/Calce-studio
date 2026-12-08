(function(){
var UN={eimer:"Gebinde",sack:"Gebinde",set:"Gebinde",rolle:"Gebinde",kit:"Gebinde",karton:"Gebinde",paket:"Gebinde",pack:"Gebinde",palette:"Gebinde",beutel:"Gebinde",kanister:"Gebinde",dose:"Gebinde",flasche:"Gebinde",gebinde:"Gebinde",stk:"Stk","stück":"Stk",kg:"kg",l:"L",lt:"L",ltr:"L","m²":"m²",qm:"m²",m2:"m²"};
var ART=/^\d{2,6}(?:-\d+)?(?:\s?[A-Za-z]{1,2})?$/,QTY=/^\d+(?:[.,]\d+)?$/,QU=/^(\d+(?:[.,]\d+)?)\s+(\S+)$/,SKIP=/abholung|versand|fracht|porto|rabatt|summe/i,UNSTART=/^(eimer|sack|rolle|set|kit|stk|stück|kg|lt|l|karton|paket|pack|palette|beutel|kanister|dose|flasche|gebinde)\b/i;
function clean(t){return String(t).replace(/\s+/g," ").trim()}
function docNos(strs){var d=[];strs.forEach(function(t){t=clean(t);if(/^(AB|LS|RE|AN)\d{5,}$/.test(t)&&d.indexOf(t)<0)d.push(t)});return d}
function qtyAt(its,k){var s=clean(its[k].s),m=s.match(QU);
 if(m&&UN[m[2].toLowerCase()])return {q:m[1],u:UN[m[2].toLowerCase()],n:1,x:its[k].x};
 if(QTY.test(s)&&k+1<its.length&&UN[clean(its[k+1].s).toLowerCase()])return {q:s,u:UN[clean(its[k+1].s).toLowerCase()],n:2,x:its[k].x};
 return null}
function lines(page){
 var it=page.filter(function(a){return clean(a.s)}).sort(function(a,b){return b.y-a.y||a.x-b.x}),L=[];
 it.forEach(function(a){var g=L[L.length-1];if(g&&Math.abs(g.y-a.y)<=3)g.it.push(a);else L.push({y:a.y,it:[a]})});
 L.forEach(function(g){g.it.sort(function(a,b){return a.x-b.x})});return L}
function parseGeo(pages){
 var out=[],exp=1,all=[];
 pages.forEach(function(p){lines(p).forEach(function(l){all.push(l)})});
 for(var i=0;i<all.length;i++){
  var its=all[i].it;if(its.length<4)continue;
  if(clean(its[0].s)!==String(exp))continue;
  var a=clean(its[1].s),k=2;
  if(its.length>2&&/^[A-Z]{1,2}$/.test(clean(its[2].s))&&its[2].x-its[1].x<45){a+=" "+clean(its[2].s);k=3}
  if(!ART.test(a))continue;
  var q=null,qi=-1;
  for(var j=k;j<its.length;j++){q=qtyAt(its,j);if(q){qi=j;break}}
  if(!q||qi<=k)continue;
  var name=its.slice(k,qi).map(function(x){return clean(x.s)}).join(" "),nx=its[k].x;
  var nxt=all[i+1];
  if(nxt&&all[i].y-nxt.y<=14&&nxt.it.length){
   var part=nxt.it.filter(function(x){return x.x>=nx-2&&x.x<q.x-5}).map(function(x){return clean(x.s)}).join(" ");
   var lead=clean(nxt.it[0].s);
   if(part&&part.length<=40&&!UNSTART.test(part)&&!/^\d{1,3}$/.test(lead)&&nxt.it.every(function(x){return x.x>=nx-2||!clean(x.s)}))name+=" "+part}
  out.push({pos:exp,art:a.replace(/\s+/g,"").toUpperCase(),name:name,qty:parseFloat(q.q.replace(",",".")),unit:q.u});exp++}
 return out}
function parse(tokens){
 var T=[];tokens.forEach(function(t){t=clean(t);if(!t)return;var m=t.match(QU);if(m&&UN[m[2].toLowerCase()]){T.push(m[1]);T.push(m[2])}else T.push(t)});
 var out=[],exp=1,i=0;
 while(i<T.length){
  if(T[i]===String(exp)&&i+1<T.length&&ART.test(T[i+1])){
   var j=i+2,name=[],found=false;
   while(j<T.length&&j<i+9){
    if(QTY.test(T[j])&&j+1<T.length&&UN[T[j+1].toLowerCase()]){found=true;break}
    name.push(T[j]);j++}
   if(found){out.push({pos:exp,art:T[i+1].replace(/\s+/g,"").toUpperCase(),name:name.join(" "),qty:parseFloat(T[j].replace(",",".")),unit:UN[T[j+1].toLowerCase()]});exp++;i=j+2;continue}
  }
  i++}
 return out}
function parseDoc(d){var r=parseGeo(d.pages);if(!r.length)r=parse(d.tokens);
 return {items:r.filter(function(x){return x.qty>0&&!SKIP.test(x.name)}),docs:docNos(d.tokens)}}
if(typeof module!=="undefined"){module.exports={parseDoc:parseDoc,parseGeo:parseGeo,parse:parse};return}
function $(i){return document.getElementById(i)}
function init(){
 var det=$("idet");if(!det||!$("imp")||$("pdfb"))return;
 var sm=det.querySelector("summary");if(sm)sm.textContent="Lieferung einbuchen (PDF oder Liste)";
 var d=document.createElement("div");d.style.cssText="margin:10px 0";
 d.innerHTML='<button class="btn" id="pdfb" type="button">PDF einlesen</button><input type="file" id="pdff" accept="application/pdf" multiple style="display:none"><div class="src" id="pdfs">Wähle die PDF von Arti Decorative. Die App liest Art.-Nr., Menge und Einheit direkt auf dem Handy. Du siehst danach eine Vorschau und buchst selbst ein.</div>';
 var sm2=det.querySelector("summary");sm2.parentNode.insertBefore(d,sm2.nextSibling);
 var docs=[];
 function st(t){var e=$("pdfs");e.textContent=t;e.className="src"}
 function lib(cb){if(window.pdfjsLib){cb();return}
  var s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
  s.onload=function(){window.pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";cb()};
  s.onerror=function(){st("Die PDF-Bibliothek konnte nicht geladen werden. Bitte mit Internet verbinden und noch einmal versuchen.")};
  document.head.appendChild(s)}
 function readFile(f){return f.arrayBuffer().then(function(b){return window.pdfjsLib.getDocument({data:b}).promise}).then(function(pdf){
  var p=Promise.resolve({tokens:[],pages:[]});
  for(var n=1;n<=pdf.numPages;n++)(function(n){p=p.then(function(acc){return pdf.getPage(n).then(function(pg){return pg.getTextContent()}).then(function(tc){
   var its=tc.items.filter(function(x){return typeof x.str==="string"}).map(function(x){return {s:x.str,x:x.transform[4],y:x.transform[5]}});
   acc.pages.push(its);its.forEach(function(x){acc.tokens.push(x.s)});return acc})})})(n);
  return p})}
 $("pdfb").onclick=function(){$("pdff").click()};
 $("pdff").onchange=function(e){
  var files=[].slice.call(e.target.files||[]);if(!files.length)return;
  st("PDF wird gelesen …");
  lib(function(){
   var all=[],chain=Promise.resolve();
   files.forEach(function(f){chain=chain.then(function(){return readFile(f)}).then(function(t){all.push(parseDoc(t));all[all.length-1].n=t.tokens.length})});
   chain.then(function(){
    var items=[],dn=[],nt=0;all.forEach(function(a){nt+=a.n;items=items.concat(a.items);a.docs.forEach(function(x){if(dn.indexOf(x)<0)dn.push(x)})});
    if(!items.length){st(nt<5?"In der PDF steht kein lesbarer Text (vermutlich ein Scan oder Foto). Dafür funktioniert der Import nicht.":"Keine Positionen erkannt, obwohl Text vorhanden ist ("+nt+" Textteile). Das Layout passt nicht zu den bekannten PDFs. Schick die Datei an Perplexity, dann wird die Erkennung angepasst.");return}
    docs=dn.filter(function(x){return /^(AB|LS)/.test(x)});
    var lines=items.map(function(r){return [r.name.replace(/[|;\t]/g," -"),r.art,String(r.qty).replace(".",","),r.unit].join(" | ")});
    $("imp").value=lines.join("\n");
    var nn=$("impn");if(nn&&!nn.value)nn.value=docs.join(", ");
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
