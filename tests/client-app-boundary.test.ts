import { articlesLink, footerColumns, navigationGroups } from "../src/components/siteNavigation";
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

describe("client app hydration boundary", () => {
  it("keeps the interactive app server-renderable on catch-all routes", () => {
    const wrapper = readFileSync(resolve("src/ClientApp.tsx"), "utf8");
    const route = readFileSync(resolve("app/[[...slug]]/page.tsx"), "utf8");

    expect(wrapper).not.toContain('ssr: false');
    expect(wrapper).toContain('import WPMTestApp from "./App"');
    expect(route).toContain('from "../../src/ClientApp"');
  });

  it("does not nest main landmarks when the app is embedded", () => {
    const app = readFileSync(resolve("src/App.tsx"), "utf8");

    expect(app).toContain('const ContentLandmark = embedded || withinMain ? "div" : "main"');
    expect(app).toContain('id={embedded || withinMain ? undefined : "main-content"} tabIndex={embedded || withinMain ? undefined : -1}');
    expect(app).not.toContain("<main>");
  });

  it("gives interactive selects and custom text an accessible name", () => {
    const app = readFileSync(resolve("src/App.tsx"), "utf8");

    expect(app).toContain('aria-label="Rhythm practice mode"');
    const preferences = readFileSync(resolve("src/features/localPreferences/ProgressAndSettings.tsx"), "utf8");
    expect(preferences).toContain('aria-label="Color theme"');
    expect(app).toContain('aria-label="Practice text type"');
    expect(app).toContain('aria-label="Custom practice text"');
  });

  it("keeps mobile input editable while focusing it through the typing prompt", () => {
    const app = readFileSync(resolve("src/App.tsx"), "utf8");
    const styles = readFileSync(resolve("src/stable-typing.css"), "utf8");

    expect(app).toContain('className="typing-capture-input"');
    expect(app).toContain("useTypingBeforeInput(inputRef");
    expect(app).toContain("onFocusInput={focusInput}");
    expect(app).not.toContain("Touchscreen mode measures speed");
    expect(app).not.toContain('className="typing-capture-input" value="" readOnly');
    expect(styles).toContain(".typing-capture-input");
    expect(styles).toContain(".typing-surface > .typing-capture-input");
  });

  it("keeps mobile navigation and completed-test actions reachable", () => {
    const app = readFileSync(resolve("src/App.tsx"), "utf8");
    const shell = readFileSync(resolve("src/components/SiteShell.tsx"), "utf8");
    const layout = readFileSync(resolve("app/layout.tsx"), "utf8");
    const styles = readFileSync(resolve("src/redesign.css"), "utf8");

    expect(readFileSync(resolve("src/features/results/PerformanceReport.tsx"), "utf8")).toContain('aria-label="Exit results and return to the typing test"');
    expect(shell).toContain('className="site-mobile-toggle"');
    expect(navigationGroups.map(group => group.label)).toContain("For Work");
    expect(footerColumns.some(([, ...links]) => links.some(link => link === articlesLink))).toBe(true);
    expect(shell).toContain('[languageRevivalLink, articlesLink, resourcesLink]');
    expect(shell).toContain('className="site-start-test site-start-test-mobile"');
    expect(app).toContain('id="start-typing-test"');
    expect(layout).toContain('<SiteHeader />{children}<SiteFooter /><PageExperience />');
    expect(styles).toContain('max-height: calc(100dvh - 58px)');
  });

  it("loads AdSense only when advertising is enabled and consent setup is confirmed", () => {
    const layout = readFileSync(resolve("app/layout.tsx"), "utf8");

    expect(layout).toContain("pagead2.googlesyndication.com/pagead/js/adsbygoogle.js");
    expect(layout).toContain("{advertisingReady && <Script");
    expect(layout).toContain('strategy="afterInteractive"');
    expect(layout).toContain('rel="preconnect" href="https://pagead2.googlesyndication.com"');
    expect(layout).toContain('crossOrigin="anonymous"');
  });
});
