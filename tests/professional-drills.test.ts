import {describe,it,expect} from "vitest";
import {buildProfessionalDrill,scoreProfessionalDrill,professionalWeakKeys} from "../src/features/careers/professionalDrills";
describe("professional drills",()=>{
 it("targets characters in realistic exercises",()=>{expect(buildProfessionalDrill("records",["0","8","-"])).toContain("00881");expect(buildProfessionalDrill("office",["Z"])).toContain("ZZZ")});
 it("keeps numeric practice numeric",()=>{expect(buildProfessionalDrill("numeric",["0","."])).toMatch(/^[0-9.\s]+$/)});
 it("scores omissions and extra characters",()=>{expect(scoreProfessionalDrill("AB","A").accuracy).toBe(50);expect(scoreProfessionalDrill("AB","ABX").accuracy).toBe(66.7);expect(scoreProfessionalDrill("AB","AB").accuracy).toBe(100)});
 it("filters weak keys by mode",()=>{const strokes=["A","A","0","0"].map(expected=>({expected,actual:"x",correct:false,timestamp:0}));expect(professionalWeakKeys(strokes,"numeric").map(k=>k.key)).toEqual(["0"])});
});
