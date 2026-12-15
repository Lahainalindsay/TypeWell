import { revivalTestContent } from './testContent';

export default function LanguageReviewNote({ id }: { id: string }) {
  const source = revivalTestContent[id];
  return <aside className="language-review-note" aria-label="Sources and language review">
    <h3>Sources and language review</h3>
    {source ? <p>The original passage option preserves the writing in <a href={source.sourceUrl}>{source.sourceTitle}</a>. {source.sourceNote} Additional community and cultural options identify their own sources and review status beside the test.</p>
      : <p>{id === 'hawaiian' ? 'The Hawaiian sentences were prepared for WPMTest. English reading aids are paired with those exact sentences.' : 'This resource offers introductory character patterns and your own text. It does not claim to provide a reviewed sentence collection.'}</p>}
    <p>Source attribution does not imply endorsement or review by that organization. No independent fluent-speaker reviewer is credited yet. Keyboard instructions are based on provider documentation; device behavior can differ.</p>
    <p><a href={`/contact/?topic=language-correction&language=${id}`}>Fluent in this language? Offer proofreading or a correction</a>. Include the passage, writing convention and a reference. A reviewer will only be named with their permission.</p>
  </aside>;
}
