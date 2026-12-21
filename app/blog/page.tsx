import { typingSpeedPlan } from "../../src/features/editorial/typingSpeedPlan";
import { bestTypingKeyboards } from "../../src/features/editorial/bestTypingKeyboards";
import { typingFasterArticle } from "../../src/features/editorial/typingFasterArticle";
import { typingAiArticle } from "../../src/features/editorial/typingInTheAgeOfAi";
import { ArticleCard, type ArticleCardProps } from "../../src/features/editorial/ArticleCard";
import { JournalArchive } from "./JournalArchive";
import styles from "./journal.module.css";
import bridgeStyles from "./revivalBridge.module.css";
import { languages, articlePath } from "../../src/features/revival/content";
import { deskSetupUpdated, editorialUpdated, guideUpdated } from "../../src/lib/seo/pageDates";

import { Breadcrumbs, JsonLd } from "../../src/components/Breadcrumbs";

import { personalityArticleTitle } from "../../src/features/editorial/personalityArticle";
import { guides } from "../../src/features/editorial/guides";
import type { Metadata } from "next";
import { absoluteUrl, SITE_NAME } from "../../src/lib/seo/site";

const canonical = absoluteUrl("/blog/");

const journalTitle = "WPMTest Journal | Typing Guides & Keyboard Stories";
const journalDescription = "Explore practical typing guides, career-ready data entry, keyboard comparisons, and stories from the Language Revival Series.";
const languageSeriesUrl = "https://wpmtest-language-revival.lahainalindsay9111.chatgpt.site/";
const livingLanguagesImage = {
  src: "/images/journal/living-languages-1200.webp",
  alt: "A Hawaiian elder shares a story with three girls beneath a banyan tree",
  width: 1200,
  height: 675,
};

export const metadata: Metadata = {
  title: journalTitle,
  description: journalDescription,
  alternates: { canonical },
  openGraph: {
    title: journalTitle, description: journalDescription, url: canonical, type: "website",
    images: [{ url: absoluteUrl(livingLanguagesImage.src), width: livingLanguagesImage.width,
      height: livingLanguagesImage.height, alt: livingLanguagesImage.alt }],
  },
  twitter: {
    card: "summary_large_image", title: journalTitle, description: journalDescription,
    images: [absoluteUrl(livingLanguagesImage.src)],
  },
  robots: { index: true, follow: true },
};

const deskImage = { src: "/images/typing-editorial-desk-600.webp", alt: "Keyboard and notebook on a typing desk", width: 600, height: 400 };
const resultsImage = { src: "/images/typing-previews/results.svg", alt: "Sample typing speed and accuracy results", width: 540, height: 310 };

const articles: ArticleCardProps[] = [
  { ...typingSpeedPlan, href: typingSpeedPlan.path, category: "Guides", image: { ...typingSpeedPlan.image, src: "/images/journal/keyboard-technology-600.webp", width: 600, height: 338 } },
  { ...bestTypingKeyboards, href: bestTypingKeyboards.path, category: "Comparisons", affiliate: true, image: { ...bestTypingKeyboards.image, src: "/images/journal/keyboard-technology-600.webp", width: 600, height: 338 } },
  { ...typingFasterArticle, href: typingFasterArticle.path, category: "Guides", affiliate: true, image: deskImage },
  { ...typingAiArticle, href: typingAiArticle.path, category: "Guides", image: { ...typingAiArticle.image, src: "/images/typing-in-the-age-of-ai-600.webp", width: 600, height: 300 } },
  {
    href: "/blog/desk-setup-for-typing/", title: "Set Yourself Up for Success: A Desk That Works With You",
    description: "Adjust your chair, keyboard, lighting, and papers for typing at school or work.",
    category: "Guides", date: deskSetupUpdated, image: deskImage, affiliate: true,
  },
  {
    href: "/blog/glossika-language-revival/", title: "The Story Doesn’t End at the Keyboard: WPMTest × Glossika",
    description: "Explore Glossika’s language-learning approach, historical course overlaps, and a practical fifteen-minute routine.",
    category: "Language revival", date: editorialUpdated, affiliate: true,
    image: { src: "/images/partners/glossika-wordmark.png", alt: "Glossika owl and wordmark", width: 1024, height: 300 },
  },
  {
    href: "/language-revival/", title: "Living-Language Typing Tests & Keyboard Guides",
    description: "Explore ten language pathways with keyboard information, available typing tests, and beginner character practice.",
    category: "Language practice", date: "2026-11-18", image: { src: "/images/revival/hawaiian.webp", alt: "Hawaiian language practice and keyboard resources", width: 600, height: 400 },
  },
  {
    href: "/blog/typing-personality-test/", title: personalityArticleTitle,
    description: "Your keyboard has been keeping score. Find out what it thinks of you.",
    category: "Fun", date: editorialUpdated,
    image: { src: "/images/typing-personality-600.webp", alt: "Illustrated typing personality cards", width: 600, height: 338 },
  },
  {
    href: "/blog/typing-test-on-phone-vs-keyboard/", title: "Phone vs Keyboard Typing Speed: How to Compare Your WPM",
    description: "Compare WPM, accuracy, and input settings with a repeatable one-minute test.",
    category: "Comparisons", date: editorialUpdated, image: deskImage,
  },
  {
    href: "/blog/best-typing-test-websites/", title: "The 9 Best Free Typing Test Websites (2026), Compared",
    description: "Compare typing tools for lessons, speed measurement, and data-entry practice.",
    category: "Comparisons", date: editorialUpdated, image: resultsImage,
  },
  {
    href: "/blog/data-entry-typing-test-for-employment/", title: "Data Entry Typing Test for Employment: What to Expect",
    description: "Learn how data entry differs from prose typing, how WPM and KPH work, and which skills to practice.",
    category: "Data entry", date: editorialUpdated, image: resultsImage,
  },
  ...guides.map((guide): ArticleCardProps => ({
    href: `/blog/${guide.slug}/`, title: guide.title, description: guide.description,
    category: guide.slug === "wpm-vs-kph" ? "Comparisons" : "Data entry",
    date: guideUpdated(guide.slug), image: { src: `/images/guides/${guide.slug}.svg`, alt: "", width: 760, height: 280 },
  })),
];

