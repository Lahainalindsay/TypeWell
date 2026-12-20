import {describe,it,expect} from "vitest";
import {scoreRecord,workplaceRecords} from "../src/features/careers/workplaceRecords";
describe("workplace records",()=>{
 it("requires exact leading zeros and currency",()=>{expect(scoreRecord([["ZIP","02108"],["Amount","$18.75"]],{ZIP:"2108",Amount:"$18.75"})).toEqual({correct:1,total:2,accuracy:50,missed:["ZIP"]})});
 it("scores empty and exact records",()=>{const fields=Object.entries(workplaceRecords.invoices[0]);expect(scoreRecord(fields,{}).accuracy).toBe(0);expect(scoreRecord(fields,Object.fromEntries(fields)).accuracy).toBe(100)});
});
