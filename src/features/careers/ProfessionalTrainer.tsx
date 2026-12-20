"use client";
import { useEffect, useState } from "react";
import { loadProgress } from "../../storage/progress";
import type { Keystroke } from "../../engine/types";
import { buildProfessionalDrill, professionalWeakKeys, scoreProfessionalDrill, type DrillMode } from "./professionalDrills";

export default function ProfessionalTrainer() {
  const [strokes,setStrokes]=useState<Keystroke[]>([]);
  const [mode,setMode]=useState<DrillMode>("office");
  const [variation,setVariation]=useState(0);
  const [entered,setEntered]=useState("");
  const [checked,setChecked]=useState(false);
  const [focus,setFocus]=useState<string[]>([]);
  useEffect(()=>{setStrokes(loadProgress().strokes)},[]);
  const weak=professionalWeakKeys(strokes,mode);
  const keys=focus.length?focus:weak.map(k=>k.key);
  const target=buildProfessionalDrill(mode,keys,variation);
  const result=scoreProfessionalDrill(target,entered);
  function reset(){setEntered("");setChecked(false);}
  return <div className="professional-trainer">
    <label htmlFor="professional-mode">Practice focus</label>
    <select id="professional-mode" value={mode} onChange={e=>{setMode(e.target.value as DrillMode);setFocus([]);reset()}}>
      <option value="office">Business correspondence</option><option value="records">Alphanumeric records</option><option value="numeric">Numeric and 10-key patterns</option>
    </select>
    <p>{keys.length ? "Target characters: "+keys.join(" · ") : "No repeated weak keys detected in your saved history yet. Start with this baseline drill, or take an employment typing test first."}</p>
    <p className="professional-drill-source" aria-label="Text to copy">{target}</p>
    <label htmlFor="professional-drill">Copy the text exactly, including line breaks</label>
    <textarea id="professional-drill" rows={5} value={entered} onChange={e=>{setEntered(e.target.value);setChecked(false)}} spellCheck={false} autoCapitalize="off" autoCorrect="off" />
    <div className="professional-hero-actions"><button type="button" disabled={!entered.length} onClick={()=>setChecked(true)}>Check accuracy</button><button type="button" onClick={()=>{setVariation(v=>v+1);reset()}}>New exercise</button></div>
    {checked && <div role="status"><h3>{result.accuracy}% exact-position accuracy</h3><p>{result.correct} of {result.total} expected characters matched. {result.complete?"":"Finish the exercise for a complete score."}</p>{result.misses.length>0&&<><p>Missed positions: {result.misses.map(m=>m.key===" "?"space":m.key).join(", ")}</p><button type="button" onClick={()=>{setFocus(result.misses.map(m=>m.key).filter(k=>mode==="numeric"?/^[0-9.]$/.test(k):/^\S$/.test(k)).slice(0,5));setVariation(v=>v+1);reset()}}>Practice these mistakes</button></>}</div>}
    <p><a href="/typing-test-for-employment/">Take a timed employment assessment</a> · <a href="/practice/weak-keys/">Open the existing weak-key trainer</a></p>
  </div>;
}
