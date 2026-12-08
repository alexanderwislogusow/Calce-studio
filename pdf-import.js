(function(){
var UN={eimer:"Gebinde",sack:"Gebinde",set:"Gebinde",rolle:"Gebinde",kit:"Gebinde",karton:"Gebinde",paket:"Gebinde",pack:"Gebinde",palette:"Gebinde",beutel:"Gebinde",kanister:"Gebinde",dose:"Gebinde",flasche:"Gebinde",gebinde:"Gebinde",stk:"Stk","stück":"Stk",kg:"kg",l:"L",lt:"L",ltr:"L","m²":"m²",qm:"m²",m2:"m²"};
var ART=/^\d{2,6}(?:-\d+)?(?:\s?[A-Za-z]{1,2})?$/,QTY=/^\d+(?:[.,]\d+)?$/,QU=/^(\d+(?:[.,]\d+)?)\s*([A-Za-zäöüÄÖÜ²]+)$/,SKIP=/abholung|versand|fracht|porto|rabatt|summe/i,UNSTART=/^(eimer|sack|rolle|set|kit|stk|stück|kg|lt|l|karton|paket|pack|palette|beutel|kanister|dose|flasche|gebinde)\b/i;
var PACK=/^(?:eimer|sack|rolle|set|karton|paket|pack|palette|beutel|kanister|dose|flasche|kit|gebinde)\b[\s\/:]*(\d+(?:[.,]\d+)?)\s*(kg|ltr|lt|l|m²|m2|qm2|qm)\b/i,NAMEPACK=/(\d+(?:[.,]\d+)?)\s*(kg|ltr|lt|l)\b/i;
function clean(t){return String(t).replace(/\s+/g," ").trim()}
function pu(u){u=u.toLowerCase();return u==="kg"?"kg":(u==="l"||u==="lt"||u==="ltr")?"L":"m²"}
function packOf(txt,re){var m=clean(txt).match(re);return m?{per:parseFloat(m[1].replace(",",".")),pu:pu(m[2])}:null}
function docNos(strs){var d=[];strs.forEach(function(t){t=clean(t);if(/^(AB|LS|RE|AN)\d{5,}$/.test(t)&&d.indexOf(t)<0)d.push(t)});return d}
function qtyAt(its,k){var s=clean(its[k].s),m=s.match(QU);
 if(m&&UN[m[2].toLowerCase()])return {q:m[1],u:UN[m[2].toLowerCase()],x:its[k].x};
 if(QTY.test(s)&&k+1<its.length&&UN[clean(its[k+1].s).toLowerCase()])return {q:s,u:UN[clean(its[k+1].s).toLowerCase()],x:its[k].x};
 return null}
function lines(page){
 var it=page.filter(function(a){return clean(a.s)}).sort(function(a,b){return b.y-a.y||a.x-b.x}),L=[];
 it.forEach(function(a){var g=L[L.length-1];if(g&&Math.abs(g.y-a.y)<=3)g.it.push(a);else L.push({y:a.y,it:[a]})});
 L.forEach(function(g){g.it.sort(function(a,b){return a.x-b.x})});return L}
function isPosRow(its){return its.length>1&&/^\d{1,3}$/.test(clean(its[0].s))&&ART.test(clean(its[1].s))}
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
  for(var j=k;j<its.length;j++){var c=qtyAt(its,j);if(c){q=c;qi=j}}
  if(!q||qi<=k)continue;
  var name=its.slice(k,qi).map(function(x){return clean(x.s)}).join(" "),nx=its[k].x,pk=null;
  var nxt=all[i+1];
  if(nxt&&all[i].y-nxt.y<=14&&nxt.it.length){
   var part=nxt.it.filter(function(x){return x.x>=nx-2&&x.x<q.x-5}).map(function(x){return clean(x.s)}).join(" ");
   var lead=clean(nxt.it[0].s);
   if(part&&part.length<=40&&!UNSTART.test(part)&&!/^\d{1,3}$/.test(lead)&&nxt.it.every(function(x){return x.x>=nx-2||!clean(x.s)}))name+=" "+part}
  for(var l=i+1;l<all.length&&l<=i+5&&!pk;l++){
   if(isPosRow(all[l].it))break;
   var tx=all[l].it.filter(function(x){return x.x>=nx-2&&x.x<q.x-5}).map(function(x){return clean(x.s)}).join(" ");
   pk=packOf(tx,PACK)}
  if(!pk&&q.u==="Gebinde")pk=packOf(name,NAMEPACK);
  var o={pos:exp,art:a.replace(/\s+/g,"").toUpperCase(),name:name,qty:parseFloat(q.q.replace(",",".")),unit:q.u};
  if(pk){o.per=pk.per;o.pu=pk.pu}
  out.push(o);exp++}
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
   if(found){var o={pos:exp,art:T[i+1].replace(/\s+/g,"").toUpperCase(),name:name.join(" "),qty:parseFloat(T[j].replace(",",".")),unit:UN[T[j+1].toLowerCase()]};
    var pk=null;for(var l=j+2;l<j+12&&l<T.length&&!pk;l++){if(T[l]===String(exp+1)&&l+1<T.length&&ART.test(T[l+1]))break;pk=packOf(T[l]+(T[l+1]&&!QU.test(T[l])?" "+T[l+1]:""),PACK)}
    if(!pk&&o.unit==="Gebinde")pk=packOf(o.name,NAMEPACK);
    if(pk){o.per=pk.per;o.pu=pk.pu}
    out.push(o);exp++;i=j+2;continue}
  }
  i++}
 return out}
