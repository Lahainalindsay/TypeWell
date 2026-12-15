import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import WpmCalculator from "../src/features/calculator/WpmCalculator";
import { calculateWpm } from "../src/features/calculator/calculateWpm";
import ContactReport from "../src/features/support/ContactReport";
import RevivalPractice from "../src/features/revival/RevivalPractice";
import PassageTranslation from "../src/features/revival/PassageTranslation";
import { hawaiianReadingAids, soraniReadingAid } from "../src/features/revival/englishReadingAids";
import { hawaiianTypingContent } from "../src/features/localized/pacificContent";
import { revivalTestContent } from "../src/features/revival/testContent";
import { resultChallenge } from "../src/features/certificate/share";
import CatchAllPage from "../app/[[...slug]]/page";
import { setMeasurementConsent } from "../src/measurementConsent";

let root: Root, host: HTMLDivElement;
beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.stubGlobal("matchMedia", () => ({ matches: false, addEventListener() {}, removeEventListener() {} }));
  localStorage.clear(); history.replaceState(null, "", "/");
  host = document.createElement("div"); document.body.append(host); root = createRoot(host);
});
afterEach(() => { act(() => root.unmount()); host.remove(); vi.useRealTimers(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });
function input(field: HTMLInputElement | HTMLTextAreaElement, value: string) {
  act(() => {
    const prototype = field instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(prototype, "value")!.set!.call(field, value);
    field.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

describe("calculator input selection", () => {
  it("uses only the visible character count, then deliberately switches to words", () => {
    act(() => root.render(<WpmCalculator />));
    const field = (label: string) => [...host.querySelectorAll("label")].find(item => item.textContent === label)!.querySelector("input")!;
    input(field("Characters typed"), "250"); input(field("Incorrect characters"), "0"); input(field("Time in seconds"), "60");
    expect(host.textContent).toContain("Using 250 total characters");
    expect(host.textContent).toContain("WPM50");
    act(() => host.querySelectorAll<HTMLInputElement>('input[type="radio"]')[1].click());
    expect(host.textContent).toContain("Using 1500 total characters (estimated from words × 5)");
    expect(host.textContent).toContain("WPM300");
  });
  it.each(["", "-1", "NaN", "Infinity", "1.5"])("rejects invalid character counts %s", amount => {
    expect(calculateWpm({ mode: "characters", amount, errors: "0", seconds: "60" }).error).toBeTruthy();
  });
  it("rejects zero time and errors above the total", () => {
    expect(calculateWpm({ mode: "characters", amount: "250", errors: "0", seconds: "0" }).error).toBeTruthy();
    expect(calculateWpm({ mode: "characters", amount: "250", errors: "251", seconds: "60" }).error).toBeTruthy();
    expect(calculateWpm({ mode: "characters", amount: "1500", errors: "30", seconds: "300" })).toMatchObject({ wpm: 58.8, accuracy: 98 });
  });
});

it("prepares a private email draft without sending or persisting the report", () => {
  history.replaceState(null, "", "/contact/?topic=language-correction&language=cherokee&page=%2Flanguage-revival%2Fcherokee%2F");
  const fetch = vi.spyOn(globalThis, "fetch");
  act(() => root.render(<ContactReport />));
  input(host.querySelector("textarea")!, "Please check this passage & its source.");
  const draft = host.querySelector<HTMLAnchorElement>('a[href^="mailto:"][class]')!;
  expect(draft.href).toContain("mailto:typewell88@gmail.com?");
  expect(decodeURIComponent(draft.href)).toContain("cherokee");
  expect(decodeURIComponent(draft.href)).toContain("Please check this passage & its source.");
  expect(fetch).not.toHaveBeenCalled();
  expect(localStorage.length).toBe(0);
  expect(host.textContent).toContain("send it yourself");
});

it("matches all eight Hawaiian reading aids to the actual passage sequence", () => {
  expect(hawaiianReadingAids.map(item => item.source)).toEqual(hawaiianTypingContent.passages);
  const markup = renderToStaticMarkup(<PassageTranslation id="hawaiian" passages={[hawaiianTypingContent.passages[2]]} />);
  expect(markup).toContain(hawaiianReadingAids[2].english);
  expect(markup).not.toContain(hawaiianReadingAids[0].english);
  expect(markup).toContain("fluent-speaker review is welcome");
  expect(soraniReadingAid.source).toBe(revivalTestContent['sorani-kurdish'].passage);
});

it.each(["catalan", "hakka-sixian", "hakka-hailu", "wenzhounese"])("completes %s character practice with an English printable result", id => {
  vi.useFakeTimers();
  act(() => root.render(<RevivalPractice id={id} name={id} />));
  input(host.querySelector("textarea")!, "a");
  act(() => vi.advanceTimersByTime(60000));
  act(() => [...host.querySelectorAll("button")].find(button => button.textContent === "Create certificate")!.click());
  input(host.querySelector("input")!, "Test <reader>");
  expect(host.querySelectorAll("article")).toHaveLength(1);
  expect(host.querySelector("article")!.lang).toBe("en");
  expect(host.textContent).toContain("Copy accuracy");
  expect(host.querySelector('button[onclick]')).toBeNull();
});

it("keeps lesson guidance inside a single main landmark", async () => {
  const markup = renderToStaticMarkup(await CatchAllPage({ params: Promise.resolve({ slug: ['learn', 'home-row'] }) }));
  const page = document.createElement("div"); page.innerHTML = markup;
  expect(page.querySelectorAll("main")).toHaveLength(1);
  expect(page.querySelector('main .seo-prerender')!.textContent).toContain("Find the home row by feel");
});

it("keeps scoring labels in new result challenges while accepting old certificates", () => {
  const base = { kind: "typing" as const, type: "1 Minute Typing Test", completed: "2026-12-14", duration: "1m", groups: [] };
  expect(resultChallenge({ ...base, metrics: [{ label: "Words per minute (WPM)", value: "50" }, { label: "Keystroke accuracy", value: "98%" }] }).text).toContain("98% keystroke accuracy");
  expect(resultChallenge({ ...base, metrics: [{ label: "Accuracy", value: "97%" }] }).text).toContain("97% accuracy");
});

it("honors explicit analytics refusal and browser privacy signals", async () => {
  const { hasMeasurementConsent } = await import('../src/measurementConsent');
  expect(hasMeasurementConsent()).toBe(false);
  setMeasurementConsent(true); expect(hasMeasurementConsent()).toBe(true);
  Object.defineProperty(navigator, 'doNotTrack', { configurable: true, value: '1' });
  expect(hasMeasurementConsent()).toBe(false);
  Object.defineProperty(navigator, 'doNotTrack', { configurable: true, value: null });
  setMeasurementConsent(false); expect(hasMeasurementConsent()).toBe(false);
});
