import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";
import TranscriptionPractice from "../src/features/transcription/TranscriptionPractice";
import { clips } from "../src/features/transcription/clips";
import { historyKey } from "../src/features/transcription/history";

it("saves assisted settings, preserves input focus, prevents duplicate submission and resets for a fresh clip", () => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
  localStorage.clear();
  const pause = vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
  const host = document.createElement("div"); document.body.append(host); const root = createRoot(host);
  act(() => root.render(<TranscriptionPractice />));
  const field = host.querySelector("textarea")!;
  field.focus();
  act(() => {
    host.querySelector("audio")!.dispatchEvent(new Event("play", { bubbles: true }));
    const details = host.querySelector("details")!; details.open = true; details.dispatchEvent(new Event("toggle", { bubbles: true }));
    field.dispatchEvent(new Event("paste", { bubbles: true }));
    Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")!.set!.call(field, clips[0].transcript);
    field.dispatchEvent(new Event("input", { bubbles: true }));
  });
  expect(document.activeElement).toBe(field);
  const submit = [...host.querySelectorAll("button")].find(b => b.textContent === "Submit transcript")!;
  act(() => submit.click());
  expect(host.querySelector('[aria-label="Assessment scores"]')?.textContent).toContain("Word accuracy100%");
  const stored = JSON.parse(localStorage.getItem(historyKey)!);
  expect(stored).toHaveLength(1); expect(stored[0]).toMatchObject({ assisted: true, pasted: true, plays: 1, rates: [1], clip: "office-note" });
  act(() => submit.click()); expect(JSON.parse(localStorage.getItem(historyKey)!)).toHaveLength(1);
  act(() => [...host.querySelectorAll("button")].find(b => b.textContent === "Next clip")!.click());
  expect(host.querySelector("textarea")!.value).toBe(""); expect(host.querySelector("textarea")!.disabled).toBe(false);
  expect(host.querySelector("audio")!.getAttribute("src")).toContain("customer-message");
  act(() => root.unmount()); host.remove(); pause.mockRestore(); localStorage.clear();
});
