"use client";

import { useEffect, useState } from "react";
import { supportDraft, supportEmail } from "./contact";

export default function ContactReport() {
  const [topic, setTopic] = useState("Support");
  const [page, setPage] = useState("");
  const [language, setLanguage] = useState("");
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState("");
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("topic") === "language-correction") setTopic("Language correction or proofreading");
    setLanguage((params.get("language") ?? "").slice(0, 80));
    const supplied = params.get("page");
    if (supplied) {
      try { const url = new URL(supplied, "https://wpmtest.app"); if (url.origin === "https://wpmtest.app") setPage(url.origin + url.pathname); } catch { /* Leave an invalid page blank. */ }
    } else if (document.referrer) {
      try { const url = new URL(document.referrer); if (url.origin === "https://wpmtest.app") setPage(url.origin + url.pathname); } catch { /* Referrer is optional. */ }
    }
  }, []);
  const draft = supportDraft(topic, page, language, message);
  const mailto = `mailto:${supportEmail}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`;
  async function copy() {
    try { await navigator.clipboard.writeText(`${draft.subject}\n\n${draft.body}`); setNotice("Report copied. Paste it into an email to " + supportEmail + "."); }
    catch { setNotice("Copy is unavailable in this browser. Select the prepared report below and copy it into your email."); }
  }
  return <section className="panel support-report" aria-labelledby="support-report-heading">
    <h2 id="support-report-heading">Write a private report</h2>
    <p>Email <a href={`mailto:${supportEmail}`}>{supportEmail}</a>, or use this report builder. No account is required.</p>
    <label>What can we help with?<select value={topic} onChange={event => setTopic(event.target.value)}><option>Support</option><option>Language correction or proofreading</option><option>Accessibility</option><option>Privacy</option><option>Article correction</option></select></label>
    <label>Page URL<input type="url" value={page} maxLength={500} onChange={event => setPage(event.target.value)} placeholder="https://wpmtest.app/" /></label>
    <label>Language or writing convention, if relevant<input value={language} maxLength={80} onChange={event => setLanguage(event.target.value)} /></label>
    <label>Your message<textarea value={message} maxLength={6000} rows={6} onChange={event => setMessage(event.target.value)} placeholder="Describe what happened. For a correction, include the original passage, proposed wording, and a source." /></label>
    <p>This form stays in your browser. Open the draft in your email app, check it, then send it yourself. Messages are private; public credit for proofreading requires your permission. Avoid sensitive information and exported typing histories.</p>
    {message.trim() ? <div className="actions">{mailto.length <= 2000 ? <a className="button primary" href={mailto}>Open email draft</a> : <p>This report is long. Copy it below and send it to {supportEmail}.</p>}<button type="button" onClick={copy}>Copy prepared report</button></div> : <p>Add your message to prepare an email draft.</p>}
    <p role="status">{notice}</p>
    <details><summary>Preview prepared report</summary><pre className="support-draft">{draft.subject}{"\n\n"}{draft.body}</pre></details>
  </section>;
}
