import LanguageReviewNote from "../revival/LanguageReviewNote";
import { revivalStoryUrl } from "../revival/pathways";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { SITE_NAME } from "../../lib/seo/site";
import { TypingPreviews } from "../../components/TypingPreviews";
import GlossikaCard from '../partners/GlossikaCard';
import {localizedGlossikaCourses} from '../partners/glossika';
import PassageTranslation from "../revival/PassageTranslation";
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

export default function LocalizedTypingPage({ content }: { content: LocalizedTypingContent }) {
  return (
    <main id="main-content" tabIndex={-1} className={styles.page} lang={content.interfaceLang ?? content.lang}>
      <Breadcrumbs items={[{ name: content.h1, url: content.path }]} homeName={SITE_NAME} includeSchema={false} />
      <section className={styles.hero}>
        <p className={styles.eyebrow}>{content.eyebrow}</p>
        <h1>{content.h1}</h1>
        <p>{content.intro}</p>
      </section>

      {content.lang === "haw" && <nav aria-label="Hawaiian language resources"><a href="/language-revival/hawaiian/">Hawaiian language guide</a> · <a href="/language-revival/hawaiian/#keyboard-setup">Set up your keyboard</a> · <a href={revivalStoryUrl("hawaiian")} target="_blank" rel="noopener noreferrer">The Revival Story ↗</a></nav>}
      <LocalizedTypingTest content={content} />
      {content.lang === "haw" && <><PassageTranslation id="hawaiian" passages={content.passages} /><LanguageReviewNote id="hawaiian" /></>}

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
