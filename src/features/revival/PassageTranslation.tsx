import styles from '../localized/LocalizedTypingPage.module.css';
import { hawaiianReadingAids, readingAidUpdated, soraniReadingAid } from './englishReadingAids';

const englishArticleOne = [
  'All human beings are born free and equal in dignity and rights.',
  'They are endowed with reason and conscience and should act towards one another in a spirit of brotherhood.',
];
const udhrExtracts: Record<string, number> = {
  maori: 2, cherokee: 2, basque: 2, welsh: 2, irish: 2,
  'scottish-gaelic': 2, manx: 2, 'taiwanese-taigi': 1,
};

export default function PassageTranslation({ id, mode = 'passage', passages }: { id: string; mode?: string; passages?: readonly string[] }) {
  const paragraphs = mode === 'passage' ? englishArticleOne.slice(0, udhrExtracts[id] ?? 0) : [];
  const hawaiian = id === 'hawaiian' && mode === 'passage' ? (passages ?? hawaiianReadingAids.map(item => item.source)).map(source => hawaiianReadingAids.find(item => item.source.normalize('NFC') === source.normalize('NFC'))) : [];
  const editorial = mode === 'passage' && (id === 'hawaiian' || id === 'sorani-kurdish');
  return <details className={styles.passageTranslation} lang="en">
    <summary>Show English translation</summary>
    {editorial ? <>
      <p>English reading aid · updated <time dateTime={readingAidUpdated}>{readingAidUpdated}</time>. Prepared editorially; fluent-speaker review is welcome. It is outside the scored test.</p>
      {id === 'hawaiian' ? <><p>The test uses these segments in order and repeats them for longer durations.</p><ol>{hawaiian.map((item, index) => <li key={index}>{item ? <><p lang="haw">{item.source}</p><p>{item.english}</p></> : <p>No matching reading aid is available for this segment.</p>}</li>)}</ol></>
        : <><p lang="ckb" dir="rtl">{soraniReadingAid.source}</p><p>{soraniReadingAid.english}</p><p>Source: <a href={soraniReadingAid.sourceUrl}>Soran University graduate-services page</a>.</p></>}
      <p><a href={`/contact/?topic=language-correction&language=${id}`}>Offer a correction or fluent-speaker review</a>.</p>
    </> : paragraphs.length > 0 ? <>
      <p>{paragraphs.join(' ')}</p>
      <p>English counterpart: <a href="https://www.un.org/en/about-us/universal-declaration-of-human-rights">United Nations, Universal Declaration of Human Rights, Article 1</a>.</p>
    </> : mode === 'characters' ? <p>This exercise practices letters, marks, or writing patterns. Use the character reference below to identify the symbols and check your keyboard.</p>
      : mode === 'custom' ? <p>This test uses your own text. WPMTest has no English source to match it against.</p>
      : <p>An English translation reviewed against this passage is pending.</p>}
  </details>;
}
