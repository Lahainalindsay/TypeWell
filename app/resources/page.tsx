import type { Metadata } from "next";
import WorkspaceFinder from "./WorkspaceFinder";
import productImages from "../../src/features/partners/resourceProductImages.json";
import styles from "./resources.module.css";
import { amazonAffiliateUrl, amazonDisclosure } from "../../src/features/partners/amazon";
import { Breadcrumbs } from "../../src/components/Breadcrumbs";
import { absoluteUrl, defaultWebsiteOpenGraph } from "../../src/lib/seo/site";

const title = "Typing Resources & Workspace Buying Guides";
const description = "Explore keyboard buying guides, ergonomic equipment, professional typing resources, language learning and free WPM tools for your workspace.";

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

const edits = [
  ["keyboards", "01 / KEYBOARDS", "The Keyboard Edit", "Find a layout and switch type that suits your work.", "keyboard-edit", "Sculpted keycaps and an exposed mechanical switch on a machined keyboard", "/blog/best-keyboards-for-typing-2027/"],
  ["comfort", "02 / ERGONOMICS", "Comfort by Design", "Make your workspace more comfortable.", "comfort-by-design", "Adjustable monitor arm and ergonomic chair at a natural oak desk", "/blog/desk-setup-for-typing/"],
  ["professional", "03 / PROFESSIONAL", "Tools of the Trade", "Equipment for accurate workplace typing.", "tools-of-the-trade", "Professional operating a numeric keypad at a dual-monitor desk", "#professions"],
  ["education", "04 / EDUCATION", "The Learning Corner", "Small habits. Lifelong skills.", "learning-corner", "Students collaborating on a project with laptops in a technology lab", "/typing-test-for-kids/"],
  ["languages", "05 / LANGUAGES", "Beyond the Keyboard", "Explore multilingual learning.", "beyond-the-keyboard", "Adults practicing conversation together with a tablet and notebooks", "#language-software"],
  ["tools", "06 / FREE TOOLS", "The Typist’s Toolkit", "Measure. Understand. Improve.", "typists-toolkit", "Typing practice workstation displaying speed and accuracy charts", "#resource-guides"],
] as const;

const buyingGuides = [
  ["Keyboard buying guide", "Mechanical or membrane? Full-size or compact? Compare the features that matter for long typing sessions.", "keyboard-buying-guide", "Graphite, ivory and sage mechanical keyboards arranged on display platforms", "/blog/best-keyboards-for-typing-2027/", "Read the keyboard buying guide"],
  ["Ergonomic workspace guide", "Explore ways to position your chair, keyboard and monitor for long typing sessions.", "ergonomic-buying-guide", "Oak desk with a keyboard mat, adjustable monitor arm and mesh chair", "/blog/desk-setup-for-typing/", "Explore the desk setup guide"],
  ["Transcription setup", "Choose Audio transcription in the workspace finder for a suggested setup.", "transcription-buying-guide", "Over-ear headphones beside a low-profile keyboard and compact audio interface", "#workspace-finder", "Open the workspace finder"],
] as const;

const professions = [
  ["Administrative essentials", "administrative-essentials", "Executive assistant working beside an agenda and document organizer", "/professionals/careers/administrative-assistant/", "Document holders and organization"],
  ["Data entry and accounting", "accounting-essentials", "Numeric keypad and printed financial reports on an accounting desk", "/professionals/careers/accounting/", "Numeric keypads and precision"],
  ["Transcription essentials", "transcription-essentials", "Transcriptionist wearing headphones in front of an audio waveform display", "/professionals/careers/transcriptionist/", "Quiet keyboards and listening"],
  ["Remote workspace", "remote-workspace", "Remote worker at a laptop near sunlit studio windows", "/professionals/careers/virtual-assistant/", "Comfort and versatility"],
] as const;

const cardSizes = "(max-width: 480px) calc(100vw - 32px), (max-width: 800px) 45vw, (max-width: 1216px) 30vw, 365px";
const heroSizes = "(max-width: 800px) 85vw, (max-width: 1200px) 44vw, 505px";

