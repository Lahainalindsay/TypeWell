import { describe, expect, it } from "vitest";
import { keyRating, physicalKeyStats, priorityKeys } from "../src/features/results/professionalResults";
import { readWorkout, workoutLink } from "../src/features/careers/workoutLink";

const stat = (key: string, attempts: number, errors: number) => ({ key, attempts, errors, errorRate: 100 * errors / attempts });

describe("professional assessment feedback", () => {
  it("withholds ratings for sparse observations and does not call 19% errors stronger", () => {
    expect(keyRating(stat("p", 7, 7))).toBe("insufficient");
    expect(keyRating(stat("p", 100, 19))).toBe("priority");
    expect(keyRating(stat("p", 100, 3))).toBe("improve");
    expect(keyRating(stat("p", 100, 2))).toBe("stronger");
    expect(priorityKeys([stat("p", 7, 7), stat("C", 12, 3), stat("?", 10, 4)]).map(key => key.key)).toEqual(["?", "C"]);
  });

  it("groups shifted and lowercase keys only for the physical heatmap", () => {
    const keys = [stat("a", 5, 1), stat("A", 5, 3), stat("?", 2, 1), stat("/", 6, 0), stat(":", 8, 1)];
    const physical = physicalKeyStats(keys);
    expect([...physical]).toEqual([
      ["a", stat("a", 10, 4)], ["/", stat("/", 8, 1)], [";", stat(";", 8, 1)],
    ]);
    expect(keys.map(key => key.key)).toEqual(["a", "A", "?", "/", ":"]);
  });

  it("passes assessment-specific keys to the right workout without trusting query values", () => {
    const url = new URL(workoutLink("records", ["C", "?", "&"]), "https://wpmtest.app");
    expect(url.hash).toBe("#personalized-training");
    expect(readWorkout(url.search)).toEqual({ mode: "records", keys: ["C", "?", "&"] });
    expect(readWorkout("?workout=numeric&keys=%5B%22a%22%2C%22.%22%5D")).toEqual({ mode: "numeric", keys: ["."] });
    expect(readWorkout("?workout=unrecognized")).toBeNull();
  });
});
