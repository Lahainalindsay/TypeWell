# Quality audit implementation — December 14, 2026

This work follows the WPMTest quality audit of merged commit 3677b993e0d842109622a34b2275ef69a6a2bb8b. It is intended for one reviewable PR; production changes only after the owner merges.

## Changes implemented

| Audit recommendation | Implementation |
|---|---|
| Calculator input conflict | One explicit Characters / Estimated words mode; only the selected count contributes. Invalid and blank input is rejected; the selected basis is shown beside results. |
| Visible homepage controls | Four duration buttons and passage style are visible without expanding a disclosure. The home keyboard guide starts collapsed with a separate saved preference. Lesson keyboard behavior is preserved. |
| Hawaiian/Sorani translation | English reading aids replace pending placeholders. Hawaiian segments match the exact test passage list; Sorani is paired with its university-source excerpt. They are labeled editorial, awaiting independent fluent review. |
| Legacy language promises | Catalan, Sixian Hakka, Hailu Hakka and Wenzhounese are explicitly character practice. All can complete a timed drill and generate an English printable/downloadable result. No native-language certificate is invented. |
| Mobile release checks | Existing passage-internal tracking is preserved; mobile-input and row-follow tests remain. Physical-phone checklist below remains mandatory and is not claimed complete. |
| Private support | Report builder prepares email to typewell88@gmail.com with topic/page/language context. No account or backend is needed; it does not claim to send the report. GitHub stays optional. |
| Consent/ad readiness | Publisher verification metadata remains. Ad script, connection hints and slot visibility share an explicit advertising-ready gate. Disabled deployments show accurate choices rather than implying a CMP is active. |
| Buying-guide evidence | Existing URL retained; title narrowed to three researched Logitech options. Selection method, manufacturer-check date and lack of hands-on testing are visible. Affiliate attribution is preserved. |
| Sitemap dates | Shared dates cover the substantive privacy/contact/calculator/language updates and original lesson additions. No build-time freshness timestamps. |
| Language taxonomy | Article links derive the featured count; legacy resources remain separately labeled and reachable. Duplicated heading numbering is removed in article navigation. |
| Review provenance | Sources and review limits are visible; context-specific proofreading links lead to private support. No fabricated reviewer or endorsement. |
| Scoring labels | Main trainer/certificates use keystroke accuracy; revival/numeric result records distinguish copy accuracy; structured records keep field accuracy. New and historical share payloads remain supported. |
| Story ownership | Full existing WPMTest stories are preferred from guide CTAs when available; companion links remain explicit. Canonicals and historic URLs are preserved. No unverified external redirect is applied. |
| Performance | Memoized long-passage characters avoid rebuilding unchanged character subtrees on timer ticks; target graphemes and focus callbacks are stable. This preserves geometry rather than introducing a risky scrolling rewrite. The jsdom comparison harness passed; it does not establish field Core Web Vitals or physical-phone performance. |
| Measurement | Optional GA4 provider and deferred official web-vitals reporting are wired behind deployment configuration and explicit visitor opt-in. DNT/GPC override opt-in. Fixed event keys omit typing/support content and query strings; sensitive support/certificate routes do not load the analytics component. |
| Release discipline | Production build checks essential file integrity before tests/export. SEO audit now validates fragments and one main landmark per page. Duplicate CI test/audit execution is removed, not the checks themselves. |
| Accessibility | One main landmark includes catch-all instructions; localized certificate dialogs trap focus, close with Escape and restore focus. Focus indicators and report inputs have visible/accessible labels. |

## Account-dependent items still requiring completion

- GitHub browser is signed out; the connected repository tools have no branch-protection write action and local gh is not authenticated. Main was observed unprotected. Require the available `Workers Builds: wpmtest` check for main, require PRs, and prevent force pushes/deletion after verifying settings access. Do not require a permanently unavailable runner check until its startup problem is diagnosed.
- GitHub Actions run 49444521714 explicitly reports: “The job was not started because your account is locked due to a billing issue.” This is an account blocker, not a code-test failure. The production build independently runs the full checks.
- AdSense browser redirects to a signed-out Google account chooser. Verify approval and publish/verify appropriate regional messages in that account. A source-code flag does not certify regional consent.
- GA4/Search Console property access and measurement ID were not supplied. Configure the correct existing property, verify ownership, submit the sitemap and inspect indexing/canonical reports. Do not create a new analytics property by guesswork.
- Obtain independent fluent review for Hawaiian and Sorani reading aids. The implementation deliberately does not call them speaker-reviewed.
- Test actual iPhone Safari and Android Chrome software keyboards; desktop browser tests and unit tests cannot substitute for them.

## Deployment configuration

The build rejects enabled advertising without consent readiness, invalid explicit publisher IDs, invalid boolean flags, and enabled analytics without a valid GA4 ID. This validates configuration shape, not approval or consent-message correctness.

Defaults leave optional advertising and remote analytics off. Publisher verification remains in the HTML and ads.txt.

```text
NEXT_PUBLIC_ADS_ENABLED=true
NEXT_PUBLIC_ADS_CONSENT_READY=true
NEXT_PUBLIC_ADSENSE_PUBLISHER_ID=ca-pub-2169009102905035
```

Set the two advertising flags only after approval/consent setup is verified for the deployed site. Keep the certified CMP integration responsible for regional consent and refusal. Never use this application flag as consent itself.

```text
NEXT_PUBLIC_ANALYTICS_ENABLED=true
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-<actual-stream-id>
```

For GA4, disable Enhanced Measurement automatic events and use the explicit WPMTest events. Do not enable automatic form/search/outbound capture of user-controlled URLs or support drafts. The provider strips query parameters from explicit page locations and excludes contact/certificate routes. Users must separately opt in through Privacy or Settings before the tag loads. Revocation stops WPMTest events and updates analytics consent. No measurement ID is fabricated.

## Physical-device acceptance checklist

Record the exact preview/production commit and device/browser versions. Cover home, minute/page tests, personality, weak-key drills, rhythm, numeric/data entry, localized/revival tests and both games.

- Open the software keyboard; passage stays approximately 3–4 lines and essential controls stay reachable.
- Type past several rows and at least 30 seconds; no unexpected document jump or extra tap to continue.
- Backspace/correct, use diacritics/composition and switch material/duration/restart.
- Rotate the device, use reduced motion, pause/resume games, and return from an inactive tab.
- Finish tests; compare scoring labels; open/close certificates with touch and keyboard, select language and print/download.
- Check 200% zoom, narrow-screen reflow, focus order, contrast and screen-reader instructions.
- In applicable regions, verify initial consent/refusal and reopening choices before serving advertising.

Do not mark this checklist passed without actual observations.
