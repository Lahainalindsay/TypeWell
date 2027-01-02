import { defaultWebsiteOpenGraph } from "../../src/lib/seo/site";
import { Breadcrumbs, JsonLd } from "../../src/components/Breadcrumbs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Typing for Educators: Lessons and Games | WPMTest",
  description: "Explore typing lessons, student practice, and typing games available today, plus classroom progress tools and assignments in development.",
  alternates: { canonical: "/educators/" },
  openGraph: { ...defaultWebsiteOpenGraph, url: "/educators/" }
};

const features = [
  ["Classroom Typing Races", "Students race by typing accurately while boats, cars or other racers move with their correct progress."],
  ["Student Progress", "Give teachers a simple view of speed, accuracy, lesson completion and improvement over time."],
  ["Assignments", "Assign lessons, practice topics, custom text or typing tests to a class."],
  ["Subject-Based Practice", "Let students practice keyboarding while typing age-appropriate science, history, astronomy and other educational topics."],
  ["Custom Classroom Text", "Teachers can provide class material for students to practice typing without turning every session into a timed test."],
  ["Kids Certificates", "Celebrate completed tests, lessons and milestones with classroom-friendly typing certificates."]
];

export default function EducatorsPage() {
  return <main id="main-content" tabIndex={-1} className="tw-standalone">
      <Breadcrumbs items={[{ name: "Typing for Educators", url: "/educators/" }]} />
      <JsonLd data={{ "@type": "WebPage", name: "Typing for Educators", url: "https://wpmtest.app/educators/" }} />
    <span className="tw-kicker">Coming soon</span>
    <h1>Typing for Educators</h1>
    <p className="lead">A classroom-friendly typing experience is in development for teachers and students, combining structured keyboarding lessons, engaging practice, progress tools and multiplayer-style typing races.</p>
    <div className="tw-standalone-grid">
      {features.map(([title,text]) => <article className="tw-standalone-card" key={title}><h2>{title}</h2><p>{text}</p></article>)}
    </div>
    <section className="tw-coming"><h2>Use WPMTest now</h2><p>The free typing test, open-ended practice, touch-typing lessons, rhythm trainer and typing games are available now while the classroom management tools are being built.</p><p><a href="/typing-practice/">Start typing practice</a> · <a href="/learn/">Explore typing lessons</a> · <a href="/typing-test-for-kids/">Try the typing test for kids</a> · <a href="/typing-games/">Play typing games</a></p><p>For a classroom discussion, read <a href="/blog/why-learning-to-type-still-matters-in-the-age-of-ai/">why typing still matters when students have AI tools</a>.</p></section>
    <section className="tw-coming">
      <h2>Try a short keyboarding lesson</h2>
      <p>Have students take the <a href="/typing-test-for-students/">student typing test</a> and record their accuracy and words per minute. Use the same keyboard and test length the next time so students can compare their own results.</p>
      <p>Between attempts, spend a few minutes on a <a href="/learn/punctuation/">punctuation lesson</a>. Ask students to identify one key combination that caused repeated errors, then repeat the timed test and see if accuracy improves.</p>
    </section>
  </main>;
}
