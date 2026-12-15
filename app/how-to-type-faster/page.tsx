import { ArticleAnswer } from "../../src/features/editorial/ArticleAnswer";
import journalStyles from "../../src/features/editorial/journalArticle.module.css";
import type { Metadata } from "next";
import { Breadcrumbs, JsonLd } from "../../src/components/Breadcrumbs";
import { AuthorByline } from "../../src/features/editorial/ArticleVisual";
import { typingFasterArticle } from "../../src/features/editorial/typingFasterArticle";
import { amazonAffiliateUrl, amazonDisclosure } from "../../src/features/partners/amazon";
import { absoluteUrl } from "../../src/lib/seo/site";
import { author, publisher } from "../../src/lib/seo/structured";
import styles from "../blog/hawaiian-language-revival/article.module.css";
import tableStyles from "./tables.module.css";

const { path, title, description, date, image } = typingFasterArticle;
const seoTitle = "How to Type Faster: 15 Tips to Improve Your WPM";
const url = absoluteUrl(path);
const imageUrl = absoluteUrl(image.src);

export const metadata: Metadata = {
  title: seoTitle,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "article", publishedTime: date, images: [{ ...image, url: imageUrl }] },
  twitter: { card: "summary_large_image", title, description, images: [{ url: imageUrl, alt: image.alt }] }
};

const keyboards = [
  { name: "Logitech MX Keys S", type: "Low-profile wireless", features: "Full-size layout and smart backlighting", use: "Familiar layout for everyday work" },
  { name: "Logitech Wave Keys", type: "Curved wireless", features: "Wave-shaped layout and cushioned palm rest", use: "Trying a gently curved layout" },
  { name: "Logitech ERGO K860", type: "Split ergonomic wireless", features: "Split, curved layout and integrated palm rest", use: "Trying a more pronounced split" }
];

function AmazonLink({ name, asin }: { name: string; asin?: string }) {
  return <a href={amazonAffiliateUrl(name, asin)} rel="sponsored" aria-label={`Check Amazon prices for ${name} (paid link)`}>Check price on Amazon (paid link)</a>;
}

const benchmarks = [
  ["10–19 WPM", "Beginner"],
  ["20–29 WPM", "Developing"],
  ["30–39 WPM", "Beginner to intermediate"],
  ["40–59 WPM", "Everyday typing"],
  ["60–79 WPM", "Fast"],
  ["80–99 WPM", "Very fast"],
  ["100+ WPM", "Exceptional"]
];

const faqs = [
  ["How can I increase my typing speed quickly?", "Practice touch typing, focus on accuracy, and use short timed exercises. Give the keys you miss most a few extra minutes each day."],
  ["Is 40 WPM a good typing speed?", "Yes. Forty WPM is useful for many everyday tasks. Your target depends on what you type and whether an employer uses a specific cutoff."],
  ["How long does it take to reach 60 WPM?", "It depends on your starting speed, technique, and practice habits. Watch your typical score over several weeks to see how fast you are improving."],
  ["Do mechanical keyboards improve typing speed?", "Switches change how a keystroke feels and sounds. Speed depends primarily on technique and practice."],
  ["Should I practice typing every day?", "Regular practice helps reinforce finger movements. Start with 10–15 minutes when your schedule allows and see which routine you can sustain."],
  ["What is the best way to test typing speed?", "Use a test that measures WPM and accuracy. Keep the test duration, text difficulty, keyboard, and settings similar when comparing scores."]
];

