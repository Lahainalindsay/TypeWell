"use client";
import {useState} from "react";
import {workplaceRecords,scoreRecord,type WorkplaceMode} from "./workplaceRecords";
const labels: Record<WorkplaceMode,string>={invoices:"Invoice processing",appointments:"Medical administration",inventory:"Inventory management",support:"Customer support"};
export default function WorkplaceLab(){
 const [mode,setMode]=useState<WorkplaceMode>("invoices");
 const [index,setIndex]=useState(0);
 const [entries,setEntries]=useState<Record<string,string>>({});
 const [start,setStart]=useState<number|null>(null);
 const [elapsed,setElapsed]=useState<number|null>(null);
 const [retry,setRetry]=useState<string[]|null>(null);
 const fields=Object.entries(workplaceRecords[mode][index%workplaceRecords[mode].length]);
 const active=retry?fields.filter(([key])=>retry.includes(key)):fields;
 const score=scoreRecord(active,entries);
 function reset(){setEntries({});setStart(null);setElapsed(null);setRetry(null)}
 return <div className="pc-lab-shell">
 <label htmlFor="pc-mode">Choose a workplace task</label>
 <select id="pc-mode" value={mode} onChange={e=>{setMode(e.target.value as WorkplaceMode);setIndex(0);reset()}}>{Object.entries(labels).map(([key,label])=><option key={key} value={key}>{label}</option>)}</select>
 <div className="pc-lab-grid"><section className="pc-source"><h3>Source document</h3><p>Fictional training record · {index%workplaceRecords[mode].length+1}</p><dl>{active.map(([key,value])=><div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl></section>
 <form onSubmit={e=>{e.preventDefault();if(start!==null)setElapsed(Math.max(1,Math.round((Date.now()-start)/1000)))}}><h3>Enter the record</h3>{active.map(([key,value],i)=><div key={key}><label htmlFor={"pc-field-"+i}>{key}</label><input id={"pc-field-"+i} value={entries[key]??""} disabled={elapsed!==null} autoComplete="off" spellCheck={false} autoCapitalize="off" onChange={e=>{if(start===null)setStart(Date.now());setEntries(old=>({...old,[key]:e.target.value}))}}/>{elapsed!==null&&<p className="pc-field-feedback">{entries[key]===value?"Correct":"Expected: "+value}</p>}</div>)}<button type="submit" disabled={start===null||elapsed!==null}>Submit record</button></form></div>
 {elapsed!==null&&<section className="pc-feedback" aria-live="polite"><h3>{score.accuracy}% field accuracy</h3><p>{score.correct} of {score.total} fields correct · {elapsed} seconds</p>{score.missed.length>0&&<button type="button" onClick={()=>{setRetry(score.missed);setEntries({});setStart(null);setElapsed(null)}}>Retry missed fields</button>}</section>}
 <button type="button" onClick={()=>{setIndex(i=>i+1);reset()}}>Next record</button>
 </div>
}
