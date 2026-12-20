"use client";

import { useEffect, useRef, useState } from "react";
import type { Keystroke } from "../../engine/types";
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
  const [strokes, setStrokes] = useState<Keystroke[]>([]);
  const [mode, setMode] = useState<DrillMode>("office");
  const [variation, setVariation] = useState(0);
  const [entered, setEntered] = useState("");
  const [result, setResult] = useState<ReturnType<typeof scoreProfessionalDrill> | null>(null);
  const [retryKeys, setRetryKeys] = useState<string[]>([]);

  useEffect(() => {
    setStrokes(loadProgress().strokes);
  }, []);

  const keys = retryKeys.length ? retryKeys : professionalWeakKeys(strokes, mode).map(item => item.key);
  // A late history load should never change an exercise after typing has begun.
  const [activeTarget, setActiveTarget] = useState<string | null>(null);
  const target = activeTarget ?? buildProfessionalDrill(mode, keys, variation);

  function reset() {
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
      <label htmlFor="professional-mode">Practice focus</label>
      <select id="professional-mode" value={mode} onChange={event => {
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
      <p id="professional-drill-source" className="professional-drill-source">{target}</p>
      <label htmlFor="professional-drill">Copy the text exactly, including line breaks</label>
      <textarea
        ref={input}
        id="professional-drill"
        aria-describedby="professional-drill-source"
        rows={5}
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
        <button type="button" disabled={!entered.length} onClick={() => setResult(scoreProfessionalDrill(target, entered, mode))}>Check accuracy</button>
        <button type="button" onClick={() => nextExercise(retryKeys)}>New exercise</button>
      </div>
      <div role="status" aria-atomic="true">
        {result && <>
          <h3>{result.accuracy}% copy accuracy</h3>
          <p>{result.correct} correct out of {result.total + result.extra} characters, counting the full source and any extra characters typed.</p>
          <p>{result.omitted} missing · {result.incorrect} incorrect · {result.extra} extra</p>
          {result.misses.length > 0 && <p>Characters to practice {result.misses.map(({ key, errors }) => `${key} (${errors})`).join(", ")}</p>}
        </>}
      </div>
      {result && result.misses.length > 0 && <div>
        <button type="button" onClick={() => nextExercise(result.misses.slice(0, 5).map(item => item.key))}>Practice these mistakes</button>
      </div>}
      <p><a href="/typing-test-for-employment/">Take a timed employment assessment</a> · <a href="/practice/weak-keys/">Open the general weak-key trainer</a></p>
    </div>
  );
}
