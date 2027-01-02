import type { Metadata } from "next";
import { notFound } from "next/navigation";
import WPMTestApp from "../../src/ClientApp";
import { lessonGuides } from "../../src/seo/lessonGuides";
import { getSeoPage, seoPages } from "../../src/seo/pages";
import { absoluteUrl, canonicalPath, SITE_NAME } from "../../src/lib/seo/site";
import { typingTestLanguageAlternates } from "../../src/lib/seo/localized";

import { publisher, siteEntities, website } from "../../src/lib/seo/structured";
import { TypingPreviews } from "../../src/components/TypingPreviews";

const dedicatedRoutes = new Set([
  "/blog/best-keyboards-for-typing-2027/",
  "/how-to-type-faster/",
  "/transcription-typing-practice/",
  "/blog/desk-setup-for-typing/",
  "/blog/glossika-language-revival/",
  "/blog/[revivalArticle]/", "/language-revival/", "/language-revival/[language]/typing-test/", "/language-revival/[language]/", "/typing-personality-test/profile/[slug]/",
  "/typing-personality-test/", "/blog/typing-personality-test/",
  "/blog/hawaiian-language-revival/",
  "/blog/typing-test-on-phone-vs-keyboard/",
  "/blog/why-learning-to-type-still-matters-in-the-age-of-ai/",
  "/customer-service-typing-test/", "/certificate/verify/",
  "/blog/wpm-vs-kph/", "/blog/data-entry-accuracy/", "/blog/avoid-data-entry-errors/", "/blog/prepare-employment-typing-test/", "/blog/audio-transcription-typing-test/",
  "/about/", "/blog/", "/blog/best-typing-test-websites/", "/blog/data-entry-typing-test-for-employment/", "/certificate/sample/", "/contact/",
  "/data-entry-practice/", "/data-entry-practice/alphanumeric/", "/data-entry-practice/currency-dates/",
  "/data-entry-practice/invoices-orders/", "/data-entry-practice/names-addresses/", "/data-entry-typing-test/",
  "/educators/", "/fr/test-de-vitesse-de-frappe/", "/hi/hindi-typing-test/", "/it/test-di-velocita-di-scrittura/",
  "/fil/filipino-typing-test/", "/haw/hawaiian-typing-test/",
  "/es/prueba-de-velocidad-de-escritura/", "/de/schreibtest/", "/pt/teste-de-digitacao/", "/ru/test-skorosti-pechati/",
  "/privacy/", "/professionals/", "/professionals/careers/[career]/", "/resources/", "/terms/", "/typing-test/code/", "/typing-test-for-kids/",
  "/typing-test-for-students/", "/typing-test-for-employment/", "/typing-test-with-numbers/", "/typing-test-with-punctuation/"
]);

const homepageTestLinks = new Map([
  ["/typing-test/", { label: "free typing test", context: " to switch between one, three, five and ten minutes in one place." }],
  ["/1-minute-typing-test/", { label: "WPM typing test", context: " to follow your one-minute check with a longer session." }],
  ["/1-page-typing-test/", { label: "free WPM typing test", context: " to compare your one-page result with a timed session." }],
  ["/3-page-typing-test/", { label: "timed typing test", context: " to compare a fixed-duration session with your untimed three-page result." }]
]);

const extraRoutes = [
  "/practice/weak-keys", "/learn", "/learn/home-row", "/learn/top-row", "/learn/bottom-row", "/learn/capital-letters",
  "/learn/punctuation", "/learn/numbers", "/rhythm", "/progress", "/settings"
];

