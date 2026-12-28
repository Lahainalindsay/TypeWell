import GlossikaCard from "../../../src/features/partners/GlossikaCard";
import LanguageReviewNote from "../../../src/features/revival/LanguageReviewNote";
import { preferredStoryUrl } from "../../../src/features/revival/storyLinks";
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '../../../src/components/Breadcrumbs';
import { absoluteUrl, defaultWebsiteOpenGraph } from "../../../src/lib/seo/site";
import { languagePathways, revivalStoryUrl, writingNotes } from '../../../src/features/revival/pathways';
import { guideDetails, setupSources, keyboardLayouts } from '../../../src/features/revival/guideDetails';
import { revivalDurations } from '../../../src/features/revival/practiceDuration';
import type { CSSProperties } from 'react';
import { BookOpen, Compass, Keyboard, Languages, Pencil } from 'lucide-react';
import { splitGraphemes } from '../../../src/engine/graphemes';
import { PhotoCredit, responsivePhoto, type EditorialPhoto } from '../../../src/features/revival/Photo';
import hawaiianPhotos from '../../../src/features/revival/hawaiianPhotos.json';
import { supportDraft, supportEmail } from '../../../src/features/support/contact';
import { discovery } from '../discovery';
import { collectionArt as exhibitArt } from '../exhibitArt';
import FirstWords from '../FirstWords';
import { CharacterExplorer, CharacterToolkit } from './CharacterExplorer';
import { guideEditorial, wehe } from './editorial';
import styles from './guide.module.css';
import DeviceKeyboards from '../../../src/features/revival/DeviceKeyboards';
export const dynamicParams = false;
export function generateStaticParams() { return languagePathways.map(({id}) => ({language: id})); }
export async function generateMetadata({params}: {params: Promise<{language: string}>}): Promise<Metadata> {
 const {language} = await params; const item = languagePathways.find(l => l.id === language); if (!item) return {};
 const url = absoluteUrl(`/language-revival/${item.id}/`);
 return {title: `${item.name} Keyboard Guide & Typing Practice | WPMTest`, description: `Set up a ${item.name} keyboard, learn how to enter its characters and explore typing practice and language history.`, alternates: {canonical: url}, openGraph: { ...defaultWebsiteOpenGraph, url}};
}
const stages = [
  ['discover', 'Discover', Compass], ['characters', 'Characters', Languages],
  ['keyboard-setup', 'Keyboard', Keyboard], ['practice', 'Practice', Pencil], ['story', 'History', BookOpen],
] as const;

const communityTopics = [
  'Suggest a correction', 'Recommend a learning resource', 'Contribute a practice passage',
  'Volunteer as a language reviewer', 'Share your language journey',
];

const hawaiianLetters = Array.from('AEIOUHKLMNPWʻ');
const hawaiianNotes = Object.fromEntries([
  ['ʻ', 'The ʻokina represents a glottal stop, like the break in “uh-oh.”'],
  ...Array.from('AEIOU', letter => [letter, `A vowel that can carry a kahakō, as in ${letter}\u0304.`]),
]);

function GuidePhoto({ photo, priority = false }: { photo: EditorialPhoto; priority?: boolean }) {
  return <figure>
    <img src={photo.src} {...responsivePhoto({ ...photo, mobileSrc: undefined }, '(max-width: 799px) calc(100vw - 32px), 540px')}
      width={photo.width} height={photo.height} alt={photo.alt} decoding="async"
      loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} />
    <figcaption>{photo.caption} <PhotoCredit photo={photo} /></figcaption>
  </figure>;
}

