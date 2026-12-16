import {mkdirSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {catalog} from '../studio/engine.mjs';
import {languages} from '../studio/editor.mjs';
import {pdf} from '../studio/pdf.mjs';
const [dest='pdf-templates',lang='de',theme='ocean']=process.argv.slice(2);
const root=resolve(dest);mkdirSync(root,{recursive:true});
let count=0;for(const item of catalog){if(!languages(item.id).includes(lang))continue;const f=pdf(item.id,lang,theme);writeFileSync(resolve(root,f.name),f.bytes,{flag:'wx'});count++}console.log(count+' PDFs exported');