const extraSeo = new Map([
  ["/practice/weak-keys", ["Weak-Key Typing Practice | WPMTest", "Adaptive typing drills focused on difficult keys and error patterns saved locally in your browser.", "Weak-Key Typing Practice"]],
  ["/learn", ["Learn Touch Typing - Free Typing Lessons | WPMTest", "Learn touch typing with guided lessons for home row, top row, bottom row, capitals, punctuation, numbers, and symbols.", "Learn Touch Typing"]],
  ["/learn/home-row", ["Home Row Typing Lesson | WPMTest", "Learn the home-row keys with a guided touch-typing lesson, live accuracy feedback, and local progress tracking.", "Home Row Typing Lesson"]],
  ["/learn/top-row", ["Top Row Typing Lesson | WPMTest", "Practice the top-row letter keys with guided finger placement, live accuracy feedback, and local progress tracking.", "Top Row Typing Lesson"]],
  ["/learn/bottom-row", ["Bottom Row Typing Lesson | WPMTest", "Practice the bottom-row letter keys with guided finger placement, live accuracy feedback, and local progress tracking.", "Bottom Row Typing Lesson"]],
  ["/learn/capital-letters", ["Capital Letters Typing Lesson | WPMTest", "Practice Shift-key technique and capital letters with a guided typing lesson and live accuracy feedback.", "Capital Letters Typing Lesson"]],
  ["/learn/punctuation", ["Punctuation Typing Lesson | WPMTest", "Practice punctuation keys and accurate Shift-key reaches with a guided touch-typing lesson.", "Punctuation Typing Lesson"]],
  ["/learn/numbers", ["Number Row Typing Lesson | WPMTest", "Practice number-row typing with guided finger placement, live accuracy feedback, and local progress tracking.", "Number Row Typing Lesson"]],
  ["/rhythm", ["Typing Rhythm Trainer - Improve Speed & Consistency", "Train typing rhythm with a visual keystroke metronome that measures early, on-beat, and late timing.", "Typing Rhythm Trainer"]],
  ["/progress", ["Typing Progress Tracker | WPMTest", "Track local typing progress, best WPM, average accuracy, practice time, weak keys, and completed lessons.", "Typing Progress Tracker"]],
  ["/settings", ["Typing Trainer Settings | WPMTest", "Adjust typing display, theme, keyboard guide, sound, high contrast, and reduced motion settings.", "Typing Settings"]]
]);

function pathFromSlug(slug?: string[]) {
  return slug?.length ? `/${slug.join("/")}` : "/";
}

function isDedicatedRoute(path: string) {
  return dedicatedRoutes.has(canonicalPath(path));
}

export function generateStaticParams() {
  const legacyPaths = seoPages.map((page) => page.path).filter((path) => !isDedicatedRoute(path));
  const paths = [...new Set([...legacyPaths, ...extraRoutes])];
  return paths.map((path) => {
    const trimmed = path.replace(/^\/|\/$/g, "");
    return { slug: trimmed ? trimmed.split("/") : [] };
  });
}