function EditorialPhoto({ name, alt, priority = false }: { name: string; alt: string; priority?: boolean }) {
  const base = `/images/resources/${name}`;
  return (
    <img
      src={`${base}.webp`}
      srcSet={`${base}-480.webp 480w, ${base}-1088.webp 1088w, ${base}.webp 1600w`}
      sizes={priority ? heroSizes : cardSizes}
      alt={alt}
      width={1600}
      height={900}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding={priority ? undefined : "async"}
    />
  );
}

export default function ResourcesPage() {
  return (
    <main id="main-content" tabIndex={-1} className={styles.page}>
      <header className={styles.header}>
        <Breadcrumbs items={[{ name: title, url: "/resources/" }]} />
        <div className={styles.hero}>
          <div>
            <p className={styles.eyebrow}>THE WORKSPACE EDIT / BY WPMTEST</p>
            <h1>{title}</h1>
            <p className={styles.headline}>Better tools.<br />Better habits.<br />Better work.</p>
            <p>{description}</p>
            <div className={styles.actions}>
              <a href="#collections">Explore the collections</a>
              <a href="#workspace-finder">Find my ideal setup</a>
            </div>
          </div>
          <EditorialPhoto name="workspace-hero" alt="Sunlit walnut workstation with an ultrawide monitor and mechanical keyboard" priority />
        </div>
        <nav aria-label="Resources sections">
          <a href="#resource-guides">Tools &amp; guides</a>
          <a href="#typing-gear-heading">Typing gear</a>
          <a href="#language-software">Language learning</a>
        </nav>
      </header>
      <div className={styles.content}>
        <section id="collections" className={styles.section}>
          <p className={styles.eyebrow}>CURATED FOR THE WAY YOU WORK</p>
          <h2>Make your workspace work for you.</h2>
          <div className={styles.editGrid}>
            {edits.map(([id, kicker, name, copy, image, alt, href]) => (
              <a key={id} href={href} className={styles.edit} aria-labelledby={`collection-${id}`}>
                <EditorialPhoto name={image} alt={alt} />
                <div>
                  <p className={styles.eyebrow}>{kicker}</p>
                  <h3 id={`collection-${id}`}>{name}</h3>
                  <p>{copy}</p>
                </div>
              </a>
            ))}
          </div>
        </section>
        <section className={styles.section} aria-labelledby="buying-guides-heading">
          <p className={styles.eyebrow}>THE FEATURED EDIT</p>
          <h2 id="buying-guides-heading">Featured buying guides</h2>
          <div className={styles.editGrid}>
            {buyingGuides.map(([name, copy, image, alt, href, label]) => (
              <article className={styles.edit} key={image}>
                <EditorialPhoto name={image} alt={alt} />
                <div>
                  <h3>{name}</h3>
                  <p>{copy}</p>
                  <a href={href}>{label} →</a>
                </div>
              </article>
            ))}
          </div>
        </section>
        <WorkspaceFinder />
        <section id="professions" className={styles.section}>
          <h2>Every profession deserves the right tools.</h2>
          <div className={styles.editGrid}>
            {professions.map(([name, image, alt, href, copy]) => (
              <article className={styles.edit} key={image}>
                <EditorialPhoto name={image} alt={alt} />
                <div>
                  <h3>{name}</h3>
                  <p>{copy}</p>
                  <a href="#typing-gear-heading">Explore equipment →</a>
                  <p><a href={href}>Career training →</a></p>
                </div>
              </article>
            ))}
          </div>
        </section>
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
          <h2 id="typing-gear-heading">Thoughtfully selected equipment</h2><p>Compare practical features and check compatibility before buying. These are editorial selections, not hands-on test results.</p>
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
      <section className={styles.section}><h2>Keep learning</h2><a href="/blog/">Explore the WPMTest Journal →</a></section></div>
    </main>
  );
}
