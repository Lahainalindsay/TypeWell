import type { Metadata } from 'next';
import { Breadcrumbs } from '../../src/components/Breadcrumbs';
import { absoluteUrl } from '../../src/lib/seo/site';
import styles from './page.module.css';
import { languagePathways, languageRevivalTitle, revivalStoriesOrigin, revivalStoryUrl } from '../../src/features/revival/pathways';
import { preferredStoryUrl } from '../../src/features/revival/storyLinks';
import { PhotoCredit, responsivePhoto, type EditorialPhoto } from '../../src/features/revival/Photo';
import { collectionArt, coverArt } from './exhibitArt';
import { livingLanguages } from './collectionEditorial';
import { glossikaAffiliateUrl, glossikaArticlePath, glossikaDisclosure } from '../../src/features/partners/glossika';
import hawaiianPhotos from '../../src/features/revival/hawaiianPhotos.json';
import { supportEmail } from '../../src/features/support/contact';
import { discovery } from './discovery';
import FirstWords from './FirstWords';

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

  return <article className={styles.card} data-layout={layout}>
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
          <h1>Every language has a story. <span>Every voice deserves a future.</span></h1>
        </div>
        <figure className={styles.heroArt}>
          <EditorialImage photo={coverArt} eager sizes="(max-width: 799px) 100vw, 58vw" />
          <figcaption>Learning to string lei together. AI-generated illustration.</figcaption>
        </figure>
        <div className={styles.heroIntro}>
          <p>Across generations, languages have been silenced, suppressed and pushed to the margins. Yet through the determination of families, educators and communities, many are finding their way back into classrooms, homes and everyday life.</p>
          <p>Discover their histories, celebrate their resilience and explore how these languages are being carried into the digital age.</p>
          <div className={styles.actions}>
            <a className={styles.primary} href="#language-heading">Explore Living Languages</a>
            <a href="#began-heading">Discover How It Started ↓</a>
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
            <p>Some were forbidden in classrooms. Some came close to losing their last traditional native speakers. Others endured generations of pressure to disappear.</p>
            <p>Their histories are different, but each reveals the extraordinary importance of the people who continue to speak, teach and carry these languages forward.</p>
            <p>Explore their stories. Discover their writing systems. Experience their languages through typing.</p>
          </div>
        </div>
        <div className={styles.collection}>
          {livingLanguages.map((item, index) => <LanguageFeature key={item.id} item={item} index={index} />)}
        </div>
      </section>
    </div>

    <section className={styles.words} aria-labelledby="words-heading">
      <div className={styles.wrap}>
        <div className={styles.sectionIntro}>
          <h2 id="words-heading">More Than Words</h2>
          <p>One mark can change a sound or meaning. A Cherokee character can carry a whole syllable. When a keyboard or font drops part of the writing, readers can lose part of the word.</p>
        </div>
        <div className={styles.facts}>
          {languagePathways.map(item => {
            const entry = discovery[item.id];
            const glyph = item.id === 'hawaiian' ? 'ʻ ā ē ī ō ū' : item.id === 'cherokee' ? 'Ꮳ' : entry.glyph;
            return <article className={styles.fact} key={item.id}>
              <bdi className={styles.glyph} lang={entry.lang} dir={entry.rtl ? 'rtl' : 'ltr'} aria-hidden="true">{glyph}</bdi>
              <div>
                <a className={styles.eyebrow} href={`/language-revival/${item.id}/#characters`}>{item.name}</a>
                <h3>{entry.factTitle}</h3>
                <p>{entry.fact} <a href={entry.factSource} aria-label={`Source for the ${item.name} writing note`}>Source</a></p>
              </div>
            </article>;
          })}
        </div>
      </div>
    </section>

    <div className={styles.wrap}>
      <section className={`${styles.section} ${styles.practice}`} aria-labelledby="practice-heading">
        <h2 id="practice-heading">Your First Words in Another Language</h2>
        <p>Choose a language, read the meaning and try copying one word or phrase. Use the character keys or keyboard guide whenever you need them.</p>
        <FirstWords />
      </section>
    </div>

    <section className={styles.history} aria-labelledby="history-heading">
      <div className={`${styles.wrap} ${styles.historyInner}`}>
        <div>
          <h2 id="history-heading">When Speaking Became an Act of Resistance</h2>
          <p>For some children, the voice they brought from home could earn them punishment at school. Colonial education systems and government language policies narrowed where people could speak and learn in their own languages. Elsewhere, discrimination and pressure to use a dominant language made it harder to pass a language on at home.</p>
          <p>In Hawaiʻi, the <a href="https://hawaiipublicschools.org/academics/hawaiian-education/mo%CA%BBaukala-o-ka-papahana-kaiapuni/">1896 education law made English the medium of instruction</a>. In Aotearoa, Māori families built <a href="https://teara.govt.nz/en/maori-education-matauranga/page-5">kōhanga reo, or language nests</a>, where children could grow up hearing and speaking te reo Māori.</p>
          <p>Each history is different. The stories turn on decisions made by people who kept teaching, writing, speaking and making space for the next generation.</p>
        </div>
        <nav aria-label="Language revival articles">
          <h3>Read the sourced histories</h3>
          <ul>{livingLanguages.map(item => <li key={item.id}><a href={preferredStoryUrl(item.id)}>{item.name} →</a></li>)}</ul>
          <a href={revivalStoriesOrigin}>Visit the companion history site →</a>
        </nav>
      </div>
    </section>

    <div className={styles.wrap}>
      <section className={styles.section} aria-labelledby="digital-heading">
        <div className={styles.sectionIntro}>
          <h2 id="digital-heading">Keep Learning. Keep Listening.</h2>
          <p>Start with the people teaching and speaking these languages. Then try putting a few words on your own screen.</p>
        </div>
        <ul className={styles.learning}>{communityResources.map(([name, detail, href]) => <li key={href}>
          <a href={href}>{name} →</a><p>{detail}</p>
        </li>)}</ul>
        <div className={styles.actions}>
          <a href="#language-heading">Find a keyboard guide or typing test ↑</a>
          <a href="#history-heading">Browse historical sources ↑</a>
        </div>
        <aside className={styles.affiliate}>
          <p><a href={glossikaArticlePath}>Glossika language and course guide</a> · <a href={glossikaAffiliateUrl} rel="sponsored">Explore Glossika</a></p>
          <p>{glossikaDisclosure}</p>
        </aside>
      </section>
    </div>

    <section className={styles.community} aria-labelledby="closing-heading">
      <div className={styles.wrap}>
        <h2 id="closing-heading">The Future Belongs to Its Speakers.</h2>
        <div className={styles.reading}>
          <p>The people who speak, teach and carry these languages forward hold knowledge that no website can replace.</p>
          <p>If you are a fluent speaker, educator, researcher or member of a language community, we welcome your knowledge, corrections and suggestions.</p>
          <p>Help us make these resources more accurate, respectful and useful for the people learning and using these languages.</p>
          <a className={styles.primary} href="#community-heading">Help Us Get It Right ↓</a>
        </div>
      </div>
    </section>

    <div className={styles.wrap}>
      <section className={styles.feedback} aria-labelledby="community-heading">
        <h2 id="community-heading">Help Us Get It Right</h2>
        <p className={styles.reading}>Tell us which language and page you’re writing about. For corrections, include the original text, your suggested spelling or translation, and a source if you have one. The individual guides show their source and review status.</p>
        <a className={styles.primary} href="/contact/?topic=language-correction&amp;page=/language-revival/">Prepare a private language report →</a>
        <ul className={styles.topics}>{topics.map(topic => <li key={topic}>
          <a href={`mailto:${supportEmail}?subject=${encodeURIComponent(`Language Revival Series — ${topic}`)}&body=${encodeURIComponent('Language or variety:\nPage:\nSuggestion or correction:\nSource (if available):\n')}`}>{topic} →</a>
        </li>)}</ul>
      </section>

      <footer className={styles.footer}>
        <nav aria-label="Living Languages navigation" className={styles.actions}>
          <a href="#language-heading">Explore Living Languages ↑</a>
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
