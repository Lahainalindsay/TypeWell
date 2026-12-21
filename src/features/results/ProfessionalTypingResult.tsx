import { formatTime } from "../../components/TypingMetrics";
import { hasRhythmSample } from "../../engine/metrics";
import type { SessionRecord } from "../../storage/progress";
import { comparableResults, keyReport, sessionTrend } from "./report";
import ProfessionalResult from "./ProfessionalResult";

export default function ProfessionalTypingResult({ record, history, reset, share }: {
  record: SessionRecord; history: SessionRecord[]; reset: () => void; share: () => void;
}) {
  const { metrics, strokes = [] } = record;
  const measured = hasRhythmSample(strokes);
  const checkpoints = sessionTrend(strokes, metrics.elapsedMs);
  const pace = checkpoints.map((point, index) => ({ ...point, time: metrics.elapsedMs * (index + 1) / checkpoints.length }));
  const { keys, missed } = keyReport(strokes);
  const match = comparableResults(record, history).slice(-12).reverse();
  const last = match[0];
  const errors = missed.reduce((sum, key) => sum + key.errors, 0);
  const seconds = Number(record.comparison?.duration);
  const duration = seconds > 0 ? (seconds % 60 === 0 ? `${seconds / 60} min` : `${seconds}s`) : undefined;
  const insight = `${metrics.correctCharacters} correct characters at finish. ` +
    (errors === 0 ? "Every recorded attempt matched. Retake under the same settings to compare your pace."
      : `You corrected ${metrics.correctedErrors} errors. Prioritize clean repeats of missed keys before increasing speed.`);
  return <ProfessionalResult modal name={record.label} elapsedMs={metrics.elapsedMs} duration={duration}
    score={metrics.wpm} unit="WPM" scoreLabel="Typing speed" mode="office" observations={keys} pace={pace}
    stats={[
      { label: "Accuracy", value: `${metrics.accuracy}%` },
      ...(measured ? [{ label: "Consistency", value: `${metrics.consistency}%` }] : []),
    ]} insight={insight} reset={reset} share={share} certificate={record.certificate}
    practice="Try a short business correspondence workout to repeat clean typing.">
    <p>WPM uses final correct characters divided by five and by elapsed minutes. Accuracy includes corrected attempts. Consistency compares the pace of eight-input windows when there are enough individually timed inputs.</p>
    <p>Raw WPM: {metrics.rawWpm} · Net WPM: {metrics.netWpm} · Characters per minute: {metrics.charactersPerMinute} · Active time: {formatTime(metrics.activeMs)}.</p>
    <p>Correct characters at finish: {metrics.correctCharacters} · Incorrect characters at finish: {metrics.incorrectCharacters} · Corrected errors: {metrics.correctedErrors} · Mistyped inputs: {errors}.</p>
    {record.weakCombinations.length > 0 && <section><h3>Recorded key combinations</h3><ul>
      {record.weakCombinations.map(item => <li key={item.combo}>{item.combo}: {item.errors} errors in {item.attempts} attempts</li>)}
    </ul></section>}
    {last && <section><h3>Comparable assessments</h3>
      <p>Previous: {last.metrics.wpm} WPM · Best: {Math.max(metrics.wpm, ...match.map(item => item.metrics.wpm))} WPM.</p>
      <ul>{match.map(item => <li key={item.id}>{new Date(item.date).toLocaleString()}: {item.metrics.wpm} WPM, {item.metrics.accuracy}% accuracy</li>)}</ul>
    </section>}
  </ProfessionalResult>;
}
