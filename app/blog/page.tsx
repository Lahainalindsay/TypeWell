import { bestTypingKeyboards } from "../../src/features/editorial/bestTypingKeyboards";
import { typingFasterArticle } from "../../src/features/editorial/typingFasterArticle";
import { typingAiArticle } from "../../src/features/editorial/typingInTheAgeOfAi";
import { ArticleCard, type ArticleCardProps } from "../../src/features/editorial/ArticleCard";
import bridgeStyles from "./revivalBridge.module.css";
import { languages, articlePath } from "../../src/features/revival/content";
import { deskSetupUpdated, editorialUpdated, guideUpdated } from "../../src/lib/seo/pageDates";

import { Breadcrumbs } from "../../src/components/Breadcrumbs";

import { personalityArticleTitle } from "../../src/features/editorial/personalityArticle";
import { guides } from "../../src/features/editorial/guides";
import type { Metadata } from "next";
import { absoluteUrl, SITE_NAME } from "../../src/lib/seo/site";

const canonical = absoluteUrl("/blog/");

export const metadata: Metadata = {
  title: "Typing Blog & Articles | WPMTest",
  description: "Browse practical typing guides, test comparisons, desk setup advice, data-entry skills and keyboard practice resources from WPMTest.",
  alternates: { canonical },
  openGraph: { title: "Typing Blog & Articles | WPMTest",
    description: "Explore typing speed guides, keyboard technique, workplace data-entry practice and evidence-based test comparisons.",
    url: canonical,
    type: "website", images: [{ url: absoluteUrl("/og-default.png"), width: 1200, height: 630, alt: "WPMTest typing tools" }] },
  twitter: { card: "summary_large_image",
    title: "Typing Blog & Articles | WPMTest",
    description: "Explore typing speed guides, keyboard technique, workplace data-entry practice and evidence-based test comparisons.", images: [absoluteUrl("/og-default.png")] },
  robots: { index: true, follow: true }
};

const deskImage = { src: "/images/typing-editorial-desk-600.webp", alt: "Keyboard and notebook on a typing desk", width: 600, height: 400 };
const resultsImage = { src: "/images/typing-previews/results.svg", alt: "Sample typing speed and accuracy results", width: 540, height: 310 };

const featuredArticles: ArticleCardProps[] = [
  { ...bestTypingKeyboards, href: bestTypingKeyboards.path, category: "Comparisons", affiliate: true, image: deskImage },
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
    category: guide.slug.includes("data-entry") ? "Data entry" : "Guides",
    date: guideUpdated(guide.slug), image: resultsImage,
  })),
];

const articleTopics: { id: string; title: string; categories: ArticleCardProps["category"][] }[] = [
  { id: "guides", title: "Typing technique", categories: ["Guides"] },
  { id: "comparisons", title: "Scores and comparisons", categories: ["Comparisons"] },
  { id: "data-entry", title: "Data entry", categories: ["Data entry"] },
  { id: "living-languages", title: "Living languages", categories: ["Language revival", "Language practice"] },
  { id: "fun", title: "Typing for fun", categories: ["Fun"] }
];

export default function BlogPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "WPMTest Typing Blog & Articles",
    url: canonical,
    publisher: { "@type": "Organization", name: SITE_NAME },
    inLanguage: "en-US"
  };

  return (
    <>
      <main id="main-content" tabIndex={-1} className="seo-prerender">
        <Breadcrumbs items={[{ name: "All Articles", url: "/blog/" }]} />

        <section className={bridgeStyles.featured} aria-labelledby="featured-articles-heading">
          <p className="eyebrow">Featured articles</p>
          <h2 id="featured-articles-heading">A language carries a world. Help keep it in the conversation.</h2>
          <p>Discover the Language Revival Series: stories of languages pushed to the margins, and the communities building their futures. Explore their histories, set up your keyboard, and put living words on the screen with typing practice in ten languages.</p>
          <a className={bridgeStyles.featuredLink} href="/language-revival/"><img src="/images/revival/hawaiian.webp" alt="" width="600" height="400" /><span><strong>Explore the Language Revival Series</strong><span>Read the stories. Learn the characters. Start typing. →</span></span></a>
        </section>
        <p className="eyebrow">Blog & articles</p>
        <h1>All Articles</h1>
        <p>Explore typing test comparisons, practice advice, and articles about keyboard skills. <a href="/feed.xml">Subscribe via RSS</a>.</p>

        <nav className="professional-other" aria-label="Article topics">
          {articleTopics.map(topic => <a href={`#${topic.id}`} key={topic.id}>{topic.title}</a>)}
        </nav>
        {articleTopics.map(topic => <section id={topic.id} key={topic.id} aria-labelledby={`${topic.id}-heading`}>
          <h2 id={`${topic.id}-heading`}>{topic.title}</h2>
          <div className="article-card-grid">
            {featuredArticles.filter(article => topic.categories.includes(article.category)).map(article => (
              <ArticleCard key={article.href} {...article} heading="h3" />
            ))}
          </div>
        </section>)}
        <section className={bridgeStyles.bridge} aria-labelledby="revival-articles">
          <div><p className="eyebrow">Living languages</p><h2 id="revival-articles">The story belongs to the speakers. The typing tools live here.</h2><p>Our companion Language Revival blog explores community-led language renewal. WPMTest provides practical keyboard information and typing exercises. Older WPMTest history articles remain available in the archive, but new stories belong on the companion site.</p></div>
          <div className={bridgeStyles.actions}><a href="/language-revival/">Explore language typing tools →</a><a href="https://wpmtest-language-revival.lahainalindsay9111.chatgpt.site/" target="_blank" rel="noopener noreferrer">Read revival stories ↗</a></div>
          <details className={bridgeStyles.archive}><summary>Older WPMTest revival articles (archive)</summary><p>These earlier articles remain available while the companion blog becomes the home for language history.</p><ul>{languages.map(language => <li key={language.id}><a href={articlePath(language.id)}>{language.name} language revival archive</a></li>)}</ul></details>
        </section>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}
