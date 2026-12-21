import { drillCharacters } from "../results/report";
import type { DrillMode } from "./professionalDrills";

export function workoutLink(mode: DrillMode, keys: string[]) {
  const query = new URLSearchParams({ workout: mode, keys: JSON.stringify(keys) });
  return `/professionals/?${query}#personalized-training`;
}

export function readWorkout(search: string): { mode: DrillMode; keys: string[] } | null {
  const query = new URLSearchParams(search);
  const mode = query.get("workout");
  if (mode !== "office" && mode !== "records" && mode !== "numeric") return null;
  const keys = drillCharacters(query.get("keys")).filter(key =>
    mode === "numeric" ? /^[0-9.]$/.test(key) : /^[!-~]$/.test(key),
  );
  return { mode, keys };
}
