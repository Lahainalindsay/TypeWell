import ProfessionalDashboard from "../../src/features/careers/ProfessionalDashboard";
import {careerPaths} from "../../src/features/careers/careerPaths";
import { Breadcrumbs } from "../../src/components/Breadcrumbs";
import WorkplaceLab from "../../src/features/careers/WorkplaceLab";
import "./professional-center.css";
import ProfessionalTrainer from "../../src/features/careers/ProfessionalTrainer";
import type { Metadata } from "next";
import { absoluteUrl } from "../../src/lib/seo/site";

export const metadata: Metadata = {
  title: "Professional Typing Tests & Business Practice | WPMTest",
  description: "Free employment typing tests, business typing practice, data entry, alphanumeric and 10-key assessments, transcription and personalized weak-key training.",
  alternates: { canonical: "/professionals/" },
  openGraph: {
    title: "Professional Typing Tests | WPMTest",
    description: "Free job-specific typing tests and practice for data entry, 10-key, numeric work and professional keyboard skills.",
    url: "/professionals/",
    images: [{ url: absoluteUrl("/og-default.png"), width: 1200, height: 630, alt: "WPMTest professional typing tests" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Professional Typing Tests & Business Practice | WPMTest",
    description: "Free job-specific typing tests and practice for data entry, 10-key, numeric work and professional keyboard skills.",
    images: [absoluteUrl("/og-default.png")]
  }
};

const categories = [
  { heading: "General employment", description: "Build and document reliable speed for common workplace assessments.", links: [
    ["/typing-test-for-employment/", "Employment Typing Test", "Business typing practice and a longer prose assessment for job preparation."],
    ["/5-minute-typing-test/", "5 Minute Typing Test", "Check sustained WPM, accuracy and consistency."],
    ["/typing-certificate/", "Typing Certificate", "Create a certificate after finishing a test."]
  ] },
  { heading: "Customer service", description: "Build the sustained speed and accuracy live-chat and support roles depend on.", links: [
    ["/transcription-typing-practice/", "Audio Transcription Practice", "Listen to short clips, type a transcript and review word accuracy."],
    ["/customer-service-typing-test/", "Customer Service Typing Test", "A 5-minute sustained prose practice test for support and live-chat roles."],
    ["/typing-test-with-punctuation/", "Punctuation Typing Test", "Practice the capitalization and punctuation of professional replies."]
  ] },
  { heading: "Data entry", description: "Train exact field entry across realistic fictional records.", links: [
    ["/data-entry-typing-test/", "Data Entry Typing Test", "Combine names, IDs, dates, amounts and ZIP codes."],
    ["/data-entry-practice/alphanumeric/", "Alphanumeric", "Work across letters, digits and codes."],
    ["/data-entry-practice/names-addresses/", "Names & Addresses", "Focus on exact contact records."],
    ["/data-entry-practice/currency-dates/", "Currency & Dates", "Practice amounts, decimals and dates."],
    ["/data-entry-practice/invoices-orders/", "Invoices & Orders", "Train order details and identifiers."]
  ] },
  { heading: "Numeric", description: "Measure keypad fluency with metrics that suit number-heavy work.", links: [
    ["/10-key-typing-test/", "10-Key Test", "Practice number groups on a physical or on-screen keypad."],
    ["/numeric-keypad-test/", "Numeric Keypad Test", "Build speed and accuracy across numeric groups."],
    ["/kph-typing-test/", "KPH Test", "See keystrokes per hour and accuracy."],
    ["/typing-test-with-numbers/", "Numbers Typing Test", "Enter numbers inside realistic text."]
  ] }
] as const;

const careers = [
 ["Administrative assistant","Practice business correspondence, contact records and punctuation.",[["/typing-test-for-employment/","Baseline employment test"],["/data-entry-practice/names-addresses/","Contact records"],["/typing-test-with-punctuation/","Business punctuation"]]],
 ["Data entry specialist","Train exact identifiers, dates and full record entry.",[["/data-entry-practice/alphanumeric/","Alphanumeric drills"],["/data-entry-practice/currency-dates/","Currency and dates"],["/data-entry-typing-test/","Full record assessment"]]],
 ["Medical receptionist","Practice fictional contact records, dates and general audio transcription.",[["/data-entry-practice/names-addresses/","Contact records"],["/data-entry-practice/currency-dates/","Dates and amounts"],["/transcription-typing-practice/","Audio practice"]]],
 ["Legal assistant","Build accurate prose copying, punctuation and listening skills.",[["/typing-test-for-employment/","Prose assessment"],["/typing-test-with-punctuation/","Punctuation"],["/transcription-typing-practice/","Audio practice"]]],
 ["Customer service representative","Prepare for support messages and accurate customer records.",[["/customer-service-typing-test/","Support typing test"],["/data-entry-practice/names-addresses/","Customer records"],["/transcription-typing-practice/","Listening practice"]]],
 ["Accounting and bookkeeping","Focus on keypad speed, exact currency and invoice details.",[["/10-key-typing-test/","10-key test"],["/data-entry-practice/currency-dates/","Currency practice"],["/data-entry-practice/invoices-orders/","Invoices and orders"]]],
 ["Virtual assistant","Practice general office typing and mixed administrative records.",[["/typing-test-for-employment/","Employment test"],["/data-entry-practice/","Record practice"],["/customer-service-typing-test/","Business messages"]]],
 ["Transcriptionist","Build listening accuracy, punctuation and sustained typing.",[["/transcription-typing-practice/","Audio transcription"],["/typing-test-with-punctuation/","Punctuation"],["/5-minute-typing-test/","Sustained typing"]]]
] as const;

export default function ProfessionalsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Professional Typing Tests",
    description: "Employment typing tests, business typing practice, data entry, keypad, transcription and personalized weak-key exercises.",
    url: "https://wpmtest.app/professionals/",
    isAccessibleForFree: true,
    inLanguage: "en-US"
  };
  return <main id="main-content" tabIndex={-1} className="tw-standalone professional-center">
      <Breadcrumbs items={[{ name: "Professional Typing Tests", url: "/professionals/" }]} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <header className="professional-hero"><div><p className="pc-eyebrow">WPMTest Professional · Professional typing tests &amp; career skills</p><h1>Professional Typing Tests &amp; Workplace Skills</h1><p className="lead">Build workplace speed, accuracy and confidence with free professional typing tests, realistic data entry tasks and personalized practice. No account required.</p><div className="professional-hero-actions"><a className="button pathway-primary" href="#professional-tests">Explore assessments</a><a href="#career-pathways">Choose your profession</a><a href="#personalized-training">Train weak keys</a></div></div><img src="/images/journal/career-development.webp" width="600" height="338" alt="" decoding="async" /></header>
    <nav className="professional-jump" aria-label="Professional training options"><a href="#professional-tests">By test</a><a href="#career-pathways">By profession</a><a href="#personalized-training">By skill</a></nav>
    <section className="pc-discovery" aria-labelledby="pc-discovery-title"><p className="pc-eyebrow">Choose your next step</p><h2 id="pc-discovery-title">Train with purpose.</h2><div className="pc-feature-grid">{[
["#professional-tests","Professional assessments","Measure your workplace skills.","/images/journal/career-development.webp"],
["#workplace-simulations","Workplace simulations","Practice realistic tasks and exact field entry.","/images/guides/data-entry-accuracy.jpg"],
["#career-pathways","Career pathways","Prepare for the work you want to do.","/images/guides/data-entry-typing-test-for-employment.jpg"],
["#personalized-training","Personalized training","Turn your typing mistakes into targeted drills.","/images/journal/keyboard-technology-600.webp"]
].map(([href,title,description,image])=><a key={href} href={href}><img src={image} alt="" width="600" height="338" loading="lazy"/><div><h3>{title}</h3><p>{description}</p><span>Explore →</span></div></a>)}</div><a className="pc-progress-link" href="#my-performance">My performance · View workplace progress →</a></section>
    <section id="workplace-simulations" className="pc-lab"><p className="pc-eyebrow">Hands-on workplace practice</p><h2>Workplace simulation center</h2><p>Copy fictional source records into realistic fields. Measure exact field accuracy and completion speed, then retry missed fields.</p><WorkplaceLab /></section>
    <section id="professional-tests" aria-labelledby="professional-tests-heading"><p className="pc-eyebrow">Measure your skills</p><h2 id="professional-tests-heading">Professional typing tests &amp; assessments</h2>
    <div className="professional-categories">{categories.map((category) => <section className="professional-category" key={category.heading}>
      <div><h3>{category.heading}</h3><p>{category.description}</p></div>
      <div className="professional-links">{category.links.map(([href, title, description]) => <a href={href} key={href}><strong>{title}</strong><span>{description}</span><span aria-hidden="true">↗</span></a>)}</div>
    </section>)}</div>
    </section>
    <section id="career-pathways" className="professional-careers" aria-labelledby="career-heading"><p className="pc-eyebrow">Career development</p><h2 id="career-heading">Prepare for your profession</h2><p>Choose a training sequence that matches the work you want to do. Each pathway uses existing assessments and practice exercises to build transferable skills.</p><div className="professional-career-grid">{careers.map(([title, description, links]) => <article key={title}><h3>{title}</h3><p>{description}</p><a href={`/professionals/careers/${careerPaths.find((path) => path[1] === title)![0]}/`}>Start career training →</a><ol>{links.map(([href,label]) => <li key={href}><a href={href}>{label}</a></li>)}</ol></article>)}</div></section>
    <section id="personalized-training" className="professional-training" aria-labelledby="training-heading"><p className="pc-eyebrow">Your personal development</p><h2 id="training-heading">Stop practicing what you already know.</h2><h3>Personalized professional weak-key practice</h3><p>Turn recent typing mistakes into focused workplace exercises. Your practice history stays in your browser.</p><ProfessionalTrainer /></section>
    <ProfessionalDashboard />
    <nav className="professional-other" aria-label="More workplace typing skills"><span>More workplace skills</span><a href="/typing-test/code/">Coding symbols</a><a href="/typing-test-with-punctuation/">Punctuation</a><a href="/transcription-typing-practice/">Audio transcription practice</a></nav>
    <section className="professional-explainer" aria-labelledby="practice-sequence">
      <h2 id="practice-sequence">Practice one workplace task at a time</h2>
      <ol>
        <li><strong>Start with an exact copy.</strong> Try this fictional record: order <code>ORD-0184</code>, ZIP <code>02108</code>, date <code>12/04/2026</code>, amount <code>$48.90</code>.</li>
        <li><strong>Score each field.</strong> If you submit <code>2108</code> for the ZIP but match the other three fields, you score 3 out of 4 fields, or 75%. The missing zero changes the whole field.</li>
        <li><strong>Drill the error.</strong> Use <a href="/data-entry-practice/alphanumeric/">alphanumeric practice</a> for mixed IDs, <a href="/data-entry-practice/names-addresses/">names and addresses</a> for ZIP codes, or <a href="/data-entry-practice/currency-dates/">currency and dates</a> for misplaced decimals and separators.</li>
        <li><strong>Put the fields together.</strong> Retest with the <a href="/data-entry-typing-test/">full data entry test</a>. If the job focuses on a keypad or recorded speech, switch to <a href="/10-key-typing-test/">10-key practice</a> or <a href="/transcription-typing-practice/">audio transcription</a>.</li>
      </ol>
    </section>
    <section className="professional-explainer"><h2>Which score matters?</h2><p><strong>WPM</strong> measures prose typing in five-character words. <strong>KPM</strong> counts keystrokes per minute; <strong>KPH</strong> projects that rate across an hour. For data entry, field accuracy matters alongside speed because an incorrect date or amount can change a record.</p><a href="/data-entry-practice/">Explore all data entry practice →</a></section>
  </main>;
}
