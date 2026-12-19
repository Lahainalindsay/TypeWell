import { useEffect, useRef } from "react";
import { RotateCcw, X } from "lucide-react";
import { trackEvent } from "../../analytics";
import { formatTime, Metric, Sparkline } from "../../components/TypingMetrics";
import { hasRhythmSample, round } from "../../engine/metrics";
import type { SessionRecord } from "../../storage/progress";
import { routineLink, routineStage, type PracticeRoutine } from "../training/routine";
import { PersonalityCard } from "../PersonalityCard";
import { comparableResults, drillLink, keyReport, nextPractice, sessionTrend } from "./report";
import styles from "./report.module.css";

const showCharacter = (key: string) => key === " " ? "Space" : key;
const deltaLabel = (delta: number) => `${delta > 0 ? "+" : ""}${round(delta)} WPM`;

export default function PerformanceReport({ record, history, reset, share, personalityTest, routine }: {
  record: SessionRecord;
  history: SessionRecord[];
  reset: () => void;
  share: () => void;
  personalityTest?: boolean;
  routine?: PracticeRoutine;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    element?.showModal?.();
    return () => element?.close?.();
  }, []);

  const { metrics, strokes = [] } = record;
  const comparable = comparableResults(record, history);
  const previous = comparable.at(-1);
  const best = Math.max(metrics.wpm, ...comparable.map(item => item.metrics.wpm));
  const newBest = previous && comparable.every(item => metrics.wpm > item.metrics.wpm);
  const series = [...comparable.slice(-11), record];
  const checkpoints = sessionTrend(strokes, metrics.elapsedMs);
  const rhythmMeasured = hasRhythmSample(strokes);
  const { keys, missed } = keyReport(strokes);
  const drill = drillLink(missed.filter(item => item.key !== " ").slice(0, 5).map(item => item.key));
  const hasDrill = missed.some(item => item.key !== " ");
  const recommendation = nextPractice(record, rhythmMeasured);
  const isTest = record.type === "test";

  return (
    <dialog ref={dialog} className={styles.dialog} aria-labelledby="performance-report-title"
      onCancel={event => { event.preventDefault(); reset(); }}>
      <article className={styles.report} data-certificate-result={isTest && record.certificate ? JSON.stringify(record.certificate) : undefined}>
        <header className={styles.header}>
          <button type="button" className={styles.exit} aria-label="Exit results and return to the typing test" onClick={reset}><X size={18} aria-hidden="true" /> Exit results</button>
          <p className="eyebrow">{newBest ? "New personal best" : "Session complete"}</p>
          <h2 id="performance-report-title">Your typing results</h2>
          <p>{record.label} · {record.comparison?.category ?? "Typing"} · {formatTime(metrics.elapsedMs)}</p>
        </header>

        <div className={styles.stats}>
          <Metric label="Words per minute" value={metrics.wpm} />
          <Metric label="Keystroke accuracy" value={`${metrics.accuracy}%`} />
          <Metric label="Consistency" value={rhythmMeasured ? `${round(metrics.consistency)}%` : "Insufficient sample"} />
        </div>
        <div className={styles.actions} data-certificate-actions>
          <button type="button" className="primary" onClick={reset}><RotateCcw size={18} aria-hidden="true" /> Retake test</button>
          {isTest && <button type="button" onClick={share}>Share Result</button>}
        </div>

        {record.routine && routine && record.routine.id === routine.id && <section className={styles.practice}>
          <h3>Your five-minute routine</h3>
          <p>{routineStage(routine) === "complete" ? "All three steps are complete. View your baseline and retest together." : routineStage(routine) === record.routine.stage ? "This attempt did not complete the step. Use the full timer and the same input method for the baseline and retest." : "Step saved. Continue when you are ready."}</p>
          <a className="button" href={routineLink(routine)}>{routineStage(routine) === "complete" ? "View routine results" : "Continue my routine"}</a>
        </section>}
        <section className={styles.practice} aria-labelledby="next-practice-title">
          <h3 id="next-practice-title">Your next practice</h3>
          <p>{recommendation.reason}</p>
          <div className={styles.actions}>
            <a className="button" href={recommendation.href} onClick={() => trackEvent("recommended_exercise_selected", { category: recommendation.id })}>{recommendation.label}</a>
            {hasDrill && <a className="button" href={drill} onClick={() => trackEvent("recommended_exercise_selected", { category: "weak-keys" })}>Practice my missed keys</a>}
          </div>
        </section>

        <section aria-labelledby="report-progress-title">
          <h3 id="report-progress-title">Performance over time</h3>
          {previous ? <>
            <div className={styles.stats}>
              <Metric label="Personal best" value={`${best} WPM`} />
              <Metric label="Previous comparable test" value={`${previous.metrics.wpm} WPM`} />
              <Metric label="Change since previous test" value={deltaLabel(metrics.wpm - previous.metrics.wpm)} />
            </div>
            <div className={styles.charts}>
              <Trend label="Speed progression" values={series.map(item => item.metrics.wpm)} unit="WPM" />
              <Trend label="Accuracy progression" values={series.map(item => item.metrics.accuracy)} unit="%" max={100} />
            </div>
          </> : <p>Repeat this format with the same duration, input method and correction settings to compare scores.</p>}
          {!previous && checkpoints.length > 1 && <>
            <div className={styles.charts}>
              <Trend label="Correct-input pace during this test" values={checkpoints.map(item => item.wpm)} unit="WPM" caption="Cumulative correct inputs, including characters later deleted." />
              <Trend label="Accuracy during this test" values={checkpoints.map(item => item.accuracy)} unit="%" max={100} caption="Cumulative accuracy at equally spaced points during the test." />
            </div>
          </>}
          <a href="/progress/">View your progress</a>
        </section>

        <section aria-labelledby="character-report-title">
          <h3 id="character-report-title">Keyboard performance</h3>
          <div className={styles.stats}>
            <Metric label="Correct characters at finish" value={metrics.correctCharacters} />
            <Metric label="Incorrect characters at finish" value={metrics.incorrectCharacters} />
            <Metric label="Mistyped inputs" value={missed.reduce((count, item) => count + item.errors, 0)} />
          </div>
          <p>{missed.length ? <>Most mistyped: {missed.slice(0, 5).map(item => `${showCharacter(item.key)} (${item.errors})`).join(", ")}.</> : "Every recorded input matched the expected character."}</p>
          <p className={styles.legend}>Strong = at least three attempts with fewer than 20% errors. Needs practice = at least three attempts with 20% or more errors. Fewer than three attempts = insufficient data. Unentered keys are omitted.</p>
          <ul className={styles.heatmap} aria-label="Observed character performance">
            {keys.map(item => {
              const status = item.attempts < 3 ? "sample" : item.errorRate >= 20 ? "weak" : "strong";
              const label = status === "sample" ? "Insufficient data" : status === "weak" ? "Needs practice" : "Strong";
              return <li key={item.key} data-strength={status}><bdi>{showCharacter(item.key)}</bdi><small>{label} · {item.errors}/{item.attempts} missed</small></li>;
            })}
          </ul>
        </section>

        {personalityTest && <PersonalityCard metrics={metrics} weakKeys={record.weakKeys} />}
        <details>
          <summary>Detailed scoring breakdown</summary>
          <div className={styles.stats}>
            <Metric label="Raw WPM" value={metrics.rawWpm} />
            <Metric label="Net WPM" value={metrics.netWpm} />
            <Metric label="Characters per minute" value={metrics.charactersPerMinute} />
            <Metric label="Corrected errors" value={metrics.correctedErrors} />
            <Metric label="Active time" value={formatTime(metrics.activeMs)} />
          </div>
          <p>WPM is the number of correct characters at finish, divided by five and by elapsed minutes. Accuracy is the share of all character attempts that matched, including mistakes you corrected. Consistency measures the variation in speed across eight-input windows. It requires enough individually timed inputs. Raw WPM counts every attempt. Net WPM subtracts incorrect characters left at finish from that attempt count. The headline WPM uses only correct characters at finish.</p>
          <p>History compares matching formats, duration settings, languages, input methods and correction settings recorded in this browser. Earlier sessions with missing settings remain available on your progress page.</p>
        </details>
        <a href={recommendation.id === "work" ? "/blog/prepare-employment-typing-test/" : "/how-to-type-faster/"}>{recommendation.id === "work" ? "Read the employment test guide" : "Read the guide to typing faster"}</a>
      </article>
    </dialog>
  );
}

function Trend({ label, values, unit, max, caption = "Oldest to newest, including this session." }: { label: string; values: number[]; unit: string; max?: number; caption?: string }) {
  return <figure>
    <figcaption>{label}</figcaption>
    <div aria-hidden="true"><Sparkline values={values} max={max} stretch /></div>
    <p>{values.map(value => `${value}${unit === "%" ? unit : ` ${unit}`}`).join(" → ")}</p>
    <small>{caption}</small>
  </figure>;
}
