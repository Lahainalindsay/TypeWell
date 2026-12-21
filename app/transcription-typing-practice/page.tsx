import { defaultWebsiteOpenGraph } from "../../src/lib/seo/site";
import type { Metadata } from "next";
import { Breadcrumbs } from "../../src/components/Breadcrumbs";
import TranscriptionPractice from "../../src/features/transcription/TranscriptionPractice";
const description = "Transcribe short audio clips and review accuracy and completion time. Replay clips as needed and keep results in your browser.";
export const metadata: Metadata = {
  title: "Audio Transcription Typing Practice | WPMTest", description,
  alternates: { canonical: "/transcription-typing-practice/" },
  openGraph: { ...defaultWebsiteOpenGraph, title: "Audio Transcription Typing Practice | WPMTest", description, url: "/transcription-typing-practice/" },
  twitter: { card: "summary_large_image", title: "Audio Transcription Typing Practice | WPMTest", description, images: ["/og-default.png"] }
};
export default function Page() {
  return <main id="main-content" tabIndex={-1} className="tw-standalone">
    <Breadcrumbs items={[{ name: "Professional Typing Tests", url: "/professionals/" }, { name: "Audio Transcription Practice", url: "/transcription-typing-practice/" }]} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebApplication", name: "Audio Transcription Typing Practice", url: "https://wpmtest.app/transcription-typing-practice/", applicationCategory: "EducationalApplication", operatingSystem: "Web browser", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, inLanguage: "en" }) }} />
    <span className="tw-kicker">Listen · type · review</span><h1>Audio Transcription Typing Practice</h1>
    <p className="lead">Listen to a short clip, type what you hear, and discover whether the speaker said “fifteen” or your keyboard simply chose chaos. Replay as needed, then review your transcript accuracy.</p>
    <p>Practice with three original fictional workplace scripts and a synthetic voice. Results describe this self-directed exercise; no professional credential or certificate is issued.</p>
    <TranscriptionPractice />
    <section className="panel"><h2>How transcript scoring works</h2>
      <p>Word accuracy subtracts the number of inserted, missing and substituted words divided by the reference word count from 100%, with a minimum of zero. Word error rate uses the same errors and may exceed 100%. Case and punctuation do not affect word matching; contractions and number spelling do. “Fifteen” and “15” differ.</p>
      <p>Exact-text accuracy applies the same edit-distance approach to characters, including case and punctuation. Both scores normalize Unicode, curly apostrophes and repeated whitespace. This is final-text scoring: corrected mistakes are removed. Compare the same clip version and playback settings.</p>
      <p>Total attempt time includes listening, pauses and editing. No WPM is calculated from this combined task. Opening the reference or pasting text is disclosed without a hidden score penalty.</p>
      <p>Scoring reference: <a href="https://www.nist.gov/system/files/documents/2021/08/03/OpenASR20_EvalPlan_v1_5.pdf">NIST word error rate definition</a>. Accessibility reference: <a href="https://www.w3.org/WAI/WCAG22/Understanding/audio-only-and-video-only-prerecorded">W3C prerecorded audio alternatives</a>.</p>
    </section>
    <nav className="actions" aria-label="Related typing practice"><a href="/customer-service-typing-test/">Customer service typing</a><a href="/typing-test-for-employment/">Employment typing</a><a href="/typing-test-with-punctuation/">Punctuation practice</a><a href="/progress/">Prose and numeric progress</a><a href="/blog/audio-transcription-typing-test/">Read the transcription practice guide</a></nav>
  </main>;
}
