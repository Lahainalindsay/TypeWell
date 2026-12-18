import { hasMeasurementConsent } from "./measurementConsent";

type AnalyticsEvent =
  | "typing_test_started"
  | "typing_test_completed"
  | "typing_test_restarted"
  | "test_duration_selected"
  | "share_result"
  | "certificate_created"
  | "certificate_downloaded"
  | "article_to_test_navigation"
  | "affiliate_link_clicked"
  | "returning_practice_session"
  | "recommended_exercise_selected"
  | "weak_keys_practice"
  | "theme_changed"
  | "data_entry_started"
  | "data_entry_completed"
  | "ten_key_completed"
  | "game_started"
  | "game_completed"
  | "language_test_started"
  | "language_test_completed"
  | "transcription_completed"
  | "audio_error"
  | "web_vital";

type AnalyticsProperties = Record<string, string | number | boolean | null | undefined>;

export interface AnalyticsProvider {
  track(event: AnalyticsEvent, properties: Record<string, string | number | boolean | null>): void;
}

const analyticsEnabled = process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === "true" || process.env.VITE_ANALYTICS_ENABLED === "true";
let provider: AnalyticsProvider | null = null;

export function configureAnalytics(nextProvider: AnalyticsProvider | null): void {
  provider = nextProvider;
}

export function trackEvent(event: AnalyticsEvent, properties: AnalyticsProperties = {}) {
  if (!analyticsEnabled || typeof window === "undefined" || !hasMeasurementConsent()) return;
  const allowedKeys = new Set(["testType", "duration", "wpmRange", "accuracyRange", "category", "game", "language", "metricName", "metricValue", "rating"]);
  const sanitized = Object.fromEntries(
    Object.entries(properties).filter(([key, value]) => allowedKeys.has(key) && value !== undefined && (typeof value !== "string" || value.length <= 80))
  ) as Record<string, string | number | boolean | null>;
  provider?.track(event, sanitized);
  window.dispatchEvent(new CustomEvent("wpmtest:analytics", { detail: { event, properties: sanitized } }));
}

export function metricRange(value: number, step = 10) {
  const lower = Math.floor(value / step) * step;
  return `${lower}-${lower + step - 1}`;
}
