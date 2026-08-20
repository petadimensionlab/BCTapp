import React, {useMemo, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ChevronLeft, ChevronRight, Info, Search, X} from 'lucide-react';
import './styles.css';

type Raw = {moa?: Array<Record<string, unknown>>; bct?: Array<Record<string, unknown>>; cell?: Array<Record<string, unknown>>};
type Item = {id:string; name:string; description?:string};
type Cell = {id:string; moaId:string; bctId:string; status:string; title:string; description?:string};
const raw = (await import('./data.json')).default as Raw;
const items = (value: Array<Record<string,unknown>>|undefined, prefix:string): Item[] => (value ?? []).map((x,i)=>({id:String(x.id ?? x[`${prefix}Id`] ?? `${prefix}-${i+1}`), name:String(x.name ?? x.title ?? `${prefix} ${i+1}`), description:typeof x.description==='string'?x.description:undefined}));
const moas = items(raw.moa,'moa'); const bcts = items(raw.bct,'bct');
const cells: Cell[] = (raw.cell ?? []).map((x,i)=>({id:String(x.id ?? x.cellId ?? i), moaId:String(x.moaId ?? x.moa_id ?? x.moa ?? ''), bctId:String(x.bctId ?? x.bct_id ?? x.bct ?? ''), status:String((x.cellStatus as Record<string,unknown>|undefined)?.name ?? x.status ?? 'Unknown'), title:String(x.title ?? x.name ?? 'Technique detail'), description:typeof x.description==='string'?x.description:undefined}));
const byCellId = new Map(cells.map(c=>[c.id,c]));
const cellAt=(rowIndex:number,colIndex:number)=>byCellId.get(String(301 + rowIndex*26 + colIndex*26));
type StatusClass = 'linked'|'non-link'|'absence'|'inconclusive'|'inconclusive-error';
const statusClass = (status:string): StatusClass => {const s=status.toLowerCase(); if(s==='link'||s==='linked') return 'linked'; if(s==='non-link'||s==='non link') return 'non-link'; if(s==='absence of evidence'||s==='absence') return 'absence'; if(s.includes('error')) return 'inconclusive-error'; return 'inconclusive'};
function App(){
 const [rows,setRows]=useState<Set<string>>(new Set()),[cols,setCols]=useState<Set<string>>(new Set()),[hide,setHide]=useState(false),[query,setQuery]=useState(''),[selected,setSelected]=useState<Cell|null>(null),[moa,setMoa]=useState<Item|null>(null);
 const visibleRows=useMemo(()=>bcts.filter(b=>!query||b.name.toLowerCase().includes(query.toLowerCase())).filter(b=>rows.size===0||rows.has(b.id)),[query,rows]);
 const visibleCols=useMemo(()=>moas.filter(m=>cols.size===0||cols.has(m.id)),[cols]);
 const columnOffset=cols.size ? Math.min(...moas.filter(m=>cols.has(m.id)).map(m=>moas.indexOf(m))) : 0;
 const toggle=(set:Set<string>, id:string, setter:(v:Set<string>)=>void)=>{const n=new Set(set); if(n.has(id)) n.delete(id); else n.add(id); setter(n)};
 return <div className="app"><header><div className="brand">THEORY <span>&</span> TECHNIQUE TOOL</div><nav><a>About</a><a>Resources</a><button className="outline">Methodology</button></nav></header>
 <main><section className="hero"><p className="eyebrow">BEHAVIOUR CHANGE TECHNIQUES</p><h1>Theory & Technique Tool</h1><p className="lede">Explore the relationship between behaviour change theories and techniques through an interactive evidence map.</p></section>
 <section className="toolbar"><label className="search"><Search size={16}/><input aria-label="Search BCTs" placeholder="Search techniques" value={query} onChange={e=>setQuery(e.target.value)}/></label><span className="count">{rows.size} rows · {cols.size} columns selected</span><button onClick={()=>setHide(!hide)}>{hide?'Show all':'Hide unselected'}</button><button onClick={()=>{setRows(new Set());setCols(new Set());setHide(false)}}>Clear selection</button></section>
 <section className="matrix-wrap"><div className="matrix" style={{'--cols':visibleCols.length,'--column-offset':columnOffset} as React.CSSProperties}><div className="corner">BCT / MoA</div>{visibleCols.map(m=><button type="button" className={cols.has(m.id)?'axis active':'axis'} title={m.description} onClick={()=>toggle(cols,m.id,setCols)} key={m.id}><span>+</span>{m.name}</button>)}{visibleRows.map(b=><React.Fragment key={b.id}><button type="button" className={rows.has(b.id)?'row axis active':'row axis'} onClick={()=>toggle(rows,b.id,setRows)}><span>+</span>{b.name}</button>{visibleCols.map(m=>{const c=cellAt(bcts.indexOf(b),moas.indexOf(m)); if(hide && c && !rows.has(b.id)&&!cols.has(m.id)) return <div className="cell empty" key={m.id}/>; return <button type="button" aria-label={`${b.name} / ${m.name}`} title={c?`${c.title}: ${c.description??'No description available'}`:'No data available'} className={`cell ${c?statusClass(c.status):'empty'}`} key={m.id} onClick={()=>c&&setSelected(c)}>{c ? c.status : ''}</button>})}</React.Fragment>)}</div></section>
 <div className="legend"><b>Legend</b><span><i className="linked"/>Link</span><span><i className="non-link"/>Non-Link</span><span><i className="absence"/>Absence of Evidence</span><span><i className="inconclusive"/>Inconclusive</span><span><i className="inconclusive-error"/>Inconclusive error</span></div>
 <section className="note"><Info size={18}/><p><strong>How to use this tool</strong><br/>Select rows and columns to focus the map. Select any coloured cell to explore the supporting details.</p></section></main><footer>Built for transparent behaviour change research · <a>View methodology</a></footer>
 {selected&&<div className="modal-backdrop" onClick={()=>setSelected(null)}><article className="modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setSelected(null)}><X/></button><p className="eyebrow">CELL DETAIL</p><h2>{selected.title}</h2><p>{selected.description??'No supporting description found.'}</p><div className="modal-actions"><button onClick={()=>setSelected(cells[Math.max(0,cells.indexOf(selected)-1)]??selected)}><ChevronLeft/> Previous</button><button onClick={()=>setSelected(cells[Math.min(cells.length-1,cells.indexOf(selected)+1)]??selected)}>Next <ChevronRight/></button></div></article></div>}
 {moa&&<div className="modal-backdrop" onClick={()=>setMoa(null)}><article className="modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setMoa(null)}><X/></button><p className="eyebrow">THEORY DETAIL</p><h2>{moa.name}</h2><p>{moa.description??'No links found.'}</p></article></div>}</div>;
}
createRoot(document.getElementById('root')!).render(<App/>);
