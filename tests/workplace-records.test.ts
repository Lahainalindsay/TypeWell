import {describe,it,expect} from "vitest";
import {scoreRecord,workplaceRecords,getWorkplaceRecord,recordCounts,type WorkplaceMode} from "../src/features/careers/workplaceRecords";
describe("workplace records",()=>{
 it("requires exact leading zeros and currency",()=>{expect(scoreRecord([["ZIP","02108"],["Amount","$18.75"]],{ZIP:"2108",Amount:"$18.75"})).toEqual({correct:1,total:2,accuracy:50,missed:["ZIP"]})});
 it("scores empty and exact records",()=>{const fields=Object.entries(workplaceRecords.invoices[0]);expect(scoreRecord(fields,{}).accuracy).toBe(0);expect(scoreRecord(fields,Object.fromEntries(fields)).accuracy).toBe(100)});
});

it("rotates fictional identifiers while preserving field structure",()=>{expect(getWorkplaceRecord("invoices",2)).not.toEqual(getWorkplaceRecord("invoices",0));expect(getWorkplaceRecord("invoices",2).map(([key])=>key)).toEqual(getWorkplaceRecord("invoices",0).map(([key])=>key))});

it("has 280 distinct records across the eight categories and wraps each category", () => {
  const modes = Object.keys(recordCounts) as WorkplaceMode[];
  expect(modes).toHaveLength(8);
  const all = modes.flatMap(mode => {
    const count = recordCounts[mode];
    expect(getWorkplaceRecord(mode, count)).toEqual(getWorkplaceRecord(mode, 0));
    return Array.from({ length: count }, (_, index) => JSON.stringify(getWorkplaceRecord(mode, index)));
  });
  expect(new Set(all).size).toBe(280);
});
