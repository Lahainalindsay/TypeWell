import { advertisingReady, adsensePublisherId } from "../src/ads.config";
import PageExperience from "../src/components/PageExperience";
import type { Metadata } from "next";
import Script from "next/script";
import "../src/styles.css";
import "../src/refresh.css";
import "../src/certificate.css";
import "../src/site-upgrade.css";
import "../src/stable-typing.css";
import "../src/redesign.css";
import { SiteHeader, SiteFooter } from "../src/components/SiteShell";
import { SITE_NAME, SITE_ORIGIN } from "../src/lib/seo/site";

const adsenseClient = adsensePublisherId;
const socialImage = "/og-default.png";

// Apply the saved theme before first paint, including non-interactive pages.
const themeBootstrapScript = `
(function () {
  try {
    var raw = localStorage.getItem("wpmtest.progress.v1") || localStorage.getItem("typewell.progress.v1");
    var pref = raw ? (JSON.parse(raw).settings || {}).theme : null;
    if (pref !== "light" && pref !== "dark" && pref !== "system") pref = "system";
    document.documentElement.dataset.theme = pref === "system"
      ? (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark") : pref;
  } catch (e) { document.documentElement.dataset.theme = "dark"; }
})();
`;

export const metadata: Metadata = {
  title: "WPMTest — Typing Tests and Practice",
  metadataBase: new URL(SITE_ORIGIN),
  applicationName: SITE_NAME,
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 }
  },
  other: {
    "google-adsense-account": adsenseClient
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" }
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }]
  },
  openGraph: {
    siteName: SITE_NAME,
    type: "website",
    images: [{ url: socialImage, width: 1200, height: 630, alt: "WPMTest free typing test" }]
  },
  twitter: {
    card: "summary_large_image",
    images: [socialImage]
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrapScript }} />
        {advertisingReady && <link rel="preconnect" href="https://pagead2.googlesyndication.com" crossOrigin="anonymous" />}
        {advertisingReady && <link rel="dns-prefetch" href="https://googleads.g.doubleclick.net" />}
        <link rel="alternate" type="application/rss+xml" title="WPMTest Articles" href="/feed.xml" />
        <script defer src="/certificate-flow.js" />
      </head>
      <body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", "@id": `${SITE_ORIGIN}/#organization`, name: SITE_NAME, url: SITE_ORIGIN, logo: `${SITE_ORIGIN}/icon-512.png` }) }} /><a className="site-skip-link" href="#main-content" lang="en">Skip to main content</a><SiteHeader />{children}<SiteFooter /><PageExperience /></body>
      {advertisingReady && <Script
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
        strategy="afterInteractive"
        crossOrigin="anonymous"
      />}
    </html>
  );
}
