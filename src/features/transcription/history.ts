import { safeGet, safeSet } from "../../storage/safeStorage";
export const historyKey = "wpmtest.transcription.v1";
export type Attempt = { date: string; clip: string; version: number; wordAccuracy: number; exactAccuracy: number; seconds: number; plays: number; rates: number[]; assisted: boolean; pasted: boolean; professionalKeys?: string[] };
export function validateHistory(value: unknown): Attempt[] {
  if (!Array.isArray(value) || value.length > 100) throw new Error("Choose a transcription history file with up to 100 attempts.");
  return value.map(row => {
    if (!row || typeof row !== "object") throw new Error("Invalid attempt.");
    const a = row as Attempt;
    if (typeof a.clip !== "string" || a.clip.length > 80 || typeof a.date !== "string" || !Number.isFinite(Date.parse(a.date)) || !Number.isInteger(a.version) || a.version < 1 ||
      ![a.wordAccuracy, a.exactAccuracy].every(n => Number.isFinite(n) && n >= 0 && n <= 100) || !Number.isFinite(a.seconds) || a.seconds < 0 ||
      !Number.isInteger(a.plays) || a.plays < 0 || !Array.isArray(a.rates) || a.rates.length > 3 || !a.rates.every(n => [0.75, 1, 1.25].includes(n)) ||
      typeof a.assisted !== "boolean" || typeof a.pasted !== "boolean") throw new Error("Invalid transcription attempt settings.");
    return { date: a.date, clip: a.clip, version: a.version, wordAccuracy: a.wordAccuracy, exactAccuracy: a.exactAccuracy, seconds: a.seconds, plays: a.plays, rates: a.rates, assisted: a.assisted, pasted: a.pasted,
      professionalKeys: Array.isArray(a.professionalKeys)
        ? a.professionalKeys.filter(key => typeof key === "string" && /^[!-~]$/.test(key)).slice(0, 10)
        : undefined };
  });
}
export function loadHistory(): Attempt[] { try { return validateHistory(JSON.parse(safeGet(historyKey) || "[]")); } catch { return []; } }
export function saveHistory(rows: Attempt[]) { return safeSet(historyKey, JSON.stringify(rows.slice(-100))); }
