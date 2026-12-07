import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { GuidePage, guideMetadata } from "../src/features/editorial/GuidePage";
import { guides } from "../src/features/editorial/guides";
import sitemap from "../app/sitemap";
import { GET as getFeed } from "../app/feed.xml/route";
import { SITE_ORIGIN } from "../src/lib/seo/site";
import BlogPage from "../app/blog/page";

const slug = "audio-transcription-typing-test";
const path = `/blog/${slug}/`;

describe("audio transcription editorial guide", () => {
  it("renders the practical guide, source links and the matching practice CTA", () => {
    const guide = guides.find(item => item.slug === slug);
    expect(guide).toBeTruthy();
    expect(guide?.datePublished).toBe("2026-12-07");
    const html = renderToStaticMarkup(<GuidePage slug={slug} />);
    const page = document.createElement("div");
    page.innerHTML = html;
    expect(page.querySelectorAll("h1")).toHaveLength(1);
    expect(page.querySelector("h1")?.textContent).toContain("Audio Transcription Test");
    expect(page.querySelector('a[href="/transcription-typing-practice/"]')).not.toBeNull();
    expect(page.querySelector('a[href="https://www.nist.gov/system/files/documents/2021/08/03/OpenASR20_EvalPlan_v1_5.pdf"]')).not.toBeNull();
    expect(page.querySelector('a[href="https://www.w3.org/WAI/WCAG22/Understanding/audio-only-and-video-only-prerecorded"]')).not.toBeNull();
    expect(page.textContent).toContain("Word error rate");
    expect(page.textContent).toContain("does not report prose WPM");
    const structuredData = Array.from(page.querySelectorAll('script[type="application/ld+json"]')).map(node => JSON.parse(node.textContent || "{}"));
    expect(JSON.stringify(structuredData)).toContain('"@type":"Article"');
    expect(JSON.stringify(structuredData)).toContain('"datePublished":"2026-12-07"');
    const listing = renderToStaticMarkup(<BlogPage />);
    expect(listing).toContain(`/blog/${slug}/`);
    expect(listing).toContain("Audio Transcription Test: Practice and Scoring");
  });

  it("uses a canonical URL and appears once in the sitemap and RSS feed", async () => {
    const metadata = guideMetadata(slug);
    expect(metadata.alternates?.canonical).toBe(`${SITE_ORIGIN}${path}`);
    expect(metadata.description).toContain("transcript accuracy");
    const urls = sitemap().map(entry => entry.url);
    expect(urls.filter(url => url === `${SITE_ORIGIN}${path}`)).toHaveLength(1);
    const feed = await (await getFeed()).text();
    const matchingItems = feed.split("<item>").slice(1).filter(item => item.includes(path));
    expect(matchingItems).toHaveLength(1);
  });
});
