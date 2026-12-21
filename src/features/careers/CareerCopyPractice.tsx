"use client";
import {useState} from "react";
import {careerPassage,type Difficulty} from "./careerPassages";
import {scoreProfessionalDrill} from "./professionalDrills";
import type {WorkplaceMode} from "./workplaceRecords";
export default function CareerCopyPractice({mode}:{mode:WorkplaceMode}){
 const [difficulty,setDifficulty]=useState<Difficulty>("beginner"),[index,setIndex]=useState(0),[entered,setEntered]=useState(""),[result,setResult]=useState<ReturnType<typeof scoreProfessionalDrill>|null>(null);
 const target=careerPassage(mode,difficulty,index);
 function reset(){setEntered("");setResult(null)}
 return <section className="pc-copy-panel"><h2>Career-specific typing practice</h2><label htmlFor="career-difficulty">Difficulty</label><select id="career-difficulty" value={difficulty} onChange={e=>{setDifficulty(e.target.value as Difficulty);reset()}}><option value="beginner">Beginner · single sentence</option><option value="intermediate">Intermediate · three sentences</option><option value="advanced">Advanced · longer copy with mixed identifiers</option></select><p id="career-copy-source" className="professional-drill-source">{target}</p><label htmlFor="career-copy">Copy the passage exactly</label><textarea id="career-copy" aria-describedby="career-copy-source" rows={5} value={entered} maxLength={1000} spellCheck={false} autoCorrect="off" autoCapitalize="off" onChange={e=>{setEntered(e.target.value);setResult(null)}}/><div className="professional-hero-actions"><button className="pc-button pc-primary" type="button" disabled={!entered} onClick={()=>setResult(scoreProfessionalDrill(target,entered))}>Check copy accuracy</button><button type="button" onClick={()=>{setIndex(i=>i+1);reset()}}>Next passage</button></div>{result&&<div className="pc-feedback" role="status"><h3>{result.accuracy}% copy accuracy</h3><p>{result.correct} correct characters; {result.omitted} omitted; {result.incorrect} incorrect; {result.extra} extra.</p>{result.misses.length>0&&<p>Practice: {result.misses.map(m=>m.key).join(", ")}</p>}<a href="/professionals/#personalized-training">Open adaptive training</a></div>}</section>
}
