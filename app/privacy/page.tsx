import AnalyticsPreferences from "../../src/components/AnalyticsPreferences";
import { privacyUpdated } from "../../src/lib/seo/pageDates";
import { Breadcrumbs, JsonLd } from "../../src/components/Breadcrumbs";
import type { Metadata } from "next";
import { absoluteUrl } from "../../src/lib/seo/site";

const title = "Privacy Policy | WPMTest";
const description = "Read how WPMTest handles locally stored typing progress, advertising, cookies, and information entered into typing exercises.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/privacy/") },
  openGraph: { title, description, url: absoluteUrl("/privacy/"), type: "website", images: [{ url: absoluteUrl("/og-default.png"), width: 1200, height: 630, alt: "WPMTest typing tools" }] },
  twitter: { card: "summary_large_image", title, description, images: [absoluteUrl("/og-default.png")] }
};

export default function PrivacyPage() {
  return (
    <main id="main-content" tabIndex={-1} className="legal-page">
      <Breadcrumbs items={[{ name: "Privacy Policy", url: "/privacy/" }]} />
      <JsonLd data={{ "@type": "WebPage", name: "Privacy Policy", url: "https://wpmtest.app/privacy/" }} />
      <h1>Privacy Policy</h1><p>Updated <time dateTime={privacyUpdated}>December 14, 2026</time></p>
      <p>WPMTest is designed so core typing tests and practice can be used without creating an account. Typing progress, settings, and practice history used by the core trainer are stored locally in your browser on this device.</p>

      <h2>Local browser storage</h2>
      <p>Your browser stores progress and preferences so they remain available when you return. You can export a JSON backup, import a previously exported backup, or reset local progress from the Progress page.</p>

      <AnalyticsPreferences />
      <p>When optional usage measurement is configured and you opt in, Google Analytics receives tool event categories, coarse score ranges and page-performance measurements. We omit custom typing text, names, email addresses, support reports and URL query parameters. Google may use analytics cookies after opt-in. Disable it in Settings or here; browser privacy signals take priority.</p>
      <h2>Typing content</h2>
      <p>Core typing practice does not require sending individual keystrokes or custom typing text to a WPMTest account. Avoid entering passwords, financial information, health information, or other sensitive material into custom exercises.</p>

      <h2>Advertising and cookies</h2>
      <p>WPMTest integrates Google AdSense for advertising. When ads are served, third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites. Google’s advertising cookies enable Google and its partners to serve ads based on those visits. Advertising storage is separate from local typing-progress storage.</p>

      <p>Manage or opt out of personalized Google advertising in <a href="https://myadcenter.google.com/">My Ad Center</a>. You can also manage participating vendors through <a href="https://optout.aboutads.info/">the Digital Advertising Alliance opt-out tool</a>. Opting out of personalization does not remove all ads. Browser cookie controls can restrict storage and may affect saved preferences.</p><p>Read <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from partner sites</a> and <a href="https://support.google.com/adsense/answer/1348695">Google’s advertising-cookie disclosure guidance</a>.</p><h2>Affiliate links and external services</h2><p>As an Amazon Associate I earn from qualifying purchases. Amazon links include an affiliate identifier. When you follow these links, Amazon may use cookies or similar technologies to attribute purchases under its own <a href="https://www.amazon.com/gp/help/customer/display.html?nodeId=GX7NJQ4ZB8MHFRNJ">privacy notice</a>. Product purchases and account details are handled by Amazon.</p><p>WPMTest participates in Glossika’s affiliate program. Clearly marked affiliate links send you to Glossika, which may use referral identifiers, cookies, or other tracking under its own privacy policy to attribute qualifying purchases. WPMTest may receive a commission. These links do not send your typing text or local practice history to Glossika. Glossika accounts, purchases, and subscriptions are managed by Glossika or the relevant app store. Read <a href="https://ai.glossika.com/privacy">Glossika’s privacy policy</a> and <a href="/blog/glossika-language-revival/">our partnership guide</a>.</p><h2>Questions and reports</h2><p>Use the <a href="/contact/">contact page</a> for private email support and privacy feedback. Public GitHub reports remain optional; do not post personal information there. Remove local progress through the Progress page or browser site-data controls.</p><h2>Changes to this policy</h2>
      <p>This policy may be updated as WPMTest adds or changes features, analytics, advertising, or other services. Material changes should be reflected on this page.</p>
    </main>
  );
}
