import { expect, it } from "vitest";
import { scoreTranscript } from "../src/features/transcription/scoring";
import { validateHistory } from "../src/features/transcription/history";
import { clips } from "../src/features/transcription/clips";
import { existsSync } from "node:fs";

it("aligns missing and added words without cascading the rest of a transcript", () => {
  const missing = scoreTranscript("bring the updated schedule", "bring updated schedule");
  expect(missing.deletions).toBe(1); expect(missing.errors).toBe(1); expect(missing.wordAccuracy).toBe(75);
  expect(scoreTranscript("bring the schedule", "bring the new schedule").insertions).toBe(1);
  expect(scoreTranscript("bring the schedule", "bring a schedule").substitutions).toBe(1);
});
it("separates case and punctuation from spoken word matching", () => {
  const score = scoreTranscript("Hello, Morgan!", "hello morgan");
  expect(score.wordAccuracy).toBe(100); expect(score.exactAccuracy).toBeLessThan(100);
  expect(scoreTranscript("Don't wait.", "Don’t  wait.").exactAccuracy).toBe(100);
  expect(scoreTranscript("fifteen folders", "15 folders").errors).toBe(1);
  expect(scoreTranscript("cannot attend", "can't attend").errors).toBe(1);
});
it("scores repeats, blank text and excessive additions without negative accuracy", () => {
  expect(scoreTranscript("go go now", "go now").deletions).toBe(1);
  expect(scoreTranscript("hello there", "").wordAccuracy).toBe(0);
  const extras = scoreTranscript("hello", "hello one two three");
  expect(extras.wordAccuracy).toBe(0); expect(extras.wordErrorRate).toBe(300);
});
it("preserves settings on import and rejects malformed history", () => {
  const attempt = { date: new Date().toISOString(), clip: "office-note", version: 1, wordAccuracy: 90, exactAccuracy: 88, seconds: 60, plays: 2, rates: [0.75, 1], assisted: true, pasted: false };
  expect(validateHistory(JSON.parse(JSON.stringify([attempt])))).toEqual([attempt]);
  expect(() => validateHistory([{ ...attempt, rates: [999] }])).toThrow();
  expect(() => validateHistory([{ ...attempt, wordAccuracy: NaN }])).toThrow();
  expect(() => validateHistory([{ ...attempt, assisted: "false" }])).toThrow();
});
it("ships all three audio recordings", () => { for (const clip of clips) expect(existsSync(`public${clip.audio}`)).toBe(true); });