export async function generateMetadata({ params }: { params: Promise<{ slug?: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  const path = canonicalPath(pathFromSlug(slug));
  if (isDedicatedRoute(path)) return {};
  const normalized = path.replace(/\/$/, "") || "/";
  const seo = getSeoPage(path);
  const extra = extraSeo.get(normalized);
  if (!seo && !extra) return {};
  const title = seo?.title ?? extra?.[0] ?? SITE_NAME;
  const description = seo?.description ?? extra?.[1] ?? "Free typing tests and typing practice.";
  const url = absoluteUrl(normalized === "/typing-test" ? "/" : path);
  const image = absoluteUrl("/og-default.png");
  return {
    title,
    description,
    alternates: {
      canonical: url,
      ...(normalized === "/" ? { languages: typingTestLanguageAlternates } : {})
    },
    openGraph: { title, description, url, type: "website", siteName: SITE_NAME, images: [{ url: image, width: 1200, height: 630, alt: `${SITE_NAME} - ${seo?.h1 ?? extra?.[2] ?? "Typing Test"}` }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    robots: ["/progress", "/settings"].includes(normalized)
      ? { index: false, follow: false }
      : { index: true, follow: true }
  };
}

export default async function Page({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug } = await params;
  const path = canonicalPath(pathFromSlug(slug));
  if (isDedicatedRoute(path)) notFound();
  const normalized = path.replace(/\/$/, "") || "/";
  const seo = getSeoPage(path);
  const extra = extraSeo.get(normalized);

  if (!seo && !extra) notFound();

  const homepageTestLink = homepageTestLinks.get(path);
  const lessonGuide = lessonGuides.find(guide => canonicalPath(guide.path) === path);
  const isTypingTest = normalized === "/" || normalized.includes("typing-test") || normalized === "/numeric-keypad-test";

  return (
    <main id="main-content" tabIndex={-1}>
      {path === "/" && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteEntities) }} />}
      <WPMTestApp initialPath={path} withinMain />
      {isTypingTest && path !== "/" && <TypingPreviews />}
      {path !== "/" ? (
        <nav className="seo-breadcrumbs" aria-label="Breadcrumb">
          <a href="/">Home</a> <span aria-hidden="true">›</span>{" "}
          <span>{seo?.h1 ?? extra?.[2] ?? SITE_NAME}</span>
        </nav>
      ) : null}
      {path !== "/" && <section className="seo-prerender" aria-label={`${seo?.h1 ?? extra?.[2] ?? SITE_NAME} information`}>
        {seo ? (
          <>
            <p className="eyebrow">{SITE_NAME} guide</p>
            <h2>{seo.h1}: instructions and scoring</h2>
            {path === "/typing-certificate/" && <figure className="certificate-preview">
              <img src="/images/typing-previews/certificate.svg" width={540} height={310} alt="Example WPMTest typing certificate with speed and accuracy results" loading="lazy" decoding="async" />
              <figcaption><a href="/certificate/sample/">View the full sample certificate</a></figcaption>
            </figure>}
            {seo.content.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {seo.faqs?.length ? (
              <section className="seo-faq" aria-labelledby="page-faq-heading">
                <h2 id="page-faq-heading">Frequently asked questions</h2>
                {seo.faqs.map((faq) => (
                  <article key={faq.question}>
                    <h3>{faq.question}</h3>
                    <p>{faq.answer}</p>
                  </article>
                ))}
              </section>
            ) : null}
            {homepageTestLink ? <p className="seo-context-links">
              Open the <a href="/">{homepageTestLink.label}</a>{homepageTestLink.context}
            </p> : <p className="seo-context-links">
              Continue with{" "}
              {seo.related.slice(0, 3).map((link, index) => (
                <span key={link.href}>
                  {index > 0 ? (index === Math.min(2, seo.related.length - 1) ? ", or " : ", ") : ""}
                  <a href={link.href}>{link.label}</a>
                </span>
              ))}{" "}
              to compare related typing skills and results.
            </p>}
            <nav aria-label={`Related ${seo.h1} tools`}>
              {seo.related.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
            </nav>
          </>
        ) : lessonGuide ? (
          <>
            <h2>{lessonGuide.title}</h2>
            {lessonGuide.sections.map(([heading, text]) => <section key={heading}>
              <h3>{heading}</h3><p>{text}</p>
            </section>)}
            <h3>Try it in your practice</h3>
            <p>{lessonGuide.example}</p>
            <p>Use the displayed lesson above, or copy the mini-drill into the Custom Text option on the <a href="/typing-practice/">practice page</a>.</p>
            <nav aria-label="Continue learning">
              <a href="/learn/">Lesson curriculum</a>
              <a href="/typing-practice/">Custom-text practice</a>
              <a href="/1-minute-typing-test/">Check your progress</a>
            </nav>
          </>
        ) : (
          <>
            <p className="eyebrow">{SITE_NAME}</p>
            <h2>{extra?.[2]} guide</h2>
            <p>{extra?.[1]}</p>
            <nav aria-label="Useful typing links">
              <a href="/">Typing Test</a>
              <a href="/typing-practice/">Typing Practice</a>
              <a href="/wpm-calculator/">WPM Calculator</a>
              <a href="/10-key-typing-test/">10-Key Test</a>
            </nav>
          </>
        )}
      </section>}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                name: seo?.title ?? extra?.[0],
                description: seo?.description ?? extra?.[1],
                url: absoluteUrl(path),
                isAccessibleForFree: true,
                inLanguage: "en-US",
                publisher: { "@id": publisher["@id"] },
                isPartOf: website
              },
              ...(path !== "/" ? [{
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
                  { "@type": "ListItem", position: 2, name: seo?.h1 ?? extra?.[2] ?? SITE_NAME, item: absoluteUrl(path) }
                ]
              }] : []),
              ...(isTypingTest && seo && normalized !== "/typing-test" ? [{
                "@type": "WebApplication",
                name: seo.h1,
                url: absoluteUrl(path),
                applicationCategory: "EducationalApplication",
                operatingSystem: "Any",
                isAccessibleForFree: true,
                offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
              }] : []),
              ...(seo?.faqs?.length ? [{
                "@type": "FAQPage",
                mainEntity: seo.faqs.map((faq) => ({
                  "@type": "Question",
                  name: faq.question,
                  acceptedAnswer: { "@type": "Answer", text: faq.answer }
                }))
              }] : [])
            ]
          })
        }}
      />
    </main>
  );
}
