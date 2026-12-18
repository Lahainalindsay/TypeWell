import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { WordRush } from "../src/features/typingGames/WordRush";
import { WordTide } from "../src/features/typingGames/WordTide";

let root: Root;
let host: HTMLDivElement;
beforeEach(() => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
  localStorage.clear();
  vi.useFakeTimers({ toFake: ["setInterval", "clearInterval", "performance"] });
  host = document.createElement("div");
  document.body.append(host);
  root = createRoot(host);
});
afterEach(() => {
  act(() => root.unmount());
  host.remove();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

function click(label: string) {
  const button = [...host.querySelectorAll("button")].find(item => item.textContent === label);
  expect(button).toBeTruthy();
  act(() => button!.click());
}

function input(value: string) {
  const field = host.querySelector("input")!;
  act(() => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(field, value);
    field.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

describe("game controls", () => {
  it("accepts touch-style text input, pauses on game switching, and saves one sprint result", () => {
    vi.spyOn(Math, "random").mockReturnValue(0);
    const record = vi.fn();
    act(() => root.render(<WordRush onRecord={record} />));
    expect(host.querySelector("input")!.readOnly).toBe(true);
    click("Start sprint");
    expect(document.activeElement).toBe(host.querySelector("input"));
    const word = host.querySelector("[class*=rushWord]")!.getAttribute("aria-label")!;
    input(word + " ");
    expect(host.textContent).toContain(String(word.length * 10));
    act(() => root.render(<WordRush onRecord={record} active={false} />));
    act(() => vi.advanceTimersByTime(30000));
    expect(record).not.toHaveBeenCalled();
    act(() => root.render(<WordRush onRecord={record} active />));
    click("Resume sprint");
    act(() => vi.advanceTimersByTime(20000));
    expect(record).toHaveBeenCalledTimes(1);
    expect(record.mock.calls[0][0].metrics.elapsedMs).toBe(20000);
    expect(record.mock.calls[0][0].label).toBe("Word Rush");
    expect(localStorage.getItem("wpmtest:word-rush-best")).toBe(String(word.length * 10));
    expect(host.textContent).toContain("Your best sprint");
    click("Race again");
    expect(host.querySelector("input")!.value).toBe("");
    act(() => vi.advanceTimersByTime(20000));
    expect(record).toHaveBeenCalledTimes(2);
  });

  it("starts Tide, clears a displayed word, and freezes when focus leaves the game", () => {
    act(() => root.render(<WordTide />));
    click("Calm");
    click("Start game");
    const word = host.querySelector('[class*="slide"] > span')!.textContent!;
    input(word);
    expect(host.textContent).toContain(word + " cleared");
    expect(host.querySelector("input")!.value).toBe("");
    act(() => root.render(<WordTide active={false} />));
    act(() => vi.advanceTimersByTime(60000));
    expect(host.textContent).toContain("The ocean can wait.");
    expect(localStorage.getItem("wpmtest:word-tide-best:calm")).toBe("10");
    act(() => root.render(<WordTide active />));
    click("Resume run");
    expect(host.querySelector("input")!.readOnly).toBe(false);
  });
});
