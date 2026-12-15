import { safeGet, safeSet } from "./storage/safeStorage";

export const measurementChoiceEvent = "wpmtest:measurement-choice";
const choiceKey = "wpmtest:optional-measurement";
export function hasMeasurementConsent() {
  if (typeof window === "undefined") return false;
  return navigator.doNotTrack !== "1" && !(navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl && safeGet(choiceKey) === "yes";
}
export function setMeasurementConsent(allowed: boolean) {
  safeSet(choiceKey, allowed ? "yes" : "no");
  window.dispatchEvent(new Event(measurementChoiceEvent));
}
export const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "";
export const measurementConfigured = process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === "true" && /^G-[A-Z0-9]+$/.test(measurementId);