const featuredTopics = [
  {
    title: "Career Development", href: "/blog/prepare-employment-typing-test/",
    description: "Prepare for an employment typing test and build the accuracy workplace assessments measure.",
    image: { src: "/images/journal/career-development.webp", alt: "", width: 960, height: 540 },
  },
  {
    title: "Keyboard Technology", href: bestTypingKeyboards.path,
    description: "Compare keyboard layouts, switch feel, and desk fit before you upgrade.",
    image: { ...bestTypingKeyboards.image, src: "/images/journal/keyboard-technology-600.webp", width: 600, height: 338 },
  },
  {
    title: "Entertainment", href: "/blog/typing-personality-test/",
    description: "Find out what your speed, accuracy, and habits say about your typing personality.",
    image: articles.find(article => article.category === "Fun")!.image,
  },
];

export default function BlogPage() {
  return (
    <main id="main-content" tabIndex={-1} className={styles.journal}>
      <header className={styles.masthead}>
        <Breadcrumbs items={[{ name: "Journal", url: "/blog/" }]} />
        <h1>WPMTest Journal</h1>
        <p>Stay curious. Keep growing.</p>
        <nav aria-label="Journal sections">
          <a href="#featured-articles-heading">Editor’s Pick</a>
          <a href="#featured-topics">Featured Topics</a>
          <a href="#all-articles">All Articles</a>
        </nav>
      </header>
      <div className={styles.content}>
        <section aria-labelledby="featured-articles-heading" className={styles.section}>
          <h2 id="featured-articles-heading" className={styles.sectionTitle}>Editor’s Pick</h2>
          <article className={styles.feature}>
            <img {...livingLanguagesImage}
              srcSet="/images/journal/living-languages-640.webp 640w, /images/journal/living-languages-1200.webp 1200w"
              sizes="(max-width: 760px) 100vw, 620px" fetchPriority="high" />
            <div className={styles.featureCopy}>
              <h3>Living Languages</h3>
              <p className={styles.dek}>Preserving ancestral voices in the digital age.</p>
              <p>Discover the inspiration behind our Language Revival Series, a project exploring the histories of languages that have endured suppression, celebrating the communities working to revive them, and creating opportunities for these languages to thrive in an increasingly digital world.</p>
              <a className={styles.primaryLink} href={languageSeriesUrl}>Read the story behind our series <span aria-hidden="true">↗</span></a>
            </div>
          </article>
        </section>
        <section aria-labelledby="featured-topics" className={styles.section}>
          <h2 id="featured-topics" className={styles.sectionTitle}>Featured Topics</h2>
          <div className={styles.topics}>
            {featuredTopics.map(topic => (
              <article key={topic.title} className={styles.topic}>
                <a href={topic.href}>
                  <img {...topic.image} alt="" loading="lazy" decoding="async" />
                  <div><h3>{topic.title}</h3><p>{topic.description}</p></div>
                </a>
              </article>
            ))}
          </div>
        </section>
        <section aria-labelledby="all-articles" className={styles.section}>
          <h2 id="all-articles" className={styles.sectionTitle}>All Articles</h2>
          <p>Find a guide for your next practice session, compare typing tools, or explore the stories behind the keys. <a href="/feed.xml">Subscribe via RSS</a>.</p>
          <JournalArchive articles={articles} />
        </section>
        <section className={bridgeStyles.bridge} id="living-languages" aria-labelledby="revival-articles">
          <div><h2 id="revival-articles">Language stories and typing practice</h2><p>Read the histories and stories of community-led language renewal, or use WPMTest’s keyboard guides and typing exercises to practice a language.</p></div>
          <div className={bridgeStyles.actions}><a href="/language-revival/">Explore language typing tools →</a><a href={languageSeriesUrl}>Read revival stories ↗</a></div>
          <details className={bridgeStyles.archive}><summary>Older WPMTest revival articles (archive)</summary><ul>{languages.map(language => <li key={language.id}><a href={articlePath(language.id)}>{language.name} language revival archive</a></li>)}</ul></details>
        </section>
      </div>
      <JsonLd data={{
        "@type": "CollectionPage",
        name: "WPMTest Journal",
        description: journalDescription,
        url: canonical,
        publisher: { "@type": "Organization", name: SITE_NAME },
        inLanguage: "en-US",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: articles.map((article, index) => ({
            "@type": "ListItem", position: index + 1, name: article.title, url: absoluteUrl(article.href),
          })),
        },
      }} />
    </main>
  );
}
