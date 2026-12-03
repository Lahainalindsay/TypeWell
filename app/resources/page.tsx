import type { Metadata } from "next";
import { Breadcrumbs } from "../../src/components/Breadcrumbs";
import { typingLanguageLinks } from "../../src/components/siteNavigation";
import { absoluteUrl } from "../../src/lib/seo/site";

const title = "Typing Resources";
const description = "Use the WPM calculator, understand your typing speed, set up your desk, and explore typing guides and tests in other languages.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/resources/") },
  openGraph: { title, description, url: absoluteUrl("/resources/") },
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
      ["/blog/desk-setup-for-typing/", "Desk setup guide", "Adjust your chair, keyboard, and lighting. Contains affiliate links."],
      ["/typing-test-for-kids/", "Typing for kids", "Find a short test and practice tips for younger typists."],
      ["/typing-test-for-employment/", "Typing for work", "Practice for employment tests and understand your results."],
    ],
  },
  {
    title: "Practice in another language",
    links: [
      ["/language-revival/", "Language Revival", "Explore living-language typing tests, keyboard guides, and history."],
      ["/blog/glossika-language-revival/", "WPMTest × Glossika", "Explore a daily language practice routine. Contains affiliate links."],
    ],
  },
] as const;

export default function ResourcesPage() {
  return (
    <main id="main-content" tabIndex={-1} className="resource-hub">
      <Breadcrumbs items={[{ name: title, url: "/resources/" }]} />
      <header className="resource-intro">
        <h1>{title}</h1>
        <p>{description}</p>
      </header>
      {collections.map(({ title: heading, links }) => (
        <section className="home-pathways" key={heading}>
          <h2>{heading}</h2>
          <div className="home-pathway-grid">
            {links.map(([href, label, copy]) => (
              <a href={href} key={href}><h3>{label}</h3><p>{copy}</p></a>
            ))}
          </div>
        </section>
      ))}
      <nav className="resource-languages" aria-label="Typing test languages">
        {typingLanguageLinks.map(([href, label]) => <a href={href} key={href}>{label}</a>)}
      </nav>
    </main>
  );
}
