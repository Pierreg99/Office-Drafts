import * as base from '../studio/engine.mjs';
import * as ed from '../studio/editor.mjs';
import * as api from '../studio/pdf.mjs';
function testPDF(base,ed,api){
 let count=0,pages=0;
 for(const x of base.catalog)for(const lang of ed.languages(x.id))for(const theme of Object.keys(ed.colors)){
 const f=api.pdf(x.id,lang,theme);const s=Array.from(f.bytes,c=>String.fromCharCode(c)).join("");if(!s.startsWith("%PDF-1.4\n")||!s.endsWith("%%EOF\n"))throw Error("PDF header");
 const offset=Number(s.match(/startxref\n(\d+)\n/)[1]);if(s.slice(offset,offset+4)!=="xref")throw Error("xref");
 const rows=s.slice(offset).split("\n"),n=Number(rows[1].split(" ")[1]);for(let i=1;i<n;i++){const o=Number(rows[i+2].split(" ")[0]);if(!s.slice(o).startsWith(i+" 0 obj\n"))throw Error("object offset")}
 if(x.kind==="presentations"&&f.pages!==3)throw Error("slide count");count++;pages+=f.pages
 }
 return {pdfVariants:count,pdfPages:pages};
}
console.log(JSON.stringify(testPDF(base,ed,api),null,2));
