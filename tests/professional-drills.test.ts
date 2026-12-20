import {describe,it,expect} from "vitest";
import {buildProfessionalDrill,scoreProfessionalDrill,professionalWeakKeys} from "../src/features/careers/professionalDrills";
describe("professional drills",()=>{
 it("targets characters in realistic exercises",()=>{expect(buildProfessionalDrill("records",["0","8","-"])).toContain("00881");expect(buildProfessionalDrill("office",["Z"])).toContain("ZZZ")});
 it("keeps numeric practice numeric",()=>{expect(buildProfessionalDrill("numeric",["0","."])).toMatch(/^[0-9.\s]+$/)});
 it("scores omissions and extra characters",()=>{expect(scoreProfessionalDrill("AB","A").accuracy).toBe(50);expect(scoreProfessionalDrill("AB","ABX").accuracy).toBe(66.7);expect(scoreProfessionalDrill("AB","AB").accuracy).toBe(100)});
 it("filters weak keys by mode",()=>{const strokes=["A","A","0","0"].map(expected=>({expected,actual:"x",correct:false,timestamp:0}));expect(professionalWeakKeys(strokes,"numeric").map(k=>k.key)).toEqual(["0"])});
});

describe("professional character alignment", () => {
  it("isolates an internal omission without shifting the remaining letter and punctuation matches", () => {
    expect(scoreProfessionalDrill("Ref: A-07", "Ref: -07")).toMatchObject({
      correct: 8, omitted: 1, extra: 0, incorrect: 0, misses: [{ key: "A", errors: 1 }],
    });
  });

  it("penalizes insertions without recommending unrelated keys", () => {
    expect(scoreProfessionalDrill("AB", "AXB")).toMatchObject({
      correct: 2, extra: 1, accuracy: 66.7, misses: [],
    });
  });

  it("scores unfinished text without recommending keys the user has yet to attempt", () => {
    expect(scoreProfessionalDrill("AB12", "aB")).toMatchObject({
      correct: 1, omitted: 2, incorrect: 1, accuracy: 25, misses: [{ key: "A", errors: 1 }],
    });
  });

  it("counts repeated errors and scores the corrected text", () => {
    expect(scoreProfessionalDrill("A!a7\nA", "B!a7\nB").misses).toEqual([{ key: "A", errors: 2 }]);
    expect(scoreProfessionalDrill("A!a7\nA", "A!a7\nA").accuracy).toBe(100);
  });

  it("rotates exercises while maintaining targeted keys and mode boundaries", () => {
    const first = buildProfessionalDrill("numeric", ["7", "X"], 0);
    const next = buildProfessionalDrill("numeric", ["7", "X"], 1);
    expect(first).not.toEqual(next);
    expect(next).toMatch(/^[0-9.\s]+$/);
    expect(next).toContain("7");
  });
});
