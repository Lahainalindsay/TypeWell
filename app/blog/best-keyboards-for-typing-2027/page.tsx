import { ArticleAnswer } from "../../../src/features/editorial/ArticleAnswer";
import journalStyles from "../../../src/features/editorial/journalArticle.module.css";
import type { Metadata } from "next";
import { Breadcrumbs, JsonLd } from "../../../src/components/Breadcrumbs";
import { AuthorByline } from "../../../src/features/editorial/ArticleVisual";
import { bestTypingKeyboards } from "../../../src/features/editorial/bestTypingKeyboards";
import { amazonAffiliateUrl, amazonDisclosure } from "../../../src/features/partners/amazon";
import { absoluteUrl } from "../../../src/lib/seo/site";
import { author, publisher } from "../../../src/lib/seo/structured";
import styles from "../hawaiian-language-revival/article.module.css";
import tableStyles from "../../how-to-type-faster/tables.module.css";

const { path, title, description, date, image } = bestTypingKeyboards;
const url = absoluteUrl(path);
const imageUrl = absoluteUrl(image.src);

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "article", publishedTime: date, images: [{ ...image, url: imageUrl }] },
  twitter: { card: "summary_large_image", title, description, images: [{ url: imageUrl, alt: image.alt }] }
};

const picks = [
  {
    name: "Logitech MX Keys S", id: "mx-keys-s", asin: "B0BKW3LB2B",
    layout: "Full-size, low-profile wireless", bestFor: "Laptop-style feel and backlighting",
    tradeoff: "The number pad takes up mouse space",
    detail: "Start here if you like short laptop-style keystrokes and want an external board with a number pad. The backlight helps you find keys when the room is dim. Before buying, check the keyboard’s width against the space between your mouse and the edge of your desk."
  },
  {
    name: "Logitech Wave Keys", id: "wave-keys", asin: "B0BTNY72VD",
    layout: "Curved wireless with built-in palm rest", bestFor: "A curved layout with a familiar number pad",
    tradeoff: "The attached palm rest adds depth",
    detail: "Wave Keys gives you a curved typing surface while keeping familiar rows and a number pad. Measure front to back as well as side to side, especially if the keyboard will sit on a pull-out tray. Give yourself a few sessions to learn the curve before judging your first score."
  },
  {
    name: "Logitech G413 SE", id: "g413-se", asin: "B08Z6X4NK3",
    layout: "Full-size wired mechanical", bestFor: "A tactile bump and a wired connection",
    tradeoff: "Check the sound in a shared room",
    detail: "Pick the full-size G413 SE if you want a tactile bump on each keystroke and a number pad for invoices or spreadsheets. Check whether you have a spare USB port and somewhere for the cable to go. If you can try one in person, type at your normal pace and listen to the spacebar as well as the letter keys."
  }
] as const;

