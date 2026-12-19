import type { Dispatch, SetStateAction } from "react";
import { round } from "../../engine/metrics";
import type { ProgressData } from "../../storage/progress";
import { createRoutine, routineLink, routineStage } from "./routine";
import styles from "../results/specialty.module.css";

export default function DailyPractice({ progress, setProgress }: {
  progress: ProgressData; setProgress: Dispatch<SetStateAction<ProgressData>>;
}) {
  const routine = progress.routine;
  const stage = routine && routineStage(routine);
  const complete = stage === "complete";
  const baseline = routine?.baseline;
  const retest = routine?.retest;
  const practice = !baseline ? "Focused practice" : routine?.focus === "keys" ? "Your missed keys" : routine?.focus === "steady"
    ? "Steady pace" : routine?.focus === "speed" ? "Build speed" : "Accuracy first";
  return <section className={styles.panel} aria-labelledby="daily-practice-title">
    <p className="eyebrow">Personal practice</p>
    <h2 id="daily-practice-title">Your next 5 minutes</h2>
    <p>One minute to measure, three minutes of focused practice, then a one-minute retest. Breaks are extra. Your place is saved on this device after each completed step.</p>
    <ol className={styles.steps}>
      <li aria-current={stage === "baseline" ? "step" : undefined}><strong>1 minute · Baseline test</strong><span>{baseline ? "Complete" : "Find your starting speed and accuracy."}</span></li>
      <li aria-current={stage === "practice" ? "step" : undefined}><strong>3 minutes · {practice}</strong><span>{routine?.practiceId ? "Complete" : baseline ? "Chosen from your baseline result." : "Your baseline will choose this exercise."}</span></li>
      <li aria-current={stage === "retest" ? "step" : undefined}><strong>1 minute · Retest</strong><span>{retest ? "Complete" : "Compare using the same device and input method."}</span></li>
    </ol>
    {baseline && <p>{routine.focus === "accuracy"
      ? "Accuracy was below 95%. Slow down and keep your entries clean."
      : routine.focus === "keys" ? "Repeated errors identified characters for a targeted drill."
      : routine.focus === "steady" ? "Your typing pace varied. Keep a comfortable, even pace through the word drill."
      : "Your accuracy held up. Increase your pace gradually in the word drill."}</p>}
    {baseline && retest && <div role="status">
      <h3>Routine complete</h3>
      <p>WPM {baseline.metrics.wpm} → {retest.metrics.wpm} ({round(retest.metrics.wpm - baseline.metrics.wpm)} change).
        Accuracy {baseline.metrics.accuracy}% → {retest.metrics.accuracy}% ({round(retest.metrics.accuracy - baseline.metrics.accuracy)} percentage-point change).</p>
      <p>These are two recorded attempts. Repeat practice over time to see whether a change holds.</p>
    </div>}
    <div className="actions">
      {routine && !complete && <a className="button primary" href={routineLink(routine)}>Continue {stage === "baseline" ? "baseline test" : stage === "practice" ? "focused practice" : "retest"}</a>}
      {(!routine || complete) && <button type="button" className="primary" onClick={() =>
        setProgress(current => ({ ...current, routine: createRoutine(current) }))}>{complete ? "Start another routine" : "Start my routine"}</button>}
      {routine && !complete && <button type="button" onClick={() => setProgress(current => ({ ...current, routine: undefined }))}>End this routine</button>}
    </div>
  </section>;
}
