import CareerPhoto from "../../src/features/careers/CareerPhoto";
import ProfessionalDashboard from "../../src/features/careers/ProfessionalDashboard";
import { careerPresentation } from "../../src/features/careers/careerPresentation";
import {careerPaths} from "../../src/features/careers/careerPaths";
import { Breadcrumbs } from "../../src/components/Breadcrumbs";
import WorkplaceLab from "../../src/features/careers/WorkplaceLab";
import "./professional-center.css";
import ProfessionalTrainer from "../../src/features/careers/ProfessionalTrainer";
import type { Metadata } from "next";
import { absoluteUrl } from "../../src/lib/seo/site";

export const metadata: Metadata = {
  title: "Professional Typing Tests & Business Practice | WPMTest",
  description: "Free workplace typing tests, data entry, 10-key and audio transcription practice. Build accuracy with personalized weak-key drills.",
  alternates: { canonical: "/professionals/" },
  openGraph: {
    title: "Professional Typing Tests | WPMTest",
    description: "Free job-specific typing tests and practice for data entry, 10-key, numeric work and professional keyboard skills.",
    url: "/professionals/",
    type: "website",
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
  { heading: "Employment and business typing", description: "Build and document reliable speed for common workplace assessments.", links: [
    ["/typing-test-for-employment/", "Employment Typing Test", "Business typing practice and a longer prose assessment for job preparation."],
    ["/5-minute-typing-test/?assessment=business", "5 Minute Typing Test", "Check sustained WPM, accuracy and consistency in a business typing assessment."],
    ["/typing-certificate/", "Typing Certificate", "Create a certificate after finishing a test."]
  ] },
  { heading: "Structured data entry and alphanumeric", description: "Train exact field entry across realistic fictional records.", links: [
    ["/data-entry-typing-test/", "Data Entry Typing Test", "Combine names, IDs, dates, amounts and ZIP codes."],
    ["/data-entry-practice/", "Data Entry Practice", "Practice individual record types before taking a scored assessment."],
    ["/data-entry-practice/alphanumeric/", "Alphanumeric", "Work across letters, digits and codes."],
    ["/data-entry-practice/names-addresses/", "Names & Addresses", "Focus on exact contact records."],
    ["/data-entry-practice/currency-dates/", "Currency & Dates", "Practice amounts, decimals and dates."],
    ["/data-entry-practice/invoices-orders/", "Invoices & Orders", "Train order details and identifiers."]
  ] },
  { heading: "Numeric keypad and KPH", description: "Measure keypad fluency with metrics that suit number-heavy work.", links: [
    ["/10-key-typing-test/", "10-Key Test", "Measure speed and accuracy on longer identifiers and decimals."],
    ["/numeric-keypad-test/", "Numeric Keypad Test", "Start with short whole-number groups in a one-minute keypad exercise."],
    ["/kph-typing-test/", "KPH Test", "See keystrokes per hour and accuracy."],
    ["/typing-test-with-numbers/", "Numbers Typing Test", "Enter numbers inside realistic text."]
  ] },
  { heading: "Customer service", description: "Build the sustained speed and accuracy live-chat and support roles depend on.", links: [
    ["/customer-service-typing-test/", "Customer Service Typing Test", "A 5-minute sustained prose practice test for support and live-chat roles."],
    ["/typing-test-with-punctuation/", "Punctuation Typing Test", "Practice the capitalization and punctuation of professional replies."]
  ] },
  { heading: "Audio transcription", description: "Practice listening, text accuracy and transcription speed.", links: [
    ["/transcription-typing-practice/", "Audio Transcription Practice", "Listen to short clips, type a transcript and review word accuracy."],
  ] }
] as const;

const destinations = [
  ["#professional-tests", "Assessments"],
  ["#career-pathways", "Career Pathways"],
  ["#workplace-simulations", "Workplace Simulations"],
  ["#personalized-training", "Personalized Training"],
  ["#my-performance", "My Performance"],
] as const;

const discovery = [
  ["#professional-tests", "Professional Assessments", "Measure the speed and accuracy your work calls for.", "Browse assessments", "/images/home-practice.webp"],
  ["#workplace-simulations", "Workplace Simulations", "Enter fictional invoices, appointments and other workplace records.", "Try a simulation", null],
  ["#career-pathways", "Career Pathways", "Practice the typing tasks that fit your next role.", "Find your role", "/images/typing-editorial-desk-600.webp"],
  ["#personalized-training", "Personalized Training", "Turn missed characters into focused typing drills.", "Train weak keys", "/images/typing-in-the-age-of-ai-600.webp"],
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
    <header className="professional-hero pc-hub-hero">
      <p className="pc-eyebrow">WPMTest Professional · Career Skills Center</p>
      <img src="/images/journal/career-development.webp" width="600" height="338" alt="" decoding="async" fetchPriority="high" />
      <div className="pc-hero-copy">
        <h1 className="pc-search-heading">Professional Typing Tests &amp; Workplace Skills</h1>
        <p className="pc-marketing-headline"><span>Your skills. Your career.</span>{" "}<span>Your next opportunity.</span></p>
        <p className="lead">Build the speed, accuracy and confidence today’s workplace demands with realistic assessments, career-specific practice and training that adapts to you.</p>
        <div className="professional-hero-actions">
          <a className="pc-button pc-primary" href="#professional-tests">Assess my professional skills <span aria-hidden="true">→</span></a>
          <a className="pc-button pc-secondary" href="#career-pathways">Explore career pathways</a>
        </div>
        <p className="pc-benefits">Free assessments · Personalized training · No account required</p>
      </div>
    </header>
    <section className="professional-explainer pc-intro" aria-labelledby="pc-intro-heading"><h2 id="pc-intro-heading">What is WPMTest Professional?</h2><p>WPMTest Professional offers free professional typing tests and workplace skills training, including employment assessments, business typing, alphanumeric data entry, 10-key practice and audio transcription. Prepare for eight career pathways, complete realistic workplace simulations and improve your accuracy with personalized exercises based on your typing performance. No account is required.</p></section>
    <nav className="professional-jump" aria-label="Professional training options">
      {destinations.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
    </nav>
    <section className="pc-discovery" aria-labelledby="pc-discovery-title">
      <h2 id="pc-discovery-title">Choose your next step</h2>
      <div className="pc-discovery-grid">
        {discovery.map(([href, title, description, action, image]) => (
          <a key={href} href={href}>
            {image
              ? <img src={image} alt="" width="600" height="338" loading="lazy" />
              : <div className="pc-record-art" aria-hidden="true">
                  <div><strong>Invoice</strong><span>INV-0072</span><span>Amount</span><b>$48.90</b></div>
                </div>}
            <div><h3>{title}</h3><p>{description}</p><span>{action} <span aria-hidden="true">→</span></span></div>
          </a>
        ))}
      </div>
    </section>
    <section id="professional-tests" aria-labelledby="professional-tests-heading"><p className="pc-eyebrow">Measure your skills</p><h2 id="professional-tests-heading">Professional Typing Tests &amp; Workplace Skills</h2>
    <div className="professional-categories">{categories.map((category) => <section className="professional-category" key={category.heading}>
      <div><h3>{category.heading}</h3><p>{category.description}</p></div>
      <div className="professional-links">{category.links.map(([href, title, description]) => <a href={href} key={href}><strong>{title}</strong><span>{description}</span><span aria-hidden="true">↗</span></a>)}</div>
    </section>)}</div>
    </section>
    <section id="career-pathways" className="professional-careers" aria-labelledby="career-heading">
      <h2 id="career-heading">Career pathways</h2>
      <p>Pick a role to find relevant assessments, practice passages and workplace simulations.</p>
      <div className="professional-career-grid">
        {careerPaths.map(([slug, title]) => {
          const details = careerPresentation.find(([id]) => id === slug);
          if (!details) return null;
          const [, description, skills] = details;
          return <article key={slug}>
            <CareerPhoto career={slug} />
            <h3>{title}</h3>
            <p>{description}</p>
            <ul className="pc-skills" aria-label="Skills">{skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
            <a className="pc-button pc-secondary" href={`/professionals/careers/${slug}/`}>Start career training <span aria-hidden="true">→</span></a>
          </article>;
        })}
      </div>
    </section>
    <section id="workplace-simulations" className="pc-lab"><p className="pc-eyebrow">Hands-on workplace practice</p><h2>Workplace simulation center</h2><p>Copy fictional source records into realistic fields. Measure exact field accuracy and completion speed, then retry missed fields.</p><WorkplaceLab /></section>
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
