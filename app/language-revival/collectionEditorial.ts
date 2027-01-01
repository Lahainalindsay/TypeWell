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
};

const order = [
  'hawaiian', 'maori', 'welsh', 'cherokee', 'manx', 'irish', 'scottish-gaelic',
  'basque', 'taiwanese-taigi', 'sorani-kurdish',
];
export const livingLanguages = [...languagePathways]
  .sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))
  .map(item => ({
    ...item,
    keyboard: `/language-revival/${item.id}/#keyboard-setup`,
    headline: stories[item.id][0],
    summary: stories[item.id][1],
    tint: guideEditorial[item.id].tint,
  }));
