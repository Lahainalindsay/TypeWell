"use client";
import {useEffect,useState} from "react";
import {careerPaths} from "./careerPaths";
type Attempt={mode:string;correct:number;total:number;seconds:number;missed:string[]};
export default function ProfessionalDashboard(){
 const [career,setCareer]=useState("");
 const [attempts,setAttempts]=useState<Attempt[]>([]);
 useEffect(()=>{const refresh=()=>{try{const c=localStorage.getItem("wpmtest.professional.career");if(c&&careerPaths.some(p=>p[0]===c))setCareer(c);const raw=JSON.parse(localStorage.getItem("wpmtest.professional.records.v1")??"[]");if(Array.isArray(raw))setAttempts(raw.filter(a=>a&&typeof a.mode==="string"&&Number.isFinite(a.correct)&&Number.isFinite(a.total)&&a.total>0&&a.correct>=0&&a.correct<=a.total&&Number.isFinite(a.seconds)&&a.seconds>0&&Array.isArray(a.missed)&&a.missed.every((m:unknown)=>typeof m==="string")).slice(-100))}catch{}};refresh();window.addEventListener("focus",refresh);window.addEventListener("professional-record-saved",refresh);return()=>{window.removeEventListener("focus",refresh);window.removeEventListener("professional-record-saved",refresh)}},[]);
 const selected=careerPaths.find(p=>p[0]===career);
 const filtered=selected?attempts.filter(a=>a.mode===selected[2]):attempts;
 const total=filtered.reduce((n,a)=>n+a.total,0),correct=filtered.reduce((n,a)=>n+a.correct,0);
 const recent=filtered.slice(-10);
 return <section id="my-performance" className="pc-lab pc-dashboard"><p className="pc-eyebrow">Your development</p><h2>My professional performance</h2><p>Local workplace record history. No account required.</p><label htmlFor="pc-career">My career focus</label><select id="pc-career" value={career} onChange={e=>{setCareer(e.target.value);try{localStorage.setItem("wpmtest.professional.career",e.target.value)}catch{}}}><option value="">All workplace tasks</option>{careerPaths.map(p=><option key={p[0]} value={p[0]}>{p[1]}</option>)}</select><div className="pc-feature-grid"><div><h3>{filtered.length}</h3><p>Full records submitted</p></div><div><h3>{total?Math.round(correct/total*100)+"%":"Not measured"}</h3><p>Combined field accuracy</p></div></div>{recent.length>0&&<><h3>Recent record accuracy</h3><ol>{recent.map((a,i)=><li key={i}>{a.mode}: {Math.round(a.correct/a.total*100)}% · {a.seconds}s <meter min={0} max={100} value={100*a.correct/a.total}/></li>)}</ol></>}<p>{selected?<a href={"/professionals/careers/"+selected[0]+"/"}>Continue {selected[1].toLowerCase()} training →</a>:<a href="#career-pathways">Choose a career pathway →</a>}</p><a href="#personalized-training">Practice weak characters →</a><p>Self-administered practice, not employer verification.</p><button type="button" onClick={()=>window.print()}>Print performance summary</button></section>
}
