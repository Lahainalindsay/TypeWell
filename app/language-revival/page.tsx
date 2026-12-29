import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import { Breadcrumbs } from '../../src/components/Breadcrumbs';
import { absoluteUrl } from '../../src/lib/seo/site';
import styles from './page.module.css';
import { languageRevivalTitle, revivalStoriesOrigin, revivalStoryUrl } from '../../src/features/revival/pathways';
import { PhotoCredit, responsivePhoto, type EditorialPhoto } from '../../src/features/revival/Photo';
import { collectionArt, coverArt } from './exhibitArt';
import { livingLanguages } from './collectionEditorial';
import { glossikaAffiliateUrl, glossikaArticlePath, glossikaDisclosure } from '../../src/features/partners/glossika';
import hawaiianPhotos from '../../src/features/revival/hawaiianPhotos.json';
import { supportEmail } from '../../src/features/support/contact';
import { discovery } from './discovery';

export const metadata: Metadata = {
  title: 'Living Language Typing Tests & Keyboard Guides | WPMTest',
  description: 'Explore fourteen languages and varieties, with ten full keyboard and typing guides, four character-practice resources and community histories.',
  openGraph: { title: 'Language Revival | WPMTest', description: 'Living languages. A place in the digital world. Explore fourteen languages and varieties, ten full guides and four character-practice resources.', url: absoluteUrl('/language-revival/'), type: 'website', images: [{
    url: absoluteUrl('/images/journal/living-languages-1200.webp'), width: 1200, height: 675,
    alt: 'A Hawaiian elder shares a story with three girls beneath a banyan tree'
  }] },
  twitter: { card: 'summary_large_image', title: 'Language Revival | WPMTest', description: 'Fourteen languages and varieties. Ten full guides. Explore their stories, writing systems and typing practice.' },
  alternates: { canonical: absoluteUrl('/language-revival/') }
};

const topics = [
  'Language correction', 'Educator feedback', 'Resource recommendation',
  'Practice passage suggestion', 'Community story',
];

const communityResources = [
  ['ʻAha Pūnana Leo', 'Hawaiian-medium early education and family resources.', 'https://www.ahapunanaleo.org/resources-1'],
  ['Te Kōhanga Reo', 'Māori language nests and whānau-led immersion.', 'https://www.kohanga.ac.nz/'],
  ['Cherokee Nation Language Department', 'Community classes, syllabary tools and learning materials.', 'https://language.cherokee.gov/'],
  ['Learn Manx', 'Lessons and recordings from Culture Vannin.', 'https://www.learnmanx.com/'],
] as const;

function EditorialImage({ photo, eager = false, sizes }: { photo: EditorialPhoto; eager?: boolean; sizes: string }) {
  return <img src={photo.src} {...responsivePhoto(photo, sizes)} alt={photo.alt} width={photo.width} height={photo.height}
    loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" />;
}

function LanguageFeature({ item, index }: { item: (typeof livingLanguages)[number]; index: number }) {
  const photo = collectionArt[item.id];
  const entry = discovery[item.id];
  const nativeLang = entry?.lang ?? (item.id === 'catalan' ? 'ca' : item.id === 'wenzhounese' ? 'wuu' : 'hak');
  const layout = index < 2 ? 'feature' : index < 6 ? 'horizontal' : 'brief';

  return <article className={styles.card} data-layout={layout} style={{ '--card-tint': item.tint } as CSSProperties}>
    <figure>
      <EditorialImage photo={photo} sizes={layout === 'feature' ? '(max-width: 640px) 92vw, 50vw' : layout === 'horizontal' ? '(max-width: 640px) 30vw, 44vw' : '(max-width: 640px) 27vw, 33vw'} />
      {photo.caption === 'Illustrative scene' && <figcaption>AI-generated illustration</figcaption>}
    </figure>
    <div className={styles.cardBody}>
      <p className={styles.cardLabel}><bdi lang={nativeLang} dir={entry?.rtl ? 'rtl' : 'ltr'}>{item.native}</bdi><span>{item.name}</span></p>
      <h3>{item.headline}</h3>
      <p className={styles.summary}>{item.summary}</p>
      <nav aria-label={`${item.name} resources`} className={styles.cardLinks}>
        <a className={styles.historyLink} href={revivalStoryUrl(item.id)} aria-label={`Explore the history of ${item.name}`}>Explore the history →</a>
        {!item.charactersOnly && <a href={`/language-revival/${item.id}/`}>Discover {item.name} →</a>}
        <a href={item.test} aria-label={`${item.charactersOnly ? "Character practice" : "Practice typing"} in ${item.name}`}>{item.charactersOnly ? 'Character practice' : 'Practice typing'}</a>
        <a href={item.keyboard} aria-label={`${item.charactersOnly ? "Keyboard notes" : "Keyboard setup"} for ${item.name}`}>{item.charactersOnly ? 'Keyboard notes' : 'Keyboard setup'}</a>
      </nav>
    </div>
  </article>;
}

