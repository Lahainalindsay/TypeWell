"use client";

import { useState } from "react";
import { calculateWpm } from "./calculateWpm";

export default function WpmCalculator() {
  const [mode, setMode] = useState<"characters" | "words">("characters");
  const [characters, setCharacters] = useState("1500");
  const [words, setWords] = useState("300");
  const [errors, setErrors] = useState("20");
  const [seconds, setSeconds] = useState("300");
  const result = calculateWpm({ mode, amount: mode === "characters" ? characters : words, errors, seconds });
  return <section className="dashboard">
    <div className="trainer-head"><div><h1>WPM Calculator — Convert Characters and Time to Words Per Minute</h1><p>Choose one input method, then enter your time and incorrect-character count.</p></div><a href="/1-minute-typing-test/">Try Live Test</a></div>
    <div className="grid-two">
      <div className="panel tool-form">
        <h2>Inputs</h2>
        <fieldset className="calculator-mode"><legend>Calculate from</legend>
          <label><input type="radio" name="calculator-mode" checked={mode === "characters"} onChange={() => setMode("characters")} /> Characters</label>
          <label><input type="radio" name="calculator-mode" checked={mode === "words"} onChange={() => setMode("words")} /> Estimated words</label>
        </fieldset>
        {mode === "characters" ? <label>Characters typed<input type="number" min="0" step="1" value={characters} onChange={event => setCharacters(event.target.value)} /></label>
          : <label>Words typed<input type="number" min="0" step="1" value={words} onChange={event => setWords(event.target.value)} /><small>Estimates five characters per word. Use a character count for a precise calculation.</small></label>}
        <label>Incorrect characters<input type="number" min="0" step="1" value={errors} onChange={event => setErrors(event.target.value)} /></label>
        <label>Time in seconds<input type="number" min="0.01" step="any" value={seconds} onChange={event => setSeconds(event.target.value)} /></label>
      </div>
      <div className="panel" aria-live="polite" aria-atomic="true">
        <h2>Result</h2>
        {result.error ? <p role="status">{result.error}</p> : <>
          <div className="metrics"><div className="metric"><span>WPM</span><strong>{result.wpm}</strong></div><div className="metric"><span>Raw WPM</span><strong>{result.rawWpm}</strong></div><div className="metric"><span>Copy accuracy</span><strong>{result.accuracy}%</strong></div></div>
          <p>Using <strong>{result.characters} total characters</strong>{mode === "words" ? " (estimated from words × 5)" : ""}, {Number(errors)} incorrect characters and {Number(seconds)} seconds.</p>
          <p>WPM = ({result.characters} − {Number(errors)}) ÷ 5 ÷ ({Number(seconds)} ÷ 60).</p>
        </>}
        <p>Copy accuracy describes the remaining text. It does not measure every erased and retyped keystroke.</p>
      </div>
    </div>
  </section>;
}
