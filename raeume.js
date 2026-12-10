(function(){
var FK=["sys","var","seal","sub","area","sl","abd","chips"];
var OPEN={};
function $(i){return document.getElementById(i)}
function E(s){return typeof esc==="function"?esc(s):String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function f1(x){return (Math.round((+x||0)*10)/10).toString().replace(".",",")}
function cur(){return typeof P_==="function"?P_():null}
function rid(){return Math.random().toString(36).slice(2,8)}
function clone(o){return JSON.parse(JSON.stringify(o))}
function save(){try{psave()}catch(e){}}
function VR(sys){try{return (VARS[sys]||[])}catch(e){return []}}
function wkOff(){return {on:false,area:0,sub:"put",var:"1",nass:false}}
function floorDef(P){var v=VR(P.sys||"Loft");return {id:rid(),type:"floor",n:"Boden",sys:P.sys||"Loft",var:P.var||(v[0]?v[0][0]:"1"),seal:P.seal||"p5",sub:P.sub||"est",area:0,sl:!!P.sl,abd:!!P.abd}}
function wallDef(){return {id:rid(),type:"wall",n:"Wand",coat:"un",var:"1",sub:"put",area:0,nass:false}}
function klDef(){var d=wallDef();d.n="Klimasil";d.coat="kl";d.kgr="normal";d.kpr="3729";d.ktg=false;d.ktgA=0;d.ksp="0";d.kspA=0;d.kspMm=2;d.ksc="0";d.kscN="1";return d}
function fonDef(){return {id:rid(),type:"fondo",fk:"floor",n:"Fondo",sub:"est",area:0,sl:false,abd:false}}
function isKl(it){return it.type==="wall"&&it.coat==="kl"}
function isFo(it){return it.type==="fondo"}
function cutFo(S){var k=-1;S.forEach(function(s,i){var t=s.t||"";if(/Pozzolanico/.test(t)&&!/Floor/.test(t)&&!/ffl$/.test(s.id||""))k=i});return k>=0?S.slice(0,k+1):S}
function klVar(it){
 var s="kl_"+(it.kgr||"normal"),o=[];
 if(it.kgr==="gips"&&it.kpr==="3728")o.push("pr=3728");
 if(it.ktg&&+it.ktgA>0)o.push("tg="+(+it.ktgA));
 if(it.ksp&&it.ksp!=="0"&&+it.kspA>0&&+it.kspMm>0)o.push("sp="+it.ksp+","+(+it.kspA)+","+(+it.kspMm));
 if(it.ksc&&it.ksc!=="0")o.push("sc="+it.ksc+","+(+it.kscN||1));
 return o.length?s+";"+o.join(";"):s}
function rooms(P){
 if(!P||!Array.isArray(P.rooms))return [];
 var seen={floor:false,wall:false};
 P.rooms.forEach(function(r,ri){
  if(!Array.isArray(r.items)){
   r.items=[];var c=r.cfg;
   if(c){
    if(c.fon!==false){var f=floorDef(c);FK.forEach(function(k){if(c[k]!==undefined)f[k]=c[k]});r.items.push(f)}
    var w=c.wk;if(w&&w.on){var d=wallDef();d.var=w.var||"1";d.sub=w.sub||"put";d.area=+w.area||0;d.nass=!!w.nass;r.items.push(d)}
   }else if(r.a!=null){var f2=floorDef(P);f2.area=+r.a||0;r.items.push(f2)}
   delete r.cfg;delete r.a}
  r.items.forEach(function(it){
   if(!it.id)it.id=rid();
   if(it.px===undefined){it.px=(ri===0&&!seen[it.type])?"":it.id+"_"}
   if(it.px==="")seen[it.type]=true;
   if(!it.n)it.n=isFo(it)?"Fondo":(isKl(it)?"Klimasil":(it.type==="wall"?"Wand":"Boden"))});
  if(r.px===undefined)r.px=""});
 return P.rooms}
function areaOf(it){return +it.area||0}
function floorSum(P){return rooms(P).reduce(function(s,r){return s+r.items.reduce(function(a,it){return a+(it.type==="floor"?areaOf(it):0)},0)},0)}
function wallSum(P){return rooms(P).reduce(function(s,r){return s+r.items.reduce(function(a,it){return a+(it.type==="wall"?areaOf(it):0)},0)},0)}
function sync(P){var rs=rooms(P);if(!rs.length)return;P.area=Math.round(floorSum(P)*100)/100;if(P.wk&&P.wk.on)P.wk=Object.assign({},P.wk,{on:false});P.fon=true}
function isum(it){if(isFo(it))return "Fondo "+(it.fk==="wall"?"Wand ":"Boden ")+f1(it.area)+" m²";return it.type==="wall"?(isKl(it)?"Klimasil "+f1(it.area)+" m²":"Wand "+f1(it.area)+" m² Unico"):"Boden "+f1(it.area)+" m² "+it.sys}
function rsum(r){return r.items.length?r.items.map(function(it){return it.n+" "+f1(it.area)+" m²"}).join(" · "):"noch keine Fläche"}
function seg(r,it,k,val,opts){return '<div class="seg">'+opts.map(function(o){return '<button type="button" data-rid="'+E(r.id)+'" data-iid="'+E(it.id)+'" data-k="'+k+'" data-v="'+E(o[0])+'" class="'+(String(val)===String(o[0])?"on":"")+'">'+E(o[1])+'</button>'}).join("")+'</div>'}
function chk(r,it,k,val,label){return '<label style="display:flex;gap:8px;align-items:center;font-size:14px;color:var(--t);font-weight:600;margin:10px 0 0"><input type="checkbox" data-rid="'+E(r.id)+'" data-iid="'+E(it.id)+'" data-k="'+k+'"'+(val?" checked":"")+'> '+label+'</label>'}
function numK(r,it,k,val,label,ph){return '<div class="mt"><label>'+label+'</label><input type="number" inputmode="decimal" min="0" step="0.5" data-rid="'+E(r.id)+'" data-iid="'+E(it.id)+'" data-k="'+k+'" value="'+E(val||"")+'" placeholder="'+ph+'"></div>'}
function num(r,it,val,label){return numK(r,it,"area",val,label,"m²")}
function txt(r,it,k,val,label,ph){return '<div class="mt"><label>'+label+'</label><input data-rid="'+E(r.id)+'"'+(it?' data-iid="'+E(it.id)+'"':"")+' data-k="'+k+'" value="'+E(val)+'" placeholder="'+ph+'"></div>'}
function zus(r,it){
 var h='<details class="rmz" data-open="z'+E(it.id)+'"'+(OPEN["z"+it.id]?" open":"")+' style="margin-top:12px;padding:8px 10px;border:1px solid var(--bd);border-radius:10px"><summary><b>Zusatzarbeiten</b></summary>';
 if(it.kgr==="gips")h+='<div class="mt"><label>Grundierung</label>'+seg(r,it,"kpr",it.kpr||"3729",[["3729","Wand-Primer 3729"],["3728","Wand-Primer grob 3728"]])+'</div>';
 h+=chk(r,it,"ktg",it.ktg,"Lacryl Tiefgrund 595 (weiche oder saugende Stellen)");
 if(it.ktg)h+=numK(r,it,"ktgA",it.ktgA,"Fläche mit Tiefgrund (m²)","m²");
 h+='<div class="mt"><label>Spachtelmasse</label>'+seg(r,it,"ksp",it.ksp||"0",[["0","Keine"],["1886","Silafill 1886"],["1883","Teriofill 1883"]])+'</div>';
 if(it.ksp&&it.ksp!=="0"){h+=numK(r,it,"kspA",it.kspA,"Gespachtelte Fläche (m²)","m²");h+=numK(r,it,"kspMm",it.kspMm,"Schichtdicke (mm)","mm")}
 h+='<div class="mt"><label>Schlussanstrich</label>'+seg(r,it,"ksc",it.ksc||"0",[["0","Keiner"],["1906","Profisil 1906"],["1909","Kalisil 1909"],["9009","Vitasil 9009"]])+'</div>';
 if(it.ksc&&it.ksc!=="0")h+='<div class="mt"><label>Anzahl Anstriche</label>'+seg(r,it,"kscN",it.kscN||"1",[["1","1 Anstrich"],["2","2 Anstriche"]])+'</div>';
 return h+'</details>'}
function itemBody(r,it){
 var h=txt(r,it,"n",it.n,"Name",isFo(it)?"z. B. Fondo Dusche":(it.type==="wall"?"z. B. Duschwand":"z. B. Boden"));
 if(isFo(it)){
  h+='<div class="src" style="margin:8px 0 0">Untergrundvorbereitung: alle Schritte bis einschließlich Fondo Pozzolanico. Unico oder Klimasil legst du danach als eigene Fläche an.</div>';
  h+='<div class="mt"><label>Fläche</label>'+seg(r,it,"fk",it.fk||"floor",[["floor","Boden"],["wall","Wand"]])+'</div>';
  h+='<div class="mt"><label>Untergrund</label>'+(it.fk==="wall"?seg(r,it,"sub",it.sub||"put",[["put","Verputzt / Bauplatte"],["fl","Geflieste Wand"]]):seg(r,it,"sub",it.sub||"est",[["est","Estrich / Platten"],["fl","Fliesen"]]))+'</div>';
  h+=num(r,it,it.area,"Fläche (m²)");
  if(it.fk!=="wall")h+=chk(r,it,"sl",it.sl,"Ausgleichsmasse nötig");
  h+=chk(r,it,"abd",it.abd,it.fk==="wall"?"Abdichtung nötig (Nasszelle, 2 Schichten Fondo)":"Abdichtung nötig (Nassbereich)")
 }else if(it.type==="floor"){
  h+='<div class="mt"><label>System</label>'+seg(r,it,"sys",it.sys,[["Loft","Loft"],["Unico","Unico"]])+'</div>';
  h+='<div class="mt"><label>Variante (Finish)</label>'+seg(r,it,"var",it.var,VR(it.sys).map(function(v){return [v[0],v[1]]}))+'</div>';
  if(it.sys==="Unico")h+='<div class="mt"><label>Versiegelung</label>'+seg(r,it,"seal",it.seal,[["p42","P4 + P2 (Altbestand)"],["p5","P5"]])+'</div>';
  h+='<div class="mt"><label>Untergrund</label>'+seg(r,it,"sub",it.sub,[["est","Estrich / Platten"],["fl","Fliesen"]])+'</div>';
  h+=num(r,it,it.area,"Fläche (m²)");
  h+=chk(r,it,"sl",it.sl,"Ausgleichsmasse nötig");
  h+=chk(r,it,"abd",it.abd,"Abdichtung nötig (Nassbereich)")
 }else{
  h+='<div class="mt"><label>Beschichtung</label>'+seg(r,it,"coat",isKl(it)?"kl":"un",[["un","Unico"],["kl","Klimasil"]])+'</div>';
  if(isKl(it)){
   h+='<div class="mt"><label>Untergrund</label>'+seg(r,it,"kgr",it.kgr||"normal",[["normal","Putz / Beton"],["stark","Stark saugend"],["gips","Gips / Gipskarton"]])+'</div>';
   h+=num(r,it,it.area,"Fläche (m²)");
   h+=zus(r,it)
  }else{
   h+='<div class="mt"><label>Variante (Finish)</label>'+seg(r,it,"var",it.var,VR("Unico").map(function(v){return [v[0],v[1]]}))+'</div>';
   h+='<div class="mt"><label>Untergrund</label>'+seg(r,it,"sub",it.sub,[["put","Verputzt / Bauplatte"],["fl","Geflieste Wand"]])+'</div>';
   h+=num(r,it,it.area,"Fläche (m²)");
   h+=chk(r,it,"nass",it.nass,"Abdichtung nötig (Nasszelle, 2 Schichten Fondo)")}}
 h+='<button type="button" class="btn dg sm" data-idel="'+E(it.id)+'" data-rid="'+E(r.id)+'" style="margin-top:12px">Fläche löschen</button>';
 return h}
function roomBody(r){
 var h=txt(r,null,"@n",r.n,"Raumname","z. B. Küche");
 r.items.forEach(function(it){h+='<details class="rmd" data-open="'+E(it.id)+'"'+(OPEN[it.id]?" open":"")+' style="margin-top:10px;padding:8px 10px;border:1px solid var(--bd);border-radius:10px"><summary>'+E(it.n)+' <small style="color:var(--m);font-weight:500">· '+E(isum(it))+'</small></summary>'+itemBody(r,it)+'</details>'});
 h+='<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap"><button type="button" class="btn g sm" data-iadd="fondo" data-rid="'+E(r.id)+'">+ Fondo</button><button type="button" class="btn g sm" data-iadd="floor" data-rid="'+E(r.id)+'">+ Boden</button><button type="button" class="btn g sm" data-iadd="wall" data-rid="'+E(r.id)+'">+ Wand</button><button type="button" class="btn g sm" data-iadd="klimasil" data-rid="'+E(r.id)+'">+ Klimasil</button><button type="button" class="btn dg sm" data-rdel="'+E(r.id)+'">Raum löschen</button></div>';
 return h}
function card(){
 var p=cur(),bk=$("bk_boden");if(!p||!bk)return;
 var c=$("rm_card");
 if(!c){c=document.createElement("div");c.id="rm_card";c.className="card";bk.parentNode.insertBefore(c,bk)}
 var g=bk.getAttribute("data-grp");if(g)c.setAttribute("data-grp",g);c.classList.toggle("gon",bk.classList.contains("gon"));
 var rs=rooms(p);sync(p);
 var ae=document.activeElement;if(c.contains(ae)&&ae.tagName==="INPUT"&&c.dataset.force!=="1")return;
 var h='<h2>Räume <small>'+(rs.length?rs.length+" · Boden "+f1(floorSum(p))+" m² · Wand "+f1(wallSum(p))+" m²":"optional")+'</small></h2>';
 if(!rs.length)h+='<div class="src" style="margin:0 0 10px">Mehrere Räume auf einer Baustelle? Lege Räume an und füge jedem Raum Flächen hinzu, etwa Fondo, Boden, Wand oder Duschwand. Jede Fläche hat ihre eigene Oberfläche und Einstellungen.</div>';
 rs.forEach(function(r){h+='<details class="rmd" data-open="'+E(r.id)+'"'+(OPEN[r.id]?" open":"")+' style="margin-top:10px;padding:8px 10px;border:1px solid var(--bd);border-radius:12px"><summary><b>'+E(r.n||"Raum")+'</b> <small style="color:var(--m);font-weight:500">· '+E(rsum(r))+'</small></summary>'+roomBody(r)+'</details>'});
 h+='<button type="button" class="btn g" id="rm_add" style="margin-top:12px">+ Raum hinzufügen</button>';
 c.innerHTML=h;
 ["bk_boden","bk_wand"].forEach(function(i){var e=$(i);if(e)e.style.display=rs.length?"none":""})}
function shopUI(P,S){
 var sh=$("shop");if(!sh)return;
 ["shop_seg","shop_rm"].forEach(function(i){var e=$(i);if(e)e.remove()});
 Array.prototype.forEach.call(sh.querySelectorAll(":scope > table.shop,:scope > .empty"),function(e){e.style.display=""});
 var rs=rooms(P);if(!rs.length)return;
 var sm=sh.querySelector(":scope > h2 small");
 if(sm){var t=[];if(floorSum(P))t.push("Boden "+f1(floorSum(P))+" m²");if(wallSum(P))t.push("Wand "+f1(wallSum(P))+" m²");sm.textContent="· "+(t.join(" + ")||"0 m²")+" inkl. "+f1(P.res)+" % Reserve"}
 if(typeof aggBuy!=="function")return;
 var mode="all";try{mode=localStorage.getItem("cs_shopmode")||"all"}catch(e){}
 if(["all","rooms","items"].indexOf(mode)<0)mode="all";
 var h2=sh.querySelector(":scope > h2");if(!h2)return;
 var sg=document.createElement("div");sg.id="shop_seg";sg.className="seg";sg.style.marginBottom="10px";
 sg.innerHTML=[["all","Gesamt"],["rooms","Pro Raum"],["items","Pro Fläche"]].map(function(m){return '<button type="button" data-sm="'+m[0]+'" class="'+(mode===m[0]?"on":"")+'">'+m[1]+'</button>'}).join("");
 h2.after(sg);
 if(mode==="all")return;
 function tbl(rows){return rows.length?'<table class="shop">'+rows.map(function(a){return '<tr><td>'+E(a.n)+(a.sub?'<small>'+E(a.sub)+'</small>':"")+'</td><td>'+(a.txt&&!a.n_?E(a.txt):fq(a))+'</td></tr>'}).join("")+'</table>':'<div class="empty">Keine Mengen berechenbar.</div>'}
 var html="";
 rs.forEach(function(r){
  try{
   if(mode==="rooms")html+='<div style="margin:12px 0 4px"><b>'+E(r.n||"Raum")+'</b> <small style="color:var(--m)">'+E(rsum(r))+'</small></div>'+tbl(aggBuy(S.filter(function(s){return s.room===r.id})));
   else{html+='<div style="margin:14px 0 2px"><b>'+E(r.n||"Raum")+'</b></div>';r.items.forEach(function(it){html+='<div style="margin:8px 0 4px">'+E(it.n)+' <small style="color:var(--m)">'+E(isum(it))+'</small></div>'+tbl(aggBuy(S.filter(function(s){return s.item===it.id})))})}
  }catch(e){}});
 Array.prototype.forEach.call(sh.querySelectorAll(":scope > table.shop,:scope > .empty"),function(e){e.style.display="none"});
 var d=document.createElement("div");d.id="shop_rm";d.innerHTML=html+'<div class="src">Einmalige Posten stehen in jeder Teilliste, die Gesamtliste zählt sie nur einmal.</div>';
 sg.after(d)}
function fixSys(it){var vs=VR(it.sys);if(!vs.some(function(v){return String(v[0])===String(it.var)}))it.var=vs.length?vs[0][0]:"1";if(it.sys==="Unico"&&it.seal!=="p42"&&it.seal!=="p5")it.seal="p5"}
function findR(p,id){return rooms(p).find(function(x){return x.id===id})}
function findI(r,id){return r&&r.items.find(function(x){return x.id===id})}
function again(){var c=$("rm_card");if(c)c.dataset.force="1";try{renderAuf()}catch(e){}if(c){card();c.dataset.force=""}}
function wire(){
 document.addEventListener("toggle",function(e){var d=e.target;if(d&&d.dataset&&d.dataset.open)OPEN[d.dataset.open]=d.open},true);
 document.addEventListener("click",function(e){
  var p=cur();if(!p)return;var t,r,it;
  if(e.target.closest("#rm_add")){
   var rs=rooms(p),n={id:rid(),n:"Raum "+(rs.length+1),px:"",items:[]};
   if(!rs.length){
    if(p.fon!==false&&+p.area>0){var f=floorDef(p);f.area=+p.area;f.px="";n.items.push(f)}
    if(p.wk&&p.wk.on){var w=wallDef();w.var=p.wk.var||"1";w.sub=p.wk.sub||"put";w.area=+p.wk.area||0;w.nass=!!p.wk.nass;w.px="";n.items.push(w)}}
   p.rooms=rs.concat(n);OPEN[n.id]=true;sync(p);save();again();return}
  if((t=e.target.closest("[data-iadd]"))){
   r=findR(p,t.dataset.rid);if(!r)return;
   var kind=t.dataset.iadd,ni;
   if(kind==="klimasil")ni=klDef();
   else if(kind==="fondo")ni=fonDef();
   else{
    var all=rooms(p),last=null;all.forEach(function(x){x.items.forEach(function(i2){if(i2.type===kind&&!isKl(i2))last=i2})});
    ni=last?clone(last):(kind==="wall"?wallDef():floorDef(p));
    ni.n=kind==="wall"?"Wand":"Boden";ni.coat=kind==="wall"?"un":undefined}
   ni.id=rid();ni.px=ni.id+"_";ni.area=0;
   r.items.push(ni);OPEN[r.id]=true;OPEN[ni.id]=true;sync(p);save();again();return}
  if((t=e.target.closest("[data-idel]"))){
   r=findR(p,t.dataset.rid);if(!r||!confirm("Fläche wirklich löschen?"))return;
   r.items=r.items.filter(function(x){return x.id!==t.dataset.idel});sync(p);save();again();return}
  if((t=e.target.closest("[data-rdel]"))){
   if(!confirm("Raum wirklich löschen?"))return;
   var gone=findR(p,t.dataset.rdel),left=rooms(p).filter(function(x){return x.id!==t.dataset.rdel});
   if(!left.length&&gone){
    var fl=gone.items.find(function(x){return x.type==="floor"}),wl=gone.items.find(function(x){return x.type==="wall"&&!isKl(x)});
    p.rooms=[];
    if(fl){FK.forEach(function(k){if(fl[k]!==undefined)p[k]=fl[k]});p.fon=true}else{p.fon=false;p.area=0}
    p.wk=wl?{on:true,area:+wl.area||0,sub:wl.sub,var:wl.var,nass:!!wl.nass}:wkOff()
   }else{p.rooms=left;sync(p)}
   save();again();return}
  if((t=e.target.closest("#rm_card button[data-k]"))){
   r=findR(p,t.dataset.rid);it=findI(r,t.dataset.iid);if(!it)return;
   var k=t.dataset.k,v=t.dataset.v;
   if(k==="coat"){
    var wasKl=isKl(it),dn=it.n===(wasKl?"Klimasil":"Wand");
    it.coat=v;if(v==="kl"){var d0=klDef();["kgr","kpr","ktg","ktgA","ksp","kspA","kspMm","ksc","kscN"].forEach(function(x){if(it[x]===undefined)it[x]=d0[x]});if(dn)it.n="Klimasil"}else{if(dn)it.n="Wand"}
   }else{it[k]=v;if(k==="sys")fixSys(it);if(k==="fk"&&isFo(it)){it.sub=v==="wall"?"put":"est";if(v==="wall")it.sl=false}}
   sync(p);save();again();return}
  if((t=e.target.closest("[data-sm]"))){try{localStorage.setItem("cs_shopmode",t.dataset.sm)}catch(x){}try{renderAuf()}catch(x){}}});
 document.addEventListener("change",function(e){
  var t=e.target.closest&&e.target.closest("#rm_card [data-k]");if(!t||t.tagName==="BUTTON")return;
  var p=cur();if(!p)return;var r=findR(p,t.dataset.rid);if(!r)return;
  var k=t.dataset.k;
  if(k==="@n")r.n=String(t.value).slice(0,40);
  else{var it=findI(r,t.dataset.iid);if(!it)return;
   if(k==="n")it.n=String(t.value).slice(0,40);
   else if(t.type==="checkbox")it[k]=t.checked;
   else it[k]=Math.max(0,parseFloat(String(t.value).replace(",","."))||0)}
  sync(p);save();again()})}
function wrapSteps(){
 if(typeof mkSteps!=="function")return;
 var prev=mkSteps;
 mkSteps=function(P){
  var rs=rooms(P);
  if(!rs.length)return prev.apply(this,arguments);
  sync(P);
  var out=[],self=this;
  rs.forEach(function(r){r.items.forEach(function(it){
   if(!(+it.area>0))return;
   var RP;
   if(isFo(it)){
    if(it.fk==="wall")RP=Object.assign({},P,{rooms:null,fon:false,sl:false,area:+it.area,wk:{on:true,area:+it.area,sub:it.sub==="fl"?"fl":"put",var:"1",nass:!!it.abd}});
    else RP=Object.assign({},P,{rooms:null,fon:true,wk:wkOff(),sys:"Unico",var:(VR("Unico")[0]||["1"])[0],seal:"p5",sub:it.sub==="fl"?"fl":"est",area:+it.area,sl:!!it.sl,abd:!!it.abd,chips:false})}
   else if(it.type==="wall"){var kl=isKl(it);RP=Object.assign({},P,{rooms:null,fon:false,sl:false,area:+it.area,wk:{on:true,area:+it.area,sub:kl||it.sub!=="fl"?"put":"fl",var:kl?klVar(it):(it.var||"1"),nass:kl?false:!!it.nass}})}
   else{RP=Object.assign({},P,{rooms:null,fon:true,wk:wkOff()});FK.forEach(function(k){if(it[k]!==undefined)RP[k]=it[k]})}
   var S=prev.call(self,RP);
   if(isFo(it))S=cutFo(S);
   S.forEach(function(s){s.id=it.px+s.id;s.room=r.id;s.item=it.id});
   out=out.concat(S)})});
  return out}}
function init(){
 if(typeof renderAuf!=="function"||!$("p5")||typeof mkSteps!=="function"){if((init.n=(init.n||0)+1)<40)setTimeout(init,150);return}
 wire();wrapSteps();
 var ra=window.renderAuf;
 window.renderAuf=function(){
  var r=ra.apply(this,arguments);
  try{var P=cur();if(P){var S=mkSteps(P);card();shopUI(P,S)}}catch(e){}
  return r};
 try{renderAuf()}catch(e){}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
