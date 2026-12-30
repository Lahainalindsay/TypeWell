import { languages, practicePath } from '../../src/features/revival/content';
import { languagePathways } from '../../src/features/revival/pathways';
import { guideEditorial } from './[language]/editorial';

const stories: Record<string, [headline: string, summary: string]> = {
  hawaiian: ['How Families and Educators Helped Revive ʻŌlelo Hawaiʻi', 'Meet the families and educators who brought Hawaiian back into classrooms and made room for it at home.'],
  maori: ['A Movement That Began With Children', 'In kōhanga reo, children heard te reo Māori throughout the day, with families at the heart of the movement.'],
  welsh: ['When Speaking Welsh Brought Punishment', 'Follow Cymraeg from the classrooms where children were punished for speaking it to the schools and broadcasts that carry it today.'],
  cherokee: ['The Writing System That Changed Cherokee History', 'Sequoyah’s syllabary gave Cherokee speakers a way to write in their own language. Its characters are still taught and used today.'],
  manx: ['The Language That Refused to Disappear', 'Recordings, teaching and a new generation of speakers helped carry Gaelg beyond the lifetime of its last traditional native speaker.'],
  irish: ['A Language and the People Keeping It in Use', 'Explore how families, educators and communities make space for Gaeilge in daily life.'],
  'scottish-gaelic': ['The Stories Gàidhlig Carries', 'From the Highlands and Islands to classrooms and broadcasts, follow the voices that carry Gaelic across generations.'],
  basque: ['A Common Page for Many Basque Voices', 'Euskara Batua gave speakers across dialect regions a shared written standard for the classroom, the newspaper and the bookshelf.'],
  'taiwanese-taigi': ['Making Room for the Language Heard at Home', 'Explore how Tâi-gí speakers made more room for their language in public life, and the different ways it appears in writing.'],
  'sorani-kurdish': ['A Literary Tradition Across Borders', 'Follow Sorani through poetry, publishing and the right-to-left script that readers use across communities.'],
  catalan: ['Catalan’s Return to the Classroom', 'Follow Catalan through restrictions under Franco in Spain and its renewed place in education, publishing and public life.'],
  'hakka-sixian': ['The Right to Hear Sixian Hakka', 'Explore Taiwan’s Hakka language-rights movement and the work of passing on Sixian in families and schools.'],
  'hakka-hailu': ['Making Space for Hailu’s Distinct Voice', 'Meet a Hakka variety with its own sound and discover how teaching and broadcasting make room for it.'],
  wenzhounese: ['A Language Carried Between Homes', 'Follow Wenzhounese from Wenzhou to diaspora communities, where families pass it on in multilingual households.'],
};

const characterPracticeTints: Record<string, string> = {
  catalan: '#f7e9c8',
  'hakka-sixian': '#dfedef',
  'hakka-hailu': '#e6e8f5',
  wenzhounese: '#eee2d8',
};

const full = languagePathways.map(item => ({ ...item, charactersOnly: false, keyboard: `/language-revival/${item.id}/#keyboard-setup` }));
const extra = languages.filter(item => !languagePathways.some(feature => feature.id === item.id)).map(item => ({
  ...item,
  charactersOnly: true,
  test: practicePath(item.id),
  keyboard: `${practicePath(item.id)}#keyboard-setup`,
}));

const order = [
  'hawaiian', 'maori', 'welsh', 'cherokee', 'manx', 'irish', 'scottish-gaelic',
  'basque', 'catalan', 'taiwanese-taigi', 'hakka-sixian', 'hakka-hailu', 'sorani-kurdish', 'wenzhounese',
];
export const livingLanguages = [...full, ...extra]
  .sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))
  .map(item => ({ ...item, headline: stories[item.id][0], summary: stories[item.id][1], tint: guideEditorial[item.id]?.tint ?? characterPracticeTints[item.id] }));
