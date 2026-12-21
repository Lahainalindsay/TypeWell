import type { WeakKey } from "../../engine/weakKeys";

export const minimumKeySamples = 8;

export const keyRatings = {
  stronger: "Stronger",
  improve: "Improve",
  priority: "Priority",
  insufficient: "Insufficient data",
} as const;

export function keyRating(key: WeakKey | undefined): keyof typeof keyRatings {
  if (!key || key.attempts < minimumKeySamples) return "insufficient";
  if (key.errorRate <= 2) return "stronger";
  return key.errors >= 2 && key.errorRate >= 10 ? "priority" : "improve";
}

export function priorityKeys(keys: WeakKey[]) {
  return keys.filter(key => key.attempts >= minimumKeySamples && key.errors > 0)
    .sort((a, b) => b.errorRate - a.errorRate || b.errors - a.errors)
    .slice(0, 5);
}

const shifted = '~!@#$%^&*()_+{}|:"<>?';
const unshifted = "`1234567890-=[]\\;',./";

export function physicalKeyStats(keys: WeakKey[]) {
  const physical = new Map<string, WeakKey>();
  for (const stat of keys) {
    const variant = shifted.indexOf(stat.key);
    const key = variant < 0 ? stat.key.toLowerCase() : unshifted[variant];
    const previous = physical.get(key);
    const attempts = stat.attempts + (previous?.attempts ?? 0);
    const errors = stat.errors + (previous?.errors ?? 0);
    physical.set(key, { key, attempts, errors, errorRate: 100 * errors / attempts });
  }
  return physical;
}

export function observedCharacters(pairs: readonly (readonly [string, string])[]): WeakKey[] {
  const totals = new Map<string, WeakKey>();
  for (const [expected, entered] of pairs) {
    const input = Array.from(entered);
    Array.from(expected).forEach((key, index) => {
      const stat = totals.get(key) ?? { key, attempts: 0, errors: 0, errorRate: 0 };
      stat.attempts++;
      if (key !== input[index]) stat.errors++;
      totals.set(key, stat);
    });
  }
  return [...totals.values()].map(stat => ({ ...stat, errorRate: 100 * stat.errors / stat.attempts }));
}
