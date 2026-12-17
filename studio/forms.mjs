import * as ed from './editor.mjs';
function forms(ed){
 const literal=s=>"("+Array.from(String(s).replace(/[^\x20-\x7e\xa0-\xff]/g,"?"),c=>{const n=c.charCodeAt(0);return /[()\\]/.test(c)?"\\"+c:n>126?"\\"+n.toString(8).padStart(3,"0"):c}).join("")+")";
 function form(id,lang="de",theme="ocean",edit={}){
  const m=ed.model(id,lang,theme);if(m.kind!=="documents")throw Error("PDF forms currently support document families only");
  ed.renderFile(id,"docx",lang,theme,edit);const d={...m,...edit};
  const W=595,H=842,ink="0.09 0.16 0.24",accent=m.colors[1].match(/../g).map(v=>(parseInt(v,16)/255).toFixed(3)).join(" ");
  const objs=[null,"", "<< /Type /Pages /Count 1 /Kids [3 0 R] >>","", "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",""];
  const fields=[],cmds=[];const text=(s,x,y,sz=11)=>cmds.push(`BT /F1 ${sz} Tf ${ink} rg 1 0 0 1 ${x} ${y} Tm ${literal(s)} Tj ET`);
  cmds.push(`${accent} rg 0 830 595 12 re f`);text("OFFICE-DRAFTS | PDF FORM",42,800,11);
  const title=d.title;for(let i=0;i<title.length;i+=42)text(title.slice(i,i+42),42,766-Math.floor(i/42)*21,17);
  for(let i=0;i<d.fields.length;i++){
   const y=670-i*100;const label=d.fields[i];for(let j=0;j<label.length;j+=65)text(label.slice(j,j+65),42,y-Math.floor(j/65)*13,11);
   const v=d.values[i]||"",widget=objs.length,appearance=widget+1;
   fields.push(widget+" 0 R");const stream=`q 1 1 1 rg 0 0 511 56 re f 0.6 0.7 0.8 RG 0.5 0.5 510 55 re S BT /F1 11 Tf 0 g 1 0 0 1 5 41 Tm ${literal(v.slice(0,82))} Tj ET Q\n`;
   objs.push(`<< /Type /Annot /Subtype /Widget /FT /Tx /T (field_${i+1}) /TU ${literal(label)} /V ${literal(v)} /DV ${literal(v)} /F 4 /Ff 4096 /MaxLen 180 /Rect [42 ${y-72} 553 ${y-16}] /P 3 0 R /DA (/F1 11 Tf 0 g) /AP << /N ${appearance} 0 R >> >>`,`<< /Type /XObject /Subtype /Form /BBox [0 0 511 56] /Resources << /Font << /F1 4 0 R >> >> /Length ${stream.length} >>\nstream\n${stream}endstream`);
  }
  text("OFFICE-DRAFTS | Save a copy after filling",42,24,9);
  const body=cmds.join("\n")+"\n";objs[5]=`<< /Length ${body.length} >>\nstream\n${body}endstream`;objs[1]=`<< /Type /Catalog /Pages 2 0 R /AcroForm << /Fields [${fields.join(" ")}] /DR << /Font << /F1 4 0 R >> >> /DA (/F1 11 Tf 0 g) /NeedAppearances false >> >>`;objs[3]=`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R /Annots [${fields.join(" ")}] >>`;
  let s="%PDF-1.4\n";const offsets=[];for(let i=1;i<objs.length;i++){offsets.push(s.length);s+=`${i} 0 obj\n${objs[i]}\nendobj\n`}const x=s.length;s+=`xref\n0 ${objs.length}\n0000000000 65535 f \n`+offsets.map(v=>String(v).padStart(10,"0")+" 00000 n \n").join("")+`trailer\n<< /Size ${objs.length} /Root 1 0 R >>\nstartxref\n${x}\n%%EOF\n`;
  return {name:id+"-"+lang+"-"+theme+"-form.pdf",bytes:Uint8Array.from(s,c=>c.charCodeAt(0))};
 }
 return {form};
}
export const {form}=forms(ed);
