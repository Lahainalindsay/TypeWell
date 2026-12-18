import { splitGraphemes } from "../../engine/graphemes";
import { round } from "../../engine/metrics";
import { summarizeKeys } from "../../engine/weakKeys";
import type { Keystroke } from "../../engine/types";
import type { SessionRecord } from "../../storage/progress";

export function comparableResults(record: SessionRecord, history: SessionRecord[]) {
  const match = record.comparison;
  if (!match || match.input === "Unknown") return [];
  return history.filter(({ id, type, label, comparison }) =>
    id !== record.id && type === record.type && label === record.label &&
    comparison?.duration === match.duration && comparison.category === match.category &&
    comparison.language === match.language && comparison.input === match.input &&
    comparison.corrections === match.corrections && comparison.stopOnError === match.stopOnError
  );
}

export function keyReport(strokes: Keystroke[]) {
  const keys = summarizeKeys(strokes);
  const missed = keys.filter(({ errors }) => errors > 0).sort((a, b) =>
    b.errors - a.errors || b.errorRate - a.errorRate);
  return { keys, missed };
}

export function drillCharacters(value: string | null) {
  try {
    const parsed: unknown = JSON.parse(value ?? "[]");
    if (!Array.isArray(parsed)) return [];
    return [...new Set(parsed.filter((key): key is string =>
      typeof key === "string" && key.length <= 24 && splitGraphemes(key).length === 1 && !/\p{Cc}/u.test(key)
    ))].slice(0, 5);
  } catch {
    return [];
  }
}

export function drillLink(keys: string[]) {
  return `/practice/weak-keys/#keys=${encodeURIComponent(JSON.stringify(keys))}`;
}

export function nextPractice(record: SessionRecord, rhythmMeasured: boolean) {
  const { accuracy, consistency, wpm } = record.metrics;
  if (/employment|customer service/i.test(record.label) && accuracy < 95) {
    return { id: "work", href: "/data-entry-practice/", label: "Practice workplace data entry", reason: "Build accuracy with names, addresses and order details at your own pace." };
  }
  if (accuracy < 95) {
    return { id: "accuracy", href: "/typing-practice/#accuracy", label: "Practice accuracy", reason: `You hit ${round(accuracy)}% accuracy. Slow down on a short word drill and aim for clean inputs before increasing speed.` };
  }
  if (rhythmMeasured && consistency < 78) {
    return { id: "rhythm", href: "/rhythm/", label: "Try the Rhythm Trainer", reason: "Your pace varied across this test. Practice keeping a steady beat." };
  }
  if (wpm < 25) {
    return { id: "lessons", href: "/learn/", label: "Build speed with touch-typing lessons", reason: "Your accuracy gives you a base to build on. Practice familiar key patterns until they feel automatic." };
  }
  return { id: "speed", href: "/typing-practice/#speed", label: "Try a short speed drill", reason: "You kept your accuracy high. Practice short bursts and check that your accuracy holds as you pick up pace." };
}

export function sessionTrend(strokes: Keystroke[], elapsedMs: number) {
  if (strokes.length < 2 || elapsedMs < 5000) return [];
  const start = strokes[0].timestamp;
  const checkpoints = Math.min(6, Math.floor(elapsedMs / 5000));
  let attempts = 0;
  let correct = 0;
  return Array.from({ length: checkpoints }, (_, index) => {
    const elapsed = elapsedMs * (index + 1) / checkpoints;
    while (attempts < strokes.length && strokes[attempts].timestamp - start <= elapsed) {
      if (strokes[attempts].correct) correct += 1;
      attempts += 1;
    }
    return { wpm: round(correct / 5 / (elapsed / 60000)), accuracy: round(100 * correct / attempts) };
  });
}