export default function BestTypingKeyboardsPage() {
  return (
    <main id="main-content" tabIndex={-1} className={`${styles.page} ${journalStyles.article}`}>
      <Breadcrumbs items={[{ name: "Journal", url: "/blog/" }, { name: title, url: path }]} />
      <JsonLd data={{ "@type": "Article", headline: title, description, url, mainEntityOfPage: url, datePublished: date, dateModified: date, image: imageUrl, inLanguage: "en", author, publisher }} />
      <article>
        <header className={styles.header}>
          <p className={styles.eyebrow}>Researched keyboard shortlist</p>
          <h1>{title}</h1>
          <p className={styles.subtitle}>Three picks for three preferences, plus a short test you can use to decide whether an upgrade earns its desk space.</p>
          <AuthorByline date={date} />
        </header>
        <figure className={styles.hero}>
          <img {...image} srcSet="/images/journal/keyboard-technology-600.webp 600w, /images/journal/keyboard-technology-1200.webp 1200w" sizes="(max-width: 700px) 100vw, 1050px" fetchPriority="high" />
          <figcaption>AI-generated editorial illustration of an unbranded keyboard.</figcaption>
        </figure>
        <div className={styles.body}>
          <ArticleAnswer question="Which keyboard fits the way you type?">Choose the MX Keys S for a slim, backlit layout, Wave Keys if you prefer a curved layout with a built-in palm rest, or the G413 SE if you want a wired mechanical board with a number pad. The shortlist compares published features and desk fit.</ArticleAnswer>
          <p>{amazonDisclosure}</p>
          <p className={styles.lead}>Your keyboard has one job between you and that overdue email. It should make the next keystroke feel predictable.</p>
          <p>These picks compare published specifications for everyday typing. Start with the board closest to the feel you already like, then check whether the layout suits what you type all day. A number pad earns its keep in a spreadsheet. In a tiny workspace full of coffee mugs, the jury is still out.</p>

          <section className={styles.section} id="selection-method">
            <h2>How this shortlist was selected</h2>
            <p>Manufacturer pages checked December 14, 2026. These three Logitech models illustrate low-profile, curved and mechanical designs with a number pad. They were selected to compare those trade-offs, rather than to rank every keyboard on the market.</p>
            <p>WPMTest has not hands-on tested these boards. We have no measured noise, comfort or speed advantage to report. The desk photograph is illustrative. Published specifications support the comparison; the exercise below helps you assess a keyboard you can actually try.</p>
            <p>If you need a compact board, a split design or a different brand, this shortlist does not cover that decision. Check the exact listing’s language layout, operating-system support, included receiver and return terms before buying.</p>
          </section>
          <section className={styles.section}>
            <h2>Compare the keyboards</h2>
            <div className={tableStyles.scroll} role="region" aria-label="Keyboard comparison" tabIndex={0}>
              <table className={tableStyles.table}>
                <caption>Three keyboard options by layout and use</caption>
                <thead><tr><th scope="col">Keyboard</th><th scope="col">Layout</th><th scope="col">Best fit</th><th scope="col">Trade-off</th></tr></thead>
                <tbody>{picks.map(pick => (
                  <tr key={pick.id}>
                    <th scope="row"><a href={`#${pick.id}`}>{pick.name}</a></th>
                    <td>{pick.layout}</td><td>{pick.bestFor}</td><td>{pick.tradeoff}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          </section>

          {picks.map(pick => (
            <section key={pick.id} id={pick.id} className={styles.storyChapter}>
              <h2>{pick.name}</h2>
              <p>{pick.detail}</p>
              <p><a href={amazonAffiliateUrl(pick.name, pick.asin)} rel="sponsored" aria-label={`Check the price of ${pick.name} on Amazon (paid link)`}>Check price on Amazon (paid link)</a></p>
            </section>
          ))}

          <section className={styles.section}>
            <h2>Check these details before you buy</h2>
            <ul>
              <li><strong>Layout.</strong> Check the Enter and Shift shapes, language legends, and OS key labels on the exact listing. If you enter figures all day, try a <a href="/numeric-keypad-test/">numeric keypad test</a> before giving up your number pad.</li>
              <li><strong>Connection.</strong> Check that your work device permits Bluetooth or USB receivers. On a managed computer, check whether the features you want require installing software.</li>
              <li><strong>Space.</strong> Measure the usable desk or tray area. Leave room for the mouse and check the reach with your elbows relaxed. The <a href="/blog/desk-setup-for-typing/">desk setup guide</a> walks through adjustments you can make with your current setup.</li>
            </ul>
          </section>

          <aside className={styles.finalCta}>
            <h2>Give your keyboards the same test</h2>
            <p>Take three one-minute tests per keyboard, using comparable passages and the same settings. Compare the middle WPM and accuracy scores, then note which keys you missed and which board felt easier to use. For a new layout, repeat the comparison after a few practice sessions.</p>
            <a className={styles.button} href="/1-minute-typing-test/">Take the one-minute typing test →</a>
            <p>Want to work on technique? Try the <a href="/how-to-type-faster/">15-tip typing speed guide</a>.</p>
          </aside>

          <aside className={styles.sources}>
            <strong>Manufacturer specifications</strong>
            <ul>
              <li><a href="https://www.logitech.com/en-us/shop/p/mx-keys-s">Logitech MX Keys S</a></li>
              <li><a href="https://www.logitech.com/en-us/shop/p/wave-keys-ergonomic-wireless">Logitech Wave Keys</a></li>
              <li><a href="https://www.logitechg.com/en-us/shop/p/g413-se-gaming-keyboard.920-010433">Logitech G413 SE</a></li>
            </ul>
          </aside>
        </div>
      </article>
    </main>
  );
}
