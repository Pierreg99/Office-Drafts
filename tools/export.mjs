import {mkdirSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {catalog,formats,generate,bundle} from '../studio/engine.mjs';
const [dest='dist',lang='de',theme='ocean']=process.argv.slice(2);
const root=resolve(dest);mkdirSync(root,{recursive:true});
for(const item of catalog)for(const ext of formats[item.kind]){const f=generate(item.id,ext,lang,theme);writeFileSync(resolve(root,f.name),f.bytes)}
for(const kind of Object.keys(formats))writeFileSync(resolve(root,kind+'-'+lang+'-'+theme+'.zip'),bundle(catalog.filter(x=>x.kind===kind).map(x=>x.id),lang,theme));
console.log('400 individual files + 3 category ZIPs generated');
