import { Breadcrumbs } from "../../src/components/Breadcrumbs";
import type { Metadata } from "next";
import { absoluteUrl } from "../../src/lib/seo/site";

export const metadata: Metadata = {
  title: "Professional Typing Tests & Job Skills | WPMTest",
  description: "Practice job-specific typing skills with free professional typing tests for data entry, 10-key, numeric keypad, numbers, punctuation, office work and more.",
  alternates: { canonical: "/professionals/" },
  openGraph: {
    title: "Professional Typing Tests | WPMTest",
    description: "Free job-specific typing tests and practice for data entry, 10-key, numeric work and professional keyboard skills.",
    url: "/professionals/",
    images: [{ url: absoluteUrl("/og-default.png"), width: 1200, height: 630, alt: "WPMTest professional typing tests" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Professional Typing Tests & Job Skills | WPMTest",
    description: "Free job-specific typing tests and practice for data entry, 10-key, numeric work and professional keyboard skills.",
    images: [absoluteUrl("/og-default.png")]
  }
};

const categories = [
  { heading: "General employment", description: "Build and document reliable speed for common workplace assessments.", links: [
    ["/typing-test-for-employment/", "Employment Typing Test", "A longer prose assessment for job preparation."],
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

export default function ProfessionalsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Professional Typing Tests",
    description: "Job-specific typing tests and practice for professional keyboard skills.",
    url: "https://wpmtest.app/professionals/",
    isAccessibleForFree: true,
    inLanguage: "en-US"
  };
  return <main id="main-content" tabIndex={-1} className="tw-standalone">
      <Breadcrumbs items={[{ name: "Professional Typing Tests", url: "/professionals/" }]} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <span className="tw-kicker">Professional keyboard skills</span>
    <h1>Professional Typing Tests</h1>
    <p className="lead">Prepare for workplace typing and data-entry assessments. Choose prose typing, structured records, or numeric keypad work based on the job you want.</p>
    <section className="professional-explainer" aria-labelledby="practice-sequence">
      <h2 id="practice-sequence">Practice one workplace task at a time</h2>
      <ol>
        <li><strong>Start with an exact copy.</strong> Try this fictional record: order <code>ORD-0184</code>, ZIP <code>02108</code>, date <code>12/04/2026</code>, amount <code>$48.90</code>.</li>
        <li><strong>Score each field.</strong> If you submit <code>2108</code> for the ZIP but match the other three fields, you score 3 out of 4 fields, or 75%. The missing zero changes the whole field.</li>
        <li><strong>Drill the error.</strong> Use <a href="/data-entry-practice/alphanumeric/">alphanumeric practice</a> for mixed IDs, <a href="/data-entry-practice/names-addresses/">names and addresses</a> for ZIP codes, or <a href="/data-entry-practice/currency-dates/">currency and dates</a> for misplaced decimals and separators.</li>
        <li><strong>Put the fields together.</strong> Retest with the <a href="/data-entry-typing-test/">full data entry test</a>. If the job focuses on a keypad or recorded speech, switch to <a href="/10-key-typing-test/">10-key practice</a> or <a href="/transcription-typing-practice/">audio transcription</a>.</li>
      </ol>
    </section>
    <div className="professional-categories">{categories.map((category) => <section className="professional-category" key={category.heading}>
      <div><h2>{category.heading}</h2><p>{category.description}</p></div>
      <div className="professional-links">{category.links.map(([href, title, description]) => <a href={href} key={href}><strong>{title}</strong><span>{description}</span><span aria-hidden="true">↗</span></a>)}</div>
    </section>)}</div>
    <nav className="professional-other" aria-label="More workplace typing skills"><span>More workplace skills</span><a href="/typing-test/code/">Coding symbols</a><a href="/typing-test-with-punctuation/">Punctuation</a><a href="/transcription-typing-practice/">Audio transcription practice</a></nav>
    <section className="professional-explainer"><h2>Which score matters?</h2><p><strong>WPM</strong> measures prose typing in five-character words. <strong>KPM</strong> counts keystrokes per minute; <strong>KPH</strong> projects that rate across an hour. For data entry, field accuracy matters alongside speed because an incorrect date or amount can change a record.</p><a href="/data-entry-practice/">Explore all data entry practice →</a></section>
  </main>;
}
