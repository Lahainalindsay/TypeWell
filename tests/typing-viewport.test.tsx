import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, it, vi } from "vitest";
import App from "../src/App";

let root: ReturnType<typeof createRoot>;
afterEach(() => { act(() => root.unmount()); document.body.innerHTML = ""; localStorage.clear(); vi.unstubAllGlobals(); });

it("advances weak-key rows and scrolls the cursor without another click, including backspace and restart", () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.stubGlobal("matchMedia", () => ({ matches: false, addEventListener() {}, removeEventListener() {} }));
  const host = document.createElement("div"); document.body.append(host); root = createRoot(host);
  act(() => root.render(<App initialPath="/practice/weak-keys/" />));
  const prompt = host.querySelector<HTMLDivElement>(".typing-viewport")!;
  const input = host.querySelector<HTMLTextAreaElement>(".typing-capture-input")!;
  const text = prompt.textContent!;
  // Model three visible rows, with the fourth row below the viewport.
  vi.spyOn(prompt, "getBoundingClientRect").mockImplementation(() => ({ top: 0, bottom: 160 }) as DOMRect);
  [...prompt.children].forEach((span, index) => vi.spyOn(span, "getBoundingClientRect").mockImplementation(() => {
    const top = 32 + Math.floor(index / 20) * 40 - prompt.scrollTop;
    return { top, bottom: top + 40 } as DOMRect;
  }));
  act(() => prompt.click());
  expect(document.activeElement).toBe(input);
  function key(value: string) { act(() => input.dispatchEvent(new KeyboardEvent("keydown", { key: value, bubbles: true, cancelable: true }))); }
  for (const char of text.slice(0, 85)) key(char);
  expect(prompt.querySelectorAll(".correct")).toHaveLength(85);
  expect(prompt.querySelector(".current")).toBe(prompt.children[85]);
  expect(prompt.scrollTop).toBeGreaterThan(0);
  expect(document.activeElement).toBe(input);
  key("Backspace");
  expect(prompt.querySelector(".current")).toBe(prompt.children[84]);
  act(() => [...host.querySelectorAll("button")].find(button => button.textContent === "Restart")!.click());
  expect(prompt.querySelector(".current")).toBe(prompt.children[0]);
  expect(prompt.scrollTop).toBe(0);
});

it.each(["/", "/mobile-typing-test/", "/typing-personality-test/"])(
  "keeps typing and colored feedback in the same passage on %s",
  (initialPath) => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    vi.stubGlobal("matchMedia", () => ({ matches: false, addEventListener() {}, removeEventListener() {} }));
    const host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
    act(() => root.render(<App initialPath={initialPath} />));

    const passage = host.querySelector<HTMLElement>(".typing-surface [data-typing-prompt]")!;
    const input = passage.parentElement!.querySelector<HTMLTextAreaElement>("textarea.typing-capture-input")!;
    act(() => passage.click());
    expect(document.activeElement).toBe(input);

    const first = passage.children[0].textContent!;
    const second = passage.children[1].textContent!;
    act(() => {
      for (const key of [first, second === "x" ? "y" : "x"]) {
        input.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
      }
    });
    expect(passage.children[0].classList.contains("correct")).toBe(true);
    expect(passage.children[1].classList.contains("incorrect")).toBe(true);
    expect(passage.children[2].classList.contains("current")).toBe(true);

    act(() => {
      input.dispatchEvent(new InputEvent("beforeinput", {
        inputType: "deleteContentBackward", bubbles: true, cancelable: true
      }));
      input.dispatchEvent(new InputEvent("beforeinput", {
        inputType: "insertText", data: second, bubbles: true, cancelable: true
      }));
    });
    expect(passage.children[1].classList.contains("correct")).toBe(true);
    expect(passage.children[2].classList.contains("current")).toBe(true);

    if (initialPath === "/") {
      const options = host.querySelector<HTMLDivElement>(".home-test-options")!;
      expect(options.tagName).toBe("DIV");
      expect(options.querySelectorAll("button")).toHaveLength(4);
      expect(options.querySelector("select")).not.toBeNull();
      expect(passage.compareDocumentPosition(options) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      expect(host.querySelectorAll("#living-languages li a")).toHaveLength(10);
    }
  },
);

it("accepts both physical keyboard and mobile text input in the Rhythm Trainer passage", () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.stubGlobal("matchMedia", () => ({ matches: false, addEventListener() {}, removeEventListener() {} }));
  const host = document.createElement("div");
  document.body.append(host);
  root = createRoot(host);
  act(() => root.render(<App initialPath="/rhythm/" />));

  const passage = host.querySelector<HTMLElement>(".typing-surface [data-typing-prompt]")!;
  const input = passage.parentElement!.querySelector<HTMLTextAreaElement>("textarea")!;
  expect(input.readOnly).toBe(false);
  const start = [...host.querySelectorAll("button")].find((button) => button.textContent === "Start Timing")!;
  act(() => start.click());
  expect(document.activeElement).toBe(input);

  act(() => input.dispatchEvent(new KeyboardEvent("keydown", { key: "a", bubbles: true, cancelable: true })));
  expect(passage.querySelector(".current")).toBe(passage.children[1]);
  act(() => {
    Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")!.set!.call(input, "b");
    input.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "insertText", data: "b" }));
  });
  expect(passage.querySelector(".current")).toBe(passage.children[2]);
  expect(input.value).toBe("");
  expect(document.activeElement).toBe(input);
});
