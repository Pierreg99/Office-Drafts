import * as base from '../studio/engine.mjs';
import * as ed from '../studio/editor.mjs';
import * as fm from '../studio/forms.mjs';
function testForms(base,ed,fm){let count=0;for(const item of base.catalog.filter(x=>x.kind==="documents"))for(const lang of ed.languages(item.id))for(const theme of Object.keys(ed.colors)){const f=fm.form(item.id,lang,theme),s=Array.from(f.bytes,c=>String.fromCharCode(c)).join("");if((s.match(/\/Subtype \/Widget /g)||[]).length!==6||!s.includes("/AcroForm")||!s.endsWith("%%EOF\n"))throw Error("form");const offset=Number(s.match(/startxref\n(\d+)\n/)[1]);const lines=s.slice(offset).split("\n"),n=Number(lines[1].split(" ")[1]);if(lines[0]!=="xref")throw Error("xref");for(let i=1;i<n;i++)if(!s.slice(Number(lines[i+2].split(" ")[0])).startsWith(i+" 0 obj\n"))throw Error("offset");count++}return count}
console.log(JSON.stringify({formVariants:testForms(base,ed,fm)}));
