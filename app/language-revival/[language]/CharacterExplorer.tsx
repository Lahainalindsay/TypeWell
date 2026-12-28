'use client';

import { useState } from 'react';
import type { CharacterNote } from '../../../src/features/revival/guideDetails';
import styles from './guide.module.css';

export function CharacterExplorer({ rows, lang, dir }: { rows: CharacterNote[]; lang: string; dir: 'ltr' | 'rtl' }) {
  const [selected, setSelected] = useState(0);
  const row = rows[selected];
  const [copied, setCopied] = useState('');
  return <div className={styles.explorer}>
    <div className={styles.tiles} role="group" aria-label="Explore characters" dir={dir}>
      {rows.map(({ forms }, index) => <button key={forms} type="button" lang={lang} aria-pressed={selected === index} onClick={() => setSelected(index)}>{forms}</button>)}
    </div>
    <div className={styles.characterNote} aria-live="polite">
      <bdi lang={lang} dir={dir}>{row.forms}</bdi>
      <div><strong>{row.meaning}</strong><p>{row.entry}</p><button type="button" onClick={async () => {
      try { await navigator.clipboard.writeText(row.forms); setCopied('Copied ' + row.forms); }
      catch { setCopied('Select the displayed character to copy it manually.'); }
    }}>Copy character</button><p role="status">{copied}</p></div>
    </div>
  </div>;
}

export function CharacterToolkit({ keys, lang, dir }: { keys: string[]; lang: string; dir: 'ltr' | 'rtl' }) {
  const [status, setStatus] = useState('');
  return <>
    <div className={styles.tiles} dir={dir}>
      {keys.map(key => <button type="button" key={key} lang={lang} aria-label={`Copy ${key}`} onClick={async () => {
        try {
          await navigator.clipboard.writeText(key);
          setStatus(`Copied ${key}`);
        } catch {
          setStatus('Clipboard access is unavailable. Select the character in the text below to copy it.');
        }
      }}>{key}</button>)}
    </div>
    <p role="status">{status}</p>
    <p><bdi lang={lang} dir={dir}>{keys.join(' ')}</bdi></p>
  </>;
}
