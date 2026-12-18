import { trackEvent } from "../../analytics";
import { useEffect, useReducer, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { safeGet, safeSet } from "../../storage/safeStorage";
import { distanceToShore, initialGame, laneCount, shuffledWords, tideDifficulties, waveAt, wordTideReducer, type TideDifficulty } from "./wordTideGame";
import styles from "./WordTide.module.css";

const bestKey = (difficulty: TideDifficulty) => difficulty === "normal" ? "wpmtest:word-tide-best" : "wpmtest:word-tide-best:" + difficulty;

export function WordTide({ active = true }: { active?: boolean }) {
  const [game, dispatch] = useReducer(wordTideReducer, initialGame);
  const [difficulty, setDifficulty] = useState<TideDifficulty>("normal");
  const [savedBest, setSavedBest] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const { status, score, streak, lives, elapsed } = game;
  const playing = status === "playing" && active;
  useEffect(() => { if (!active) dispatch({ type: "pause" }); }, [active]);
  const best = Math.max(savedBest, game.difficulty === difficulty ? score : 0);

  useEffect(() => {
    const stored = Number(safeGet(bestKey(difficulty)));
    setSavedBest(Number.isSafeInteger(stored) && stored > 0 ? stored : 0);
  }, [difficulty]);

  useEffect(() => {
    if (game.difficulty !== difficulty || !score) return;
    const stored = Number(safeGet(bestKey(difficulty))) || 0;
    const high = Math.max(stored, score);
    safeSet(bestKey(difficulty), String(high));
    setSavedBest(high);
  }, [score, difficulty, game.difficulty]);

  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      dispatch({ type: "tick", milliseconds: now - last });
      last = now;
    }, 50);
    function pauseInBackground() {
      if (document.hidden) dispatch({ type: "pause" });
    }
    document.addEventListener("visibilitychange", pauseInBackground);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", pauseInBackground);
    };
  }, [playing]);

  function handlePlayButton() {
    if (playing) { dispatch({ type: "pause" }); return; }
    if (status !== "paused") trackEvent("game_started", { game: "Word Tide" });
    flushSync(() => dispatch(status === "paused" ? { type: "resume" } : { type: "start", deck: shuffledWords(), difficulty }));
    input.current?.focus({ preventScroll: true });
  }

  useEffect(() => { if (status === "over") trackEvent("game_completed", { game: "Word Tide" }); }, [status]);

  const hasMatch = !game.input || game.active.some(word => word.text.startsWith(game.input));
  const priority = [...game.active].sort((a, b) => distanceToShore(b, elapsed) - distanceToShore(a, elapsed))[0];
  const canChoose = status === "ready" || status === "over";

  return <section className={styles.game} aria-labelledby="word-tide-title">
    <header className={styles.header}>
      <div><p className={styles.kicker}>DEFEND THE SHORE</p><h2 id="word-tide-title">Word Tide</h2></div>
      <p id="word-tide-rules">Clear the drifting words before they reach land. Type any word in full to clear it. Three misses end the run.</p>
    </header>
    <div className={styles.difficulties} role="group" aria-label="Word Tide difficulty">
      {(Object.keys(tideDifficulties) as TideDifficulty[]).map(level => <button key={level} type="button" disabled={!canChoose} aria-pressed={difficulty === level} onClick={() => setDifficulty(level)}>{tideDifficulties[level].label}</button>)}
      <span>{difficulty === "calm" ? "More time to find your keys" : difficulty === "surge" ? "Fast water. Quick decisions." : "The original tide, rising wave by wave"}</span>
    </div>
    <dl className={styles.stats}>
      <div><dt>Score</dt><dd>{score.toLocaleString()}</dd></div>
      <div><dt>Best · {tideDifficulties[difficulty].label}</dt><dd>{best.toLocaleString()}</dd></div>
      <div><dt>Wave</dt><dd>{waveAt(elapsed)}</dd></div>
      <div><dt>Streak</dt><dd>{streak}</dd></div>
      <div><dt>Lives</dt><dd aria-label={lives + " lives remaining"}><span aria-hidden="true">{"●".repeat(lives)}<span className={styles.lostLives}>{"○".repeat(3 - lives)}</span></span></dd></div>
    </dl>
    <div className={styles.comboTrack}>
      <span>Wave {waveAt(elapsed)} · {Math.ceil((18_000 - elapsed % 18_000) / 1000)}s to the next wave</span>
      <progress max={18_000} value={elapsed % 18_000} aria-label="Wave progress" />
    </div>
    <div className={styles.board} data-hit={game.feedback.startsWith("+")} onClick={() => playing && input.current?.focus({ preventScroll: true })}>
      <div className={styles.waterTexture} aria-hidden="true"/>
      <div className={styles.shore} aria-hidden="true">SHORE</div>
      <ul className={styles.lanes} aria-label="Words moving toward shore">
        {Array.from({ length: laneCount }, (_, lane) => {
          const word = game.active.find(item => item.lane === lane);
          if (!word || status === "over") return <li key={lane} aria-hidden="true"/>;
          const distance = distanceToShore(word, elapsed);
          const matching = game.input.length > 0 && word.text.startsWith(game.input);
          return <li key={lane}>
            <div className={styles.word} data-near={distance >= 0.75} data-match={matching}>
              <span className={styles.slide} style={{ left: distance * 100 + "%", translate: (-distance * 100) + "% -50%" }}>
                <span>{word.text.split("").map((char, index) => <span key={index} className={matching && index < game.input.length ? styles.matched : undefined}>{char}</span>)}</span>
                <span className={styles.wordClock} aria-hidden="true">{Math.ceil((1 - distance) * word.travelTime / 1000)}s</span>
                {distance >= 0.75 && <span className={styles.urgency}>Near shore</span>}
              </span>
            </div>
          </li>;
        })}
      </ul>
      {(status === "ready" || status === "paused" || status === "over") && <div className={styles.status} role="status">
        <strong>{status === "ready" ? "Hold back the tide." : status === "paused" ? "The ocean can wait." : "The tide wins this round."}</strong>
        <span>{status === "ready" ? "Choose a pace, then start your run." : status === "paused" ? "Resume when you’re ready. Escape pauses the game." : score.toLocaleString() + " points · " + game.cleared + " words · Best streak " + game.bestStreak}</span>
      </div>}
    </div>
    {playing && priority && <div className={styles.targetGuide}>Type next <strong>{priority.text}</strong><span>{game.cleared} words cleared · {game.streak} in a row</span></div>}
    <div className={styles.controls}>
      <button type="button" onClick={handlePlayButton}>{playing ? "Pause" : status === "paused" ? "Resume run" : status === "over" ? "Try another tide" : "Start game"}</button>
      <input ref={input} type="text" aria-label="Type a Word Tide word" aria-describedby="word-tide-rules tide-feedback" aria-invalid={!hasMatch}
        placeholder={playing ? "Type any drifting word" : "Start a run to type"} value={game.input} maxLength={12} readOnly={!playing}
        autoCapitalize="none" autoCorrect="off" autoComplete="off" spellCheck={false}
        onChange={event => dispatch({ type: "type", value: event.target.value })}
        onPaste={event => event.preventDefault()} onDrop={event => event.preventDefault()}
        onKeyDown={event => {
          if (playing && event.key === "Escape") { event.preventDefault(); dispatch({ type: "pause" }); }
        }}/>
    </div>
    <p className={styles.feedback} id="tide-feedback" role="status" key={game.feedbackId}>
      {!hasMatch ? "No word matches. Backspace to correct your aim." : game.feedback || "Tip: clear the word closest to shore first."}
    </p>
    {(status === "paused" || status === "over") && <div className={styles.resultLinks}>
      {status === "paused" && <button type="button" onClick={() => {
        flushSync(() => dispatch({ type: "start", deck: shuffledWords(), difficulty }));
        input.current?.focus({ preventScroll: true });
      }}>Restart run</button>}
      {status === "over" && <><span>Wave {waveAt(elapsed)} · {Math.floor(elapsed / 1000)} seconds survived</span><a href="/typing-practice/">Build accuracy →</a></>}
    </div>}
    <details className={styles.howTo}><summary>How to play and improve your score</summary>
      <p>Watch all three lanes. A full matching word clears automatically, so you can immediately start another. The highlighted prefix shows which words your letters match. Correct an unmatched letter with Backspace.</p>
      <p>A clear starts at ten points. Every three words in your current streak adds five bonus points per clear, up to thirty points per word. Every eighteen seconds brings a faster wave. Missing a word costs one life and resets the streak. Best scores are stored separately for each difficulty on this device.</p>
      <p>Calm gives words more travel time. Surge shortens it. With reduced motion enabled, words stay still and the countdown shows their remaining time.</p>
    </details>
  </section>;
}
