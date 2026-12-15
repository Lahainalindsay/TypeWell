"use client";

import { useEffect, useState } from "react";
import { hasMeasurementConsent, measurementChoiceEvent, measurementConfigured, setMeasurementConsent } from "../measurementConsent";

export default function AnalyticsPreferences() {
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    const sync = () => setAllowed(hasMeasurementConsent());
    sync(); window.addEventListener(measurementChoiceEvent, sync); window.addEventListener("storage", sync);
    return () => { window.removeEventListener(measurementChoiceEvent, sync); window.removeEventListener("storage", sync); };
  }, []);
  return <section className="panel" aria-labelledby="analytics-choice-heading">
    <h2 id="analytics-choice-heading">Optional usage measurement</h2>
    {measurementConfigured ? <><label><input type="checkbox" checked={allowed} onChange={event => setMeasurementConsent(event.target.checked)} /> Allow tool-usage and page-performance measurement</label><p>This uses Google Analytics only after you opt in. WPMTest sends fixed tool events and performance measurements. Its event payloads omit typed passages, names, email addresses and support reports. Change this choice any time. Your browser’s Do Not Track or Global Privacy Control signal takes priority.</p></>
      : <p>Optional usage analytics is not enabled. Your practice progress stays in this browser.</p>}
    <p><a href="/privacy/">Read the privacy policy</a>.</p>
  </section>;
}
