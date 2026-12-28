export type Word = { word: string; meaning: string; wordSource: string };
type Resource = { label: string; url: string };
type GuideEditorial = {
  title: string;
  lead: string;
  family: string;
  script: string;
  color: string;
  tint: string;
  history: string;
  words: Word[];
  resource: Resource;
};

const word = (word: string, meaning: string, wordSource: string): Word => ({ word, meaning, wordSource });
export const wehe = 'https://wehe.hilo.hawaii.edu/?q=';
const cherokee = 'https://language.cherokee.gov/media/gd4diu54/handbook_verb.pdf';
const basque = 'https://tourisme.euskadi.eus/contenidos/recurso_tecnico/aa30_folletos/en_def/folletos/Responsible_tourist_guide.pdf#page=13';
const welsh = 'https://www.learnwelsh.cymru/news/welsh-learner-award-gives-hlehle-a-boost/';
const gaelic = 'https://learngaelic.scot/sol/episodes/ep.jsp?clip=7&prog=27';
const manx = 'https://www.learnmanx.com/learning/spoken-dictionary/pocket-guide-to-the-manx-language/';
const sorani = 'https://govkrd.b-cdn.net/OtherEntities/Board%20of%20Investment/English/Publication/Doing%20Business/Doing%20Business%20in%20Kurdistan%20Region.pdf#page=98';

