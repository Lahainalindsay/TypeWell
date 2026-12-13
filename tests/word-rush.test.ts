import { describe, expect, it } from "vitest";
import { calculateMetrics } from "../src/engine/metrics";
import { initialRush, rushDuration, rushInput, wordRushReducer } from "../src/features/typingGames/wordRushGame";
import { initialGame, wordTideReducer } from "../src/features/typingGames/wordTideGame";

const start = () => wordRushReducer(initialRush, { type: "start", target: "reef sail tide foam surf dive " });

describe("Word Rush", () => {
  it("banks clean words and increases the fifth word's multiplier", () => {
    let game = start();
    for (const word of ["reef ", "sail ", "tide ", "foam ", "surf "]) game = wordRushReducer(game, { type: "type", value: word });
    expect(game).toMatchObject({ clean: 5, streak: 5, completed: 5, score: 240, bestStreak: 5 });
    expect(rushInput(game)).toBe("");
  });

  it("allows repairs before banking while retaining the accuracy cost", () => {
    let game = wordRushReducer(start(), { type: "type", value: "reex" });
    game = wordRushReducer(game, { type: "type", value: "ree" });
    game = wordRushReducer(game, { type: "type", value: "reef " });
    expect(game).toMatchObject({ clean: 1, score: 40 });
    expect(calculateMetrics(game.session, 1000).accuracy).toBeLessThan(100);
  });

  it("does not shift the target for early spaces or type into the next word without Space", () => {
    let game = wordRushReducer(start(), { type: "type", value: "re " });
    expect(rushInput(game)).toBe("re");
    game = wordRushReducer(game, { type: "type", value: "reefextra" });
    expect(rushInput(game)).toBe("reef");
    expect(game.completed).toBe(0);
    game = wordRushReducer(game, { type: "type", value: "reef " });
    expect(game.completed).toBe(1);
  });

  it("scores a wrong word at zero and resets its combo", () => {
    let game = wordRushReducer(start(), { type: "type", value: "reef " });
    game = wordRushReducer(game, { type: "type", value: "fail " });
    expect(game).toMatchObject({ completed: 2, clean: 1, streak: 0, score: 40 });
  });

  it("freezes while paused and rejects input at the time limit", () => {
    let game = wordRushReducer(start(), { type: "tick", milliseconds: 1000 });
    game = wordRushReducer(game, { type: "pause" });
    expect(wordRushReducer(game, { type: "tick", milliseconds: 50000 })).toBe(game);
    expect(wordRushReducer(game, { type: "type", value: "reef " })).toBe(game);
    game = wordRushReducer(game, { type: "resume" });
    game = wordRushReducer(game, { type: "tick", milliseconds: rushDuration });
    expect(game).toMatchObject({ status: "over", elapsed: rushDuration });
    expect(wordRushReducer(game, { type: "type", value: "reef " })).toBe(game);
    expect(game.session.endedAt).toBe(rushDuration);
  });
});

describe("Word Tide difficulty", () => {
  it("keeps classic timing and gives calm more time than surge", () => {
    const calm = wordTideReducer(initialGame, { type: "start", deck: ["reef"], difficulty: "calm" });
    const classic = wordTideReducer(initialGame, { type: "start", deck: ["reef"] });
    const surge = wordTideReducer(initialGame, { type: "start", deck: ["reef"], difficulty: "surge" });
    expect(classic.active[0].travelTime).toBe(8000);
    expect(calm.active[0].travelTime).toBeGreaterThan(classic.active[0].travelTime);
    expect(surge.active[0].travelTime).toBeLessThan(classic.active[0].travelTime);
  });

  it("handles an empty deck and rejects invalid clock deltas", () => {
    const game = wordTideReducer(initialGame, { type: "start", deck: [] });
    expect(game.active[0].text).toBeTruthy();
    expect(wordTideReducer(game, { type: "tick", milliseconds: -1 })).toBe(game);
    expect(wordTideReducer(game, { type: "tick", milliseconds: Infinity })).toBe(game);
  });
});
