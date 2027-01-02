"use client";
import React, { useEffect, useState } from "react";
import { typingTestLanguagePaths } from "../lib/seo/localized";
import { languagePathways, languageRevivalTitle, revivalStoriesOrigin } from "../features/revival/pathways";
import { typingLanguageLinks } from "./siteNavigation";
import { TypingPreviews } from "./TypingPreviews";
import { typingStudies } from "./TypingBenchmarks";


const pathways = [
  { href: "/typing-games/", title: "Typing Games", action: "Play typing games", image: "/images/home-games.webp" },
  { href: "/typing-practice/", title: "Practice", action: "Start practicing", image: "/images/home-practice.webp" },
];

export function HomePage({ test }: { test: React.ReactNode }) {
  const popular = [
    ["/1-minute-typing-test/", "1 Minute Test"], ["/3-minute-typing-test/", "3 Minute Test"],
    ["/5-minute-typing-test/", "5 Minute Test"], ["/data-entry-typing-test/", "Data Entry Test"],
    ["/10-key-typing-test/", "10-Key Test"], ["/typing-test-with-numbers/", "Numbers Test"]
  ];
  return <div className="home tw-wpm-test-home">
    <div className="home-masthead">
      <header className="hero"><div className="hero-copy">
        <h1>Free WPM Typing Test</h1>
        <p>Take a free words-per-minute (WPM) typing test and check your speed and accuracy. Choose a 1-, 3-, 5-, or 10-minute test. No sign-up required.</p>
      </div></header>
      {test}
    </div>
    <section className="home-pathways" aria-labelledby="pathways-heading">
      <h2 id="pathways-heading">What would you like to do next?</h2>
      <div className="home-pathway-grid home-featured-pathways">
        {pathways.map(({ href, title, action, image }) => (
          <a href={href} key={href}>
            <img src={image} alt="" width="600" height="338" loading="lazy" decoding="async" />
            <div><h3>{title}</h3><strong>{action} <span aria-hidden="true">→</span></strong></div>
          </a>
        ))}
      </div>
    </section>
    <section className="home-popular" aria-labelledby="popular-heading"><div className="home-section-heading"><h2 id="popular-heading">Popular tests</h2><a href="/10-minute-typing-test/">10-minute test →</a></div><div className="home-popular-grid">{popular.map(([href, label]) => <a href={href} key={href}>{label}<span aria-hidden="true">→</span></a>)}</div></section>
    <BrowserLanguageSuggestion />
    <section className="home-language-tests" aria-labelledby="language-tests-heading">
      <h2 id="language-tests-heading">Typing tests by language</h2>
      <ul>{typingLanguageLinks.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
    </section>
    <section className="home-pathways" aria-labelledby="home-exclusive-heading">
      <h2 id="home-exclusive-heading">Exclusively on WPM Test</h2>
      <div className="home-flagship-grid">
        <section className="home-work-feature" aria-labelledby="home-work-heading">
          <img src="/images/journal/career-development.webp" alt="" width="600" height="338" loading="lazy" decoding="async" />
          <div className="home-work-copy"><h3 id="home-work-heading">Professional Typing &amp; Career Skills</h3><p>Prepare for employment assessments, practice realistic workplace data entry and train your weakest keys.</p><a className="button pathway-primary" href="/professionals/">Explore professional typing <span aria-hidden="true">→</span></a><nav aria-label="Popular professional tools"><a href="/data-entry-typing-test/">Data entry</a><a href="/data-entry-practice/alphanumeric/">Alphanumeric</a><a href="/transcription-typing-practice/">Transcription</a></nav></div>
        </section>
        <section className="home-living-languages" id="living-languages" aria-labelledby="living-languages-heading">
          <div className="living-languages-feature">
            <picture>
              <source media="(max-width: 600px)" srcSet="/images/journal/living-languages-640.webp" />
              <img src="/images/journal/living-languages-1200.webp" alt="A Hawaiian elder shares a story with three girls beneath a banyan tree" width="1200" height="675" loading="lazy" decoding="async" />
            </picture>
            <div className="living-languages-copy">
              <p className="living-languages-kicker">Preserving language in the digital age</p>
              <h3 id="living-languages-heading">{languageRevivalTitle}</h3>
              <p className="living-languages-tagline">Every language has a story worth telling and a future worth protecting.</p>
              <p>Exploring the stories of languages that survived suppression, the communities bringing them back, and the next generation carrying them forward.</p>
              <div className="living-languages-actions">
                <a className="button pathway-primary" href="/language-revival/">Explore Languages <span aria-hidden="true">→</span></a>
                <a href={`${revivalStoriesOrigin}/#why`}>How this started</a>
              </div>
            </div>
          </div>
          <details className="home-revival-guides">
            <summary>Browse all ten language guides</summary>
            <p>Explore ten languages, read their histories, learn how to set up your keyboard, and practice typing.</p>
            <ul aria-label="Language Revival Series guides">
              {languagePathways.map(({ id, name }) => <li key={id}><a href={`/language-revival/${id}/`}>{name}<span aria-hidden="true">→</span></a></li>)}
            </ul>
          </details>
        </section>
      </div>
    </section>
    <section className="home-guide" aria-labelledby="guide-heading"><h2 id="guide-heading">Understanding your typing speed</h2>
      <div className="home-guide-layout">
        <div className="home-guide-copy">
          <p>WPM means words per minute. WPMTest counts five characters, including spaces, as one word. Accuracy measures correct input; consistency shows whether your pace holds through the test. A short test gives a quick baseline, while longer tests show how well you maintain your speed.</p>
          <p>If you are preparing for a job, compare the test format with the work. Numeric keypad assessments often measure keystrokes per hour (KPH), while structured record entry also demands exact field accuracy. <a href="/data-entry-typing-test/">Try the data entry test</a> or <a href="/10-key-typing-test/">measure 10-key speed</a>.</p>
          <p>For example, 250 correct characters in one minute equals 50 WPM. Corrections can lower keystroke accuracy even when the final text is correct. <a href="/blog/wpm-vs-kph/">See worked scoring examples</a>.</p>
          <p>For steady improvement, practice a few minutes at a time. Start with <a href="/learn/">touch typing lessons</a>, work on <a href="/practice/weak-keys/">weak keys</a>, then repeat a <a href="/5-minute-typing-test/">five minute test</a>. Explore <a href="/average-typing-speed/">average typing speeds</a> or use the <a href="/wpm-calculator/">WPM calculator</a> to interpret your result.</p>
        </div>
        <TypingPreviews />
      </div>
      <details className="home-additional-links"><summary>Explore more typing formats and lessons</summary><nav aria-label="More tests and practice"><a href="/10-minute-typing-test/">10 Minute Test</a><a href="/1-page-typing-test/">1 Page Test</a><a href="/2-page-typing-test/">2 Page Test</a><a href="/3-page-typing-test/">3-Page Typing Test</a><a href="/typing-test-with-punctuation/">Punctuation Test</a><a href="/touch-typing-practice/">Touch Typing</a><a href="/rhythm/">Rhythm Trainer</a><a href="/typing-games/">Typing Games</a><a href="/typing-personality-test/#how-personalities-work">Typing Personality Profiles</a><a href="/typing-test-for-kids/">Typing Test for Kids</a></nav></details>
    </section>
    <section className="home-faq" aria-labelledby="home-faq-heading"><h2 id="home-faq-heading">Frequently asked questions</h2>
      {Object.entries(faqAnswers).map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true" /></summary><p>{answer}{benchmarkQuestions.has(question) && <> Sources: <a href={typingStudies[0].href}>Dhakal et al. (2018)</a> and <a href={typingStudies[1].href}>Palin et al. (2019)</a>.</>}</p></details>)}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: Object.entries(faqAnswers).map(([name, text]) => ({
          "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text }
        }))
      }) }} />
    </section>
    <section className="home-pathways" aria-labelledby="home-resources-heading">
      <div className="home-section-heading"><h2 id="home-resources-heading">Typing resources</h2><a href="/resources/">All resources →</a></div>
      <div className="home-pathway-grid">
        <a href="/blog/desk-setup-for-typing/"><h3>Set up your desk</h3><p>Adjust your keyboard, chair, and lighting for everyday typing.</p></a>
        <a href="/wpm-calculator/"><h3>Calculate typing speed</h3><p>Find your WPM from the time and characters you typed.</p></a>
        <a href="/blog/"><h3>Read the latest articles</h3><p>Find typing guides, comparisons, and workplace practice tips.</p></a>
      </div>
    </section>
  </div>;
}