function parseDoc(d){var r=parseGeo(d.pages);if(!r.length)r=parse(d.tokens);
 return {items:r.filter(function(x){return x.qty>0&&!SKIP.test(x.name)}),docs:docNos(d.tokens)}}
if(typeof module!=="undefined"){module.exports={parseDoc:parseDoc,parseGeo:parseGeo,parse:parse};return}
function $(i){return document.getElementById(i)}
function artKey(a){return String(a||"").replace(/\s+/g,"").toLowerCase()}
function whole(u){u=String(u||"").toLowerCase();return u==="gebinde"||u==="stk"}
function init(){
 var det=$("idet");if(!det||!$("imp")||$("pdfb"))return;
 var sm=det.querySelector("summary");if(sm)sm.textContent="Lieferung einbuchen (PDF oder Liste)";
 var d=document.createElement("div");d.style.cssText="margin:10px 0";
 d.innerHTML='<button class="btn" id="pdfb" type="button">PDF einlesen</button><input type="file" id="pdff" accept="application/pdf" multiple style="display:none"><div class="src" id="pdfs">Wähle die PDF von Arti Decorative. Die App liest Art.-Nr., Menge, Einheit und den Inhalt je Gebinde direkt auf dem Handy. Du siehst danach eine Vorschau und buchst selbst ein.</div>';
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
   files.forEach(function(f){chain=chain.then(function(){return readFile(f)}).then(function(t){var r=parseDoc(t);r.n=t.tokens.length;all.push(r)})});
   chain.then(function(){
    var items=[],dn=[],nt=0;all.forEach(function(a){nt+=a.n;items=items.concat(a.items);a.docs.forEach(function(x){if(dn.indexOf(x)<0)dn.push(x)})});
    if(!items.length){st(nt<5?"In der PDF steht kein lesbarer Text (vermutlich ein Scan oder Foto). Dafür funktioniert der Import nicht.":"Keine Positionen erkannt, obwohl Text vorhanden ist ("+nt+" Textteile). Das Layout passt nicht zu den bekannten PDFs. Schick die Datei an Perplexity, dann wird die Erkennung angepasst.");return}
    docs=dn.filter(function(x){return /^(AB|LS)/.test(x)});
    var lines=items.map(function(r){var u=r.unit;
     if(u==="Gebinde"){var ex=INV.find(function(i){return artKey(i.art)===artKey(r.art)&&String(i.unit).toLowerCase()==="stk"});if(ex)u="Stk"}
     return [r.name.replace(/[|;\t]/g," -"),r.art,String(r.qty).replace(".",","),u,r.per?String(r.per).replace(".",",")+" "+r.pu:""].join(" | ")});
    $("imp").value=lines.join("\n");
    var nn=$("impn");if(nn&&!nn.value)nn.value=docs.join(", ");
    det.open=true;
    try{impBuild()}catch(x){}
    var seen=[];try{seen=JSON.parse(localStorage.getItem("cs_imp_docs")||"[]")}catch(x){}
    var dup=docs.filter(function(x){return seen.indexOf(x)>=0});
    var np=items.filter(function(r){return r.per}).length;
    var msg=items.length+" Positionen aus "+(docs.join(", ")||"der PDF")+" gelesen, bei "+np+" davon mit Inhalt je Gebinde. Bitte Mengen und Artikel in der Vorschau prüfen.";
    if(docs.some(function(x){return /^AB/.test(x)}))msg+=" Hinweis: Eine Auftragsbestätigung ist noch keine Lieferung. Nur einbuchen, wenn die Ware da ist, und später nicht noch einmal per Lieferschein.";
    if(dup.length)msg+=" Achtung: "+dup.join(", ")+" wurde hier schon einmal eingebucht.";
    st(msg)
   }).catch(function(x){st("Die PDF konnte nicht gelesen werden: "+(x&&x.message||x))});
   $("pdff").value=""})};
 var b=$("impb");if(b)b.addEventListener("click",function(){var seen=[];try{seen=JSON.parse(localStorage.getItem("cs_imp_docs")||"[]")}catch(x){}
  docs.forEach(function(x){if(seen.indexOf(x)<0)seen.push(x)});try{localStorage.setItem("cs_imp_docs",JSON.stringify(seen))}catch(x){};docs=[]},true);
}
function pack(){
 if(typeof INV==="undefined"||typeof iPayload!=="function"||typeof unitF!=="function")return;
 var G=function(i){return document.getElementById(i)},PEND=null;
 var oU=unitF;
 unitF=function(it,b){var iu=String(it.unit).toLowerCase(),bu=String(b.u).toLowerCase();
  if(iu!==bu&&whole(iu)&&+it.per>0&&String(it.pu||"").toLowerCase()===bu)return +it.per;return oU(it,b)};
 if(typeof invStock==="function"&&typeof matchItem==="function"){var oS=invStock;
  invStock=function(a){var its=INV.filter(function(it){return matchItem(it,a.k)});if(!its.length)return null;
   var tot=0,found=false;its.forEach(function(it){var f=unitF(it,a);if(f){tot+=(+it.qty||0)*f;found=true}});
   if(found)return {same:true,qty:tot,other:tot,ou:a.u};return oS(a)}}
 var oP=iPayload;iPayload=function(it){var p=oP(it);p.per=+it.per||0;p.pu=it.pu||"";return p};
 if(typeof window.invRemote==="function"){var oR=window.invRemote;
  window.invRemote=function(list,first,ids){var r=oR.apply(this,arguments);
   try{(list||[]).forEach(function(c){if(c.type==="removed")return;var d=c.data||{};if(d.per===undefined)return;var it=INV.find(function(x){return x.id==c.id});if(it){it.per=+d.per||0;it.pu=String(d.pu||"")}});isave();renderInv()}catch(e){}return r}}
 if(typeof invSetAbs==="function"){var oA=invSetAbs;
  invSetAbs=function(it){if(PEND){var p=PEND.per>0?PEND.per:0;it.per=p;it.pu=p?(PEND.pu||"kg"):"";PEND=null}return oA(it)}}
 var form=G("iform");
 if(form&&!G("in_p")){var grid=form.querySelector(".mg"),w=document.createElement("div");
  w.innerHTML='<div class="mg" style="margin-top:8px"><div><label>Inhalt je Gebinde</label><input id="in_p" type="number" inputmode="decimal" step="any" placeholder="z. B. 20"></div><div><label>Inhalt in</label><select id="in_pu"><option value="kg">kg</option><option value="L">L</option><option value="m²">m²</option></select></div></div><div class="src">Bei Einheit Gebinde oder Stk: Wie viel steckt in einem Gebinde (zum Beispiel 20 kg Super Level oder 50 m² Armierungsgewebe)? Damit rechnet die App die Einkaufsliste in kg und das Lager zusammen.</div>';
  if(grid)grid.parentNode.insertBefore(w,grid.nextSibling);else form.appendChild(w)}
 if(typeof iform==="function"){var oF=iform;iform=function(it){oF(it);var p=G("in_p"),u=G("in_pu");if(p)p.value=it&&it.per?it.per:"";if(u)u.value=it&&it.pu?it.pu:"kg"}}
 var sb=G("in_s");if(sb&&sb.onclick){var oC=sb.onclick;sb.onclick=function(ev){var p=G("in_p"),u=G("in_pu");PEND={per:p?(num(p.value)||0):0,pu:u?u.value:"kg"};try{return oC.call(this,ev)}finally{PEND=null}}}
 function sizeText(per,u){return f2(per)+" "+u}
 if(typeof impParse==="function"){impParse=function(t){return t.split(/\r?\n/).map(function(l){return l.trim()}).filter(function(l){return l&&l[0]!="#"}).map(function(l){
  var p=l.split(/\s*[|;\t]\s*/);if(p.length<3)return null;var q=num(p[2]);if(!p[0]||!q||q<=0)return null;
  var r={name:p[0],art:(p[1]||"").trim(),qty:q,unit:unitN(p[3])},m=(p[4]||"").match(/^(\d+(?:[.,]\d+)?)\s*(kg|l|m²)$/i);
  if(m){r.per=num(m[1]);r.pu=pu(m[2]);
   var a=artKey(r.art);
   if(a){var c=INV.filter(function(i){return artKey(i.art)===a&&+i.per>0});
    if(c.length&&!c.some(function(i){return +i.per===r.per&&(i.pu||"")===r.pu})&&!INV.some(function(i){return artKey(i.art)===a&&!(+i.per>0)}))r.name=r.name+" ("+sizeText(r.per,r.pu)+")"}}
  return r}).filter(Boolean)}}
 if(typeof impFind==="function"){var oFind=impFind;
  impFind=function(r){var a=artKey(r.art);
   if(a){var c=INV.filter(function(i){return artKey(i.art)===a});
    if(c.length){
     if(r.per>0){var ex=c.find(function(i){return +i.per===r.per&&(i.pu||"")===r.pu});if(ex)return ex;
      var np=c.find(function(i){return !(+i.per>0)});if(np)return np;return null}
     return c[0]}}
   return oFind(r)}}
 var ib=G("impb");if(ib)ib.addEventListener("click",function(){var snap=(typeof IMP!=="undefined"?IMP:[]).slice();
  setTimeout(function(){snap.forEach(function(r){if(!(r.per>0))return;var it=impFind(r);
   if(it&&whole(it.unit)&&(+it.per!==r.per||it.pu!==r.pu)){it.per=r.per;it.pu=r.pu;invSetAbs(it)}})},60)},true);
 function annot(){var list=G("il");if(!list)return;
  [].forEach.call(list.querySelectorAll("button[data-iq]"),function(btn){var card=btn.closest(".inv");if(!card||card.querySelector(".pk"))return;
   var it=INV.find(function(x){return x.id==btn.dataset.iq});if(!it||!whole(it.unit))return;
   var has=+it.per>0;
   if(!has&&String(it.unit).toLowerCase()!=="gebinde")return;
   var tot=has?f2((+it.qty||0)*it.per)+" "+(it.pu||"kg"):"";
   var d=document.createElement("div");d.className="src pk";d.style.margin="4px 0 0";
   d.textContent=has?"Inhalt: "+tot+" gesamt ("+f2(+it.qty||0)+" × "+f2(it.per)+" "+(it.pu||"kg")+")":"Inhalt je Gebinde fehlt. Unter „Bearbeiten“ eintragen.";
   var ih=card.querySelector(".ih");if(ih)ih.parentNode.insertBefore(d,ih.nextSibling);else card.appendChild(d);
   if(has&&!btn.querySelector(".tt")){var s=document.createElement("span");s.className="tt";s.style.cssText="display:block;font-size:12px;font-weight:700;color:#3546b8;margin-top:2px";s.textContent="= "+tot;btn.appendChild(s)}})}
 if(typeof renderInv==="function"){var oRI=renderInv;renderInv=function(){var r=oRI.apply(this,arguments);try{annot()}catch(e){}return r}}
 var il=G("il");if(il&&window.MutationObserver){var busy=false,mo=new MutationObserver(function(){if(busy)return;busy=true;try{annot()}catch(e){}busy=false});mo.observe(il,{childList:true})}
 try{annot()}catch(e){}
}
function boot(){init();pack()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();
