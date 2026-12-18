import { applyInput, createSession } from "../../engine/metrics";

export const rushDuration = 20_000;

export const rushCollections = {
  everyday: { label: "Everyday", words: "light clear move steady bright quick paper blue story open music fresh green river small kind learn quiet north track brave smooth shine spark shift focus trail space silver morning coffee garden window travel planet wonder rhythm balance explore imagine discover" },
  ocean: { label: "Ocean", words: "reef sail tide foam surf dive fish pier sand cove wave shell drift coral ocean swell shore float canoe splash lagoon island anchor ripple sunset current paddle breeze harbor seagull dolphin horizon" },
  work: { label: "For work", words: "email reply draft inbox team task plan client review detail report file data chart order record invoice budget project meeting schedule support update confirm message account contact address" },
};
export type RushCollection = keyof typeof rushCollections;

export function rushDeck(collection: RushCollection = "everyday") {
  const words = rushCollections[collection].words.split(" ");
  const deck: string[] = [];
  while (deck.length < 250) {
    const pool = [...words];
    for (let index = pool.length - 1; index > 0; index--) {
      const swap = Math.floor(Math.random() * (index + 1));
      [pool[index], pool[swap]] = [pool[swap], pool[index]];
    }
    if (pool[0] === deck.at(-1)) pool.reverse();
    deck.push(...pool);
  }
  return deck.join(" ") + " ";
}

export const initialRush = {
  status: "ready" as "ready" | "playing" | "paused" | "over",
  session: createSession(""),
  elapsed: 0,
  score: 0,
  completed: 0,
  clean: 0,
  streak: 0,
  bestStreak: 0,
  feedback: "",
};

export type RushGame = typeof initialRush;
export type RushAction =
  | { type: "start"; target: string }
  | { type: "tick"; milliseconds: number }
  | { type: "type"; value: string }
  | { type: "pause" }
  | { type: "resume" };

export function rushInput(game: RushGame) {
  const text = game.session.typed.join("");
  return text.slice(text.lastIndexOf(" ") + 1);
}

export function wordRushReducer(game: RushGame, action: RushAction): RushGame {
  if (action.type === "start") return { ...initialRush, session: createSession(action.target), status: "playing" };
  if (action.type === "resume" && game.status === "paused") return { ...game, status: "playing" };
  if (game.status !== "playing") return game;
  if (action.type === "pause") return { ...game, status: "paused" };
  if (action.type === "tick") {
    if (!Number.isFinite(action.milliseconds) || action.milliseconds < 0) return game;
    const elapsed = Math.min(rushDuration, game.elapsed + action.milliseconds);
    return {
      ...game, elapsed, status: elapsed >= rushDuration ? "over" : "playing",
      session: { ...game.session, startedAt: 0, endedAt: elapsed >= rushDuration ? rushDuration : null },
    };
  }
  if (action.type !== "type") return game;
  // The input contains only the current word. Completed words stay committed.
  const previous = rushInput(game);
  const value = action.value.toLowerCase().replace(/[^a-z ]/g, "").slice(0, 64);
  let common = 0;
  while (common < previous.length && common < value.length && previous[common] === value[common]) common++;
  let session = game.session;
  for (let index = previous.length; index > common; index--) session = applyInput(session, "Backspace", game.elapsed);
  let next = { ...game, session };
  for (const character of value.slice(common)) {
    const position = next.session.typed.length;
    if (position >= next.session.target.length) break;
    // A word boundary is explicit. Reject premature spaces without shifting the passage.
    if (character === " " && next.session.target[position] !== " ") {
      next = { ...next, feedback: "Finish this word before pressing Space." };
      continue;
    }
    if (character !== " " && next.session.target[position] === " ") {
      next = { ...next, feedback: "Press Space to bank this word." };
      continue;
    }
    const updated = applyInput(next.session, character, game.elapsed);
    next = { ...next, session: { ...updated, startedAt: 0, endedAt: null } };
    if (updated.target[position] === " ") {
      const start = updated.target.lastIndexOf(" ", position - 1) + 1;
      const clean = updated.statuses.slice(start, position + 1).every(status => status === "correct");
      const streak = clean ? next.streak + 1 : 0;
      const multiplier = 1 + Math.min(3, Math.floor(streak / 5));
      next = {
        ...next, completed: next.completed + 1, clean: next.clean + Number(clean),
        streak, bestStreak: Math.max(next.bestStreak, streak),
        score: next.score + (clean ? (position - start) * 10 * multiplier : 0),
        feedback: clean ? "+" + ((position - start) * 10 * multiplier) + " · Clean word" : "Word missed · Combo reset",
      };
    }
  }
  return next;
}
