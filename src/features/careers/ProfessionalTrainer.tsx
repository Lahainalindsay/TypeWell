"use client";

import { useEffect, useRef, useState } from "react";
import { readWorkout } from "./workoutLink";
import { flushSync } from "react-dom";
import type { Keystroke } from "../../engine/types";
import { printProfessionalReport } from "./printReport";
import {professionalDiagnostics} from "./professionalDiagnostics";
import { loadHistory } from "../transcription/history";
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
  const [linkedKeys, setLinkedKeys] = useState<string[] | null>(null);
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
    const workout = readWorkout(window.location.search);
    if (workout) {
      setMode(workout.mode);
      setLinkedKeys(workout.keys);
      setMinutes(5);
    }
    const progress=loadProgress();
    setStrokes(progress.strokes);
    setAssessmentKeys([...new Set([...progress.sessions.slice(-15).reverse().flatMap(session =>
      Array.isArray(session.weakKeys) ? session.weakKeys.flatMap(key =>
        typeof key?.key === "string" && /^[!-~]$/.test(key.key) && key.errors > 0 ? [key.key] : [],
      ) : [],
    ), ...loadHistory().filter(attempt => !attempt.assisted && !attempt.pasted).slice(-3).flatMap(attempt => attempt.professionalKeys ?? [])])]);
  }, []);

  const diagnostics=professionalDiagnostics(strokes);
  const keys = (retryKeys.length ? retryKeys : linkedKeys ?? [...new Set([...assessmentKeys,...professionalWeakKeys(strokes, mode).map(item => item.key),...diagnostics.slow.map(x=>x.key),...diagnostics.combinations.flatMap(x=>Array.from(x.key))])]).filter(key=>mode!=="numeric"||/^[0-9.]$/.test(key)).slice(0,5);
  // A late history load should never change an exercise after typing has begun.
  const [activeTarget, setActiveTarget] = useState<string | null>(null);
  const target = activeTarget ?? buildProfessionalDrill(mode, keys, variation);

  const partial = finished && entered.length ? scoreProfessionalDrill(target, entered, mode) : null;
  const reported = partial ? [...rounds, partial] : rounds;
  const correct = reported.reduce((sum, round) => sum + round.correct, 0);
  const total = reported.reduce((sum, round) => sum + round.total + round.extra, 0);

  function reset() {
    setDeadline(null);setFinished(false);setRounds([]);setStarted(null);setRemaining(0);
    setEntered("");
    setActiveTarget(null);
    setResult(null);
  }

  function focusExercise() {
    // A finished workout disables the textarea. Re-enable it before focusing
    // within the same click so touch browsers can open their keyboard.
    if (finished) flushSync(reset);
    else reset();
    input.current?.focus();
  }

  function nextExercise(keys: string[]) {
    setRetryKeys(keys);
    setVariation(value => value + 1);
    focusExercise();
  }

  function startWorkout() {
    focusExercise();
    setDeadline(Date.now() + minutes * 60000);
    setStarted(Date.now());
    setRemaining(minutes * 60);
  }

  return (
    <div className="professional-trainer">
      <div className="pc-tool-bar pc-workout-controls"><div><label htmlFor="professional-duration">Workout duration</label><select id="professional-duration" value={minutes} disabled={deadline!==null} onChange={e=>setMinutes(Number(e.target.value))}>{[1,3,5,10].map(n=><option key={n} value={n}>{n} minute{n===1?"":"s"}</option>)}</select></div><button className="pc-button pc-primary" type="button" disabled={deadline!==null} onClick={startWorkout}>Start timed workout</button><p className="pc-tool-status" role="status">{deadline!==null?remaining+" seconds remaining":finished?"Workout finished":"Untimed practice also available"}</p></div>
      <label htmlFor="professional-mode">Practice focus</label>
      <select id="professional-mode" disabled={deadline!==null} value={mode} onChange={event => {
        setMode(event.target.value as DrillMode);
        setRetryKeys([]);
        setLinkedKeys(null);
        setVariation(0);
        reset();
      }}>
        <option value="office">Business correspondence</option>
        <option value="records">Alphanumeric records</option>
        <option value="numeric">Numeric and 10-key patterns</option>
      </select>
      <p className="pc-callout">{keys.length
        ? <>{retryKeys.length ? "Target characters from this exercise" : linkedKeys ? "Target characters from your assessment" : "Target characters from saved typing history"}{" "}<strong>{keys.join(" · ")}</strong></>
        : "Start with a baseline drill. Saved typing history and mistakes from this exercise can help personalize the next one."}</p>
      <details><summary>Measured typing patterns</summary><p>Slow correct keys (at least five adjacent samples): {diagnostics.slow.map(x=>x.key+" "+x.ms+" ms").join(", ")||"Not enough data"}</p><p>Error-prone combinations (at least three attempts): {diagnostics.combinations.map(x=>x.key+" "+x.errors+"/"+x.attempts).join(", ")||"Not enough data"}</p></details>
      <h3 className="pc-source-label">Copy passage</h3>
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
          if (deadline !== null && Date.now() >= deadline) return;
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
        <button className="pc-button pc-primary" type="button" disabled={!entered.length||finished} onClick={() => {if (deadline !== null && Date.now() >= deadline) return; const score=scoreProfessionalDrill(target,entered,mode);setResult(score);if(deadline!==null){setRounds(old=>[...old,score]);setRetryKeys(score.misses.slice(0,5).map(x=>x.key));setVariation(v=>v+1);setActiveTarget(null);setEntered("");input.current?.focus()}}}>{deadline!==null?"Submit round and continue":"Check accuracy"}</button>
        {deadline !== null
          ? <button type="button" onClick={reset}>Reset workout</button>
          : <button type="button" onClick={() => nextExercise(partial?.misses.slice(0, 5).map(item => item.key) ?? retryKeys)}>New exercise</button>}
      </div>
      <div className={result ? "pc-feedback" : undefined} role="status" aria-atomic="true">
        {result && <>
          <h3 className="pc-score">{result.accuracy}% copy accuracy</h3>
          <p>{result.correct} correct out of {result.total + result.extra} characters, counting the full source and any extra characters typed.</p>
          <p>{result.omitted} missing · {result.incorrect} incorrect · {result.extra} extra</p>
          {result.misses.length > 0 && <p>Characters to practice {result.misses.map(({ key, errors }) => `${key} (${errors})`).join(", ")}</p>}
        </>}
      </div>
      {finished && started!==null && <section id="professional-workout-report" className="pc-feedback"><h3>Workout report</h3><p>{rounds.length} submitted rounds{partial ? " and one partial round" : ""} · {correct} correct characters</p><p>Copy accuracy: {total ? Math.round(1000 * correct / total) / 10 + "%" : "Not measured"}</p><p>Accuracy includes the full source for each scored round. This is a self-administered practice result.</p><button type="button" onClick={() => printProfessionalReport(document.getElementById("professional-workout-report"))}>Print workout report</button></section>}
      {deadline===null && !finished && result && result.misses.length > 0 && <div>
        <button type="button" onClick={() => nextExercise(result.misses.slice(0, 5).map(item => item.key))}>Practice these mistakes</button>
      </div>}
      <p><a href="/typing-test-for-employment/">Take a timed employment assessment</a> · <a href="/practice/weak-keys/">Open the general weak-key trainer</a></p>
    </div>
  );
}
