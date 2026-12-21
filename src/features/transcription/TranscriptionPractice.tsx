"use client";

import premium from "../results/specialty.module.css";
import { trackEvent, metricRange } from "../../analytics";
import { useEffect, useRef, useState } from "react";
import { clips, clipDurations } from "./clips";
import { assessmentFocus } from "../careers/assessmentFocus";
import { scoreTranscript } from "./scoring";
import { loadHistory, saveHistory, validateHistory, type Attempt } from "./history";
import styles from "./transcription.module.css";

export default function TranscriptionPractice() {
  const [index, setIndex] = useState(0), [text, setText] = useState(""), [rate, setRate] = useState(1);
  const [plays, setPlays] = useState(0), [rates, setRates] = useState<number[]>([]), [assisted, setAssisted] = useState(false), [pasted, setPasted] = useState(false);
  const [result, setResult] = useState<ReturnType<typeof scoreTranscript> | null>(null), [attempt, setAttempt] = useState<Attempt | null>(null);
  const [history, setHistory] = useState<Attempt[]>([]), [message, setMessage] = useState("");
  const audio = useRef<HTMLAudioElement>(null), started = useRef<number | null>(null), submitted = useRef(false);
  const clip = clips[index];
  useEffect(() => { setHistory(loadHistory()); }, []);
  function start() { if (started.current === null) started.current = Date.now(); }
  function reset(next = index) {
    audio.current?.pause(); if (audio.current) audio.current.currentTime = 0;
    setIndex(next); setText(""); setResult(null); setAttempt(null); setPlays(0); setRates([]); setAssisted(false); setPasted(false); setMessage("");
    started.current = null; submitted.current = false;
  }
  function submit() {
    if (submitted.current || !text.trim()) return;
    submitted.current = true; audio.current?.pause();
    const score = scoreTranscript(clip.transcript, text);
    trackEvent("transcription_completed", { accuracyRange: metricRange(score.wordAccuracy) });
    const row: Attempt = { date: new Date().toISOString(), clip: clip.id, version: clip.version, wordAccuracy: score.wordAccuracy, exactAccuracy: score.exactAccuracy,
      seconds: Math.round((Date.now() - (started.current ?? Date.now())) / 1000), plays, rates, assisted, pasted,
      professionalKeys: assisted || pasted ? undefined : assessmentFocus([[clip.transcript, text.trim()]]).map(item => item.key) };
    const next = [...history, row].slice(-100); setHistory(next); setResult(score); setAttempt(row);
    setMessage(saveHistory(next) ? "Result saved on this device." : "Result shown below. Browser storage is unavailable; export history to keep it.");
  }
  function download() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(history, null, 2)], { type: "application/json" }));
    const a = document.createElement("a"); a.href = url; a.download = "wpmtest-transcription.json"; a.click(); URL.revokeObjectURL(url);
  }
  return <div className={styles.practice}>
    <section className="panel" aria-labelledby="clip-heading"><h2 id="clip-heading">Listen and type</h2>
      <label>Choose a clip<select value={index} onChange={e => reset(Number(e.target.value))}>{clips.map((c, i) => <option key={c.id} value={i}>{c.title}</option>)}</select></label>
      <p>Original fictional scripts · synthetic English voice · {clipDurations[clip.id].toFixed(1)} seconds at 1×. Spell numbers as words, as spoken. Use natural sentence punctuation.</p>
      <audio key={clip.id} ref={audio} controls preload="metadata" aria-label={`${clip.title} recording`} src={clip.audio}
        onRateChange={e => { if (e.currentTarget.playbackRate !== rate) e.currentTarget.playbackRate = rate; }}
        onLoadedMetadata={() => { if (audio.current) audio.current.playbackRate = rate; }}
        onPlay={() => { if (!submitted.current) { start(); setPlays(p => p + 1); setRates(r => [...new Set([...r, rate])]); } }}
        onError={() => { trackEvent("audio_error", { tool: "transcription" }); setMessage("Audio could not load. Try the recording link or use the text alternative."); }} />
      <label>Playback speed<select value={rate} disabled={!!result} onChange={e => { const n = Number(e.target.value); setRate(n); if (audio.current) { audio.current.playbackRate = n; if (!audio.current.paused) setRates(r => [...new Set([...r, n])]); } }}>
        <option value={0.75}>0.75×</option><option value={1}>1×</option><option value={1.25}>1.25×</option></select></label>
      <div className="actions"><button type="button" disabled={!!result} onClick={() => { if (audio.current) { audio.current.currentTime = 0; void audio.current.play().catch(() => setMessage("Use the audio Play control to start playback.")); } }}>Replay from start</button><a href={clip.audio}>Open recording</a></div>
      <p>Use the player to pause or seek. Play starts: {plays} · Restarts and resumes both count. Replays carry no score penalty.</p>
      <details key={`${clip.id}-${!!result}`} onToggle={e => { if (e.currentTarget.open && !submitted.current) setAssisted(true); }}><summary>Read the full transcript or use text-copy practice</summary><p>{clip.transcript}</p><p>Opening this alternative marks this attempt as reference-assisted. It is always available.</p></details>
    </section>
    <section className="panel"><h2>Your transcript</h2><label htmlFor="transcription-input">Type what you hear</label>
      <textarea id="transcription-input" rows={7} value={text} maxLength={3000} disabled={!!result} spellCheck={false} autoCorrect="off" autoCapitalize="none"
        onPaste={() => setPasted(true)} onDrop={() => setPasted(true)} onChange={e => { start(); setText(e.target.value); }} aria-describedby="transcription-help" />
      <p id="transcription-help">Correct freely. Paste is allowed and flagged. Total attempt time includes listening and editing, from first play or text change until submission. It is not active keystroke time.</p>
      <div className="actions"><button type="button" onClick={submit} disabled={!!result || !text.trim()}>Submit transcript</button><button type="button" onClick={() => reset()}>Retry this clip</button><button type="button" onClick={() => reset((index + 1) % clips.length)}>Next clip</button></div>
      <p role="status">{message}</p>
    </section>
    {result && attempt && <section className={premium.panel} aria-labelledby="transcription-result"><h2 id="transcription-result">Transcript result</h2>
      <div className={premium.stats}>
        <div><span>Word accuracy</span>{" "}<strong>{result.wordAccuracy}%</strong></div>
        <div><span>Exact text</span>{" "}<strong>{result.exactAccuracy}%</strong></div>
        <div><span>Total attempt</span>{" "}<strong>{attempt.seconds}s</strong></div>
      </div>
      <p>{result.substitutions} substitutions · {result.deletions} missing words · {result.insertions} extra words · Word error rate {result.wordErrorRate}%</p>
      <p>Playback: {rates.length ? rates.map(r => `${r}×`).join(", ") : "not played"} · Play starts: {plays} · Reference used: {assisted ? "yes" : "no"} · Pasted/dropped text: {pasted ? "yes" : "no"}</p>
      <h3>Script reference</h3><p>{clip.transcript}</p><h3>Word comparison</h3><p>Case and punctuation are omitted in this comparison; exact-text accuracy includes them.</p>
      <ol className={styles.edits}>{result.edits.filter(e => e.kind !== "match").map((e, i) => <li key={i}><strong>{e.kind}</strong>: expected {e.expected || "(nothing)"}; entered {e.actual || "(nothing)"}</li>)}</ol>
      {!result.errors && <p>Every spoken word matched. Your keyboard may take a modest bow.</p>}
    </section>}
    <section className="panel"><h2>Transcription history</h2><p>Up to 100 attempts stay in this browser, separate from prose WPM. Export a backup before switching devices. Import replaces this transcription history.</p>
      <div className="actions"><button type="button" onClick={download}>Export transcription history</button><label>Import history<input type="file" accept="application/json" onChange={async e => { const file = e.target.files?.[0]; if (!file) return; try { if (file.size > 200000) throw new Error("Choose a history file smaller than 200 KB."); const rows = validateHistory(JSON.parse(await file.text())); setHistory(rows); setMessage(saveHistory(rows) ? "Transcription history imported." : "History imported for this visit; browser storage unavailable."); } catch (error) { setMessage(error instanceof Error ? error.message : "Invalid history file."); } e.target.value = ""; }} /></label></div>
      {history.length ? <ul>{history.slice(-5).reverse().map((h, i) => <li key={`${h.date}-${i}`}>{h.clip} v{h.version} · {new Date(h.date).toLocaleDateString()} · Words {h.wordAccuracy}% · Exact {h.exactAccuracy}% · {h.seconds}s · {h.rates.map(r => `${r}×`).join(", ") || "no audio"} · {h.plays} starts · Reference {h.assisted ? "yes" : "no"} · Paste {h.pasted ? "yes" : "no"}</li>)}</ul> : <p>Finish a clip to save your first attempt.</p>}
    </section>
  </div>;
}
