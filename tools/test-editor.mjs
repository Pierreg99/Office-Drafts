import * as base from '../studio/engine.mjs';
import * as ed from '../studio/editor.mjs';
function checks(base,ed){
 const assert=(v,m)=>{if(!v)throw Error(m)};
 const {catalog,formats,unzip,str}=base;let packages=0,localized=0;
 assert(Object.keys(ed.layouts).length===100,"layout count");
 const signatures=new Set();
 for(const x of catalog){const l=ed.layouts[x.id];const sig=x.kind==="documents"?[l.margin,l.spacing,l.heading,l.alignment]:x.kind==="spreadsheets"?[l.column,l.numeric]:[l.slideX,l.slideY,l.slideGap,l.heading];signatures.add(x.kind+JSON.stringify(sig));
 for(const ext of formats[x.kind])for(const theme of Object.keys(ed.colors)){
  const m=ed.model(x.id,"de",theme);
  const f=ed.renderFile(x.id,ext,"de",theme,{title:"Test & "+x.title.de,fields:m.fields,values:m.fields.map((_,i)=>"Test <"+i+">"),...(x.kind==="spreadsheets"?{rows:[[7,2],[8,3],[9,4],[10,5]]}:{})});
  const p=unzip(f.bytes);const xml=Object.entries(p).filter(([n])=>n.endsWith(".xml")).map(([,v])=>str(v)).join(" ");
  assert(xml.includes(ed.colors[theme][0]),"palette "+x.id);if(x.kind!=="spreadsheets"||ext.startsWith("xl"))assert(xml.includes("Test &amp;"),"title "+x.id+" "+ext);
  if(x.kind==="documents")assert(xml.includes("Test &lt;0&gt;"),"edited document "+x.id);
  if(x.kind==="presentations")assert(xml.includes("Test &lt;0&gt;"),"edited slide "+x.id);
  if(x.kind==="spreadsheets"){const c=ed.calculate(x.id,[[7,2],[8,3],[9,4],[10,5]]).data[0][2];assert(ext.startsWith("xl")?xml.includes("<v>"+c+"</v>"):xml.includes('office:value="'+c+'"'),"cached result "+x.id)}
  if(x.kind==="spreadsheets"){const r=ed.calculate(x.id,[[7,2],[8,3],[9,4],[10,5]]);if(r.totals){const s=ext.startsWith("xl")?str(p["xl/worksheets/sheet1.xml"]):str(p["content.xml"]);const total=r.totals[2];if(ext.startsWith("xl"))assert(new RegExp('<c r="D8"[^>]*><f>[^<]+</f><v>'+total+'</v>').test(s),"cached XLSX total");else assert(new RegExp('office:value="'+total+'" table:formula="of:=SUM\\(\\[\\.D2:\\.D5\\]\\)"').test(s),"cached ODF total "+x.id)}}
  packages++;
 }
 if(ed.languages(x.id).includes("fr"))for(const ext of formats[x.kind]){const m=ed.model(x.id,"fr","forest"),f=ed.renderFile(x.id,ext,"fr","forest"),xml=Object.entries(unzip(f.bytes)).filter(([n])=>n.endsWith(".xml")).map(([,v])=>str(v)).join(" ");for(const field of m.fields)assert(xml.includes(field),"French "+x.id);localized++}
 }
 assert(signatures.size===100,"distinct geometry");
 for(const [id,expected] of [["monthly-budget",5],["invoice-items",14],["expense-tracker",9]])assert(ed.calculate(id,[[7,2],[8,3],[9,4],[10,5]]).data[0][2]===expected,"math");
 assert(ed.calculate("invoice-items",[[7,2],[8,3],[9,4],[10,5]]).totals[0]===null,"unit sum");
 const map=new Map(),storage={getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v)};ed.favorites(storage).toggle("cv");assert(ed.favorites(storage).has("cv"),"persistence");ed.favorites(storage).toggle("cv");assert(!ed.favorites(storage).has("cv"),"unfavorite");
 let rejected=false;try{ed.renderFile("cv","docx","de","ocean",{title:"\u0000"})}catch{rejected=true}assert(rejected,"invalid text");
 return {geometry:signatures.size,editedPackages:packages,frenchPackages:localized,calculationCases:3,favoriteChecks:2};
}
console.log(JSON.stringify(checks(base,ed),null,2));
