import * as api from '../studio/engine.mjs';
function runChecks(api){
 const {catalog,formats,generate,select,bundle,unzip,str,palettes}=api;
 const assert=(v,m)=>{if(!v)throw Error(m)};
 const xmlCheck=s=>{const stack=[];let roots=0;for(const tag of s.match(/<[^>]+>/g)||[]){if(tag.startsWith("<?")||tag.startsWith("<!"))continue;const m=tag.match(/^<(\/?)([\w:.-]+)/);assert(m,"xml tag");if(m[1])assert(stack.pop()===m[2],"xml close "+m[2]);else{if(!stack.length)roots++;if(!tag.endsWith("/>"))stack.push(m[2])}}assert(stack.length===0&&roots===1,"xml balance")};
 const normalize=s=>{const a=[];for(const k of s.split("/")){if(k==="."||k==="")continue;if(k===".."){assert(a.length,"traversal");a.pop()}else a.push(k)}return a.join("/")};
 const mime={odt:"text",ott:"text-template",ods:"spreadsheet",ots:"spreadsheet-template",odp:"presentation",otp:"presentation-template"},oo={docx:"wordprocessingml.document",dotx:"wordprocessingml.template",xlsx:"spreadsheetml.sheet",xltx:"spreadsheetml.template",pptx:"presentationml.presentation",potx:"presentationml.template"};
 let count=0,sheets=0;const keys=new Set();
 assert(catalog.length===200&&new Set(catalog.map(x=>x.id)).size===200,"catalog");
 for(const item of catalog)for(const lang of ["de","en"])for(const theme of ["ocean","plum"])for(const ext of formats[item.kind]){
  const f=generate(item.id,ext,lang,theme),p=unzip(f.bytes);assert(!keys.has(f.name),"duplicate");keys.add(f.name);
  const xml=Object.entries(p).filter(([n])=>n.endsWith(".xml")).map(([,v])=>str(v)).join(" ");
  for(const [name,value] of Object.entries(p)){assert(!/vbaProject/i.test(name),"macro");if(name.endsWith(".xml")||name.endsWith(".rels"))xmlCheck(str(value));if(name.endsWith(".rels")){const s=str(value);assert(!s.includes('TargetMode="External"'),"external");const base=name.split("/").slice(0,-2).join("/");for(const m of s.matchAll(/ Target="([^"]+)"/g))assert(normalize(base+"/"+m[1]) in p,"relationship")}}
  if(mime[ext]){assert(Object.keys(p)[0]==="mimetype"&&str(p.mimetype)==="application/vnd.oasis.opendocument."+mime[ext],"ODF mime");assert(str(p["META-INF/manifest.xml"]).includes('manifest:media-type="'+str(p.mimetype)+'"'),"manifest")}
  else assert(str(p["[Content_Types].xml"]).includes("application/vnd.openxmlformats-officedocument."+oo[ext]+".main+xml"),"OOXML mime");
  for(const field of item.fields)assert(xml.includes(field[lang].replace(/&/g,"&amp;")),"missing "+item.id+" "+field[lang]+" "+ext);
  assert(xml.includes(palettes[theme][0]),"palette");
  if(item.kind==="spreadsheets"){const op={diff:"-",add:"+",mul:"*"}[item.op],xlsx=ext.startsWith("xl");const fs=xlsx?[...str(p["xl/worksheets/sheet1.xml"]).matchAll(/<f>(.*?)<\/f>/g)].map(m=>m[1]):[...str(p["content.xml"]).matchAll(/table:formula="([^"]+)"/g)].map(m=>m[1]);const expect=Array.from({length:4},(_,i)=>xlsx?"B"+(i+4)+op+"C"+(i+4):"of:=[.B"+(i+2)+"]"+op+"[.C"+(i+2)+"]");for(const c of item.id==="kpi-target"?[]:item.op==="mul"?["D"]:["B","C","D"])expect.push(xlsx?"SUM("+c+"4:"+c+"7)":"of:=SUM([."+c+"2:."+c+"5])");assert(JSON.stringify(fs)===JSON.stringify(expect),"formula "+item.id+" "+ext+" "+JSON.stringify(fs));sheets++}
  count++;
 }
 assert(select("Lebenslauf").length===1,"search");assert(select("","documents").length===80,"documents");
 for(const [platform,size] of [["google",2],["office",4],["odf",4],["all",8]])assert(Object.keys(unzip(bundle(["project-brief","monthly-budget"],"de","ocean",platform))).length===size,"bundle "+platform);
 for(const args of [["bad","docx"],["project-brief","xlsx"],["project-brief","docx","xx"],["project-brief","docx","de","bad"]]){let rejected=false;try{generate(...args)}catch{rejected=true}assert(rejected,"invalid input")}
 const a=generate("project-brief","docx").bytes,b=generate("project-brief","docx").bytes;assert(a.length===b.length&&a.every((v,i)=>v===b[i]),"determinism");
 return {packages:count,spreadsheetFormulaSets:sheets,bundleModes:4,invalidInputs:4,determinism:1,searchChecks:2};
}
console.log(JSON.stringify(runChecks(api),null,2));
