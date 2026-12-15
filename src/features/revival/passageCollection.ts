import additions from './themedPassages.json';
import hawaiianExtensions from './hawaiianExtensions.json';
import { revivalTestContent } from './testContent';
import { hawaiianReadingAids, soraniReadingAid } from './englishReadingAids';

export type PracticePassage = { id: string; title: string; text: string; english: string; sourceUrl: string; sourceTitle: string; kind: string };
export const passageCollectionUpdated = '2026-12-15';
const udhrEnglish = 'All human beings are born free and equal in dignity and rights. They are endowed with reason and conscience and should act towards one another in a spirit of brotherhood.';
export const passageCollections: Record<string, PracticePassage[]> = Object.fromEntries(Object.entries(additions).map(([id, extra]) => {
  const original = revivalTestContent[id];
  const first: PracticePassage = id === 'hawaiian'
    ? { id: 'original', title: 'Everyday Hawaiian · original collection', text: hawaiianReadingAids.map(item => item.source).join(' '), english: hawaiianReadingAids.map(item => item.english).join(' '), sourceUrl: '/haw/hawaiian-typing-test/', sourceTitle: 'WPMTest · original Hawaiian practice sentences', kind: 'editorial' }
    : { id: 'original', title: id === 'sorani-kurdish' ? 'Original · university services' : 'Original · human rights', text: original.passage, english: id === 'sorani-kurdish' ? soraniReadingAid.english : id === 'taiwanese-taigi' ? udhrEnglish.split('. ')[0] + '.' : udhrEnglish, sourceUrl: original.sourceUrl, sourceTitle: original.sourceTitle, kind: 'source-excerpt' };
  return [id, id === 'hawaiian' ? [...hawaiianReadingAids.map((item, index) => ({ ...first, id: `everyday-${index + 1}`, title: `Everyday Hawaiian ${index + 1}`, text: item.source + " " + hawaiianExtensions[index].text, english: item.english + " " + hawaiianExtensions[index].english })), ...extra] : [first, ...extra]];
}));
export function nextPassageIndex(index: number, total: number) { return (index + 1) % total; }
