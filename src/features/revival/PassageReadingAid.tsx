import type { PracticePassage } from './passageCollection';
import { passageCollectionUpdated } from './passageCollection';
import styles from '../localized/LocalizedTypingPage.module.css';

export function PassageSource({ passage }: { passage: PracticePassage }) {
  return <p>{passage.kind === 'editorial' ? 'Original WPMTest practice text · editorial draft; fluent review pending. Cultural background: ' : 'Short published excerpt · source wording retained: '}<a href={passage.sourceUrl} target="_blank" rel="noopener noreferrer">{passage.sourceTitle}</a>. {passage.kind === 'editorial' && 'The linked source supports background, not the wording or translation. Community scenes are illustrative.'} The text repeats for the chosen duration.</p>;
}
export default function PassageReadingAid({ passage, lang, direction, language }: { passage: PracticePassage; lang: string; direction?: 'rtl' | 'ltr'; language: string }) {
  return <details className={styles.passageTranslation} lang="en"><summary>Show English reading aid · {passage.title}</summary><p>The English below matches this passage and is outside the scored test.</p><PassageSource passage={passage} /><p lang={lang} dir={direction}>{passage.text}</p><p>{passage.english}</p><p>{passage.kind === 'editorial' ? 'Editorial wording and English aid await independent fluent-speaker review.' : 'English counterpart or reading aid; source publication does not imply endorsement of WPMTest.'} Updated <time dateTime={passageCollectionUpdated}>{passageCollectionUpdated}</time>.</p><p><a href={`/contact/?topic=language-correction&language=${language}`}>Suggest a correction or offer fluent-language review</a>.</p></details>;
}
