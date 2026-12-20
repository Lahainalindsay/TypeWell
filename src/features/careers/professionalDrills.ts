import { align } from "../transcription/scoring";
import { analyzeWeakKeys } from "../../engine/weakKeys";
import type { Keystroke } from "../../engine/types";

export const drillBanks = {
  office: ["Please review the quarterly report before Friday.", "Confirm the appointment; update the reference number.", "Prepare a concise response to the customer's request.", "The revised proposal includes pricing, dates and terms.", "Please forward the signed document to the project team."],
  records: ["ORD-00881 | AC-1049 | 02108 | $180.08", "INV-2704 | REF-9031 | 06/18/2027 | $89.70", "CL-0186 | ZIP 00901 | 555-0104 | $408.90", "SKU-7B09 | PO-6201 | 12/04/2027 | $76.25", "REC-0098 | ID-A180 | 03/09/2027 | $109.00"],
  numeric: ["907.70 79.09 00881 408.90", "7009.97 90.07 02108 180.08", "970.09 709.70 00901 76.25", "779.00 909.07 6201 109.00", "123.45 678.90 456.78 234.56"]
} as const;
export type DrillMode = keyof typeof drillBanks;

const isPracticeKey = (key: string, mode: DrillMode) =>
  mode === "numeric" ? /^[0-9.]$/.test(key) : /^[!-~]$/.test(key);

export const professionalDrillInputLimit = 1000;

export function professionalWeakKeys(strokes: Keystroke[], mode: DrillMode) {
  return analyzeWeakKeys(strokes.filter(stroke => isPracticeKey(stroke.expected, mode))).slice(0, 5);
}

export function buildProfessionalDrill(mode: DrillMode, keys: string[], variation = 0) {
  const targets = [...new Set(keys.filter(key => isPracticeKey(key, mode)))];
  const ranked = drillBanks[mode].map(text => ({
    text,
    score: targets.reduce((sum, key) => sum + text.split(key).length - 1, 0),
  })).sort((a, b) => b.score - a.score);

  const alternatives = ranked.slice(2);
  const selected: string[] = [ranked[0].text, ranked[1].text, alternatives[variation % alternatives.length].text];
  const missing = targets.filter(key => !selected.some(line => line.includes(key)));
  if (missing.length) selected.push(missing.map(key => key.repeat(3)).join(" "));
  return selected.join("\n");
}

export function scoreProfessionalDrill(target: string, entered: string, mode: DrillMode = "office") {
  const expected = Array.from(target);
  const edits = align(expected, Array.from(entered));
  let correct = 0;
  let extra = 0;
  let omitted = 0;
  let incorrect = 0;
  const misses = new Map<string, number>();

  // Unfinished text affects the overall score but doesn't identify weak keys.
  let lastTypedEdit = edits.length - 1;
  while (lastTypedEdit >= 0 && edits[lastTypedEdit].kind === "deletion") lastTypedEdit -= 1;
  for (const [index, edit] of edits.entries()) {
    switch (edit.kind) {
      case "match": correct += 1; break;
      case "insertion": extra += 1; break;
      case "deletion": omitted += 1; break;
      case "substitution": incorrect += 1; break;
    }
    if (index <= lastTypedEdit && (edit.kind === "deletion" || edit.kind === "substitution") && isPracticeKey(edit.expected, mode)) {
      misses.set(edit.expected, (misses.get(edit.expected) ?? 0) + 1);
    }
  }

  return {
    correct,
    total: expected.length,
    extra,
    omitted,
    incorrect,
    accuracy: Math.round(1000 * correct / Math.max(expected.length + extra, 1)) / 10,
    misses: [...misses].sort((a, b) => b[1] - a[1]).map(([key, errors]) => ({ key, errors })),
  };
}
