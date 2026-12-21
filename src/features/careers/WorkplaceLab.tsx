"use client";
import {useEffect,useId,useState} from "react";
import {getWorkplaceRecord,recordCounts,scoreRecord,type WorkplaceMode} from "./workplaceRecords";
const labels: Record<WorkplaceMode,string>={invoices:"Invoice processing",appointments:"Medical administration",inventory:"Inventory management",support:"Customer support",administration:"Office administration",legal:"Legal document indexing",virtual:"Virtual assistant tasks",transcription:"Transcript formatting (copy practice)"};
type Attempt={mode:WorkplaceMode;correct:number;total:number;seconds:number;missed:string[]};
const storageKey="wpmtest.professional.records.v1";
function readHistory(): Attempt[] {
 try {
  const raw: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
  if (Array.isArray(raw)) return raw.filter((a):a is Attempt=>a&&Object.hasOwn(labels,a.mode)&&Number.isFinite(a.correct)&&Number.isFinite(a.total)&&a.total>0&&a.correct>=0&&a.correct<=a.total&&Number.isFinite(a.seconds)&&a.seconds>0&&Array.isArray(a.missed)&&a.missed.every((m:unknown)=>typeof m==="string")).slice(-100);
 } catch {}
 return [];
}
export default function WorkplaceLab({initialMode="invoices"}:{initialMode?:WorkplaceMode}){
 const id = useId();
 const [mode,setMode]=useState<WorkplaceMode>(initialMode);
 const [index,setIndex]=useState(0);
 const [entries,setEntries]=useState<Record<string,string>>({});
 const [start,setStart]=useState<number|null>(null);
 const [elapsed,setElapsed]=useState<number|null>(null);
 const [retry,setRetry]=useState<string[]|null>(null);
 const [history,setHistory]=useState<Attempt[]>([]);
 useEffect(()=>{setHistory(readHistory())},[]);
 const fields=getWorkplaceRecord(mode,index);
 const active=retry?fields.filter(([key])=>retry.includes(key)):fields;
 const score=scoreRecord(active,entries);
 const completedFields = active.filter(([key]) => Boolean(entries[key])).length;
 const attempts=history.filter(a=>a.mode===mode);
 const last=attempts.at(-1);
 const weak=Object.entries(attempts.reduce<Record<string,number>>((acc,a)=>{for(const key of a.missed)acc[key]=(acc[key]??0)+1;return acc},{})).sort((a,b)=>b[1]-a[1]).slice(0,3);
 function reset(){setEntries({});setStart(null);setElapsed(null);setRetry(null)}
 function submit(){if(start===null||elapsed!==null)return;const seconds=Math.max(1,Math.round((Date.now()-start)/1000));setElapsed(seconds);if(!retry){const next=[...readHistory(),{mode,correct:score.correct,total:score.total,seconds,missed:score.missed}].slice(-100);setHistory(next);try{localStorage.setItem(storageKey,JSON.stringify(next));window.dispatchEvent(new Event("professional-record-saved"))}catch{}}}
 return <div className="pc-lab-shell">
 <div className="pc-tool-bar"><div><label htmlFor={id+"-mode"}>Choose a workplace task</label>
 <select id={id+"-mode"} value={mode} onChange={e=>{setMode(e.target.value as WorkplaceMode);setIndex(0);reset()}}>{Object.entries(labels).map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></div>
 <div className="pc-tool-status"><strong>{completedFields} / {active.length} fields filled</strong><span>{elapsed !== null ? `${elapsed}s elapsed` : start === null ? "Timer starts when you type" : "Timing in progress"}</span></div></div>
 <div className="pc-lab-grid"><section className="pc-source"><h3>Source document</h3><p>Fictional training record · {index+1}{retry?" · targeted retry":""}</p><dl>{active.map(([key,value])=><div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl></section>
 <form onSubmit={e=>{e.preventDefault();submit()}}><h3>Enter the record</h3>{active.map(([key,value],i)=><div key={key}><label htmlFor={id+"-field-"+i}>{key}</label><input id={id+"-field-"+i} value={entries[key]??""} disabled={elapsed!==null} autoComplete="off" spellCheck={false} autoCorrect="off" autoCapitalize="off" onChange={e=>{if(start===null)setStart(Date.now());setEntries(old=>({...old,[key]:e.target.value}))}}/>{elapsed!==null&&<p className="pc-field-feedback" data-correct={entries[key]===value}>{entries[key]===value?"Correct":"Expected: "+value}</p>}</div>)}<button className="pc-button pc-primary" type="submit" disabled={start===null||elapsed!==null}>Submit record</button></form></div>
 {elapsed!==null&&<section className="pc-feedback" aria-live="polite"><h3 className="pc-score">{Math.round(score.accuracy*10)/10}% field accuracy</h3><p>{score.correct} of {score.total} fields correct · {elapsed} seconds from first edit · {Math.round(score.correct*60/elapsed)} correct fields/min</p>{score.missed.length>0&&<button type="button" className="pc-button pc-secondary" onClick={()=>{setRetry(score.missed);setEntries({});setStart(null);setElapsed(null)}}>Retry missed fields</button>}</section>}
 <button type="button" onClick={()=>{setIndex(i=>(i+1)%recordCounts[mode]);reset()}}>Next record</button>
 <section className="pc-feedback"><h3>My workplace performance</h3><p>Full-record attempts only. Saved on this browser, not an employer-verified assessment.</p>{last?<><p>{attempts.length} saved attempts · Latest accuracy: {Math.round(100*last.correct/last.total)}% · {last.seconds}s</p><p>Average field accuracy: {Math.round(100*attempts.reduce((n,a)=>n+a.correct,0)/attempts.reduce((n,a)=>n+a.total,0))}%</p>{weak.length>0&&<p>Recommended focus: {weak.map(([key,count])=>key+" ("+count+" missed)").join(", ")}</p>}</>:<p>Complete a full record to start your skill profile.</p>}<a href="/professionals/#personalized-training">Practice weak characters</a></section>
 </div>
}