export const guideEditorial: Record<string, GuideEditorial> = {
  hawaiian: {
    title: 'The Language of the Hawaiian Islands',
    lead: 'ʻŌlelo Hawaiʻi carries generations of knowledge about the ocean, the land, family and genealogy. It was spoken in homes, taught in schools and printed in newspapers. After decades of being pushed out of education, Hawaiian found new room in classrooms through the work of families and educators. Today that work continues in immersion schools, homes and digital spaces.',
    family: 'Polynesian', script: '13-letter alphabet', color: '#365134', tint: '#edf0df',
    history: 'How Hawaiʻi Is Reclaiming Its Voice',
    words: ['pau|Finished, completed', 'paʻu|Soot', 'pāʻū|Skirt', 'paʻū|Moist, damp', 'pūnana|Nest'].map(entry => {
      const [text, meaning] = entry.split('|');
      return word(text, meaning, wehe + encodeURIComponent(text));
    }),
    resource: { label: 'Immersion resources from ʻAha Pūnana Leo', url: 'https://www.ahapunanaleo.org/resources-1' },
  },
  maori: {
    title: 'A Language Raised Together',
    lead: 'Te reo Māori lives wherever people use it together. Kōhanga reo, or language nests, make room for young children to hear and speak it, with whānau at the center. In writing, a small line above a vowel can change how a word sounds and what it means.',
    family: 'Polynesian', script: 'Latin with macrons', color: '#315950', tint: '#e5eee5',
    history: 'The Language Nests That Made Room for Te Reo Māori',
    words: [word('wai', 'Water', 'https://maoridictionary.co.nz/search?keywords=wai'), word('aroha', 'Love, affection', 'https://maoridictionary.co.nz/search?keywords=aroha')],
    resource: { label: 'Explore Te Aka Māori Dictionary', url: 'https://maoridictionary.co.nz/' },
  },
  cherokee: {
    title: 'Read Cherokee One Syllable at a Time',
    lead: 'Say osiyo and you have already heard the three syllables that make up ᎣᏏᏲ. Sequoyah’s syllabary gives those sounds written forms. Today learners can write the same symbols on a phone or computer with Cherokee keyboards.',
    family: 'Iroquoian', script: 'Cherokee syllabary', color: '#78432f', tint: '#f5e8da',
    history: 'How Sequoyah Put Cherokee Into Writing',
    words: [word('ᏩᏙ', 'Thank you', cherokee + '#page=5'), word('ᎠᎹ', 'Water or salt, depending on pronunciation and context', cherokee + '#page=16')],
    resource: { label: 'Explore the Cherokee Nation Language Department', url: 'https://language.cherokee.gov/' },
  },
  basque: {
    title: 'Euskara Across the Western Pyrenees',
    lead: 'A greeting such as kaixo opens the door to Euskara, a language spoken on both sides of the western Pyrenees. Local speech varies. Euskara Batua gives writers, publishers and schools a shared written standard.',
    family: 'Language isolate', script: 'Latin alphabet', color: '#6d4145', tint: '#f3e7e5',
    history: 'How a Shared Written Standard Brought Basque Readers Together',
    words: [word('eskerrik asko', 'Thank you', basque), word('agur', 'Goodbye', basque)],
    resource: { label: 'Explore Euskaltzaindia, the Academy of the Basque Language', url: 'https://www.euskaltzaindia.eus/en/' },
  },
  welsh: {
    title: 'Cymraeg in the Classroom and on the Air',
    lead: 'You can meet Cymraeg in a classroom, on the radio or in a simple bore da. When you read it, look closely at the vowels. The little roof called a to bach can sit above w or y, which makes those two letters a useful keyboard check.',
    family: 'Brittonic Celtic', script: 'Latin with diacritics', color: '#645027', tint: '#f3eddb',
    history: 'How Welsh Speakers Made Room for Cymraeg in Public Life',
    words: [word('diolch', 'Thank you', welsh), word('bore da', 'Good morning', welsh)],
    resource: { label: 'Find courses and learning resources from Learn Welsh', url: 'https://www.learnwelsh.cymru/' },
  },
  irish: {
    title: 'Find Gaeilge in Everyday Life',
    lead: 'Fáilte is a welcome you can read on a sign or hear at the door. Its accent, the síneadh fada, tells you to hold a vowel longer. Start with a few words and see how often the same mark turns up as you read.',
    family: 'Goidelic Celtic', script: 'Latin with the fada', color: '#415d39', tint: '#eaf0dd',
    history: 'The People Making More Room for Irish',
    words: [word('uisce', 'Water', 'https://www.teanglann.ie/en/fgb/uisce'), word('slán', 'Goodbye', 'https://www.teanglann.ie/en/fgb/sl%C3%A1n')],
    resource: { label: 'Browse Irish dictionaries and audio at Teanglann', url: 'https://www.teanglann.ie/en/' },
  },
  'scottish-gaelic': {
    title: 'Gàidhlig From the Islands to the Screen',
    lead: 'Gaelic lessons and broadcasts give you ways to hear Gàidhlig wherever you are. Start with fàilte. The accent slopes down to the right, a pattern you will meet again in modern Scottish Gaelic writing.',
    family: 'Goidelic Celtic', script: 'Latin with grave accents', color: '#524668', tint: '#ede8f3',
    history: 'Gàidhlig Across Generations, Classrooms and Airwaves',
    words: [word('uisge', 'Water', gaelic), word('madainn mhath', 'Good morning', gaelic)],
    resource: { label: 'Listen and learn with LearnGaelic', url: 'https://learngaelic.scot/' },
  },
  manx: {
    title: 'Gaelg on the Isle of Man',
    lead: 'A morning greeting is one way into the language of Ellan Vannin. Read moghrey mie, then hear it from the speakers at Learn Manx. The spelling has patterns of its own, including çh, which sounds like the opening of English “church” in çhengey.',
    family: 'Goidelic Celtic', script: 'Latin alphabet', color: '#76512e', tint: '#f6ebdd',
    history: 'How a New Generation Found Its Way to Manx',
    words: [word('fastyr mie', 'Good afternoon or evening', manx), word('gura mie ayd', 'Thank you, to one person', manx)],
    resource: { label: 'Hear everyday Manx from Learn Manx', url: manx },
  },
  'taiwanese-taigi': {
    title: 'Tâi-gí on the Page',
    lead: 'You may meet Taiwanese Taigi written in Chinese characters or in a romanization such as Tâi-lô and Pe̍h-ōe-jī. The starter words here follow the Ministry of Education’s Tâi-lô spelling. The keyboard guide below also documents the separate Pe̍h-ōe-jī practice setup.',
    family: 'Southern Min', script: 'Characters and romanization', color: '#793d45', tint: '#f5e6e8',
    history: 'The Many Ways Taiwanese Taigi Is Written and Shared',
    words: [word('tsuí', 'Water', 'https://sutian.moe.edu.tw/zh-hant/siannuntiau/tiau/2/ui/tsui2/%E6%B0%B4/'), word('lâng', 'Person', 'https://sutian.moe.edu.tw/zh-hant/su/46/')],
    resource: { label: 'Search Taiwan’s Ministry of Education Taigi dictionary', url: 'https://sutian.moe.edu.tw/' },
  },
  'sorani-kurdish': {
    title: 'Follow Sorani From Right to Left',
    lead: 'Start at the right edge of سڵاو, a Sorani greeting. Sorani normally uses an Arabic-derived script, while Kurmanji commonly appears in a Latin-based alphabet. This guide and its typing test focus on Sorani and the letters a Central Kurdish keyboard supplies.',
    family: 'Iranian', script: 'Right-to-left Arabic-derived script', color: '#40576c', tint: '#e6edf1',
    history: 'Sorani’s Written Tradition Across Borders',
    words: [word('بەیانی باش', 'Good morning', sorani), word('من باشم، سوپاس', 'I’m fine, thanks', sorani)],
    resource: { label: 'Explore the University of Cambridge’s Sorani dictionary reference', url: 'https://www.langcen.cam.ac.uk/resources/langk/data/ku_105.html' },
  },
};
