import {catalog,formats,generate,select,bundle} from './engine.mjs';
const $=id=>document.getElementById(id);
const state={selected:new Set(),active:catalog[0].id};
const node=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
const options=()=>({lang:$('lang').value,theme:$('theme').value,platform:$('platform').value});
const visible=()=>select($('search').value,$('kind').value,$('lang').value);
function allowed(item){const p=options().platform;return formats[item.kind].filter((_,i)=>p==='all'||p==='office'&&i<2||p==='google'&&i===0||p==='odf'&&i>=2)}
function download(name,bytes){const url=URL.createObjectURL(new Blob([bytes],{type:name.endsWith('.zip')?'application/zip':'application/octet-stream'}));const a=node('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);$('status').textContent=name+' erstellt / created'}
function single(item,ext){try{const {lang,theme}=options();const f=generate(item.id,ext,lang,theme);download(f.name,f.bytes)}catch(e){$('status').textContent=e.message}}
function zip(ids){try{const {lang,theme,platform}=options();download('office-drafts-'+lang+'-'+theme+'-'+platform+'.zip',bundle(ids,lang,theme,platform))}catch(e){$('status').textContent=e.message}}
function preview(){const item=catalog.find(x=>x.id===state.active);const {lang,theme}=options(),p=$('preview');p.replaceChildren(node('h2','Vorschau / Preview'));if(!item)return;
 const paper=node('div',undefined,'paper '+theme);paper.append(node('h3',item.title[lang]));
 if(item.kind==='spreadsheets'){const table=node('table'),h=node('tr');item.headers.forEach(v=>h.append(node('th',v[lang])));table.append(h);for(const field of item.fields){const row=node('tr');[field[lang],'0','0','0'].forEach(v=>row.append(node('td',v)));table.append(row)}paper.append(table,node('p','D = B '+({diff:'−',mul:'×',add:'+'}[item.op])+' C'))}
 else item.fields.forEach(v=>paper.append(node('p',v[lang]+' — […]')));
 p.append(paper,node('p','Inhaltsvorschau / Content preview'));
 const actions=node('div',undefined,'formats');for(const ext of allowed(item)){const b=node('button',ext.toUpperCase(),'download');b.onclick=()=>single(item,ext);actions.append(b)}p.append(actions);
}
function render(){const items=visible(),{lang}=options(),cards=$('cards');cards.replaceChildren();if(!items.some(x=>x.id===state.active))state.active=items[0]?.id;for(const item of items){const card=node('article',undefined,'template');card.append(node('small',item.kind),node('h2',item.title[lang]));const check=node('input');check.type='checkbox';check.checked=state.selected.has(item.id);const label=node('label');label.append(check,document.createTextNode('ZIP-Auswahl'));check.onchange=()=>{check.checked?state.selected.add(item.id):state.selected.delete(item.id);updateCount()};const view=node('button','Vorschau / Preview');view.setAttribute('aria-pressed',String(item.id===state.active));view.onclick=()=>{state.active=item.id;render();$('preview').scrollIntoView({block:'nearest'})};card.append(label,view);const buttons=node('div',undefined,'formats');for(const ext of allowed(item)){const b=node('button',ext.toUpperCase());b.onclick=()=>single(item,ext);buttons.append(b)}card.append(buttons);cards.append(card)}updateCount();preview()}
function updateCount(){$('count').textContent=visible().length+' / '+catalog.length+' · '+state.selected.size+' ausgewählt';$('zip').disabled=!state.selected.size;$('all').disabled=!visible().length}
for(const id of ['search','kind','lang','theme','platform'])$(id).addEventListener(id==='search'?'input':'change',render);
$('zip').onclick=()=>zip([...state.selected]);$('all').onclick=()=>zip(visible().map(x=>x.id));render();
