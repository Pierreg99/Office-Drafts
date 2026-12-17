import * as base from './engine.mjs';
function makeEditor(base){
 const {catalog,formats,generate,unzip,str,zip}=base;
 const colors={...base.palettes,forest:["173E34","247B5C","405E51","E1F1E8"],ink:["212B36","52697E","414F5C","E6EBF0"],ember:["532B25","A54C2E","654B42","F8E8DC"]};
 const fr={
 "project-brief":{title:"Fiche projet",fields:["Objectif","Périmètre","Jalons","Responsabilités","Risques","Prochaines étapes"]},
 "monthly-budget":{title:"Budget mensuel",fields:["Logement","Transport","Alimentation","Autres"],headers:["Catégorie","Budget","Réel","Écart"]},
 "project-kickoff":{title:"Lancement du projet",fields:["Objectif visé","Périmètre","Jalons","Prochaines étapes","Équipe","Calendrier"]}
 };
 const packs={fr,es:{"project-brief":{"title":"Ficha de proyecto","fields":["Objetivo","Alcance","Hitos","Responsabilidades","Riesgos","Próximos pasos"]},"monthly-budget":{"title":"Presupuesto mensual","fields":["Vivienda","Transporte","Alimentación","Otros"],"headers":["Categoría","Presupuesto","Real","Diferencia"]},"project-kickoff":{"title":"Inicio del proyecto","fields":["Objetivo","Alcance","Hitos","Próximos pasos","Equipo","Calendario"]}},it:{"project-brief":{"title":"Scheda progetto","fields":["Obiettivo","Ambito","Traguardi","Responsabilità","Rischi","Prossimi passi"]},"monthly-budget":{"title":"Bilancio mensile","fields":["Abitazione","Trasporti","Alimentazione","Altro"],"headers":["Categoria","Budget","Effettivo","Scostamento"]},"project-kickoff":{"title":"Avvio del progetto","fields":["Obiettivo","Ambito","Traguardi","Prossimi passi","Squadra","Calendario"]}}};
 const languages=id=>["de","en",...Object.keys(packs).filter(l=>packs[l][id])];
 const itemById=id=>{const x=catalog.find(v=>v.id===id);if(!x)throw Error("unknown family");return x};
 const layouts=Object.fromEntries(catalog.map((x,i)=>[x.id,{id:x.id,kind:x.kind,alignment:i%3===0?"center":"left",margin:i<100?900+12*i:1050+9*(i-100),heading:34+2*(i%7),spacing:120+10*(i%9),column:28+(i%11),numeric:19+Math.floor((i%100)/11)+(i>=100?0.25:0),slideX:i<100?500000+6000*i:450000+4500*(i-100),slideY:650000+8000*(i%13),slideGap:1550000+10000*(i%17)}]));
 const escape=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
 function model(id,lang="de",theme="ocean"){
  const item=itemById(id);if(!languages(id).includes(lang)||!Object.hasOwn(colors,theme))throw Error("unsupported language or design");
  const t=packs[lang]?packs[lang][id]:{title:item.title[lang],fields:item.fields.map(v=>v[lang]),headers:item.headers?.map(v=>v[lang])};
  return {...t,id,kind:item.kind,op:item.op,lang,theme,layout:layouts[id],colors:colors[theme],values:item.fields.map(()=>""),rows:item.kind==="spreadsheets"?item.fields.map(()=>[0,0]):[]};
 }
 function calculate(id,rows){
  const item=itemById(id);if(item.kind!=="spreadsheets"||!Array.isArray(rows)||rows.length!==4)throw Error("expected four rows");
  const data=rows.map(row=>{if(!Array.isArray(row)||row.length!==2||row.some(v=>typeof v!=="number"||!Number.isFinite(v)||Math.abs(v)>1e12))throw Error("invalid number");const [a,b]=row;const v=item.op==="mul"?a*b:item.op==="add"?a+b:a-b;return [a,b,v]});
  const totals=item.id==="kpi-target"?null:[item.op==="mul"?null:data.reduce((a,r)=>a+r[0],0),item.op==="mul"?null:data.reduce((a,r)=>a+r[1],0),data.reduce((a,r)=>a+r[2],0)];
  return {data,totals};
 }
 function renderFile(id,ext,lang="de",theme="ocean",edit={}){
  const m=model(id,lang,theme), item=itemById(id), oldLang=packs[lang]?"en":lang;
  if(!formats[item.kind].includes(ext))throw Error("format");
  const title=edit.title===undefined?m.title:edit.title;
  const fields=edit.fields===undefined?m.fields:edit.fields,values=edit.values===undefined?m.values:edit.values;
  const valid=(v,max)=>typeof v==="string"&&v.length<=max&&!/[\u0000-\u001f\u007f]/.test(v);
  if(!valid(title,100)||!title.trim()||!Array.isArray(fields)||fields.length!==m.fields.length||fields.some(v=>!valid(v,70)||!v.trim())||!Array.isArray(values)||values.length!==fields.length||values.some(v=>!valid(v,180)))throw Error("invalid editor content");
  const g=generate(id,ext,oldLang,"ocean"),parts=unzip(g.bytes), out={};
  const calc=item.kind==="spreadsheets"?calculate(id,edit.rows??m.rows):null;
  const L=m.layout;
  // Replace only complete text nodes; never touch relationship URLs or formula syntax.
  const substitutions=new Map([[escape(item.title[oldLang]),escape(title)]]);
  item.fields.forEach((v,i)=>{substitutions.set(escape(v[oldLang]),escape(fields[i]));substitutions.set(escape("["+v[oldLang]+"]"),escape(values[i]||"["+fields[i]+"]"))});
  if(item.headers&&packs[lang])item.headers.forEach((v,i)=>substitutions.set(escape(v.en),escape(m.headers[i])));
  if(lang==="fr")for(const [a,b] of [["Total","Total"],["Name: [Name]     Date: [YYYY-MM-DD]","Nom : [Nom]     Date : [AAAA-MM-JJ]"],["Name: [Name]   Date: [YYYY-MM-DD]","Nom : [Nom]   Date : [AAAA-MM-JJ]"]])substitutions.set(escape(a),escape(b));
  if(item.kind==="presentations")for(const i of [0,2])substitutions.set(escape(item.fields[i][oldLang]+" · "+item.fields[i+1][oldLang]),escape(fields[i]+" · "+fields[i+1]));
  for(const [name,bytes] of Object.entries(parts)){
   if(!name.endsWith(".xml")){out[name]=bytes;continue}
   let s=str(bytes);
   if(name==="word/document.xml"||name==="content.xml"||name==="xl/worksheets/sheet1.xml"||/^ppt\/slides\/slide\d+\.xml$/.test(name)){
    s=s.replace(/>([^<>]+)</g,(all,t)=>substitutions.has(t)?">"+substitutions.get(t)+"<":all);
    if(item.kind==="documents"){
     let ix=0;s=s.replace(/>\[(?:Hier eintragen|Enter here)\]</g,()=>">"+escape(values[ix++]||(({fr:"[À compléter]",es:"[Completar]",it:"[Compilare]",de:"[Hier eintragen]"}[lang]||"[Enter here]")))+"<");
    }
   }
   if(name==="word/document.xml"){
    s=s.replace(/w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134"/,`w:pgMar w:top="${L.margin}" w:right="${L.margin}" w:bottom="${L.margin}" w:left="${L.margin}"`);
    s=s.replaceAll('w:after="180"',`w:after="${L.spacing}"`).replaceAll('w:val="44"',`w:val="${L.heading}"`);
    if(L.alignment==="center")s=s.replace("</w:pPr>","<w:jc w:val=\"center\"/></w:pPr>");
   }
   if(name==="styles.xml"&&item.kind==="documents"){
    const margin=(L.margin/567).toFixed(3);
    s=s.replaceAll('fo:margin="1.5cm"',`fo:margin="${margin}cm"`);
   }
   if(name==="content.xml"&&item.kind==="documents"){
    s=s.replaceAll('fo:margin-bottom="0.22cm"',`fo:margin-bottom="${(L.spacing/567).toFixed(3)}cm"`).replaceAll('fo:font-size="24pt"',`fo:font-size="${L.heading/2}pt"`);
    if(L.alignment==="center")s=s.replace('<style:paragraph-properties ','<style:paragraph-properties fo:text-align="center" ');
   }
   if(name==="xl/worksheets/sheet1.xml"&&calc){
    s=s.replace('width="32"',`width="${L.column-6}"`).replace('width="23"',`width="${L.numeric-7}"`).replace("<dimension ","<sheetPr><pageSetUpPr fitToPage=\"1\"/></sheetPr><dimension ").replace("</worksheet>",'<pageMargins left="0.3" right="0.3" top="0.5" bottom="0.5" header="0.2" footer="0.2"/><pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="1"/></worksheet>');
    for(let i=0;i<4;i++)for(let j=0;j<3;j++){const cell="BCD"[j]+(i+4);s=s.replace(new RegExp('(<c r="'+cell+'"[^>]*>.*?<v>)[^<]*(</v></c>)'),(_,a,b)=>a+calc.data[i][j]+b)}
    if(calc.totals)for(let j=0;j<3;j++)if(calc.totals[j]!==null){const cell="BCD"[j]+"8";s=s.replace(new RegExp('(<c r="'+cell+'"[^>]*>.*?<v>)[^<]*(</v></c>)'),(_,a,b)=>a+calc.totals[j]+b)}
   }
   if(name==="content.xml"&&calc){
    s=s.replace('style:column-width="6.8cm"',`style:column-width="${(L.column*.16).toFixed(2)}cm"`).replace('style:column-width="4.3cm"',`style:column-width="${(L.numeric*.14).toFixed(2)}cm"`).replace(/table:name="[^"]*"/,`table:name="${escape(title)}"`);
    let row=-1;
    s=s.replace(/<table:table-row>.*?<\/table:table-row>/g,block=>{row++;const vals=row>=1&&row<=4?calc.data[row-1]:row===5?calc.totals:null;if(!vals)return block;let col=0;return block.replace(/<table:table-cell\b[^>]*?\/>|<table:table-cell\b[^>]*>.*?<\/table:table-cell>/g,cell=>{const index=col++;if(index===0||vals[index-1]===null)return cell;return cell.replace(/office:value="[^"]*"/,`office:value="${vals[index-1]}"`).replace(/<text:p>[^<]*<\/text:p>/,`<text:p>${vals[index-1]}</text:p>`)})});
   }
   if(/^ppt\/slides\/slide\d+\.xml$/.test(name)){
    let k=0;s=s.replace(/<a:off x="685800" y="\d+"\/>/g,()=>`<a:off x="${L.slideX}" y="${L.slideY+L.slideGap*k++}"/>`).replaceAll('sz="3400"',`sz="${L.heading*90}"`);
   }
   if(name==="content.xml"&&item.kind==="presentations"){
    let k=0;s=s.replace(/svg:x="1.5cm" svg:y="(?:2|7|10)cm"/g,()=>`svg:x="${(L.slideX/360000).toFixed(2)}cm" svg:y="${((L.slideY+L.slideGap*(k++%3))/360000).toFixed(2)}cm"`).replaceAll('fo:font-size="28pt"',`fo:font-size="${L.heading*.8}pt"`);
   }
   base.palettes.ocean.forEach((c,i)=>{s=s.split(c).join(colors[theme][i])});
   out[name]=s;
  }
  return {name:id+"-"+lang+"-"+theme+"-edited."+ext,bytes:zip(out)};
 }
 function favorites(storage){
  let ids=[];try{const v=JSON.parse(storage.getItem("office-drafts:favorites:v1")||"[]");if(Array.isArray(v))ids=v.filter(id=>catalog.some(x=>x.id===id))}catch{}
  const set=new Set(ids);return {has:id=>set.has(id),list:()=>[...set],toggle(id){itemById(id);set.has(id)?set.delete(id):set.add(id);let saved=true;try{storage.setItem("office-drafts:favorites:v1",JSON.stringify([...set]))}catch{saved=false}return saved}};
 }
 return {colors,languages,layouts,model,calculate,renderFile,favorites};
}
export const {colors,languages,layouts,model,calculate,renderFile,favorites}=makeEditor(base);
