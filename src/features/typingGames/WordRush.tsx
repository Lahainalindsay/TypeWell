import { trackEvent } from "../../analytics";
import { useEffect, useReducer, useRef, useState } from "react";
import { calculateMetrics } from "../../engine/metrics";
import { analyzeWeakCombinations, analyzeWeakKeys } from "../../engine/weakKeys";
import type { SessionRecord } from "../../storage/progress";
import { flushSync } from "react-dom";
import { safeGet, safeSet } from "../../storage/safeStorage";
import { initialRush, rushCollections, type RushCollection, rushDeck, rushDuration, rushInput, wordRushReducer } from "./wordRushGame";
import styles from "./WordTide.module.css";

export function WordRush({ onRecord, active = true }: { onRecord: (record: SessionRecord) => void; active?: boolean }) {
  const [game, dispatch] = useReducer(wordRushReducer, initialRush);
  const [collection, setCollection] = useState<RushCollection>("everyday");
  const [best, setBest] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const recorded = useRef(false);
  const clock = useRef(0);
  const callback = useRef(onRecord);
  callback.current = onRecord;
  const playing = game.status === "playing" && active;
  useEffect(() => { if (!active) dispatch({ type: "pause" }); }, [active]);
  const text = rushInput(game);
  const position = game.session.typed.length - text.length;
  const remaining = game.session.target.slice(position).split(" ");
  const current = remaining[0] ?? "";
  const metrics = calculateMetrics(game.session, game.elapsed);

  useEffect(() => {
    const saved = Number(safeGet(collection === "everyday" ? "wpmtest:word-rush-best" : "wpmtest:word-rush-best:" + collection));
    setBest(Number.isSafeInteger(saved) && saved > 0 ? saved : 0);
  }, [collection]);

  useEffect(() => {
    if (!playing) return;
    clock.current = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      dispatch({ type: "tick", milliseconds: now - clock.current });
      clock.current = now;
    }, 50);
    function hide() { if (document.hidden) dispatch({ type: "pause" }); }
    document.addEventListener("visibilitychange", hide);
    return () => { clearInterval(timer); document.removeEventListener("visibilitychange", hide); };
  }, [playing]);

  useEffect(() => {
    if (game.status !== "over" || recorded.current) return;
    recorded.current = true;
    trackEvent("game_completed", { game: "Word Rush", duration: 20 });
    const stored = Number(safeGet(collection === "everyday" ? "wpmtest:word-rush-best" : "wpmtest:word-rush-best:" + collection)) || 0;
    const high = Math.max(stored, game.score);
    safeSet(collection === "everyday" ? "wpmtest:word-rush-best" : "wpmtest:word-rush-best:" + collection, String(high));
    setBest(high);
    callback.current({
      id: crypto.randomUUID(), date: new Date().toISOString(), type: "practice", label: "Word Rush",
      metrics: calculateMetrics(game.session, rushDuration),
      weakKeys: analyzeWeakKeys(game.session.keystrokes),
      weakCombinations: analyzeWeakCombinations(game.session.target, game.session.keystrokes),
      strokes: game.session.keystrokes,
      comparison: { duration: "20", category: "Word Rush · " + rushCollections[collection].label, language: "English", input: "Unknown", corrections: "Allowed" },
    });
  }, [game]);

  function start() {
    if (playing) {
      dispatch({ type: "pause" });
      return;
    }
    flushSync(() => {
      if (game.status === "paused") dispatch({ type: "resume" });
      else {
        recorded.current = false;
        trackEvent("game_started", { game: "Word Rush" });
        dispatch({ type: "start", target: rushDeck(collection) });
      }
    });
    clock.current = performance.now();
    input.current?.focus({ preventScroll: true });
  }

  return <section className={styles.game} data-game="rush" aria-labelledby="word-rush-title">
    <header className={styles.header}>
      <div><p className={styles.kicker}>THE 20-SECOND SPRINT</p><h2 id="word-rush-title">Word Rush</h2></div>
      <p id="rush-rules">Type the highlighted word, then Space. Every five clean words raises your multiplier, up to ×4. Fix errors before moving on.</p>
    </header>
    <div className={styles.difficulties} role="group" aria-label="Word Rush collection">
      {(Object.keys(rushCollections) as RushCollection[]).map(key => <button type="button" key={key} disabled={game.status === "playing" || game.status === "paused"} aria-pressed={collection === key} onClick={() => setCollection(key)}>{rushCollections[key].label}</button>)}
    </div>
    <dl className={styles.stats}>
      <div><dt>Score</dt><dd>{game.score.toLocaleString()}</dd></div>
      <div><dt>Best</dt><dd>{best.toLocaleString()}</dd></div>
      <div><dt>Combo</dt><dd>×{1 + Math.min(3, Math.floor(game.streak / 5))}</dd></div>
      <div><dt>Accuracy</dt><dd>{metrics.accuracy}%</dd></div>
      <div><dt>Seconds left</dt><dd>{Math.ceil((rushDuration - game.elapsed) / 1000)}</dd></div>
    </dl>
    <div className={styles.timeTrack} role="progressbar" aria-label="Sprint time remaining" aria-valuemin={0} aria-valuemax={20} aria-valuenow={Math.ceil((rushDuration - game.elapsed) / 1000)}>
      <div style={{ width: ((rushDuration - game.elapsed) / rushDuration * 100) + "%" }}/>
    </div>
    <div className={styles.comboTrack} aria-label="Combo progress">
      <span>{game.streak >= 15 ? "Maximum multiplier · keep your streak" : String(5 - game.streak % 5) + " clean words to your next multiplier"}</span>
      <progress max={5} value={game.streak >= 15 ? 5 : game.streak % 5} />
    </div>
    <div className={styles.rushStage} onClick={() => playing && input.current?.focus({ preventScroll: true })}>
      <p className={styles.kicker}>{game.status === "ready" ? "FIND YOUR FLOW" : game.status === "over" ? "SPRINT COMPLETE" : game.status === "paused" ? "TAKE A BREATH" : "TYPE THIS WORD"}</p>
      <div className={styles.rushWord} aria-label={current || "Ready to sprint"}>
        {current ? current.split("").map((char, index) => <span key={index} data-correct={index < text.length ? text[index] === char : undefined} data-caret={index === text.length}>{char}</span>) : "Ready?"}
      </div>
      <div className={styles.upNext}><span>UP NEXT</span>{remaining.slice(1, 5).filter(Boolean).join("   ·   ") || "A fresh sequence every sprint"}</div>
      <p className={styles.feedback} role="status">{game.status === "paused" ? "Paused. Your remaining time is saved." : game.feedback || "Clean words build your combo."}</p>
    </div>
    {game.status === "over" && <div className={styles.results} role="status">
      <h3>{game.score >= best && game.score > 0 ? "Your best sprint" : "Sprint results"}</h3>
      <p><strong>{game.clean}</strong> clean words · <strong>{metrics.wpm}</strong> WPM · Best streak <strong>{game.bestStreak}</strong></p>
      <p>{metrics.accuracy < 95 ? "Try a calmer pace and correct the red letters before Space." : "Keep that accuracy and work toward your next combo."} Your result is saved in local practice history.</p>
    </div>}
    <div className={styles.controls}>
      <button type="button" onClick={start}>{playing ? "Pause" : game.status === "paused" ? "Resume sprint" : game.status === "over" ? "Race again" : "Start sprint"}</button>
      <input ref={input} type="text" aria-label="Type the Word Rush word" aria-describedby="rush-rules" value={text}
        disabled={!active} inputMode="text" enterKeyHint="next" maxLength={64}
        placeholder={playing ? "Type here, then Space" : game.status === "paused" ? "Tap here to resume" : "Tap here to start typing"}
        onClick={() => { if (!playing) start(); }}
        autoCapitalize="none" autoCorrect="off" autoComplete="off" spellCheck={false}
        onPaste={event => event.preventDefault()} onDrop={event => event.preventDefault()}
        onChange={event => {
          if (!playing) return;
          const now = performance.now();
          dispatch({ type: "tick", milliseconds: now - clock.current });
          clock.current = now;
          dispatch({ type: "type", value: event.target.value });
        }}
        onKeyDown={event => {
          if (event.key === "Escape" && playing) { event.preventDefault(); dispatch({ type: "pause" }); }
        }}
      />
    </div>
    {game.status === "over" && <nav className={styles.resultLinks} aria-label="Continue after Word Rush"><a href="/practice/weak-keys/">Practice missed keys →</a><a href="/progress/">View practice history →</a></nav>}
    <details className={styles.howTo}><summary>How scoring works</summary>
      <p>Each correct word earns ten points per letter, multiplied by your current combo. The fifth, tenth, and fifteenth consecutive clean word raise the multiplier. A submitted word with errors scores zero and resets the streak. Backspace lets you repair a word before Space, while mistakes stay in your keystroke accuracy.</p>
      <p>The clock starts when you select Start sprint. Pausing freezes time. WPM uses correct characters, including spaces, divided by five and the elapsed minutes. Compare sprint results with other sprints.</p>
    </details>
  </section>;
}
