'use client';

import { useState } from 'react';
import styles from './guide.module.css';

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
