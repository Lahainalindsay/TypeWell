import GlossikaCard from '../../../src/features/partners/GlossikaCard';
import LanguageReviewNote from '../../../src/features/revival/LanguageReviewNote';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '../../../src/components/Breadcrumbs';
import { absoluteUrl, defaultWebsiteOpenGraph } from '../../../src/lib/seo/site';
import { languagePathways, revivalStoryUrl, writingNotes } from '../../../src/features/revival/pathways';
import { guideDetails, keyboardLayouts } from '../../../src/features/revival/guideDetails';
import type { CSSProperties } from 'react';
import { BookOpen, Compass, Keyboard, Languages, Pencil } from 'lucide-react';
import { splitGraphemes } from '../../../src/engine/graphemes';
import { PhotoCredit, responsivePhoto, type EditorialPhoto } from '../../../src/features/revival/Photo';
import hawaiianPhotos from '../../../src/features/revival/hawaiianPhotos.json';
import { discovery } from '../discovery';
import { collectionArt as exhibitArt } from '../exhibitArt';
import { CharacterToolkit } from './CharacterToolkit';
import { guideEditorial, guideResources } from './editorial';
import styles from './guide.module.css';
import DeviceKeyboards from '../../../src/features/revival/DeviceKeyboards';

export const dynamicParams = false;
export function generateStaticParams() { return languagePathways.map(({ id }) => ({ language: id })); }
export async function generateMetadata({ params }: { params: Promise<{ language: string }> }): Promise<Metadata> {
  const { language } = await params;
  const item = languagePathways.find(entry => entry.id === language);
  if (!item) return {};
  const url = absoluteUrl(`/language-revival/${item.id}/`);
  return { title: `${item.name} Keyboard Guide & Typing Practice | WPMTest`, description: `Set up a ${item.name} keyboard, learn how to enter its characters and explore typing practice and language history.`, alternates: { canonical: url }, openGraph: { ...defaultWebsiteOpenGraph, url } };
}
const stages = [
  ['discover', 'Discover', Compass], ['characters', 'Writing', Languages],
  ['keyboard-setup', 'Keyboard', Keyboard], ['practice', 'Typing', Pencil], ['story', 'Go Deeper', BookOpen],
] as const;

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
  const dir = feature.rtl ? 'rtl' : 'ltr';
  const symbols = [...guide.characters.flatMap(row => row.forms.split(/\s+/)), ...(item.id === 'manx' ? ['ç', 'Ç'] : [])];
  const toolkit = Array.from(new Set(symbols.filter(symbol => splitGraphemes(symbol).length === 1 && !/^[a-z]$/i.test(symbol))));
  const theme = { '--accent': editorial.color, '--tint': editorial.tint } as CSSProperties;
  const useOriginalPalette = item.id === 'hawaiian' || item.id === 'maori';
  const resources = guideResources[item.id] ?? [editorial.resource];

  return <main id="main-content" tabIndex={-1} className={useOriginalPalette ? styles.guide : `${styles.guide} ${styles.languagePalette}`} style={theme}>
    <Breadcrumbs items={[{ name: 'Language Revival', url: '/language-revival/' }, { name: item.name, url: `/language-revival/${item.id}/` }]} />
    <section id="discover" aria-label="Discover the Language">
      <header className={styles.hero}>
        <GuidePhoto photo={photo} priority />
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Discover the Language</p>
          <h1><bdi lang={feature.lang} dir={dir}>{item.native}</bdi></h1>
          <p className={styles.identity}>{item.name} · {item.region}</p>
          <p className={styles.dek}>{item.id === 'hawaiian' ? 'A language finding its voice in a new generation.' : feature.headline}</p>
          <p>{feature.intro}</p>
          <a href="#keyboard-setup">Set Up Your Keyboard →</a>
        </div>
      </header>
      <dl className={styles.facts}>
        <div><dt>Language family</dt><dd>{editorial.family}</dd></div>
        <div><dt>Writing system</dt><dd>{editorial.script}</dd></div>
        <div><dt>Region</dt><dd>{item.region}</dd></div>
      </dl>
    </section>
    <nav className={styles.nav} aria-label={`${item.name} pathway`}>
      {stages.map(([id, title, Icon]) => <a key={id} href={`#${id}`}><Icon size={17} aria-hidden="true" />{title}</a>)}
    </nav>

    <section id="characters" className={styles.section} aria-labelledby="writing-system">
      <p className={styles.chapter}>01 / The written language</p>
      <h2 id="writing-system">Understanding the Writing System</h2>
      <div className={styles.writingDisplay}>
        <bdi className={styles.writingSample} lang={feature.lang} dir={dir}>{writing.sample}</bdi>
        <div className={styles.reading}>
          <p>{guide.script}</p>
          <p>{feature.fact}</p>
          <a href={feature.factSource}>Writing reference →</a>
        </div>
      </div>
    </section>

    <section id="keyboard-setup" className={styles.section} aria-labelledby="keyboard-heading">
      <p className={styles.chapter}>02 / Make room on your keyboard</p>
      <h2 id="keyboard-heading">Set Up Your {item.name} Keyboard</h2>
      <DeviceKeyboards id={item.id} />
      {toolkit.length > 0 && <div className={styles.copyUtility}>
        <h3>Characters to Copy</h3>
        <p>Need a difficult character? Copy it for use in the typing test or your own writing.</p>
        <CharacterToolkit keys={toolkit} lang={feature.lang} dir={dir} />
      </div>}
      <details>
        <summary>Advanced keyboard reference</summary>
        <p><strong>Look for</strong> {guide.keyboard}.</p>
        <p>{guide.method}</p><p>{writing.note}</p>
        <p><a href={keyboardLayouts[item.id].url}>View {keyboardLayouts[item.id].title} →</a></p>
        {guide.resource && <p><a href={guide.resource.url}>{guide.resource.title} →</a></p>}
      </details>
    </section>

    <section id="practice" className={styles.section} aria-labelledby="typing-heading">
      <div className={styles.typingFeature}>
        <div><p className={styles.chapter}>03 / Put your keyboard to use</p>
          <h2 id="typing-heading">Write in {item.name}.</h2>
          <p>Put your keyboard to use with {item.name} passages in the existing typing test. Choose 1, 3 or 5 minutes on the test page.</p>
        </div>
        <a className={styles.primary} href={item.test}>Start Typing in {item.name}</a>
      </div>
    </section>

    <section id="story" className={styles.section} aria-labelledby="deeper-heading">
      <p className={styles.chapter}>04 / Beyond writing and typing</p>
      <h2 id="deeper-heading">Go Deeper Into {item.name}</h2>
      <div className={styles.story}>
        <GuidePhoto photo={item.id === 'hawaiian' ? hawaiianPhotos['culture-and-community'] : photo} />
        <div className={styles.storyCopy}>
          <p className={styles.eyebrow}>Discover the History</p>
          <h3>{editorial.history}</h3>
          <a className={styles.primary} href={revivalStoryUrl(item.id)}>Explore the History</a>
        </div>
      </div>
      <GlossikaCard id={item.id} name={item.name} context="guide" />
      <div className={styles.resourceFeature}>
        <h3 id="further-learning">Explore Additional Resources</h3>
        <ul>{resources.map(resource => <li key={resource.url}><a href={resource.url}>{resource.label} →</a></li>)}</ul>
      </div>
    </section>

    <aside id="community" className={styles.communityNote} aria-label="Community corrections and sources">
      <p>Speak, teach or research {item.name}? <a href={`/contact/?topic=language-correction&language=${item.id}&page=/language-revival/${item.id}/`}>Suggest a correction, recommend a resource or offer language review →</a></p>
      <details><summary>Sources and language review</summary><LanguageReviewNote id={item.id} /></details>
    </aside>
    <footer className={styles.guideFooter}><a href="/language-revival/#language-heading">Explore all fourteen languages and varieties →</a></footer>
  </main>;
}
