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
  description: 'Explore ten living languages through keyboard guides, typing tests and community histories.',
  openGraph: { title: 'Language Revival | WPMTest', description: 'Living languages. A place in the digital world. Explore ten languages with keyboard guides and typing tests.', url: absoluteUrl('/language-revival/'), type: 'website', images: [{
    url: absoluteUrl('/images/journal/living-languages-1200.webp'), width: 1200, height: 675,
    alt: 'A Hawaiian elder shares a story with three girls beneath a banyan tree'
  }] },
  twitter: { card: 'summary_large_image', title: 'Language Revival | WPMTest', description: 'Ten languages. Ten full guides. Explore their stories, writing systems and typing practice.' },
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

function LanguageFeature({ item }: { item: (typeof livingLanguages)[number] }) {
  const photo = collectionArt[item.id];
  const entry = discovery[item.id];
  const nativeLang = entry?.lang ?? (item.id === 'catalan' ? 'ca' : item.id === 'wenzhounese' ? 'wuu' : 'hak');
  const layout = item.id === 'hawaiian' ? 'feature' : 'brief';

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
  const typingLanguages = livingLanguages.filter(item => !item.charactersOnly);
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
            <p>Growing up here in the late '80s and '90s, I remember taking exactly one semester of Hawaiian history. Hawaiian language courses existed, but I don't remember knowing any kids who actually spoke the language.</p>
            <p>We knew words like <em>aloha</em>, <em>mahalo</em>, and <em>kamaʻāina</em>. They were part of everyday life. But having a conversation in Hawaiian? Thinking in Hawaiian? That was something I almost never encountered.</p>
            <p>Today, things are changing.</p>
            <p>I have three of my favorite little girls in the world. They're six, four, and almost two. The two older girls attend a Hawaiian immersion school, and they've already passed me in their understanding of ʻōlelo Hawaiʻi.</p>
            <p>By a lot.</p>
            <p>I'm learning alongside the youngest. We watch Nanea, a Hawaiian-language children's channel on YouTube. We sing songs, learn colors, count numbers, and practice words together.</p>
            <p>She's not quite two, and there's a good chance she understands more Hawaiian than I do. She just can't tell me yet.</p>
            <p>But something happens when we watch those videos together.</p>
            <p>Sometimes I'll catch myself wanting to tell her the English word for something, thinking it'll help her understand.</p>
            <p>And then I realize something.</p>
            <blockquote>
            <p>I'm the one who needs the English translation. She might never need it.</p>
            </blockquote>
            <p>That's a pretty remarkable thought.</p>
            <p>I grew up in a world where Hawaiian was something you heard in place names, songs, and a handful of everyday expressions.</p>
            <p>These girls are growing up in a world where Hawaiian is a language they can actually live in.</p>
            <p>They don't necessarily have to translate everything through English to understand it. They can learn, think, laugh, and experience the world in Hawaiian.</p>
            <p>And the two older girls? I ask them questions about Hawaiian all the time now. Not to test their knowledge, but because they're teaching me.</p>
            <p>I love that.</p>
            <p>It's a powerful thing to watch a language become part of everyday childhood again, especially when you remember how uncommon that seemed just a generation ago.</p>
            <h3>How a simple typing test became something bigger</h3>
            <p>Around the same time, I was working on another project, <a href="https://wpmtest.app">WPMTest.app</a>, a typing practice website.</p>
            <p>I was creating typing tests in different languages when it occurred to me that I should make one for Hawaiian.</p>
            <p>Of course I should.</p>
            <p>These girls are learning to speak, read, and write Hawaiian. Eventually, they'll be using keyboards, computers, and digital tools just like everyone else.</p>
            <p>And when that time comes, they should be able to practice typing in their own language, using the proper characters and spelling.</p>
            <p>So I created a Hawaiian typing test.</p>
            <p>But that got me thinking.</p>
            <p>Hawaiian is far from the only language that has experienced suppression. Around the world, languages have been pushed aside, discouraged, and sometimes deliberately targeted for elimination.</p>
            <p>For generations, children in many communities were punished for speaking their own languages.</p>
            <p>Today, descendants of those same communities are working to bring their languages back into daily life.</p>
            <p>And I started wondering:</p>
            <p>
            <strong>What if I could create something small that supported those efforts, too?</strong>
            </p>
            <p>That's where the idea for Language Revival began.</p>
            <h3>A place for languages worth carrying forward</h3>
            <p>Language Revival is a place to explore the stories of Indigenous, endangered, historically suppressed, and revitalizing languages.</p>
            <p>It's about understanding what happened to these languages, celebrating the people keeping them alive, and recognizing why their survival matters.</p>
            <p>It's also about finding small, practical ways to support their use in the modern world.</p>
            <p>One of those ways is typing.</p>
            <p>Through WPMTest.app, I'm building typing practice tools for these languages, helping learners become more comfortable using the characters and spelling of the languages they’re learning.</p>
            <p>Lindsay Johnson · Founder of WPMTest</p>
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
            <p>Ten languages with keyboard guides and full typing tests, each with its own history, writing traditions and community. Explore more language histories on our companion publication.</p>
          </div>
        </div>
        <div className={styles.originFeature}>
          <p className={styles.eyebrow}>Where It All Began</p>
          <h3>It Started With ʻŌlelo Hawaiʻi</h3>
          <p>Hawaiian inspired the first typing test in this series and the idea of making more languages accessible in the digital world.</p>
          {typingLanguages.filter(item => item.id === 'hawaiian').map(item => <LanguageFeature key={item.id} item={item} />)}
        </div>
        <div className={styles.collection}>
          {typingLanguages.filter(item => item.id !== 'hawaiian').map(item => <LanguageFeature key={item.id} item={item} />)}
        </div>
        <p className={styles.moreHistories}><a href={revivalStoriesOrigin}>Explore more language histories on our companion website →</a></p>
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
            {typingLanguages.map(item => <li key={item.id}>{item.name}: <PhotoCredit photo={collectionArt[item.id]} /></li>)}
            <li>Founder feature: <PhotoCredit photo={founderPhoto} /></li>
          </ul>
        </details>
      </footer>
    </div>
  </main>;
}
