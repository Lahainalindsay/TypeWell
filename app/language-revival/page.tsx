import type { Metadata } from 'next';
import { Breadcrumbs } from '../../src/components/Breadcrumbs';
import { absoluteUrl } from '../../src/lib/seo/site';
import styles from './page.module.css';
import { languagePathways, languageRevivalTitle, revivalStoriesOrigin, revivalStoryUrl } from '../../src/features/revival/pathways';
import { preferredStoryUrl } from '../../src/features/revival/storyLinks';
import { PhotoCredit, type EditorialPhoto } from '../../src/features/revival/Photo';
import photos from '../../src/features/revival/photos.json';
import hawaiianPhotos from '../../src/features/revival/hawaiianPhotos.json';
import { supportEmail } from '../../src/features/support/contact';
import { discovery } from './discovery';
import FirstWords from './FirstWords';

export const metadata: Metadata = {
  title: 'Living Language Typing Tests & Keyboard Guides | WPMTest',
  description: 'Explore ten living languages and language varieties through keyboard setup, writing guides, typing practice and community histories.',
  openGraph: { title: 'Language Revival | WPMTest', description: 'Living languages. A place in the digital world. Explore ten language pathways through keyboard guides and thoughtful typing practice.', url: absoluteUrl('/language-revival/'), type: 'website', images: [{
    url: absoluteUrl('/images/journal/living-languages-1200.webp'), width: 1200, height: 675,
    alt: 'A Hawaiian elder shares a story with three girls beneath a banyan tree'
  }] },
  twitter: { card: 'summary_large_image', title: 'Language Revival | WPMTest', description: 'Ten languages. Ten distinct stories. Explore keyboard guides and thoughtful typing practice.' },
  alternates: { canonical: absoluteUrl('/language-revival/') }
};

function illustration(id: string, alt: string): EditorialPhoto {
  return {
    src: `/images/revival/${id}-exhibit.webp`,
    smallSrc: `/images/revival/${id}-exhibit-480.webp`,
    smallWidth: 480,
    width: 960,
    height: 640,
    alt,
    caption: 'Illustrative scene',
    credit: 'AI-generated illustration for WPMTest',
  };
}

const art: Record<string, EditorialPhoto> = {
  ...photos,
  hawaiian: hawaiianPhotos['learning-together'],
  maori: illustration('maori', 'An adult and children looking at a book together at a library table'),
  cherokee: illustration('cherokee', 'An adult and children sharing books around a table in a library'),
  basque: illustration('basque', 'People walking along a narrow street lined with warm-toned buildings in a scene inspired by Donostia–San Sebastián'),
};

const topics = [
  'Language correction', 'Educator feedback', 'Resource recommendation',
  'Practice passage suggestion', 'Community story',
];

function ExhibitImage({ photo }: { photo: EditorialPhoto }) {
  const candidates = [
    photo.smallSrc && `${photo.smallSrc} ${photo.smallWidth ?? 600}w`,
    photo.mediumSrc && `${photo.mediumSrc} 1000w`,
    `${photo.src} ${photo.width}w`,
  ].filter(Boolean).join(', ');

  return <img src={photo.src} srcSet={candidates}
    sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 979px) 46vw, 380px"
    alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" />;
}

