export type DiscoveryEntry = {
  headline: string;
  intro: string;
  glyph: string;
  factTitle: string;
  fact: string;
  factSource: string;
  lang: string;
  word: string;
  meaning: string;
  wordSource: string;
  rtl?: boolean;
};

export const discovery: Record<string, DiscoveryEntry> = {
  hawaiian: {
    headline: 'From near silence to a new generation of voices.',
    intro: 'Discover how families, educators and Hawaiian immersion schools are bringing ʻŌlelo Hawaiʻi into everyday life.',
    glyph: 'ʻ ā', factTitle: 'A small mark can change everything.',
    fact: 'The ʻokina marks a glottal stop. The kahakō marks a long vowel. Both belong to the spelling.',
    factSource: 'https://westoahu.hawaii.edu/distancelearning/tips/add-hawaiian-language-keyboard/',
    lang: 'haw', word: 'aloha', meaning: 'Hello, as a greeting', wordSource: 'https://wehe.hilo.hawaii.edu/?q=aloha',
  },
  maori: {
    headline: 'A movement that began with the youngest voices.',
    intro: 'Discover how language nests, families and educators helped transform the future of te reo Māori.',
    glyph: 'ā', factTitle: 'A line above a vowel tells you to hold it longer.',
    fact: 'In te reo Māori, a macron marks a long vowel, as in the first syllable of Māori.',
    factSource: 'https://www.canterbury.ac.nz/study/study-support-info/study-and-discussion-rooms/computer-workrooms/maori-language-keyboard',
    lang: 'mi', word: 'kia ora', meaning: 'Hello, as a greeting', wordSource: 'https://maoridictionary.co.nz/search/?keywords=kia%20ora',
  },
  cherokee: {
    headline: 'The extraordinary story of a writing system.',
    intro: 'Explore Sequoyah’s remarkable syllabary and the communities carrying Cherokee forward.',
    glyph: 'ᎣᏏᏲ', factTitle: 'Three signs. Three syllables.',
    fact: 'Cherokee uses a syllabary. In ᎣᏏᏲ, the symbols stand for the syllables o, si and yo.',
    factSource: 'https://language.cherokee.gov/media/gd4diu54/handbook_verb.pdf#page=5',
    lang: 'chr', word: 'ᎣᏏᏲ', meaning: 'Hello', wordSource: 'https://www.nps.gov/kemo/learn/historyculture/cherokeelanguage.htm',
  },
  basque: {
    headline: 'A shared written language across borders.',
    intro: 'Explore how a common written standard gives speakers of different Basque dialects a way to share books, news and classroom materials.',
    glyph: 'ñ', factTitle: 'One written standard, many dialects.',
    fact: 'Euskara Batua is standard Basque. Its shared spelling makes it possible to publish for readers across dialect regions.',
    factSource: 'https://www.euskaltzaindia.eus/en/',
    lang: 'eu', word: 'kaixo', meaning: 'Hello', wordSource: 'https://turismo.euskadi.eus/webtur00-pagcont/en/contenidos/informacion/atrevete_con_el_euskera/en_def/17_palabras_y_expresiones_para_desenvolverte_en_euskera.html',
  },
  welsh: {
    headline: 'A language you can hear and see.',
    intro: 'Follow Cymraeg from the classroom to broadcasting, and discover how speakers make space for Welsh in everyday public life.',
    glyph: 'ŵ ŷ', factTitle: 'Look for the little roof over a vowel.',
    fact: 'Welsh can mark vowels with a circumflex, including w and y. Check your keyboard can type ŵ and ŷ.',
    factSource: 'https://help.lawmaker.legislation.gov.uk/help/live/typing-welsh-vowels-with-diacritics',
    lang: 'cy', word: 'helo', meaning: 'Hello', wordSource: 'https://careersville.heiw.wales/assets/pdfs/Welsh-in-the-workplace_1681741964.pdf#page=1',
  },
  irish: {
    headline: 'A language that refused to become history.',
    intro: 'Explore the connection between language, identity and Ireland’s continuing language revival.',
    glyph: 'á', factTitle: 'The fada is part of the word.',
    fact: 'The síneadh fada marks a long vowel. Look for the acute accent in fáilte.',
    factSource: 'https://www.teanglann.ie/en/fgb/f%c3%a1ilte',
    lang: 'ga', word: 'fáilte', meaning: 'Welcome', wordSource: 'https://www.teanglann.ie/en/fgb/f%c3%a1ilte',
  },
  'scottish-gaelic': {
    headline: 'A voice from the Highlands and Islands, still heard today.',
    intro: 'Discover how Gaelic education and broadcasting make room for Gàidhlig across Scotland.',
    glyph: 'à', factTitle: 'Look which way the accent leans.',
    fact: 'Modern Scottish Gaelic uses grave accents on long vowels. Notice how the mark in fàilte leans the opposite way from Irish fáilte.',
    factSource: 'https://www.learngaelic.scot/sounds/ai.jsp',
    lang: 'gd', word: 'fàilte', meaning: 'Welcome', wordSource: 'https://www.learngaelic.scot/sounds/ai.jsp',
  },
  manx: {
    headline: 'The story did not end with the last traditional speaker.',
    intro: 'Meet the Isle of Man learners and teachers helping Gaelg reach a new generation.',
    glyph: 'çh', factTitle: 'Two letters for a familiar sound.',
    fact: 'In Manx, çh can make the sound heard at the start of English “church”. You’ll see it in çhengey, meaning “language”.',
    factSource: 'https://www.learnmanx.com/learning/spoken-dictionary/pocket-guide-to-the-manx-language/',
    lang: 'gv', word: 'moghrey mie', meaning: 'Good morning', wordSource: 'https://www.learnmanx.com/learning/beginner/lesson-1---greetings-and-welcome-256/',
  },
  'taiwanese-taigi': {
    headline: 'One language, several ways to put it on the page.',
    intro: 'Explore the place of Tâi-gí in Taiwan’s public life and discover the writing traditions that help people learn and share it.',
    glyph: 'a̍', factTitle: 'Tone can leave a mark on the page.',
    fact: 'In Tâi-lô, the small vertical mark above the a in tsia̍h shows its tone. The practice here follows Taiwan’s Ministry of Education romanization.',
    factSource: 'https://sutian.moe.edu.tw/',
    lang: 'nan-Latn-TW', word: 'tsia̍h', meaning: 'To eat', wordSource: 'https://sutian.moe.edu.tw/zh-hant/su/5570/',
  },
  'sorani-kurdish': {
    headline: 'A literary tradition that reads from right to left.',
    intro: 'Explore Sorani through its poetry, publishing and distinctive written form, with a guide to using its letters on a modern keyboard.',
    glyph: 'ڵ', factTitle: 'What if writing went the other way?',
    fact: 'Sorani is generally written right to left in an Arabic-derived script. Kurmanji commonly uses a Latin-based alphabet.',
    factSource: 'https://assets.publishing.service.gov.uk/media/636cd877e90e07618b9f499c/ROMANIZATION_OF_KURDISH_2022.pdf',
    lang: 'ckb', rtl: true, word: 'سڵاو', meaning: 'Hello', wordSource: 'https://www.westsussex.gov.uk/media/19293/basic_phrases_young_people_kurdish.pdf#page=2',
  },
};
