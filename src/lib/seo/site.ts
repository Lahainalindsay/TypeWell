export const SITE_NAME = "WPMTest";
export const SITE_ORIGIN = "https://wpmtest.app";

export function absoluteUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalized, SITE_ORIGIN).toString();
}

export function canonicalPath(path: string): string {
  if (!path || path === "/") return "/";
  return `/${path.replace(/^\/+|\/+$/g, "")}/`;
}

export const defaultWebsiteOpenGraph = {
  siteName: SITE_NAME,
  type: "website",
  images: [{ url: absoluteUrl("/og-default.png"), width: 1200, height: 630, alt: "WPMTest free typing tests and practice" }]
} satisfies NonNullable<import("next").Metadata["openGraph"]>;