export default function Page() {
  return <main id="main-content" tabIndex={-1} className={styles.page}>
    <div className={styles.wrap}>
      <Breadcrumbs items={[{ name: languageRevivalTitle, url: '/language-revival/' }]} />
      <header className={styles.hero}>
        <div className={styles.heroTitle}>
          <p className={styles.eyebrow}>Preserving language in the digital age</p>
          <h1>{languageRevivalTitle}</h1>
          <p className={styles.dek}>Every language has a story worth telling and a future worth protecting.</p>
        </div>
        <div className={`${styles.actions} ${styles.heroActions}`}>
          <a className={styles.primary} href="#language-heading">Explore the Languages</a>
          <a href="#began-heading">The Story Behind This Project ↓</a>
        </div>
        <div className={styles.heroIntro}>
          <p>Imagine growing up in a world where speaking the language of your grandparents was forbidden. Where the words that carried your family’s history, identity and knowledge were slowly disappearing from everyday life.</p>
          <p>For many communities, this was reality. Today, generations of speakers, educators and families are rewriting that story.</p>
          <p>Explore ten languages and language varieties, discover their remarkable histories, meet the movements keeping them alive, and learn to use their written forms in the digital world.</p>
        </div>
        <figure className={styles.heroArt}>
          <img src="/images/journal/living-languages-1200.webp"
            srcSet="/images/journal/living-languages-640.webp 640w, /images/journal/living-languages-1200.webp 1200w"
            sizes="(max-width: 859px) calc(100vw - 32px), 48vw"
            alt="An elder and three girls gathered beneath a banyan tree" width={1200} height={675}
            fetchPriority="high" />
          <figcaption>Illustration of a story shared across generations.</figcaption>
        </figure>
      </header>

      <section className={styles.section} aria-labelledby="language-heading">
        <h2 id="language-heading">Ten Languages. Ten Remarkable Journeys.</h2>
        <p className={styles.lead}>Different histories. Different writing systems. Different journeys toward a future where these languages can continue to thrive. Discover what makes each language extraordinary, explore its story, and experience its written form for yourself.</p>
        <div className={styles.grid}>
          {languagePathways.map((item, index) => {
            const editorial = discovery[item.id];
            const photo = art[item.id];
            const page = `/language-revival/${item.id}/`;
            return <article className={styles.card} key={item.id} data-tone={index % 4}>
              <ExhibitImage photo={photo} />
              {photo.caption === 'Illustrative scene' && <p className={styles.artNote}>AI-generated illustration</p>}
              <div className={styles.cardBody}>
                <p className={styles.eyebrow}>{item.id === 'cherokee' ? 'Cherokee communities' : item.region}</p>
                <h3><bdi lang={editorial.lang} dir={editorial.rtl ? 'rtl' : 'ltr'}>{item.native}</bdi></h3>
                <p className={styles.english}>{item.name}</p>
                <p className={styles.cardHeadline}>{editorial.headline}</p>
                <p>{editorial.intro}</p>
                <nav aria-label={`${item.name} resources`} className={styles.cardLinks}>
                  <a className={styles.discover} href={page}>Discover {item.name} →</a>
                  <div>
                    <a href={`${page}#keyboard-setup`} aria-label={`${item.name} keyboard setup`}>Keyboard</a>
                    <a href={item.test} aria-label={`${item.name} typing practice`}>Practice</a>
                    <a href={revivalStoryUrl(item.id)} aria-label={`${item.name} revival story`}>Revival story</a>
                  </div>
                </nav>
              </div>
            </article>;
          })}
        </div>
      </section>

      <section className={`${styles.section} ${styles.split}`} aria-labelledby="began-heading">
        <figure className={styles.featureArt}>
          <ExhibitImage photo={hawaiianPhotos['learning-on-the-land']} />
          <figcaption>Learning together in a garden. The photograph illustrates shared learning and is separate from Lindsay’s family story. <PhotoCredit photo={hawaiianPhotos['learning-on-the-land']} /></figcaption>
        </figure>
        <div>
          <h2 id="began-heading">It Started With Three Little Girls.</h2>
          <p>Growing up on Maui, Hawaiian words were woven into my everyday life. But rarely did I hear people my own age having entire conversations in Hawaiian.</p>
          <p>Today, I’m witnessing something different. Three little girls in my life are growing up surrounded by ʻŌlelo Hawaiʻi. The two oldest attend Hawaiian immersion school and already understand far more than I do.</p>
          <p>As for me? I’m learning alongside the youngest.</p>
          <p>Watching them made me realize that language revitalization isn’t just something we read about in history books. It’s happening right in front of us.</p>
          <p>While developing WPMTest, creating a Hawaiian typing test felt like a natural step. But it also raised a much bigger question.</p>
          <blockquote>If we’re building tools for the way people communicate today, why shouldn’t more languages have a place in them?</blockquote>
          <p>That question became the Language Revival Series.</p>
          <a href={`${revivalStoriesOrigin}/#why`}>Visit the companion founder story →</a>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="words-heading">
        <h2 id="words-heading">More Than Words</h2>
        <p className={styles.lead}>The more we explore languages, the more we discover about the extraordinary ways humans communicate, remember and understand the world.</p>
        <div className={styles.facts}>
          {languagePathways.map((item, index) => {
            const entry = discovery[item.id];
            return <article className={styles.fact} key={item.id} data-tone={index % 4}>
              <span className={styles.glyph} aria-hidden="true"><bdi dir={entry.rtl ? 'rtl' : 'ltr'}>{entry.glyph}</bdi></span>
              <div>
                <a className={styles.eyebrow} href={`/language-revival/${item.id}/`}>{item.name}</a>
                <h3>{entry.factTitle}</h3>
                <p>{entry.fact} <a href={entry.factSource} aria-label={`Source for the ${item.name} writing note`}>Source</a></p>
              </div>
            </article>;
          })}
        </div>
      </section>

      <section className={`${styles.section} ${styles.panel}`} aria-labelledby="practice-heading">
        <h2 id="practice-heading">Your First Words in Another Language</h2>
        <p className={styles.lead}>You don’t have to speak a language fluently to begin discovering it. Sometimes, it starts with a single word.</p>
        <FirstWords />
      </section>

      <section className={`${styles.section} ${styles.history}`} aria-labelledby="history-heading">
        <div>
          <h2 id="history-heading">When Speaking Your Own Language Became an Act of Resistance</h2>
          <p>For many communities, language loss was not simply the result of changing times. Children were punished for speaking the languages of their families. Schools replaced Indigenous languages with dominant ones. Government policies interrupted the passing of knowledge from one generation to the next.</p>
          <p>In Hawaiʻi, the <a href="https://hawaiipublicschools.org/academics/hawaiian-education/mo%CA%BBaukala-o-ka-papahana-kaiapuni/">1896 education law made English the medium of instruction</a>. In Aotearoa, Māori families later established <a href="https://teara.govt.nz/en/maori-education-matauranga/page-5">kōhanga reo, or language nests</a>, to help children grow up speaking te reo Māori. Each language’s history is different.</p>
          <p>Yet languages survived in homes, songs and stories, in the memories of elders and through the determination of communities that refused to let them disappear. Today, their revitalization continues in classrooms, households, workplaces and increasingly, on our screens.</p>
        </div>
        <nav aria-label="Language revival articles">
          <h3>Read the Revival Stories</h3>
          <ul>{languagePathways.map(item => <li key={item.id}><a href={preferredStoryUrl(item.id)}>{item.name} →</a></li>)}</ul>
          <a href={revivalStoriesOrigin}>Explore the companion collection →</a>
        </nav>
      </section>

      <section className={styles.section} aria-labelledby="digital-heading">
        <h2 id="digital-heading">From the Voices of Elders to the Screens of Children</h2>
        <div className={styles.reading}>
          <p>A living language belongs wherever life happens. In conversations between friends. In messages sent to family. In school assignments, creative work and the countless everyday moments that now happen on our screens.</p>
          <p>But using a language digitally isn’t always as simple as opening a keyboard. Some languages require unfamiliar characters. Others use entirely different writing systems. Some are still underserved by everyday digital tools.</p>
          <p>Learning to type these languages accurately is one small but meaningful way to make them more accessible in modern life. That’s why the Language Revival Series brings together keyboard guides, written-language resources and dedicated typing practice.</p>
        </div>
        <ol className={styles.steps}>
          <li><a href="#language-heading">Discover the language</a></li>
          <li><a href="#language-heading">Find your keyboard setup</a></li>
          <li><a href="#practice-heading">Practice writing</a></li>
          <li><a href="#history-heading">Explore its story</a></li>
        </ol>
      </section>

      <section className={`${styles.section} ${styles.panel}`} aria-labelledby="community-heading">
        <h2 id="community-heading">Help Us Get It Right</h2>
        <div className={styles.reading}>
          <p>Are you a fluent speaker, language educator, immersion school student or someone reconnecting with your heritage language? We would love to hear from you.</p>
          <p>The Language Revival Series is a growing collection, and we recognize that the people who know these languages best are the communities who speak, teach and live them.</p>
          <p>If you notice a spelling error, have suggestions for practice passages, know of valuable learning resources or would like to share your own language journey, please reach out. This collection should grow with its language communities, not apart from them.</p>
          <p>Choose a topic to open a private email draft, or <a href="/contact/?topic=language-correction">use the existing report builder</a>.</p>
        </div>
        <ul className={styles.topics}>{topics.map(topic => <li key={topic}>
          <a href={`mailto:${supportEmail}?subject=${encodeURIComponent(`Language Revival Series — ${topic}`)}`}>{topic} →</a>
        </li>)}</ul>
      </section>

      <section className={`${styles.section} ${styles.closing}`} aria-labelledby="closing-heading">
        <h2 id="closing-heading">The Future Belongs to Its Speakers</h2>
        <p>Language revitalization happens through people. Through parents teaching children, educators creating opportunities, elders sharing knowledge and communities making room for their languages in everyday life.</p>
        <p>A typing test cannot replace that work. But technology can help make room for it.</p>
        <p>Our aim is to provide accessible tools that respect each language’s written form and give learners another opportunity to use it.</p>
        <p>Because a language’s future belongs to its speakers. Its place in the digital world should be theirs, too.</p>
        <p className={styles.dek}>Every character counts.</p>
        <div className={styles.actions}>
          <a className={styles.primary} href="#language-heading">Explore the Languages</a>
          <a href="#history-heading">Read the Revival Stories ↑</a>
        </div>
      </section>

      <div className={styles.resources}>
        <details>
          <summary>Additional character-practice resources</summary>
          <ul>
            <li><a href="/language-revival/catalan/typing-test/">Catalan character practice</a></li>
            <li><a href="/language-revival/hakka-sixian/typing-test/">Sixian Hakka character practice</a></li>
            <li><a href="/language-revival/hakka-hailu/typing-test/">Hailu Hakka character practice</a></li>
            <li><a href="/language-revival/wenzhounese/typing-test/">Wenzhounese character practice</a></li>
          </ul>
        </details>
        <details>
          <summary>Image credits</summary>
          <ul>
            <li>Hero illustration supplied by WPMTest. The Māori, Cherokee and Basque card images are AI-generated illustrations of fictional scenes.</li>
            {languagePathways.map(item => art[item.id] && <li key={item.id}>{item.name}: <PhotoCredit photo={art[item.id]} /></li>)}
          </ul>
        </details>
      </div>
    </div>
  </main>;
}
