"use client";

import { useEffect } from "react";
import { configureAnalytics, trackEvent } from "../analytics";
import { hasMeasurementConsent, measurementChoiceEvent, measurementConfigured, measurementId } from "../measurementConsent";

type GoogleWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
let vitalsStarted = false;
export default function PageExperience() {
  useEffect(() => {
    if (!measurementConfigured || /^(?:\/contact|\/certificate|\/typing-certificate)(?:\/|$)/.test(location.pathname)) return;
    const google = window as GoogleWindow;
    function sync() {
      if (!hasMeasurementConsent()) {
        configureAnalytics(null);
        google.gtag?.("consent", "update", { analytics_storage: "denied" });
        return;
      }
      google.dataLayer ??= [];
      google.gtag ??= function (..._args: unknown[]) { google.dataLayer!.push(arguments); };
      google.gtag("consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
      google.gtag("consent", "update", { analytics_storage: "granted" });
      if (!document.getElementById("wpmtest-analytics")) {
        const script = document.createElement("script"); script.id = "wpmtest-analytics"; script.async = true;
        script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`; document.head.append(script);
        google.gtag("js", new Date());
        google.gtag("config", measurementId, { send_page_view: false, page_location: location.origin + location.pathname, page_referrer: "", allow_google_signals: false, allow_ad_personalization_signals: false });
        google.gtag("event", "page_view", { page_location: location.origin + location.pathname, page_referrer: "", send_to: measurementId });
      }
      configureAnalytics({ track(event, properties) {
        if (hasMeasurementConsent()) google.gtag?.("event", event, { ...properties, page_location: location.origin + location.pathname, page_referrer: "", send_to: measurementId });
      } });
      if (!vitalsStarted) {
        vitalsStarted = true;
        void import("web-vitals").then(({ onCLS, onINP, onLCP }) => {
          const report = (metric: { name: string; value: number; rating: string }) => trackEvent("web_vital", { metricName: metric.name, metricValue: Math.round(metric.value * 1000) / 1000, rating: metric.rating });
          onCLS(report); onINP(report); onLCP(report);
        }).catch(() => { vitalsStarted = false; });
      }
    }
    function trackNavigation(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(link instanceof HTMLAnchorElement)) return;
      if (link.relList.contains("sponsored")) trackEvent("affiliate_link_clicked");
      if (link.closest("main") && link.origin === location.origin &&
        /^(?:\/blog\/|\/how-to-type-faster\/)/.test(location.pathname) &&
        (link.pathname === "/" || /typing-test|keypad-test/.test(link.pathname))) {
        trackEvent("article_to_test_navigation");
      }
    }
    const trackDownload = () => trackEvent("certificate_downloaded");
    sync();
    document.addEventListener("click", trackNavigation);
    window.addEventListener("wpmtest:certificate-download", trackDownload);
    window.addEventListener(measurementChoiceEvent, sync);
    window.addEventListener("storage", sync);
    return () => {
      configureAnalytics(null);
      document.removeEventListener("click", trackNavigation);
      window.removeEventListener("wpmtest:certificate-download", trackDownload);
      window.removeEventListener(measurementChoiceEvent, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return null;
}
