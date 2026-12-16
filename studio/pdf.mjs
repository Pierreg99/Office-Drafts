import * as ed from './editor.mjs';
function makePdf(ed) {
 const latin=s=>String(s).replace(/[–—]/g,"-").replace(/…/g,"...").replace(/·/g," / ").replace(/[^\x20-\x7e\xa0-\xff]/g,"?");
 const literal=s=>"("+Array.from(latin(s),ch=>{const n=ch.charCodeAt(0);return ch==="("||ch===")"||ch==="\\"?"\\"+ch:n>126?"\\"+n.toString(8).padStart(3,"0"):ch}).join("")+")";
 const rgb=c=>[0,2,4].map(i=>(parseInt(c.slice(i,i+2),16)/255).toFixed(3)).join(" ");
 function pdf(id,lang="de",theme="ocean",edit={}){
  const m=ed.model(id,lang,theme),data={...m,...edit};
  ed.renderFile(id,{documents:"docx",spreadsheets:"xlsx",presentations:"pptx"}[m.kind],lang,theme,edit);
  const W=m.kind==="presentations"?842:595,H=m.kind==="presentations"?473:842;
  const [ink,accent,muted,light]=m.colors.map(rgb),x=42,wide=W-84;
  const pages=[];let cmds=[],y=H-62;
  const text=(s,x,y,sz=11,bold=false,col=ink)=>cmds.push(`BT /${bold?"F2":"F1"} ${sz} Tf ${col} rg 1 0 0 1 ${x} ${y} Tm ${literal(s)} Tj ET`);
  const rect=(x,y,w,h,c)=>cmds.push(`${c} rg ${x} ${y} ${w} ${h} re f`);
  const lines=(value,sz,width)=>{const max=Math.max(8,Math.floor(width/(sz*.78))),out=[];let row="";for(const word of latin(value).split(/\s+/)){for(let i=0;i<word.length||i===0;i+=max){const part=word.slice(i,i+max);if(row&&row.length+part.length+1>max){out.push(row);row=""}row+=(row?" ":"")+part;if(i+max<word.length){out.push(row);row=""}}}if(row||!out.length)out.push(row);return out};
  function begin(title){cmds=[];y=H-62;rect(0,H-8,W,8,accent);text("OFFICE-DRAFTS",x,H-32,10,true,accent);for(const l of lines(title,24,wide)){text(l,x,y,24,true);y-=29}y-=12}
  function end(){text("OFFICE-DRAFTS | "+id+" | "+(pages.length+1),x,24,8,false,muted);pages.push(cmds.join("\n")+"\n")}
  function write(value,sz=11,bold=false,col=ink){for(const l of lines(value,sz,wide)){if(y<52){end();begin(data.title)}text(l,x,y,sz,bold,col);y-=sz+6}}
  if(m.kind==="documents"){begin(data.title);data.fields.forEach((v,i)=>{if(y<120){end();begin(data.title)}write(v,13,true,accent);write(data.values[i]||(lang==="fr"?"[À compléter]":lang==="de"?"[Hier eintragen]":"[Enter here]"),11,false,muted);y-=12});end()}
  else if(m.kind==="spreadsheets"){
   begin(data.title);const result=ed.calculate(id,data.rows),widths=[wide*.37,wide*.21,wide*.21,wide*.21],starts=[x,x+widths[0],x+widths[0]+widths[1],x+widths[0]+widths[1]+widths[2]];
   function row(values,header=false,total=false){const content=values.map((v,i)=>lines(v===null?"":String(v),10,widths[i]-12));const height=Math.max(...content.map(a=>a.length))*15+12;if(y-height<40){end();begin(data.title)}rect(x,y-height+6,wide,height,header?accent:total?light:"0.97 0.97 0.97");content.forEach((a,i)=>a.forEach((s,j)=>text(s,starts[i]+6,y-j*15-8,10,header||total,header?"1 1 1":ink)));y-=height+3}
   row(m.headers,true);data.fields.forEach((v,i)=>row([v,...result.data[i]]));if(result.totals)row([lang==="de"?"Gesamt":"Total",...result.totals],false,true);end();
  }else{for(const pair of [[4,5],[0,1],[2,3]]){begin(pair[0]===4?data.title:pair.map(i=>data.fields[i]).join(" / "));for(const i of pair){write(data.fields[i],17,true,accent);write(data.values[i]||"["+data.fields[i]+"]",15,false,muted);y-=15}end()}}
  const objs=[null,"<< /Type /Catalog /Pages 2 0 R >>",null,"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>"];
  const refs=[];for(const stream of pages){const page=objs.length,content=page+1;refs.push(page+" 0 R");objs.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${content} 0 R >>`,`<< /Length ${stream.length} >>\nstream\n${stream}endstream`)}
  objs[2]=`<< /Type /Pages /Count ${pages.length} /Kids [${refs.join(" ")}] >>`;
  let result="%PDF-1.4\n";const offsets=[0];for(let i=1;i<objs.length;i++){offsets.push(result.length);result+=`${i} 0 obj\n${objs[i]}\nendobj\n`}
  const xref=result.length;result+=`xref\n0 ${objs.length}\n0000000000 65535 f \n`+offsets.slice(1).map(v=>String(v).padStart(10,"0")+" 00000 n \n").join("")+`trailer\n<< /Size ${objs.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return {name:id+"-"+lang+"-"+theme+".pdf",bytes:Uint8Array.from(result,c=>c.charCodeAt(0)),pages:pages.length};
 }
 return {pdf};
}
export const {pdf}=makePdf(ed);
