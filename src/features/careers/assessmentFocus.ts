import type { WeakKey } from "../../engine/weakKeys";
import { align } from "../transcription/scoring";

/** Derive copy errors from submitted text. These observations carry no timing. */
export function alignedCharacterCounts(pairs: readonly (readonly [string, string])[]): WeakKey[] {
  const counts = new Map<string, { attempts: number; errors: number }>();
  for (const [expected, actual] of pairs) {
    for (const edit of align(Array.from(expected), Array.from(actual.slice(0, 3000)))) {
      if (!edit.expected) continue;
      const count = counts.get(edit.expected) ?? { attempts: 0, errors: 0 };
      count.attempts++;
      if (edit.kind !== "match") count.errors++;
      counts.set(edit.expected, count);
    }
  }
  return [...counts].map(([key, count]) => ({ key, ...count, errorRate: 100 * count.errors / count.attempts }));
}

export function assessmentFocus(pairs: readonly (readonly [string, string])[]): WeakKey[] {
  return alignedCharacterCounts(pairs).filter(stat => /^[!-~]$/.test(stat.key) && stat.errors > 0)
    .sort((a, b) => b.errors - a.errors || b.errorRate - a.errorRate)
    .slice(0, 10);
}
