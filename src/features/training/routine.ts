import type { ProgressData, SessionRecord } from "../../storage/progress";
import { drillCharacters, comparableResults } from "../results/report";

export type RoutineStage = "baseline" | "practice" | "retest";
export interface PracticeRoutine {
  id: string;
  started: string;
  focus: "keys" | "accuracy" | "speed" | "steady";
  keys: string[];
  settings: { allowCorrections: boolean; stopOnError: boolean };
  baseline?: SessionRecord;
  practiceId?: string;
  retest?: SessionRecord;
}
export interface RoutineStep {
  id: string;
  stage: RoutineStage;
  duration: number;
  routine: PracticeRoutine;
}
export function routineStage(routine: PracticeRoutine): RoutineStage | "complete" {
  if (!routine.baseline) return "baseline";
  if (!routine.practiceId) return "practice";
  return routine.retest ? "complete" : "retest";
}
export function createRoutine(progress: ProgressData): PracticeRoutine {
  return {
    id: crypto.randomUUID(), started: new Date().toISOString(),
    focus: "accuracy", keys: [],
    settings: { allowCorrections: progress.settings.allowCorrections, stopOnError: progress.settings.stopOnError }
  };
}
export function validateRoutine(value: unknown): PracticeRoutine | undefined {
  if (!value || typeof value !== "object") return undefined;
  const item = value as PracticeRoutine;
  if (typeof item.id !== "string" || !/^[\w-]{1,64}$/.test(item.id) ||
    typeof item.started !== "string" || !Number.isFinite(Date.parse(item.started)) ||
    !["keys", "accuracy", "speed", "steady"].includes(item.focus) ||
    !item.settings || typeof item.settings.allowCorrections !== "boolean" || typeof item.settings.stopOnError !== "boolean" ||
    !Array.isArray(item.keys)) return undefined;
  const validRecord = (record: SessionRecord | undefined) => record === undefined ||
    (record !== null && typeof record === "object" && typeof record.id === "string" &&
      record.type === "test" && record.comparison?.duration === "60" &&
      Number.isFinite(record.metrics?.wpm) && Number.isFinite(record.metrics?.accuracy));
  if (!validRecord(item.baseline) || !validRecord(item.retest) ||
    (item.practiceId !== undefined && typeof item.practiceId !== "string") ||
    (item.practiceId && !item.baseline) || (item.retest && !item.practiceId)) return undefined;
  return { ...item, keys: drillCharacters(JSON.stringify(item.keys)) };
}
export function routineLink(routine: PracticeRoutine): string {
  const stage = routineStage(routine);
  if (stage === "complete") return "/progress/";
  const path = stage === "practice"
    ? routine.focus === "keys" ? "/practice/weak-keys/" : "/typing-practice/"
    : "/1-minute-typing-test/";
  return path + "#" + new URLSearchParams({ routine: routine.id, step: stage });
}
export function readRoutineStep(routine: PracticeRoutine | undefined, path: string, hash: string): RoutineStep | undefined {
  if (!routine) return;
  const params = new URLSearchParams(hash.replace(/^#/, ""));
  const stage = params.get("step");
  if (params.get("routine") !== routine.id || !["baseline", "practice", "retest"].includes(stage ?? "")) return;
  const expectedPath = stage === "practice"
    ? routine.focus === "keys" ? "/practice/weak-keys/" : "/typing-practice/"
    : "/1-minute-typing-test/";
  if (path.replace(/\/$/, "") !== expectedPath.replace(/\/$/, "")) return;
  return { id: routine.id, stage: stage as RoutineStage, duration: stage === "practice" ? 180 : 60, routine };
}
export function advanceRoutine(routine: PracticeRoutine | undefined, record: SessionRecord): PracticeRoutine | undefined {
  if (!routine || record.routine?.id !== routine.id ||
    record.routine.stage !== routineStage(routine)) return routine;
  const practice = record.routine.stage === "practice";
  const duration = practice ? 180 : 60;
  if (record.type !== (practice ? "practice" : "test") || record.comparison?.duration !== String(duration) ||
    record.metrics.elapsedMs < duration * 1000 || record.metrics.totalKeystrokes === 0) return routine;
  if (record.routine.stage === "baseline") {
    const keys = record.weakKeys.filter(key => key.key !== " ").slice(0, 5).map(key => key.key);
    const focus = record.metrics.accuracy < 95 ? "accuracy" : keys.length ? "keys"
      : record.rhythmMeasured && record.metrics.consistency < 78 ? "steady" : "speed";
    return { ...routine, baseline: record, focus, keys };
  }
  if (practice) return { ...routine, practiceId: record.id };
  if (!routine.baseline || !comparableResults(record, [routine.baseline]).length) return routine;
  return { ...routine, retest: record };
}
