import type { ReactNode } from "react";
import LanguageReviewNote from "../revival/LanguageReviewNote";
import { revivalStoryUrl } from "../revival/pathways";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { SITE_NAME } from "../../lib/seo/site";
import { TypingPreviews } from "../../components/TypingPreviews";
import GlossikaCard from '../partners/GlossikaCard';
import {localizedGlossikaCourses} from '../partners/glossika';
import LocalizedTypingTest from "./LocalizedTypingTest";
import type { LocalizedTypingContent } from "./content";
import styles from "./LocalizedTypingPage.module.css";

const mobileQuestions = {
  fil: "Puwede bang magsanay sa telepono?",
  haw: "Can I practice Hawaiian typing on my phone?",
  fr: "Puis-je m'entraîner sur mon téléphone ?",
  it: "Posso esercitarmi sul telefono?",
  hi: "क्या मैं फ़ोन पर टाइपिंग का अभ्यास कर सकता हूँ?",
  es: "¿Puedo practicar en mi teléfono?",
  de: "Kann ich auf dem Smartphone üben?",
  pt: "Posso praticar no celular?",
  ru: "Можно ли тренироваться на телефоне?"
};

export default function LocalizedTypingPage({ content, related }: { content: LocalizedTypingContent; related?: ReactNode }) {
  if (content.lang === "haw") return <main id="main-content" tabIndex={-1} className={styles.page} lang="en">
    <Breadcrumbs items={[{ name: "Hawaiian typing test", url: content.path }]} includeSchema={false} />
    <header className={styles.compactHero}><h1>Hawaiian typing test</h1><p>Need to set up your Hawaiian keyboard? <a className={styles.keyboardHelpLink} href="/language-revival/hawaiian/">Keyboard Setup Guide →</a></p></header>
    <LocalizedTypingTest content={content} />
    <details className={styles.passageTranslation}><summary>Scoring, sources and language review</summary><p>Type the passage as shown, including ʻokina and kahakō. WPM uses five character inputs per word; accuracy includes corrections. A different paragraph appears on refresh or New test.</p><LanguageReviewNote id="hawaiian" /><a href="/blog/wpm-vs-kph/">How scoring works</a></details>
    <details className={styles.passageTranslation}><summary>Keyboard help and typing FAQs</summary><h2 id="haw-keyboard-heading">Keyboard installation instructions</h2><p><a href="/language-revival/hawaiian/#keyboard-setup">Open the Hawaiian keyboard and writing guide</a>.</p>{content.faqs.map(faq => <section key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></section>)}</details>
  </main>;

  return (
    <main id="main-content" tabIndex={-1} className={styles.page} lang={content.interfaceLang ?? content.lang}>
      <Breadcrumbs items={[{ name: content.h1, url: content.path }]} homeName={SITE_NAME} includeSchema={false} />
      <section className={styles.hero}>
        <p className={styles.eyebrow}>{content.eyebrow}</p>
        <h1>{content.h1}</h1>
        <p>{content.intro}</p>
      </section>

      <LocalizedTypingTest content={content} />

      <section className={styles.keyboardSection} aria-labelledby={`${content.lang}-keyboard-heading`}>
        <div>
          <p className={styles.eyebrow}>{content.keyboard.name}</p>
          <h2 id={`${content.lang}-keyboard-heading`}>{content.keyboard.heading}</h2>
          <p>{content.keyboard.intro}</p>
          <ol>{content.keyboard.steps.map((step) => <li key={step}>{step}</li>)}</ol>
          <p className={styles.keyboardNote}>{content.keyboard.note}</p>
        </div>
      </section>

      <div className={styles.guideGrid}>
        {content.guide.map((section) => (
          <section className={styles.guideCard} key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
        ))}
        {related}
      </div>

      <section className={styles.faq} aria-labelledby={`${content.lang}-faq-heading`}>
        <h2 id={`${content.lang}-faq-heading`}>{content.faqHeading}</h2>
        {content.faqs.map((faq) => (
          <details key={faq.question}>
            <summary>{faq.question}</summary>
            <p>{faq.answer}</p>
          </details>
        ))}
        <details>
          <summary>{mobileQuestions[content.lang as keyof typeof mobileQuestions]}</summary>
          <p>{content.ui.mobileNote}</p>
        </details>
      </section>

      {localizedGlossikaCourses[content.lang]&&<GlossikaCard name={localizedGlossikaCourses[content.lang]}/>}
    <TypingPreviews /></main>
  );
}
