import {mkdirSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {renderFile} from '../studio/editor.mjs';
import {pdf} from '../studio/pdf.mjs';
const root=resolve(process.argv[2]||'native-samples');mkdirSync(root,{recursive:true});
for(const f of [
 renderFile("monthly-budget","xlsx","de","forest",{rows:[[100,80],[50,15],[20,12],[30,7]]}),
 renderFile("invoice-items","ods","en","ink",{rows:[[7,2],[8,3],[9,4],[10,5]]}),
 renderFile("business-letter","docx","de","ember",{title:"Testbrief",values:["Absender A","Empfänger B","Anfrage","Testinhalt","31.12.2026","Mit freundlichen Grüßen"]}),
 pdf("project-brief","fr","forest")
]){writeFileSync(resolve(root,f.name),f.bytes,{flag:'wx'});console.log(f.name)}
