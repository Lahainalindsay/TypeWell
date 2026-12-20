"use client";

import { useEffect, useRef, useState } from "react";
import type { Keystroke } from "../../engine/types";
import {professionalDiagnostics} from "./professionalDiagnostics";
import { loadProgress } from "../../storage/progress";
import {
  buildProfessionalDrill,
  professionalDrillInputLimit,
  professionalWeakKeys,
  scoreProfessionalDrill,
  type DrillMode,
} from "./professionalDrills";

export default function ProfessionalTrainer() {
  const input = useRef<HTMLTextAreaElement>(null);
  const [assessmentKeys,setAssessmentKeys]=useState<string[]>([]);
  const [strokes, setStrokes] = useState<Keystroke[]>([]);
  const [mode, setMode] = useState<DrillMode>("office");
  const [variation, setVariation] = useState(0);
  const [entered, setEntered] = useState("");
  const [result, setResult] = useState<ReturnType<typeof scoreProfessionalDrill> | null>(null);
  const [retryKeys, setRetryKeys] = useState<string[]>([]);
  const [minutes,setMinutes]=useState(3);
  const [deadline,setDeadline]=useState<number|null>(null);
  const [remaining,setRemaining]=useState(0);
  const [rounds,setRounds]=useState<{correct:number;total:number;extra:number}[]>([]);
  const [finished,setFinished]=useState(false);
  const [started,setStarted]=useState<number|null>(null);
  useEffect(()=>{
    if(deadline===null)return;
    const tick=()=>{const left=Math.max(0,Math.ceil((deadline-Date.now())/1000));setRemaining(left);if(!left){setFinished(true);setDeadline(null)}};
    tick();const timer=window.setInterval(tick,250);return ()=>window.clearInterval(timer);
  },[deadline]);

  useEffect(() => {
    const progress=loadProgress();
    setStrokes(progress.strokes);
    setAssessmentKeys([...new Set(progress.sessions.filter(s=>s.professionalFields||s.comparison?.category==="Numeric keypad").slice(-10).reverse().flatMap(s=>(s.weakKeys??[]).map(k=>k.key)))].filter(k=>/^[!-~]$/.test(k)));
  }, []);

  const diagnostics=professionalDiagnostics(strokes);
  const keys = retryKeys.length ? retryKeys : [...new Set([...assessmentKeys,...professionalWeakKeys(strokes, mode).map(item => item.key),...diagnostics.slow.map(x=>x.key),...diagnostics.combinations.flatMap(x=>Array.from(x.key))])].filter(key=>mode!=="numeric"||/^[0-9.]$/.test(key)).slice(0,5);
  // A late history load should never change an exercise after typing has begun.
  const [activeTarget, setActiveTarget] = useState<string | null>(null);
  const target = activeTarget ?? buildProfessionalDrill(mode, keys, variation);

  function reset() {
    setDeadline(null);setFinished(false);setRounds([]);setStarted(null);setRemaining(0);
    setEntered("");
    setActiveTarget(null);
    setResult(null);
  }

  function nextExercise(keys: string[]) {
    setRetryKeys(keys);
    setVariation(value => value + 1);
    reset();
    input.current?.focus();
  }

  return (
    <div className="professional-trainer">
      <label htmlFor="professional-duration">Workout duration</label><select id="professional-duration" value={minutes} disabled={deadline!==null} onChange={e=>setMinutes(Number(e.target.value))}>{[1,3,5,10].map(n=><option key={n} value={n}>{n} minute{n===1?"":"s"}</option>)}</select><button type="button" disabled={deadline!==null} onClick={()=>{reset();const now=Date.now();setStarted(now);setDeadline(now+minutes*60000);setRemaining(minutes*60);input.current?.focus()}}>Start timed workout</button><p role="status">{deadline!==null?remaining+" seconds remaining":finished?"Workout finished":"Untimed practice also available"}</p>
      <label htmlFor="professional-mode">Practice focus</label>
      <select id="professional-mode" disabled={deadline!==null} value={mode} onChange={event => {
        setMode(event.target.value as DrillMode);
        setRetryKeys([]);
        setVariation(0);
        reset();
      }}>
        <option value="office">Business correspondence</option>
        <option value="records">Alphanumeric records</option>
        <option value="numeric">Numeric and 10-key patterns</option>
      </select>
      <p>{keys.length
        ? <>{retryKeys.length ? "Target characters from this exercise" : "Target characters from saved typing history"}{" "}<strong>{keys.join(" · ")}</strong></>
        : "Start with a baseline drill. Saved typing history and mistakes from this exercise can help personalize the next one."}</p>
      <details><summary>Measured typing patterns</summary><p>Slow correct keys (at least five adjacent samples): {diagnostics.slow.map(x=>x.key+" "+x.ms+" ms").join(", ")||"Not enough data"}</p><p>Error-prone combinations (at least three attempts): {diagnostics.combinations.map(x=>x.key+" "+x.errors+"/"+x.attempts).join(", ")||"Not enough data"}</p></details>
      <p id="professional-drill-source" className="professional-drill-source">{target}</p>
      <label htmlFor="professional-drill">Copy the text exactly, including line breaks</label>
      <textarea
        ref={input}
        id="professional-drill"
        aria-describedby="professional-drill-source"
        rows={5}
        disabled={finished}
        maxLength={professionalDrillInputLimit}
        value={entered}
        onChange={event => {
          setActiveTarget(target);
          setEntered(event.target.value);
          setResult(null);
        }}
        spellCheck={false}
        autoCapitalize="off"
        autoComplete="off"
        autoCorrect="off"
      />
      <div className="professional-hero-actions">
        <button type="button" disabled={!entered.length||finished} onClick={() => {const score=scoreProfessionalDrill(target,entered,mode);setResult(score);if(deadline!==null){setRounds(old=>[...old,score]);setRetryKeys(score.misses.slice(0,5).map(x=>x.key));setVariation(v=>v+1);setActiveTarget(null);setEntered("");input.current?.focus()}}}>{deadline!==null?"Submit round and continue":"Check accuracy"}</button>
        <button type="button" disabled={deadline!==null} onClick={() => nextExercise(retryKeys)}>New exercise</button>
      </div>
      <div role="status" aria-atomic="true">
        {result && <>
          <h3>{result.accuracy}% copy accuracy</h3>
          <p>{result.correct} correct out of {result.total + result.extra} characters, counting the full source and any extra characters typed.</p>
          <p>{result.omitted} missing · {result.incorrect} incorrect · {result.extra} extra</p>
          {result.misses.length > 0 && <p>Characters to practice {result.misses.map(({ key, errors }) => `${key} (${errors})`).join(", ")}</p>}
        </>}
      </div>
      {finished && started!==null && <section className="pc-feedback"><h3>Workout report</h3><p>{rounds.length} submitted rounds · {rounds.reduce((n,r)=>n+r.correct,0)} correct characters</p><p>Submitted-round accuracy: {rounds.length?Math.round(1000*rounds.reduce((n,r)=>n+r.correct,0)/Math.max(1,rounds.reduce((n,r)=>n+r.total+r.extra,0)))/10+"%":"Not measured"}</p><p>Unsubmitted text is excluded. Self-administered practice, not an employer-verified assessment.</p><button type="button" onClick={()=>window.print()}>Print workout report</button></section>}
      {deadline===null && !finished && result && result.misses.length > 0 && <div>
        <button type="button" onClick={() => nextExercise(result.misses.slice(0, 5).map(item => item.key))}>Practice these mistakes</button>
      </div>}
      <p><a href="/typing-test-for-employment/">Take a timed employment assessment</a> · <a href="/practice/weak-keys/">Open the general weak-key trainer</a></p>
    </div>
  );
}
