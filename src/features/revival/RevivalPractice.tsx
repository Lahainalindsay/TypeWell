"use client";

import { useEffect, useMemo, useRef, useState } from 'react';
import { trackEvent, metricRange } from "../../analytics";
import { splitGraphemes } from '../../engine/graphemes';
import { useTypingViewport } from '../../hooks/useTypingViewport';
import { revivalTestContent } from './testContent';
import { requestedRevivalDuration, revivalDurations } from './practiceDuration';
import { languagePathways } from './pathways';
import PassageTranslation from './PassageTranslation';
import { passageCollections } from './passageCollection';
import { useRotatingPassage } from './useRotatingPassage';
import PassageReadingAid from './PassageReadingAid';
import RevivalCertificate, { type RevivalResult } from './RevivalCertificate';
import styles from '../localized/LocalizedTypingPage.module.css';
import premium from '../results/specialty.module.css';

export const drillCharacters: Record<string, string> = {
  ...Object.fromEntries(Object.entries(revivalTestContent).map(([id, content]) => [id, content.characters])),
  catalan: 'à è é í ï ò ó ú ü ç l·l', 'hakka-sixian': '四 縣 客 語',
  'hakka-hailu': '海 陸 客 語', wenzhounese: '溫 州 話'
};

export function copyScore(target: string, typed: string, elapsed: number) {
  const expected = splitGraphemes(target), actual = splitGraphemes(typed);
  const correct = actual.filter((character, index) => character === expected[index]).length;
  return { correct, total: actual.length, accuracy: actual.length ? Math.round(correct / actual.length * 100) : 0,
    wpm: elapsed > 0 ? Math.round(correct / 5 / (elapsed / 60000)) : 0 };
}

