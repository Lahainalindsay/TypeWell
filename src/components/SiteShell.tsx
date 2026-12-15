"use client";

import { advertisingReady } from "../ads.config";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Moon, Sun, Monitor } from "lucide-react";
import { loadProgress, saveProgress } from "../storage/progress";
import { resolveTheme, THEME_EVENT, type ThemePreference } from "../lib/theme";
import { articlesLink, footerColumns, languageRevivalLink, navigationGroups, resourcesLink, startTestLink } from "./siteNavigation";

const themeOrder: ThemePreference[] = ["system", "light", "dark"];
const themeIcon = { system: Monitor, light: Sun, dark: Moon } as const;
const themeLabel = { system: "System theme", light: "Light theme", dark: "Dark theme" } as const;

function ThemeToggle() {
  const [pref, setPref] = useState<ThemePreference>("system");
  useEffect(() => {
    const sync = () => {
      const value = loadProgress().settings.theme;
      const next = themeOrder.includes(value) ? value : "system";
      setPref(next);
      document.documentElement.dataset.theme = resolveTheme(next);
    };
    sync();
    window.addEventListener(THEME_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => { window.removeEventListener(THEME_EVENT, sync); window.removeEventListener("storage", sync); };
  }, []);
  useEffect(() => {
    if (pref !== "system") return;
    const media = window.matchMedia("(prefers-color-scheme: light)");
    const apply = () => { document.documentElement.dataset.theme = resolveTheme("system"); };
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [pref]);
  const Icon = themeIcon[pref];
  return <button type="button" className="site-theme-toggle"
    aria-label={`Theme: ${themeLabel[pref]}. Click to change.`} title={themeLabel[pref]}
    onClick={() => {
      const next = themeOrder[(themeOrder.indexOf(pref) + 1) % themeOrder.length];
      document.documentElement.dataset.theme = resolveTheme(next);
      const progress = loadProgress();
      saveProgress({ ...progress, settings: { ...progress.settings, theme: next } });
      setPref(next);
      window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: next }));
    }}><Icon size={18} aria-hidden="true" /></button>;
}

export function SiteHeader() {
  const path = usePathname();
  const isHome = path === "/";
  const isCurrent = (href: string) => path === href || path === href.slice(0, -1);
  const header = useRef<HTMLElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => {
    const close = (event: Event) => {
      if (event instanceof KeyboardEvent && event.key !== "Escape") return;
      if (event.type === "pointerdown" && header.current?.contains(event.target as Node)) return;
      const active = document.activeElement;
      if (event instanceof KeyboardEvent && active instanceof HTMLElement) {
        const menu = active.closest<HTMLDetailsElement>(".site-menu[open]");
        if (mobileToggle.current?.getAttribute("aria-expanded") === "true" && header.current?.contains(active)) {
          mobileToggle.current.focus();
        } else {
          menu?.querySelector("summary")?.focus();
        }
      }
      header.current?.querySelectorAll("details[open]").forEach((item) => item.removeAttribute("open"));
      setMobileOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => { document.removeEventListener("pointerdown", close); document.removeEventListener("keydown", close); };
  }, []);
  return <header lang="en" className="site-header" ref={header}>
    <div className="site-header-inner">
      <a className="site-brand" href="/" aria-label="WPMTest home">WPMTEST<span>.</span></a>
      <button type="button" className="site-mobile-toggle" ref={mobileToggle} aria-controls="site-navigation" aria-expanded={mobileOpen} onClick={() => setMobileOpen((open) => !open)}>Menu <span aria-hidden="true">☰</span></button>
        <nav id="site-navigation" className="site-navigation" data-open={mobileOpen} aria-label="Primary navigation">
          {!isHome && <a className="site-start-test site-start-test-mobile" href={startTestLink}>Start Test</a>}
          {navigationGroups.map((group) => <details className="site-menu" key={group.label} onToggle={(event) => {
            if (!event.currentTarget.open) return;
            header.current?.querySelectorAll(".site-menu[open]").forEach((item) => { if (item !== event.currentTarget) item.removeAttribute("open"); });
          }}>
            <summary data-active={group.sections.some(section => section.links.some(([href]) => isCurrent(href))) || ("hub" in group && isCurrent(group.hub[0]))}>{group.label}</summary>
            <div className="site-menu-panel">
              {"hub" in group && <a className="site-menu-hub" href={group.hub[0]} aria-current={isCurrent(group.hub[0]) ? "page" : undefined}>{group.hub[1]}</a>}
              {group.sections.map((section) => <div className="site-menu-section" key={section.title}>
                <strong>{section.title}</strong>
                {section.links.map(([href, label]) => <a href={href} key={href} aria-current={isCurrent(href) ? "page" : undefined}>{label}</a>)}
              </div>)}
            </div>
          </details>)}
          {[languageRevivalLink, articlesLink, resourcesLink].map(([href, label]) =>
            <a key={href} href={href} aria-current={isCurrent(href) ? "page" : href === languageRevivalLink[0] && path?.startsWith(href) ? "location" : undefined}>{label}</a>
          )}
        </nav>
        <div className="site-header-actions">
          {!isHome && <a className="site-start-test site-start-test-desktop" href={startTestLink}>Start Test</a>}
          <ThemeToggle />
        </div>
    </div>
  </header>;
}

function CookieSettings() {
  const [notice, setNotice] = useState(false);
  return <> <button type="button" className="site-cookie-button" onClick={() => {
    const consent = window as Window & { googlefc?: { showRevocationMessage?: () => void }; __tcfapi?: (command: string, version: number, callback: () => void) => void };
    if (consent.googlefc?.showRevocationMessage) consent.googlefc.showRevocationMessage();
    else if (consent.__tcfapi) consent.__tcfapi("displayConsentUi", 2, () => {});
    else setNotice(true);
  }}>Cookie Settings</button>{notice && <p role="status">{advertisingReady ? "Advertising consent controls are unavailable in this browser." : "Optional advertising is not enabled on this deployment."} <a href="/privacy/">Read the privacy policy and advertising choices</a>. <a href="/settings/">Optional analytics settings</a>.</p>}</>;
}

export function SiteFooter() {
  return <footer lang="en" className="site-footer site-footer-grid">
    <div className="site-footer-intro"><strong>WPMTEST.</strong><p>Free typing tests and practical keyboard skills. Progress stays on your device.</p></div>
    <div className="site-footer-columns">{footerColumns.map(([title, ...links]) => <nav aria-label={`${title} links`} key={title}><strong>{title}</strong>{links.map(([href, label]) => <a href={href} key={href}>{label}</a>)}</nav>)}</div>
    <div className="site-footer-bottom"><span>© {new Date().getUTCFullYear()} WPMTest</span><CookieSettings /></div>
  </footer>;
}
