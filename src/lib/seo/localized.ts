import { absoluteUrl, canonicalPath } from "./site";

export const typingTestLanguagePaths = {
  en: "/",
  fr: "/fr/test-de-vitesse-de-frappe/",
  it: "/it/test-di-velocita-di-scrittura/",
  hi: "/hi/hindi-typing-test/",
  es: "/es/prueba-de-velocidad-de-escritura/",
  de: "/de/schreibtest/",
  pt: "/pt/teste-de-digitacao/",
  fil: "/fil/filipino-typing-test/",
  haw: "/haw/hawaiian-typing-test/",
  ru: "/ru/test-skorosti-pechati/"
} as const;

export const typingTestLanguageAlternates = {
  en: absoluteUrl(typingTestLanguagePaths.en),
  fr: absoluteUrl(typingTestLanguagePaths.fr),
  it: absoluteUrl(typingTestLanguagePaths.it),
  hi: absoluteUrl(typingTestLanguagePaths.hi),
  es: absoluteUrl(typingTestLanguagePaths.es),
  de: absoluteUrl(typingTestLanguagePaths.de),
  "pt-BR": absoluteUrl(typingTestLanguagePaths.pt),
  // Filipino uses a valid HTML language tag but has no ISO 639-1 hreflang code.
  ru: absoluteUrl(typingTestLanguagePaths.ru),
  "x-default": absoluteUrl(typingTestLanguagePaths.en)
};

const translatedTypingUrls = new Set(Object.values(typingTestLanguageAlternates));

export function typingTestAlternatesForPath(path: string) {
  return translatedTypingUrls.has(absoluteUrl(canonicalPath(path)))
    ? typingTestLanguageAlternates
    : undefined;
}
