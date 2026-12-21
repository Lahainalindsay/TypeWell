import type { Metadata } from "next";
import productImages from "../../src/features/partners/resourceProductImages.json";
import styles from "./resources.module.css";
import { amazonAffiliateUrl, amazonDisclosure } from "../../src/features/partners/amazon";
import { Breadcrumbs } from "../../src/components/Breadcrumbs";
import { absoluteUrl, defaultWebsiteOpenGraph } from "../../src/lib/seo/site";

const title = "Typing Resources";
const description = "Calculate WPM, compare typing speeds, and find practice guides and gear for typing, data entry, and copying from paper.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/resources/") },
  openGraph: { ...defaultWebsiteOpenGraph, title, description, url: absoluteUrl("/resources/") },
};

const collections = [
  {
    title: "Understand your score",
    links: [
      ["/wpm-calculator/", "WPM calculator", "Calculate your speed from the time and characters you typed."],
      ["/average-typing-speed/", "Typing speed benchmarks", "Compare physical-keyboard and touchscreen typing speeds."],
      ["/blog/wpm-vs-kph/", "WPM vs. KPH", "See how typing and data-entry scores are calculated."],
    ],
  },
  {
    title: "Get more comfortable at your keyboard",
    links: [
      ["/blog/best-keyboards-for-typing-2027/", "Keyboard buying guide", "Compare layouts and features for long typing sessions. Contains affiliate links."],
      ["/blog/desk-setup-for-typing/", "Desk setup guide", "Adjust your chair, keyboard, and lighting. Contains affiliate links."],
      ["/typing-test-for-kids/", "Typing for kids", "Find a short test and practice tips for younger typists."],
      ["/typing-test-for-employment/", "Typing for work", "Practice for employment tests and understand your results."],
    ],
  },
  {
    title: "Language learning software",
    links: [
      ["/blog/glossika-language-revival/", "WPMTest × Glossika", "Explore a daily language practice routine. Contains affiliate links."],
    ],
  },
] as const;

const typingGear = [
  {
    name: "Logitech G413 SE mechanical keyboard",
    imageId: "logitech-g413-se",
    asin: "B08Z6X4NK3",
    description: "A wired, full-size keyboard with tactile switches and a number pad for drills that mix text and numbers.",
  },
  {
    name: "HyperX full-size keyboard wrist rest",
    imageId: "hyperx-wrist-rest",
    description: "A cushioned place to rest your palms between typing sessions. Match the width and height to your keyboard.",
  },
  {
    name: "Fellowes 21106 desktop copyholder",
    imageId: "fellowes-copyholder",
    asin: "B00004Z5QZ",
    description: "Prop up printed passages or data-entry forms beside your screen. A line guide helps you keep your place as you copy.",
  },
  {
    name: "AX WABER slide-out keyboard tray",
    imageId: "ax-waber-keyboard-tray",
    asin: "B0DCFZV2GP",
    description: "Bring the keyboard and mouse below the desktop. Measure the space under your desk and check the tray’s mounting requirements first.",
  },
  {
    name: "Simple Houseware mesh desk organizer",
    imageId: "simple-houseware-organizer",
    asin: "B01N9HQM9F",
    description: "Use the trays and upright dividers to separate pages you still need to type from the ones you’ve finished.",
  },
  {
    name: "MILENTII desk-edge cushion",
    imageId: "milentii-desk-cushion",
    description: "Pads the front edge of the desk where your forearms touch. Check how it attaches and whether it fits your desk edge.",
  },
] satisfies { name: string; imageId: string; description: string; asin?: string }[];

export default function ResourcesPage() {
  return (
    <main id="main-content" tabIndex={-1} className={styles.page}>
      <header className={styles.header}>
        <Breadcrumbs items={[{ name: title, url: "/resources/" }]} />
        <h1>{title}</h1>
        <p>{description}</p>
        <nav aria-label="Resources sections">
          <a href="#resource-guides">Tools &amp; guides</a>
          <a href="#typing-gear-heading">Typing gear</a>
          <a href="#language-software">Language learning</a>
        </nav>
      </header>
      <div className={styles.content}>
        {collections.map(({ title: heading, links }, index) => (
          <section className={styles.section} key={heading} id={index === 0 ? "resource-guides" : index === 2 ? "language-software" : undefined}>
            <h2>{heading}</h2>
            <div className={styles.guideGrid}>
              {links.map(([href, label, copy]) => (
                <a className={styles.guide} href={href} key={href}>
                  <h3>{label}</h3>
                  <p>{copy}</p>
                  <span aria-hidden="true">Read more →</span>
                </a>
              ))}
            </div>
          </section>
        ))}
        <section className={styles.section} aria-labelledby="typing-gear-heading">
          <h2 id="typing-gear-heading">Gear for typing practice and desk setup</h2>
          <p className={styles.disclosure}>{amazonDisclosure}</p>
          <div className={styles.products}>
            {typingGear.map(({ name, asin, imageId, description: copy }) => {
              const image = productImages.find(item => item.id === imageId)!;
              return (
              <article className={styles.product} key={name}><a href={amazonAffiliateUrl(name, asin)} rel="sponsored">
                <div className={styles.imageFrame}><img src={image.image} alt={imageId === "ax-waber-keyboard-tray" ? "AX WABER keyboard tray clamp and desk-fit diagram" : name} width={image.width} height={image.height} loading="lazy" decoding="async" /></div>
                <h3>{name}</h3>
                <p>{copy}</p>
                <strong>{asin ? "View on Amazon (paid link)" : "Find on Amazon (paid link)"}</strong>
              </a><small className={styles.credit}>Product image: <a href={image.sourceUrl} target="_blank" rel="noopener noreferrer">source</a>. Check the linked listing for the exact variant.</small></article>
            ); })}
          </div>
        </section>
      </div>
    </main>
  );
}
