type Input = { mode: "characters" | "words"; amount: string; errors: string; seconds: string };
export function calculateWpm(input: Input) {
  const amount = Number(input.amount), errors = Number(input.errors), seconds = Number(input.seconds);
  const characters = input.mode === "words" ? amount * 5 : amount;
  const invalid = !input.amount.trim() || !input.errors.trim() || !input.seconds.trim() ||
    !Number.isSafeInteger(amount) || amount < 0 || !Number.isSafeInteger(characters) ||
    !Number.isSafeInteger(errors) || errors < 0 || errors > characters || !Number.isFinite(seconds) || seconds <= 0;
  if (invalid) return { error: "Enter a whole, nonnegative count, incorrect characters no greater than the total, and a time greater than zero." };
  const round = (number: number) => Math.round(number * 10) / 10;
  return { characters, wpm: round((characters - errors) / 5 / (seconds / 60)), rawWpm: round(characters / 5 / (seconds / 60)), accuracy: characters ? round((characters - errors) / characters * 100) : 100 };
}
