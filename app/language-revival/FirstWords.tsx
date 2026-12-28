'use client';

import { useRef, useState } from 'react';
import { languagePathways } from '../../src/features/revival/pathways';
import { discovery } from './discovery';
import styles from './page.module.css';

import { splitGraphemes as characters } from '../../src/engine/graphemes';

type Word = Pick<(typeof discovery)[string], 'word' | 'meaning' | 'wordSource'>;

export default function FirstWords({ languageId, words = [], extraKeys = [] }: { languageId?: string; words?: Word[]; extraKeys?: string[] } = {}) {
  const [complete, setComplete] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState('');
  const [result, setResult] = useState('');
  const [composing, setComposing] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const language = languagePathways.find(entry => entry.id === languageId) ?? languagePathways[index];
  const entry = discovery[language.id];
  const example = { ...entry, ...words[wordIndex - 1] };
  const target = characters(example.word);
  const keys = Array.from(new Set([...extraKeys, ...target.filter(character => !/^[a-z ]$/i.test(character))]));
  const dir = example.rtl ? 'rtl' : 'ltr';

  function insert(character: string) {
    const field = input.current;
    if (!field) return;
    const start = field.selectionStart ?? value.length;
    const end = field.selectionEnd ?? start;
    setValue(value.slice(0, start) + character + value.slice(end));
    setResult('');
    requestAnimationFrame(() => {
      field.focus({ preventScroll: true });
      field.setSelectionRange(start + character.length, start + character.length);
    });
  }

  function check() {
    const attempt = characters(value.trim());
    const correct = target.filter((character, position) => character === attempt[position]).length;
    const total = Math.max(target.length, attempt.length);
    setResult(correct === total
      ? 'Exact match. Nicely done!'
      : `${correct} of ${total} characters match in position. Compare the spelling and try again. Use the character keys or keyboard guide anytime.`);
  }

  return <div className={styles.activity} data-guide={Boolean(languageId)}>
    {languageId && <div className={styles.wordProgress}><span>Your first words</span><progress max={words.length + 1} value={complete ? words.length + 1 : wordIndex + 1} aria-label="Vocabulary progress" /></div>}
    {complete ? <div><h3>Practice complete</h3><p>You explored {words.length + 1} words and phrases.</p><button type="button" onClick={() => {setComplete(false);setWordIndex(0);setValue('');setResult('');}}>Start again</button></div> : <>
    <div>
      {languageId ? <p aria-live="polite">Word {wordIndex + 1} of {words.length + 1}</p> : <>
      <label htmlFor="first-words-language">Choose a language</label>
      <select id="first-words-language" value={index} onChange={event => {
        setIndex(Number(event.target.value));
        setValue('');
        setResult('');
      }}>
        {languagePathways.map((entry, position) => <option key={entry.id} value={position}>{entry.name}</option>)}
      </select></>}
      <p id="first-words-example" className={styles.example}><bdi lang={example.lang} dir={dir}>{example.word}</bdi></p>
      <p>{example.meaning} · <a href={example.wordSource}>Word source</a></p>
      {languageId && <div className={styles.keys} aria-label="Browse practice words">
        {[[-1, 'Previous word'], [1, 'Next word']].map(([step, label]) => {
          const next = wordIndex + Number(step);
          return <button key={label} type="button" disabled={next < 0} onClick={() => {
            if (next > words.length) { setComplete(true); return; }
            setWordIndex(next);
            setValue('');
            setResult('');
          }}>{label}</button>;
        })}
      </div>}
    </div>
    <form onSubmit={event => {
      event.preventDefault();
      if (value.trim() && !composing) check();
    }}>
      <label htmlFor="first-words-input">Copy the word or phrase</label>
      <input id="first-words-input" ref={input} value={value} dir={dir} lang={example.lang}
        autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false} maxLength={100}
        aria-describedby="first-words-example first-words-help"
        onCompositionStart={() => { setComposing(true); setResult(''); }}
        onCompositionEnd={event => {
          setComposing(false);
          const committed = event.currentTarget.value;
          setValue(committed);
          setResult(committed.normalize('NFC') === example.word.normalize('NFC') ? 'Exact match. Nicely done!' : '');
        }}
        onChange={event => {
          setValue(event.target.value);
          if (!composing && event.target.value.normalize('NFC') === example.word.normalize('NFC')) setResult('Exact match. Nicely done!');
          else setResult('');
        }} />
      <p id="first-words-help">Copy the spelling and accents. <a href={`/language-revival/${language.id}/#keyboard-setup`}>Open the keyboard guide</a>.</p>
      {keys.length > 0 && <div className={styles.keys} role="group" aria-label="Insert a special character">
        {keys.map(character => <button key={character} type="button" lang={example.lang} onClick={() => insert(character)}>{character}</button>)}
      </div>}
      <div className={styles.actions}>
        <button className={styles.primary} disabled={!value.trim() || composing}>Check my spelling</button>
        <a href={language.test}>Full {language.name} typing test →</a>
      </div>
      <p className={styles.result} role="status" aria-atomic="true">{result}</p>
    </form></>}
  </div>;
}
