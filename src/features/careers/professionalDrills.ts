import { analyzeWeakKeys } from "../../engine/weakKeys";
import type { Keystroke } from "../../engine/types";

export const drillBanks = {
  office: ["Please review the quarterly report before Friday.", "Confirm the appointment; update the reference number.", "Prepare a concise response to the customer's request.", "The revised proposal includes pricing, dates and terms.", "Please forward the signed document to the project team."],
  records: ["ORD-00881 | AC-1049 | 02108 | $180.08", "INV-2704 | REF-9031 | 06/18/2027 | $89.70", "CL-0186 | ZIP 00901 | 555-0104 | $408.90", "SKU-7B09 | PO-6201 | 12/04/2027 | $76.25", "REC-0098 | ID-A180 | 03/09/2027 | $109.00"],
  numeric: ["907.70 79.09 00881 408.90", "7009.97 90.07 02108 180.08", "970.09 709.70 00901 76.25", "779.00 909.07 6201 109.00", "123.45 678.90 456.78 234.56"]
} as const;
export type DrillMode = keyof typeof drillBanks;

export function professionalWeakKeys(strokes: Keystroke[], mode: DrillMode) {
  const eligible = strokes.filter(s => mode === "numeric" ? /^[0-9.]$/.test(s.expected) : /^[A-Za-z0-9.,;:!?$/'|@()-]$/.test(s.expected));
  return analyzeWeakKeys(eligible).slice(0, 5);
}

export function buildProfessionalDrill(mode: DrillMode, keys: string[], variation = 0) {
  const bank = drillBanks[mode];
  const ranked = bank.map((text, i) => ({ text, i, score: keys.reduce((sum, key) => sum + text.split(key).length - 1, 0) }))
    .sort((a,b) => b.score-a.score || ((a.i+variation)%bank.length)-((b.i+variation)%bank.length));
  const selected = ranked.slice(0,3).map(x=>x.text);
  const missing = keys.filter(k=>!selected.some(line=>line.includes(k)));
  if (missing.length) selected.push(missing.map(k=>k.repeat(3)).join(" "));
  return selected.join("\n");
}

export function scoreProfessionalDrill(target: string, entered: string) {
  const expected = Array.from(target), actual = Array.from(entered);
  let correct = 0;
  const misses = new Map<string,number>();
  for(let i=0;i<expected.length;i++){
    if(expected[i]===actual[i]) correct++;
    else if(i<actual.length && expected[i] !== "\n") misses.set(expected[i],(misses.get(expected[i])??0)+1);
  }
  return {correct, total: expected.length, accuracy: Math.round(100*correct/Math.max(expected.length,actual.length,1)*10)/10, complete: actual.length>=expected.length, misses:[...misses].sort((a,b)=>b[1]-a[1]).map(([key,errors])=>({key,errors}))};
}
