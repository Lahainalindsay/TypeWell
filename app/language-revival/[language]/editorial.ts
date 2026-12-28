type Resource = { label: string; url: string };
type GuideEditorial = {
  family: string;
  script: string;
  color: string;
  tint: string;
  history: string;
  resource: Resource;
};

export const guideEditorial: Record<string, GuideEditorial> = {
  hawaiian: {
    family: 'Polynesian', script: '13-letter alphabet', color: '#365134', tint: '#edf0df',
    history: 'How Hawaiʻi Is Reclaiming Its Voice',
    resource: { label: 'Immersion resources from ʻAha Pūnana Leo', url: 'https://www.ahapunanaleo.org/resources-1' },
  },
  maori: {
    family: 'Polynesian', script: 'Latin with macrons', color: '#315950', tint: '#e5eee5',
    history: 'The Language Nests That Made Room for Te Reo Māori',
    resource: { label: 'Explore Te Aka Māori Dictionary', url: 'https://maoridictionary.co.nz/' },
  },
  cherokee: {
    family: 'Iroquoian', script: 'Cherokee syllabary', color: '#78432f', tint: '#f5e8da',
    history: 'How Sequoyah Put Cherokee Into Writing',
    resource: { label: 'Explore the Cherokee Nation Language Department', url: 'https://language.cherokee.gov/' },
  },
  basque: {
    family: 'Language isolate', script: 'Latin alphabet', color: '#6d4145', tint: '#f3e7e5',
    history: 'How a Shared Written Standard Brought Basque Readers Together',
    resource: { label: 'Explore Euskaltzaindia, the Academy of the Basque Language', url: 'https://www.euskaltzaindia.eus/en/' },
  },
  welsh: {
    family: 'Brittonic Celtic', script: 'Latin with diacritics', color: '#645027', tint: '#f3eddb',
    history: 'How Welsh Speakers Made Room for Cymraeg in Public Life',
    resource: { label: 'Find courses and learning resources from Learn Welsh', url: 'https://www.learnwelsh.cymru/' },
  },
  irish: {
    family: 'Goidelic Celtic', script: 'Latin with the fada', color: '#415d39', tint: '#eaf0dd',
    history: 'The People Making More Room for Irish',
    resource: { label: 'Browse Irish dictionaries and audio at Teanglann', url: 'https://www.teanglann.ie/en/' },
  },
  'scottish-gaelic': {
    family: 'Goidelic Celtic', script: 'Latin with grave accents', color: '#524668', tint: '#ede8f3',
    history: 'Gàidhlig Across Generations, Classrooms and Airwaves',
    resource: { label: 'Listen and learn with LearnGaelic', url: 'https://learngaelic.scot/' },
  },
  manx: {
    family: 'Goidelic Celtic', script: 'Latin alphabet', color: '#76512e', tint: '#f6ebdd',
    history: 'How a New Generation Found Its Way to Manx',
    resource: { label: 'Hear everyday Manx from Learn Manx', url: 'https://www.learnmanx.com/' },
  },
  'taiwanese-taigi': {
    family: 'Southern Min', script: 'Characters and romanization', color: '#793d45', tint: '#f5e6e8',
    history: 'The Many Ways Taiwanese Taigi Is Written and Shared',
    resource: { label: 'Search Taiwan’s Ministry of Education Taigi dictionary', url: 'https://sutian.moe.edu.tw/' },
  },
  'sorani-kurdish': {
    family: 'Iranian', script: 'Right-to-left Arabic-derived script', color: '#40576c', tint: '#e6edf1',
    history: 'Sorani’s Written Tradition Across Borders',
    resource: { label: 'Explore the University of Cambridge’s Sorani dictionary reference', url: 'https://www.langcen.cam.ac.uk/resources/langk/data/ku_105.html' },
  },
};

// Short, language-specific destinations; typing and historical articles have their own sections.
export const guideResources: Record<string, Resource[]> = {
  hawaiian: [
    { label: 'University of Hawaiʻi Hawaiian dictionaries', url: 'https://wehe.hilo.hawaii.edu/' },
    guideEditorial.hawaiian.resource,
  ],
  maori: [guideEditorial.maori.resource, { label: 'Te Kōhanga Reo — whānau-led immersion', url: 'https://www.kohanga.ac.nz/' }],
  'sorani-kurdish': [guideEditorial['sorani-kurdish'].resource, { label: 'Kurdish Central — script and language resources', url: 'https://kurdishcentral.org/' }],
};
