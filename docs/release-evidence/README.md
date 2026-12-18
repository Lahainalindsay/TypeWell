# December 18, 2026 release evidence

The baseline is main at `2605cc0`. The screenshots compare production static exports served locally in Chromium. Both sets use keyboard events against real passages with three deliberate misses in 35 attempts and an accelerated one-minute test clock. The resulting scores illustrate the interface and scoring rules.

| View | Before and after |
| --- | --- |
| Desktop performance report | [results-desktop.webp](results-desktop.webp) |
| Mobile performance report | [results-mobile.webp](results-mobile.webp) |
| Mobile character heatmap | [heatmap-mobile.webp](heatmap-mobile.webp) |
| Desktop homepage | [homepage-desktop.webp](homepage-desktop.webp) |
| Journal Editor’s Pick on mobile | [journal-mobile.webp](journal-mobile.webp) |

## Search visibility

- PR #63 changed the Journal. PR #64 refreshed the homepage, #65 fixed passage clipping, #66 replaced two homepage images, #67 updated the games, and #68 strengthened the homepage’s no-sign-up metadata and copy. Live HTML fetched December 18 already had #68’s title. The homepage declared a self-canonical, `index, follow`, one H1, and parseable JSON-LD. HTTP redirected to HTTPS. The no-slash `/typing-test` request redirected to the existing trailing-slash URL, which main already canonicalized to the homepage. Keep the alias available for existing links.
- Live robots allowed the homepage and referenced the sitemap. The live sitemap contained 119 unique page URLs, including the homepage and excluding the canonical alias. The export audit checked heading counts, canonical and social metadata, reciprocal language alternates, JSON-LD, image sources, path and fragment links, and reachability from the homepage within two links. It found zero errors. The separate `www` hostname gave an HTTP 503 through this environment, so its redirect remains unverified.
- The homepage now states the instant WPM and accuracy outcome next to the four durations and no-sign-up message. The existing homepage title, description, test entry point, WebApplication schema and canonical consolidation remain in place. Typed content and scores are excluded from static markup and indexing.
- TypingTest.com leads with a timed WPM and accuracy promise, with a quick-start section and duration links. Monkeytype emphasizes keyboard-first feedback and adjustable test formats. WPMTest’s no-account workflow now pairs comparable local results with immediate, targeted follow-up practice. [TypingTest.com](https://www.typingtest.com/) · [Monkeytype](https://monkeytype.com/about)
- Search Console showed its public sign-in entry point. No verified property, Search Console clicks, impressions, Google-selected canonical, crawl history, Search generative AI reports, or Cloudflare deployment history were available. The cause of the reported visibility decline is unconfirmed. Compare pre- and post-release query and landing-page data, inspect the homepage and alias in URL Inspection, and compare generative AI impressions separately where the property exposes them. [Google Search Console AI reporting](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights)

## Scoring, practice and privacy

- Timer-based tests use the selected duration at expiration, even when a polling tick arrives late. Early passage completion uses measured elapsed time. Hidden-tab intervals are removed from elapsed and keystroke timing. The trainer stops polling when idle, paused or complete. Blocked entries still count against accuracy. Backspacing multiple positions marks the corresponding mistakes.
- Headlines report correct characters remaining at finish divided by five and elapsed minutes, character-attempt accuracy, and variation across eight-input timing windows. The report requires at least 17 individually timed inputs for consistency. The detailed breakdown also retains raw WPM, net WPM, CPM, corrected errors and active time. Exact comparison dimensions include test label, mode, selected duration, passage category, language, input method, allowed corrections and stop-on-error setting.
- Speed and accuracy charts use equivalent local sessions when available. A first run uses evenly spaced cumulative checkpoints when the session provides a sufficient time sample. Correct-input pace during a run counts correct attempts at a checkpoint, including attempts later deleted. Each chart has a text series.
- The heatmap groups observed expected graphemes from the passage. Three or more attempts with fewer than 20% mistakes are marked strong. Three or more with at least 20% mistakes are marked for practice. Fewer attempts show insufficient data. Each cell includes counts and a text label. The report lists the most commonly missed graphemes by observed error count.
- Rule-based links use existing accuracy, speed, lesson, rhythm and professional workflows. Weak-key links preselect graphemes through a URL fragment. The practice tool generates a drill from those characters and keeps the standard adaptive path available. Numeric entry, structured assessments, transcription and dedicated multilingual pages retain their format-specific result screens.
- Version 1 progress and certificate records still load. New sessions keep summary metrics, comparison settings and certificate data. The report uses the current session’s strokes in memory and shares the existing bounded local weak-key buffer with practice. Historical records with missing comparison settings remain visible in progress. No account is required.
- Analytics uses the existing feature flag and consent checks, including DNT and GPC. Existing start, completion, restart and sharing are joined by recommended-exercise, returning practice, certificate download from the results flow, article-to-test and affiliate click events. Event payloads use allowlisted categories or score ranges. They omit typed input, passages, weak characters, names, affiliate destinations and verification parameters.

## Release verification

- `npm run build` ran repository validation, 209 Vitest tests, TypeScript, Next.js static export, image sitemap checks and the SEO audit. The export contained 125 HTML files, 119 sitemap URLs and 201 page/image associations. `npm audit` reported zero known dependency vulnerabilities. `node --check public/certificate-flow.js` and `git diff --check` were also run. The repository exposes no separate lint script.
- The pull request workflow builds the export and runs Playwright in desktop and mobile Chromium against those same files. All 26 browser cases passed locally. Tests cover all four standard durations, scoring, focus, pause and restart, history comparisons, specific-key practice, certificate downloads, both games, transcription, Journal filters, settings, consent, numbers, punctuation, structured assessments, keypad exercises and browser text input with accented and non-Latin characters. Existing unit and integration suites cover specialized scoring, keyboard guides, language practice and completions, certificates, contact and privacy flows, share links and affiliate rendering.
- At 1440 × 1000, 768 × 1024 and 390 × 844, local Chromium reported no horizontal overflow on the homepage or report. The screenshot runs also used reduced motion. Screen-reader text alternatives and semantic dialog focus were checked in markup and browser actions. Physical mobile keyboards, native IMEs, Safari, and assistive technology were outside the available test environment. WCAG 2.2 AA remains the target.
- The final branch preserves the Journal masthead and artwork, updates only the requested card wording and CTA, and points to the requested companion Sites homepage where the original story appears near the top. The lower archive filter changed the shown article count correctly. The site route set and sponsored URLs were compared against main’s export. No companion Sites files, language or keyboard artwork files, or publishing automations were edited.

## Local performance sample

| Viewport | LCP before → after | CLS before → after |
| --- | --- | --- |
| Desktop | 188 → 272 ms | 0 → 0.045 |
| Tablet | 176 → 196 ms | 0.043 → 0.043 |
| Mobile | 156 → 124 ms | 0 → 0 |

The initial homepage script payload in those browser samples went from 602,944 to 602,200 uncompressed bytes. The report loads after completion. These observations come from one local sample per viewport per build. Host and browser scheduling varied, so the observed timing differences do not establish a production regression or improvement. Field Core Web Vitals and INP remain unverified.

## AdSense readiness

The public ads.txt file exists. Optional ads depend on the existing advertising and consent flags. Reapplication readiness still requires the account’s rejection details, confirmation of the live CMP configuration and region-specific consent, and a review of substantive user value on pages submitted for approval. The new report and drills improve the core tool experience. The presence of policy pages, ads.txt or structured data alone cannot establish account readiness. [Google AdSense site readiness](https://support.google.com/adsense/answer/7299563)