export default function RevivalPractice({ id, name }: { id: string; name: string }) {
  const content = revivalTestContent[id];
  const passages = passageCollections[id] ?? [];
  const [passageIndex, nextPassage] = useRotatingPassage(id, passages.length);
  const passage = passages[passageIndex];
  const [duration, setDuration] = useState(60);
  useEffect(() => {
    const requested = requestedRevivalDuration(window.location.search);
    if (requested !== undefined) setDuration(requested);
  }, []);
  const [mode, setMode] = useState(content ? 'passage' : 'characters');
  const [custom, setCustom] = useState('');
  const [typed, setTyped] = useState('');
  const [capture, setCapture] = useState('');
  const [start, setStart] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  const [result, setResult] = useState<RevivalResult | null>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const composing = useRef(false);
  useTypingViewport(input);
  const source = mode === 'custom' ? custom.trim() : mode === 'passage' ? passage?.text ?? content?.passage : drillCharacters[id];
  const target = useMemo(() => {
    const text = (source || drillCharacters[id] || '').normalize('NFC');
    const count = Math.max(1, Math.ceil(duration * 15 / Math.max(1, splitGraphemes(text).length)));
    return Array(count).fill(text).join(' ');
  }, [source, duration, id]);
  const expected = useMemo(() => splitGraphemes(target), [target]);
  const promptCharacters = useMemo(() => {
    const entered = splitGraphemes(typed);
    return expected.map((character, index) => {
      const current = index === entered.length;
      const status = current ? 'current'
        : index >= entered.length ? undefined
        : character === entered[index] ? 'correct' : 'incorrect';
      return <span key={index} data-typing-current={current || undefined} className={status}>{character}</span>;
    });
  }, [expected, typed]);
  const elapsed = start === null ? 0 : Math.min(duration * 1000, Math.max(0, now - start));
  const score = copyScore(target, typed, elapsed);
  const direction = content?.direction === 'rtl' ? 'rtl' : 'ltr';

  function finish(time: number, text = typed, startedAt = start ?? time) {
    const elapsed = Math.max(1, Math.min(duration * 1000, time - startedAt));
    const finalScore = copyScore(target, text, elapsed);
    trackEvent("language_test_completed", { language: id, duration, wpmRange: metricRange(finalScore.wpm), accuracyRange: metricRange(finalScore.accuracy) });
    setNow(time); setCapture(text);
    setResult({ ...copyScore(target, text, elapsed), elapsed, completed: new Date().toISOString(), material: mode === 'passage' ? '¶' : mode === 'characters' ? 'Aa' : '✎' });
  }
  useEffect(() => {
    if (start === null || result) return;
    const timer = window.setInterval(() => {
      const time = performance.now();
      if (time - start >= duration * 1000) finish(start + duration * 1000);
      else setNow(time);
    }, 100);
    return () => window.clearInterval(timer);
  }, [start, result, duration, typed, target, mode]);

  function reset() {
    if (mode === 'passage') nextPassage();
    setTyped(''); setCapture(''); setStart(null); setNow(0); setResult(null); composing.current = false;
    requestAnimationFrame(() => input.current?.focus({ preventScroll: true }));
  }
  function update(value: string) {
    const time = performance.now();
    if (start !== null && time - start >= duration * 1000) { finish(start + duration * 1000); return; }
    if (start === null && !value) return;
    if (start === null) { setStart(time); trackEvent("language_test_started", { language: id, duration }); }
    const text = splitGraphemes(value).slice(0, expected.length).join('');
    setTyped(text); setCapture(text); setNow(time);
    if (text === target) finish(time, text, start ?? time);
  }
  const native = languagePathways.find(language => language.id === id)?.native ?? name;
  return <><section className={styles.testPanel} aria-label={`${name} typing test`}>
    <h2>{name} {content ? "Typing Test" : "Character Practice"}</h2>
    <p>Choose your time, then type the text. Each new test brings a different passage.</p>
    {!content && <p>This introductory resource offers character patterns and your own text. It does not supply a reviewed sentence passage. Completed copying results can be printed in English.</p>}
    <div className={styles.resultActions}>
      <label>Duration<select value={duration} disabled={start !== null} onChange={event => setDuration(Number(event.target.value))}>{revivalDurations.map(seconds => <option key={seconds} value={seconds}>{seconds / 60} minute{seconds > 60 ? 's' : ''}</option>)}</select></label>
      <details><summary>Character drills or your own text</summary><label>Test material<select value={mode} disabled={start !== null} onChange={event => setMode(event.target.value)}>{content && <option value="passage">Passages</option>}<option value="characters">Characters and writing patterns</option><option value="custom">My own text</option></select></label></details>
    </div>
    {mode === 'custom' && <label>Your passage<textarea value={custom} disabled={start !== null} maxLength={4000} onChange={event => setCustom(event.target.value)} /><span>Use text you have permission to copy. It stays in this browser.</span></label>}
    <p aria-live="off"><strong>{Math.ceil((duration * 1000 - elapsed) / 1000)} seconds remaining</strong> · {score.wpm} WPM · {score.accuracy}% copy accuracy</p>
    <div className="typing-surface">
    <div data-typing-prompt tabIndex={0} role="region" aria-label={`${name} text to copy`} className="revival-prompt" lang={content?.lang} dir={direction} onClick={() => input.current?.focus({ preventScroll: true })}>
      {promptCharacters}
    </div>
    <textarea aria-label="Type the displayed text" ref={input} lang={content?.lang} dir={direction} disabled={Boolean(result) || (mode === 'custom' && !custom.trim())} value={capture} className="typing-capture-input" autoComplete="off" autoCorrect="off" autoCapitalize="none" spellCheck={false}
      onPaste={event => event.preventDefault()} onDrop={event => event.preventDefault()}
      onCompositionStart={() => { composing.current = true; }}
      onCompositionEnd={event => { composing.current = false; update(event.currentTarget.value); }}
      onChange={event => { setCapture(event.target.value); if (!composing.current) update(event.target.value); }} />
    </div>
    {result && <section className={premium.panel} aria-labelledby="revival-result-title">
      <p className="eyebrow">Test complete</p><h2 id="revival-result-title">Your copying result</h2>
      <div className={premium.stats}>
        <div><span>Words per minute</span><strong>{result.wpm} WPM</strong></div>
        <div><span>Copy accuracy</span><strong>{result.accuracy}%</strong></div>
        <div><span>Matching characters</span><strong>{result.correct}/{result.total}</strong></div>
        <div><span>Time taken</span><strong>{Math.round(result.elapsed / 1000)} s</strong></div>
      </div>
      <p>WPM counts matching grapheme clusters at finish. Corrections replace earlier mistakes in this copying score.</p>
      <div className="actions"><RevivalCertificate id={id} native={native} result={result} /><button type="button" onClick={reset}>{mode === 'passage' ? 'New test' : 'Restart test'}</button></div>
    </section>}
    {!result && <button type="button" onClick={reset}>{mode === 'passage' ? 'New test' : 'Restart test'}</button>}
    <p><a href={`/contact/?topic=language-correction&language=${id}`}>Offer language review or report a passage correction</a>.</p>
    <p>Scoring compares the final copied text with the target after NFC normalization. Corrections replace earlier mistakes. WPM means matching grapheme clusters ÷ 5 ÷ elapsed minutes. Compare the same material, keyboard and duration. The certificate records this copying result and does not certify language fluency.</p>
  </section>{content && (mode === 'passage' && passage ? <PassageReadingAid passage={passage} lang={content.lang} direction={direction} language={id} /> : <PassageTranslation id={id} mode={mode} key={mode} />)}</>;
}
