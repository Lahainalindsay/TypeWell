import { ArticleAnswer } from "../../../src/features/editorial/ArticleAnswer";
import journalStyles from "../../../src/features/editorial/journalArticle.module.css";
import type { Metadata } from "next";
import { Breadcrumbs, JsonLd } from "../../../src/components/Breadcrumbs";
import { AuthorByline } from "../../../src/features/editorial/ArticleVisual";
import { typingSpeedPlan } from "../../../src/features/editorial/typingSpeedPlan";
import { absoluteUrl } from "../../../src/lib/seo/site";
import { author, publisher } from "../../../src/lib/seo/structured";
import styles from "../hawaiian-language-revival/article.module.css";

const { path, title, description, date, image } = typingSpeedPlan;
const url = absoluteUrl(path);
const imageUrl = absoluteUrl(image.src);

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "article", publishedTime: date, images: [{ ...image, url: imageUrl }] },
  twitter: { card: "summary_large_image", title, description, images: [{ url: imageUrl, alt: image.alt }] }
};

export default function TypingSpeedPlanPage() {
  return (
    <main id="main-content" tabIndex={-1} className={`${styles.page} ${journalStyles.article}`}>
      <Breadcrumbs items={[{ name: "Journal", url: "/blog/" }, { name: title, url: path }]} />
      <JsonLd data={{ "@type": "Article", headline: title, description, url, mainEntityOfPage: url, datePublished: date, dateModified: date, image: imageUrl, inLanguage: "en", author, publisher }} />
      <article>
        <header className={styles.header}>
          <p className={styles.eyebrow}>Typing practice</p>
          <h1>{title}</h1>
          <p className={styles.subtitle}>A practice plan with checkpoints for moving beyond 40 WPM and keeping that speed when the timer runs longer.</p>
          <AuthorByline date={date} />
        </header>
        <figure className={styles.hero}>
          <img {...image} srcSet="/images/journal/keyboard-technology-600.webp 600w, /images/journal/keyboard-technology-1200.webp 1200w" sizes="(max-width: 700px) 100vw, 1050px" fetchPriority="high" />
          <figcaption>AI-generated editorial illustration of an unbranded keyboard.</figcaption>
        </figure>
        <div className={styles.body}>
          <ArticleAnswer question="How do you go from 40 to 80 WPM?">Measure your typical speed on fresh one-minute passages, drill the errors that repeatedly slow you down, and raise your pace in small steps while tracking accuracy. At each checkpoint, test that you can hold the pace on a longer passage.</ArticleAnswer>
          <p className={styles.lead}>Your best score says 52. Your next run says 38. Before you fire your keyboard, find out what changed.</p>
          <p>This plan is for typists who already know their way around the keyboard and want a repeatable way to get faster. Treat 80 WPM as a goal. Your starting technique, practice time, and the material you type will shape how long it takes.</p>

          <section className={styles.section}>
            <h2>1. Measure your baseline on three fresh passages</h2>
            <p>Take three <a href="/1-minute-typing-test/">one-minute tests</a> on the same keyboard with the same settings. Record the middle WPM score and the accuracy of each run. Keep the passage difficulty similar, especially when switching between plain words and text with punctuation. Also jot down where you paused. A slow start, repeated typos, and losing your place halfway through call for different drills.</p>
            <p>Try this log format: date, duration, passage type, WPM, accuracy, one recurring mistake. For example, “Monday, 1 minute, prose, 42 WPM, 96%, reached late for Shift.”</p>
          </section>

          <section className={styles.section}>
            <h2>2. Use a 15-minute practice block</h2>
            <ol>
              <li><strong>Three minutes to warm up.</strong> Type a short paragraph at a pace where you can finish phrases smoothly.</li>
              <li><strong>Five minutes on one recurring mistake.</strong> If you keep mixing up adjacent keys, try <a href="/practice/weak-keys/">weak-key practice</a>. If you stall at capitals or commas, use the <a href="/typing-test-with-punctuation/">punctuation test</a> and rehearse the phrase that caused the pause.</li>
              <li><strong>Four minutes to stretch your pace.</strong> Alternate 30 seconds slightly faster than usual with 30 seconds of comfortable typing. Use fresh text after a few rounds.</li>
              <li><strong>Three minutes to retest and log.</strong> Take a fresh one-minute test, write down both scores, and pick tomorrow’s drill.</li>
            </ol>
          </section>

          <section className={styles.section}>
            <h2>3. Move through checkpoints you can repeat</h2>
            <ul>
              <li><strong>40 to 50 WPM.</strong> Pick one common error and practice it inside real words. Follow each drill with a fresh sentence so the skill transfers beyond a memorized pattern.</li>
              <li><strong>50 to 65 WPM.</strong> Work on the pauses between words. When the passage stays visible, practice letting your eyes move to the next word while you finish the current one.</li>
              <li><strong>65 to 80 WPM.</strong> Use short bursts for speed and a <a href="/3-minute-typing-test/">three-minute test</a> for endurance. When a short test gets faster and the longer one stalls, spend more sessions on steady prose.</li>
            </ul>
            <p>A practical checkpoint is to reach your current speed target in two of three comparable runs at about 97% accuracy. Use that number as a practice target and adjust it for your task. If you do data entry, also track whether names and figures survive intact. Your invoice has strong feelings about the decimal point.</p>
          </section>

          <section className={styles.section}>
            <h2>4. Change the drill when your scores stall</h2>
            <p>If your speed rises and accuracy falls, slow the bursts until you can finish phrases cleanly. If accuracy is steady and speed is flat, add a short faster interval. If scores fall halfway through, shorten your practice block for a few sessions and rebuild toward the <a href="/5-minute-typing-test/">five-minute test</a>.</p>
            <p>Compare the middle score of three fresh tests each week. If only your best run improves, keep working at that checkpoint. If the middle score also rises and your accuracy holds, increase the target by a few WPM.</p>
          </section>

          <aside className={styles.finalCta}>
            <h2>Take your first baseline</h2>
            <p>Log the score, accuracy, and one thing that slowed you down. That gives tomorrow’s practice a job.</p>
            <a className={styles.button} href="/1-minute-typing-test/">Take the one-minute typing test →</a>
            <p>For finger placement and setup, see the <a href="/how-to-type-faster/">15-tip typing speed guide</a>.</p>
          </aside>
        </div>
      </article>
    </main>
  );
}
