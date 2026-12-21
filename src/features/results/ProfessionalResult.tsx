"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ArrowRight, RotateCcw, Share2, X } from "lucide-react";
import { formatTime } from "../../components/TypingMetrics";
import { rows } from "../../data/keyboard";
import type { WeakKey } from "../../engine/weakKeys";
import type { CertificateResult } from "../certificate/result";
import type { DrillMode } from "../careers/professionalDrills";
import { printProfessionalReport } from "../careers/printReport";
import { workoutLink } from "../careers/workoutLink";
import { keyRating, keyRatings, minimumKeySamples, physicalKeyStats, priorityKeys } from "./professionalResults";
import styles from "./professionalResult.module.css";

const display = (key: string) => key === " " ? "Space" : key;
const rate = (value: number) => value.toFixed(1) + "%";
const keypad = [["7", "8", "9"], ["4", "5", "6"], ["1", "2", "3"], ["0", "."]];
type PacePoint = { time: number; wpm: number; accuracy: number };
type Stat = { label: string; value: string | number };

export default function ProfessionalResult({
  name, title = "Your performance report", elapsedMs, duration, score, unit, scoreLabel, stats,
  insight, observations = [], referenceCharacters = false, pace = [], mode, practice, reset,
  share, certificate, modal = false, printable = false, children,
}: {
  name: string; title?: string; elapsedMs: number; duration?: string; score: string | number;
  unit?: string; scoreLabel: string; stats: Stat[]; insight: string; observations?: WeakKey[];
  referenceCharacters?: boolean; pace?: PacePoint[]; mode: DrillMode; practice?: string;
  reset: () => void; share?: () => void; certificate?: CertificateResult; modal?: boolean; printable?: boolean;
  children?: ReactNode;
}) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const article = useRef<HTMLElement>(null);
  const [shareStatus, setShareStatus] = useState("");
  const priority = priorityKeys(observations);
  const supported = mode === "numeric" ? /^[0-9.]$/ : /^[!-~]$/;
  const targets = [...new Set([...priority, ...observations.filter(key => key.errors > 0)
    .sort((a, b) => b.errors - a.errors || b.attempts - a.attempts)]
    .filter(key => supported.test(key.key)).map(key => key.key))].slice(0, 5);

  useEffect(() => {
    if (modal) {
      const element = dialog.current;
      element?.showModal?.();
      return () => element?.close?.();
    }
    article.current?.focus({ preventScroll: true });
    article.current?.scrollIntoView?.({ block: "start" });
  }, [modal]);

  async function shareSummary() {
    if (share) { share(); return; }
    const summary = [name, `${score}${unit ? " " + unit : ""} ${scoreLabel.toLowerCase()}`, ...stats.map(stat => `${stat.label}: ${stat.value}`)].join(" · ");
    const url = window.location.origin + window.location.pathname;
    try {
      if (navigator.share) await navigator.share({ text: summary, url });
      else {
        await navigator.clipboard.writeText(`${summary}\n${url}`);
        setShareStatus("Result copied.");
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setShareStatus(`${summary}\n${url}`);
    }
  }

  const report = (
    <article ref={article} tabIndex={-1} className={styles.report}
      aria-labelledby={id + "-title"} data-certificate-result={certificate ? JSON.stringify(certificate) : undefined}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>WPMTest Professional</p>
        <h2 id={id + "-title"}>{title}</h2>
        <p>{name} · {duration ? `${duration} test · ` : ""}{formatTime(elapsedMs)} elapsed</p>
      </header>

      <section className={styles.score} aria-label="Assessment scores">
        <p>{scoreLabel}</p>
        <div><strong>{score}</strong>{unit && <span> {unit}</span>}</div>
        <dl>{stats.map(stat => <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}</dl>
      </section>

      <div className={styles.overview}>
        <section className={styles.section}>
          <h3>Performance insights</h3>
          <p>{insight}</p>
        </section>
        <section className={styles.plan}>
          <h3>{targets.length ? "Your personalized training plan" : "Your next workout"}</h3>
          <p>{targets.length
            ? <>5 minutes · Focus on <strong>{targets.map(display).join(", ")}</strong>.{priority.length === 0 && " These are observed misses from a small sample."}</>
            : practice ?? "Take another assessment to collect more practice data."}</p>
          <a className={styles.primary} href={workoutLink(mode, targets)}>
            {targets.length ? "Start my personalized workout" : "Open a practice workout"} <ArrowRight size={18} aria-hidden="true" />
          </a>
        </section>
      </div>

      <div className={styles.actions} data-certificate-actions data-professional-result-actions>
        <button type="button" onClick={reset}><RotateCcw size={16} aria-hidden="true" /><span>Retake assessment</span></button>
        <button type="button" onClick={() => void shareSummary()}><Share2 size={16} aria-hidden="true" /><span>Share results</span></button>
        <a href="/professionals/#my-performance">My Performance</a>
        <a href="/professionals/">Professional Skills Center</a>
        {printable && <button type="button" onClick={() => printProfessionalReport(article.current)}>Print or save result</button>}
      </div>
      {shareStatus && <p role="status">{shareStatus}</p>}

      {pace.length > 1 && <PaceChart pace={pace} />}
      {priority.length > 0 && <section className={styles.section}>
        <h3>{referenceCharacters ? "Priority characters in the submitted text" : "Your priority keys"}</h3>
        <p>Ranked by error rate after {minimumKeySamples} {referenceCharacters ? "reference occurrences" : "attempts"}.</p>
        <ul className={styles.priorities}>{priority.map(key => <li key={key.key}>
          <bdi>{display(key.key)}</bdi>
          <div>
            <meter aria-hidden="true" min={0} max={100} value={key.errorRate} />
            <small>{key.errors} {key.errors === 1 ? "error" : "errors"} in {key.attempts} {referenceCharacters ? "reference occurrences" : "attempts"}</small>
          </div>
          <strong>{rate(key.errorRate)}</strong>
        </li>)}</ul>
      </section>}
      {observations.length > 0 && <Heatmap observations={observations} numeric={mode === "numeric"} referenceCharacters={referenceCharacters} />}

      <details className={styles.details}>
        <summary>Detailed scoring breakdown</summary>
        <div className={styles.detailBody}>
          {children}
          {observations.length > 0 && <section>
            <h3>{referenceCharacters ? "Reference character statistics" : "Individual character statistics"}</h3>
            <p>Uppercase, lowercase and punctuation are listed separately. The keyboard map groups shifted characters with their physical keys.</p>
            <table><thead><tr><th scope="col">Character</th><th scope="col">{referenceCharacters ? "Occurrences" : "Attempts"}</th><th scope="col">Errors</th><th scope="col">Error rate</th></tr></thead>
              <tbody>{observations.map(item => <tr key={item.key}><th scope="row"><bdi>{display(item.key)}</bdi></th><td>{item.attempts}</td><td>{item.errors}</td><td>{rate(item.errorRate)}</td></tr>)}</tbody>
            </table>
          </section>}
          {pace.length > 1 && <section>
            <h3>Recorded pace checkpoints</h3>
            <table><thead><tr><th scope="col">Elapsed time</th><th scope="col">Cumulative WPM</th><th scope="col">Accuracy</th></tr></thead>
              <tbody>{pace.map(point => <tr key={point.time}><th scope="row">{formatTime(point.time)}</th><td>{point.wpm}</td><td>{rate(point.accuracy)}</td></tr>)}</tbody>
            </table>
          </section>}
        </div>
      </details>
    </article>
  );
  return modal ? <dialog ref={dialog} className={styles.dialog} aria-labelledby={id + "-title"}
    onCancel={event => { event.preventDefault(); reset(); }}>
      <div className={styles.closeBar}><button className={styles.close} type="button" aria-label="Close performance report" onClick={reset}><X size={20} aria-hidden="true" /></button></div>
      {report}
    </dialog> : report;
}

function PaceChart({ pace }: { pace: PacePoint[] }) {
  const peak = Math.max(...pace.map(point => point.wpm));
  const step = Math.max(5, Math.ceil(peak / 15) * 5);
  const ceiling = step * 3;
  const end = pace[pace.length - 1];
  const start = pace[0];
  const x = (time: number) => 42 + time / end.time * 276;
  const y = (wpm: number) => 106 - wpm / ceiling * 84;
  return <figure className={styles.chart}>
    <figcaption><strong>Typing pace</strong><span> Cumulative correct-input WPM</span></figcaption>
    <svg viewBox="0 0 350 144" role="img" aria-label={`Cumulative correct-input pace peaked at ${peak} WPM and ended at ${end.wpm} WPM over ${formatTime(end.time)}.`}>
      <text x="9" y="12">WPM</text>
      {[0, step, step * 2, ceiling].map(value => <g key={value}>
        <line x1="42" x2="318" y1={y(value)} y2={y(value)} />
        <text x="35" y={y(value) + 4} textAnchor="end">{value}</text>
      </g>)}
      <polyline points={pace.map(point => `${x(point.time)},${y(point.wpm)}`).join(" ")} />
      {pace.map(point => <circle key={point.time} cx={x(point.time)} cy={y(point.wpm)} r="2.7" />)}
      {[0, end.time / 2, end.time].map(time => <text key={time} x={x(time)} y="123" textAnchor="middle">{formatTime(time)}</text>)}
      <text x="180" y="140" textAnchor="middle">Elapsed time</text>
    </svg>
    <p>First checkpoint: {start.wpm} WPM at {formatTime(start.time)}. Finish: {end.wpm} WPM. This chart counts correct inputs, including ones later deleted.</p>
  </figure>;
}

function Heatmap({ observations, numeric, referenceCharacters }: { observations: WeakKey[]; numeric: boolean; referenceCharacters: boolean }) {
  const physical = numeric ? new Map(observations.map(stat => [stat.key, stat])) : physicalKeyStats(observations);
  return <section className={styles.section}>
    <h3>{numeric ? "Numeric keypad performance" : "Keyboard performance"}</h3>
    <div className={styles.keyboard} data-layout={numeric ? "numeric" : "qwerty"} role="group"
      aria-label={numeric ? "Numeric keypad heatmap" : "US QWERTY keyboard heatmap"}>
      {(numeric ? keypad : rows).map((row, index) => <div className={styles.keyRow} key={index}>
        {row.map(rawKey => {
          const key = rawKey === "space" ? " " : rawKey;
          const stat = physical.get(key);
          const status = keyRating(stat);
          const text = display(key);
          const description = `${text}: ${keyRatings[status]}${stat ? `, ${stat.errors} errors in ${stat.attempts} ${referenceCharacters ? "reference occurrences" : "attempts"}` : ""}`;
          return <span key={key} data-rating={status} data-space={key === " " || undefined} title={description}>
            <span aria-hidden="true">{text.toUpperCase()}</span><span className={styles.sr}>{description}</span>
          </span>;
        })}
      </div>)}
    </div>
    <ul className={styles.legend}>{Object.entries(keyRatings).map(([rating, text]) => <li key={rating}><span data-rating={rating} />{text}</li>)}</ul>
    <p className={styles.note}>Practice categories for this attempt. Keys need at least {minimumKeySamples} {referenceCharacters ? "reference occurrences" : "attempts"}. Stronger is 2% errors or less. Priority is at least two errors and a 10% error rate or higher. Other rated keys are marked Improve.</p>
  </section>;
}