type SupportedLocalizedLanguage = Exclude<keyof typeof typingTestLanguagePaths, "en">;
const languageNames: Record<SupportedLocalizedLanguage, string> = {
  fr: "French", it: "Italian", hi: "Hindi", es: "Spanish", de: "German", pt: "Brazilian Portuguese", ru: "Russian", fil: "Filipino", haw: "Hawaiian"
};

function BrowserLanguageSuggestion() {
  const [language, setLanguage] = useState<SupportedLocalizedLanguage | null>(null);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("typing-language-suggestion-dismissed")) return;
    } catch { /* Private browsing can restrict storage. */ }
    const preferred = (navigator.languages?.[0] ?? navigator.language ?? "en").split("-")[0].toLowerCase() as SupportedLocalizedLanguage;
    if (preferred in languageNames) setLanguage(preferred);
  }, []);

  if (!language) return null;
  return <aside className="language-suggestion" aria-label="Suggested typing test language">
    <span>Your browser is set to {languageNames[language]}. Try the test in your language.</span>
    <a href={typingTestLanguagePaths[language]}>Open {languageNames[language]} test</a>
    <button type="button" onClick={() => {
      try { sessionStorage.setItem("typing-language-suggestion-dismissed", "1"); } catch { /* Dismiss for this page. */ }
      setLanguage(null);
    }} aria-label="Dismiss language suggestion">×</button>
  </aside>;
}

