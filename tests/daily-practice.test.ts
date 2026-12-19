import { describe, expect, it } from "vitest";
import { createRoutine, advanceRoutine, routineLink, routineStage, readRoutineStep, validateRoutine } from "../src/features/training/routine";
import { defaultProgress, validateProgress, type SessionRecord } from "../src/storage/progress";
import { calculateMetrics, applyInput, createSession } from "../src/engine/metrics";

const baseline = (routine: ReturnType<typeof createRoutine>, stage: "baseline" | "practice" | "retest", overrides: Partial<SessionRecord> = {}): SessionRecord => ({
  id: stage, date: new Date().toISOString(), type: stage === "practice" ? "practice" : "test",
  label: stage === "practice" ? "Practice" : "1 Minute Typing Test",
  metrics: { ...calculateMetrics(applyInput(createSession("hello"), "h", 0), 60000), elapsedMs: stage === "practice" ? 180000 : 60000 },
  weakKeys: [], weakCombinations: [], routine: { id: routine.id, stage },
  comparison: { duration: stage === "practice" ? "180" : "60", category: stage === "practice" ? "Accuracy" : "Sentences", language: "en", input: "Physical keyboard", corrections: "Allowed", stopOnError: false },
  ...overrides
});

describe("five-minute routine", () => {
  it("advances only on completed timers, persists the current step and compares equivalent tests", () => {
    let routine = createRoutine(defaultProgress);
    const first = baseline(routine, "baseline");
    expect(routineStage(routine)).toBe("baseline");
    expect(advanceRoutine(routine, { ...first, metrics: { ...first.metrics, elapsedMs: 1000 } })).toEqual(routine);
    routine = advanceRoutine(routine, first)!;
    expect(routineStage(routine)).toBe("practice");
    expect(advanceRoutine(routine, first)).toEqual(routine);
    const restored = validateProgress({ ...defaultProgress, routine }).routine!;
    expect(restored.baseline).toEqual(first);
    const url = new URL(routineLink(restored), "https://wpmtest.app");
    expect(url.search).toBe("");
    expect(readRoutineStep(restored, url.pathname, url.hash)?.duration).toBe(180);
    routine = advanceRoutine(restored, baseline(restored, "practice"))!;
    expect(routineStage(routine)).toBe("retest");
    const retest = baseline(routine, "retest");
    const mixed = { ...retest, comparison: { ...retest.comparison!, input: "On-screen / text input" } };
    expect(advanceRoutine(routine, mixed)).toEqual(routine);
    routine = advanceRoutine(routine, retest)!;
    expect(routineStage(routine)).toBe("complete");
    expect(routine.baseline?.metrics.wpm).toBe(routine.retest?.metrics.wpm);
    expect(routineLink(routine)).toBe("/progress/");
  });

  it("chooses drills from actual errors, accuracy and measured rhythm", () => {
    const routine = createRoutine(defaultProgress);
    const first = baseline(routine, "baseline");
    const keys = [{ key: "é", attempts: 4, errors: 1, errorRate: 25 }];
    expect(advanceRoutine(routine, { ...first, weakKeys: keys })?.keys).toEqual(["é"]);
    expect(advanceRoutine(routine, { ...first, weakKeys: keys })?.focus).toBe("keys");
    expect(advanceRoutine(routine, { ...first, metrics: { ...first.metrics, accuracy: 90 } })?.focus).toBe("accuracy");
    expect(advanceRoutine(routine, { ...first, rhythmMeasured: true, metrics: { ...first.metrics, consistency: 60 } })?.focus).toBe("steady");
    expect(advanceRoutine(routine, first)?.focus).toBe("speed");
  });

  it("ignores unrelated runs, wrong paths, empty attempts and malformed imports", () => {
    const routine = createRoutine(defaultProgress);
    const first = baseline(routine, "baseline");
    expect(advanceRoutine(routine, { ...first, routine: undefined })).toEqual(routine);
    expect(advanceRoutine(routine, { ...first, metrics: { ...first.metrics, totalKeystrokes: 0 } })).toEqual(routine);
    expect(readRoutineStep(routine, "/typing-games/", new URL(routineLink(routine), "https://wpmtest.app").hash)).toBeUndefined();
    expect(validateRoutine({ ...routine, baseline: {} })).toBeUndefined();
    expect(validateRoutine({ ...routine, retest: first })).toBeUndefined();
    expect(validateProgress(defaultProgress).routine).toBeUndefined();
    expect(validateProgress({ ...defaultProgress, routine: { id: [] } }).routine).toBeUndefined();
  });
});
