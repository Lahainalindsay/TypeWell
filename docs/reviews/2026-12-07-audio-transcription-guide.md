# Editorial review — 2026-12-07

## Previous proposals and PR status reconciliation

- The 2026-11-30 proposal for **Audio Transcription Typing Practice** is no longer merely proposed. It was approved and implemented in [PR #43](https://github.com/Lahainalindsay/TypeWell/pull/43), merged 2026-12-01. The live Professional hub links to Audio Transcription Practice. The route itself could not be fetched directly in this review, so playback and deployed-route behavior were not re-verified.
- [PR #41](https://github.com/Lahainalindsay/TypeWell/pull/41) and [PR #42](https://github.com/Lahainalindsay/TypeWell/pull/42) merged 2026-11-27. PR #41 added missed-field retries and comparable progress; PR #42 completed the ten featured Language Revival typing pathways, keyboard/history links and bilingual certificate options. The previously recorded mobile/desktop, RTL/IME and print-PDF visual QA remains a manual follow-up.
- [PR #44](https://github.com/Lahainalindsay/TypeWell/pull/44) merged 2026-12-02, adding typing-flow/practice discovery changes and the AI-age typing article.
- [PR #45](https://github.com/Lahainalindsay/TypeWell/pull/45), [#46](https://github.com/Lahainalindsay/TypeWell/pull/46), [#47](https://github.com/Lahainalindsay/TypeWell/pull/47) and [#48](https://github.com/Lahainalindsay/TypeWell/pull/48) merged 2026-12-04. These cover navigation/homepage polish, restoring the Languages menu and Living Languages section, and mobile/software-keyboard input stability. Physical-device keyboard checks remain distinct from emulation.
- [PR #49](https://github.com/Lahainalindsay/TypeWell/pull/49) merged 2026-12-06, restoring the compact follow-along passage. Its PR records real iPhone Safari/software-keyboard verification as still pending.
- No open PRs were found before this review. This review creates [PR #50](https://github.com/Lahainalindsay/TypeWell/pull/50); it remains open and unmerged.

## Selected improvement

Add a focused article, **Audio Transcription Test: Practice and Scoring**, at `/blog/audio-transcription-typing-test/`. This supports the existing audio transcription practice page rather than adding another overlapping tool.

## Reader benefit

Readers preparing for a workplace audio-typing assessment get a practical method for listening, replaying difficult phrases, transcribing faithfully, proofreading, and interpreting word accuracy versus exact-text accuracy. The article explicitly explains why total listening-and-editing time is not WPM and why WPMTest's self-directed sample is not an employer-approved assessment.

## Evidence of the gap

The live All Articles page lists general employment preparation, WPM/KPH scoring, data-entry accuracy, data-entry error prevention, device comparisons, and general typing technique, but no audio-specific preparation guide. The employment guide discusses device matching and a generic ten-minute routine; it does not explain replay strategy, verbatim versus edited transcription, word error rate, or the audio page's assisted/paste disclosures. The existing transcription tool explains its own scoring but is a practice interface, not a preparation article.

## Duplicate check

Reviewed the live [All Articles](https://wpmtest.app/blog/) page and [Employment Typing Test preparation guide](https://wpmtest.app/blog/prepare-employment-typing-test/), plus the current repository's guide registry and transcription page. No existing article targets audio transcription strategy or WER interpretation. The new article does not repeat the data-entry guides: it focuses on spoken language, replay, transcript fidelity, and speech-text comparison. It links to the existing practice page rather than cloning its interface.

## Outline

1. Read the employer's assessment rules before playback.
2. Listen for the whole thought, then type in phrases.
3. Replay only uncertain passages and understand the time cost of slower playback.
4. Transcribe faithfully; distinguish number spelling, punctuation, and edited prose requirements.
5. Understand substitutions, deletions, insertions, WER, word accuracy, exact-text accuracy, and why no WPM is reported.
6. Practice on fresh clips rather than memorizing one recording.
7. Keep confidential customer, patient, financial, and workplace material out of public practice.

## Short draft

An audio transcription test is not a normal typing test with a speaker added for decoration. You have to listen, remember the phrase, reproduce it accurately, and decide when a replay is worth the time. Start by reading the employer's rules: duration, permitted replays, punctuation, number format, and whether the transcript must be verbatim or edited. Then listen for the full thought, type in short phrases, and replay only the part you genuinely cannot resolve. Review the words first and punctuation second. Read word error rate beside word accuracy, and do not compare the total listening-and-editing time with prose WPM. The keyboard is only half the assignment; the audio gets a vote too.

## Sources

- [WPMTest — Audio Transcription Typing Practice](https://wpmtest.app/transcription-typing-practice/) — practice rules, playback controls, score definitions, and local history. The route is present in current main source; a direct live browser fetch was unavailable during this review.
- [NIST — OpenASR20 Evaluation Plan](https://www.nist.gov/system/files/documents/2021/08/03/OpenASR20_EvalPlan_v1_5.pdf) — reference for word error rate.
- [W3C — Understanding WCAG 2.2: Audio-only and Video-only (Prerecorded)](https://www.w3.org/WAI/WCAG22/Understanding/audio-only-and-video-only-prerecorded) — accessible text alternatives for prerecorded audio.
- [WPMTest — All Articles](https://wpmtest.app/blog/) and [How to Prepare for an Employment Typing Test](https://wpmtest.app/blog/prepare-employment-typing-test/) — live duplicate check.
- [Repository sitemap source](https://github.com/Lahainalindsay/TypeWell/blob/main/app/sitemap.ts) and [editorial guide registry](https://github.com/Lahainalindsay/TypeWell/blob/main/src/features/editorial/guides.ts) — implementation discovery paths.

## SEO opportunities

Primary query: **audio transcription typing test**. Secondary phrases: transcription typing practice, typing test with audio, audio typing test for employment, transcription accuracy, and word error rate. Use a descriptive canonical route, concise title/description, Article JSON-LD, an existing social-image fallback, one contextual link from the practice page, and automatic inclusion in the blog index, sitemap, and RSS feed. Avoid promising universal employer standards or ranking claims.

## Implementation recommendations

Add one guide to the existing editorial registry; extend the shared article visual and source-list renderer; add one dedicated route; add one contextual link from the practice page; register the route with the legacy catch-all; let existing blog, sitemap, and RSS generators discover the guide automatically. No changes to Language Revival, keyboard layouts, orthography, or bilingual certificates are applicable to this English workplace article.

## Verification requirements and acceptance tests

- TypeScript and the full Vitest suite pass; static export succeeds.
- The guide renders exactly one H1, all seven sections, the practice CTA, both source links, canonical metadata, Article JSON-LD, and the correct publication/update date.
- The route is owned by the dedicated page, not the legacy catch-all.
- Blog index, sitemap, and RSS each include the canonical route exactly once; no duplicate titles, descriptions, canonicals, or broken internal links.
- Scoring copy matches the implementation: WER = (S + D + I) / reference words × 100; word accuracy floors at zero; exact-text scoring includes case/punctuation; total attempt time includes listening/editing; no WPM is claimed.
- Manual desktop and mobile checks confirm reading flow, audio controls, keyboard focus, screen-reader labels, source links, and no horizontal overflow. Confirm that the linked live practice route is reachable and its bundled clips play in Safari and Chrome.
- Editorial review confirms that no employer-specific rule is presented as universal and that no private audio or personal records are requested.

## Tracker status

Implementation branch: `feat/audio-transcription-guide`; [PR #50](https://github.com/Lahainalindsay/TypeWell/pull/50) is open, mergeable and unmerged. GitHub Actions Validate runs [#227](https://github.com/Lahainalindsay/TypeWell/actions/runs/47891434431) and [#228](https://github.com/Lahainalindsay/TypeWell/actions/runs/47891737265) failed before any job steps started and produced no logs, so tests, build and SEO audit remain unverified rather than passed. Next: restore or rerun the Actions job, review its results, and complete the manual desktop/mobile/audio checks. No merge or deployment has been performed. The Editorial Roadmap Page itself could not be read or written from this runtime; this review is preserved here as a dated repository appendix for transfer to that Page. Live sitemap XML and the direct transcription-page browser fetch were also inaccessible, so sitemap membership is verified from current source generation rather than claimed as a live endpoint check.