const faqAnswers = {
    "What is a good typing speed?": "About 52 WPM on a physical keyboard and 36.2 WPM on a touchscreen were the averages in two large volunteer studies. Use the figure for your device as a reference and compare accuracy on similar passages. For employment, follow the posting’s requirements.",
    "How is WPM calculated?": "WPM is calculated as correct characters divided by five, then divided by elapsed minutes. This makes results comparable across tests.",
    "What is considered fast typing?": "WPMTest’s physical-keyboard practice bands start at 65 WPM for fast and 85 WPM for advanced. These are site reference labels. For context, volunteers averaged about 52 WPM on physical keyboards and 36.2 WPM on touchscreens. Compare scores on the same device and check accuracy.",
    "How can I improve my typing speed?": "Practice regularly, keep your eyes on the screen, use the correct fingers, fix weak keys, and increase speed only after accuracy is stable.",
    "Is this typing test free?": "Yes. WPMTest's typing test and practice tools are free with no subscription, paywall, or account requirement.",
    "Do I need an account?": "No. You can start an online typing test immediately. Preferences and progress are saved locally in your browser.",
    "Does my progress stay private?": "Your local progress stays on this device unless you choose to export it. Core typing sessions do not require an account or email.",
    "Can I practice typing with numbers?": "Yes. Use the numbers practice and typing test with numbers to work on dates, prices, measurements, percentages, and other number patterns.",
    "Can I practice on my phone?": "Yes. You can take a typing test with your phone's on-screen keyboard. To develop ten-finger touch typing for a computer keyboard, practice with a physical keyboard when you can."
};

const benchmarkQuestions = new Set(["What is a good typing speed?", "What is considered fast typing?"]);

