export type AdSlotId = "belowResults" | "contentMiddle" | "desktopSidebar" | "articleBottom" | "afterHomeTest" | "guideMidArticle";

export const adsensePublisherId = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID || "ca-pub-2169009102905035";
export const advertisingReady = process.env.NEXT_PUBLIC_ADS_ENABLED === "true" && process.env.NEXT_PUBLIC_ADS_CONSENT_READY === "true";

export const adsConfig = {
  enabled: advertisingReady,
  provider: "adsense",
  publisherId: adsensePublisherId,
  slots: {
    belowResults: { minHeight: 90 },
    contentMiddle: { minHeight: 90 },
    desktopSidebar: { minHeight: 250 },
    articleBottom: { minHeight: 90 },
    afterHomeTest: { minHeight: 90 },
    guideMidArticle: { minHeight: 90 }
  } satisfies Record<AdSlotId, { minHeight: number }>
};

export function adsEnabledForLocalPreview() {
  if (typeof window === "undefined") return false;
  return ["localhost", "127.0.0.1"].includes(window.location.hostname) && new URLSearchParams(window.location.search).get("showAds") === "1";
}
