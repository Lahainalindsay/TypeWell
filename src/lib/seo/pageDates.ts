// Dates track substantive published copy changes and are shared with page bylines.
export const aboutUpdated = "2026-12-14";
export const deskSetupPublished = "2026-11-13";
export const deskSetupUpdated = deskSetupPublished;
export const editorialUpdated = "2026-11-12";

export function guideUpdated(slug: string) {
  return slug === "audio-transcription-typing-test" ? "2026-12-07" : slug === "wpm-vs-kph" ? "2026-11-14" : editorialUpdated;
}

// Substantive updates from the quality audit; never regenerate these at build time.
export const qualityUpdated = "2026-12-14";
export const privacyUpdated = qualityUpdated;
export const practiceGuideUpdated = "2026-12-12";
export const pathwayUpdated = "2026-12-27";
export const homeUpdated = "2027-01-01";
export const practicePagesUpdated = "2027-01-01";

export const typingGuidesUpdated = "2026-12-21";

export const revivalLandingUpdated = "2026-12-28";