export default async function Page({ params }: { params: Promise<{ language: string }> }) {
  const { language } = await params;
  const item = languagePathways.find(entry => entry.id === language);
  if (!item) notFound();

  const writing = writingNotes[item.id];
  const guide = guideDetails[item.id];
  const editorial = guideEditorial[item.id];
  const feature = discovery[item.id];
  const photo = exhibitArt[item.id];
  const isHawaiian = item.id === 'hawaiian';
  const dir = feature.rtl ? 'rtl' : 'ltr';
  const glyphRows = isHawaiian ? [
    ...hawaiianLetters.map(forms => ({
      forms, meaning: hawaiianNotes[forms] ?? 'A consonant in the Hawaiian alphabet.',
      entry: forms === 'ʻ' ? guide.characters[0].entry : 'Use the matching letter key.',
    })),
    ...guide.characters.slice(1),
  ] : [...guide.characters];
  if (item.id === 'cherokee') {
    glyphRows.unshift(...['Ꭳ', 'Ꮟ', 'Ᏺ'].map((forms, index) => ({
      forms, meaning: `Represents the syllable ${['o', 'si', 'yo'][index]} in ᎣᏏᏲ.`,
      entry: 'Find this symbol in the Cherokee syllabary or phonetic layout chart.',
    })));
  }
  const symbols = [
    ...guide.characters.flatMap(row => row.forms.split(/\s+/)),
    ...(item.id === 'manx' ? ['ç', 'Ç'] : []),
    ...splitGraphemes(feature.word),
  ];
  const toolkit = Array.from(new Set(symbols.filter(symbol =>
    splitGraphemes(symbol).length === 1 && !/^[a-z]$/i.test(symbol))));
  const theme = { '--accent': editorial.color, '--tint': editorial.tint } as CSSProperties;
  const related = languagePathways.filter(entry => entry.id !== item.id)
    .sort((a, b) => Number(guideEditorial[b.id].family === editorial.family) - Number(guideEditorial[a.id].family === editorial.family))
    .slice(0, 3);

  return <main id="main-content" tabIndex={-1} className={styles.guide} style={theme}>
    <Breadcrumbs items={[{ name: 'Language Revival', url: '/language-revival/' }, { name: item.name, url: `/language-revival/${item.id}/` }]} />
    <header className={styles.hero}>
      <GuidePhoto photo={photo} priority />
      <div className={styles.heroCopy}>
        <p className={styles.eyebrow}>Language Revival Series · {item.region}</p>
        <h1><bdi lang={feature.lang} dir={dir}>{item.native}</bdi></h1>
        <p className={styles.dek}>{isHawaiian ? 'A language finding its voice in a new generation.' : feature.headline}</p>
        <p>{feature.intro}</p>
        <div className={styles.actions}>
          <a className={styles.primary} href={item.test}>Start typing in {item.name} →</a>
          <a href="#story">Explore the history ↗</a>
        </div>

      </div>
    </header>
        <dl className={styles.facts}>
          <div><dt>Language family</dt><dd>{editorial.family}</dd></div>
          <div><dt>Writing system</dt><dd>{editorial.script}</dd></div>
          <div><dt>Region</dt><dd>{item.region}</dd></div>
        </dl>
    <nav className={styles.nav} aria-label={`${item.name} pathway`}>
      {stages.map(([id, title, Icon]) => <a key={id} href={`#${id}`}><Icon size={17} aria-hidden="true" />{title}</a>)}
    </nav>

    <section id="discover" className={styles.section}>
      <div className={styles.reading}>
        <h2>{editorial.title}</h2>
        <p>{editorial.lead}</p>
      </div>
      {isHawaiian && <aside className={styles.fact}>
        <h3>A language in print</h3>
        <p>Hawaiian-language newspapers left a written record of community life, history and knowledge.</p>
        <a href="https://www.ahapunanaleo.org/resources-1">Find Hawaiian newspaper collections through ʻAha Pūnana Leo →</a>
      </aside>}
    </section>

    <section id="characters" className={styles.section}>
      <div id="writing-system" className={styles.reading}>
        <h2>{isHawaiian ? 'Meet the Hawaiian alphabet' : item.id === 'cherokee' ? 'Meet the Cherokee syllabary' : `Meet the ${item.name} writing system`}</h2>
        <p>{isHawaiian ? 'The modern Hawaiian alphabet has five vowels, seven other consonants and the ʻokina.' : guide.script}</p>
      </div>
      <CharacterExplorer rows={glyphRows} lang={feature.lang} dir={dir} />
      <aside className={styles.fact}>
        <h3>{isHawaiian ? 'Small marks. Big differences.' : feature.factTitle}</h3>
        <p>{feature.fact}</p>
        {isHawaiian && <div className={styles.marks}>{editorial.words.slice(0, 4).map(entry => <div key={entry.word}>
          <strong lang="haw">{entry.word}</strong>{entry.meaning}
        </div>)}</div>}
        <a href={isHawaiian ? wehe + 'pau' : feature.factSource}>Read the writing reference →</a>
      </aside>
    </section>

    <section id="keyboard-setup" className={styles.section}>
      <h2>Set Up Your {item.name} Keyboard</h2>
      <DeviceKeyboards id={item.id} />
      <h3>Your character toolkit</h3>
      <p>Tap a character to copy it for documents or keyboard setup.</p>
      <CharacterToolkit keys={toolkit} lang={feature.lang} dir={dir} />
      <p>Try typing <bdi lang={feature.lang} dir={dir}>{guide.example}</bdi> to check your keyboard.</p>
      <label className={styles.keyboardCheck}>Try your keyboard
        <textarea rows={2} dir={dir} lang={feature.lang} autoComplete="off" autoCorrect="off" autoCapitalize="none" spellCheck={false} />
      </label>
      <details>
        <summary>Advanced keyboard help and character reference</summary>
        <p><strong>Look for</strong> {guide.keyboard}.</p>
        <p>{guide.method}</p><p>{writing.note}</p>
        <dl className={styles.reference}>{guide.characters.map(row => <div key={row.forms}>
          <dt><bdi lang={feature.lang} dir={dir}>{row.forms}</bdi></dt><dd>{row.meaning} {row.entry}</dd>
        </div>)}</dl>
        <p><a href={keyboardLayouts[item.id].url}>View {keyboardLayouts[item.id].title} →</a></p>
        <ul>{guide.resource && <li><a href={guide.resource.url}>{guide.resource.title}</a></li>}
          {setupSources.map(source => <li key={source.url}><a href={source.url}>{source.title}</a></li>)}</ul>
      </details>
    </section>

    <section id="first-words" className={styles.section}>
      <h2>Your First {item.name} Words</h2>
      <p>Read the meaning, then copy the word at your own pace.</p>
      <div className={styles.panel}><FirstWords languageId={item.id} words={editorial.words}
        extraKeys={isHawaiian ? ['ʻ', 'ā', 'ē', 'ī', 'ō', 'ū'] : []} /></div>
    </section>

    <section id="practice" className={styles.section}>
      <div className={styles.practice}>
        <p className={styles.eyebrow}>{item.name} Keyboard &amp; Typing Guide</p>
        <h2>Ready to Write in {item.name}?</h2>
        <p>Choose a duration in the typing test and copy a passage at your own pace.</p>
        <div className={styles.durations}>{revivalDurations.map((seconds, index) => <a key={seconds} href={`${item.test}?duration=${seconds / 60}`}>
          <strong>{seconds / 60} min →</strong>
          {['Quick start', 'Build confidence', 'Challenge yourself'][index]}
        </a>)}</div>
        <a className={styles.primary} href={item.test}>Begin {item.name} typing practice →</a>
        <p>Completed tests offer printable copying results and certificates. These measure keyboard familiarity and copying accuracy.</p>
        <details><summary>Before you start</summary><ul>{guide.checklist.map(check => <li key={check}>{check}</li>)}</ul></details>
      </div>
    </section>

    <section id="story" className={styles.section}>
      <div className={styles.story}>
        <GuidePhoto photo={isHawaiian ? hawaiianPhotos['culture-and-community'] : photo} />
        <div className={styles.storyCopy}>
          <p className={styles.eyebrow}>The Revival Story</p>
          <h2>{editorial.history}</h2>
          <p>{isHawaiian ? 'Follow the families, educators and communities bringing Hawaiian into classrooms and daily life for a new generation.' : feature.intro}</p>
          <a className={styles.primary} href={revivalStoryUrl(item.id)}>Read the complete history →</a>

        </div>
      </div>
    </section>

    <section className={styles.section} aria-labelledby="further-learning">
      <h2 id="further-learning">Continue Learning {item.name}</h2>
      <ul>
        {isHawaiian && <>
          <li><a href="https://wehe.hilo.hawaii.edu/">University of Hawaiʻi Hawaiian dictionaries</a> — search words and written forms.</li>
          <li><a href="https://www.ahapunanaleo.org/">ʻAha Pūnana Leo</a> — family and early immersion education.</li>
          <li><a href="https://www.olelo.hawaii.edu/">Ka Haka ʻUla O Keʻelikōlani</a> — Hawaiian language education at UH Hilo.</li>
          <li><a href="https://www.hawaii.edu/askus/1767">University of Hawaiʻi keyboard guidance</a> — native layouts and diacritics.</li>
        </>}
        <li><a href={editorial.resource.url}>{editorial.resource.label}</a></li>
        <li><a href={feature.wordSource}>Look up the first practice word</a></li>
      </ul>
      <GlossikaCard id={item.id} />
    </section>

    <section className={styles.section} aria-labelledby="community">
      <h2 id="community">The Future Belongs to Its Speakers.</h2>
      <p className={styles.reading}>Do you speak, teach or study {item.name}, or are you reconnecting with it? Your knowledge can help make this guide more accurate and useful for future learners.</p>
      <ul className={styles.communityLinks}>{communityTopics.map(topic => {
        const draft = supportDraft(topic, absoluteUrl(`/language-revival/${item.id}/`), item.name, '');
        return <li key={topic}><a href={`mailto:${supportEmail}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`}>{topic}</a></li>;
      })}</ul>
      <LanguageReviewNote id={item.id} />
    </section>

    <section className={styles.section} aria-labelledby="next-language">
      <h2 id="next-language">Discover Another Language</h2>
      <div className={styles.related}>{related.map(entry => <a key={entry.id} href={`/language-revival/${entry.id}/`}>
        <GuidePhoto photo={exhibitArt[entry.id]} /><strong><bdi lang={discovery[entry.id].lang}>{entry.native}</bdi></strong><br />{entry.name}<p>{discovery[entry.id].headline}</p>Explore →
      </a>)}</div>
      <a href="/language-revival/#language-heading">See the full Language Revival collection →</a>
    </section>
  </main>;
}
