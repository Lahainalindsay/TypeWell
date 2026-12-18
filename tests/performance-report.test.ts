import { describe, expect, it } from "vitest";
import { applyInput, calculateMetrics, createSession, hasRhythmSample } from "../src/engine/metrics";
import { generateWeakKeyExercise } from "../src/engine/weakKeys";
import { comparableResults, drillCharacters, drillLink, keyReport, nextPractice, sessionTrend } from "../src/features/results/report";
import { defaultProgress, loadProgress, saveProgress, type SessionRecord } from "../src/storage/progress";

describe("performance report scoring", () => {
  it("counts blocked mistakes without advancing the passage", () => {
    const blocked = applyInput(createSession("é!"), "e", 0, true);
    expect(blocked.typed).toEqual([]);
    const corrected = applyInput(blocked, "e\u0301", 100, true);
    expect(calculateMetrics(corrected, 60_000)).toMatchObject({
      correctCharacters: 1, incorrectCharacters: 0, totalKeystrokes: 2,
      wpm: 0.2, accuracy: 50, elapsedMs: 60_000,
    });
    expect(keyReport(corrected.keystrokes).missed).toEqual([{ key: "é", attempts: 2, errors: 1, errorRate: 50 }]);
  });

  it("marks the right errors when more than one character is deleted", () => {
    let state = createSession("abc");
    for (const [index, key] of ["x", "y", "Backspace", "Backspace", "a"].entries()) {
      state = applyInput(state, key, index * 200);
    }
    expect(calculateMetrics(state, 2000)).toMatchObject({ correctedErrors: 2, uncorrectedErrors: 0, accuracy: 33.3 });
  });

  it("omits unobserved keys and passes complete graphemes to practice", () => {
    const state = applyInput(createSession("ش👩🏽‍💻"), "س", 2);
    expect(keyReport(state.keystrokes).keys.map(item => item.key)).toEqual(["ش"]);
    const keys = ["ش", "👩🏽‍💻", "é", "?"];
    const link = new URL(drillLink(keys), "https://wpmtest.app");
    expect(link.search).toBe("");
    expect(drillCharacters(new URLSearchParams(link.hash.slice(1)).get("keys"))).toEqual(keys);
    expect(generateWeakKeyExercise(keys, undefined, 90, true)).toContain("👩🏽‍💻👩🏽‍💻👩🏽‍💻");
    expect(drillCharacters(JSON.stringify(["ab", "\n", "ش"]))).toEqual(["ش"]);
  });

  it("only reports consistency from enough individually timed inputs", () => {
    const strokes = Array.from({ length: 17 }, (_, index) => ({
      expected: "a", actual: index < 10 ? "a" : "b", correct: index < 10, timestamp: index * 1000,
    }));
    expect(hasRhythmSample(strokes.slice(0, 16))).toBe(false);
    expect(hasRhythmSample(strokes)).toBe(true);
    expect(hasRhythmSample(strokes.map(stroke => ({ ...stroke, timestamp: 1 })))).toBe(false);
    expect(sessionTrend(strokes, 60_000).at(-1)).toEqual({ wpm: 2, accuracy: 58.8 });
  });

  it("retains v1 history and matches only equivalent sessions", () => {
    const current: SessionRecord = {
      id: "now", date: "2026-12-18", type: "test", label: "1 Minute Typing Test",
      metrics: calculateMetrics(applyInput(createSession("ab"), "x", 100), 60_100),
      weakKeys: [], weakCombinations: [], rhythmMeasured: false,
      comparison: { duration: "60", category: "Sentences", language: "en", input: "Physical keyboard", corrections: "Allowed", stopOnError: false },
    };
    const previous = { ...current, id: "previous" };
    const legacy = { ...current, id: "legacy", comparison: undefined };
    const otherDuration = { ...current, id: "other", comparison: { ...current.comparison!, duration: "180" } };
    saveProgress({ ...defaultProgress, sessions: [legacy, previous, otherDuration, current] });
    const history = loadProgress().sessions;
    expect(history.map(item => item.id)).toEqual(["legacy", "previous", "other", "now"]);
    expect(comparableResults(current, history).map(item => item.id)).toEqual(["previous"]);
    expect(nextPractice(current, false).id).toBe("accuracy");
    localStorage.clear();
  });
});
