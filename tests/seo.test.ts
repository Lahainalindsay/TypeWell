import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import sitemap from "../app/sitemap";
import { seoPages } from "../src/seo/pages";
import { absoluteUrl, canonicalPath, SITE_ORIGIN } from "../src/lib/seo/site";

describe("SEO route registry", () => {
  it("generates unique canonical sitemap URLs from public routes", () => {
    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls).toContain(`${SITE_ORIGIN}/`);
    expect(urls).toContain(`${SITE_ORIGIN}/1-minute-typing-test/`);
    expect(urls).toContain(`${SITE_ORIGIN}/mobile-typing-test/`);
    expect(urls).toContain(`${SITE_ORIGIN}/1-page-typing-test/`);
    expect(urls).toContain(`${SITE_ORIGIN}/2-page-typing-test/`);
    expect(urls).toContain(`${SITE_ORIGIN}/3-page-typing-test/`);
    expect(urls).toContain(`${SITE_ORIGIN}/data-entry-typing-test/`);
    expect(urls).toContain(`${SITE_ORIGIN}/blog/data-entry-typing-test-for-employment/`);
    expect(urls).not.toContain(`${SITE_ORIGIN}/progress/`);
    expect(urls).not.toContain(`${SITE_ORIGIN}/settings/`);
    expect(entries.find((entry) => entry.url === SITE_ORIGIN + "/")?.lastModified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(entries.find((entry) => entry.url === SITE_ORIGIN + "/professionals/")?.lastModified).toBeUndefined();
  });

  it("uses canonical trailing-slash URLs for crawlable internal links", () => {
    const appSource = readFileSync(join(process.cwd(), "src/App.tsx"), "utf8");
    const pageRegistry = readFileSync(join(process.cwd(), "src/seo/pages.ts"), "utf8");
    const educators = readFileSync(join(process.cwd(), "app/educators/page.tsx"), "utf8");

    expect(appSource).not.toContain('href="/rhythm"');
    expect(pageRegistry).not.toContain('href: "/learn/home-row"');
    expect(pageRegistry).not.toContain('href: "/rhythm"');
    expect(educators).not.toContain('href="/learn"');
  });

  it("includes every indexable typing lesson in the sitemap", () => {
    const urls = sitemap().map((entry) => entry.url);
    for (const path of [
      "/learn/home-row/",
      "/learn/top-row/",
      "/learn/bottom-row/",
      "/learn/capital-letters/",
      "/learn/punctuation/",
      "/learn/numbers/"
    ]) {
      expect(urls).toContain(`${SITE_ORIGIN}${path}`);
    }
  });

  it("normalizes canonical paths with a leading and trailing slash", () => {
    expect(canonicalPath("data-entry-typing-test")).toBe("/data-entry-typing-test/");
    expect(canonicalPath("/data-entry-typing-test/")).toBe("/data-entry-typing-test/");
    expect(canonicalPath("/")).toBe("/");
    expect(absoluteUrl(canonicalPath("data-entry-typing-test"))).toBe(
      `${SITE_ORIGIN}/data-entry-typing-test/`
    );
  });

  it("keeps WPMTest branding and page H1s distinct", () => {
    const serialized = JSON.stringify(seoPages);
    expect(serialized.toLowerCase()).not.toContain("typewell");
    const h1s = seoPages.map((page) => page.h1);
    expect(new Set(h1s).size).toBe(h1s.length);
  });

  it("server-renders the application instead of hiding it behind a client-only boundary", () => {
    const routeSource = readFileSync(join(process.cwd(), "app/[[...slug]]/page.tsx"), "utf8");
    const clientSource = readFileSync(join(process.cwd(), "src/ClientApp.tsx"), "utf8");
    expect(routeSource).toContain("<WPMTestApp initialPath={path} withinMain />");
    expect(clientSource).not.toContain("ssr: false");
  });

  it("keeps every generated lesson route backed by page metadata instead of a 404 fallback", () => {
    const routeSource = readFileSync(join(process.cwd(), "app/[[...slug]]/page.tsx"), "utf8");
    for (const path of [
      "/learn/home-row",
      "/learn/top-row",
      "/learn/bottom-row",
      "/learn/capital-letters",
      "/learn/punctuation",
      "/learn/numbers"
    ]) {
      expect(routeSource, path).toContain(`["${path}", [`);
    }
  });

  it("uses secondary headings when an interactive tool is embedded below a page H1", () => {
    const appSource = readFileSync(join(process.cwd(), "src/App.tsx"), "utf8");
    expect(appSource).toContain('heading={embedded ? "h2" : undefined}');
    expect(readFileSync(join(process.cwd(), "src/features/typingGames/WordRush.tsx"), "utf8")).toContain('<h2 id="word-rush-title">Word Rush</h2>');

    for (const path of [
      "app/typing-test-for-kids/page.tsx",
      "app/typing-test-for-students/page.tsx",
      "app/typing-test-for-employment/page.tsx",
      "app/customer-service-typing-test/page.tsx",
      "app/typing-test-with-numbers/page.tsx",
      "app/typing-test-with-punctuation/page.tsx",
      "app/typing-test/code/page.tsx",
      "app/data-entry-practice/page.tsx",
      "app/data-entry-practice/alphanumeric/page.tsx",
      "app/data-entry-practice/currency-dates/page.tsx",
      "app/data-entry-practice/invoices-orders/page.tsx",
      "app/data-entry-practice/names-addresses/page.tsx"
    ]) {
      expect(readFileSync(join(process.cwd(), path), "utf8"), path).toContain(" embedded");
    }
  });

  it("does not publish crawlable links to client-only practice states", () => {
    const appSource = readFileSync(join(process.cwd(), "src/App.tsx"), "utf8");
    const professionalsSource = readFileSync(join(process.cwd(), "app/professionals/page.tsx"), "utf8");
    expect(appSource).not.toContain('["/practice/numbers",');
    expect(appSource).not.toContain('["/practice/punctuation",');
    expect(professionalsSource).not.toContain('["/practice/code",');
    expect(professionalsSource).toContain('href="/typing-test/code/"');
  });

  it("keeps priority SEO landing pages substantive and aligned with the current copy brief", () => {
    const priorityPaths = [
      "/1-minute-typing-test/",
      "/3-minute-typing-test/",
      "/5-minute-typing-test/",
      "/10-minute-typing-test/",
      "/mobile-typing-test/",
      "/typing-practice/",
      "/kph-typing-test/",
      "/wpm-calculator/",
      "/average-typing-speed/"
    ];
    for (const path of priorityPaths) {
      const page = seoPages.find((entry) => entry.path === path);
      expect(page, path).toBeTruthy();
      const text = [page!.intro, ...page!.content, ...(page!.faqs ?? []).flatMap((faq) => [faq.question, faq.answer])].join(" ");
      expect(text.trim().split(/\s+/).length, path).toBeGreaterThanOrEqual(150);
    }

    expect(seoPages.find((page) => page.path === "/")?.h1).toBe("Free Typing Test — Measure Your Speed and Accuracy Instantly");
    expect(seoPages.find((page) => page.path === "/wpm-calculator/")?.h1).toBe("WPM Calculator — Convert Characters and Time to Words Per Minute");
    expect(seoPages.find((page) => page.path === "/average-typing-speed/")?.h1).toBe("Average Typing Speed: What’s a Good WPM?");
    expect(seoPages.find((page) => page.path === "/kph-typing-test/")?.h1).toBe("KPH Typing Test — Measure Your 10-Key Numeric Entry Speed");
    expect(seoPages.find((page) => page.path === "/mobile-typing-test/")?.h1).toBe("Mobile Typing Test — Test Your Speed on a Phone or Tablet");
    expect(JSON.stringify(seoPages)).not.toContain("claude.ai");
  });

  it("keeps primary SEO registry paths unique", () => {
    const paths = seoPages.map((page) => page.path.replace(/\/$/, "") || "/");
    expect(new Set(paths).size).toBe(paths.length);
    for (const page of seoPages) {
      expect(page.title.length).toBeGreaterThan(10);
      expect(page.description.length).toBeGreaterThan(40);
      expect(page.h1.length).toBeGreaterThan(3);
      expect(page.related.length).toBeGreaterThan(0);
    }
  });
});
