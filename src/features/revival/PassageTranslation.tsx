import styles from '../localized/LocalizedTypingPage.module.css';

const englishArticleOne = [
  'All human beings are born free and equal in dignity and rights.',
  'They are endowed with reason and conscience and should act towards one another in a spirit of brotherhood.',
];
const udhrExtracts: Record<string, number> = {
  maori: 2, cherokee: 2, basque: 2, welsh: 2, irish: 2,
  'scottish-gaelic': 2, manx: 2, 'taiwanese-taigi': 1,
};

export default function PassageTranslation({ id, mode = 'passage' }: { id: string; mode?: string }) {
  const paragraphs = mode === 'passage' ? englishArticleOne.slice(0, udhrExtracts[id] ?? 0) : [];
  return <details className={styles.passageTranslation} lang="en">
    <summary>Show English translation</summary>
    {paragraphs.length > 0 ? <>
      <p>{paragraphs.join(' ')}</p>
      <p>English counterpart: <a href="https://www.un.org/en/about-us/universal-declaration-of-human-rights">United Nations, Universal Declaration of Human Rights, Article 1</a>.</p>
    </> : mode === 'characters' ? <p>This exercise practices letters, marks, or writing patterns. Use the character reference below to identify the symbols and check your keyboard.</p>
      : mode === 'custom' ? <p>This test uses your own text. WPMTest has no English source to match it against.</p>
      : <p>An English translation reviewed against this passage is pending.</p>}
  </details>;
}