export default function Page() {
  const founderPhoto = hawaiianPhotos['learning-on-the-land'];
  return <main id="main-content" tabIndex={-1} className={styles.page}>
    <div className={styles.wrap}>
      <Breadcrumbs items={[{ name: languageRevivalTitle, url: '/language-revival/' }]} />
      <header className={styles.hero}>
        <div className={styles.heroTitle}>
          <p className={styles.eyebrow}>WPMTest · Language Revival Series</p>
          <h1>Living Languages</h1>
          <p className={styles.heroSubtitle}>Honoring the past and creating space for the future.</p>
        </div>
        <figure className={styles.heroArt}>
          <EditorialImage photo={coverArt} eager sizes="(max-width: 799px) 100vw, 58vw" />
          <figcaption>Learning to string lei together. AI-generated illustration.</figcaption>
        </figure>
        <div className={styles.heroIntro}>
          <p>Throughout history, many languages have been suppressed, forbidden or nearly lost. Yet through the resilience and dedication of their communities, these languages continue to survive, evolve and inspire new generations.</p>
          <p>The Language Revival Series honors these histories, celebrates the people keeping these languages alive and contributes to their ongoing revival in our own small way — by creating a digital space where they can be explored, written and practiced.</p>
          <div className={styles.actions}>
            <a className={styles.primary} href="#language-heading">Explore the Languages</a>
            <a href="#began-heading">Discover Why We Started</a>
          </div>
        </div>
      </header>

      <section className={`${styles.section} ${styles.founder}`} aria-labelledby="began-heading">
        <div className={styles.founderCopy}>
          <p className={styles.eyebrow}>The Story Behind the Series</p>
          <h2 id="began-heading">It Started With Three Little Girls.</h2>
          <p className={styles.dek}>I grew up on Maui barely knowing the Hawaiian language. Now, three little girls are teaching it to me.</p>
          <p className={styles.byline}>By Lindsay Johnson</p>
          <blockquote>“I’m the one who needs the English translation. She might never need it.”</blockquote>
          <details className={styles.founderStory}>
            <summary>Read Lindsay’s full story</summary>
          <p>Growing up on Maui, Hawaiian words were woven into my everyday life. But rarely did I hear people my own age having entire conversations in Hawaiian.</p>
          <p>Today, I’m witnessing something different. Three little girls in my life are growing up surrounded by ʻŌlelo Hawaiʻi. The two oldest attend Hawaiian immersion school and already understand far more than I do.</p>
          <p>As for me? I’m learning alongside the youngest.</p>
          <p>Watching them made me realize that language revitalization isn’t just something we read about in history books. It’s happening right in front of us.</p>
          <p>While developing WPMTest, creating a Hawaiian typing test felt like a natural step. But it also raised a much bigger question.</p>
          <blockquote>If we’re building tools for the way people communicate today, why shouldn’t more languages have a place in them?</blockquote>
          <p>That question became the Language Revival Series.</p>
            <p><a href={`${revivalStoriesOrigin}/#why`}>Read the founder feature on the companion site →</a></p>
          </details>
        </div>
        <figure>
          <EditorialImage photo={founderPhoto} sizes="(max-width: 799px) 92vw, 40vw" />
          <figcaption>Children learning together in a garden. The photograph illustrates shared learning. <PhotoCredit photo={founderPhoto} /></figcaption>
        </figure>
      </section>

      <section className={styles.section} aria-labelledby="language-heading">
        <div className={styles.sectionIntro}>
          <h2 id="language-heading">Living Languages. Extraordinary Stories.</h2>
          <div className={styles.reading}>
            <p>Fourteen languages and varieties, each with its own history, writing traditions and community. Choose a guide for keyboard setup and typing, or explore its story on our companion publication.</p>
          </div>
        </div>
        <div className={styles.collection}>
          {livingLanguages.map((item, index) => <LanguageFeature key={item.id} item={item} index={index} />)}
        </div>
      </section>
    </div>

    <div className={styles.wrap}>
      <section className={styles.section} aria-labelledby="digital-heading">
        <div className={styles.sectionIntro}>
          <h2 id="digital-heading">Beyond the Keyboard</h2>
          <p>Community programmes, dictionaries and listening resources for visitors who want to explore further.</p>
        </div>
        <ul className={styles.learning}>{communityResources.map(([name, detail, href]) => <li key={href}>
          <a href={href}>{name} →</a><p>{detail}</p>
        </li>)}</ul>
        <aside className={styles.affiliate}>
          <p>For listening and speaking practice in selected languages: <a href={glossikaArticlePath}>Glossika language and course guide</a> · <a href={glossikaAffiliateUrl} rel="sponsored">Explore Glossika</a></p>
          <p>{glossikaDisclosure}</p>
        </aside>
      </section>
    </div>

    <section className={styles.community} aria-labelledby="community-heading">
      <div className={styles.wrap} id="closing-heading">
        <h2 id="community-heading">The Future Belongs to Its Speakers.</h2>
        <div className={styles.reading}>
          <p>Fluent speakers, educators and community members: help us keep these resources accurate and respectful. Suggest a correction, recommend a resource or offer language review. Include the language, page and a source where possible.</p>
          <a className={styles.primary} href="/contact/?topic=language-correction&amp;page=/language-revival/">Prepare a private language report →</a>
          <ul className={styles.topics}>{topics.map(topic => <li key={topic}>
            <a href={`mailto:${supportEmail}?subject=${encodeURIComponent(`Language Revival Series — ${topic}`)}&body=${encodeURIComponent('Language or variety:\nPage:\nSuggestion or correction:\nSource (if available):\n')}`}>{topic} →</a>
          </li>)}</ul>
        </div>
      </div>
    </section>

    <div className={styles.wrap}>
      <footer className={styles.footer}>
        <nav aria-label="Living Languages navigation" className={styles.actions}>
          <a href={revivalStoriesOrigin}>Read the companion histories →</a>
          <a href="/">Back to WPMTest →</a>
        </nav>
        <details>
          <summary>Image credits</summary>
          <p>The cover and images labeled as AI-generated depict fictional moments of learning. Other photography is credited below.</p>
          <ul>
            {livingLanguages.map(item => <li key={item.id}>{item.name}: <PhotoCredit photo={collectionArt[item.id]} /></li>)}
            <li>Founder feature: <PhotoCredit photo={founderPhoto} /></li>
          </ul>
        </details>
      </footer>
    </div>
  </main>;
}
