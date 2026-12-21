import { TypingPreviews } from "../../src/components/TypingPreviews";
import type { Metadata } from "next";
import WPMTestApp from "../../src/App";

const SITE_URL = "https://wpmtest.app";
const canonical = `${SITE_URL}/typing-test-for-employment/`;

export const metadata: Metadata = {
  title: "Typing Test for Employment - Free WPM Practice | WPMTest",
  description: "Practice for an employment typing test. Check WPM, accuracy and consistency for office, administrative and data-entry jobs. Free, no signup.",
  alternates: { canonical },
  openGraph: { title:"Typing Test for Employment | WPMTest", description:"Practice typing speed and accuracy for office, administrative and data-entry work.", url:canonical, type:"website", images: [{ url: `${SITE_URL}/og-default.png`, width: 1200, height: 630, alt: "WPMTest typing tools" }] },
  twitter: { card: "summary_large_image", title:"Typing Test for Employment | WPMTest", description:"Practice typing speed and accuracy for office, administrative and data-entry work.", images: [`${SITE_URL}/og-default.png`] },
  robots: { index:true, follow:true }
};

export default function EmploymentTypingTestPage(){
 const schemas=[
  {"@context":"https://schema.org","@type":"WebApplication",name:"WPMTest Employment Typing Test",url:canonical,applicationCategory:"UtilitiesApplication",operatingSystem:"Any",offers:{"@type":"Offer",price:"0",priceCurrency:"USD"}},
  {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:`${SITE_URL}/`},{"@type":"ListItem",position:2,name:"Typing Tests",item:`${SITE_URL}/typing-test/`},{"@type":"ListItem",position:3,name:"Typing Test for Employment",item:canonical}]}
 ];
 return <><main id="main-content" tabIndex={-1}>
  <nav className="seo-breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true">›</span> <a href="/typing-test/">Typing Tests</a> <span aria-hidden="true">›</span> <span>Employment Test</span></nav>
  <section className="seo-mode-intro"><p className="eyebrow">Free employment typing practice</p><h1>Typing Test for Employment</h1><p>Practice the speed and accuracy skills commonly used in office, administrative and data-entry work. Use the five-minute default to record a practice score and compare it with the instructions in a job posting.</p></section>
  <WPMTestApp initialPath="/5-minute-typing-test/" embedded />
  <section className="seo-prerender" aria-label="Employment typing test guide">
   <h2>Match your practice to the job posting</h2>
   <p>Write down the requested provider, duration, minimum speed, accuracy rules and accepted proof. Check whether the test uses copied prose, numbers or separate data fields. A five-minute office typing score and a numeric keypad score measure different tasks and use different units.</p>
   <p>For example, a posting may ask for a five-minute prose result and a separate numeric entry score. Complete the prose test above in one sitting, then use the <a href="/10-key-typing-test/">10-key typing test</a> for a keypad practice result. Keep the duration and units with each score so you can compare like with like.</p>
   <h2>Record a result you can compare later</h2>
   <p>Save the test format, duration, WPM and keystroke accuracy together. If you repeat the practice, keep the passage category and device comparable. If the recipient accepts a self-administered practice record, you can print one using the <a href="/typing-certificate/">typing certificate tool</a>.</p>
   <p><a href="/blog/prepare-employment-typing-test/">Use the employment-test preparation checklist</a> and <a href="/blog/wpm-vs-kph/">review worked scoring examples</a> before comparing results.</p><h2>Practice by job task</h2><nav aria-label="Employment typing practice"><a href="/data-entry-typing-test/">Data Entry Typing Test</a><a href="/10-key-typing-test/">10-Key Typing Test</a><a href="/transcription-typing-practice/">Audio Transcription Practice</a><a href="/typing-test-with-numbers/">Typing Test With Numbers</a><a href="/typing-test-with-punctuation/">Punctuation Typing Test</a></nav>
   <h2>About WPMTest results and certificates</h2><p>WPMTest results and site-generated certificates are practice records, not accredited professional certifications and not proof that a particular employer has administered or accepted a test. If an employer specifies a required test provider, duration or scoring method, follow that employer's instructions.</p>
  </section>
 <TypingPreviews /></main>{schemas.map((schema,index)=><script key={index} type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}} />)}</>;
}