export default function TypingFasterPage() {
  return (
    <main id="main-content" tabIndex={-1} className={`${styles.page} ${journalStyles.article}`}>
      <Breadcrumbs items={[{ name: "Journal", url: "/blog/" }, { name: "How to Type Faster", url: path }]} />
      <JsonLd data={{ "@type": "Article", url, headline: title, description, mainEntityOfPage: url, datePublished: date, dateModified: date, image: imageUrl, inLanguage: "en", author, publisher }} />
      <article>
        <header className={styles.header}>
          <p className={styles.eyebrow}>Typing technique</p>
          <h1>{title}</h1>
          <p className={styles.subtitle}>Build speed and accuracy with touch typing, shorter practice sessions, and a 30-day plan you can follow.</p>
          <AuthorByline date={date} />
        </header>
        <figure className={styles.hero}>
          <img {...image} srcSet="/images/typing-editorial-desk-600.webp 600w, /images/typing-editorial-desk-1000.webp 1000w, /images/typing-editorial-desk.webp 1536w" sizes="(max-width: 700px) 100vw, 1050px" fetchPriority="high" />
        </figure>
        <div className={styles.body}>
          <ArticleAnswer question="How can you type faster with fewer errors?">Measure your WPM and accuracy on a one-minute test. Practice touch typing at a pace you can control, drill the keys you miss most, and increase speed once your accuracy holds across several runs. Compare results using the same test duration and keyboard.</ArticleAnswer>
          <p>{amazonDisclosure}</p>
          <p className={styles.lead}>Have you ever watched someone type effortlessly, with their fingers flying across the keyboard, and wondered how they do it?</p>
          <p>Whether you’re writing assignments, answering work emails, chatting with teammates, or preparing for a typing test, the same habits apply. Start with a pace you can control and build from there. Your Backspace key has been doing enough overtime.</p>

          <section className={styles.section}>
            <h2>1. Learn touch typing</h2>
            <p>Touch typing means finding keys by feel while your eyes stay on the screen. On a QWERTY keyboard, place your left fingers on <kbd>A</kbd>, <kbd>S</kbd>, <kbd>D</kbd>, and <kbd>F</kbd>, your right fingers on <kbd>J</kbd>, <kbd>K</kbd>, <kbd>L</kbd>, and <kbd>;</kbd>, and your thumbs near the spacebar. Feel for the bumps on F and J to find your place again.</p>
            <p>Start with the <a href="/learn/home-row/">home-row lesson</a>. Spend 10–15 minutes practicing at a steady pace and return your fingers to the home row after reaching for another key.</p>
          </section>

          <section className={styles.section}>
            <h2>2. Build accuracy before speed</h2>
            <p>Every mistake you stop to correct costs time. Aim for a repeatable practice target such as 95% accuracy. Increase your pace a little once you can hold that target over several runs. For work that requires exact entries, practice checking the details as well as typing them.</p>
          </section>

          <section className={styles.section}>
            <h2>3. Take an online typing speed test</h2>
            <p>Take a <a href="/1-minute-typing-test/">free one-minute typing test</a> to measure your baseline WPM and accuracy. Record both scores. Try a <a href="/3-minute-typing-test/">three-minute test</a> for consistency and a <a href="/5-minute-typing-test/">five-minute test</a> to see if you can hold your pace over a longer passage.</p>
          </section>

          <section className={styles.section}>
            <h2>4. Use all your fingers</h2>
            <p>Give each finger a regular set of keys so your hands move less. Work one row at a time, then add numbers and punctuation. If you’ve typed with two fingers for years, expect the new movements to feel slower at first. Give yourself time to learn them.</p>
          </section>

          <section className={styles.section}>
            <h2>5. Adjust your sitting posture</h2>
            <p>Support your back, relax your shoulders, and keep your elbows close to your body. Bring the keyboard close enough to reach with your wrists in line with your forearms. Set the monitor where you can read without leaning forward.</p>
            <p>Use the <a href="/blog/desk-setup-for-typing/">WPMTest desk setup guide</a> to adjust what you already have. See <a href="https://www.osha.gov/etools/computer-workstations/components/keyboards">OSHA’s keyboard placement guidance</a> for more detail.</p>
          </section>

          <section className={styles.section}>
            <h2>6. Choose a keyboard you’re comfortable using</h2>
            <p>Start with the keyboard you have. If you’re shopping, compare layout, key feel, and whether you want a number pad. These three options cover a familiar full-size layout and two degrees of curve.</p>
            <div className={tableStyles.scroll} role="region" aria-label="Keyboard comparison" tabIndex={0}>
              <table className={tableStyles.table}>
                <caption>Compare three keyboards for everyday typing</caption>
                <thead><tr><th scope="col">Keyboard</th><th scope="col">Type and features</th><th scope="col">Consider it for</th></tr></thead>
                <tbody>
                  {keyboards.map(({ name, type, features, use }) => (
                    <tr key={name}>
                      <th scope="row">{name}<br /><AmazonLink name={name} /></th>
                      <td>{type}. {features}.</td><td>{use}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className={styles.section}>
            <h2>7. Practice a little every day</h2>
            <p>Try a 15-minute routine you can repeat on busy days.</p>
            <ul>
              <li>Spend five minutes on a lesson or your <a href="/practice/weak-keys/">most-missed keys</a>.</li>
              <li>Spend five minutes typing common words and short sentences.</li>
              <li>Spend five minutes on a timed test and a quick review of your mistakes.</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>8. Keep your eyes on the screen</h2>
            <p>Select a short sentence and type it slowly without looking down. If you get lost, find the raised marks on F and J by feel. Repeat with a fresh sentence. Work up to a full paragraph as you get more comfortable.</p>
          </section>

          <section className={styles.section}>
            <h2>9. Practice difficult words, numbers, and punctuation</h2>
            <p>Practice words such as <em>responsibility</em> and <em>extraordinary</em>, dates such as <kbd>01/31/2027</kbd>, and phrases with capitals or symbols such as <kbd>Order #241</kbd>. Try the <a href="/typing-test-with-numbers/">numbers test</a> and <a href="/typing-test-with-punctuation/">punctuation test</a> so your hands get used to the keys you rarely see in simple word lists.</p>
          </section>

          <section className={styles.section}>
            <h2>10. Try mechanical switches if you like tactile feedback</h2>
            <p>Linear switches move smoothly, tactile switches have a noticeable bump, and clicky switches add an audible click. The Logitech G413 SE is a wired mechanical keyboard with tactile switches. Consider how the keys feel and how much noise your workspace can tolerate.</p>
            <p><AmazonLink name="Logitech G413 SE Mechanical Keyboard" asin="B08Z6X4NK3" /></p>
          </section>

          <section className={styles.section}>
            <h2>11. Take regular breaks</h2>
            <p>Between runs, stand up, relax your hands, and look away from the screen. Short breaks give you a chance to reset before another timed effort. If you have persistent pain, numbness, or tingling, stop and seek medical advice.</p>
          </section>

          <section className={styles.section}>
            <h2>12. Try typing games</h2>
            <p>Make a few minutes of practice feel less like homework. Play <a href="/typing-games/">Word Tide or Word Rush</a> to practice spotting and typing words under time pressure. Keep an eye on the letters you miss when the game speeds up.</p>
          </section>

          <section className={styles.section}>
            <h2>13. Track words per minute and accuracy</h2>
            <p>Words per minute (WPM) is a standard measure of typing speed. Record your typical score as well as your best. Use similar passages, the same keyboard, and the same test duration so changes in your score are easier to interpret.</p>
            <div className={tableStyles.scroll} role="region" aria-label="Typing speed benchmarks" tabIndex={0}>
              <table className={tableStyles.table}>
                <caption>Approximate practice benchmarks</caption>
                <thead><tr><th scope="col">Typing speed</th><th scope="col">General level</th></tr></thead>
                <tbody>{benchmarks.map(([speed, level]) => <tr key={speed}><th scope="row">{speed}</th><td>{level}</td></tr>)}</tbody>
              </table>
            </div>
            <p>These are rough practice benchmarks. Expectations vary by role, test format, and accuracy requirements. See the <a href="/average-typing-speed/">average typing speed guide</a> for context.</p>
          </section>

          <section className={styles.section}>
            <h2>14. Consider a palm rest for pauses</h2>
            <p>A rest can give the heels of your palms a place to land between bursts of typing. Match the rest to your keyboard’s height and width and let your hands move freely as you type. See <a href="https://www.osha.gov/etools/computer-workstations/components/wrist-palm-support">OSHA’s wrist and palm support guidance</a>.</p>
            <p>The full-size HyperX Keyboard Wrist Rest uses gel-infused memory foam and a nonslip base. Check the dimensions if you use a compact board.</p>
            <p><AmazonLink name="HyperX Wrist Rest Full Size Keyboard" /></p>
          </section>

          <section className={styles.section}>
            <h2>15. Follow a 30-day typing practice plan</h2>
            <ol>
              <li><strong>Week 1 — Learn the basics.</strong> Practice home-row placement and take a daily one-minute baseline test.</li>
              <li><strong>Week 2 — Build accuracy.</strong> Practice common words with all fingers and aim for consistent accuracy of 95% or better.</li>
              <li><strong>Week 3 — Increase speed.</strong> Add difficult words and try brief, faster runs. Check whether your accuracy holds.</li>
              <li><strong>Week 4 — Build consistency.</strong> Practice longer passages and take three- and five-minute tests. Identify keys that still slow you down.</li>
              <li><strong>Days 29 and 30 — Retest.</strong> Repeat your original one-minute test under similar conditions and compare both WPM and accuracy.</li>
            </ol>
          </section>

          <section className={styles.section}>
            <h2>Frequently asked questions about typing speed</h2>
            {faqs.map(([question, answer]) => <div key={question}><h3>{question}</h3><p>{answer}</p></div>)}
          </section>

          <aside className={styles.finalCta}>
            <h2>Start with one minute</h2>
            <p>Take a baseline test, pick one technique from this guide, and give it a week of practice. Then compare your scores.</p>
            <a className={styles.button} href="/1-minute-typing-test/">Take the free typing speed test →</a>
          </aside>
        </div>
      </article>
    </main>
  );
}
